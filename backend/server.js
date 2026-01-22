import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config()

const app = express();
const PORT = process.env.PORT || 3000;


//middleware
app.use(express.json());
app.use(cors());
app.use(helmet());// for the security purpose
app.use(morgan("dev"));


app.get('/', (req, res)=>{
    res.send('hello world')
})

app.listen(PORT, ()=>{
    console.log(`App is running in http://localhost:${PORT}`);
})