const DisplayBoard = require('./DisplayBoard');

class ParkingFloor {
  constructor(id, level, spots) {
    this.id = id;
    this.level = level;
    this.spots = spots; // Array of ParkingSpot
    this.displayBoard = new DisplayBoard(this.id);
  }

  getAvailableSpots() {
    return this.spots.filter(spot => spot.getStatus() === 'EMPTY');
  }
}

module.exports = ParkingFloor;
