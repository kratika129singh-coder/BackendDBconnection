const mongoose=require('mongoose');
mongoose.connect(`mongodb://localhost/mongopractice`);

const productSchema=mongoose.Schema({
        productname:String,
        productQuantity:String,
        productID:String
});

module.exports=mongoose.model("product", productSchema);