import React, { useState, useCallback } from "react";
import { View, TouchableOpacity, Text, UIManager } from "react-native";
import DraggableFlatList from "react-native-draggable-flatlist";
import RouteDraggableListItem from "_atoms/route-draggable-list-item/index";



const createEmptyElementsArray = (size, isLast) => {
  let toPush = [];

  for(let i = 0; i < size; i++) {
    toPush.push({ isLast});
  }

  return toPush;
};




const Example = (props) => {
  const items = [...createEmptyElementsArray(1), ...props.items, ...createEmptyElementsArray(1, true)];

  const onPress = (item) => props.onPress(item, items.length - 2);
  const onView = (item) => props.onView(item);

  const renderItem = useCallback(
    ({ item, index, drag, isActive }) => <RouteDraggableListItem 
                                            onPress={onPress}
                                            onView={onView}
                                            item={item}
                                            index={index}
                                            drag={drag}
                                            isActive={isActive}
                                        />,
    []
  );

  return (
    <View style={{ width: '100%', height: '100%',  }}>
      <DraggableFlatList
        activationDistance={20}
        style={{
          width: '100%',
          height: '100%'
        }}
        data={items}
        renderItem={renderItem}
        keyExtractor={(item, index) => item ? (item.id ? item.id.toString() : `empty-${index}`) : `empty-${index}`}
        onDragEnd={({ data, from, to }) => {
          let filterTo = to <= 0 ? 1 : to >= items.length - 2 ? items.length - 2 : to;
          
           props.onChangePosition(data[to], filterTo);
        }}
        removeClippedSubviews={false}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

export default Example;