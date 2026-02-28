import { ForGetTaxRate } from "./DrivenPorts/ForGetTaxRate";
import { ForCalculateTax } from "./DrivingPorts/ForCalculateTax";
import { TaxCalculator } from "./TaxCalculatorApp/TaxCalculator";
import { TaxRateRepository } from "./TaxRateRepository";

describe("TaxCalculator", () => {
  it("should calculate the tax correctly", () => {
    const taxRepository: ForGetTaxRate = new TaxRateRepository();
    const taxCalculator: ForCalculateTax = new TaxCalculator(taxRepository);
    const tax = taxCalculator.calculateTax(10000);
    expect(tax).toBe(1000);
  });
});
