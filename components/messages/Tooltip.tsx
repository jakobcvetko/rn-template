// TODO: improve the tooltip component!

import React, { PropsWithChildren, useEffect, useMemo, useRef, useState } from "react";
import {
  GestureResponderEvent,
  LayoutChangeEvent,
  TouchableOpacity,
  useWindowDimensions,
  Modal,
  AccessibilityRole,
} from "react-native";

import Box from "../Box";
import Pressable from "../Pressable";
import Text from "../text/Text";

const MAX_WIDTH = 232;

interface TooltipProps extends PropsWithChildren {
  text: string;
  position?:
    | "top-left"
    | "top-center"
    | "top-right"
    | "bottom-left"
    | "bottom-center"
    | "bottom-right"
    | "left-top"
    | "left-center"
    | "left-bottom"
    | "right-top"
    | "right-center"
    | "right-bottom";
  isOpen?: boolean;
  onTouch?: (value: boolean) => void;
}

interface Position {
  x: number;
  y: number;
}
interface Size {
  width: number;
  height: number;
}

const Tooltip = ({ text, position = "top-center", isOpen, onTouch, children }: TooltipProps) => {
  const triggerRef = useRef<TouchableOpacity>(null);

  const dimensions = useWindowDimensions();

  const [showTooltip, setShowTooltip] = useState(false);
  const [contentSize, setContentSize] = useState<Size>({
    width: 0,
    height: 0,
  });
  const [triggerSize, setTriggerSize] = useState<Size>({
    width: 0,
    height: 0,
  });
  const [pressPosition, setPressPosition] = useState<Position>({
    x: 0,
    y: 0,
  });

  const isPositionSet = !!(pressPosition.x && pressPosition.y);
  const shouldShowToolTip = isOpen === undefined ? showTooltip : isPositionSet && isOpen;

  const onTriggerTouch = (value: boolean) => {
    const fn = isOpen === undefined ? setShowTooltip : onTouch;
    fn && fn(value);
    !value && setPressPosition({ x: 0, y: 0 });
  };

  useEffect(() => {
    if (!isOpen || isPositionSet) return;

    // Default to trigger position
    triggerRef.current?.measure((_x, _y, _width, _height, px, py) => setPressPosition({ x: px, y: py }));
  }, [isOpen, isPositionSet]);

  const tooltipPosition: Position = useMemo(() => {
    if (position === "top-right") {
      return {
        x: pressPosition.x - contentSize.width / 1.75,
        y: pressPosition.y - triggerSize.height * 4 + 16,
      };
    } else if (position === "top-center") {
      return {
        x: pressPosition.x - contentSize.width / 2 + triggerSize.width / 2,
        y: pressPosition.y - triggerSize.height * 4 + 16,
      };
    } else if (position === "top-left") {
      return {
        x: pressPosition.x - contentSize.width / 2.5 + triggerSize.width,
        y: pressPosition.y - triggerSize.height * 4 + 16,
      };
    } else if (position === "left-top") {
      return {
        x: pressPosition.x - contentSize.width - 16,
        y: pressPosition.y - 7,
      };
    } else if (position === "left-center") {
      return {
        x: pressPosition.x - contentSize.width - 16,
        y: pressPosition.y - 16,
      };
    } else if (position === "left-bottom") {
      return {
        x: pressPosition.x - contentSize.width - 16,
        y: pressPosition.y - contentSize.height / 2,
      };
    } else if (position === "right-top") {
      return {
        x: pressPosition.x + triggerSize.width,
        y: pressPosition.y - 8,
      };
    } else if (position === "right-center") {
      return {
        x: pressPosition.x + triggerSize.width + 16,
        y: pressPosition.y - contentSize.height / 2 + triggerSize.height / 2,
      };
    } else if (position === "right-bottom") {
      return {
        x: pressPosition.x + triggerSize.width + 16,
        y: pressPosition.y - contentSize.height / 2,
      };
    } else if (position === "bottom-right") {
      return {
        x: pressPosition.x - contentSize.width / 1.75,
        y: pressPosition.y + triggerSize.height + 16,
      };
    } else if (position === "bottom-center") {
      return {
        x: pressPosition.x - contentSize.width / 2 + triggerSize.width / 2,
        y: pressPosition.y + triggerSize.height + 16,
      };
    } else if (position === "bottom-left") {
      return {
        x: pressPosition.x - contentSize.width / 2.5 + triggerSize.width,
        y: pressPosition.y + triggerSize.height + 16,
      };
    }
    return {
      x: 0,
      y: 0,
    };
  }, [position, dimensions, triggerSize, pressPosition, contentSize]);

  const getArrowStyle = () => {
    if (position === "top-left") {
      return {
        transform: [{ translateY: -contentSize.height + 15 }, { rotate: "45deg" }],
        bottom: -contentSize.height + 10,
        left: contentSize.width / 5,
      };
    } else if (position === "top-center") {
      return {
        transform: [{ translateY: -contentSize.height + 15 }, { rotate: "45deg" }],
        bottom: -contentSize.height + 10,
        left: contentSize.width / 2,
      };
    } else if (position === "top-right") {
      return {
        transform: [{ translateY: -contentSize.height + 15 }, { rotate: "45deg" }],
        bottom: -contentSize.height + 10,
        left: contentSize.width / 1.4,
      };
    } else if (position === "left-top") {
      return {
        transform: [{ translateX: -9 }, { rotate: "45deg" }],
        top: contentSize.height / 5,
        right: -12,
      };
    } else if (position === "left-center") {
      return {
        transform: [{ translateX: -9 }, { rotate: "45deg" }],
        top: contentSize.height / 2 - 6,
        right: -12,
      };
    } else if (position === "left-bottom") {
      return {
        transform: [{ translateX: -9 }, { rotate: "45deg" }],
        top: contentSize.height / 1.5 - 6,
        right: -12,
      };
    } else if (position === "right-top") {
      return {
        transform: [{ translateX: -9 }, { rotate: "45deg" }],
        bottom: contentSize.height / 1.75,
        left: 6,
      };
    } else if (position === "right-center") {
      return {
        transform: [{ translateX: -9 }, { rotate: "45deg" }],
        bottom: contentSize.height / 2.5,
        left: 6,
      };
    } else if (position === "right-bottom") {
      return {
        transform: [{ translateX: -9 }, { rotate: "45deg" }],
        bottom: contentSize.height / 4,
        left: 6,
      };
    } else if (position === "bottom-left") {
      return {
        transform: [{ translateY: -contentSize.height + 15 }, { rotate: "45deg" }],
        top: contentSize.height - 20,
        left: contentSize.width / 5 - 6,
      };
    } else if (position === "bottom-center") {
      return {
        transform: [{ translateY: -contentSize.height + 15 }, { rotate: "45deg" }],
        top: contentSize.height - 20,
        left: contentSize.width / 2 - 6,
      };
    } else if (position === "bottom-right") {
      return {
        transform: [{ translateY: -contentSize.height + 15 }, { rotate: "45deg" }],
        top: contentSize.height - 20,
        left: contentSize.width / 1.25 - 6,
      };
    }
    return {};
  };

  const handleShowInfoClick = (evt: GestureResponderEvent) => {
    onTriggerTouch(true);
    setPressPosition({
      x: evt.nativeEvent.pageX - evt.nativeEvent.locationX,
      y: evt.nativeEvent.pageY - evt.nativeEvent.locationY,
    });
  };

  const handleContentLayout = (evt: LayoutChangeEvent) => {
    setContentSize(evt.nativeEvent.layout);
  };

  const handleTriggerLayout = (evt: LayoutChangeEvent) => {
    setTriggerSize(evt.nativeEvent.layout);
  };

  const arrowStyle = getArrowStyle();

  return (
    <>
      <TouchableOpacity
        accessibilityRole={"tooltip" as AccessibilityRole}
        onPress={handleShowInfoClick}
        onLayout={handleTriggerLayout}
        ref={triggerRef}
      >
        {children}
      </TouchableOpacity>
      <Modal
        style={{ position: "relative" }}
        transparent
        visible={shouldShowToolTip}
        animationType="fade"
        onRequestClose={() => onTriggerTouch(false)}
      >
        <Pressable width="100%" height="100%" onPress={() => onTriggerTouch(false)} />
        <Box
          flexDirection="row"
          position="absolute"
          alignItems="center"
          maxWidth={MAX_WIDTH}
          onLayout={handleContentLayout}
          style={{ left: tooltipPosition.x, top: tooltipPosition.y }}
        >
          <Box paddingHorizontal="3" paddingVertical="2" borderRadius="sm" backgroundColor="interactive-secondary-idle">
            <Text variant="body-4-prominent-1" color="text-inverted-tertiary">
              {text}
            </Text>
          </Box>
          <Box
            backgroundColor="interactive-secondary-idle"
            height={13}
            width={13}
            position="absolute"
            style={arrowStyle}
          />
        </Box>
      </Modal>
    </>
  );
};

export default Tooltip;
