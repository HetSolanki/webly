process.loadEnvFile();
export const config = {
  port: process.env.PORT,
  github: {
    client_secret_key: process.env.GITHUB_CLIENT_SECRET_KEY,
    client_id: process.env.GITHUB_CLIENT_ID,
    redirect_Url: process.env.GITHUB_REDIRECT_URL,
  },
};
