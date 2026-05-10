import express from 'express'

import {
    addImport,
    getAllImport,
    getImportById,
    deleteOne,
    UpdateOne
} from '../controllers/ImportCont.js'
import { protect } from '../middleware/authMiddleware.js';

const route2 = express.Router();
      route2.use(protect);
      route2.post('/addImport', addImport);
      route2.get('/getAllImport', getAllImport);
      route2.get('/getImportById/:id', getImportById);
      route2.delete('/deleteImport/:id', deleteOne);
      route2.put('/updateImport/:id', UpdateOne);

      export default route2;
