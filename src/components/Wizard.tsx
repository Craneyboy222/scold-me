import React, { useState } from 'react';

interface WizardStep {
  title: string;
  content: React.ReactNode;
}

interface WizardProps {
  steps: WizardStep[];
  onComplete: () => void;
}

const Wizard: React.FC<WizardProps> = ({ steps, onComplete }) => {
  const [activeStep, setActiveStep] = useState(0);

  const handleNext = () => {
    if (activeStep === steps.length - 1) {
      onComplete();
    } else {
      setActiveStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => (prev > 0 ? prev - 1 : prev));
  };

  return (
    <div className="w-full">
      <div className="flex flex-col">
        <div className="mb-2">
          <h2 className="text-xl font-semibold">{steps[activeStep].title}</h2>
        </div>
        <div className="flex-1 mb-4">
          {steps[activeStep].content}
        </div>
        <div className="flex justify-between">
          <button onClick={handleBack} disabled={activeStep === 0} className="bg-gray-500 text-white px-4 py-2 rounded disabled:opacity-50">
            Back
          </button>
          <button onClick={handleNext} className="bg-indigo-500 text-white px-4 py-2 rounded">
            {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Wizard;
