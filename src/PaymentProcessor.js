const { VehicleType } = require('./enums');

const FeeRates = {
  BIKE: 10,
  CAR: 20,
  TRUCK: 30,
  BUS: 40,
};

class PaymentProcessor {
  processPayment(ticket) {
    const type = ticket.vehicle.getType();
    const hours = ticket.getDuration();
    return FeeRates[type] * hours;
  }
}

module.exports = PaymentProcessor;
