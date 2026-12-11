import express from 'express';
import { HotelCatInputValidation, HotelInputValidation } from '../validation/hotel.validation.js';
import { Hotel_category_controller, Hotel_controller } from '../controller/hotel.controller.js';
import { RoomInputValidation } from '../validation/room.validation.js';
import { GetRooms } from '../controller/rooms.controller.js';

const route=express.Router()
route.post('/hotel',HotelInputValidation,Hotel_controller);
route.post('/roomcat',HotelCatInputValidation,Hotel_category_controller);
route.get('/room',RoomInputValidation,GetRooms);

export default route;