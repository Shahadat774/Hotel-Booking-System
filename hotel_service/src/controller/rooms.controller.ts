import type { Request, Response } from "express";
import { Findrooms } from "../service/room.service.js";

export const GetRooms=async(req:Request,res:Response)=>{
 try{
    const result=await Findrooms(req.body.hotel_id,req.body.room_type,req.body.DOA);
    res.send(result);

 }
 catch(e){
    res.send(e);
 }
}