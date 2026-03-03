const express = require('express');
const { getsingleProduct, getProducts } = require('../controllers/productController');
const router = express.Router();


router.route('/products').get(getProducts)
router.route('/products/:id').get(getsingleProduct)

module.exports=router;