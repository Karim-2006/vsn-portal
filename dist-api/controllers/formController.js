import {} from 'express';
import prisma from '../lib/prisma.js';
export const saveFormImport = async (req, res) => {
    try {
        const { title, data } = req.body;
        // Validate data is JSON
        if (typeof data !== 'string') {
            // assume it came as object
            req.body.data = JSON.stringify(data);
        }
        const formImport = await prisma.formImport.create({
            data: {
                title,
                data: typeof data === 'object' ? JSON.stringify(data) : data,
                isVisible: false
            }
        });
        res.json({ success: true, data: formImport });
    }
    catch (error) {
        console.error('Save form error:', error);
        res.status(500).json({ success: false, error: 'Failed to save form data' });
    }
};
export const getFormImports = async (req, res) => {
    try {
        const imports = await prisma.formImport.findMany({
            orderBy: { createdAt: 'desc' }
        });
        res.json({ success: true, data: imports });
    }
    catch (error) {
        res.status(500).json({ success: false, error: 'Failed to fetch form imports' });
    }
};
export const toggleFormVisibility = async (req, res) => {
    try {
        const { id } = req.params;
        const { isVisible } = req.body;
        const formImport = await prisma.formImport.update({
            where: { id },
            data: { isVisible }
        });
        res.json({ success: true, data: formImport });
    }
    catch (error) {
        res.status(500).json({ success: false, error: 'Failed to update visibility' });
    }
};
export const deleteFormImport = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.formImport.delete({ where: { id } });
        res.json({ success: true, message: 'Deleted successfully' });
    }
    catch (error) {
        res.status(500).json({ success: false, error: 'Failed to delete' });
    }
};
export const getPublicForms = async (req, res) => {
    try {
        const forms = await prisma.formImport.findMany({
            where: { isVisible: true },
            orderBy: { createdAt: 'desc' }
        });
        res.json({ success: true, data: forms });
    }
    catch (error) {
        res.status(500).json({ success: false, error: 'Failed to fetch public reports' });
    }
};
