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

    if(props.primary) {
      gradient = ['#12d164', '#73cd28'];
      fontColor = props.fontColor || '#0f1e15';
    } else if(props.secondary) {
      gradient = ['#ff5627', '#ffa600'];
      fontColor = props.fontColor || '#f0f1f2';
    } else {
      fontColor = props.fontColor || '#0f1e15';
      gradient = ['#ffffff', '#f1f1f1'];
    }

    if(props.disabled) {
      gradient = ['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 0)'];
    }

    return (
        <TouchableOpacity
          onLongPress={(props.disabled || props.isTag) ? null : props.onLongPress}
          onPress={(props.disabled || props.isTag)  ? null : props.onPress}
          style={props.style}
          activeOpacity={(props.disabled || props.isTag)  ? 1 : 0.7}
        >
          <StyledLabel
            disabled={props.disabled}
            gradient={gradient}
          >
            {
              props.loading != null ? (
                  <>
                  { props.loading }
                  </>
              ) : (
                <StyledText color={fontColor} fontSize={props.fontSize} bold={props.bold}>{props.text}</StyledText>
              )
            }
          </StyledLabel>
        </TouchableOpacity>
    );
};

export default styledContainer(Component);