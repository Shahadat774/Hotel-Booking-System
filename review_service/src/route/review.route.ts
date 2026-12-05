import express from 'express';
import { ReviewValidation } from '../validation/review.validation.js';
import MakeReview from '../controller/review.coltroller.js';

const route=express.Router()
route.post('/review',ReviewValidation,MakeReview)
export default route;