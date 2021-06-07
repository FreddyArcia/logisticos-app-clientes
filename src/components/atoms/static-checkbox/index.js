import React from 'react';
import { View } from 'react-native';
import styled from './style';
import InactiveIcon from  "_assets/iconCheck.svg" ;
import ActiveIcon from  "_assets/iconCheckActive.svg" ;

const Component = (props) => {  

    return (
        <View
          style={props.style}
        >
          {
            props.isActive && (
              <ActiveIcon 
                  width={45}
                  height={45}
              />
            )
          }
          {
            !props.isActive && (
              <InactiveIcon 
                  width={45}
                  height={45}
              />
            )
          }
        </View>
    );
};

export default styled(Component);