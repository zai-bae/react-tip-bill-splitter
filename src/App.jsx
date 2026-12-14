import { useState } from "react";

function App() {
  const [billInput, setBillInput] = useState("");
  const [tipInput, setTipInput] = useState("");
  const [peopleInput, setPeopleInput] = useState("1");
  const [tipAmount, setTipAmount] = useState("0.00");
  const [totalBill, setTotalBill] = useState("0.00");
  const [perPerson, setPerPerson] = useState("0.00");

  const bill = Number(billInput) || 0;
  const tipPercent = Number(tipInput);
  const people = Number(peopleInput);

  const calTipAmount = (bill * tipPercent) / 100;
  const calTotalBill = bill + calTipAmount;
  const calPerPerson = calTotalBill / people;

  function calculate() {
    setTipAmount(calTipAmount.toFixed(2));
    setTotalBill(calTotalBill.toFixed(2));
    setPerPerson(calPerPerson.toFixed(2));
  }

  function handleReset() {
    setBillInput("");
    setTipInput("");
    setPeopleInput("1");
    setTipAmount("0.00");
    setTotalBill("0.00");
    setPerPerson("0.00");
  }

  return (
    <main className=" min-h-screen bg-[linear-gradient(to_bottom,darkcyan_0%,darkcyan_50%,lightgray_50%,lightgray_100%)]">
      <h1 className="p-7 mt-0 text-center text-4xl font-semibold text-white">
        Tip &amp; Bill Splitter
      </h1>
      <div className="w-screen flex flex-col flex-wrap gap-10 justify-center sm:flex-row">
        <section className="sm:min-w-90 bg-gray-100 p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-2">Enter Bill Details</h2>
          <hr />
          <label htmlFor="bill-amount" className=" inline-block mt-3 mb-1">
            Bill Amount
          </label>
          <div className="border border-gray-500 rounded-md p-1 mb-3 flex">
            <span aria-hidden="true" className="p-1">
              $
            </span>
            <input
              type="number"
              id="bill-amount"
              min="0"
              step="any"
              value={billInput}
              onChange={(e) => setBillInput(e.target.value)}
              placeholder="0.00"
              className="w-full px-3font-semibold focus:outline-none"
            />
          </div>
          <p className="inline-block mt-1 mb-1">Select Tip %</p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setTipInput(5)}
              className="border-2 border-gray-500 rounded-md p-1 min-w-12 text-center hover:bg-gray-200"
            >
              5%
            </button>
            <button
              type="button"
              onClick={() => setTipInput(10)}
              className="border-2 border-gray-500 rounded-md p-1 min-w-12 text-center hover:bg-gray-200"
            >
              10%
            </button>
            <button
              type="button"
              onClick={() => setTipInput(15)}
              className="border-2 border-gray-500 rounded-md p-1 min-w-12 text-center hover:bg-gray-200"
            >
              15%
            </button>
            <button
              type="button"
              onClick={() => setTipInput(20)}
              className="border-2 border-gray-500 rounded-md p-1 min-w-12 text-center hover:bg-gray-200"
            >
              20%
            </button>
            <button
              type="button"
              onClick={() => setTipInput(25)}
              className="border-2 border-gray-500 rounded-md p-1 min-w-12 text-center hover:bg-gray-200"
            >
              25%
            </button>
          </div>
          <label htmlFor="custom-tip" className="inline-block mt-1 mb-1">
            Custom Tip %
          </label>
          <input
            type="number"
            id="custom-tip"
            min="0"
            step="any"
            value={tipInput}
            onChange={(e) => setTipInput(e.target.value)}
            placeholder="Custom"
            className="block border border-gray-500 rounded-md p-2 mb-3 w-full focus:outline-none focus:border-cyan-500"
          />
          <label htmlFor="people-count" className="inline-block mt-1 mb-1">
            Number of People
          </label>
          <div className="border border-gray-500 rounded-md p-1 mb-3 flex">
            <span aria-hidden="true" className="p-1">
              👨‍💼
            </span>
            <input
              type="number"
              id="people-count"
              min="1"
              step="1"
              value={peopleInput}
              onChange={(e) => setPeopleInput(e.target.value)}
              className="w-full px-3font-semibold focus:outline-none"
            />
          </div>
        </section>

        <section className="sm:min-w-90 bg-gray-100 p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-2">Summary</h2>
          <hr />

          <div>
            <span className=" inline-block mt-3 mb-1">Tip Amount</span>
            <p className="p-1 my-2">
              $ <span>{tipAmount}</span>
            </p>
          </div>
          <hr />

          <div>
            <span className=" inline-block mt-3 mb-1">Total Per Person</span>
            <p className="p-1 my-2">
              $ <span>{perPerson}</span>
            </p>
          </div>
          <hr />

          <div>
            <span className=" inline-block mt-3 mb-1">Total Bill</span>
            <p className="p-1 my-2">
              $ <span>{totalBill}</span>
            </p>
          </div>
          <hr />

          <div className="flex justify-end gap-2 mt-5">
            <button
              type="button"
              onClick={handleReset}
              className="border-2 border-gray-500 rounded-md p-1 text-center hover:bg-gray-200"
            >
              Reset
            </button>
            <button
              type="button"
              onClick={calculate}
              className="border-2 border-gray-500 rounded-md p-1 text-center hover:bg-gray-200"
            >
              Calculate
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}

export default App;
