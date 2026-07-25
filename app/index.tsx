import AlarmContainer from "@/components/Alarm/AlarmContainer";
import Clock from "@/components/Clock/Clock";
import { ScrollView, StyleSheet, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      {/* Fixed Clock */}
      <View style={styles.clockContainer}>
        <Clock />
      </View>

      {/* Scrollable Alarm List */}
      <ScrollView
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        <AlarmContainer alarm="08:00" />
        <AlarmContainer alarm="09:00" />
        <AlarmContainer alarm="10:00" />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  clockContainer: {
    height: 300, // Adjust to match your Clock component
    marginBottom: 40, // Space between Clock and Alarm list
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 30,
  },
});
