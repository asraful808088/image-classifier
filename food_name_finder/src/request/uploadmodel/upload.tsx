import axios from "axios";
export default function uploadModel(file: unknown, callback: unknown) {
  const formData = new FormData();
  formData.append("file", file);
  axios
    .post("http://127.0.0.1:1102/uploadmodel", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      onUploadProgress: (progressEvent) => {
        if (progressEvent.total) {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          if (callback) {
            callback({ rate: percentCompleted });
          }
        }
      },
    })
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


export  function uploadImage(file: unknown, callback: unknown) {
  const formData = new FormData();
  formData.append("file", file);
  axios
    .post("http://127.0.0.1:1102/uploadimage", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      onUploadProgress: (progressEvent) => {
        if (progressEvent.total) {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          if (callback) {
            callback({ rate: percentCompleted });
          }
        }
      },
    })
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