import React from 'react';
import Text from '_atoms/text/index';
import styled from './style';

const fontFamilyVariant = (variants) => {
  if(variants.black) {
    return 'black';
  } else if(variants.bold) {
    return 'bold';
  } else if(variants.medium) {
    return 'medium';
  } else if(variants.regular) {
    return 'regular';
  } else {
    return 'regular';
  }
}

const textAlign = (variants) => {
  if(variants.left) {
    return 'left';
  } else if(variants.center) {
    return 'center';
  } else if(variants.right) {
    return 'right';
  } else {
    return 'left';
  }
}

const Component = (props) => {  

    return (
        <Text
          style={props.style}
          tagSize={props.size}
          sizeType="small"
          color={props.color}
          onPress={props.onPress}
          type={fontFamilyVariant(props)}
          align={textAlign(props)}
        >
          { props.children }
        </Text>
    );
};

export default styled(Component);