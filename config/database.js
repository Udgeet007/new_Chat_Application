import mongoose from "mongoose";



const connectToDB = async() =>{
  await mongoose.connect(process.env.MONGODB_URI).then(()=>{
    console.log('MongoDB Connected')
  }).catch((error) =>{
    console.log('Error in Connecting MongoDB', error);
  })
}

export default connectToDB;