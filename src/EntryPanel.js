const Ticket = require('./Ticket');

class EntryPanel {
  constructor(id, lot) {
    this.id = id;
    this.lot = lot;
  }

  generateTicket(vehicle) {
    const spot = this.lot.parkVehicle(vehicle);
    if (spot) {
      return new Ticket(Date.now().toString(), vehicle, new Date());
    }
    return null;
  }
}

module.exports = EntryPanel;
