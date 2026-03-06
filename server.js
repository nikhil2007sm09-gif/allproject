const express = require('express');
const mongoose = require("mongoose");
const app = express();
const port = 3000;
app.use(express.json());

// ===== MongoDB Connection =====
mongoose.connect("mongodb://127.0.0.1:27017/cakeShop")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log(err));


const usersSchema= { id : Number, name: String, email : String 
};
app.post('api/register ' , (req , res ) => {
    const user = req.body;
    // Here you Would normally add code to save the user to a database
    res.status(201).send({message : 'User registered Succssfully', users});
    try {
   } catch (error)
   {
    res.status(500).send({message : 'internal Server Error'});
}

app.post("/api/login", async (req, res) => {
    const { username, password } = req.body;

    try {
       
        const user = await Pandit.findOne({ username: username.trim() });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

       
        if (user.password !== password) {
            return res.status(401).json({ message: "Incorrect password" });
        }

        const userData = user.toObject();
        delete userData.password;  

        res.status(200).json({
            message: "Login successful",
            user: userData
        });

    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
}); 
})
  
app.get('/api/users' , (req , res) => {
    //Here you would normally fetch users from a database

    const users = [
        {id: 1, name: 'johe doe', email:nikhilgmail.com},
        {id:2, name: 'jane doe', email: janegmail.com}
    ]
})
 res.send({users}) 
 res.send({message : 'user fetched successfully'});
  
 app.delete('/api/users/:id', (req , res) => {
    const userID = req.params.id;
    //here you would normally delete the user from a database 
    res.send({message : `user with id ${userID} deleted successfully`});
 })
  
 const usersechma= { id : number , name: string ,email : string};
 app.put('/api/users/:id', (req , res) => {
    const userId = req.params.id;
    const updatedUser = req.body;
    //here you would normally update the user in a database
    res.send({message : ` user with id${userId} updated successfully`, user : updatedUser});
 })
//  const productSchema= { id : number , name: string , price : number};
//  app.get('/api/products', (req , res) => {
//     //here you would normally fetch products from a database
//     res.send({product});
//  })
//  const products= [
//     {id: 1, name: 'product 1', price :10.99}
//  ]
 
 
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
})