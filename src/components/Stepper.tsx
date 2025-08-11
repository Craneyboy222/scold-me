import React, { useState } from 'react';

interface Step {
  title: string;
  content: React.ReactNode;
}

interface StepperProps {
  steps: Step[];
}

const Stepper: React.FC<StepperProps> = ({ steps }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="w-full">
      <div className="flex mb-4">
        {steps.map((step, index) => (
          <div
            key={index}
            className={`flex-1 text-center py-2 ${index === currentStep ? 'border-b-2 border-indigo-500' : 'border-b-2 border-gray-200'}`}
          >
            {step.title}
          </div>
        ))}
      </div>
      <div className="mb-4">
        {steps[currentStep].content}
      </div>
      <div className="flex justify-between">
        <button onClick={prevStep} disabled={currentStep === 0} className="bg-gray-500 text-white px-4 py-2 rounded disabled:opacity-50">
          Previous
        </button>
        <button onClick={nextStep} disabled={currentStep === steps.length - 1} className="bg-indigo-500 text-white px-4 py-2 rounded disabled:opacity-50">
          Next
        </button>
      </div>
    </div>
  );
};

export default Stepper;
