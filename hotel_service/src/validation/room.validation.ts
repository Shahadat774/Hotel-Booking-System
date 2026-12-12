import type { NextFunction, Request, Response } from "express";
import * as z from "zod";

const RoomInput = z.object({
  hotel_id: z.int(),
  room_type: z.enum(["single", "double"]),
  DOA:z.coerce.date(),
});

const RoomBook = z.object({
  room_id: z.int(),
  booking_id: z.int()
});
export const RoomInputValidation=async(req:Request,res:Response,next:NextFunction)=>{
    try{
    const result = await RoomInput.parseAsync(req.body);
    if(result){
        next()
    }
    else{res.send("something bad input")}
    }
    catch(e){
     res.send(e)
    }
}

export const RoomBookingInputValidation=async(req:Request,res:Response,next:NextFunction)=>{
    try{
    const result = await RoomBook.parseAsync(req.body);
    if(result){
        next()
    }
    else{res.send("something bad input")}
    }
    catch(e){
     res.send(e)
    }
}