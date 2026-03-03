const productModel = require('../Models/ProductModel')

// Get product api - api/v1/products
exports.getProducts=async(req,res,next)=>{

   const products= await productModel.find({});

    res.json({
        success:true,
        products 
    })
}

// Get single product api - api/v1/product/id
exports.getsingleProduct=async(req,res,next)=>{
    try{
            
            const product=await productModel.findById(req.params.id)
    
        res.json({
           success:true,
           product
    })
} catch(error){
     res.status(404)({
           success:false,
           message:"unable to get product"
     })

}


}