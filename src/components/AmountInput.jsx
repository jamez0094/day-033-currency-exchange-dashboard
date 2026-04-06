import React from 'react';

/**
 * A component for inputting an amount in the base currency.
 * @param {object} props - The component props.
 * @param {number} props.amount - The current amount value.
 * @param {function(number): void} props.onAmountChange - Callback when the amount changes.
 */
function AmountInput({ amount, onAmountChange }) {
  return (
    <div className="mb-4">
      <label htmlFor="amount" className="block text-gray-700 text-sm font-bold mb-2">
        Amount:
      </label>
      <input
        type="number"
        id="amount"
        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
        value={amount}
        onChange={(e) => onAmountChange(parseFloat(e.target.value) || 0)}
        placeholder="Enter amount"
        min="0"
      />
    </div>
  );
}

export default AmountInput;
