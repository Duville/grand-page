
import React, { useState, useEffect } from 'react';

const EMICalculator = () => {
  const [loanAmount, setLoanAmount] = useState(100000);
  const [interestRate, setInterestRate] = useState(7);
  const [loanTenure, setLoanTenure] = useState(5);
  const [emi, setEmi] = useState(0);
  const [totalPayment, setTotalPayment] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);

  useEffect(() => {
    calculateEMI();
  }, [loanAmount, interestRate, loanTenure]);

  const calculateEMI = () => {
    const principal = parseFloat(loanAmount);
    const annualInterestRate = parseFloat(interestRate);
    const years = parseFloat(loanTenure);

    if (principal > 0 && annualInterestRate > 0 && years > 0) {
      const monthlyInterestRate = annualInterestRate / 12 / 100;
      const numberOfPayments = years * 12;

      const emiValue = 
        (principal * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments)) /
        (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);
      
      const totalPaymentValue = emiValue * numberOfPayments;
      const totalInterestValue = totalPaymentValue - principal;

      setEmi(emiValue.toFixed(2));
      setTotalPayment(totalPaymentValue.toFixed(2));
      setTotalInterest(totalInterestValue.toFixed(2));
    } else {
      setEmi(0);
      setTotalPayment(0);
      setTotalInterest(0);
    }
  };

  return (
    <section className="emi-calculator">
      <div className="container">
        <h2>EMI Calculator</h2>
        <div className="calculator-card">
          <div className="input-group">
            <label>Loan Amount: ₹{loanAmount}</label>
            <input
              type="range"
              min="100000"
              max="10000000"
              step="100000"
              value={loanAmount}
              onChange={(e) => setLoanAmount(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label>Interest Rate: {interestRate}%</label>
            <input
              type="range"
              min="1"
              max="20"
              step="0.1"
              value={interestRate}
              onChange={(e) => setInterestRate(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label>Tenure: {loanTenure} Years</label>
            <input
              type="range"
              min="1"
              max="30"
              step="1"
              value={loanTenure}
              onChange={(e) => setLoanTenure(e.target.value)}
            />
          </div>
          <div className="results">
            <div>
              <p>Loan EMI</p>
              <h3>₹{emi}</h3>
            </div>
            <div>
              <p>Total Payment</p>
              <h3>₹{totalPayment}</h3>
            </div>
            <div>
              <p>Total Interest Payable</p>
              <h3>₹{totalInterest}</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EMICalculator;
