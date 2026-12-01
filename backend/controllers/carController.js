const Car = require('../models/Car');

const getCars = async (req, res, next) => {
  try {
    const { search, brand, fuelType } = req.query;
    const filter = {};

    if (search) {
      const searchRegex = new RegExp(
        search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
        'i'
      );
      filter.$or = [
        { carName: searchRegex },
        { brand: searchRegex },
        { model: searchRegex }
      ];
    }

    if (brand) filter.brand = brand;
    if (fuelType) filter.fuelType = fuelType;

    const cars = await Car.find(filter).sort({ createdAt: -1 });
    res.status(200).json(cars);
  } catch (error) {
    next(error);
  }
};

const getCar = async (req, res, next) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) return res.status(404).json({ message: 'Car not found' });
    res.status(200).json(car);
  } catch (error) {
    next(error);
  }
};

const createCar = async (req, res, next) => {
  try {
    const carData = { ...req.body };
    if (req.file) carData.image = `/uploads/${req.file.filename}`;

    const car = await Car.create(carData);
    res.status(201).json(car);
  } catch (error) {
    next(error);
  }
};

const updateCar = async (req, res, next) => {
  try {
    const carData = { ...req.body };
    if (req.file) carData.image = `/uploads/${req.file.filename}`;

    const car = await Car.findByIdAndUpdate(req.params.id, carData, {
      new: true,
      runValidators: true
    });

    if (!car) return res.status(404).json({ message: 'Car not found' });
    res.status(200).json(car);
  } catch (error) {
    next(error);
  }
};

const deleteCar = async (req, res, next) => {
  try {
    const car = await Car.findByIdAndDelete(req.params.id);
    if (!car) return res.status(404).json({ message: 'Car not found' });
    res.status(200).json({ message: 'Car deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getCars, getCar, createCar, updateCar, deleteCar };
