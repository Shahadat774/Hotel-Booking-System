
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
export async function create_hotel_category(hoteldata:Prisma.Room_categoryUncheckedCreateInput){
    try{
    const res=await prisma.room_category.create({data:hoteldata})
    return res;
    }
    catch(error){
        return error;
    }
    
}

export async function create_room(hoteldata:Prisma.RoomUncheckedCreateInput[]){
    try{
    const res=await prisma.room.createMany({
        data:hoteldata,
        skipDuplicates: true,
    })
    return res;
    }
    catch(error){
        return error;
    }
    
}
export async function gettotal_room_category(){
    try{
    const res=await prisma.room_category.findMany();
    return res;
    }
    catch(error){
        return error;
    }
    
}

export async function update_hotel_rating(id:number,rating:number) {
    try{
      const result=await prisma.hotel.update({
        where:{id},
        data:{rating},
      });
      return result;
    }
    catch(e){
        return e;
    }
}

export async function update_hotel_ratingnumber(id:number,ratingCount:number) {
    try{
      const result=await prisma.hotel.update({
        where:{id},
        data:{ratingCount},
      });
      return result;
    }
    catch(e){
        return e;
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

export async function get_hotel_rooms(hotel_id:number,room_type:any,DOA:Date) {
    try{
      const result=await prisma.room.findMany({
        where: {
            DOA,
        room_category: {
          hotel_id,
           room_type ,
       },
      },
     include: {
       room_category: true,
     }
      });
      return result;
    }
    catch(e){
        return e;
    }
}

export async function update_room_bookingid(id:number,booking_id:number) {
    try{
      const result=await prisma.room.update({
        where:{id},
        data:{booking_id},
      });
      return result;
    }
    catch(e){
        return e;
    }
}