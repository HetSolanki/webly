import { config } from "../config";

export const createRepository = async (data) => {
  const res = await fetch(`${config.baseUrl}/github/repository`, {
    method: "POST",
    body: JSON.stringify({
      name: data.name,
      description: data.description,
      gitignore_template: data.gitignoreTemplate,
      license_template: data.licenseTemplate,
    }),
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
  });

  const result = await res.json();
  return result;
};
