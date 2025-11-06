import {Router} from 'express';
import { YaqbotController } from '../controllers/yaqbot.controller';

const router = Router();

router.get('/pump-water',YaqbotController.pumpWater);


export default router;
