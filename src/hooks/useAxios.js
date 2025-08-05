// "주소"
// 메소드(Get, Post, PUt, Delete, Patch)

import axios from "axios";
import { useState } from "react";

// 데이터 ( id, 글등록자료, 삭제id...)
export default function useAxios(_url, _method, _payload) {
  // api 회신 결과
  const [data, setData] = useState(null);
  //   api 회실 오류 결과
  const [error, setError] = useState(null);
  //   api 진행 상태
  const [loading, setLoading] = useState(false);
  // url, method, pqyload 바뀌면 살행하라
  useEffect(() => {
    // 코딩중 상태로
    setLoading(true);
    //  체크함수
    const fetchApi = async () => {
      try {
        //  결과 회신값
        let response;
        // 어떻게 들어올지 모르기때문에 대문자로 변경하겠다.
        let method = _method.upperCase();
        switch (method) {
          case "GET":
            response = await axios.get(_url);
            break;
          case "POST":
            response = await axios.post(_url, _payload);
            break;
          case "DELETE":
            response = await axios.delete(_url);
            break;
          case "PUT":
            response = await axios.put(_url, _payload);
            break;
          case "PATCH":
            response = await axios.patch(_url, _payload);
            break;
          default:
            throw new Error(`${_method}가 형식이 잘못되었습니다.`);
        }
        // 결과담기
        setData(response.data);
        //  로딩종료
        setLoading(false);
      } catch (error) {
        console.log(error);
        setError(error);
      }
      fetchApi();
    };
  }, [_url, _method, _payload]);

  return { data, error, loading };
}
