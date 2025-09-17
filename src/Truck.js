const Vehicle = require('./Vehicle');
const { VehicleType } = require('./enums');

class Truck extends Vehicle {
  constructor(registrationNumber, color) {
    super(registrationNumber, color, VehicleType.TRUCK);
  }
}

module.exports = Truck;
