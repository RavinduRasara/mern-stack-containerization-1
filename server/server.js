

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

//import User model
const User = require('./User');

const app = express();
app.use(express.json());
app.use(cors());

//connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
.then(() => {
  console.log("Connected to MongoDB");
}).catch(err => {
  console.log("MongoDB connection is failed:", err);
});

//api route to create a new user
app.post('/api/users', async (req, res) => {
    try {
        const user = new User(req.body);
        const result = await user.save();
        res.status(201).json({message: "User created successfully", data: result });
    } catch (error) {
        res.status(500).json({error: "Internal server error" + error});                                 
    }
}); 
//api route to get all users
app.get('/api/users', async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json({ message: "Users retrieved successfully", data: users });                    
    } catch (error) {
        res.status(500).json({ error: "Internal server error" + error });
    }
});                                                 

//listen to port
app.listen(5000, () => {
    console.log('Server is running on port 5000');
});                              

