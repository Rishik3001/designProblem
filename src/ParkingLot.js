class ParkingLot {
    constructor(id, address, floors) {
      this.id = id;
      this.address = address;
      this.floors = floors; // Array of ParkingFloor
    }
  
    parkVehicle(vehicle) {
      for (const floor of this.floors) {
        for (const spot of floor.getAvailableSpots()) {
          if (spot.parkVehicle(vehicle)) {
            floor.displayBoard.updateBoard(floor.spots);
            return spot;
          }
        }
      }
      return null;
    }
  
    unparkVehicle(vehicle) {
      for (const floor of this.floors) {
        for (const spot of floor.spots) {
          if (spot.getVehicle() && spot.getVehicle().getRegistrationNumber() === vehicle.getRegistrationNumber()) {
            spot.unparkVehicle();
            floor.displayBoard.updateBoard(floor.spots);
            return true;
          }
        }
      }
      return false;
    }
  }
  
  module.exports = ParkingLot;
  