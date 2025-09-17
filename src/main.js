const { VehicleType, ParkingSpotType, CarType } = require('./enums');
const ParkingLot = require('./ParkingLot');
const ParkingFloor = require('./ParkingFloor');
const ParkingSpot = require('./ParkingSpot');
const Car = require('./Car');
const Bike = require('./Bike');
const EntryPanel = require('./EntryPanel');
const ExitPanel = require('./ExitPanel');
const PaymentProcessor = require('./PaymentProcessor');

function setupParkingLot() {
  // Create spots for floors
  const spotsFloor1 = [
    new ParkingSpot('F1S1', ParkingSpotType.SMALL),
    new ParkingSpot('F1S2', ParkingSpotType.MEDIUM),
    new ParkingSpot('F1S3', ParkingSpotType.LARGE)
  ];
  const floor1 = new ParkingFloor('F1', 1, spotsFloor1);

  const spotsFloor2 = [
    new ParkingSpot('F2S1', ParkingSpotType.SMALL),
    new ParkingSpot('F2S2', ParkingSpotType.MEDIUM),
    new ParkingSpot('F2S3', ParkingSpotType.LARGE)
  ];
  const floor2 = new ParkingFloor('F2', 2, spotsFloor2);

  const parkingLot = new ParkingLot('P1', '123 Main St', [floor1, floor2]);
  return parkingLot;
}


function main() {
  const parkingLot = setupParkingLot();

  // Initialize entry, exit panels and payment processor
  const entryPanel = new EntryPanel('EP_1', parkingLot);
  const paymentProcessor = new PaymentProcessor();
  const exitPanel = new ExitPanel('XP_1', parkingLot, paymentProcessor);

  // Create Vehicles
  const car1 = new Car('KA01AB1234', 'Red', 'FASTTAG123', 'Honda City', 'Petrol', CarType.SEDAN || CarType.HATCHBACK);
  const bike1 = new Bike('KA05XY9876', 'Blue');

  // Vehicle entry - generate tickets
  const ticketCar = entryPanel.generateTicket(car1);
  if (ticketCar) {
    console.log(`Ticket issued for Car: ${ticketCar.id} at ${ticketCar.entryTime}`);
  } else {
    console.log('No spots available for Car');
  }

  const ticketBike = entryPanel.generateTicket(bike1);
  if (ticketBike) {
    console.log(`Ticket issued for Bike: ${ticketBike.id} at ${ticketBike.entryTime}`);
  } else {
    console.log('No spots available for Bike');
  }

  // Simulate some time passage
  setTimeout(() => {
    // Vehicle exit - process payment
    const exitSuccessCar = exitPanel.exitVehicle(car1, ticketCar);
    if (exitSuccessCar) {
      console.log(`Car exited. Parking cost: ${ticketCar.cost}`);
    } else {
      console.log('Error processing car exit');
    }

    const exitSuccessBike = exitPanel.exitVehicle(bike1, ticketBike);
    if (exitSuccessBike) {
      console.log(`Bike exited. Parking cost: ${ticketBike.cost}`);
    } else {
      console.log('Error processing bike exit');
    }
  }, 2000); // Simulate 2 seconds parking time
}

main();
