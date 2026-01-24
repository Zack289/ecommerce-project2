import { json } from "express";
import client from "../db.js"


export const getProducts = async (req, res)=>{
    try {
        const products = await client.query(`
            select * from products 
            order by created_at desc
            `);
            console.log("Fetched Products", products)
            res.status(200).json({success: true, data: products.rows})
    } catch (error) {
        console.log("Error in getProducts function", error);
        res.status(500).json({success: false, message: "Internal Server Error!"})
    }
}


export const createProducts = async (req, res)=>{
    const {name, price, image} = req.body;

    if(!name || !price || !image){
        return res.status(404).json({success: false, message: 'All filds are required!'})
    }

    try {
         const newProducts =await client.query(
                 `INSERT INTO products(name, price, image) 
                  VALUES($1, $2, $3) 
                  RETURNING *`,
                [name, price, image]
            );

            console.log("New products added", newProducts.rows[0] );
            res.status(201).json({success: true, data: newProducts.rows[0] })
    } catch (error) {
        console.log("Error in createOProduct function", error)
         res.status(500).json({success: false, message: "Internal Server Error!"})
    }
}

export const getProduct = async (req, res)=>{
    const { id } = req.params;

    try {
        const product = await client.query(`
            select * from products
            where id = ${id}
            `);
            res.status(200).json({success: true, data: product.rows[0]})
    } catch (error) {
        console.log("Error in getProduct function", error)
        res.status(500).json({success: false, message: "Internal Server Error!"})
    }
}

export const updateProduct = async (req, res)=>{
    const { id } = req.params;
    const {name, price, image} = req.body;

     // Validation
  if (!name || !price || !image) {
    return res.status(400).json({ success: false, message: "All fields are required!" });
  }

    try {
                const updatedProducts = await client.query(
                    `UPDATE products
                    SET name=$1, price=$2, image=$3
                    WHERE id=$4
                    RETURNING *`,
                    [name, parseFloat(price), image, id]
                );

            if(updatedProducts.length === 0){
                res.status(404).json({success:false, message: "Product not found!"})
            }

            res.status(200).json({success: true, data: updatedProducts.rows[0]})
    } catch (error) {
        console.log("Error in updatePoducts function", error)
        res.status(500).json({success: false, message: "Internal Server Error!"})
    }

}

export const deleteProduct = async (req, res)=>{
    const { id } = req.params;

    try {
      const deletedProduct = await client.query(`
            delete from products
            where id=${id}
            returning *
            `);

            if(deletedProduct.length === 0){
                res.status(404).json({success:false, message: "Product not found!"})
            }

          res.status(200).json({success: true, data: deletedProduct.rows[0]})  
    } catch (error) {
        console.log("Error in deleteProduct function", error)
        res.status(500).json({success: false, message: "Internal Server Error!"})
    }
}