import React from "react";

import Box from "../../../components/Box";
import Text from "../../../components/text/Text";
import Repository from "../components/Repository";

import { useGetRepo } from "@/modules/repo/hooks/repo";

const RepositoryScreen = () => {
  const { data, isLoading, error } = useGetRepo("poviolabs/PovioKit");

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
    <Box m="2">
      <Repository data={data} />
    </Box>
  );
};

export default RepositoryScreen;
