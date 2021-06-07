import React, { useRef, useEffect } from 'react';
import { View, Dimensions, Image, Animated } from 'react-native';
import styledContainer from './container.style';
import styledDiagonal from './diagonal.style';
import { StatusBar, Platform } from 'react-native';

// 259 height total of diagonal shadow
// 223 last white pixel in the y axis
// 50 padding from last white pixel
// 223 - 50 = 173
// 173 is the measure to put action icon
// 30 is paddingBottom of linearGradient

const useAnimated = (value) => {

    const sizeAnimation = useRef(new Animated.Value(value)).current;
    // const topAnimation = useRef(new Animated.Value(0)).current;
    // const fadeAnimation = useRef(new Animated.Value(0)).current;

    const expand = (size) => {
        Animated.parallel([
          // Animated.timing(topAnimation, {
          //   toValue: topValue,
          //   duration: 500,
          //   useNativeDriver: false
          // }),
          Animated.timing(sizeAnimation, {
            toValue: size,
            duration: 500,
            useNativeDriver: false,
          })
        ]).start();

    };

    const collapse = (size) => {
      Animated.parallel([
        // Animated.timing(topAnimation, {
        //   toValue: topValue,
        //   duration: 500,
        //   useNativeDriver: false
        // }),
        Animated.timing(sizeAnimation, {
          toValue: size,
          duration: 500,
          useNativeDriver: false,
        })
      ]).start();
    }

    return [expand, collapse, sizeAnimation];
}

const StyledDiagonalView = styledDiagonal(props => {
  const window = Dimensions.get('window');
  const height = window.height;
  const width = window.width; 
  const [expand, collapse, sizeAnimation] = useAnimated(120);

  useEffect(() => {

    let size = 0;
    let statusBarHeight = ((Platform.OS === 'ios') ? 0 : StatusBar.currentHeight);
    const paddingBottom = statusBarHeight == 0 ? 0 : 30;

    switch(props.expandedType) {
        case 'full':
          size = ((height - ((259 * width) / 1016)) - paddingBottom) + statusBarHeight ;  
          break;
        case 'middle':
          size = ((height - ((259 * width) / 1016)) / 2) - paddingBottom + statusBarHeight;
          break;
        case 'collapsed':
        default:
          const shortSize = statusBarHeight == 0 ? 60 : 50 + statusBarHeight;
          size = props.normalHeader ? shortSize : 120;    
          break;
    }

    if(props.expandedType == 'collapsed') {
      collapse(size);
    } else {
      expand(size);
    }

  }, [props.expandedType, props.normalHeader]);
  
  
  return (
      <>
      <Animated.View
        style={[props.style, { height: sizeAnimation }]}
      >
        {props.children}
      </Animated.View>
      {
        !props.normalHeader && (
          <>
            <View
              style={{
                flexDirection: 'row',
                position: 'relative',
                zIndex: 10,
              }}
            >
              <Image 
                  source={require('_assets/coverTopShadow.png')}
                  style={{
                    width: '100%',
                    aspectRatio: 1016/259,
                  }}
              />
             <Animated.View
                style={{
                  paddingLeft: 10,
                  position: 'absolute',
                  top: ((173 * width) / 1016) / 2
                }}
              >
                { props.actionButton }
              </Animated.View>
            </View>

          </>
        )
      }

      </>
    );
});


const Component = (props) => {  

    return (
        <View
          style={props.style}
        >
          <StyledDiagonalView
            transparentHeader={props.transparentHeader}
            expandedType={props.expandedType}
            actionButton={props.actionButton}
            normalHeader={props.normalHeader}
          >
            { props.children }
          </StyledDiagonalView>
        </View>
    );
};

export default styledContainer(Component);