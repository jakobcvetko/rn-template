import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import React, { FC, PropsWithChildren } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";

import GestureHandlerProvider from "./GestureHandlerProvider";
import ReactReduxProvider from "./ReactReduxProvider";
import RestyleThemeProvider from "./RestyleThemeProvider";
import TanstackQueryProvider from "./TanstackQueryProvider";

/* eslint-disable-next-line */
type AnyChildren = PropsWithChildren<any>;

export const combineProviders = (...components: PropsWithChildren<FC>[]): PropsWithChildren<FC> => {
  return components.reduce(
    (AccumulatedComponents: AnyChildren, CurrentComponent: AnyChildren) => {
      return ({ children }: AnyChildren): JSX.Element => {
        return (
          <AccumulatedComponents>
            <CurrentComponent>{children}</CurrentComponent>
          </AccumulatedComponents>
        );
      };
    },
    ({ children }) => <>{children}</>,
  );
};

/**
 *  The order of the providers is significant
 *  NOTE: If you need to change the order, DO IT CAREFULLY!
 */
const providers = [
  SafeAreaProvider,
  RestyleThemeProvider,
  ReactReduxProvider,
  TanstackQueryProvider,
  GestureHandlerProvider,
  BottomSheetModalProvider,
];

const AppContextProviders = combineProviders(...(providers as FC[])) as AnyChildren;

export default AppContextProviders;
