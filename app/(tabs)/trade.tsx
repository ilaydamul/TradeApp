import Btn from "@/components/elements/Btn";
import DropdownComponent from "@/components/elements/DropdownComponent";
import OutputInput from "@/components/elements/OutputInput";
import PercentageSlider from "@/components/elements/PercentageSlider";
import PriceAmount from "@/components/elements/PriceAmount";
import TabBtn from "@/components/elements/TabBtn";
import TradePriceListItem from "@/components/elements/TradePriceListItem";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Header from "../../components/ui/Header";
import { styles } from "../../constants/styles";

export default function Trade() {
  const [activeTab, setActiveTab] = useState<"buy" | "sell">("buy");
  const [price, setPrice] = useState("30.113");
  const [amount, setAmount] = useState("");
  const [percentage, setPercentage] = useState(0);
  const [availableUSDT] = useState(1000);
  const [selectedOrderBookNumber, setSelectedOrderBookNumber] = useState("5");
  const [selectedUnit, setSelectedUnit] = useState("0.1");

  const handleOrderPress = () => {
    console.log("Order pressed");
  };

  const handleGraphPress = () => {
    console.log("Graph pressed");
  };

  const handleBuyTabPress = () => {
    setActiveTab("buy");
  };

  const handleSellTabPress = () => {
    setActiveTab("sell");
  };

  const handleBuyPress = () => {
    console.log("Buy BTC pressed");
  };

  const handlePriceChange = (newPrice: string) => {
    setPrice(newPrice);
  };

  const handleAmountChange = (newAmount: string) => {
    setAmount(newAmount);
  };

  const handlePercentageChange = (newPercentage: number) => {
    setPercentage(newPercentage);
    calculateAmountFromPercentage(newPercentage);
  };

  const calculateAmountFromPercentage = (percentageValue:number) => {
    const priceValue = parseFloat(price) || 0;
    if (priceValue === 0) {
      setAmount("0");
      return;
    }

    const usdtToUse = (availableUSDT * percentageValue) / 100;
    const calculatedAmount = usdtToUse / priceValue;


    setAmount(calculatedAmount.toFixed(4)); 
  };

  const getOutputValue = () => {
    const priceValue = parseFloat(price) || 0;
    const amountValue = parseFloat(amount) || 0;
    return (priceValue * amountValue).toFixed(3);
  };

  const handleOrderBookChange = (value: string) => {
    setSelectedOrderBookNumber(value);
  };

  const handleUnitChange = (value: string) => {
    setSelectedUnit(value);
  };

  const getFilteredPriceListData = () => {
    const limit = parseInt(selectedOrderBookNumber);
    const sellOrders = priceListData
      .filter((item) => item.type === "sell")
      .slice(0, limit);
    const buyOrders = priceListData
      .filter((item) => item.type === "buy")
      .slice(0, limit);
    return [...sellOrders, ...buyOrders];
  };

  const formatPrice = (price: string, unit: string) => {
    let numericPrice = parseFloat(price.replace(/,/g, ""));
    const unitNum = parseFloat(unit);

    if (unit === "0") {
      return Math.round(numericPrice).toLocaleString("en-US", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      });
    }

    if (!isNaN(unitNum)) {
      numericPrice = Math.round(numericPrice / unitNum) * unitNum;
    }

    return numericPrice.toLocaleString("en-US", {
      minimumFractionDigits: unit.split(".")[1]?.length || 0,
      maximumFractionDigits: unit.split(".")[1]?.length || 0,
    });
  };

  const orderBookData = [
    {
      label: "5",
      items: [
        { label: "5", value: "5" },
        { label: "10", value: "10" },
        { label: "15", value: "15" },
      ],
    },
  ];

  const unitData = [
    {
      label: "0.1",
      items: [
        { label: "0", value: "0" },
        { label: "0.1", value: "0.1" },
        { label: "0.01", value: "0.01" },
        { label: "0.001", value: "0.001" },
      ],
    },
  ];

  const dpData3 = [
    {
      label: "Limit",
      items: [
        { label: "10", value: "1" },
        { label: "11", value: "2" },
        { label: "12", value: "3" },
        { label: "13", value: "4" },
        { label: "14", value: "5" },
        { label: "15", value: "6" },
        { label: "16", value: "7" },
        { label: "17", value: "8" },
      ],
    },
  ];

  const priceListData = [
    { price: "30,113.80", amount: "0.1234", type: "sell" },
    { price: "30,113.75", amount: "0.2345", type: "sell" },
    { price: "30,113.70", amount: "0.3456", type: "sell" },
    { price: "30,113.65", amount: "0.4567", type: "sell" },
    { price: "30,113.60", amount: "0.5678", type: "sell" },
    { price: "30,113.55", amount: "0.6789", type: "sell" },
    { price: "30,113.50", amount: "0.7890", type: "sell" },
    { price: "30,113.45", amount: "0.8901", type: "sell" },
    { price: "30,113.40", amount: "0.9012", type: "sell" },
    { price: "30,113.35", amount: "1.0123", type: "sell" },
    { price: "30,113.30", amount: "1.1234", type: "sell" },
    { price: "30,113.25", amount: "1.2345", type: "sell" },
    { price: "30,113.20", amount: "1.3456", type: "sell" },
    { price: "30,113.15", amount: "1.4567", type: "sell" },
    { price: "30,113.10", amount: "1.5678", type: "sell" },
    { price: "30,113.05", amount: "1.6789", type: "sell" },
    { price: "30,113.00", amount: "1.7890", type: "sell" },
    { price: "30,112.95", amount: "1.8901", type: "sell" },
    { price: "30,112.90", amount: "1.9012", type: "sell" },
    { price: "30,112.85", amount: "2.0123", type: "sell" },
    { price: "30,112.80", amount: "2.1234", type: "sell" },
    { price: "30,112.75", amount: "2.2345", type: "sell" },
    { price: "30,112.70", amount: "2.3456", type: "sell" },
    { price: "30,112.65", amount: "2.4567", type: "sell" },
    { price: "30,112.60", amount: "2.5678", type: "sell" },

    { price: "30,113.30", amount: "1.1234", type: "buy" },
    { price: "30,113.25", amount: "1.2345", type: "buy" },
    { price: "30,113.20", amount: "1.3456", type: "buy" },
    { price: "30,113.15", amount: "1.4567", type: "buy" },
    { price: "30,113.10", amount: "1.5678", type: "buy" },
    { price: "30,113.05", amount: "1.6789", type: "buy" },
    { price: "30,113.00", amount: "1.7890", type: "buy" },
    { price: "30,112.95", amount: "1.8901", type: "buy" },
    { price: "30,112.90", amount: "1.9012", type: "buy" },
    { price: "30,112.85", amount: "2.0123", type: "buy" },
    { price: "30,112.80", amount: "2.1234", type: "buy" },
    { price: "30,112.75", amount: "2.2345", type: "buy" },
    { price: "30,112.70", amount: "2.3456", type: "buy" },
    { price: "30,112.65", amount: "2.4567", type: "buy" },
    { price: "30,112.60", amount: "2.5678", type: "buy" },
    { price: "30,112.55", amount: "2.6789", type: "buy" },
    { price: "30,112.50", amount: "2.7890", type: "buy" },
    { price: "30,112.45", amount: "2.8901", type: "buy" },
    { price: "30,112.40", amount: "2.9012", type: "buy" },
    { price: "30,112.35", amount: "3.0123", type: "buy" },
    { price: "30,112.30", amount: "3.1234", type: "buy" },
    { price: "30,112.25", amount: "3.2345", type: "buy" },
    { price: "30,112.20", amount: "3.3456", type: "buy" },
    { price: "30,112.15", amount: "3.4567", type: "buy" },
    { price: "30,112.10", amount: "3.5678", type: "buy" },
  ];

  return (
    <ScrollView style={style.container}>
      <Header
        title="Trade"
        onOrderPress={handleOrderPress}
        showBackButton={true}
        showOrderButton={true}
      />

      <View style={style.content}>
        <View style={styles.positionRelative}>
          <View>
            <Text style={styles.mainTitle}>
              BTC/USDT{" "}
              <MaterialIcons name="arrow-drop-down" size={18} color="black" />
            </Text>
          </View>
          <View style={[styles.flexRow, styles.gap5, styles.alignCenter]}>
            <Text style={[styles.textGreen, styles.fs3, styles.b]}>
              30,113.80
            </Text>
            <Text style={[styles.textGray, styles.b]}>≈$30,113.80</Text>
            <Text style={[styles.textGreen, styles.b]}>+2.76%</Text>
          </View>
          <TouchableOpacity style={style.graphIcon} onPress={handleGraphPress}>
            <Image
              source={require("../../assets/images/icons/graph-icon.png")}
              style={{ width: 22, height: 22 }}
            />
          </TouchableOpacity>
        </View>

        <View style={[styles.flexRow, styles.justifyBetween, styles.mt20]}>
          <View style={style.leftSide}>
            <View style={[styles.flexRow, styles.justifyBetween]}>
              <Text style={styles.textGray}>Order bk No.</Text>
              <Text style={styles.textGray}>Unit</Text>
            </View>
            <View
              style={[
                styles.flexRow,
                styles.justifyBetween,
                styles.gap5,
                styles.mt5,
              ]}
            >
              <DropdownComponent
                data={orderBookData[0]}
                onChange={handleOrderBookChange}
              />
              <DropdownComponent
                data={unitData[0]}
                onChange={handleUnitChange}
              />
            </View>

            <View style={[styles.flexRow, styles.justifyBetween, styles.mt10]}>
              <Text style={styles.textGray}>Price</Text>
              <Text style={styles.textGray}>Amount</Text>
            </View>

            <View>
              {getFilteredPriceListData().map((item, index) => (
                <TradePriceListItem
                  key={index}
                  price={formatPrice(item.price, selectedUnit)}
                  amount={item.amount}
                  type={item.type}
                />
              ))}
            </View>
          </View>
          <View style={style.rightSide}>
            <View style={[styles.flexRow, styles.justifyBetween, styles.gap5]}>
              <TabBtn
                title="Buy"
                onPress={handleBuyTabPress}
                isActive={activeTab === "buy"}
              />
              <TabBtn
                title="Sell"
                onPress={handleSellTabPress}
                isActive={activeTab === "sell"}
              />
            </View>

            <View style={[styles.mt30]}>
              <DropdownComponent data={dpData3[0]} />
              <View style={[styles.mt10]}>
                <Text style={styles.textGray}>Available:</Text>
                <Text style={styles.b}>1000 USDT</Text>
              </View>
            </View>

            <View style={[styles.mt20]}>
              <PriceAmount
                placeholder="Price"
                rightLabel="USDT"
                value={price}
                onChangeText={handlePriceChange}
              />

              <View style={styles.mt10}></View>

              <PriceAmount
                placeholder="Amount"
                rightLabel="BTC"
                value={amount}
                onChangeText={handleAmountChange}
              />

              <PercentageSlider
                value={percentage}
                onValueChange={handlePercentageChange}
                
              />

              <OutputInput placeholder={getOutputValue()} rightLabel="USDT" />
              <View style={styles.mt15}></View>
              <Btn
                title={`${activeTab === "buy" ? "Buy" : "Sell"} BTC`}
                onPress={handleBuyPress}
              />
            </View>
          </View>
        </View>

        <View style={[styles.mt20, styles.flexRow, styles.justifyBetween]}>
          <Text style={[styles.b2, styles.fs3]}>Open Orders</Text>
          <TouchableOpacity>
            <Text style={[styles.textBlue, styles.b2, styles.fs3]}>More</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "rgba(248, 249, 252, 1)",
  },
  content: {
    flex: 1,
    padding: 20,
  },
  graphIcon: {
    position: "absolute",
    right: 0,
    top: 0,
  },
  leftSide: {
    width: "43%",
  },
  rightSide: {
    width: "53%",
  },
});
