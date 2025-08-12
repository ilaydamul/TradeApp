import React from "react";
import { Image, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface HeaderProps {
  title: string;
  showBackButton?: boolean;
  showOrderButton?: boolean;
  onBackPress?: () => void;
  onOrderPress?: () => void;
}

export default function Header({
  title,
  showBackButton = false,
  showOrderButton = false,
  onBackPress,
  onOrderPress,
}: HeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.headerContent}>
        {showBackButton && (
          <TouchableOpacity style={styles.menuButtonStyle} onPress={onBackPress}>
            <Image
              source={require("../../assets/images/icons/back-v1-icon.png")}
              style={styles.iconStyle}
            />
          </TouchableOpacity>
        )}

        <Text style={styles.title}>{title}</Text>

        {showOrderButton && (
          <TouchableOpacity style={styles.menuButtonStyle} onPress={onOrderPress}>
            <Image
              source={require("../../assets/images/icons/order-icon.png")}
              style={styles.iconStyle}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: Platform.select({
      ios: 80,
      android: 50,
    }),
    paddingBottom: 15,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
  },
  menuButtonStyle: {
    minWidth: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "rgba(17, 24, 60, 1)",
    flex: 1,
    textAlign: "center",
  },
  iconStyle: {
    height: 24,
    width: 24,
  },
});
