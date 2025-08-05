import { useState } from "react";
import { useCounter } from "../hooks/useCounter";

function CounterSample() {
  // 보내진 함수를 불러오는 함수
  const { count, add, minus, reset } = useCounter(0);

  return (
    <div>
      <h1>CounterSample</h1>
      <h2>카운터 : {count}</h2>
      <button onClick={add}>증가</button>
      <button onClick={minus}>감소</button>
      <button onClick={reset}>초기화</button>
    </div>
  );
}

export default CounterSample;
