import React from 'react';
import { Text } from 'react-native';
import styled from './style';

const Component = (props) => {  

    return (
        <Text
          style={props.style}
          onPress={props.onPress}
        >
          { props.children }
        </Text>
    );
};

export default styled(Component);