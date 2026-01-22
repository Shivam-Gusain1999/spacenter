import { Category } from "../models/category.models.js";
import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyyncHandler.js";

export const createCategory = asyncHandler(async(req, res) =>{

const {categoryName, description} = req.body

if([categoryName, description].some(filled => filled?.trim() === "")){
    throw new ApiError(409, "all fields required")
}
const catAlreadyExist = await Category.findOne({
    $or :  [{categoryName},
        {description}
    ]
})

if(catAlreadyExist){
    throw new ApiError(409, " category already exist")
}

 const category = await Category.create({
    categoryName,
    description
})
 
const createdCategory = await Category.findById(category._id)

if(!createdCategory){
    throw new ApiError(500, "something went wrong to creating category")

}

return res.status(201).json(new ApiResponse(200, "category created successfully"))

  // single by single ke lie usefull hai, agar bulk me categories add karne hai to array ka use hoga alg treeke se controller banega,  sahi chlra hai yhn tak //   
})


export const updateCategory = asyncHandler(async(req, res)=>{
   const {categoryID} = req.params
   const {categoryName, description} = req.body
   
   if(!categoryID){
    throw new ApiError(400, "category id is required")
   }

    // console.log(categoryName, categoryID, description)
    
   const updateCategory =  await Category.findByIdAndUpdate(categoryID, {categoryName, description}, {new : true})
   if(!updateCategory){
    throw new ApiError(500, "no category is found")
   }
   return res.status(200).json(new ApiResponse(201, "category updated successfully"))
})

export const getCategories = asyncHandler(async (req, res) => {
const categories = await Category.find();
res.status(200).json(new ApiResponse(200, categories, "Categories fetched")); // get wala bhi sahi chlra hai //
});


export const deleteCategory = asyncHandler(async (req, res) => {
  const { categoryID } = req.params
  console.log(categoryID)
  if (!categoryID) {
    throw new ApiError(400, "Category id is required")
  }

  const deletedCategory = await Category.findByIdAndDelete(categoryID)

  if (!deletedCategory) {
    throw new ApiError(404, "Category not found")
  }

  return res.status(200).json(
    new ApiResponse(200, null, "Category deleted successfully")
  )
})


