import {
  Box,
  BoxShadow,
  Canvas,
  Fill,
  rect,
  rrect,
} from "@shopify/react-native-skia";
import { useWindowDimensions } from "react-native";

export default function ClockBack() {
  const { width, height } = useWindowDimensions();
  return (
    <Canvas
      style={{ width: width, height: height, zIndex: -1, position: "absolute" }}
    >
      <Fill color={"#DCE6F2"} />
      <Box
        box={rrect(rect(width / 2 - 100, 70, 200, 200), 100, 100)}
        color={"#DCE6F2"}
      >
        <BoxShadow dx={-8} dy={-8} blur={18} color={"#FFFFFF"} />
        <BoxShadow dx={13} dy={14} blur={18} color={"rgba(48, 82, 133, 0.6)"} />
      </Box>

      <Box
        box={rrect(rect(width / 2 - 87.5, 84, 175, 175), 100, 100)}
        color={"#E6E9EF"}
      >
        <BoxShadow dx={-6} dy={-6} blur={10} color={"#FFFFFF"} inner={true} />
        <BoxShadow dx={14} dy={12} blur={10} color={"#A8B6C8"} inner={true} />
      </Box>

      <Box
        box={rrect(rect(width / 2 - 2.5, 100, 5, 15), 10, 10)}
        color={"#00000030"}
      />
      <Box
        box={rrect(rect(width / 2 - 2.5, 230, 5, 15), 10, 10)}
        color={"#00000030"}
      />
      <Box
        box={rrect(rect(width / 2 - 70, 170, 15, 5), 10, 10)}
        color={"#00000030"}
      />
      <Box
        box={rrect(rect(width / 2 + 60, 170, 15, 5), 10, 10)}
        color={"#00000030"}
      />
    </Canvas>
  );
}
