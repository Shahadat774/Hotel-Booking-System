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

export async function GetNumberOfReview(){
 try{
const res=await prisma.review.count();
return res;
 }
 catch(e){
  return e;
 }
}

export async function GetARVReview(){
 try{
const res=await prisma.review.aggregate({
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
