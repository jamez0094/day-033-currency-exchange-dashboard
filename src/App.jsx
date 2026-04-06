import React, { useState, useEffect } from 'react';
import CurrencySelector from './components/CurrencySelector';
import AmountInput from './components/AmountInput';
import ExchangeRateDisplay from './components/ExchangeRateDisplay';
import { getRates, getAvailableCurrencies } from './data/mockRates';

function App() {
  const [baseCurrency, setBaseCurrency] = useState('USD');
  const [amount, setAmount] = useState(1);
  const [currentRates, setCurrentRates] = useState({});
  const availableCurrencies = getAvailableCurrencies();

  useEffect(() => {
    // Simulate fetching rates for the selected base currency
    const rates = getRates(baseCurrency);
    setCurrentRates(rates);
  }, [baseCurrency]);

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md">
        <h1 className="text-3xl font-extrabold text-center text-gray-900 mb-8">
          Currency Exchange Dashboard
        </h1>

        <CurrencySelector
          selectedCurrency={baseCurrency}
          onCurrencyChange={setBaseCurrency}
          currencies={availableCurrencies}
        />

        <AmountInput
          amount={amount}
          onAmountChange={setAmount}
        />

        <ExchangeRateDisplay
          baseCurrency={baseCurrency}
          amount={amount}
          rates={currentRates}
        />

        <p className="mt-8 text-center text-gray-500 text-sm">
          Rates are illustrative and based on static data.
        </p>
      </div>
    </div>
  );
}

export default App;
