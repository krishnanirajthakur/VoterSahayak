import React, { useId } from 'react';
import DOMPurify from 'dompurify';

interface SafeInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

const SafeInput: React.FC<SafeInputProps> = ({ label, value, onChange }) => {
  const id = useId();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Sanitize user input to prevent XSS
    const cleanValue = DOMPurify.sanitize(e.target.value);
    onChange(cleanValue);
  };

  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <input
        type="text"
        id={id}
        value={value}
        onChange={handleChange}
        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
        aria-label={label}
      />
    </div>
  );
};

export default SafeInput;
