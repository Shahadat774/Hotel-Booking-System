import type { Prisma } from "../prisma/generated/index.js";
import { create_hotel, create_hotel_category } from "../repository/hotel.js";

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