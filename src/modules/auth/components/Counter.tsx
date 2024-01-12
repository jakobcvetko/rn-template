import Box from "@/components/Box";
import Button from "@/components/button/Button";
import Card from "@/components/card/Card";
import Text from "@/components/Text";
import { useAppSelector, useAppDispatch } from "@/hooks/store";
import {
  decrement,
  increment,
  selectCount,
} from "@/modules/auth/slices/counterSlice";
import React from "react";

const Counter = () => {
  const count = useAppSelector(selectCount);
  const dispatch = useAppDispatch();

  return (
    <Card variant="elevated" gap={"sm"}>
      <Text variant="card">Counter</Text>
      <Box>
        <Text>Redux count: {count}</Text>
        <Box flexDirection="row" marginVertical="xl" gap="md">
          <Button
            label="Decrement"
            onPress={() => dispatch(decrement())}
            isDisabled={count === 0}
          />
          <Button label="Increment" onPress={() => dispatch(increment())} />
        </Box>
      </Box>
    </Card>
  );
};

export default Counter;
