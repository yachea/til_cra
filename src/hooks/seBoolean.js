import { useState } from "react";

function useBoolean(init = false) {
  const [value, setValue] = useState(init);
  const toggle = () => setValue(!value);
  const setTure = () => setValue(true);
  const setFalse = () => setValue(false);
  return { value, toggle, setTure, setFalse };
}
// 또다른 보내는 방법
export default useBoolean;
