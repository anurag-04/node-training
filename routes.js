const express = require("express");
const hotelController =require('./Controller/hotelController')
const route = express.Router();


// GET - Fetch all hotels
route.get("/api/v1/hotels",hotelController.GetAllHotels );
// POST - Add new hotel
route.post("/api/v1/AddHotels", hotelController.AddNewHOtelDetails );
// Get List of Hotel names 
route.get('/api/v1/getHotelName',hotelController.FetchHotelNames)
// GET Hotel details by Id 
route.get('/api/v1/hotels/:id',hotelController.GetHotelById)
//PATCH REQUEST
route.patch('/api/v1/Updatehotels/:id',hotelController.updateHotelById)

module.exports = route;
