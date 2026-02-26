import prisma from '../lib/prisma.js';
export const getDashboardStats = async (req, res) => {
    try {
        const [students, forms, publicReports] = await Promise.all([
            prisma.student.count({ where: { is_active: true } }),
            prisma.formImport.count(),
            prisma.announcement.count({ where: { target_audience: 'ALL' } })
        ]);
        res.json({
            success: true,
            data: {
                students,
                forms,
                public: publicReports
            }
        });
    }
    catch (error) {
        console.error('Error fetching dashboard stats:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch dashboard stats' });
    }
};
export const getRecentActivity = async (req, res) => {
    try {
        const logs = await prisma.auditLog.findMany({
            take: 5,
            orderBy: { createdAt: 'desc' },
            include: {
                actor: {
                    select: {
                        email: true,
                        role: true
                    }
                }
            }
        });
        const activity = logs.map(log => ({
            id: log.id,
            user: log.performedBy ? (log.actor?.email || 'Unknown User') : 'System',
            action: log.action,
            entity: log.entity,
            time: log.createdAt
        }));
        res.json({ success: true, data: activity });
    }
    catch (error) {
        console.error('Error fetching recent activity:', error);
        // Return empty array to gracefully degrade
        res.json({ success: true, data: [] });
    }
};
export const getPerformanceOverview = async (req, res) => {
    try {
        // Get student registrations for the last 6 months
        const sixMonthsAgo = new Date();
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
        sixMonthsAgo.setDate(1); // Start of the month
        sixMonthsAgo.setHours(0, 0, 0, 0);
        const registrations = await prisma.student.findMany({
            where: {
                created_at: {
                    gte: sixMonthsAgo
                }
            },
            select: {
                created_at: true
            }
        });
        // Process data to group by month
        const monthlyData = new Map();
        const months = [];
        // Initialize last 6 months
        for (let i = 0; i < 6; i++) {
            const d = new Date();
            d.setMonth(d.getMonth() - i);
            const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
            monthlyData.set(key, 0);
            months.unshift(key); // Order from oldest to newest
        }
        registrations.forEach(reg => {
            const date = new Date(reg.created_at);
            const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            if (monthlyData.has(key)) {
                monthlyData.set(key, (monthlyData.get(key) || 0) + 1);
            }
        });
        const chartData = months.map(key => {
            const [year, month] = key.split('-');
            const date = new Date(parseInt(year), parseInt(month) - 1);
            return {
                month: date.toLocaleDateString('en-US', { month: 'short' }), // Jan, Feb...
                count: monthlyData.get(key) || 0
            };
        });
        res.json({ success: true, data: chartData });
    }
    catch (error) {
        console.error('Error fetching performance overview:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch performance overview' });
    }
};
