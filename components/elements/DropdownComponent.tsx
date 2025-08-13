import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Dropdown } from "react-native-element-dropdown";

interface DropdownProps {
  data: {
    label: string;
    items: { label: string; value: string }[];
  };
  onChange?: (value: string) => void;
}

const DropdownComponent = ({ data, onChange }: DropdownProps) => {
  const [value, setValue] = useState(null);
  const [isFocus, setIsFocus] = useState(false);

  return (
    <>
      <Dropdown
        style={[styles.dropdown]}
        selectedTextStyle={styles.selectedTextStyle}
        data={Array.isArray(data) ? data[0]?.items : data.items}
        search={false}
        maxHeight={200}
        labelField="label"
        valueField="value"
        placeholder={!isFocus ? data.label : "..."}
        value={value}
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onChange={(item) => {
          setValue(item.value);
          setIsFocus(false);
          onChange?.(item.value);
        }}
        renderItem={(item) => (
          <View
            style={{
              height: 24,
              justifyContent: "center",
              paddingHorizontal: 8,
            }}
          >
            <Text>{item.label}</Text>
          </View>
        )}
      />
    </>
  );
};

export default DropdownComponent;

const styles = StyleSheet.create({
  dropdown: {
    flex: 1,
    height: 30,
    backgroundColor: "white",
    borderRadius: 8,
    paddingHorizontal: 8,

    shadowColor: "#2f66f6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 4,
  },
  selectedTextStyle: {
    fontSize: 14,
  },
});
