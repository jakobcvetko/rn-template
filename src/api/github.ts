import axios from "axios";

import { GithubRepo } from "./models";

export const getRepo = async () => {
  const { data } = await axios.get<GithubRepo>(
    "https://api.github.com/repos/poviolabs/PovioKit"
  );
  return data;
};
