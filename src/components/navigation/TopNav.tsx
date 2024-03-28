import { NativeStackHeaderProps } from "@react-navigation/native-stack";
import React, { ReactNode } from "react";

import { CenterNavContent, SideNavContent } from "./TopNavContent";

import { TopNavVariant } from "@/types";

/* 
  Info: if you need access to the TopNav action event handlers, 
    you can use navigation.setOptions to render the header inside
    of the screen component:
  
  useLayoutEffect(() => {
    navigation.setOptions({
      header: ...;
  }, [navigation]);  
*/

export interface TopNavProps extends NativeStackHeaderProps {
  variant: TopNavVariant;
  actions?: {
    icon: ReactNode;
    onPress: () => void;
  }[];
}

const TopNav = ({ variant, actions, route, navigation }: TopNavProps) => {
  if (variant === "center") {
    return <CenterNavContent routeName={route.name} navigation={navigation} actions={actions} />;
  }
  return <SideNavContent routeName={route.name} actions={actions} navigation={navigation} />;
};

export default TopNav;
