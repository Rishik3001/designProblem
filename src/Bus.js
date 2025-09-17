const Vehicle = require('./Vehicle');
const { VehicleType } = require('./enums');

class Bus extends Vehicle {
  constructor(registrationNumber, color) {
    super(registrationNumber, color, VehicleType.BUS);
  }
}

module.exports = Bus;
