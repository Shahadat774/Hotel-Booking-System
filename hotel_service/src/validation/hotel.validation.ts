import type { NextFunction, Request, Response } from "express";
import * as z from "zod";

const Hotel = z.object({
  name: z.string(),
  description: z.string(),
  address : z.string()
});
const HotelCategory = z.object({
  hotel_id: z.int(),
  room_type: z.enum(["single", "double"]),
  price :  z.int().positive(),
  totalrooms: z.int().positive()
});



export const HotelInputValidation=async(req:Request,res:Response,next:NextFunction)=>{
    try{
    const result = await Hotel.parseAsync(req.body);
    if(result){
        next()
    }
    else{res.send("something bad input")}
    }
    catch(e){
        res.send(e)
    }
}

export const HotelCatInputValidation=async(req:Request,res:Response,next:NextFunction)=>{
    try{
    const result = await HotelCategory.parseAsync(req.body);
    if(result){
        next()
    }
    else{res.send("something bad input")}
    }
    catch(e){
     res.send(e)
    }
}