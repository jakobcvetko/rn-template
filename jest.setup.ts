import { loadProjectEnv } from "@expo/env";
import "react-native-gesture-handler/jestSetup";
import "@testing-library/jest-native/extend-expect";

require("react-native-reanimated").setUpTests();
// Add global mocks here (for example, reanimated components, or safe area context, etc)

loadProjectEnv(process.cwd(), { silent: true });
