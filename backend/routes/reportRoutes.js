import express from 'express'
import { getReport } from '../controllers/reportCont.js'
import { protect } from '../middleware/authMiddleware.js';

const router4 = express.Router();

router4.get('/report', protect, getReport);
export default router4;

// http://localhost:8391/api/report
