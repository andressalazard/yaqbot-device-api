import express from 'express';
import yaqbotRoutes from './routes/yaqbot.routes';


require('dotenv').config();

const app= express();
const port = process.env.PORT || 3003;

app.use('/yaqbot', yaqbotRoutes);

app.use((req, res, next)=>{
    console.log(`[${req.method} ${req.url}]`)
    next();
});

app.get('/',(req,res)=>{
    res.send('Servidor funcionando correctamente');
});

app.listen(3003,'0.0.0.0',()=>{
    console.log(`SERVER RUNNING ON PORT ${port}`)
})

