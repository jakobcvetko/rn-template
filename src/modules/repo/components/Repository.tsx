import React from "react";

import { GithubRepo } from "../types/github";

import Box from "@/components/Box";
import Text from "@/components/text/Text";

const Repository = ({ data }: { data?: GithubRepo }) => {
  return (
    <Box gap="2">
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

export default Repository;
