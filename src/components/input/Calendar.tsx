import { useTheme } from "@shopify/restyle";
import React from "react";
import DateTimePicker from "react-native-ui-datepicker";
import { DatePickerSingleProps } from "react-native-ui-datepicker/lib/typescript/src/DateTimePicker";
import { DateType } from "react-native-ui-datepicker/lib/typescript/src/types";

import ListItem from "./ListItem";
import Box from "../Box";
import TextButton from "../buttons/TextButton";
import Text from "../text/Text";

import { Theme } from "@/utils/theme/restyleTheme";

export interface CalendarProps {
  date: Date | undefined;
  setDate: (newDate: Date | undefined) => void;
  label: string;
}

const Calendar = ({
  date,
  setDate,
  label,
  ...rest
}: CalendarProps & Partial<DatePickerSingleProps>) => {
  const theme = useTheme<Theme>();

  const handleChange = (change: { date: DateType }) => {
    if (change?.date) {
      setDate(new Date(change.date as string));
    }
  };

  const handleTodayPress = () => {
    setDate(new Date());
  };

  const handleClearPress = () => {
    setDate(undefined);
  };

  return (
    <Box p="4">
      <Box pb="4" paddingHorizontal="2">
        <Text variant="label-2-prominent-1" color="text-default-primary">
          {label}
        </Text>
      </Box>
      <DateTimePicker
        mode="single"
        date={date}
        onChange={handleChange}
        selectedItemColor={theme.colors["interactive-primary-idle"]}
        dayContainerStyle={{
          borderRadius: theme.borderRadii["rounding-button-rounding"],
          padding: theme.spacing["2"],
        }}
        displayFullDays
        monthContainerStyle={{
          backgroundColor: theme.colors["transparent"],
          borderWidth: 1,
          borderColor: theme.colors["elevation-outline-1"],
          margin: theme.spacing["2"],
        }}
        weekDaysTextStyle={{
          fontSize: theme.textVariants["label-2-default"].fontSize,
          fontFamily: theme.textVariants["label-2-default"].fontFamily,
          color: theme.colors["interactive-text-on-bg"],
        }}
        calendarTextStyle={{
          fontSize: theme.textVariants["label-2-default"].fontSize,
          fontFamily: theme.textVariants["label-2-default"].fontFamily,
          color: theme.colors["interactive-text-on-bg"],
        }}
        weekDaysContainerStyle={{
          borderBottomWidth: 0,
          borderTopWidth: 1,
          paddingTop: theme.spacing["4"],
        }}
        headerTextContainerStyle={{
          marginRight: theme.spacing["2"],
          backgroundColor: theme.colors["interactive-tertiary-idle"],
        }}
        headerTextStyle={{
          fontSize: theme.textVariants["label-2-prominent-1"].fontSize,
          fontFamily: theme.textVariants["label-2-prominent-1"].fontFamily,
          color: theme.colors["interactive-tertiary-on"],
        }}
        {...rest}
      />
      <ListItem
        label=""
        variant="action"
        mt="8"
        leftElement={<TextButton label="Today" variant="primary" onPress={handleTodayPress} />}
        rightElement={<TextButton label="Clear" variant="secondary" onPress={handleClearPress} />}
      />
    </Box>
  );
};

export default Calendar;
