import axios from "axios";
export default function getInfo(callback: unknown) {
  axios
    .get("http://127.0.0.1:1102/getInfo")
    .then((response) => {
      if (callback) {
        callback({ done: true, data: response.data });
      }
    })
    .catch((error) => {
      if (callback && error?.response?.data?.error) {
        callback({ error: error?.response?.data?.error });
      }
    });
}
