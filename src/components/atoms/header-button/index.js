import React from 'react';
import styledLabel from './label.style';
import styledText from './text.style';
import styledContainer from './container.style';
import { TouchableOpacity, Text, View } from 'react-native';
import CircleIcon from '_atoms/circle-icon/index';
import { LinearGradient } from 'expo-linear-gradient';

const StyledText = styledText(props => <Text style={props.style} >{props.children}</Text>);
const StyledLabel = styledLabel(props => {
  return (
    <LinearGradient
      // Background Linear Gradient
      // 30 degrees from right to left
      start={{ x: 0, y: 1 }}
      end={{x: 1, y: 0.33 }}

      colors={props.gradient}
      locations={[0.2, 0.8]}
      style={props.style}
    >
      {props.children}
  </LinearGradient>
  )
});

const Component = (props) => {  
    let gradient = null;
    let fontColor = null;

    switch(props.type) {
      case 'add':
        gradient = ['#12d164', '#73cd28'];
        fontColor = '#0f1e15';
        break;
      case 'close':
        gradient = ['#ff5627', '#ffa600'];
        fontColor = '#f0f1f2';
        break;
      default:
        gradient = ['#ffffff', '#f1f1f1'];
        fontColor = '#0f1e15';
        break;
    }

    return (
        <TouchableOpacity
          onPress={props.onPress}
          style={props.style}
          activeOpacity={0.7}
        >
          {
            props.type == "add" && (
              <CircleIcon 
                  size={40}
                  zIndex={1}
                  absolute
                  icon="plus"              
              />
            )
          }
          {
            props.type == "close" && (
              <CircleIcon
                  size={40}
                  zIndex={1}
                  absolute 
                  icon="close"              
              />
            )
          }
          <StyledLabel
            gradient={gradient}
          >
            <StyledText color={fontColor} >{props.text}</StyledText>
          </StyledLabel>
        </TouchableOpacity>
    );
};

export default styledContainer(Component);