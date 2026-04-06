/**
 * This file provides mock currency exchange rate data.
 * In a real application, this data would typically come from an external API.
 */

const mockRates = {
  USD: { EUR: 0.92, GBP: 0.79, JPY: 154.68, CAD: 1.37, AUD: 1.52, CHF: 0.91 },
  EUR: { USD: 1.08, GBP: 0.86, JPY: 167.92, CAD: 1.48, AUD: 1.65, CHF: 0.98 },
  GBP: { USD: 1.26, EUR: 1.16, JPY: 195.45, CAD: 1.72, AUD: 1.92, CHF: 1.14 }
};

/**
 * Returns the exchange rates for a given base currency.
 * @param {string} baseCurrency - The currency to get rates for (e.g., 'USD').
 * @returns {Object} An object where keys are target currency codes and values are rates.
 */
export const getRates = (baseCurrency) => {
  return mockRates[baseCurrency] || {};
};

/**
 * Returns a list of all available base currencies in the mock data.
 * @returns {string[]} An array of currency codes (e.g., ['USD', 'EUR', 'GBP']).
 */
export const getAvailableCurrencies = () => Object.keys(mockRates);
