// const { getDefaultConfig } = require("expo/metro-config");
// const { withNativewind } = require("nativewind/metro");

// /** @type {import('expo/metro-config').MetroConfig} */
// const config = getDefaultConfig(__dirname);

// module.exports = withNativewind(config);
// module.exports = config;

const { getDefaultConfig } = require("expo/metro-config");
const { withNativewind } = require("nativewind/metro");

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Simpan resolver asli sebelum withNativewind memodifikasi config
const originalResolveRequest = config.resolver?.resolveRequest;

const nativewindConfig = withNativewind(config);
const nativewindResolveRequest = nativewindConfig.resolver?.resolveRequest;

if (nativewindResolveRequest) {
  nativewindConfig.resolver.resolveRequest = (
    context,
    moduleName,
    platform,
  ) => {
    // Biarkan expo-asset mengimpor 'react-native' asli agar AssetRegistry tidak undefined
    if (
      moduleName === "react-native" &&
      context.originModulePath?.includes("/node_modules/expo-asset/")
    ) {
      if (originalResolveRequest) {
        return originalResolveRequest(context, moduleName, platform);
      }
      return context.resolveRequest(context, moduleName, platform);
    }

    return nativewindResolveRequest(context, moduleName, platform);
  };
}

module.exports = nativewindConfig;
