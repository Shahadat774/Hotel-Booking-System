import type { Request, Response } from "express";
import { Make_hotel_category_service, Make_hotel_service, Updaterating, Updateratingcount } from "../service/hotel.service.js";

export const  Hotel_controller=async(req:Request,res:Response)=> {
    try{
    const result=await Make_hotel_service(req.body);
    res.json( result)
    }
    catch(error){
        res.send(error)
    }
    
}

export const  Hotel_category_controller=async(req:Request,res:Response)=> {
    try{
    const result=await Make_hotel_category_service(req.body);
    res.json( result)
    }
    catch(error){
        res.send(error)
    }
    
}

export const  UpdateHotelRating=async(req:Request,res:Response)=> {
    try{
    const result=await Updaterating(req.body.id,req.body.rating);
    res.json( result)
    }
    catch(error){
        res.send(error)
    }
    
}

export const  UpdateHotelRatingCount=async(req:Request,res:Response)=> {
    try{
    const result=await Updateratingcount(req.body.id,req.body.ratingnumber);
    res.json( result)
    }
    catch(error){
        res.send(error)
    }
    
}


