import { User } from "../models/user.models.js";
import { ApiError } from "../utils/apiError.js";
import { asyncHandler } from "../utils/asyyncHandler.js";
import jwt from "jsonwebtoken"

const jwtVerify = asyncHandler (async (req, res, next)=> {

//    console.log("middleware me kuch hora hai kya")
try {
   const token =  req.cookies?.accessToken || req.header("Authorization").replace("Bearer ", "")
    // console.log(token)
   if(!token){
    throw new ApiError(401, "unAuthorized request")
   }


//    console.log("token mill gaya")


   const decodedToken =  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)

//    console.log(decodedToken)

  const user = await User.findById(decodedToken?._id).select( "-password -refreshToken" )

//    console.log("token verfication successfull")

//    console.log(user)

 

  if(!user){
    throw new ApiError(401, "user is not authorized")
  }

  
  req.user = user;

//   console.log("shippa")
  next()
} catch (error) {
    throw new ApiError(401, "invalid access token")
}

})

const adminVerify = asyncHandler(async (req, res, next)=>{
  
  if(req.user.role !== "admin"){
        throw new ApiError(400, "admin access only")
  }
  next()

})

/// ye wala bhi sahi kaam kar raha hai //

export {jwtVerify, adminVerify}