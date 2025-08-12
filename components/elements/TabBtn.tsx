import { colors } from "@/constants/colors";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

export default function TabBtn({
  title,
  isActive,
  onPress,
}: {
  title: string;
  isActive: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={[style.tabBtn, !isActive && { backgroundColor: colors.white }]}
      onPress={() => onPress()}
    >
      <Text style={[style.tabLabel, !isActive && { color: colors.blue }]}>{title}</Text>
    </TouchableOpacity>
  );
}

const style = StyleSheet.create({
  tabBtn: {
    borderRadius: 8,
    flex: 1,
    backgroundColor: colors.blue
  },
  tabLabel: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "500",
    textAlign: "center",
    paddingVertical: 8,
    paddingHorizontal: 20,
  },
});
