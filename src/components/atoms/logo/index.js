import React from 'react';
import { View, Image } from 'react-native';
import styled from './style';

const Component = React.forwardRef((props, ref) => {  

    return (
        <Image
          ref={ref}
          style={props.style}
          source={require('_assets/logoPrueba.png')}
        />
    );
});

export default styled(Component);