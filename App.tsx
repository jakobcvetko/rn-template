import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { Provider } from "react-redux";
import { QueryClient, QueryClientProvider } from "react-query";

import { store } from "./src/redux/stores/store";
import HomeScreen from "./src/screens/Home";
import DetailsScreen from "./src/screens/Detail";

export type StackParamList = {
  Home: undefined;
  Details: undefined;
};

const queryClient = new QueryClient();

const Stack = createStackNavigator<StackParamList>();

const App = () => {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <NavigationContainer>
          {/* @ts-ignore TODO: temporarly disable because of types conflict */}
          <Stack.Navigator>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Details" component={DetailsScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </QueryClientProvider>
    </Provider>
  );
};

export default App;
