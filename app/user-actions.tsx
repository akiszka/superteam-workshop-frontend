import { useState } from "react";
import { useCounter } from "./useCounter";

export default function UserActions() {
  const { initialize, increment, fetchCounter } = useCounter();
  const [lastCounterValue, setLastCounterValue] = useState<string>("");

  return (
    <>
      <div className="flex flex-row gap-2">
        <button
          className="border px-2 py-1"
          onClick={() => {
            initialize();
          }}
        >
          initialize
        </button>
        <button
          className="border px-2 py-1"
          onClick={() => {
            increment();
          }}
        >
          increment
        </button>
        <button
          className="border px-2 py-1"
          onClick={() => {
            fetchCounter().then((value) => {
              if (value) {
                setLastCounterValue(value);
              } else {
                setLastCounterValue("failed to fetch counter");
              }
            });
          }}
        >
          refresh
        </button>
      </div>

      <p>Counter: {lastCounterValue}</p>
    </>
  );
}
