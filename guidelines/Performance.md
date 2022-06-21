## Performance

- Use `FlatList` or `SectionList` for rendering large list. If your FlatList is rendering slow, be sure that you've implemented getItemLayout to optimize rendering speed by skipping measurement of the rendered items.

- Use native driver for React Native Animated API animations. This will run the animation on the device UI thread. Use Reanimated library for more complex animations.

- React Native team introduced new JS engine called Hermes. You should use it on the Android side, since it offers smaller final bundle and faster loading time. More info can be found [here](https://docs.expo.dev/guides/using-hermes/).

- Images can be optimized by getting the most appropriate resolution for the use case (smaller image for thumbnails...). A good plugin to manage images is [React Native Fast Image](https://github.com/DylanVann/react-native-fast-image)
