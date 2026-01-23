import express from 'express';
import { createProducts, getAllProducts } from '../controllers/PrroductController.js';

const router = express.Router();


//GET all products
router.get('/', getAllProducts);

//CREATE a product
router.post('/', createProducts)

export default router;