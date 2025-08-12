import { Tabs } from "expo-router";
import React from "react";
import { Image, Platform } from "react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: 'rgba(47, 102, 246, 1)',
        tabBarInactiveTintColor: 'rgba(105, 111, 140, 1)',
        headerShown: false,
        tabBarStyle: Platform.select({
          ios: {
            position: "absolute",
          },
          default: {},
        }),
        tabBarIconStyle: {
          marginBottom: 3,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <Image
              source={require('../../assets/images/icons/home-icon.png')}
              style={{ width: 24, height: 24, tintColor: color }}
          />
          ),
        }}
      />
      <Tabs.Screen
        name="trade"
        options={{
          title: "Trade",
          tabBarIcon: ({ color }) => (
            <Image
            source={require('../../assets/images/icons/trade-icon.png')}
            style={{ width: 24, height: 24, tintColor: color }}
        />
          ),
        }}
      />

      <Tabs.Screen
        name="market"
        options={{
          title: "Market",
          tabBarIcon: ({ color }) => (
            <Image
              source={require('../../assets/images/icons/market-icon.png')}
              style={{ width: 24, height: 24, tintColor: color }}
          />
          ),
        }}
      />

      <Tabs.Screen
        name="favorites"
        options={{
          title: "Favorites",
          tabBarIcon: ({ color }) => (
            <Image
              source={require('../../assets/images/icons/fav-icon.png')}
              style={{ width: 24, height: 24, tintColor: color }}
          />
          ),
        }}
      />

      <Tabs.Screen
        name="wallet"
        options={{
          title: "Wallet",
          tabBarIcon: ({ color }) => (
            <Image
              source={require('../../assets/images/icons/wallet-icon.png')}
              style={{ width: 24, height: 24, tintColor: color }}
          />
          ),
        }}
      />
    </Tabs>
  );
}