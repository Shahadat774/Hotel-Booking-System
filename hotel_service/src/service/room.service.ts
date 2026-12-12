import { create_room, get_hotel_rooms, gettotal_room_category, update_room_bookingid } from "../repository/hotel.js";

export const createRoomsForNextDays = async () => {
  

  const hotel_for_rooms_create:any= await gettotal_room_category()  ;
  const rows: { room_category_id: number; room_number: number; DOA: Date }[] = [];
  const startDate = new Date();
  let a=0
  for (let n = 0; n < hotel_for_rooms_create.length; n++) {
  
  for(let i=0;i<hotel_for_rooms_create[n].totalrooms;i++){
  for (let d = 0; d < 5; d++) {
      const doa = new Date(startDate);
      doa.setDate(doa.getDate() + d);


      rows.push({
        room_category_id: hotel_for_rooms_create[n].id,
        room_number: a+100,
        DOA: doa,
      });
      a=a+1
    }
   }
  }


  const result:any = await create_room(rows)
  return { requested: rows.length, inserted: result.length };
};

export const Findrooms=async(id:number,type:any,doa:Date)=>{
  try{
    const now = new Date();
    const d = new Date(doa);

      if (isNaN(doa.getTime())) {
      return ("Invalid Date" );
       }

     if (now <= doa) {
       const result=await get_hotel_rooms(id,type,doa);
       return result;
     }
     else{
       return ("Invalid Date" );
     }
   }
  catch(e){
    return e;
  }
}

export const UpdateRoomBookingId=async(id:number,bookingid:number)=>{
  try{
   const result=await update_room_bookingid(id,bookingid) ;
   return result;
   }
  catch(e){
    return e;
  }
}
