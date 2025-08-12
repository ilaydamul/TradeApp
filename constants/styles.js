import { StyleSheet } from "react-native";
import { colors } from "./colors";

export const styles = StyleSheet.create({
  mainTitle: {
    fontSize: 18,
    fontWeight: "500",
  },
  positionRelative: {
    position: "relative",
  },
  flexRow: {
    flexDirection: "row",
  },
  alignCenter: {
    alignItems: "center",
  },
  gap5: {
    gap: 5,
  },
  textGreen: {
    color: colors.green,
  },
  textBlue: {
    color: colors.blue,
  },
  textRed: {
    color: colors.red,
  },
  textGray: {
    color: colors.gray,
  },
  fs2: {
    fontSize: 20,
  },
  fs3: {
    fontSize: 16,
  },
  b: {
    fontWeight: "500",
  },
  b2: {
    fontWeight: "700",
  },
  justifyBetween: {
    justifyContent: "space-between",
  },
  mt30: {
    marginTop: 30,
  },
  mt20: {
    marginTop: 20,
  },
  mt15: {
    marginTop: 15,
  },
  mt10: {
    marginTop: 10,
  },
  mt5: {
    marginTop: 5,
  },
});
