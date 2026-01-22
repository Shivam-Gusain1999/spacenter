import { populate } from "dotenv";
import { Employ } from "../models/employes.model.js";
import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyyncHandler.js";

export const createdEmployes = asyncHandler(async (req, res)=>{

    const {name, servicePrice, isAvailable, serviceID, date, startTime, endTime} = req.body

    if([name, servicePrice, isAvailable, serviceID, date, startTime, endTime].some(filled => filled?.trim() === "")){
    throw new ApiError(409, "all fields required")
}
  const employAlreadyExist =  await Employ.findOne({
            name
    })
   if(employAlreadyExist){
    throw new ApiError(409, "employ already exist")
   }
             const employes =  await Employ.create({
             name,
             servicePrice,
             isAvailable,
             serviceID,       
             date,
             startTime,
             endTime
  })

  const employesCreate =await Employ.findById(employes._id)
  if(!employesCreate){
    throw new ApiError(500, "something went wrong to creating employes")
  }  
  return res.status(201).json(new ApiResponse( 200, "employes created successfully"))

})


export const updateEmployes = asyncHandler(async(req, res)=>{
    const {employID} = req.params
    const {name, servicePrice, isAvailable, serviceID, date, startTime, endTime} = req.body
    if(!employID){
      throw new ApiError(409, "employ id is required")
    }
  const updatedEmployes = await Employ.findByIdAndUpdate(employID, {

      name, servicePrice, isAvailable, serviceID, date, startTime, endTime, 
    },
  {
         new : true
      },
{populate : "service"}
  )
  if(!updatedEmployes){
    throw new ApiError(500, "employ not found")
  }

  return res.status(201).json(new ApiResponse(200, "employ updated successfully"))
})


export const deleteEmploy = asyncHandler(async(req, res)=>{

       const {employID} = req.params
      if(!employID){
        throw new ApiError(409, "emply id is required")
      }
      const deletedEmploy = await Employ.findByIdAndDelete(employID)
      if(!deletedEmploy){
          throw new ApiError(500, "employ not found")
      }

      return res.status(201).json(new ApiResponse(201, "employ deleted successfully"))
})




