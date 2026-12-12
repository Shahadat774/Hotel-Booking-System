import type { NextFunction, Request, Response } from "express";
import { z } from "zod";

const review=z.object({
  userid: z.number(),
  hotelid: z.number(),
  Comment:z.string().optional(),
  rating : z.number().min(1).max(5),
})
export const ReviewValidation=async(req:Request,res:Response,next:NextFunction)=>{
 try{
    const result=await review.parseAsync(req.body);
    if(result){next();}
    else{
    res.json("Invalid input") }
 }
 catch(e){
  res.send(e);
 }
}