import prisma from '../lib/prisma.js';
export const getTournamentSummary = async (req, res) => {
    try {
        const [totalMatches, completedMatches, totalRuns, totalWickets] = await prisma.$transaction([
            prisma.match.count(),
            prisma.match.count({ where: { status: 'COMPLETED' } }),
            prisma.ball.aggregate({ _sum: { runs_scored: true, extras: true } }),
            prisma.ball.count({ where: { is_wicket: true } })
        ]);
        res.json({
            success: true,
            data: {
                totalMatches,
                completedMatches,
                totalRuns: (totalRuns._sum.runs_scored || 0) + (totalRuns._sum.extras || 0),
                totalWickets
            }
        });
    }
    catch (error) {
        console.error('Error fetching tournament summary:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch summary' });
    }
};
export const getTeamStandings = async (req, res) => {
    try {
        const matches = await prisma.match.findMany({
            where: { status: 'COMPLETED' },
            select: {
                home_team_name: true,
                away_team_name: true,
                winner: true
            }
        });
        const standings = {};
        const updateTeam = (team, isWinner, isDraw) => {
            if (!standings[team]) {
                standings[team] = { played: 0, won: 0, lost: 0, points: 0 };
            }
            standings[team].played++;
            if (isWinner) {
                standings[team].won++;
                standings[team].points += 2; // 2 points for win
            }
            else if (!isDraw) {
                standings[team].lost++;
            }
            else {
                standings[team].points += 1; // 1 point for draw/tie
            }
        };
        matches.forEach(match => {
            const isDraw = !match.winner;
            updateTeam(match.home_team_name, match.winner === match.home_team_name, isDraw);
            updateTeam(match.away_team_name, match.winner === match.away_team_name, isDraw);
        });
        const sortedStandings = Object.entries(standings)
            .map(([team, stats]) => ({ team, ...stats }))
            .sort((a, b) => b.points - a.points || b.won - a.won);
        res.json({ success: true, data: sortedStandings });
    }
    catch (error) {
        console.error('Error fetching standings:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch standings' });
    }
};
export const getTopPerformers = async (req, res) => {
    try {
        const type = req.query.type; // 'batting' or 'bowling'
        const limit = parseInt(req.query.limit) || 10;
        if (type === 'batting') {
            const topBatsmen = await prisma.ball.groupBy({
                by: ['batsman_name'],
                _sum: { runs_scored: true },
                _count: { ball_number: true },
                orderBy: { _sum: { runs_scored: 'desc' } },
                take: limit
            });
            const data = topBatsmen.map(s => ({
                name: s.batsman_name,
                value: s._sum.runs_scored || 0,
                subValue: s._count.ball_number, // balls faced
                label: 'Runs'
            }));
            return res.json({ success: true, data });
        }
        if (type === 'bowling') {
            const topBowlers = await prisma.ball.groupBy({
                by: ['bowler_name'],
                _count: { is_wicket: true },
                where: { is_wicket: true, NOT: { wicket_type: 'RUN_OUT' } },
                orderBy: { _count: { is_wicket: 'desc' } },
                take: limit
            });
            const data = topBowlers.map(s => ({
                name: s.bowler_name,
                value: s._count.is_wicket || 0,
                label: 'Wickets'
            }));
            return res.json({ success: true, data });
        }
        return res.status(400).json({ success: false, error: 'Invalid type' });
    }
    catch (error) {
        console.error('Error fetching top performers:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch performers' });
    }
};
