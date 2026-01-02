# `IOS_SYNCHRONOUSLY_UPDATE_UI_PROPS` + react-native-drawer-layout issue repro

This is a reproduction of the issue with react-native-drawer-layout when Reanimated's `IOS_SYNCHRONOUSLY_UPDATE_UI_PROPS` feature flag is enabled.

Steps to reproduce:

```
yarn
npx expo prebuild
yarn ios
```

Open the drawer and observe the flicker at 5% open

When the feature flag is disabled, there's no flicker, however it seems to possibly drop a frame instead of showing the incorrect opacity.
