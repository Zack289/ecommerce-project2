import express from 'express';
import { createProducts, getProducts, getProduct, updateProduct, deleteProduct } from '../controllers/PrroductController.js';

const router = express.Router();


//GET all products
router.get('/', getProducts);

//GET a product
router.get('/:id', getProduct);

//CREATE a product
router.post('/', createProducts)

//update a product
router.put('/:id', updateProduct)

//delte a product
router.delete('/:id', deleteProduct)

export default router;