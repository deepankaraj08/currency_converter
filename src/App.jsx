import { useState, useRef } from "react";
import Inputbox from "./components/Inputbox";
import useCurrencyinfo from "./Hooks/useCurrencyinfo";
import "./App.css";

function App() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);
  const animationRef = useRef(null);

  const Currencyinfo = useCurrencyinfo(from);
  const options = Object.keys(Currencyinfo || {});

  const swap = () => {
    setFrom((prevFrom) => {
      setTo(prevFrom);
      return to;
    });
    setAmount((prevAmount) => {
      setConvertedAmount(prevAmount);
      return convertedAmount;
    });
  };

  // Animated number counter
  const animateValue = (start, end, duration) => {
    let startTime = null;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const value = start + (end - start) * progress;
      setConvertedAmount(value.toFixed(2));

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(step);
      }
    };

    cancelAnimationFrame(animationRef.current);
    animationRef.current = requestAnimationFrame(step);
  };

  const convert = () => {
    if (!Currencyinfo || !Currencyinfo[to]) return;
    const result = amount * Currencyinfo[to];
    animateValue(0, result, 800); // 800ms animation
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-gray-900 to-black text-white p-4">
      {/* Glass Card */}
      <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-3xl shadow-2xl p-6 w-full max-w-lg">
        <h1 className="text-3xl font-bold text-center mb-6">💱 Currency Converter</h1>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            convert();
          }}
          className="space-y-6"
        >
          {/* From */}
          <Inputbox
            label="From"
            amount={amount}
            currencyOption={options}
            onCurrencyChange={(currency) => setFrom(currency)}
            selectCurrency={from}
            onAmountChange={(amount) => setAmount(amount)}
            darkMode={true}
          />

          {/* Swap Button */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={swap}
              className="flex items-center gap-2 border border-blue-400 text-blue-300 px-4 py-2 rounded-full hover:bg-blue-500/30 transition-all"
            >
              🔄 Swap
            </button>
          </div>

          {/* To */}
          <Inputbox
            label="To"
            amount={convertedAmount}
            currencyOption={options}
            onCurrencyChange={(currency) => setTo(currency)}
            onAmountChange={() => {}}
            selectCurrency={to}
            amountDisable={true}
            darkMode={true}
          />

          {/* Convert Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-xl font-semibold hover:scale-[1.03] shadow-lg transition-all"
          >
            Convert {from.toUpperCase()} → {to.toUpperCase()}
          </button>

          {/* Live Rate Info */}
          {Currencyinfo[to] && (
            <p className="text-center mt-4 text-gray-300 text-lg">
              1 {from.toUpperCase()} ={" "}
              <span className="text-white font-bold">
                {Currencyinfo[to].toFixed(2)}
              </span>{" "}
              {to.toUpperCase()}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default App;
