import { defineEventHandler, readBody, setCookie, createError } from "h3";
import { apiClient } from "$libs/api-client";

import type { SignupRequest } from "$types/requests";
import type { JwtResponse } from "$types/response";
import { API_AUTH_SIGNUP } from "$constants/api-path";

import axios, { AxiosError, AxiosResponse } from "axios";

export default defineEventHandler(async (event) => {
  const body = await readBody<SignupRequest>(event);

  try {
    const { data } = await apiClient.post<
      SignupRequest,
      AxiosResponse<JwtResponse>
    >(API_AUTH_SIGNUP, body);

    setCookie(event, "auth_token", data.accessToken, {
      httpOnly: true, // browser JS cannot access it
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax", // adjust to your needs
      path: "/", // cookie available for entire site
      maxAge: 60 * 60 * 24, // 1 day
    });

    return {};
  } catch (err: unknown) {
    if (axios.isAxiosError(err)) {
      const axiosError = err as AxiosError<{ message?: string }>;

      throw createError({
        statusCode: axiosError.response?.status ?? 500,
        statusMessage: axiosError.response?.data?.message ?? "Signup failed",
      });
    }

    throw createError({
      statusCode: 500,
      statusMessage: "Unexpected server error",
    });
  }
});
