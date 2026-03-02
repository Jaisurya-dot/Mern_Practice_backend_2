import exprss from "express";
import { createProduct, deleteProduct, getProductById, getProducts, updateProduct } from "../controllers/product.controller.js";  

const router = exprss.Router(); 
router.post('/products', createProduct);
router.get('/products' , getProducts)
router.get('/products/:id' , getProductById)
router.delete('/products/:id', deleteProduct)
router.put('/products/:id', updateProduct)
 
export default router;