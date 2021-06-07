import React from 'react';
import { View } from 'react-native';
import styled from './style';
import Small from '_atoms/small/index';


const SheetItemCell = (props) => {
  let style = {    
    backgroundColor: '#ffffff',
    flex: 1,
    paddingHorizontal: 15,
    paddingVertical: 2
  };

  if(props.index <= 0) {
    style = {
      ...style,
      borderRightWidth: 1,
      borderRightColor: '#f0f1f2',
      borderStyle: 'solid',
    }
  }

  console.log(props.display);
  return (
    <View
      style={style}
    >
      <Small size={1} medium left customStyle={` text-transform: capitalize; `} >{props.display}</Small>
    </View> 
  )
}

const Component = (props) => {  
    return (
        <View
          style={props.style}
        >
          { /* TODO: make sheet-header-cell component*/}
          {
            props.keys?.map((key, index) => {
              return (
                <SheetItemCell 
                  key={index.toString()}
                  index={index}
                  display={props.item ? props.item[key] : ''}
                />
              );
            })
          }
        </View>
    );
};

export default styled(Component);