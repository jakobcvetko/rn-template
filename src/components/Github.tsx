import React from "react";
import { useQuery } from "@tanstack/react-query";

import { getRepo } from "@/api/github";
import { GithubRepo } from "@/api/models";
import Box from "./Box";
import Text from "./Text";

const Github = () => {
  const { data, isLoading, error } = useQuery<GithubRepo>({
    queryKey: ["repo"],
    queryFn: getRepo,
  });

  if (isLoading)
    return (
      <Box>
        <Text>Loading...</Text>
      </Box>
    );

  if (error)
    return (
      <Box>
        <Text>{`An error has occurred: ${error}`}</Text>
      </Box>
    );

  return (
    <Box>
      <Text>Github Repo</Text>
      {data && (
        <Box>
          <Text>{data.name}</Text>
          <Text>{data.description}</Text>
          <Text>{data.stargazers_count}</Text>
        </Box>
      )}
    </Box>
  );
};

export default Github;
