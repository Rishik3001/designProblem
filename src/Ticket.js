class Ticket {
    constructor(id, vehicle, entryTime, exitTime = null, cost = null) {
      this.id = id;
      this.vehicle = vehicle;
      this.entryTime = entryTime;
      this.exitTime = exitTime;
      this.cost = cost;
    }
  
    getDuration() {
      const start = this.entryTime.getTime();
      const end = this.exitTime ? this.exitTime.getTime() : Date.now();
      return Math.ceil((end - start) / (1000 * 60 * 60)); // hours
    }
  }
  
  module.exports = Ticket;
  