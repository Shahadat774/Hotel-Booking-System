import type { Request, Response } from "express";
import { ReviewLogic } from "../service/review.service.js";


async function MakeReview(req:Request,res:Response) {
    try{
     const result=await ReviewLogic(req.body);
     res.json(result)
    }
    catch(e){
        res.send(e);
    }
}
export default MakeReview;