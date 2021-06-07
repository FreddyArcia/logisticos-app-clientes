import React from 'react';
import { View } from 'react-native';
import styled from './style';

const Component = (props) => {  

    return (
        <View
          style={props.style}
        >
        </View>
    );
};

export default styled(Component);