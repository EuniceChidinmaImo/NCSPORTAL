// import axios from "axios";
// import storeInit from "../redux/store";
// import { removeUser } from "../redux/slices/authSlice";

// const httpRequest = async (
//   url,
//   method = "get",
//   body = null,
//   others,
//   contentType = "application/json"
// ) => {
//   const accessToken = storeInit.store.getState()?.auth?.user?.accessToken;

//   try {
//     const response = await axios({
//       url,
//       method,
//       data: body,
//       headers: {
//         Authorization: `Bearer ${accessToken}`,
//         "Content-Type": `${contentType}`,
//         language: "en",
//       },
//       ...others,
//     });
//     return response?.data;
//     // return response;

//   } catch (error) {
//     if (error.response?.status === 401) {
//       storeInit.store.dispatch(removeUser());
//     } else {
//       if (error.response?.data) {
//         return error.response?.data;
//       } else {
//         return error;
//       }
//     }
//   }
// };

// export default httpRequest;


import axios from "axios";
import storeInit from "../redux/store";
import { removeUser } from "../redux/slices/authSlice";

const httpRequest = async (
  url,
  method = "get",
  body = null,
  others,
  contentType = "application/json"
) => {
  const accessToken = storeInit.store.getState()?.auth?.user?.accessToken;

  // Check if body is FormData
  const isFormData = body instanceof FormData;

  // Build headers object
  const headers = {
    Authorization: `Bearer ${accessToken}`,
    language: "en",
  };

  // Only set Content-Type if NOT FormData
  // FormData needs to set its own Content-Type with boundary
  if (!isFormData) {
    headers["Content-Type"] = contentType;
  }

  try {
    const response = await axios({
      url,
      method,
      data: body,
      headers,
      ...others,
    });
    return response?.data;
  } catch (error) {
    if (error.response?.status === 401) {
      storeInit.store.dispatch(removeUser());
    } else {
      if (error.response?.data) {
        return error.response?.data;
      } else {
        return error;
      }
    }
  }
};

export default httpRequest;
