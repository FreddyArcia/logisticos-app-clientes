import React from 'react';
import { View, FlatList } from 'react-native';
import styled from './style';
import SheetHeader from '_atoms/sheet-header/index';
import SheetItem from '_atoms/sheet-item/index';

const createEmptyElementsArray = (size) => {
  let toPush = [];

  for(let i = 0; i < size; i++) {
    toPush.push(null);
  }

  return toPush;
};

const Component = (props) => {  

  let items = null;
  let keys = props.columns.map((column) => column.key);

  if(props.items.length <= 7) {
    const diff = 7 - props.items.length; 
    items = [...props.items, ...createEmptyElementsArray(diff)];
  } else {
    items = [...props.items];
  }

  return (
      <View
        style={props.style}
      >
        <SheetHeader
            columns={props.columns}        
        />
        <FlatList 
            showsVerticalScrollIndicator={false}
            initialNumToRender={7}
            data={items}
            renderItem={({item}) => <SheetItem {...{item, keys}} />}
            keyExtractor={(item, index) => item ? item.id.toString() : `empty-${index}`}
            
        />
      </View>
  );
};

export default styled(Component);