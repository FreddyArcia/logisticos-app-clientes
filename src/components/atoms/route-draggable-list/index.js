import React, { useState, useCallback } from "react";
import { View, TouchableOpacity, Text, UIManager } from "react-native";
import DraggableFlatList from "react-native-draggable-flatlist";
import RouteDraggableListItem from "_atoms/route-draggable-list-item/index";

const getKey = (item, index) => item ? (item.id ? item.id.toString() : `empty-${index}`) : `empty-${index}`;

const createEmptyElementsArray = (size, isLast) => {
  let toPush = [];

  for(let i = 0; i < size; i++) {
    toPush.push({ isLast});
  }

  return toPush;
};




const Example = (props) => {
  // console.log(props.items.map(i => ({ id: i.id, uiOrder: i.uiOrder})));
  const items = [...createEmptyElementsArray(1), ...props.items, ...createEmptyElementsArray(1, true)];

  const onPress = (item) => props.onPress(item);
  const onView = (item, index) => props.onView(item, index);

  const renderItem = useCallback(
    ({ item, getIndex, drag, isActive }) => <RouteDraggableListItem
                                            onPress={onPress}
                                            onView={onView}
                                            item={item}
                                            index={getIndex()}
                                            drag={drag}
                                            isActive={isActive}
                                        />,
    []
  );

  return (
    <View style={{ width: '100%', height: '100%',  }}>
      {
        items.length > 0 && (
          <DraggableFlatList
            activationDistance={20}
            style={{
              width: '100%',
              height: '100%'
            }}
            windowSize={2}
            initialNumToRender={6}
            maxToRenderPerBatch={6}
            data={items}
            renderItem={renderItem}
            keyExtractor={getKey}
            onDragEnd={({ data, from, to }) => {
              // let filterTo = to <= 0 ? 1 
              //  : (to >= items.length - 2 ? items.length - 2 : to);
    
              let downSteps = 1;
    
              let minPosition = to <= 1 ? 1 : null;
              let maxPosition = (to >= items.length - 2) ? data[(items.length - 2) - downSteps].order : null;
    
              let newPosition =  minPosition || maxPosition || items[to].order;
    
              let dataTo = data[to]; 
    
              props.onChangePosition(dataTo, newPosition );
    
            }}
            removeClippedSubviews={true}
            showsVerticalScrollIndicator={false}
          />
        )
      }

    </View>
  );
}

export default Example;