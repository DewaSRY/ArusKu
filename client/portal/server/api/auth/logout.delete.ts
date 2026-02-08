import { defineEventHandler, readBody, setCookie } from "h3";
import { apiClient } from "$libs/api-client";
import type {LoginRequest} from "$types/requests"
import type { JwtResponse } from "$types/response";
import { AxiosResponse } from "axios";

import {API_AUTH_LOGOUT} from "$constants/api-path"

export default defineEventHandler(async (event) => {
  const body = await readBody<LoginRequest>(event);

  try {
    const { data } = await apiClient.post<
      LoginRequest,
      AxiosResponse<JwtResponse>
    >(API_AUTH_LOGOUT, body); 
    return data;
  } catch (err: any) {
    return {
      error: true,
      message: err.response?.data?.message || "Login failed",
    };
  }
});
