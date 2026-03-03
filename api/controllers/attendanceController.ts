import { type Request, type Response } from 'express';
import prisma from '../lib/prisma.js';
import { parseDate } from '../utils/dateParser.js';

export const markAttendance = async (req: Request, res: Response) => {
  try {
    const { studentId, date, status, sessionType, remarks, checkInTime, checkOutTime } = req.body;
    
    // Upsert attendance record
    const attendance = await prisma.attendance.upsert({
      where: {
        student_id_attendance_date_session_type: {
          student_id: studentId,
          attendance_date: parseDate(date),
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
        attendance_date: parseDate(date),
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
  } catch (error) {
    console.error('Error marking attendance:', error);
    res.status(500).json({ success: false, error: 'Failed to mark attendance' });
  }
};

export const getAttendance = async (req: Request, res: Response) => {
  try {
    const { studentId, dateFrom, dateTo, sessionType } = req.query;
    
    const where: any = {};
    if (studentId) where.student_id = studentId as string;
    if (sessionType) where.session_type = sessionType as string;
    
    if (dateFrom || dateTo) {
      where.attendance_date = {};
      if (dateFrom) where.attendance_date.gte = parseDate(dateFrom as string);
      if (dateTo) where.attendance_date.lte = parseDate(dateTo as string);
    }

    const attendance = await prisma.attendance.findMany({
      where,
      orderBy: { attendance_date: 'desc' },
      include: { student: { select: { first_name: true, last_name: true, player_role: true, photo_url: true } } }
    });
    
    res.json({ success: true, data: attendance });
  } catch (error) {
    console.error('Error fetching attendance:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch attendance' });
  }
};

export const searchStudentsForAttendance = async (req: Request, res: Response): Promise<void | Response> => {
  try {
    const { q, date, sessionType } = req.query as { q: string; date?: string; sessionType?: string };
    
    if (!q || q.length < 1) {
      res.json({ success: true, data: [] });
      return;
    }

    const searchTerm = q.toLowerCase();
    const attendanceDate = parseDate(date);
    const st = (sessionType as string) || 'TRAINING';

    // Search students and include their attendance for the specific date/session
    const students = await prisma.student.findMany({
      where: {
        OR: [
          { first_name: { contains: searchTerm } },
          { last_name: { contains: searchTerm } },
        ],
        is_active: true
      },
      take: 10,
      select: {
        id: true,
        first_name: true,
        last_name: true,
        player_role: true,
        photo_url: true,
        attendances: {
          where: {
            attendance_date: attendanceDate,
            session_type: st
          },
          select: {
            status: true,
            id: true
          },
          take: 1
        }
      }
    });

    const results = students.map(s => ({
      id: s.id,
      first_name: s.first_name,
      last_name: s.last_name,
      full_name: `${s.first_name} ${s.last_name}`,
      player_role: s.player_role,
      photo_url: s.photo_url,
      attendance_status: s.attendances[0]?.status || null,
      attendance_id: s.attendances[0]?.id || null
    }));

    res.json({ success: true, data: results });
  } catch (error) {
    console.error('Error searching students for attendance:', error);
    res.status(500).json({ success: false, error: 'Failed to search students' });
  }
};

export const bulkMarkAttendance = async (req: Request, res: Response) => {
  try {
    const { records } = req.body as { records: any[] };
    
    if (!Array.isArray(records)) {
      return res.status(400).json({ success: false, error: 'Invalid records format' });
    }

    const results = await prisma.$transaction(
      records.map(record => {
        return prisma.attendance.upsert({
          where: {
            student_id_attendance_date_session_type: {
              student_id: record.studentId,
              attendance_date: parseDate(record.date),
              session_type: record.sessionType || 'TRAINING'
            }
          },
          update: { 
            status: record.status,
            remarks: record.remarks,
            check_in_time: record.checkInTime ? new Date(record.checkInTime) : undefined,
            check_out_time: record.checkOutTime ? new Date(record.checkOutTime) : undefined
          },
          create: {
            student_id: record.studentId,
            attendance_date: parseDate(record.date),
            status: record.status,
            session_type: record.sessionType || 'TRAINING',
            remarks: record.remarks,
            check_in_time: record.checkInTime ? new Date(record.checkInTime) : undefined,
            check_out_time: record.checkOutTime ? new Date(record.checkOutTime) : undefined
          }
        });
      })
    );

    if (req.user) {
      await prisma.auditLog.create({
        data: {
          action: 'BULK_MARK_ATTENDANCE',
          entity: 'Attendance',
          entityId: 'multiple',
          details: JSON.stringify({ count: records.length }),
          performedBy: req.user.userId
        }
      });
    }

    res.json({ success: true, count: results.length });
  } catch (error) {
    console.error('Error bulk marking attendance:', error);
    res.status(500).json({ success: false, error: 'Failed to save bulk attendance' });
  }
};