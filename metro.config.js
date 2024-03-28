/* eslint-env node */
const { getSentryExpoConfig } = require("@sentry/react-native/metro");
const { generate } = require("@storybook/react-native/scripts/generate");
const { getDefaultConfig } = require("expo/metro-config");
const { mergeConfig } = require("metro-config");
const path = require("path");

generate({
  configPath: path.resolve(__dirname, "./.storybook"),
});

/** @type {import('expo/metro-config').MetroConfig} */
const storybookConfig = getDefaultConfig(__dirname);

storybookConfig.transformer.unstable_allowRequireContext = true;
storybookConfig.resolver.sourceExts.push("mjs");

const sentryConfig = getSentryExpoConfig(__dirname);

module.exports = mergeConfig(storybookConfig, sentryConfig);
