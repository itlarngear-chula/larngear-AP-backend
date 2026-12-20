import express from 'express';

const router = express.Router();

router.get('/', async (req, res) => {
    res.send({
        success: true,
        message: `Server is running watching ${process.env.SHEET_NAME}`,
    });
});

router.get('/health', (req, res) => {
    res.status(200).json({
        status: 'ok',
        service: 'AP Chatbot Backend',
        timestamp: new Date().toISOString(),
    });
});

export default router;
