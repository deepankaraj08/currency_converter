import React, { useId } from "react";

function Inputbox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOption = [],
  selectCurrency = "usd",
  amountDisable = false,
  currencyDisable = false,
  darkMode = false,
  className = "",
}) {
  const amountInputId = useId();

  const getFlagUrl = (currency) =>
    `https://flagcdn.com/48x36/${currency.slice(0, 2).toLowerCase()}.png`;

  return (
    <div
      className={`flex items-end gap-4 p-4 rounded-2xl border ${
        darkMode
          ? "bg-white/10 border-white/20 text-white"
          : "bg-gray-50 border-gray-200 text-gray-800"
      } ${className}`}
    >
      {/* Amount */}
      <div className="flex-1">
        <label
          htmlFor={amountInputId}
          className="block mb-1 text-sm font-medium opacity-80"
        >
          {label}
        </label>
        <input
          id={amountInputId}
          type="number"
          placeholder="Amount"
          disabled={amountDisable}
          value={amount}
          onChange={(e) =>
            onAmountChange && onAmountChange(Number(e.target.value))
          }
          className={`w-full rounded-lg px-3 py-2 focus:outline-none focus:ring-2 ${
            darkMode
              ? "bg-white/10 border border-white/20 focus:ring-blue-400"
              : "bg-white border border-gray-300 focus:ring-blue-500"
          }`}
        />
      </div>

      {/* Currency */}
      <div>
        <label className="block mb-1 text-sm font-medium opacity-80">
          Currency
        </label>
        <div
          className={`flex items-center gap-2 rounded-lg px-3 py-2 border ${
            darkMode
              ? "bg-white/10 border-white/20"
              : "bg-white border-gray-300"
          }`}
        >
          <img
            src={getFlagUrl(selectCurrency)}
            alt="flag"
            className="w-6 h-5 rounded-sm object-cover"
          />
          <select
            value={selectCurrency}
            onChange={(e) =>
              onCurrencyChange && onCurrencyChange(e.target.value)
            }
            disabled={currencyDisable}
            className={`bg-transparent outline-none ${
              darkMode ? "text-white" : "text-gray-800"
            }`}
          >
            {currencyOption.map((currency) => (
              <option
                key={currency}
                value={currency}
                className="text-black"
              >
                {currency.toUpperCase()}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

export default Inputbox;
