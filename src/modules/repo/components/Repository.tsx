import Box from "@/components/Box";
import Card from "@/components/card/Card";
import Text from "@/components/Text";
import React from "react";
import { GithubRepo } from "../types/github";

const Repository = ({ data }: { data?: GithubRepo }) => {
  return (
    <Card variant="elevated" gap={"sm"}>
      <Text>Github Repo</Text>
      {data && (
        <Box>
          <Text>{data.name}</Text>
          <Text>{data.description}</Text>
          <Text>{data.stargazers_count}</Text>
        </Box>
      )}
    </Card>
  );
};

export default Repository;
