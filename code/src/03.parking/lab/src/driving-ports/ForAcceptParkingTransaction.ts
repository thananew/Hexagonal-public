type transaction = {
    plateNo: string;
    parkingZone: string;
    paymentMethod: string;  
}

export interface ForAcceptParkingTransaction {
  payFor(transaction: transaction): boolean;
}