import {
  createVariant,
  createRestyleComponent,
  VariantProps,
  createBox,
} from "@shopify/restyle";

import { Theme } from "@/utils/theme";
import Box from "../Box";

type ImageProps = VariantProps<Theme, "cardVariants"> &
  React.ComponentProps<typeof Box>;

const Card = createRestyleComponent<ImageProps, Theme>(
  [createVariant({ themeKey: "cardVariants" })],
  createBox<Theme>()
);

export default Card;
