import { Category } from "../models/category.models.js";
import { Services } from "../models/services.models.js";
import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyyncHandler.js";

export const createServices = asyncHandler(async (req, res)=>{
        const {serviceName, servicePrice, duration, date, categoryID } = req.body
        if([serviceName, servicePrice, duration, date].some(field=> field?.trim() === "")){
            throw new ApiError(401, "all field required")
        }


      const existService = await Services.findOne({
            $or : [
                {
                serviceName : serviceName.trim()
            },
            
        ]
        })

        // console.log("ye existService hai", existService)


        if(existService){
            throw new ApiError(409, "service is already exist")
        }

       const service = await Services.create({
        serviceName,
        servicePrice,
        duration,
        date,
        categoryID
       })
       
      //  console.log("ye service hai", service)

      const createdService = await Services.findById(service._id)


      // console.log("ye createdService hai", createdService)

      if(!createdService){
        throw new ApiError(500, "something went wrong to creating service")
      }
      
      return res.status(201).json(new ApiResponse(200, "service created successfully"))

})


export const updateServices = asyncHandler(async(req, res)=>{
          const {serviceID} =  req.params
          const {serviceName, price, duration, date} = req.body

        if(!serviceID){
          throw new ApiError(409, "serviceID is required")

        }
         const service = await Services.findByIdAndUpdate(serviceID, {serviceName, price, duration, date},
            {new : true}
          ).populate("category")
         if(!service){
          throw new ApiError(500, "service not found")
         }
         return res.status(200).json(new ApiResponse(201, "service updated successfully"))
        
})


export const deleteService = asyncHandler(async (req, res) => {
  const { serviceID } = req.params;

  if (!serviceID) {
    throw new ApiError(400, "Service Id is required");
  }

  const deletedService = await Services.findByIdAndDelete(serviceID);

  if (!deletedService) {
    throw new ApiError(404, "Service not found");
  }

  return res.status(200).json(
    new ApiResponse(200, deletedService, "Service deleted successfully")
  );
});

export const getServicesCategory = asyncHandler(async (req, res) => {
  const { categoryID } = req.params;

  if (!categoryID) {
    throw new ApiError(400, "Category ID is required");
  }

  const services = await Services.find({
    category: categoryID
  }).populate("category", "categoryName");

  return res.status(200).json(
    new ApiResponse(200, services, "Services fetched by category")
  );
});
