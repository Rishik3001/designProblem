class ExitPanel {
    constructor(id, lot, paymentProcessor) {
      this.id = id;
      this.lot = lot;
      this.paymentProcessor = paymentProcessor;
    }
  
    exitVehicle(vehicle, ticket) {
      ticket.exitTime = new Date();
      ticket.cost = this.paymentProcessor.processPayment(ticket);
      return this.lot.unparkVehicle(vehicle);
    }
  }
  
  module.exports = ExitPanel;
  