const { VehicleType } = require('./enums');

class Vehicle {
  constructor(registrationNumber, color, type) {
    this.registrationNumber = registrationNumber;
    this.color = color;
    this.type = type;
  }
  getRegistrationNumber() {
    return this.registrationNumber;
  }
  getColor() {
    return this.color;
  }
  getType() {
    return this.type;
  }
}

module.exports = Vehicle;
