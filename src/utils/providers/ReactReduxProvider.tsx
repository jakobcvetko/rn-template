import { PropsWithChildren } from "react";
import { Provider } from "react-redux";

import { store } from "../store";

export default function ReactReduxProvider(props: PropsWithChildren) {
  return <Provider store={store}>{props.children}</Provider>;
}
