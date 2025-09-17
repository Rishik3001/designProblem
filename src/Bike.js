const Vehicle = require('./Vehicle');
const { VehicleType } = require('./enums');

class Bike extends Vehicle {
  constructor(registrationNumber, color) {
    super(registrationNumber, color, VehicleType.BIKE);
  }
}

module.exports = Bike;
