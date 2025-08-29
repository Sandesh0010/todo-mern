const express=require('express');
const jwt=require('jsonwebtoken');

const Todo=require('../Models/Todo');
const protect=require('../middleware/authMiddleware.js');

const router= express.Router();

// Add a new todo

router.post('/',protect, async(req,res)=>{

    const {title,task,user:_id}=req.body;

    try{
        const todo= new Todo({title,task,user:_id});
        await todo.save();
        res.status(200).json({todo});

    }
    catch(error){
        res.status(402).json({"message":error.message});
    }

})


// Get data of todos

router.get('/',protect,async(req,res)=>{

    try{

    const todo= await Todo.find({user:req.User._id});
    res.status(200).json(todo);

    } 
    
    catch(error){
        res.status(402).json({message:error.message});
    }
})

// Delete a todo

router.delete('/:id',protect,async(req,res)=>{
    
    const id=req.params.id;

    try{
        const todo= await Todo.findByIdAndDelete(id);
        res.status(200).json({message:"Todo item Deleted Successfully"});
    }
    catch(error){
        res.status(402).json({message:error.message});
    }
})

// Update a todo

router.patch('/:id',protect,async(req,res)=>{
    const id=req.params.id;
    const {task}=req.body;
    try{
        const todo= await Todo.findByIdAndUpdate(id,{task});
        res.status(200).json({todo, message:"Todo item Updated Successfully"});
    }
    catch(error){ 
        res.status(402).json({message:error.message});
    }
    
})


module.exports=router;