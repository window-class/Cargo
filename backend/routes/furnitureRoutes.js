import express from 'express';

import {
    addFurn, 
    getAllFurns, 
    getFurnById, 
    deleteOne, 
    updateOne} from '../controllers/FurnCont.js'
import { protect } from '../middleware/authMiddleware.js';

    const route1 = express.Router();

    route1.use(protect);
    route1.post('/addFurniture', addFurn);
    route1.get('/getAllFurniture', getAllFurns);
    route1.get('/getFurniture/:id', getFurnById);
    route1.delete('/deleteFurniture/:id', deleteOne);
    route1.put('/updateFurniture/:id', updateOne);

    export default route1;
