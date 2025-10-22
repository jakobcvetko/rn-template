import { useQuery } from "@tanstack/react-query";

import axiosInstance from "../../../utils/axios";
import { queryKeys } from "../../../utils/queryKeys";
import { type GithubRepo } from "../types/github";

const fetchRepo = async (repoName: string) => {
  const { data } = await axiosInstance.get<GithubRepo>(`/repos/${repoName}`);
  return data;
};

export const useGetRepo = (repoName: string) => {
  return useQuery<GithubRepo, Error>({
    queryKey: [queryKeys.repo, repoName],
    queryFn: () => fetchRepo(repoName),
  });
};
