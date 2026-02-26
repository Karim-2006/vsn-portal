import prisma from '../lib/prisma.js';
export const searchContent = async (req, res) => {
    try {
        const query = req.query.q;
        if (!query || query.length < 2) {
            return res.json({
                success: true,
                data: {
                    matches: [],
                    announcements: [],
                    players: []
                }
            });
        }
        const searchTerm = query.toLowerCase();
        // Run searches in parallel
        const [matches, announcements, players] = await Promise.all([
            // Search Matches
            prisma.match.findMany({
                where: {
                    OR: [
                        { home_team_name: { contains: searchTerm } },
                        { away_team_name: { contains: searchTerm } },
                        { venue: { contains: searchTerm } },
                        { match_type: { contains: searchTerm } }
                    ]
                },
                take: 5,
                orderBy: { date: 'desc' },
                select: {
                    id: true,
                    home_team_name: true,
                    away_team_name: true,
                    date: true,
                    match_type: true,
                    venue: true
                }
            }),
            // Search Announcements
            prisma.announcement.findMany({
                where: {
                    OR: [
                        { title: { contains: searchTerm } },
                        { content: { contains: searchTerm } }
                    ],
                    target_audience: 'ALL' // Only public announcements
                },
                take: 5,
                orderBy: { created_at: 'desc' },
                select: {
                    id: true,
                    title: true,
                    created_at: true
                }
            }),
            // Search Players (Students) - Basic info only
            prisma.student.findMany({
                where: {
                    OR: [
                        { first_name: { contains: searchTerm } },
                        { last_name: { contains: searchTerm } }
                    ],
                    is_active: true
                },
                take: 5,
                select: {
                    id: true,
                    first_name: true,
                    last_name: true,
                    player_role: true
                }
            })
        ]);
        // Log search analytics (simple console log for now, could be DB)
        console.log(`[Search] Query: "${query}" - Results: M:${matches.length} A:${announcements.length} P:${players.length}`);
        res.json({
            success: true,
            data: {
                matches,
                announcements,
                players
            }
        });
    }
    catch (error) {
        console.error('Search error:', error);
        res.status(500).json({ success: false, error: 'Search failed' });
    }
};
