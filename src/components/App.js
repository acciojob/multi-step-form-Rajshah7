
import React, { useState } from "react";
import './../styles/App.css';
import Step from "./Step";

const App = () => {
  const [formData ,setFormData] = useState({
    firstName : "",
    lastName: "",
    model:"",
    carPrice : "",
    cardInfo : "",
    expiryDate: ""
  });
  const [step,setStep] = useState(1);

  const nextStep = () => {
    if (step < 3) {
      setStep(step + 1);
    }
  }

  const prevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  }

  const handleSubmit = () => {
    console.log(formData);
    alert("Form Submitted!");
  }
  return (
    <div>
       <Step
        step={step}
        formData={formData}
        setFormData={setFormData}
        nextStep={nextStep}
        prevStep={prevStep}
        handleSubmit={handleSubmit}
       />
    </div>
  )
}

export default App
