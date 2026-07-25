import {
  Box,
  BoxShadow,
  Canvas,
  rect,
  rrect,
} from "@shopify/react-native-skia";
import { View, useWindowDimensions } from "react-native";

export default function AlarmBack() {
  const { width, height } = useWindowDimensions();
  return (
    <View style={{ position: "absolute" }}>
      <Canvas style={{ width, height: 100 }}>
        <Box
          box={rrect(rect(width / 2 - 160, 15, 320, 55), 18, 18)}
          color="#E0E5EC"
        >
          <BoxShadow dx={-6} dy={-6} blur={5} color="rgba(255,255,255,0.9)" />

          <BoxShadow dx={8} dy={8} blur={5} color="rgba(48, 82, 133, 0.6)" />
        </Box>
      </Canvas>
    </View>
  );
}
