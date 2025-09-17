const Vehicle = require('./Vehicle');
const { VehicleType, CarType } = require('./enums');

class Car extends Vehicle {
  constructor(registrationNumber, color, fastTag, model, fuelType, carType) {
    super(registrationNumber, color, VehicleType.CAR);
    this.fastTag = fastTag;
    this.model = model;
    this.fuelType = fuelType;
    this.carType = carType; // Should be from CarType enum
  }
}

module.exports = Car;
