import { Booking } from "../models/booking.models.js";
import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyyncHandler.js";



export const createBooking = asyncHandler(async(req, res)=>{
      
const {name, email, phoneNumber, serviceNote, userID} = req.body

if([name, email, phoneNumber].some(filled => filled?.trim() === "")){
    throw new ApiError(409, "all fields required")
}
const bookingAlreadyExist = await Booking.findOne({
    $or :  [{name},
        {email},{phoneNumber}
    ]
})

if(bookingAlreadyExist){
    throw new ApiError(409, " booking already exist")
}

 const category = await Booking.create({
    name,
    email,
    phoneNumber,
    serviceNote,
    userID
})
 
const createdBooking = await Booking.findById(category._id)

if(!createdBooking){
    throw new ApiError(500, "something went wrong to creating category")

}

return res.status(201).json(new ApiResponse(200, "booking created successfully"))

})


export const updateBookings = asyncHandler(async(req, res)=>{
   const {bookingID} = req.params
   const {name, email, phoneNumber, serviceNote} = req.body
   
   if(!bookingID){
    throw new ApiError(400, "booking id is required")
   }
   const updateBooking =  await Booking.findByIdAndUpdate(bookingID, {name, email, phoneNumber, serviceNote}, {new : true})
   if(!updateBooking){
    throw new ApiError(500, "no bookng is found")
   }
   return res.status(200).json(new ApiResponse(201, "booking updated successfully"))
})
