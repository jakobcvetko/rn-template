const path = require("path");
const { mergeConfig } = require("metro-config");
const { getDefaultConfig } = require("expo/metro-config");
const { generate } = require("@storybook/react-native/scripts/generate");
const { getSentryExpoConfig } = require("@sentry/react-native/metro");

generate({
  configPath: path.resolve(__dirname, "./.storybook"),
});
const storybookConfig = getDefaultConfig(__dirname);
storybookConfig.transformer.unstable_allowRequireContext = true;
storybookConfig.resolver.sourceExts.push("mjs");

const sentryConfig = getSentryExpoConfig(__dirname);

module.exports = mergeConfig(storybookConfig, sentryConfig);
