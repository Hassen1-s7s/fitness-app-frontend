import React, { useState } from "react";
import { toast } from "react-toastify";

const BMICalculator = () => {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [gender, setGender] = useState("");
  const [bmi, setBmi] = useState("");

  const calculateBMI = (e) => {
    e.preventDefault();

    if (!height || !weight || !gender) {
      toast.error("Please enter valid height, weight and gender.");
      return;
    }

    const heightInMeters = height / 100;
    const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(2);
    setBmi(bmiValue);

    if (bmiValue < 18.5) {
      toast.warning(
        "You are underweight. Consider seeking advice from a healthcare provider."
      );
    } else if (bmiValue >= 18.5 && bmiValue < 24.9) {
      toast.success(
        "You have normal weight. Keep maintaining a healthy lifestyle."
      );
    } else if (bmiValue >= 25 && bmiValue < 29.9) {
      toast.warning(
        "You are overweight. Consider seeking advice from a healthcare provider."
      );
    } else {
      toast.error(
        "You are in the obese range. It is recommended to seek advice from a healthcare specialist."
      );
    }
  };

  return (
    <section className="bmi py-5" style={{ backgroundColor: '#F7F6CF' }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 text-center mb-5">
            <h1 className="fw-bold" style={{ color: '#5784BA' }}>BMI CALCULATOR</h1>
            <p className="lead" style={{ color: '#5784BA' }}>
              Calculate your Body Mass Index and discover your health status
            </p>
          </div>
        </div>

        <div className="row align-items-center">
          <div className="col-lg-6 mb-4">
            <div className="card border-0 shadow-lg" style={{ backgroundColor: '#B6D8F2' }}>
              <div className="card-body p-5">
                <form onSubmit={calculateBMI}>
                  <div className="mb-4">
                    <label className="form-label fw-bold" style={{ color: '#5784BA' }}>
                      Height (cm)
                    </label>
                    <input
                      type="number"
                      className="form-control form-control-lg"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      placeholder="Enter your height"
                      required
                      style={{ borderColor: '#5784BA' }}
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-bold" style={{ color: '#5784BA' }}>
                      Weight (kg)
                    </label>
                    <input
                      type="number"
                      className="form-control form-control-lg"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      placeholder="Enter your weight"
                      required
                      style={{ borderColor: '#5784BA' }}
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-bold" style={{ color: '#5784BA' }}>
                      Gender
                    </label>
                    <select
                      className="form-select form-select-lg"
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                      style={{ borderColor: '#5784BA' }}
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>

                  <button 
                    type="submit" 
                    className="btn btn-lg w-100 fw-bold text-white"
                    style={{ backgroundColor: '#5784BA', border: 'none' }}
                  >
                    Calculate BMI
                  </button>
                </form>
                {bmi && (
                  <div className="mt-4 text-center">
                    <h4 className="fw-bold" style={{ color: '#5784BA' }}>
                      Your BMI: <span style={{ color: '#F4CFDF' }}>{bmi}</span>
                    </h4>
                    <div className="mt-3">
                      <h6 style={{ color: '#5784BA' }}>BMI Categories:</h6>
                      <div className="row text-center">
                        <div className="col-3">
                          <small style={{ color: bmi < 18.5 ? '#F4CFDF' : '#9AC8EB' }}>Underweight<br/>&lt; 18.5</small>
                        </div>
                        <div className="col-3">
                          <small style={{ color: (bmi >= 18.5 && bmi < 25) ? '#F4CFDF' : '#9AC8EB' }}>Normal<br/>18.5 - 24.9</small>
                        </div>
                        <div className="col-3">
                          <small style={{ color: (bmi >= 25 && bmi < 30) ? '#F4CFDF' : '#9AC8EB' }}>Overweight<br/>25 - 29.9</small>
                        </div>
                        <div className="col-3">
                          <small style={{ color: bmi >= 30 ? '#F4CFDF' : '#9AC8EB' }}>Obese<br/>≥ 30</small>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="col-lg-6 mb-4">
            <div className="text-center">
              <img 
                src="/bmi.jpg" 
                alt="BMI Calculation" 
                className="img-fluid rounded shadow"
                style={{ maxHeight: '500px', border: '5px solid #F4CFDF' }}
              />
              <div className="mt-4">
                <h5 style={{ color: '#5784BA' }}>What is BMI?</h5>
                <p className="text-muted">
                  Body Mass Index (BMI) is a person's weight in kilograms divided by the square of height in meters. 
                  BMI is an inexpensive and easy screening method for weight category.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BMICalculator;