
import { Prisma } from "../prisma/generated/index.js";
import { prisma } from "../prisma/Client.js";

export async function create_hotel(hoteldata:Prisma.HotelCreateInput){
    try{
    const res=await prisma.hotel.create({data:hoteldata})
    return res;
    }
    catch(error){
        return error;
    }
    
}
export async function get_allhotel() {
    try{
      const result=await prisma.hotel.findMany();
      return result;
    }
    catch(e){
        return e;
    }
}
export async function get_hotelby_id(id :number) {
    try{
      const result=await prisma.hotel.findUnique({
        where :{
            id:id
        },
      })
      return result;
    }
    catch(e){
        return e;
    }
}