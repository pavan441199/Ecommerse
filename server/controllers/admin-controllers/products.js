const { uploadToCloudinary } = require("../../helpers/clodinary");
const Product = require("../../models/products");


const handleProductController = async (req, res) => {


    try {
        const b64 = Buffer.from(req.file.buffer).toString('base64');
        const url = `data:${req.file.mimetype};base64,${b64}`;
        const result = await uploadToCloudinary(url);
        res.status(200).json({
            message: "Product added successfully",
            success: true,
            data: result
        })

    } catch (error) {
        console.log(error, "some error occurred at handleProductController")
        res.status(500).json({
            message: error.message,
            success: false
        })

    }
}



const handleAddProductController = async (req, res) => {

    try {
        const { image, title, description, price, salePrice, category, brand, totalStock } = req.body;
        const newlyCreatedProduct = await Product.create({
            image,
            title,
            description,
            price,
            salePrice,
            category,
            brand,
            totalStock
        });

        res.status(200).json({
            message: "Product added successfully",
            success: true,
            data: newlyCreatedProduct
        })

    } catch (error) {
        console.log(error, "some error occurred at handleAddProductController")
        res.status(500).json({
            message: error.message,
            success: false
        })
    }

}

const handleAllProductsController = async (req, res) => {

    try {
        const allProducts = await Product.find({});
        res.status(200).json({
            message: "All products fetched successfully",
            success: true,
            data: allProducts
        })

    } catch (error) {
        console.log(error, "some error occurred at handleAllProductsController")
        res.status(500).json({
            message: error.message,
            success: false
        })
    }

}


const handleUpdateProductController = async (req, res) => {

    try {

        const { id } = req.params;
        const { image, title, description, price, salePrice, category, brand, totalStock } = req.body;
        let updatedProduct = await Product.findById(id);

        if (!updatedProduct) {
            return res.status(404).json({
                message: "Product not found to update",
                success: false
            })
        }

        updatedProduct.title = title || updatedProduct.title;
        updatedProduct.description = description || updatedProduct.description;
        updatedProduct.price = price === "" ? 0 : price || updatedProduct.price;
        updatedProduct.salePrice = salePrice === "" ? 0 : salePrice || updatedProduct.salePrice;
        updatedProduct.category = category || updatedProduct.category;
        updatedProduct.brand = brand || updatedProduct.brand;
        updatedProduct.totalStock = totalStock || updatedProduct.totalStock;
        updatedProduct.image = image || updatedProduct.image;

        await updatedProduct.save();

        res.status(200).json({
            message: "Product updated successfully",
            success: true,
            data: updatedProduct
        })


    } catch (error) {
        console.log(error, "some error occurred at handleUpdateProductController")
        res.status(500).json({
            message: error.message,
            success: false
        })
    }

}


const handleDeleteProductController = async (req, res) => {

    try {
        const { id } = req.params;
        const deletedProduct = await Product.findByIdAndDelete(id);

        if (!deletedProduct) {
            return res.status(404).json({
                message: "Product not found to delete",
                success: false
            })
        }

        res.status(200).json({
            message: "Product deleted successfully",
            success: true,
            data: deletedProduct
        })

    } catch (error) {
        console.log(error, "some error occurred at handleDeleteProductController")
        res.status(500).json({
            message: error.message,
            success: false
        })
    }

}





module.exports = {
    handleProductController,
    handleAddProductController,
    handleAllProductsController,
    handleUpdateProductController,
    handleDeleteProductController
}