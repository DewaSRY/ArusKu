import { defineEventHandler, readBody, setCookie } from "h3";
import { apiClient } from "$libs/api-client";
import type {LoginRequest} from "$types/requests"
import type { JwtResponse } from "$types/response";
import { AxiosResponse } from "axios";
import { API_AUTH_SIGNIN } from "$constants/api-path";

export default defineEventHandler(async (event) => {
  const body = await readBody<LoginRequest>(event);

  try {
    const { data } = await apiClient.post<
      LoginRequest,
      AxiosResponse<JwtResponse>
    >(API_AUTH_SIGNIN, body); 

        setCookie(event, "auth_token", data.accessToken, {
          httpOnly: true, // browser JS cannot access it
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax", // adjust to your needs
          path: "/", // cookie available for entire site
          maxAge: 60 * 60 * 24, // 1 day
        });


    return data;
  } catch (err: any) {
    return {
      error: true,
      message: err.response?.data?.message || "Login failed",
    };
  }
});
