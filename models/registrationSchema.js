const mongoose = require('mongoose');

const { Schema } = mongoose

const registrationSchema=new Schema({
    username:String,
    password:String,
    email:String

})

module.exports=mongoose.model("Registration",registrationSchema)