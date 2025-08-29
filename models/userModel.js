import mongoose from "mongoose";


const userModel = new mongoose.Schema({
  fullName:{
    type:String,
    required: true,
  },
  username:{
    type: String,
    required: true,
    unique: true,
  },
  email:{
    type: String,
    unique:true
  },
  password:{
    type:String,
  },
  confirmPassword:{
    type:String,
  },
  profilePic:{
    type:String,
    default: "",
  },
  gender:{
    type:String,
    enum:["male", "female"],
    required:true,
  }
}, {timestamps:true});


export const User = mongoose.model('User', userModel);