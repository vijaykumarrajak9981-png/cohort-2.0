/**
 * sever  ko create karna 
 */
const express = require('express');
const app=express();
const notemodel=require('./models/notes.model');
app.use(express.json());

app.post('/notes',async(req,res)=>{
    const {title,description,age}=req.body;

    const note= await notemodel.create({
        title,description,age
    })

    res.status(201).json({
        message:"note created successfully",note
    })
})

module.exports=app;