import {} from 'express';
import prisma from '../lib/prisma.js';
export const createAnnouncement = async (req, res) => {
    try {
        const { title, content, priority } = req.body;
        // In a real app, adminId would come from req.user
        // But since we might not have seeded Admin table properly linked to User for all requests, 
        // we'll rely on the logic that only Admins hit this endpoint via Role Guard.
        // However, we need a valid Admin ID for the foreign key.
        // For MVP, let's assume the user IS an admin and we look up their Admin record.
        const userId = req.user?.userId;
        const admin = await prisma.admin.findUnique({ where: { user_id: userId } });
        if (!admin) {
            return res.status(403).json({ success: false, error: 'Admin profile not found' });
        }
        const announcement = await prisma.announcement.create({
            data: {
                admin_id: admin.id,
                title,
                content,
                priority
            }
        });
        res.json({ success: true, data: announcement });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Failed to create announcement' });
    }
};
export const getAnnouncements = async (req, res) => {
    try {
        const announcements = await prisma.announcement.findMany({
            orderBy: [
                { priority: 'desc' },
                { created_at: 'desc' }
            ],
            include: { admin: { select: { first_name: true, last_name: true } } }
        });
        res.json({ success: true, data: announcements });
    }
    catch (error) {
        res.status(500).json({ success: false, error: 'Failed to fetch announcements' });
    }
};
export const updateAnnouncement = async (req, res) => {
    try {
        const { id } = req.params;
        const data = req.body;
        const announcement = await prisma.announcement.update({
            where: { id },
            data
        });
        res.json({ success: true, data: announcement });
    }
    catch (error) {
        res.status(500).json({ success: false, error: 'Failed to update announcement' });
    }
};
export const deleteAnnouncement = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.announcement.delete({ where: { id } });
        res.json({ success: true, message: 'Announcement deleted' });
    }
    catch (error) {
        res.status(500).json({ success: false, error: 'Failed to delete announcement' });
    }
};
