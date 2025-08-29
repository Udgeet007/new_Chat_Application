import { User } from "../models/userModel.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';


export const register = async(req,res) =>{
  try {
    let {fullName, username, email, password, confirmPassword, gender} = req.body;
    if(!fullName || !username || !email || !password || !confirmPassword || !gender){
     return res.status(400).json({msg:"All fields are required", success:false})
    }
    if(password !== confirmPassword){
      return res.status(400).json({msg:"Password do not match", success:false});
    }

    const user = await User.findOne({email})
    if(user){
      return res.status(400).json({msg:"User already exists, please login", success:false});
    }
    let hashedPassword = await bcrypt.hash(password,10);

    //let profile Photo
    let maleProfilePhoto = `https://avatar.iran.liara.run/public/boy?username=${username}`;
    let femaleProfilePhoto = `https://avatar.iran.liara.run/public/girl=${username}`;
    
   let Account = await User.create({
      fullName,
      username,
      email,
      password:hashedPassword,
      profilePic: gender === 'male' ? maleProfilePhoto : femaleProfilePhoto,
      gender
    });
    return res.status(200).json({msg:"Account Created Successfully", success:true,Account })

  } catch (error) {
    res.status(500).json({msg:"Error in Creating Account", success:false, error:error.message});
  }
}


export const login = async(req,res) =>{
  try {
    const {username, email, password} = req.body;
    if(!username || !email || !password){
      res.status(400).json({msg:"All Fields Are Required", success:false});
    }
   const user = await User.findOne({email, username});
   if(!user){
    res.status(400).json({msg:"Account is not registered, pls register", success:false});
   }
   const isPasswordMatch = await bcrypt.compare(password, user.password);
   if(!isPasswordMatch){
     res.status(400).json({msg:"Incorrect Password", success:false});
   }
   let tokenData = {
    userId : user._id
   }
   let token = await jwt.sign(tokenData, process.env.SECRET_KEY, {expiresIn: '1d'});
   res.status(200).cookie('token',token, {maxAge:1*24*60*60*1000, httpOnly:true, sameSite:'strict'}).json({
    msg:"User Logged in Successfully",
    success:true,
    token,
    data:{
      userId: user._id,
      userName:user.username,
      fullName: user.fullName,
      email:user.email,
      profile:user.profilePic,
      gender:user.gender
    }
   })
  } catch (error) {
    res.status(500).json({msg:"Error in Login", success:false, error:error.message});
  }
}

export const logout = (req,res) =>{
  try {
    res.status(200).cookie("token","",{maxAge:0}).json({
      msg:"User Logged Out Successfully", success:true
    })
  } catch (error) {
    return res.status(500).json({msg:"Error in Logging Out", success:false, error:error.message});   
  }
}

export const getOtherUsers = async(req,res) =>{
  try {
    let LoggedInUserId = req.id;
    let otherUsers = await User.find({_id: {$ne:LoggedInUserId}}).select("-password");
    res.status(200).json({msg:"Users Fetched Successfully", success:true,otherUsers});
  } catch (error) {
     return res.status(500).json({msg:"Error in Getting User", success:false, error:error.message});   
  }
}