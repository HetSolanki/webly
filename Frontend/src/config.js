export const config = {
  auth: {
    github: {
      client_id: import.meta.env.VITE_GITHUB_CLIENT_ID,
    },
  },
  baseUrl: import.meta.env.VITE_BASE_URL,
};
