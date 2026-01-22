import { User } from "../models/user.models.js";
import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyyncHandler.js";


const generateAccessAndRefreshToken = async(userId) => {
    try {
           const user = await User.findById(userId)
          const accessToken =   user.generateAccessToken()
           const refreshToken =  user.generateRefreshToken()

            user.refreshToken = refreshToken
            await user.save({validateBeforeSave : false})
            return {accessToken, refreshToken};

    } catch (error) {
        throw new ApiError(400, "something went wrong while creating token")
    }
         

}


const userRegister = asyncHandler (async(req, res)=>{

            const {name, email, password, role} = req.body

            console.log(name, email);
            

 if ([email, password, role].some(filled => filled?.trim() === "")) {
    throw new ApiError(400, "All fields are required")
  }
  const existedUser = await User.findOne({
    $or:[{name : name.toLowerCase()},
        {email : email.toLowerCase()}]

  })


  if(existedUser){
    throw new ApiError(409, "user is already exist")
  }

  let user
  try {
    user = await User.create({
        name: name.trim(),
        email:email.trim(),
        password,
        role
    })
  } catch (error) {
    throw new ApiError(409, "username or email already exist")
  }


  const createdUser = await User.findById(user._id).select( "-password -refreshToken" )
  if(!createdUser){
    throw new ApiError(500, "something went wrong while registering the user")
  }
  return res.status(201).json(new ApiResponse(200, createdUser, "user registered successfully"))
  
}) ///  yhan tk sahi chal rahi hai //  

const loginUser = asyncHandler(async (req, res) => {
    const {email, name, password} = req.body
    if(!email && !name){
        throw new ApiError(400, "all fields required")
    }
    const user =await User.findOne({
        $or : [{
            email : email?.toLowerCase()},
           { name : name?.toLowerCase()}
        ]
    })
if(!user){
        throw new ApiError(404, "user is not exist")
}

// console.log(email, name);

  const checkPassword =  await user.isPasswordCorrect(password)


  // console.log("it is ready")

  if(!checkPassword){
    throw new ApiError(400, "password is wrong")
  }

    const {accessToken, refreshToken} =  await generateAccessAndRefreshToken(user._id)

    console.log("yhn tak sahi chal raha 2")
   
    const loggedInUser = await User.findById(user._id).select( "-password -refreshToken" )

    const cookieOptions = {
        httpOnly : true,
        secure : true,
        samesite: "strict"

    }
    return res
    .status(200)
    .cookie("accessToken", accessToken, cookieOptions)
    .cookie("refreshToken", refreshToken, cookieOptions)
    .json(
        new ApiResponse(200, {user:loggedInUser, accessToken, refreshToken},
            "user loggedIn successfully"
        )
    )


})  /// yhen tk shai chl raha hai /// 
 
const logOutUser = asyncHandler((req, res)=>{

  console.log("kuch hora hai kya")
  
  User.findByIdAndUpdate(req.user?._id,
    {$unset : {refreshToken : 1}},
    {new : true}
  )

  const cookieOptions = {
  httpOnly : true,
  secure : true,
  samesite : "strict"
  }
  return res
  .status(200)
  .clearCookie("accessToken", cookieOptions)
  .clearCookie("refreshToken", cookieOptions)
  .json(new ApiResponse(200, "user loggedOut successfully"))

  // perfect working //

})


const refreshAccessToken = asyncHandler(async (req, res) => {
  const incomingRefreshToken =
    req.cookies?.refreshToken || req.body?.refreshToken

  if (!incomingRefreshToken) {
    throw new ApiError(401, "Unauthorized request")
  }

  let decoded
  try {
    decoded = jwt.verify(
      incomingRefreshToken,
      process.env.REFRESH_TOKEN_SECRET
    )
  } catch {
    throw new ApiError(401, "Invalid refresh token")
  }

  const user = await User.findById(decoded._id)
  if (!user || user.refreshToken !== incomingRefreshToken) {
    throw new ApiError(401, "Refresh token expired or reused")
  }

  const { accessToken, refreshToken } =
    await generateAccessAndRefreshToken(user._id)

  const cookieOptions = {
    httpOnly: true,
    secure: true,
    sameSite: "strict"
  }

  return res
    .status(200)
    .cookie("accessToken", accessToken, cookieOptions)
    .cookie("refreshToken", refreshToken, cookieOptions)
    .json(
      new ApiResponse(
        200,
        { accessToken, refreshToken },
        "Access token refreshed"
      )
    )
})

const updateCurrentUserPassword = asyncHandler(async (req, res)=>{
  //  console.log("update controller hit hua")
  //  console.log("body", req.body)
  
    const {oldpassword, newpassword} =  req.body;
   const user = await User.findById(req.user?._id);
   if(!user){
    throw new ApiError(400, "user is not login")
   }

   const isPasswordCorrect= await user.isPasswordCorrect(oldpassword)
   if(!isPasswordCorrect){
      throw new ApiError(400, "old password is incorrect")
   }

   user.password = newpassword
  await user.save({validateBeforeSave : false})

  return res
  .status(200).json(new ApiResponse(200, {}, "password updated successfully"))
 
// working perfectly //

})


const getCurrentUser = asyncHandler( async(req, res)=>{
    const user = await User.findById(req.user?._id).select("-password -refreshToken")
    if (!user) {
      throw new ApiError(404, "User not found")
    }
    return res.status(200).json(new ApiResponse(200, user, "current user fetched successfully"))
})



export {userRegister, loginUser, logOutUser, getCurrentUser, updateCurrentUserPassword, refreshAccessToken}