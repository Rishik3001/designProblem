class DisplayBoard {
    constructor(floorId) {
      this.floorId = floorId;
    }
  
    updateBoard(spots) {
      const availableCount = spots.filter(s => s.getStatus() === 'EMPTY').length;
      console.log(`Floor ${this.floorId} available spots: ${availableCount}`);
    }
  }
  
  module.exports = DisplayBoard;
  