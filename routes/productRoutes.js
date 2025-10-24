import express from "express";
import { addProduct, disableProduct, getAllProducts, getSingleProduct, updateProduct } from "../controllers/productController.js";
const router = express.Router();
router.post("/addProduct", addProduct)
router.get("/getAllProduct", getAllProducts)
router.get("/getproduct/:id", getSingleProduct)
router.put("/updateProduct/:id", updateProduct)
router.delete("/disableProduct/:id", disableProduct)
export default router