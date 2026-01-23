import express from 'express';
import "dotenv/config";
import client from "./db.js";
import helmet from 'helmet';
import morgan from 'morgan';
import cors from 'cors';
import dotenv from 'dotenv';
import ProductRoute from './routes/ProductRoute.js'

dotenv.config()
const app = express();
const PORT = process.env.PORT || 3000;

//connect to database
client.connect()
  .then(() => console.log("Database connected successfully"))
  .catch(err => console.error("Database connection error", err));

//middleware
app.use(express.json());
app.use(cors());
app.use(helmet());// for the security purpose
app.use(morgan("dev"));


app.use('/api/products', ProductRoute);

async function initDB() {
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        image VARCHAR(255) NOT NULL,
        price DECIMAL(10,2) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log("Products table created or already exists");
  } catch (error) {
    console.error("Error initDB:", error);
  }
}


app.get("/health", async (req, res) => {
  const result = await client.query("SELECT NOW()");
  res.json(result.rows[0]);
});

initDB().then(()=>{
    
app.listen(PORT, ()=>{
    console.log(`App is running in http://localhost:${PORT}`);
})
})