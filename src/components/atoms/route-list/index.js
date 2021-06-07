/*
import React, { useState, useCallback } from "react";
import { View, TouchableOpacity, Text } from "react-native";


const NUM_ITEMS = 10;

function getColor(i) {
  const multiplier = 255 / (NUM_ITEMS - 1);
  const colorVal = i * multiplier;
  return `rgb(${colorVal}, ${Math.abs(128 - colorVal)}, ${255 - colorVal})`;
}

const exampleData = [...Array(20)].map((d, index) => {
  const backgroundColor = getColor(index);
  return {
    key: `item-${backgroundColor}`,
    label: String(index),
    backgroundColor
  };
});

function Example() {
  const [data, setData] = useState(exampleData);

  const renderItem = useCallback(
    ({ item, index, drag, isActive }) => {
      return (
        <TouchableOpacity
          style={{
            height: 100,
            backgroundColor: isActive ? "red" : item.backgroundColor,
            alignItems: "center",
            justifyContent: "center",
          }}
          onLongPress={drag}
        >
          <Text
            style={{
              fontWeight: "bold",
              color: "white",
              fontSize: 32,
            }}
          >
            {item.label}
          </Text>
        </TouchableOpacity>
      );
    },
    []
  );

  return (
    <View style={{ flex: 1, height: 1000 }}>
      <DraggableFlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item, index) => `draggable-item-${item.key}`}
        onDragEnd={({ data }) => setData(data)}
      />
    </View>
  );
}

export default Example;
*/


import React from 'react';
import styled from './style';
import RouteListItem from '_atoms/route-list-item/index';
import SwipeList  from '../../../external-components/react-native-smooth-swipe-list/index';

const createEmptyElementsArray = (size, isLast) => {
  let toPush = [];

  for(let i = 0; i < size; i++) {
    toPush.push({ isLast});
  }

  return toPush;
};


const SwippeableComponent = (props) => {
  const items = [...createEmptyElementsArray(1), ...props.items, ...createEmptyElementsArray(1, true)];

  const onPress = (item) => props.onPress(item, items.length - 2);
  const onView = (item) => props.onView(item);

  return (
    <SwipeList
    showsVerticalScrollIndicator={false}
          rowData={items.map((item, index) => RouteListItem(item, index, onPress, onView))} 
          isDraggable  
          onDragEnd={(data) => { console.log(data)}}   
      />
  );
}

export default styled(SwippeableComponent);
