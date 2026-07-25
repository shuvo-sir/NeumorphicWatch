import { useState } from "react";
import { Switch, Text, View } from "react-native";
import AlarmBack from "./AlarmBack";

export default function AlarmContainer({ alarm }) {
  const [alarmOn, setAlarmOn] = useState(false);

  return (
    <View style={{ marginBottom: 10 }}>
      <AlarmBack />

      <View
        style={{
          flexDirection: "row",
          width: "100%",
          justifyContent: "space-around",
          alignItems: "center",
          marginTop: 15,
        }}
      >
        <Text style={{ fontSize: 20, color: "#4A90E2" }}>{alarm}</Text>
        <Switch value={alarmOn} onValueChange={() => setAlarmOn(!alarmOn)} />
      </View>
    </View>
  );
}
