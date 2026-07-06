const express = require('express');
const database = require('./config/database');
const User = require('./models/user');
const user = require('./models/user');
const app = express();

// middleware to read the json from the enduser
app.use(express.json())

app.post("/signup", async (req, res) => {

    //requesst body should be sending from the user
    console.log(req.body)
    // instance of an user model
    const user = new User(req.body);

    try{
        await user.save()
        res.send("User created successfully")
    }
    catch (err) {
        res.status(400).send("error creating the user..." + err.message)
    }
})

// GET user by emailID
app.get("/user", async (req, res) => {
    const emailId = req.body.emailId
    const users = await User.find({emailId});
    if(!users.length) {
       res.status(404).send("User not found")
    }
    else{
        res.send(users)
    }
    
})

// Delete user
app.delete("/user", async (req, res) => {
    const userId = req.body.userId;
    try{
        const user =await  User.findByIdAndDelete(userId);
        res.send("User deleted successfully")
    }
     catch (err){
      res.send("Something went wrong")
   }
})

// Update user
app.patch("/user", async (req, res) => {
    const userId = req.body.userId;
    const data = req.body;
    try{
        const user = await  User.findByIdAndUpdate(userId, data);
        res.send("User updated successfully")
    }
     catch (err){
      res.send("Something went wrong")
   }
})

// find by email and update
app.patch("/updatebyfilterUser", async(req, res) => {
    const emailId = req.body.emailId;
    const data = req.body;
    try{
        const user = await  User.findOneAndUpdate({emailId}, data);
        res.send("User updated successfully by emailid")
    }
     catch (err){
      res.send("Something went wrong")
   }

})


// GET all the users
app.get("/feed", async (req, res) => {
   const emailId = req.body.emailId;
   try{
       const users = await User.find();
       res.send(users)
   }
   catch (err){
      res.send("Something went wrong")
   }
})

database().then(()=> {
    console.log("Connection established successfully");
    app.listen(7777, ()=>{
    console.log("server is successfully listening on port no 7777......")
})
}).catch((err)=> {
    console.log("Error with connecting the database")
})
