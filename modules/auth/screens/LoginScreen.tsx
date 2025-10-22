import { type NavigationProp } from "@react-navigation/core";
import React from "react";

import Box from "../../../components/Box";
import Button from "../../../components/buttons/Button";
import { type StackParamList } from "../../../navigation/types";

interface LoginScreenProps {
  navigation: NavigationProp<StackParamList>;
}

const LoginScreen = ({ navigation }: LoginScreenProps) => {
  const handleLogin = () => {
    navigation.navigate("Home");
  };

  return (
    <Box p="4">
      <Button label="Log In" onPress={handleLogin} />
    </Box>
  );
};

export default LoginScreen;
