import React from 'react';
import { TouchableOpacity } from 'react-native';
import styled from './style';
import CircleIcon from '_atoms/circle-icon/index';

const Component = (props) => {  

    return (
        <TouchableOpacity
          style={props.style}
          onPress={props.onPress}
        >
            <CircleIcon 
              icon={props.icon}
              size={props.size}
            />
        </TouchableOpacity>
    );
};

export default styled(Component);