import express from "express";
import { config } from "./config.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import { jsonResponse, jsonResponseWithError } from "./JSON.js";
import { createRepository } from "./Octokit.js";

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:4173"],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
    credentials: true,
    optionsSuccessStatus: 200,
    credentials: true,
  })
);

app.get("/auth/requestAccessToken", async (req, res) => {
  const { code } = req.query;

  if (!code) {
    throw new Error("No request token found");
  }

  const response = await fetch("https://github.com/login/oauth/access_token", {
    method: "post",
    body: JSON.stringify({
      client_id: config.github.client_id,
      client_secret: config.github.client_secret_key,
      redirect_uri: config.github.redirect_Url,
      code,
    }),
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  });

  if (!response) {
    throw new Error("No response");
  }

  const resData = await response.json();

  if (resData.error) {
    throw new Error(resData.error_description);
  }

  res.cookie("ssr_agent_github_token", resData.access_token, {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    maxAge: 60 * 60 * 24 * 7 * 1000, // 7 days in miliseconds
  });

  jsonResponse(res, {
    success: true,
    data: { accessToken: resData.access_token },
  });
});

// Creating an repository
app.post("/github/repository", async (req, res) => {
  const data = req.body;
  const { ssr_agent_github_token } = req.cookies;

  data.accessToken = ssr_agent_github_token;
  const response = await createRepository(data);

  jsonResponse(res, { success: true, response });
});

app.get("/", (req, res) => {
  console.log(req.cookies);
  res.json("Working");
});

app.use((err, _req, res, _next) => {
  jsonResponseWithError(res, err.message);
});

export default app;
