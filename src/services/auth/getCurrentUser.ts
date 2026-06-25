"use server";

import { jwtDecode } from "jwt-decode";
import { getAccessToken } from "./getAccessToken";

export const getCurrentUser = async () => {
  const accessToken = await getAccessToken();
  let decodedData = null;

  if (accessToken) {
    decodedData = await jwtDecode(accessToken);
    return decodedData;
  } else {
    return null;
  }
};
