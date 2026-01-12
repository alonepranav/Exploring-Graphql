import dotenv from 'dotenv';
dotenv.config();
import express, { Router } from 'express';
import mongoose from 'mongoose';

const router: Router = express.Router();

router.get('/mongo', async (req, res) => { 
    try {
        const mongoUri = process.env.MONGODB_URI;
        if (!mongoUri) {
            return res.json({
                success: false,
                message: "MongoDB URI not configured"
            });
        }

        if (mongoose.connection.readyState === 1) {
            return res.json({
                success: true,
                message: "MongoDB connected",
                uri: mongoUri,
                status: 'connected'
            });
        }

        res.json({
            success: false,
            message: "MongoDB not connected",
            status: 'disconnected'
        });
    } catch (error: unknown) {
        res.json({
            success: false,
            message: "Error checking MongoDB status",
            error: 'Unknown error'
        });
    }
});

router.get('/health', (req, res) => {
    res.json({
        success: true,
        message: "Server running properly",
        status: 'ok'
    });
});

router.get('/info', (req, res) => {
    res.json({
        success: true,
        message: "",
        service: 'products',
        version: '1.0.0',
        timestamp: new Date().toISOString()
    });
});

export default router;