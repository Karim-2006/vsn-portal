import prisma from '../lib/prisma.js';
export const getTopBatsmen = async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 10;
        const topBatsmen = await prisma.ball.groupBy({
            by: ['batsman_name'],
            _sum: {
                runs_scored: true
            },
            _count: {
                ball_number: true // balls faced
            },
            orderBy: {
                _sum: {
                    runs_scored: 'desc'
                }
            },
            take: limit
        });
        // Format the response
        const stats = topBatsmen.map(stat => ({
            name: stat.batsman_name,
            runs: stat._sum.runs_scored || 0,
            balls: stat._count.ball_number || 0,
            strike_rate: stat._count.ball_number ? ((stat._sum.runs_scored || 0) / stat._count.ball_number * 100).toFixed(2) : '0.00'
        }));
        res.json({ success: true, data: stats });
    }
    catch (error) {
        console.error('Error fetching top batsmen:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch top batsmen' });
    }
};
export const getTopBowlers = async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 10;
        const topBowlers = await prisma.ball.groupBy({
            by: ['bowler_name'],
            _count: {
                is_wicket: true, // Wickets taken
                ball_number: true // Balls bowled
            },
            where: {
                is_wicket: true,
                // Exclude run outs if possible, but schema stores wicket_type as nullable string.
                // We can filter where wicket_type is NOT RUN_OUT.
                NOT: {
                    wicket_type: 'RUN_OUT'
                }
            },
            orderBy: {
                _count: {
                    is_wicket: 'desc'
                }
            },
            take: limit
        });
        // We also need runs conceded to calculate economy. 
        // This is harder with single groupBy. We might need a separate query or raw query.
        // For now, let's just return wickets.
        const stats = topBowlers.map(stat => ({
            name: stat.bowler_name,
            wickets: stat._count.is_wicket || 0,
            // balls: stat._count.ball_number || 0 // This count is only for wicket balls, not total balls bowled.
        }));
        res.json({ success: true, data: stats });
    }
    catch (error) {
        console.error('Error fetching top bowlers:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch top bowlers' });
    }
};
export const getPublicMatches = async (req, res) => {
    try {
        const matches = await prisma.match.findMany({
            orderBy: { date: 'desc' },
            include: {
                innings: true
            }
        });
        res.json({ success: true, data: matches });
    }
    catch (error) {
        console.error('Error fetching public matches:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch matches' });
    }
};
export const getPublicMatchById = async (req, res) => {
    try {
        const { id } = req.params;
        const match = await prisma.match.findUnique({
            where: { id },
            include: {
                innings: {
                    include: {
                        overs_data: {
                            include: {
                                balls: true
                            }
                        }
                    }
                },
                squads: {
                    include: {
                        player: true
                    }
                }
            }
        });
        if (!match) {
            return res.status(404).json({ success: false, error: 'Match not found' });
        }
        res.json({ success: true, data: match });
    }
    catch (error) {
        console.error('Error fetching match details:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch match details' });
    }
};
