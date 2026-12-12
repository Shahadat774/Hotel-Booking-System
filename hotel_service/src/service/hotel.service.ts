import type { Prisma } from "../prisma/generated/index.js";
import { create_hotel, create_hotel_category, update_hotel_rating, update_hotel_ratingnumber } from "../repository/hotel.js";

export const Make_hotel_service=async(data:Prisma.HotelCreateInput)=>{
  try{
   const result=await create_hotel(data);
   return result;
  }
  catch(e){
    return e;
  }
}

export const Make_hotel_category_service=async(data:Prisma.Room_categoryUncheckedCreateInput)=>{
  try{
   const result=await create_hotel_category(data);
   return result;
  }
  catch(e){
    return e;
  }
}

export const Updaterating=async(id:number,rating:number)=>{
  try{
   const result=await update_hotel_rating(id,rating);
   return result;
  }
  catch(e){
    return e;
  }
}
export const Updateratingcount=async(id:number,ratingcount:number)=>{
  try{
   const result=await update_hotel_ratingnumber(id,ratingcount);
   return result;
  }
  catch(e){
    return e;
  }
}