import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider } from "react-redux";
import * as Sentry from "sentry-expo";

import { RootNavigator } from "@/navigation/RootNavigator";
import { store } from "@/utils/store";
import { ThemeProvider } from "@shopify/restyle";
import theme from "@/utils/theme";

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

let AppEntryPoint = App;

const isStorybookEnabled = process.env.EXPO_PUBLIC_STORYBOOK_ENABLED === "true";
if (isStorybookEnabled) {
  AppEntryPoint = require("./.storybook").default;
}

export default AppEntryPoint;
