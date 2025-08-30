import axios from "axios";
export default function deleteModel(callback: unknown) {
  axios
    .delete("http://127.0.0.1:1102/delete")
    .then((_) => {
      if (callback) {
        callback({ done: true });
      }
    })
    .catch((error) => {
      if (callback && error?.response?.data?.error) {
        callback({ error: error?.response?.data?.error });
      }
    });
}
