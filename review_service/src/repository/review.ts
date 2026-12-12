import { Prisma } from '../prisma/generated/client.js'
import {prisma} from '../prisma/db.js'

export async function CreateReview(reviewdata:Prisma.reviewCreateInput){
 try{
const response=await prisma.review.create({data:reviewdata})
return response;
 }
 catch(e){
  return e;
 }
}

export async function GetNumberOfReview(id:number){
 try{
const res=await prisma.review.count({
    where: { hotelid: id },
});
return res;
 }
 catch(e){
  return e;
 }
}

export async function GetARVReview(id:number){
 try{
const res=await prisma.review.aggregate({
    where: { hotelid: id },
    _avg:{
     rating:true
    },
})
return res;
 }
 catch(e){
  return e;
 }
}
