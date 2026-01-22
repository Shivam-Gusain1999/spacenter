import mongoose, { Schema } from "mongoose";

const employSchema = new mongoose.Schema({

    name : {
        type : String,
        required : true,
        unique : true,
        trim : true
        
    },
    servicePrice : {
        type : Number,
        required : true,
        trim : true
    },
    isAvailable:{
        type : Boolean,
        default : false 
    },
    service:{
        type: Schema.Types.ObjectId,
        ref: "Service"
    }, 
        date : {type : Date,
        required : true
    },
  
     startTime: { type: String,
        required : true
      },

     endTime: { type: String,
        required : true
     }
    

}, {timestamps : true})
export const Employ = mongoose.model("Employ", employSchema)