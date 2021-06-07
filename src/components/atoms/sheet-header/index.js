import React from 'react';
import { View } from 'react-native';
import styled from './style';
import Small from '_atoms/small/index';


const SheetHeaderCell = (props) => {
  let style = {    
    backgroundColor: '#0f1e15',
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

  return (
    <View
      style={style}
    >
      <Small size={1} bold left color={'#f0f1f2'}>{props.display}</Small>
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
            props.columns?.map((column, index) => (
              <SheetHeaderCell 
                key={index.toString()}
                index={index}
                display={column.display}
              />
            ))
          }
        </View>
    );
};

export default styled(Component);