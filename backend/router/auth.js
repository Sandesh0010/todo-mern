const express =require('express');
const jwt= require('jsonwebtoken');
const User=require('../Models/User');


const router= express.Router();

// User Registration
router.post('/register', async (req,res)=>{

    const{username,password}=req.body;
    try{
    const user = new User({username, password});
    await user.save();
    res.status(200).json({message:"User Registered Successfully"});
    }
    catch{
     res.status(400).json({message:"User Registration Failed"});
    }

})


//Login Part

router.post('/login',async(req,res)=>{

const {username,password}=req.body;
const user = await User.findOne({username});

if(user && (await user.matchPassword(password))){
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.status(200).json({"token":token});
}
else{
    res.status(402).json({message:"Invalid Credentials"});
}



})

module.exports=router;

