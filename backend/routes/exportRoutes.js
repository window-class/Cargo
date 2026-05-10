import express from 'express'

import {
    addExport,
    getAllExport,
    getExportById,
    deleteOne,
    UpdateOne
} from '../controllers/ExportCont.js'
import { protect } from '../middleware/authMiddleware.js';

const route3 = express.Router();
      route3.use(protect);
      route3.post('/addExport', addExport);
      route3.get('/getAllExport', getAllExport);
      route3.get('/getExportById/:id', getExportById);
      route3.delete('/deleteExport/:id', deleteOne);
      route3.put('/updateExport/:id', UpdateOne);

      export default route3;
