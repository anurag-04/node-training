
const fs = require("fs");
const hotels = JSON.parse(fs.readFileSync("./data/hotels.json", "utf-8"));

const GetAllHotels = (req, res) => {
  res.status(200).json({
    status: "SUCCESS",
    count: hotels.length,
    data: {
      hotels,
    },
  });
};

const AddNewHOtelDetails = (req, res) => {
  const newId = hotels[hotels.length - 1].id + 1;
  const newHotel = { id: newId, ...req.body };

  hotels.push(newHotel);

  fs.writeFile("./data/hotels.json", JSON.stringify(hotels, null, 2), (err) => {
    if (err) {
      return res.status(500).json({
        status: "FAIL",
        message: "Unable to save hotel data",
      });
    }

    res.status(201).json({
      status: "SUCCESS",
      data: {
        hotel: newHotel,
      },
    });
  });
};

const FetchHotelNames = (req, res) => {
  res.status(200).json({
    status: "SUCCESS",
    data: hotels.map((item) => item.name),
  });
};

const GetHotelById = (req, res) => {
  const hotelId = +req.params.id;

  const hotelDetails = hotels.find((item) => item.id === hotelId);

  if (!hotelDetails) {
    return res.status(404).json({
      status: "FAIL",
      message: "Hotel not found",
    });
  }

  res.status(200).json({
    status: "SUCCESS",
    data: {
      hotelDetails,
    },
  });
};

// PATCH
const updateHotelById = (req, res) => {
  const reqId = +req.params.id;
  const index = hotels.findIndex((item) => item.id === reqId);

  if (index === -1) {
    return res.status(404).json({
      status: "FAIL",
      message: "Hotel not found",
    });
  }

  const updatedHotel = {
    ...hotels[index],
    ...req.body,
  };

  hotels[index] = updatedHotel;

  fs.writeFile("./data/hotels.json", JSON.stringify(hotels, null, 2), (err) => {
    if (err) {
      return res.status(500).json({
        status: "FAIL",
        message: "Unable to save hotel data",
      });
    }

    res.status(200).json({
      status: "SUCCESS",
      data: {
        hotel: updatedHotel,
      },
    });
  });
};

module.exports = {
  AddNewHOtelDetails,
  GetAllHotels,
  FetchHotelNames,
  GetHotelById,
  updateHotelById,
};