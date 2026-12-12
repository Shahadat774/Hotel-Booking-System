import express from 'express';
import { HotelCatInputValidation, HotelInputValidation, HotelRatingnumberValidation, HotelRatingValidation } from '../validation/hotel.validation.js';
import { Hotel_category_controller, Hotel_controller, UpdateHotelRating, UpdateHotelRatingCount } from '../controller/hotel.controller.js';
import { RoomBookingInputValidation, RoomInputValidation } from '../validation/room.validation.js';
import { GetRooms, UpdateRoomBookingID } from '../controller/rooms.controller.js';

const route=express.Router()
route.post('/hotel',HotelInputValidation,Hotel_controller);
route.post('/roomcat',HotelCatInputValidation,Hotel_category_controller);
route.get('/room',RoomInputValidation,GetRooms);
route.post('/rating',HotelRatingValidation,UpdateHotelRating);
route.post('/ratingnumber',HotelRatingnumberValidation,UpdateHotelRatingCount);
route.put('/booking',RoomBookingInputValidation, UpdateRoomBookingID);

export default route;