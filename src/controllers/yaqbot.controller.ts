import {Request, Response} from 'express';
import { initPin, setOutput, togglePin, writePin } from '../service/yaqbot.service';


export class YaqbotController {

    static async pumpWater(req:Request, res:Response){
        initPin(7);
        togglePin(7);
        setTimeout(()=>{
            togglePin(7);    
        },1000) //delay

        return res.json({message:`Planta regada con éxito - Fecha de riego: ${new Date().toString()}`})

    }
}