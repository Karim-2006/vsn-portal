import {} from 'express';
import prisma from '../lib/prisma.js';
export const markAttendance = async (req, res) => {
    try {
        const { studentId, date, status, sessionType, remarks, checkInTime, checkOutTime } = req.body;
        // Upsert attendance record
        const attendance = await prisma.attendance.upsert({
            where: {
                student_id_attendance_date_session_type: {
                    student_id: studentId,
                    attendance_date: new Date(date),
                    session_type: sessionType || 'TRAINING'
                }
            },
            update: {
                status,
                remarks,
                check_in_time: checkInTime ? new Date(checkInTime) : undefined,
                check_out_time: checkOutTime ? new Date(checkOutTime) : undefined
            },
            create: {
                student_id: studentId,
                attendance_date: new Date(date),
                status,
                session_type: sessionType || 'TRAINING',
                remarks,
                check_in_time: checkInTime ? new Date(checkInTime) : undefined,
                check_out_time: checkOutTime ? new Date(checkOutTime) : undefined
            }
        });
        // Create Audit Log
        if (req.user) {
            await prisma.auditLog.create({
                data: {
                    action: 'MARK_ATTENDANCE',
                    entity: 'Attendance',
                    entityId: attendance.id,
                    details: JSON.stringify({ studentId, date, sessionType, status, remarks }),
                    performedBy: req.user.userId
                }
            });
        }
        res.json({ success: true, data: attendance });
    }
    catch (error) {
        console.error('Error marking attendance:', error);
        res.status(500).json({ success: false, error: 'Failed to mark attendance' });
    }
};
export const getAttendance = async (req, res) => {
    try {
        const { studentId, dateFrom, dateTo, sessionType } = req.query;
        const where = {};
        if (studentId)
            where.student_id = studentId;
        if (sessionType)
            where.session_type = sessionType;
        if (dateFrom || dateTo) {
            where.attendance_date = {};
            if (dateFrom)
                where.attendance_date.gte = new Date(dateFrom);
            if (dateTo)
                where.attendance_date.lte = new Date(dateTo);
        }
        const attendance = await prisma.attendance.findMany({
            where,
            orderBy: { attendance_date: 'desc' },
            include: { student: { select: { first_name: true, last_name: true, player_role: true, photo_url: true } } }
        });
        res.json({ success: true, data: attendance });
    }
    catch (error) {
        console.error('Error fetching attendance:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch attendance' });
    }
};
