import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import bodyParser from 'body-parser'
import dotenv from 'dotenv'

import route1 from './routes/furnitureRoutes.js'
import route2 from './routes/importRoutes.js'
import route3 from './routes/exportRoutes.js'
import router4 from './routes/reportRoutes.js'
import authRouter from './routes/authRoutes.js'

const app= express();
      app.use(express.json({ limit: '1mb' }));
      app.use(bodyParser.json({ limit: '1mb' }));
      app.use(cors());
      dotenv.config();

      app.use('/api', authRouter);
      app.use('/api', route1);
      app.use('/api', route2);
      app.use('/api', route3);
      app.use('/api', router4);

const PORT = process.env.PORT || 9091;
const MONGO = process.env.MONGO;

mongoose.connect(MONGO).then(()=>{
    console.log("MongoDB connected on path:", MONGO);
    app.listen(PORT, ()=>{
        console.log("Server runs via port:", PORT);
    })
}).catch((error)=>{
    console.log("Failed to start server due to mistakes like:", error);
})
