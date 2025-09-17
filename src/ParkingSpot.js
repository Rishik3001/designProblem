const { ParkingSpotType, ParkingSpotStatus } = require('./enums');

class ParkingSpot {
  constructor(id, type) {
    this.id = id;
    this.type = type; // From ParkingSpotType
    this.status = ParkingSpotStatus.EMPTY;
    this.vehicle = null;
  }

  getStatus() {
    return this.status;
  }
  getType() {
    return this.type;
  }

  parkVehicle(vehicle) {
    if (this.status === ParkingSpotStatus.EMPTY) {
      this.vehicle = vehicle;
      this.status = ParkingSpotStatus.OCCUPIED;
      return true;
    }
    return false;
  }

  unparkVehicle() {
    if (this.status === ParkingSpotStatus.OCCUPIED) {
      this.vehicle = null;
      this.status = ParkingSpotStatus.EMPTY;
      return true;
    }
    return false;
  }

  getVehicle() {
    return this.vehicle;
  }
}

module.exports = ParkingSpot;
