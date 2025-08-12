import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";

export default function OutputInput({
  placeholder,
  rightLabel,
}: {
  placeholder: string;
  rightLabel: string;
}) {
  const [value, setValue] = useState("");

  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <TextInput
          placeholder={placeholder}
          placeholderTextColor="#1E1E1E"
          style={styles.input}
          value={value}
          onChangeText={setValue}
          keyboardType="numeric"
        />
      </View>

      <View style={styles.right}>
        <Text style={styles.rightLabel}>{rightLabel}</Text>
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    height: 40,

    borderRadius: 12,
    paddingHorizontal: 8,

    shadowColor: "#2f66f6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 4,
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  input: {
    fontSize: 12,
    fontWeight: "500",
    flex: 1,
    color: "#1E1E1E",
  },
  right: {
    flexDirection: "row",
    alignItems: "center",
  },
  rightLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1E1E1E",
  },
});
