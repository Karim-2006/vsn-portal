import {} from 'express';
import prisma from '../lib/prisma.js';
export const addPerformance = async (req, res) => {
    try {
        const { studentId, matchType, runs, wickets, fitnessScore, remarks, date } = req.body;
        const performance = await prisma.performance.create({
            data: {
                student_id: studentId,
                match_type: matchType,
                runs: runs ? parseInt(runs) : null,
                wickets: wickets ? parseInt(wickets) : null,
                fitness_score: fitnessScore ? parseInt(fitnessScore) : null,
                remarks,
                performance_date: new Date(date)
            }
        });
        res.json({ success: true, data: performance });
    }
    catch (error) {
        res.status(500).json({ success: false, error: 'Failed to add performance record' });
    }
};
export const getPerformance = async (req, res) => {
    try {
        const { studentId } = req.query;
        if (!studentId) {
            return res.status(400).json({ success: false, error: 'Student ID is required' });
        }
        const performance = await prisma.performance.findMany({
            where: { student_id: studentId },
            orderBy: { performance_date: 'desc' }
        });
        res.json({ success: true, data: performance });
    }
    catch (error) {
        res.status(500).json({ success: false, error: 'Failed to fetch performance records' });
    }
};
