/* eslint-disable @typescript-eslint/no-explicit-any */
"use server";
// import jwt, { JwtPayload } from "jsonwebtoken";
import { IUser } from "@/types/user.interface";
// import { getAccessToken } from "./getAccessToken";

export const getUserInfo = async (): Promise<IUser | null> => {
  try {
    // const accessToken = await getAccessToken();
    // console.log("accessToken from `getUserInfo`:", accessToken);

    // if (!accessToken) {
    //   return null;
    // }

    // // Decodes the token synchronously without validating the signature or expiration
    // const decodedToken = jwt.decode(accessToken) as JwtPayload;

    // // console.log("decodedToken from `getUserInfo`:", decodedToken);

    // if (!decodedToken) {
    //   return null;
    // }

    // const userInfo: IUser = {
    //   id: decodedToken.id || 1,
    //   name: decodedToken.name || "Unknown User",
    //   email: decodedToken.email || "admin@gmail.com",
    //   role: decodedToken.role || "admin",
    //   profileImage: decodedToken.profileImage || "/avatar.png",
    // };

    const userInfo: IUser = {
      // id: verifiedToken.id,
      // name: verifiedToken.name || "Unknown User",
      // email: verifiedToken.email,
      // role: verifiedToken.role,
      id: "1",
      name: "Unknown User",
      email: "abc@gmail.com",
      role: "ADMIN",
    };

    return userInfo;
  } catch (error: any) {
    console.log(error);
    return null;
  }
};
