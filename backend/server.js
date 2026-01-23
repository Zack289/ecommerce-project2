import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import cors from 'cors';
import dotenv from 'dotenv';
import ProductRoute from './routes/ProductRoute.js'

dotenv.config()

const app = express();
const PORT = process.env.PORT || 3000;


//middleware
app.use(express.json());
app.use(cors());
app.use(helmet());// for the security purpose
app.use(morgan("dev"));


app.use('/api/products', ProductRoute)

app.listen(PORT, ()=>{
    console.log(`App is running in http://localhost:${PORT}`);
})