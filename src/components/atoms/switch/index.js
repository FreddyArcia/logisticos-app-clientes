import React, { useState, useRef, useEffect } from 'react';
import { Pressable, View, Animated, Easing } from 'react-native';
import styledContainer from './container.style';
import styledButton from './button.style';
import { LinearGradient } from 'expo-linear-gradient';

/*
const useAnimated = (value) => {
    // fadeAnim will be used as the value for opacity. Initial Value: 0
    const animation = useRef(new Animated.Value(value)).current;

    const disable = () => {
      // Will change fadeAnim value to 1 in 5 seconds
      Animated.timing(animation, {
        toValue: 0,
        duration: 200,
        easing: Easing.elastic(1),
        useNativeDriver: false,
      }).start();
    };
  
    const enable = () => {
      // Will change fadeAnim value to 0 in 5 seconds
      Animated.timing(animation, {
        toValue: 26,
        duration: 200,
        easing: Easing.elastic(1),
        useNativeDriver: false,
      }).start();
    };

    return [enable, disable, animation];
}
*/

const useOpacityAnimated = (value) => {
    // fadeAnim will be used as the value for opacity. Initial Value: 0
    const animation = useRef(new Animated.Value(value)).current;

    const disable = () => {
      // Will change fadeAnim value to 1 in 5 seconds
      Animated.timing(animation, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
      }).start();
    };
  
    const enable = () => {
      // Will change fadeAnim value to 0 in 5 seconds
      Animated.timing(animation, {
        toValue: 1,
        duration: 300,
        useNativeDriver: false,
      }).start();
    };

    return [enable, disable, animation];
}

const useSizeAnimated = (value) => {
    // fadeAnim will be used as the value for opacity. Initial Value: 0
    const animation = useRef(new Animated.Value(value)).current;
    const sizeAnimation = useRef(new Animated.Value(26)).current;

    const disable = () => {
      Animated.sequence([
        Animated.parallel([
          Animated.timing(sizeAnimation, {
            toValue: 56,
            duration: 125,
            useNativeDriver: false,
          }),
          Animated.timing(animation, {
            toValue: 0,
            duration: 200,
            easing: Easing.elastic(1),
            useNativeDriver: false,
          }),
        ]),       
        Animated.timing(sizeAnimation, {
          toValue: 26,
          duration: 100,
          useNativeDriver: false,
        }),
      ]).start();

    };
  
    const enable = () => {
      Animated.sequence([
        Animated.timing(sizeAnimation, {
          toValue: 56,
          duration: 200,
          useNativeDriver: false,
        }),
        Animated.parallel([
          Animated.timing(sizeAnimation, {
            toValue: 26,
            duration: 50,
            useNativeDriver: false,
          }),
          Animated.timing(animation, {
            toValue: 29,
            duration: 100,
            easing: Easing.elastic(1),
            useNativeDriver: false,
          })
        ]),

      ]).start();
    };

    return [enable, disable, animation, sizeAnimation];
}

const StyledButton = styledButton(props => {
  //const [enable, disable, animation] = useAnimated(props.isEnabled ? 26 : 0);
  const [opacityEnable, opacityDisable, opacityAnimation] = useOpacityAnimated(props.isEnabled ? 1 : 0);
  const [sizeEnable, sizeDisable, animation, sizeAnimation] = useSizeAnimated(props.isEnabled ? 29 : 0);
  const [isFirstRender, setIsFirstRender] = useState(true);

  useEffect(() => {
    if(!isFirstRender) {
      if(props.isEnabled) {
            //  enable();
            opacityEnable();
            sizeEnable();
      } else {
          //  disable();
          opacityDisable();
          sizeDisable();
      }     
    } else {
      setIsFirstRender(false);
    }
  }, [props.isEnabled]);

  return (
    <Animated.View 
      style={[props.style, { left: animation }, { width: sizeAnimation }]}
    >
        <Animated.View 
          style={[props.style, { opacity: opacityAnimation}  ]}
        >
                  <LinearGradient
                  // Background Linear Gradient
                  // 30 degrees from right to left
                  start={{ x: 0, y: 0.33 }}
                  end={{x: 1, y: 1 }}
                  colors={[ '#73cd28', '#12d164']}
                  style={{ width: '100%', height: '100%'}}
                  locations={[0.2, 0.8]}
                />
        </Animated.View>  
    </Animated.View>
  );
})

const Component = (props) => {  

    return (
        <Pressable 
          style={props.style}
          onPress={props.onPress}
        >
          <StyledButton 
            isEnabled={props.isActive}
          />
        </Pressable>
    );
};

export default styledContainer(Component);