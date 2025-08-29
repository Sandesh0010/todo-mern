const express= require('express');

require('dotenv').config();
const mongoose =require('mongoose');
const cors =require('cors');
const authRouters= require('./router/auth.js');
const todoRouters=require('./router/Todo.js');


const app = express();
app.use(cors());
app.use(express.json());


//Router Endpoints

// app.use('/api/auth',authRouters);
app.use('/api/auth',authRouters);
app.use('/api/todos',todoRouters);




mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("Database Connected");
    })
    .catch((error) => {
        console.log(error.message);
    });

app.listen( process.env.PORT,() =>console.log("Server is running"));



