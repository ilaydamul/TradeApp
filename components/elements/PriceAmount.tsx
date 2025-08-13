import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function PriceAmount({
  placeholder,
  rightLabel,
  value,
  onChangeText,
}: {
  placeholder: string;
  rightLabel: string;
  value?: string;
  onChangeText?: (text: string) => void;
}) {
  const [inputValue, setInputValue] = useState(value || "");

  // Update local state when value prop changes
  useEffect(() => {
    if (value !== undefined) {
      setInputValue(value);
    }
  }, [value]);

  const handleIncrement = () => {
    const currentValue = parseFloat(inputValue) || 0;
    const newValue = (currentValue + 1).toString();
    setInputValue(newValue);
    onChangeText?.(newValue);
  };

  const handleDecrement = () => {
    const currentValue = parseFloat(inputValue) || 0;
    if (currentValue > 0) {
      const newValue = (currentValue - 1).toString();
      setInputValue(newValue);
      onChangeText?.(newValue);
    }
  };

  const handleTextChange = (text: string) => {
    setInputValue(text);
    onChangeText?.(text);
  };

  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <TouchableOpacity onPress={handleDecrement}>
          <Ionicons
            name="remove"
            size={16}
            color="#1E1E1E"
            style={{ marginRight: 4 }}
          />
        </TouchableOpacity>
        <TextInput
          placeholder={placeholder}
          placeholderTextColor="#B0B0B0"
          style={styles.input}
          value={inputValue}
          onChangeText={handleTextChange}
          keyboardType="numeric"
        />
      </View>
      <View style={styles.right}>
        <Text style={styles.rightLabel}>{rightLabel}</Text>
        <TouchableOpacity onPress={handleIncrement}>
          <Ionicons
            name="add"
            size={18}
            color="#1E1E1E"
            style={{ marginLeft: 6 }}
          />
        </TouchableOpacity>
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
