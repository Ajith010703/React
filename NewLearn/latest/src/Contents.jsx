import React, { useState } from "react";

const Contents = () => {
  const [step, setStep] = useState(1);

  const steps = [
    {
      id: 1,
      label: "Step 1: Learn React",
    },
    { id: 2, label: "Step 2: Learn Next.js" },
    { id: 3, label: "Step 3: Build Projects" },
  ];

  const nextStep = () => setStep((prev) => Math.min(prev + 1, steps.length));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-2xl shadow-md w-full max-w-md mx-auto">
      {/* Step indicators */}
      <div className="flex justify-center gap-6 mb-6">
        {steps.map((s) => (
          <div
            key={s.id}
            className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-semibold ${
              s.id === step
                ? "gradient bg-purple-600  text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            {s.id}
          </div>
        ))}
      </div>

      {/* Step content */}
      <div className="text-center mb-6 text-lg font-semibold text-gray-800">
        {steps[step - 1].label} {steps[step - 1].icons}
      </div>

      {/* Navigation buttons */}
      <div className="flex justify-between w-full max-w-xs">
        <button
          onClick={prevStep}
          disabled={step === 1}
          className={`px-4 py-2 rounded-full font-medium ${
            step === 1
              ? "bg-gray-300 text-gray-600 cursor-not-allowed"
              : "grad bg-purple-600 text-white hover:bg-purple-700"
          }`}
        >
          Previous
        </button>

        <button
          onClick={nextStep}
          disabled={step === steps.length}
          className={`px-4 py-2 rounded-full font-medium ${
            step === steps.length
              ? "bg-gray-300 text-gray-600 cursor-not-allowed"
              : "gradient bg-purple-600 text-white hover:bg-purple-700"
          }`}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Contents;
