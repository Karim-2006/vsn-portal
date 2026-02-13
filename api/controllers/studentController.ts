import type { Request, Response } from 'express';
import prisma from '../lib/prisma.js';
import bcrypt from 'bcrypt';

export const getAllStudents = async (req: Request, res: Response) => {
  try {
    const students = await prisma.student.findMany({
      include: {
        user: {
          select: {
            email: true,
            role: true,
          },
        },
      },
      orderBy: {
        last_name: 'asc',
      },
    });
    res.json(students);
  } catch (error) {
    console.error('Error fetching students:', error);
    res.status(500).json({ error: 'Failed to fetch students' });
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
    const updates = req.body;

    const student = await prisma.student.update({
      where: { id },
      data: updates,
    });

    res.json(student);
  } catch (error) {
    console.error('Error updating student:', error);
    res.status(500).json({ error: 'Failed to update student' });
  }
};

export const deleteStudent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    // Get student to find user_id
    const student = await prisma.student.findUnique({
      where: { id },
      select: { user_id: true },
    });

    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }

    // Delete student and user in transaction
    await prisma.$transaction([
      prisma.student.delete({ where: { id } }),
      prisma.user.delete({ where: { id: student.user_id } }),
    ]);

    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    console.error('Error deleting student:', error);
    res.status(500).json({ error: 'Failed to delete student' });
  }
};

export const bulkImportStudents = async (req: Request, res: Response) => {
  try {
    const { students } = req.body;
    // @ts-ignore - user property added by auth middleware
    const adminId = req.user?.userId;

    if (!Array.isArray(students)) {
        return res.status(400).json({ success: false, error: 'Invalid data format. Expected array of students.' });
    }

    const results = {
      success: 0,
      failed: 0,
      errors: [] as any[]
    };

    for (const [index, s] of students.entries()) {
        try {
             if (!s.email || !s.firstName || !s.lastName) {
                 throw new Error(`Row ${index + 1}: Missing required fields (email, firstName, lastName)`);
             }

             // Normalize email
             const email = s.email.toLowerCase().trim();

             const existing = await prisma.user.findUnique({ where: { email } });
             if (existing) {
                 throw new Error(`Row ${index + 1}: Email ${email} already exists`);
             }

             const tempPassword = 'ChangeMe123!';
             const passwordHash = await bcrypt.hash(tempPassword, 10);

             await prisma.$transaction(async (tx) => {
                 const user = await tx.user.create({
                     data: {
                         email,
                         password_hash: passwordHash,
                         role: 'STUDENT'
                     }
                 });

                 await tx.student.create({
                     data: {
                         user_id: user.id,
                         first_name: s.firstName,
                         last_name: s.lastName,
                         date_of_birth: s.dateOfBirth ? new Date(s.dateOfBirth) : new Date(),
                         guardian_name: s.guardianName,
                         guardian_phone: s.guardianPhone,
                         player_role: s.role || 'BATSMAN',
                        medical_info: s.medicalInfo
                    }
                 });
             });
             results.success++;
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
