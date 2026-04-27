const mongoose=require('mongoose');

const noteschema=new mongoose.Schema({
    title:String,
    description:String,
})

// crud operations ke liye model banana
const notemodel=mongoose.model("notes",noteschema);

module.exports=notemodel;