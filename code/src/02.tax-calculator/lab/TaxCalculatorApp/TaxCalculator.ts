import { TaxRateRepository } from "../TaxRateRepository";
import { ForCalculateTax } from "../DrivingPorts/ForCalculateTax";
import { ForGetTaxRate } from "../DrivenPorts/ForGetTaxRate";

export class TaxCalculator implements ForCalculateTax {
  constructor(private readonly taxRepository: ForGetTaxRate) {}
  calculateTax(salary: number): number {
    const taxRate = this.taxRepository.getTaxRateFrom(salary);
    return salary * taxRate;
  }
}
