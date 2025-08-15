import { Router } from "express";
import parentRouter from './parent.route.js';
import studentRouter from './student.route.js';
import teacherrRouter from './teacher.route.js';
import userRouter from './user.route.js';

const router = Router();

router
    .use('/parents', parentRouter)
    .use('/students', studentRouter)
    .use('/teachers', teacherrRouter)
    .use('/users', userRouter)

export default router;