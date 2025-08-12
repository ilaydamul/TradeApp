import { colors } from "@/constants/colors";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

export default function Btn({
  title,
  onPress,
}: {
  title: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={[style.tabBtn]}
      onPress={() => onPress()}
    >
      <Text style={[style.tabLabel]}>{title}</Text>
    </TouchableOpacity>
  );
}

const style = StyleSheet.create({
  tabBtn: {
    borderRadius: 12,
    flex: 1,
    backgroundColor: colors.blue
  },
  tabLabel: {
    color: colors.white,
    fontSize: 18,
    fontWeight: "500",
    textAlign: "center",
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
});
