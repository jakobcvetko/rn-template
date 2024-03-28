import { ScrollView } from "react-native";

import Box from "../Box";
import TooltipComponent from "../messages/Tooltip";
import Text from "../text/Text";

const meta = {
  title: "Messages/Tooltip",
  component: Box,
  decorators: [],
};

export default meta;

export const Tooltip = {
  render: () => {
    return (
      <ScrollView>
        <Box height="100%" flex={1} alignItems="center" justifyContent="center">
          <Box flexDirection="row" gap="4">
            <TooltipComponent
              position="bottom-left"
              text="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
            >
              <Box justifyContent="center" alignItems="center">
                <Text>Bottom Left</Text>
              </Box>
            </TooltipComponent>
            <TooltipComponent
              position="bottom-center"
              text="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
            >
              <Box justifyContent="center" alignItems="center">
                <Text>Bottom Center</Text>
              </Box>
            </TooltipComponent>
            <TooltipComponent
              position="bottom-right"
              text="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
            >
              <Box justifyContent="center" alignItems="center">
                <Text>Bottom Right</Text>
              </Box>
            </TooltipComponent>
          </Box>
          <Box flexDirection="row" gap="4" marginVertical="20">
            <TooltipComponent
              position="top-left"
              text="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
            >
              <Box justifyContent="center" alignItems="center">
                <Text>Top Left</Text>
              </Box>
            </TooltipComponent>
            <TooltipComponent
              position="top-center"
              text="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
            >
              <Box justifyContent="center" alignItems="center">
                <Text>Top Center</Text>
              </Box>
            </TooltipComponent>
            <TooltipComponent
              position="top-right"
              text="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
            >
              <Box justifyContent="center" alignItems="center">
                <Text>Top Right</Text>
              </Box>
            </TooltipComponent>
          </Box>
          <Box flexDirection="column" gap="4" marginLeft="40" marginVertical="10">
            <TooltipComponent
              position="left-top"
              text="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
            >
              <Box justifyContent="center" alignItems="center">
                <Text>Left Top</Text>
              </Box>
            </TooltipComponent>
            <TooltipComponent
              position="left-center"
              text="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
            >
              <Box justifyContent="center" alignItems="center">
                <Text>Left Center</Text>
              </Box>
            </TooltipComponent>
            <TooltipComponent
              position="left-bottom"
              text="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
            >
              <Box justifyContent="center" alignItems="center">
                <Text>Left Bottom</Text>
              </Box>
            </TooltipComponent>
          </Box>
          <Box flexDirection="column" gap="4" marginRight="40" marginVertical="10">
            <TooltipComponent
              position="right-top"
              text="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
            >
              <Box justifyContent="center" alignItems="center">
                <Text>Right Top</Text>
              </Box>
            </TooltipComponent>
            <TooltipComponent
              position="right-center"
              text="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
            >
              <Box justifyContent="center" alignItems="center">
                <Text>Right Center</Text>
              </Box>
            </TooltipComponent>
            <TooltipComponent
              position="right-bottom"
              text="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
            >
              <Box justifyContent="center" alignItems="center">
                <Text>Right Bottom</Text>
              </Box>
            </TooltipComponent>
          </Box>
        </Box>
      </ScrollView>
    );
  },
};
