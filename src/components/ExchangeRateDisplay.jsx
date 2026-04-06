import React from 'react';

/**
 * Displays the converted amounts based on the base currency, input amount, and exchange rates.
 * @param {object} props - The component props.
 * @param {string} props.baseCurrency - The selected base currency.
 * @param {number} props.amount - The amount in the base currency.
 * @param {object} props.rates - An object of exchange rates for the base currency.
 */
function ExchangeRateDisplay({ baseCurrency, amount, rates }) {
  if (!baseCurrency || !amount || Object.keys(rates).length === 0) {
    return <p className="text-gray-600">Select a base currency and enter an amount to see exchange rates.</p>;
  }

  return (
    <div className="mt-6 p-4 bg-gray-50 rounded-lg shadow-inner">
      <h3 className="text-lg font-semibold mb-3 text-gray-800">Converted Amounts:</h3>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Object.entries(rates).map(([currency, rate]) => (
          <li key={currency} className="flex justify-between items-center bg-white p-3 rounded-md shadow-sm">
            <span className="text-gray-700 font-medium">{currency}</span>
            <span className="text-gray-900 font-bold">{((amount || 0) * rate).toFixed(2)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ExchangeRateDisplay;
