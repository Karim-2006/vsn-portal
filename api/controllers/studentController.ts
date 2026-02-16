import type { Request, Response } from 'express';
import prisma from '../lib/prisma.js';
import bcrypt from 'bcrypt';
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
        { first_name: { contains: search } },
        { last_name: { contains: search } },
        { guardian_name: { contains: search } },
      ];
    }

    const [students, total] = await prisma.$transaction([
      prisma.student.findMany({
        where,
        skip,
        take: limit,
        include: { user: { select: { email: true } } },
        orderBy: { created_at: 'desc' },
      }),
      prisma.student.count({ where }),
    ]);

    res.json({
      success: true,
      data: students,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching students:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch students' });
  }
};

export const getStudentById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const student = await prisma.student.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            email: true,
            role: true,
          },
        },
      },
    });

    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }

    res.json(student);
  } catch (error) {
    console.error('Error fetching student:', error);
    res.status(500).json({ error: 'Failed to fetch student' });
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

    const existingStudent = await prisma.student.findUnique({
      where: { id },
      include: { user: true },
    });

    if (!existingStudent) {
      return res.status(404).json({ success: false, error: 'Student not found' });
    }

    const result = await prisma.$transaction(async (tx) => {
      if (email && email !== existingStudent.user.email) {
        const emailExists = await tx.user.findUnique({ where: { email } });
        if (emailExists) throw new Error('Email already in use');
        await tx.user.update({
          where: { id: existingStudent.user_id },
          data: { email },
        });
      }

      const student = await tx.student.update({
        where: { id },
        data: {
          first_name: firstName,
          last_name: lastName,
          date_of_birth: dateOfBirth ? new Date(dateOfBirth) : undefined,
          guardian_name: guardianName,
          guardian_phone: guardianPhone,
          player_role: playerRole,
          medical_info: medicalInfo,
          is_active,
        },
      });

      await tx.auditLog.create({
        data: {
          action: 'UPDATE',
          entity: 'Student',
          entityId: id,
          performedBy: adminId,
          details: JSON.stringify({ changes: req.body }),
        },
      });

      return student;
    });

    res.json({ success: true, data: result });
  } catch (error: any) {
    console.error('Error updating student:', error);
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
    if (!student) {
      return res.status(404).json({ success: false, error: 'Student not found' });
    }

    await prisma.$transaction(async (tx) => {
      await tx.auditLog.create({
        data: {
          action: 'DELETE',
          entity: 'Student',
          entityId: id,
          performedBy: adminId,
          details: JSON.stringify({ name: `${student.first_name} ${student.last_name}`, userId: student.user_id }),
        },
      });

      await tx.attendance.deleteMany({ where: { student_id: id } });
      await tx.performance.deleteMany({ where: { student_id: id } });
      await tx.matchSquad.deleteMany({ where: { student_id: id } });

      await tx.student.delete({ where: { id } });
      await tx.user.delete({ where: { id: student.user_id } });
    });

    res.json({ success: true, message: 'Student deleted successfully' });
  } catch (error) {
    console.error('Error deleting student:', error);
    res.status(500).json({ success: false, error: 'Failed to delete student' });
  }
};

export const bulkImportStudents = async (req: Request, res: Response) => {
  try {
    const { students } = req.body;
    const adminId = req.user?.userId;

    if (!adminId) {
      return res.status(401).json({ success: false, error: 'Unauthorized' });
    }

    if (!Array.isArray(students)) {
      return res.status(400).json({ success: false, error: 'Invalid data format. Expected array of students.' });
    }

    const results = {
      success: 0,
      failed: 0,
      errors: [] as any[],
      imported: [] as { email: string; tempPassword: string }[],
    };

    for (const [index, s] of students.entries()) {
      try {
        if (!s.email || !s.firstName || !s.lastName) {
          throw new Error(`Row ${index + 1}: Missing required fields (email, firstName, lastName)`);
        }

        const email = s.email.toLowerCase().trim();

        const existing = await prisma.user.findUnique({ where: { email } });
        if (existing) {
          throw new Error(`Row ${index + 1}: Email ${email} already exists`);
        }

        const tempPassword = generateSecurePassword();
        const passwordHash = await bcrypt.hash(tempPassword, 10);

        await prisma.$transaction(async (tx) => {
          const user = await tx.user.create({
            data: {
              email,
              password_hash: passwordHash,
              role: 'STUDENT',
            },
          });

          const student = await tx.student.create({
            data: {
              user_id: user.id,
              first_name: s.firstName,
              last_name: s.lastName,
              date_of_birth: s.dateOfBirth ? new Date(s.dateOfBirth) : new Date(),
              guardian_name: s.guardianName,
              guardian_phone: s.guardianPhone,
              player_role: s.role || 'BATSMAN',
              medical_info: s.medicalInfo,
            },
          });

          await tx.auditLog.create({
            data: {
              action: 'CREATE',
              entity: 'Student',
              entityId: student.id,
              performedBy: adminId,
              details: JSON.stringify({ name: `${s.firstName} ${s.lastName}`, email, source: 'bulk_import' }),
            },
          });
        });

        results.success++;
        results.imported.push({ email, tempPassword });
      } catch (e: any) {
        results.failed++;
        results.errors.push(e.message);
      }
    }

    res.json({ success: true, data: results });
  } catch (error) {
    console.error('Bulk import error:', error);
    res.status(500).json({ success: false, error: 'Bulk import failed' });
  }
};
