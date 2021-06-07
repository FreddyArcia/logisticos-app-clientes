import React from 'react';
import { View, Text } from 'react-native';
import styledContainer from './container.style';
import styledText from './text.style';

const StyledText = styledText(props => <Text style={props.style} >{props.children}</Text>);

const Component = (props) => {  

    return (
        <View
          style={props.style}
        >
            <StyledText>{props.number}</StyledText>
        </View>
    );
};

export default styledContainer(Component);