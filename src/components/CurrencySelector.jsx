import React from 'react';

/**
 * A component for selecting a base currency from a dropdown list.
 * @param {object} props - The component props.
 * @param {string} props.selectedCurrency - The currently selected base currency.
 * @param {function(string): void} props.onCurrencyChange - Callback when the selected currency changes.
 * @param {string[]} props.currencies - An array of available currency codes.
 */
function CurrencySelector({ selectedCurrency, onCurrencyChange, currencies }) {
  return (
    <div className="mb-4">
      <label htmlFor="baseCurrency" className="block text-gray-700 text-sm font-bold mb-2">
        Base Currency:
      </label>
      <select
        id="baseCurrency"
        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
        value={selectedCurrency}
        onChange={(e) => onCurrencyChange(e.target.value)}
      >
        {currencies.map((currency) => (
          <option key={currency} value={currency}>
            {currency}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CurrencySelector;
