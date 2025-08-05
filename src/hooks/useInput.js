import { useState } from "react";

export default function useInput(init = "") {
  // 초기값에는 ""가 있지만 수정창에서는 데이터값이 들어가있어야함.
  const [value, setValue] = useState(init);
  const onChange = e => setValue(e.target.value);
  const reset = () => setValue(init);
  return { value, onChange, reset };
}
