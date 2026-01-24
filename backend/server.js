import express from 'express';
import "dotenv/config";
import client from "./db.js";
import helmet from 'helmet';
import morgan from 'morgan';
import cors from 'cors';
import path from "path";
// import dotenv from 'dotenv';
import ProductRoute from './routes/ProductRoute.js'
import { aj } from './lib/arcjet.js';

// dotenv.config()
const app = express();
const PORT = process.env.PORT || 3000;
const __dirname = path.resolve();

// //connect to database
// client.connect()
//   .then(() => console.log("Database connected successfully"))
//   .catch(err => console.error("Database connection error", err));

//middleware
app.use(express.json());
app.use(cors());
app.use(
  helmet({
    contentSecurityPolicy: false,
  })
); // helmet is a security middleware that helps you protect your app by setting various HTTP headers
app.use(morgan("dev"));

//apply arcjet rate-limit to all routes
app.use( async (req, res, next)=>{
    try {
            const decision = await aj.protect(req,{
                requested: 1 //specifies that each request consumes 1 token
            });

            if(decision.isDenied()){
                if(decision.reason.isRateLimit()){
                    res.status(429).json({error: "Too many requests"})
                }
                else if(decision.reason.isBot()){
                    res.status(429).json({error: "Bot access denied"})
                }
                else{
                    res.status(429).json({error: "Forbidden"})
                }
            return;
            }

            //check for spoofed bots means the bot that is not acting like bot
            if(decision.results.some((results)=> results.reason.isBot() && results.reason.isSpoofed())){
                res.status(403).json({error: "Spoofed bot detected!"});
                return;
            }
        next()

    } catch (error) {
        console.log("Arcjet error", error);
        next(error);
    }
})

app.use('/api/products', ProductRoute);

if (process.env.NODE_ENV === "production") {
  // server our react app
  app.use(express.static(path.join(__dirname, "/frontend/dist")));

  app.get(/.*/, (req, res) => {
    res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
  });
}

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


// app.get("/health", async (req, res) => {
//   const result = await client.query("SELECT NOW()");
//   res.json(result.rows[0]);
// });

client.connect()
  .then(async () => {
    console.log("Database connected successfully");
    await initDB();
    app.listen(PORT, () => {
      console.log(`App is running at http://localhost:${PORT}`);
    });
  })
  .catch(err => console.error("Database connection error", err));
