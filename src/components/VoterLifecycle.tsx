import React, { useState } from 'react';
import { useVoterA11y } from '../hooks/useVoterA11y';
import SafeInput from './SafeInput';

const VoterLifecycle: React.FC = () => {
  const [step, setStep] = useState<number>(1);
  const { announce } = useVoterA11y();
  const [formData, setFormData] = useState({ name: '', epic: '' });

  const handleNextStep = () => {
    const nextStep = step + 1;
    setStep(nextStep);
    announce(`Proceeded to step ${nextStep}`);
  };

  return (
    <main className="max-w-4xl mx-auto p-6" aria-labelledby="voter-lifecycle-title">
      <h1 id="voter-lifecycle-title" className="text-3xl font-bold mb-4">Voter Lifecycle</h1>
      <section className="bg-white p-6 rounded-lg shadow-md" aria-live="polite">
        <h2 className="text-xl font-semibold mb-2">Step {step}: {step === 1 ? 'Registration' : 'Polling Station Info'}</h2>
        {step === 1 ? (
          <div>
            <SafeInput
              label="Full Name"
              value={formData.name}
              onChange={(v) => setFormData({ ...formData, name: v })}
            />
            <SafeInput
              label="EPIC Number"
              value={formData.epic}
              onChange={(v) => setFormData({ ...formData, epic: v })}
            />
            <button
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
              onClick={handleNextStep}
              aria-label="Proceed to Polling Station Information"
            >
              Next Step
            </button>
          </div>
        ) : (
          <div>
            <p className="mb-4">Your polling station information will be displayed here using Google Maps.</p>
            <button
              className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition"
              onClick={() => setStep(1)}
              aria-label="Go back to Registration"
            >
              Back
            </button>
          </div>
        )}
      </section>
    </main>
  );
};

export default VoterLifecycle;
