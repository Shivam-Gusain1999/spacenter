import mongoose, { Schema } from "mongoose";

const serviceSchema = new mongoose.Schema({
        serviceName : {
            type : String,
            required : true,
            unique : true,
            trim : true
        },
        servicePrice : {
            type : Number,
            required : true

        }, 
         duration : {
            type : String,
            required : true
        },
        date: {
            type: String,
            required : true
        },
        category : {
            type : Schema.Types.ObjectId,
            ref : "Category"
        }

}, {timestamps : true})

export const Services = mongoose.model("Services", serviceSchema)