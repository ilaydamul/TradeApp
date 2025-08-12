import Slider from "@react-native-community/slider";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface PercentageSliderProps {
  value: number;
  onValueChange: (value: number) => void;
}

const PercentageSlider = ({ value, onValueChange }: PercentageSliderProps) => {
  const SLIDER_WIDTH = "100%";

  // Thumb pozisyonu (0 ile 1 arasında)
  const thumbPosition = (value / 100) * 130;

  return (
    <View style={styles.container}>
      {/* Yüzde balonu */}
      <View style={[styles.bubble, { left: thumbPosition }]}>
        <Text style={styles.bubbleText}>{value}%</Text>
      </View>

      {/* Slider */}
      <Slider
        style={{ width: SLIDER_WIDTH, height: 40 }}
        minimumValue={0}
        maximumValue={100}
        step={1}
        value={value}
        minimumTrackTintColor="#3b82f6"
        maximumTrackTintColor="#d1d5db"
        thumbTintColor="#3b82f6"
        onValueChange={onValueChange}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    alignItems: "flex-start",
    marginTop: 10,
    marginBottom: -20,
  },
  bubble: {
    position: "absolute",
    top: 0,
    backgroundColor: "#fff",
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
    shadowColor: "#2f66f6",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 2,
    zIndex: 1,
  },
  bubbleText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#111827",
  },
});

export default PercentageSlider;
