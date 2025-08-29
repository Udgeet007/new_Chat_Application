import jwt from 'jsonwebtoken';


export const isAuthenticated = async(req,res,next)=>{
  try {
    const token = await req.cookies.token;
    // console.log(token);
    if(!token){
      res.status(401).json({msg:"User is Not Authenticated", success:false});
    }
    const decode = await jwt.verify(token, process.env.SECRET_KEY);
    if(!decode){
      res.status(401).status({msg:"Token is Not Correct", success:false});
    }
    req.id = decode.userId;
    next();
  } catch (error) {
    res.status(500).json({msg:"Error in Authentication", success:false, error:error.message});
  }
} 