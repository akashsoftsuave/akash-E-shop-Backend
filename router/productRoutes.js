const router = require('express').Router();
const productPostValidator = require('../controller/product/productValidator').productPostValidator;


// router.post('/create', productPostValidator, productController.createProduct);
// router.put('/updateList/:id', productPostValidator, productController.updateProduct);
// router.get('/list', productController.listProducts);
// router.get('/list/:id', productController.getProductById);
// router.delete('/deleteList/:id', productController.deleteProduct);

module.exports = router;