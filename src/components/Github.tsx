import React from "react";
import { View, Text } from "react-native";
import { useQuery } from "@tanstack/react-query";

import { getRepo } from "@/api/github";
import { GithubRepo } from "@/api/models";

const Github = () => {
  const { data, isLoading, error } = useQuery<GithubRepo>({
    queryKey: ["repo"],
    queryFn: getRepo,
  });

  if (isLoading)
    return (
      <View>
        <Text>Loading...</Text>
      </View>
    );

  if (error)
    return (
      <View>
        <Text>{`An error has occurred: ${error}`}</Text>
      </View>
    );

  return (
    <View>
      <Text>Github Repo</Text>
      {data && (
        <View>
          <Text>{data.name}</Text>
          <Text>{data.description}</Text>
          <Text>{data.stargazers_count}</Text>
        </View>
      )}
    </View>
  );
};

export default Github;
