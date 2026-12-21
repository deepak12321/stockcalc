import { useState } from "react";
import type { LotCardProp, LotCalculationResult } from "../def/LotCalculator";

const LotCalculator = () => {
  const [tradeData, setTradeData] = useState<LotCardProp>({
    delta: "",
    riskAmount: "",
    sl: "",
    lotSize: "",
  });

  const [result, setResult] = useState<LotCalculationResult | null>(null);

  const getFieldData = (e: React.ChangeEvent<HTMLInputElement>) => {
    let keyName: string = "";
    let value: string = e.target.value;
    console.log(value);

    switch (e.target.name) {
      case "delta-field":
        keyName = "delta";
        break;
      case "stoploss-field":
        keyName = "sl";
        break;
      case "risk-amount-field":
        keyName = "riskAmount";
        break;
      case "lot-size-field":
        keyName = "lotSize";
        break;
    }

    if (value === "" || /^\d*\.?\d+$/.test(value) || /^\d+\.$/.test(value)) {
      setTradeData((props) => {
        return {
          ...props,
          [keyName]: value,
        };
      });
    }

    console.log(tradeData);
  };

  const calaculateLotSize = (): { [key: string]: number } | null => {
    if (
      tradeData.delta === "" ||
      tradeData.sl === "" ||
      tradeData.riskAmount === "" ||
      tradeData.lotSize === ""
    ) {
      alert("Please Enter a Valid Value");
      return null;
    }

    let optionSLPoints: number = Number(tradeData.delta) * Number(tradeData.sl);

    let approxQuantity: number = Number(tradeData.riskAmount) / optionSLPoints;

    let approxLot: number = approxQuantity / Number(tradeData.lotSize);
    const lot = Math.round(approxLot);

    const totalQuantity = lot * Number(tradeData.lotSize);

    const actualRisk = totalQuantity * optionSLPoints;

    const riskDifference = Number(tradeData.riskAmount) - actualRisk;

    let result = {
      optionSLPoints,
      approxQuantity,
      lot,
      totalQuantity,
      actualRisk,
      riskDifference,
    };

    console.log(result);

    // let difference =
    setResult({
      optionSLPoints,
      approxQuantity,
      lot,
      totalQuantity,
      actualRisk,
      riskDifference,
    });
    return result;
  };

  return (
    <>
      <div className="main-container m-auto">
        <div className="sub-container m-auto w-[80%] border">
          <div className="heading-container">
            <h1 className="text-3xl font-bold uppercase pl-10">
              Lots Calculator
            </h1>
          </div>
          <div className="desc-container">
            <h1 className="text-xl  pl-10">
              Enter The Values and Press Calculate to Get Results
            </h1>
          </div>
          <div className="flex-container xl:flex">
            <div className="form-container m-auto flex items-center border  flex-col xl:w-1/2">
              <span>
                <label htmlFor="delta-field">Delta:</label>
                <br />
                <input
                  className="border bg-white w-70 px-2 "
                  type="text"
                  inputMode="decimal"
                  name="delta-field"
                  id="delta-field"
                  value={tradeData.delta}
                  onChange={getFieldData}
                  required
                />
              </span>

              <span>
                <label>Stoploss Points:</label>
                <br />
                <input
                  className="border bg-white w-70 px-2"
                  type="text"
                  inputMode="decimal"
                  name="stoploss-field"
                  id="stoploss-field"
                  value={tradeData.sl}
                  onChange={getFieldData}
                  required
                />
              </span>

              <span>
                <label>Risk Amount:</label>
                <br />
                <input
                  className="border bg-white w-70 px-2"
                  type="text"
                  inputMode="decimal"
                  name="risk-amount-field"
                  id="risk-amount-field"
                  value={tradeData.riskAmount}
                  onChange={getFieldData}
                  required
                />
              </span>

              <span>
                <label>Lot Size:</label>
                <br />
                <input
                  className="border bg-white w-70 px-2"
                  type="text"
                  inputMode="decimal"
                  name="lot-size-field"
                  id="lot-size-field"
                  value={tradeData.lotSize}
                  onChange={getFieldData}
                  required
                />
              </span>
              <br />

              <span className="w-70 flex gap-2 justify-center ">
                <button
                  type="submit"
                  className="bg-[#67c769] p-2 border border-none w-30 rounded font-bold text-white "
                  onClick={calaculateLotSize}
                >
                  Calculate
                </button>

                <button
                  className="bg-[#bcc2bc] p-2 border-none w-20 rounded"
                  onClick={() => {
                    setTradeData({
                      delta: "",
                      riskAmount: "",
                      sl: "",
                      lotSize: "",
                    });
                  }}
                >
                  Clear
                </button>
              </span>
            </div>

            <div className="result-container border xl:w-1/2">
              <div className="result-container px-10">
                <h2 className="text-2xl font-bold text-center">
                  Calculation Results
                </h2>

                {result ? (
                  <div className="result-card pt-2 xl:flex xl:flex-col">
                    <div className="result-item">
                      <span className="text-[10ox] font-bold">
                        Options SL Points:
                      </span>
                      <span className="">
                        {result.optionSLPoints.toFixed(2)}
                      </span>
                    </div>

                    <div className="result-item">
                      <span className="text-[10ox] font-bold">
                        Approximate Quantity:
                      </span>
                      <span>{result.approxQuantity.toFixed(2)}</span>
                    </div>

                    <div className="result-item">
                      <span className="text-[10ox] font-bold">
                        Recommended Lots:
                      </span>
                      <span>{result.lot}</span>
                    </div>

                    <div className="result-item">
                      <span className="text-[10ox] font-bold">
                        Total Quantity:
                      </span>
                      <span>{result.totalQuantity}</span>
                    </div>

                    <div className="result-item">
                      <span className="text-[10ox] font-bold">
                        Actual Risk Amount:
                      </span>
                      <span>₹{result.actualRisk.toLocaleString("en-IN")}</span>
                    </div>

                    <div className="result-item">
                      <span className="text-[10ox] font-bold">
                        Remaining Risk Budget:
                      </span>
                      <span>
                        ₹{result.riskDifference.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                ) : (
                  <p className="text-center">
                    Enter Details and Click Calculate
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="text-center text-xl font-bold">Option Chain</div>
        {/* Mobile */}
        <iframe
          width="350"
          height="560"
          src="https://iframe.quantsapp.com/option-chain/NIFTY"
          sandbox="allow-scripts allow-same-origin allow-forms"
          className="block m-auto md:hidden"
        />

        {/* Tablet and Desktop */}
        <iframe
          width="800"
          height="560"
          src="https://iframe.quantsapp.com/option-chain/NIFTY"
          sandbox="allow-scripts allow-same-origin allow-forms"
          className="hidden m-auto md:block"
        />
      </div>
    </>
  );
};

export default LotCalculator;
