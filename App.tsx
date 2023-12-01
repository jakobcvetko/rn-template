import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider } from "react-redux";
import * as Sentry from "sentry-expo";

import { RootNavigator } from "@/navigation/RootNavigator";
import { store } from "@/redux/stores/store";
import { ThemeProvider } from "@shopify/restyle";
import theme from "@/util/theme";

Sentry.init({
  dsn: process.env.EXPO_PUBLIC_SENTRY_DSN,
  enableInExpoDevelopment: false,
  debug: false,
});

const queryClient = new QueryClient();

const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <RootNavigator />
        </QueryClientProvider>
      </Provider>
    </ThemeProvider>
  );
};

export default App;
