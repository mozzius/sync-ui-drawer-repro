import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";
import { Drawer } from "react-native-drawer-layout";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <GestureHandlerRootView>
      <Drawer
        open={isOpen}
        onOpen={() => setIsOpen(true)}
        onClose={() => setIsOpen(false)}
        renderDrawerContent={() => null}
        overlayStyle={{ backgroundColor: "red" }}
        swipeEdgeWidth={Dimensions.get("window").width}
      >
        <View style={styles.container}>
          <Text>Open the drawer and observe the flicker at 5% open</Text>
          <StatusBar style="auto" />
        </View>
      </Drawer>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
