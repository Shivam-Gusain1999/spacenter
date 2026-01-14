import mongoose, { Schema } from "mongoose";

const bookingSchema = new mongoose.Schema({

    name : {
        type : String,
        required : true,
        trim : true
        
    },
    phoneNumber : {
        type : String,
        required : true,
        unique : true,
        trim : true
    },
  email :  {
         type : String,
         required : true,
         trim : true,
         unique : true
    },
    serviceNote : {
            type : String,
            required : true,
            trim : true
    },
    user : {
        type : Schema.Types.ObjectId,
        ref : "User"
    }
    

}, {timestamps : true})

export const Booking = mongoose.model("Booking", bookingSchema)