import { json } from "express";
import client from "../db.js"


export const getProducts = async (req, res)=>{
    try {
        const products = await client.query(`
            select * from products 
            order by created_at desc
            `);
            console.log("Fetched Products", products)
            res.status(200).json({success: true, data: products})
    } catch (error) {
        console.log("Error in getProducts function", error);
        res.status(500).json({success: false, message: "Internal Serber Error!"})
    }
}


export const createProducts = async (req, res)=>{
    const {name, price, image} = req.body;

    if(!name || !price || !image){
        return res.status(404).json({success: false, message: 'All filds are required!'})
    }

    try {
         const newProducts = await client.query(`
            insert into products(name,price,image)
            values(${name}, ${price}, ${image})
            returning *
            `)
            console.log("New products added", newProducts[0] );
            res.status(201).json({success: true, data: newProducts[0] })
    } catch (error) {
        console.log("Error in createOProduct function", error)
         res.status(500).json({success: false, message: "Internal Serber Error!"})
    }
}

export const getProduct = async (req, res)=>{
    const { id } = req.params;

    try {
        const product = await client.query(`
            select * from products
            where id = ${id}
            `);
            res.status(200).json({success: true, data: product[0]})
    } catch (error) {
        console.log("Error in getProduct function", error)
        res.status(500).json({success: false, message: "Internal Serber Error!"})
    }
}

export const updateProduct = async (req, res)=>{
    const { id } = req.params;
    const {name, price, image} = req.body;

    try {
        const updatedPoducts = await client.query(`
            update products
            set name=${name}, price=${price}, image=${image}
            where id=${id}
            returning *
            `)

            if(updatedPoducts.length === 0){
                res.status(404).json({success:false, message: "Product not found!"})
            }

            res.status(200).json({success: true, data: updatedPoducts[0]})
    } catch (error) {
        console.log("Error in updatePoducts function", error)
        res.status(500).json({success: false, message: "Internal Serber Error!"})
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

          res.status(200).json({success: true, data: deletedProduct[0]})  
    } catch (error) {
        console.log("Error in deleteProduct function", error)
        res.status(500).json({success: false, message: "Internal Serber Error!"})
    }
}