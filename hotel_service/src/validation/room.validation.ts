import type { NextFunction, Request, Response } from "express";
import * as z from "zod";

const RoomInput = z.object({
  hotel_id: z.int(),
  room_type: z.enum(["single", "double"]),
  DOA:z.coerce.date(),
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