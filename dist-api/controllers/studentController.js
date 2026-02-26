import prisma from '../lib/prisma.js';
import bcrypt from 'bcrypt';
import { generateSecurePassword } from '../lib/security.js';
import { parseDate } from '../utils/dateParser.js';
export const getAllStudents = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 50;
        const search = req.query.search;
        const skip = (page - 1) * limit;
        const where = {};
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
    }
    catch (error) {
        console.error('Error fetching students:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch students' });
    }
};
export const getStudentById = async (req, res) => {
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
    }
    catch (error) {
        console.error('Error fetching student:', error);
        res.status(500).json({ error: 'Failed to fetch student' });
    }
};
export const createStudent = async (req, res) => {
    try {
        const { first_name, last_name, email, date_of_birth, guardian_name, guardian_phone, player_role, batting_style, bowling_style, medical_info } = req.body;
        const adminId = req.user?.userId;
        if (!adminId) {
            return res.status(401).json({ success: false, error: 'Unauthorized' });
        }
        // Check if user already exists
        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ success: false, error: 'Email already in use' });
        }
        const result = await prisma.$transaction(async (tx) => {
            // Create User account
            // Default password is first name lowercased + 123
            const defaultPassword = `${first_name.toLowerCase()}123`;
            const passwordHash = await bcrypt.hash(defaultPassword, 10);
            const user = await tx.user.create({
                data: {
                    email,
                    password_hash: passwordHash,
                    role: 'STUDENT',
                },
            });
            // Create Student profile
            const student = await tx.student.create({
                data: {
                    user_id: user.id,
                    first_name,
                    last_name,
                    date_of_birth: new Date(date_of_birth),
                    guardian_name,
                    guardian_phone,
                    player_role: player_role || 'All Rounder',
                    batting_style,
                    bowling_style,
                    medical_info,
                    is_active: true,
                },
            });
            await tx.auditLog.create({
                data: {
                    action: 'CREATE',
                    entity: 'Student',
                    entityId: student.id,
                    performedBy: adminId,
                    details: JSON.stringify({ name: `${first_name} ${last_name}`, email }),
                },
            });
            return student;
        });
        res.status(201).json({ success: true, data: result });
    }
    catch (error) {
        console.error('Error creating student:', error);
        res.status(500).json({ success: false, error: error.message || 'Failed to create student' });
    }
};
export const updateStudent = async (req, res) => {
    try {
        const { id } = req.params;
        const { first_name, last_name, email, date_of_birth, guardian_name, guardian_phone, player_role, batting_style, bowling_style, medical_info, is_active } = req.body;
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
        // Check email uniqueness if changed
        if (email && email !== existingStudent.user.email) {
            const emailExists = await prisma.user.findUnique({ where: { email } });
            if (emailExists) {
                return res.status(400).json({ success: false, error: 'Email already in use' });
            }
        }
        const result = await prisma.$transaction(async (tx) => {
            if (email && email !== existingStudent.user.email) {
                await tx.user.update({
                    where: { id: existingStudent.user_id },
                    data: { email },
                });
            }
            const updateData = {};
            if (first_name)
                updateData.first_name = first_name;
            if (last_name)
                updateData.last_name = last_name;
            if (date_of_birth)
                updateData.date_of_birth = new Date(date_of_birth);
            if (guardian_name)
                updateData.guardian_name = guardian_name;
            if (guardian_phone)
                updateData.guardian_phone = guardian_phone;
            if (player_role)
                updateData.player_role = player_role;
            if (batting_style)
                updateData.batting_style = batting_style;
            if (bowling_style)
                updateData.bowling_style = bowling_style;
            if (medical_info !== undefined)
                updateData.medical_info = medical_info;
            if (is_active !== undefined)
                updateData.is_active = is_active;
            const student = await tx.student.update({
                where: { id },
                data: updateData,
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
    }
    catch (error) {
        console.error('Error updating student:', error);
        res.status(500).json({ success: false, error: error.message || 'Failed to update student' });
    }
};
export const deleteStudent = async (req, res) => {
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
    }
    catch (error) {
        console.error('Error deleting student:', error);
        res.status(500).json({ success: false, error: 'Failed to delete student' });
    }
};
export const bulkImportStudents = async (req, res) => {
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
            errors: [],
            imported: [],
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
                            date_of_birth: parseDate(s.dateOfBirth),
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
            }
            catch (e) {
                results.failed++;
                results.errors.push(e.message);
            }
        }
        res.json({ success: true, data: results });
    }
    catch (error) {
        console.error('Bulk import error:', error);
        res.status(500).json({ success: false, error: 'Bulk import failed' });
    }
};
