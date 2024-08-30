import { useNavigation, useRouter } from "expo-router";
import React, { useEffect } from "react";

import Box from "../components/Box";
import Button from "../components/buttons/Button";

const Login = () => {
  const router = useRouter();

  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({
      headerShown: false,
      title: "Login Screen",
    });
  }, [navigation]);

  const handleLogin = () => {
    router.push("/home");
  };

  return (
    <Box p="4" backgroundColor="elevation-background" flex={1}>
      <Button label="Log In" onPress={handleLogin} />
    </Box>
  );
};

export default Login;
