import React from "react";

import Box from "@/components/Box";
import Button from "@/components/buttons/Button";
import Text from "@/components/text/Text";
import { useAppSelector, useAppDispatch } from "@/hooks/store";
import { decrement, increment, selectCount } from "@/modules/auth/slices/counterSlice";

const Counter = () => {
  const count = useAppSelector(selectCount);
  const dispatch = useAppDispatch();

  return (
    <Box gap="3">
      <Text variant="body-4-prominent-1">Counter</Text>
      <Box>
        <Text>Redux count: {count}</Text>
        <Box flexDirection="row" marginVertical="4" gap="4">
          <Button
            variant="primary"
            label="Decrement"
            onPress={() => dispatch(decrement())}
            disabled={count === 0}
          />
          <Button variant="primary" label="Increment" onPress={() => dispatch(increment())} />
        </Box>
      </Box>
    </Box>
  );
};

export default Counter;
