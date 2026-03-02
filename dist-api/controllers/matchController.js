import {} from 'express';
import prisma from '../lib/prisma.js';
// Controller for match management
export const getAllMatches = async (req, res) => {
    try {
        const matches = await prisma.match.findMany({
            orderBy: { date: 'desc' },
            include: {
                squads: {
                    include: {
                        player: true
                    }
                }
            }
        });
        res.json({ success: true, data: matches });
    }
    catch (error) {
        console.error('Error fetching matches:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch matches' });
    }
};
export const getMatchById = async (req, res) => {
    try {
        const { id } = req.params;
        const match = await prisma.match.findUnique({
            where: { id },
            include: {
                squads: {
                    include: {
                        player: true
                    }
                },
                innings: {
                    include: {
                        overs_data: {
                            include: {
                                balls: true
                            }
                        }
                    }
                }
            }
        });
        if (!match)
            return res.status(404).json({ success: false, error: 'Match not found' });
        res.json({ success: true, data: match });
    }
    catch (error) {
        console.error('Error fetching match:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch match' });
    }
};
export const createMatch = async (req, res) => {
    try {
        const { date, venue, match_type, home_team_name, away_team_name } = req.body;
        const match = await prisma.match.create({
            data: {
                date: new Date(date),
                venue,
                match_type,
                home_team_name,
                away_team_name,
                status: 'SCHEDULED'
            }
        });
        res.status(201).json({ success: true, data: match });
    }
    catch (error) {
        console.error('Error creating match:', error);
        res.status(500).json({ success: false, error: 'Failed to create match' });
    }
};
export const updateMatch = async (req, res) => {
    try {
        const { id } = req.params;
        const { date, venue, status, toss_winner, toss_decision, winner, margin } = req.body;
        const updateData = {};
        if (date !== undefined)
            updateData.date = new Date(date);
        if (venue !== undefined)
            updateData.venue = venue;
        if (status !== undefined)
            updateData.status = status;
        if (toss_winner !== undefined)
            updateData.toss_winner = toss_winner;
        if (toss_decision !== undefined)
            updateData.toss_decision = toss_decision;
        if (winner !== undefined)
            updateData.winner = winner;
        if (margin !== undefined)
            updateData.margin = margin;
        const match = await prisma.match.update({
            where: { id },
            data: updateData
        });
        res.json({ success: true, data: match });
    }
    catch (error) {
        console.error('Error updating match:', error);
        res.status(500).json({ success: false, error: 'Failed to update match' });
    }
};
export const addPlayerToSquad = async (req, res) => {
    try {
        const { id } = req.params; // match_id
        const { student_id, team_side, is_captain, is_wicket_keeper } = req.body;
        const squadEntry = await prisma.matchSquad.create({
            data: {
                match_id: id,
                student_id,
                team_side,
                is_captain: is_captain || false,
                is_wicket_keeper: is_wicket_keeper || false
            }
        });
        res.status(201).json({ success: true, data: squadEntry });
    }
    catch (error) {
        console.error('Error adding player to squad:', error);
        res.status(500).json({ success: false, error: 'Failed to add player to squad' });
    }
};
export const deleteMatch = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.match.delete({ where: { id } });
        res.json({ success: true, message: 'Match deleted successfully' });
    }
    catch (error) {
        console.error('Error deleting match:', error);
        res.status(500).json({ success: false, error: 'Failed to delete match' });
    }
};
export const recordBall = async (req, res) => {
    try {
        const { id } = req.params; // match_id
        const { inning_number, over_number, ball_number, bowler_name, batsman_name, non_striker_name, runs_scored, extras, extra_type, is_wicket, wicket_type, dismissed_player_name } = req.body;
        // --- Validation Logic ---
        // 1. Validate Match & Type
        const match = await prisma.match.findUnique({ where: { id } });
        if (!match)
            return res.status(404).json({ success: false, error: "Match not found" });
        // 2. Validate Overs Limit
        let maxOvers = 20; // Default T20
        if (match.match_type === 'ODI')
            maxOvers = 50;
        if (match.match_type === 'Test')
            maxOvers = 90; // Per day, but usually unlimited for match duration.
        if (over_number >= maxOvers) {
            return res.status(400).json({ success: false, error: `Over limit reached for ${match.match_type} (${maxOvers} overs)` });
        }
        // 3. Validate Runs/Extras Consistency
        if (extra_type === 'WIDE') {
            if (runs_scored !== 0) {
                return res.status(400).json({ success: false, error: "Cannot have runs off bat for a Wide ball (record as extras)" });
            }
            // Standard: Wide = 1 extra + any other extras (e.g. byes/overthrows which are usually recorded as just more wides in some systems, or separate.
            // We will assume 'extras' input contains the total extra runs including the 1 for wide.
            if (extras < 1) {
                return res.status(400).json({ success: false, error: "Wide ball must have at least 1 extra run" });
            }
        }
        if (extra_type === 'NO_BALL') {
            if (extras < 1) {
                return res.status(400).json({ success: false, error: "No Ball must have at least 1 extra run" });
            }
        }
        // 4. Validate Impossible Scores (Basic Sanity Check)
        if (runs_scored > 6 || runs_scored === 5) {
            return res.status(400).json({ success: false, error: `Invalid runs scored (${runs_scored} is not a standard score off bat)` });
        }
        // 5. Powerplay Logic (Information only for now, could enforce fielding restrictions if we tracked fielders)
        // T20 Powerplay: Overs 0-6
        const isPowerplay = (match.match_type === 'T20' && over_number < 6) ||
            (match.match_type === 'ODI' && over_number < 10);
        // --- End Validation ---
        // 1. Find or Create Inning
        let inning = await prisma.inning.findFirst({
            where: { match_id: id, inning_number }
        });
        if (!inning) {
            // Simplified logic for team side
            const team_side = inning_number === 1 ? 'HOME' : 'AWAY';
            inning = await prisma.inning.create({
                data: {
                    match_id: id,
                    inning_number,
                    team_side
                }
            });
        }
        // 2. Find or Create Over
        let over = await prisma.over.findFirst({
            where: { inning_id: inning.id, over_number }
        });
        if (!over) {
            over = await prisma.over.create({
                data: {
                    inning_id: inning.id,
                    over_number,
                    bowler_name
                }
            });
        }
        // Check ball count in over (for legal deliveries)
        // We need to count legal balls in this over to ensure we don't exceed 6 legal balls.
        // However, if the user is forcing a ball_number, we trust them, but we should warn or block if ball_number > 6 and previous were legal.
        // For now, relying on scorer to increment ball_number correctly via UI, but we enforce "Legal Ball" logic for over completion.
        // 3. Create Ball
        const ball = await prisma.ball.create({
            data: {
                over_id: over.id,
                ball_number,
                batsman_name,
                non_striker_name,
                bowler_name,
                runs_scored,
                extras,
                extra_type,
                is_wicket,
                wicket_type,
                dismissed_player_name
            }
        });
        // 4. Update Inning Stats
        const totalRunsToAdd = runs_scored + extras;
        const wicketsToAdd = is_wicket ? 1 : 0;
        const isValidBall = !['WIDE', 'NO_BALL'].includes(extra_type || '');
        // Update Inning
        await prisma.inning.update({
            where: { id: inning.id },
            data: {
                total_runs: { increment: totalRunsToAdd },
                wickets: { increment: wicketsToAdd }
            }
        });
        // Update Match Status if needed (e.g. if wickets = 10 or overs done)
        // Fetch updated inning to check status
        const updatedInning = await prisma.inning.findUnique({
            where: { id: inning.id },
            include: { overs_data: { include: { balls: true } } }
        });
        if (updatedInning) {
            // Calculate total valid overs
            // This is complex to query efficiently every ball, but for now:
            let legalBalls = 0;
            updatedInning.overs_data.forEach(o => {
                o.balls.forEach(b => {
                    if (!['WIDE', 'NO_BALL'].includes(b.extra_type || '')) {
                        legalBalls++;
                    }
                });
            });
            const oversBowled = parseFloat((Math.floor(legalBalls / 6) + (legalBalls % 6) * 0.1).toFixed(1));
            await prisma.inning.update({
                where: { id: inning.id },
                data: { overs: oversBowled }
            });
            // Check for All Out or Max Overs
            if (updatedInning.wickets >= 10 || oversBowled >= maxOvers) {
                // End of Inning
                // If it was 2nd inning, Match Completed
                if (inning_number === 2) {
                    await prisma.match.update({
                        where: { id },
                        data: { status: 'COMPLETED' }
                    });
                }
            }
        }
        res.json({ success: true, data: ball });
    }
    catch (error) {
        console.error('Error recording ball:', error);
        res.status(500).json({ success: false, error: 'Failed to record ball' });
    }
};
