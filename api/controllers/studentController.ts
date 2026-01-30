import { type Request, type Response } from 'express';
import bcrypt from 'bcrypt';
import prisma from '../lib/prisma.js';
import { generateSecurePassword } from '../lib/security.js';

export const getAllStudents = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 50;
    const search = req.query.search as string;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (search) {
        where.OR = [
            { first_name: { contains: search } }, // Case insensitive usually depends on DB collation
            { last_name: { contains: search } },
            { guardian_name: { contains: search } }
        ];
    }

    const [students, total] = await prisma.$transaction([
        prisma.student.findMany({
            where,
            skip,
            take: limit,
            include: { user: { select: { email: true } } },
            orderBy: { created_at: 'desc' }
        }),
        prisma.student.count({ where })
    ]);

    res.json({ 
        success: true, 
        data: students,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch students' });
  }
};

export const getStudentById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const student = await prisma.student.findUnique({
      where: { id },
      include: { user: { select: { email: true } } }
    });
    if (!student) return res.status(404).json({ success: false, error: 'Student not found' });
    res.json({ success: true, data: student });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch student' });
  }
};

export const createStudent = async (req: Request, res: Response) => {
  try {
    const { firstName, lastName, email, dateOfBirth, guardianName, guardianPhone, playerRole, medicalInfo } = req.body;
    const adminId = req.user?.userId;

    if (!adminId) {
        return res.status(401).json({ success: false, error: 'Unauthorized' });
    }

    // Check if email exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ success: false, error: 'Email already in use' });
    }

    const tempPassword = generateSecurePassword();
    const passwordHash = await bcrypt.hash(tempPassword, 10);

    const result = await prisma.$transaction(async (prisma) => {
      // Create User
      const user = await prisma.user.create({
        data: {
          email,
          password_hash: passwordHash,
          role: 'STUDENT',
        },
      });

      // Create Student
      const student = await prisma.student.create({
        data: {
          user_id: user.id,
          first_name: firstName,
          last_name: lastName,
          date_of_birth: new Date(dateOfBirth),
          guardian_name: guardianName,
          guardian_phone: guardianPhone,
          player_role: playerRole,
          medical_info: medicalInfo,
        },
      });

      // Create Audit Log
      await prisma.auditLog.create({
        data: {
          action: 'CREATE',
          entity: 'Student',
          entityId: student.id,
          performedBy: adminId,
          details: JSON.stringify({ name: `${firstName} ${lastName}`, email }),
        }
      });

      return { student, tempPassword };
    });

    res.status(201).json({ 
        success: true, 
        data: result.student,
        tempPassword: result.tempPassword, // Return one-time password
        message: 'Student created successfully' 
    });

  } catch (error) {
    console.error('Create student error:', error);
    res.status(500).json({ success: false, error: 'Failed to create student' });
  }
};

export const updateStudent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { firstName, lastName, email, dateOfBirth, guardianName, guardianPhone, playerRole, medicalInfo, is_active } = req.body;
    const adminId = req.user?.userId;

    if (!adminId) {
        return res.status(401).json({ success: false, error: 'Unauthorized' });
    }

    // Find existing student
    const existingStudent = await prisma.student.findUnique({
        where: { id },
        include: { user: true }
    });

    if (!existingStudent) {
        return res.status(404).json({ success: false, error: 'Student not found' });
    }

    const result = await prisma.$transaction(async (prisma) => {
        // Update User email if changed
        if (email && email !== existingStudent.user.email) {
             const emailExists = await prisma.user.findUnique({ where: { email } });
             if (emailExists) throw new Error('Email already in use');
             
             await prisma.user.update({
                 where: { id: existingStudent.user_id },
                 data: { email }
             });
        }

        // Update Student
        const student = await prisma.student.update({
            where: { id },
            data: {
                first_name: firstName,
                last_name: lastName,
                date_of_birth: dateOfBirth ? new Date(dateOfBirth) : undefined,
                guardian_name: guardianName,
                guardian_phone: guardianPhone,
                player_role: playerRole,
                medical_info: medicalInfo,
                is_active: is_active
            }
        });

        // Audit Log
        await prisma.auditLog.create({
            data: {
                action: 'UPDATE',
                entity: 'Student',
                entityId: id,
                performedBy: adminId,
                details: JSON.stringify({ changes: req.body }),
            }
        });

        return student;
    });

    res.json({ success: true, data: result });
  } catch (error: any) {
    console.error('Update student error:', error);
    res.status(500).json({ success: false, error: error.message || 'Failed to update student' });
  }
};

export const deleteStudent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const adminId = req.user?.userId;

    if (!adminId) {
        return res.status(401).json({ success: false, error: 'Unauthorized' });
    }
    
    const student = await prisma.student.findUnique({ where: { id } });
    if (!student) return res.status(404).json({ success: false, error: 'Student not found' });

    await prisma.$transaction(async (prisma) => {
        // Audit Log before delete
        await prisma.auditLog.create({
            data: {
                action: 'DELETE',
                entity: 'Student',
                entityId: id,
                performedBy: adminId,
                details: JSON.stringify({ name: `${student.first_name} ${student.last_name}`, userId: student.user_id }),
            }
        });

        // Delete Student (Cascading deletes might be needed for related records if not set in DB)
        // Manually delete related if needed, or rely on Schema
        await prisma.attendance.deleteMany({ where: { student_id: id } });
        await prisma.performance.deleteMany({ where: { student_id: id } });
        // Feedback?
        
        await prisma.student.delete({ where: { id } });
        await prisma.user.delete({ where: { id: student.user_id } });
    });

    res.json({ success: true, message: 'Student deleted successfully' });
  } catch (error) {
    console.error('Delete student error:', error);
    res.status(500).json({ success: false, error: 'Failed to delete student' });
  }
};