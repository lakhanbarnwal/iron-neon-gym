import React, { useState } from 'react';
import '../styles/BMICalculator.css';

const BMICalculator = () => {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [message, setMessage] = useState('');

  const calculateBMI = (e) => {
    e.preventDefault();

    if (weight > 0 && height > 0) {
      // Formula: weight (kg) / [height (m)]^2
      const heightInMeters = height / 100;
      const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(1);
      setBmi(bmiValue);

      if (bmiValue < 18.5) {
        setMessage('Underweight - Time to bulk up!');
      } else if (bmiValue >= 18.5 && bmiValue < 24.9) {
        setMessage('Normal - You are in great shape!');
      } else if (bmiValue >= 25 && bmiValue < 29.9) {
        setMessage('Overweight - Let’s shred some fat!');
      } else {
        setMessage('Obese - Focus on your transformation now!');
      }
    } else {
      alert('Please enter valid values');
    }
  };

  return (
    <section className="bmi-section" id="bmi">
      <div className="bmi-container">
        <div className="bmi-text">
          <h2>CALCULATE YOUR <span>BMI</span></h2>
          <p>
            Your Body Mass Index (BMI) is a quick way to know if your weight is in 
            the healthy range. Enter your details and get instant results.
          </p>
          
          {bmi && (
            <div className="bmi-result-box">
              <h3>Your BMI: <span>{bmi}</span></h3>
              <p className="bmi-message">{message}</p>
            </div>
          )}
        </div>

        <div className="bmi-form-wrapper">
          <form onSubmit={calculateBMI} className="bmi-form">
            <div className="input-group">
              <label>Weight (kg)</label>
              <input 
                type="number" 
                placeholder="e.g. 70" 
                value={weight} 
                onChange={(e) => setWeight(e.target.value)} 
                required 
              />
            </div>
            <div className="input-group">
              <label>Height (cm)</label>
              <input 
                type="number" 
                placeholder="e.g. 175" 
                value={height} 
                onChange={(e) => setHeight(e.target.value)} 
                required 
              />
            </div>
            <button type="submit" className="bmi-btn">Calculate Now</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default BMICalculator;