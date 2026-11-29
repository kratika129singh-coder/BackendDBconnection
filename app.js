const express=require('express')
const app=express();
const userModel=require('./usermodel');
const productModel=require("./productmodel")

app.get("/",(req,res)=>{
      res.send("hello");
});
app.get("/usercreate",async (req,res)=>{
    let createduser = await userModel.create({
        name:"Mohan",  
        email:"Mohan1singh@gmail.com",
        username:"Mohan"
    })
    res.send(createduser);
})

app.get("/userread",async (req,res)=>{
    let users = await userModel.find();
    res.send(users);
})


app.get("/userupdate",async (req,res)=>{
    let updatedeuser = await userModel.findOneAndUpdate(
        {username: "Kratika"},
        {name:"Ates I like you"})

        res.send(updatedeuser);
})

app.get("/userdelete",async (req,res)=>{
     let users=await userModel.findOneAndDelete({username:'Kratika'})
     res.send(users);
})


app.get("/productcreate" ,async (req,res)=>{
     let createdproduct = await productModel.create({
              productID:2,
              productname:'Lip Balm',
              productQuantity:2
     });
            res.send(createdproduct);
})
app.get("/productread",async (req,res)=>{
    let products=await productModel.find();
    res.send(products);
})
app.get("/productupdate",async (req,res)=>{
    let updatedproduct=await productModel.findOneAndUpdate(
         { productID:2},
         { productname:'phone'},
         { productQuantity:5});

        res.send(updatedproduct);
})
app.get("/productdelete",async (req,res)=>{
    let products=await productModel.findOneAndDelete('productID:2')

         res.send(products);})
app.listen(3000);