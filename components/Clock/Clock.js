import { Image, Text, View } from "react-native";
import ClockBack from "./ClockBack";

export default function Clock() {
  return (
    <View>
      <ClockBack />
      <Image
        source={require("@/assets/images/watch.png")}
        style={{
          width: 92,
          height: 92,
          position: "absolute",
          top: 130,
          left: 132,
        }}
      />
      <Text
        style={{
          position: "absolute",
          top: 290,
          left: 110,
          fontSize: 25,
          color: "#4A90E2",
          fontWeight: "bold",
        }}
      >
        Set your time
      </Text>
    </View>
  );
}
