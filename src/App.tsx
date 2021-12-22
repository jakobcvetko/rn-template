import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Provider } from "react-redux";
import { QueryClient, QueryClientProvider } from "react-query";
import { LogBox } from "react-native";

import { store } from "./redux/stores/store";
import HomeScreen from "./screens/Home";
import DetailsScreen from "./screens/Detail";

export type StackParamList = {
  Home: undefined;
  Details: undefined;
};

const queryClient = new QueryClient();

const Stack = createNativeStackNavigator();

LogBox.ignoreLogs(["Setting a timer"]); // TODO: we can remove this after upgrading the react-native version to 65+

const App = () => {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <NavigationContainer>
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
