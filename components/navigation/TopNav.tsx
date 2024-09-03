import React, { ReactNode } from "react";

import { CenterNavContent, SideNavContent } from "./TopNavContent";
import { TopNavVariant } from "../../types";

/* 
  Info: if you need access to the TopNav action event handlers, 
    you can use navigation.setOptions to render the header inside
    of the screen component:
  
  useLayoutEffect(() => {
    navigation.setOptions({
      header: ...;
  }, [navigation]);  
*/

export interface TopNavProps {
  variant: TopNavVariant;
  actions?: {
    icon: ReactNode;
    onPress: () => void;
  }[];
  title: string;
}

const TopNav = ({ variant, actions, title }: TopNavProps) => {
  if (variant === "center") {
    return <CenterNavContent routeName={title} actions={actions} />;
  }
  return <SideNavContent routeName={title} actions={actions} />;
};

export default TopNav;
