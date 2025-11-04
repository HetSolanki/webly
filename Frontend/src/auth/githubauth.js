import queryString from "query-string";
import { config } from "../config";

const params = queryString.stringify({
  client_id: config.auth.github.client_id,
  redirect_url: "http://localhost:5173/authenticate/github",
  scope: ["read:user", "user:email", "public_repo"],
  allow_signup: true,
});

export const githubAuthUrl = `https://github.com/login/oauth/authorize?${params}`;
