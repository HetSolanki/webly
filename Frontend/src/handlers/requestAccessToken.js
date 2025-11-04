import { config } from "../config";

export const requestAccessToken = async (requestToken) => {
  const res = await fetch(
    `${config.baseUrl}/auth/requestAccessToken?code=${requestToken}`,
    {
      credentials: "include",
    }
  );
  const result = await res.json();
  return result;
};
