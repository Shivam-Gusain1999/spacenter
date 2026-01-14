import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({

    categoryName : {
        type : String,
        required : true,
        unique : true,
        trim : true
        
    },
    description : {
        type : String,
        required : true,
        trim : true
    }

}, {timestamps : true})
export const Category = mongoose.model("Category", categorySchema)