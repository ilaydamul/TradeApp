import { styles } from "@/constants/styles";
import { StyleSheet, Text, View } from "react-native";

export default function TradePriceListItem({
  price,
  amount,
  type,
}: {
  price: string;
  amount: string;
  type: string;
}) {
  const textColor = type === "buy" ? styles.textGreen : styles.textRed;

  const amountValue = parseFloat(amount);
  const maxAmount = 2.5;
  const percentage = (amountValue / maxAmount) * 100;

  const backgroundColor =
    type === "buy" ? "rgba(9, 140, 38, 0.3)" : "rgba(255, 0, 0, 0.3)";

  return (
    <View style={style.container}>
      <Text style={[textColor, { fontWeight: 500, fontSize: 12 }]}>
        {price}
      </Text>
      <View style={style.amountContainer}>
        <View
          style={[
            style.amountBackground,
            {
              backgroundColor,
              width: `${Math.min(percentage, 100)}%`,
            },
          ]}
        />
        <Text style={[style.amountText]}>{amount}</Text>
      </View>
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 2,
  },
  amountContainer: {
    paddingHorizontal: 6,
    // paddingVertical: 2,
    alignItems: "center",
    position: "relative",
  },
  amountBackground: {
    position: "absolute",
    top: 0,
    right: 4,
    height: "100%",
  },
  amountText: {
    fontWeight: "500",
    zIndex: 1,
    fontSize: 12,
  },
});
