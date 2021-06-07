import React from 'react';
import { View } from 'react-native';
import styled from './style';
import ArrowIcon from  "_assets/iconArrow.svg" ;
import PlusIcon from  "_assets/iconPlus.svg" ;
import CloseIcon from  "_assets/iconClose.svg" ;

import SendIcon from  "_assets/iconSend.svg" ;

const Component = (props) => {  

    return (
        <View
          style={props.style}
        >
          {
            props.icon == "plus" && (
              <PlusIcon 
                height={props.size || 50}
                width={props.size || 50}
              />
            )
          }
          {
            props.icon == "close" && (
              <CloseIcon 
                height={props.size || 50}
                width={props.size || 50}
              />
            )
          }
          {
            props.icon == "send" && (
              <SendIcon 
                height={props.size || 50}
                width={props.size || 50}
              />
            )
          }
          {
            (props.icon == "up" || props.icon == "left" || props.icon == "right") && (
              <ArrowIcon 
                height={props.size || 50}
                width={props.size || 50}
              />
            )
          }
        </View>
    );
};

export default styled(Component);