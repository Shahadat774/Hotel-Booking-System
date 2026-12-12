import type { Prisma } from "../prisma/generated/client.js";
import axios from 'axios';
import { CreateReview, GetARVReview, GetNumberOfReview } from "../repository/review.js";
export const ReviewLogic=async(data:Prisma.reviewCreateInput)=>{
   try{
     const result= await CreateReview(data);
     const rating :any=await GetARVReview(data.hotelid);
     const ratingnumber=await GetNumberOfReview(data.hotelid);
     const response = await axios.post(process.env.REVIEW_API+"/rating", {
          rating: Math.round(rating._avg.rating) ?? 0,
          id: data.hotelid,},
          {
            timeout: 10_000,   
          });
     const reviewresponse = await axios.post(process.env.REVIEW_API+"/ratingnumber", {
          id:data.hotelid,
          ratingnumber: ratingnumber,},
          {
            timeout: 10_000,   
          });   
          
      return result    
    
   }
   catch(e){
    return e;
   }

} 