import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider } from "react-redux";
import * as Sentry from "@sentry/react-native";
import { useReactQueryDevTools } from "@dev-plugins/react-query";
import { ThemeProvider } from "@shopify/restyle";

import { RootNavigator } from "@/navigation/RootNavigator";
import { store } from "@/utils/store";
import theme from "@/utils/theme";

Sentry.init({
  dsn: process.env.EXPO_PUBLIC_SENTRY_DSN,
  debug: false,
});

const queryClient = new QueryClient();

const App = () => {
  useReactQueryDevTools(queryClient);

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

export default Sentry.wrap(AppEntryPoint);
