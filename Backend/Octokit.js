import { Octokit } from "@octokit/rest";

let octokit;

export const initOctokit = (accessToken) => {
  console.log(accessToken);
  return new Octokit({
    auth: accessToken,
  });
};

export const createRepository = async ({
  name,
  description,
  gitignore_template,
  license_template,
  accessToken,
}) => {
  if (!octokit) {
    octokit = initOctokit(accessToken);
  }
  const response = await octokit.request("POST /user/repos", {
    name,
    description,
    gitignore_template,
    license_template,
    headers: {
      "X-GitHub-Api-Version": "2022-11-28",
    },
  });

  if (!response) {
    throw new Error("There is an issue creating new repository");
  }
  return { message: "Repository is created successfully" };
};
