
const Product = require("../../models/products");

const getFilteredProductsController = async (req, res) => {



    try {

   const {category=[],brand=[],sortBy="price-lowtohigh"} =req.query
  let filters = {};

if(category.length){
    filters.category = {$in:category.split(",")};
}

if(brand.length){
    filters.brand = {$in:brand.split(",")};
}

let sort= {};

switch(sortBy){
    case "price-lowtohigh":
        sort.price = 1;
        break;
    case "price-hightolow":
        sort.price = -1;
        break;
    case "rating-highto-low":
        sort.rating = -1;
        break;
    case "rating-lowto-high":
        sort.rating = 1;
        break;
    default:
        sort.price = 1;
        break;
}



        const Products = await Product.find({...filters}).sort(sort);
        res.status(200).json({
            message: "All products fetched successfully",
            success: true,
            data: Products
        })

    } catch (error) {
        console.log(error, "some error occurred at getFilteredProductsController")
        res.status(500).json({
            message: error.message,
            success: false
        })
    }

}


const getProductDetailsController = async (req,res)=>{
   try{

    const {id} = req.params;
    const product = await Product.findById(id);
    if(!product){
        return res.status(404).json({
            message:"Product not found",
            success:false
        })
    }
    res.status(200).json({
        message:"Product fetched successfully",
        success:true,
        data:product
    })

   }catch(error){
    console.log(error,"some error occurred at getProductDetailsController")
    res.status(500).json({
        message:error.message,
        success:false
    })
   } 
}
module.exports = { getFilteredProductsController,getProductDetailsController };