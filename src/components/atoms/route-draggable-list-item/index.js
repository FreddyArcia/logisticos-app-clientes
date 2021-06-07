import React, { useEffect, useState, useRef } from 'react';
import { View, Text, Pressable, UIManager, TouchableOpacity, Easing, Animated } from 'react-native';
import styled from './style';
import Small from '_atoms/small/index';
import CircleNumber from '_atoms/circle-number/index';
import Icon from '_atoms/icon/index';
import { LinearGradient } from 'expo-linear-gradient';
import rgba from '_utils/rgba/index';
import SwipeableItem from 'react-native-swipeable-item';

import ReAnimated from 'react-native-reanimated';

if (Platform.OS === 'android') {
  UIManager.setLayoutAnimationEnabledExperimental &&
    UIManager.setLayoutAnimationEnabledExperimental(true);
}


const useOpacityAnimated = (value) => {
  // fadeAnim will be used as the value for opacity. Initial Value: 0
  const animation = useRef(new Animated.Value(value)).current;

  const disable = () => {
    // Will change fadeAnim value to 1 in 5 seconds
    Animated.timing(animation, {
      toValue: 0,
      duration: 100,
      useNativeDriver: false,
    }).start();
  };

  const enable = () => {
    // Will change fadeAnim value to 0 in 5 seconds
    Animated.timing(animation, {
      toValue: 1,
      duration: 100,
      useNativeDriver: false,
    }).start();
  };

  return [enable, disable, animation];
}



const LeftComponent = (props) => {


  return (
    <ReAnimated.View
      style={[{
        backgroundColor: '#0f1e15',
        width: 40,
        paddingTop: 15,
        paddingBottom: 15,
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '100%'
      },{ opacity: props.percentOpen }]}
    >
      <Pressable
        onPress={props.onPress}
      
      >
        <Icon
            icon="change-position"
            height={20}
            width={20}
        />
      </Pressable>
      <Pressable
        onPress={props.onView}
      >
        <Icon 
            icon="eye"
            height={20}
            width={20}
        />
      </Pressable>
    </ReAnimated.View>
  );
}

const Component = (props) => {



  // const [opacityEnable, opacityDisable, opacityAnimation] = useOpacityAnimated(props.open ? 1 : 0);
  const [isFirstRender, setIsFirstRender] = useState(true);
  const formatNumber = (number) => {
    const stringNumber = number.toString();
    return "00".substr(0, stringNumber.length) + stringNumber;
  }

  // useEffect(() => {
  //   if(!isFirstRender) {
  //     if(props.open) {
  //           opacityEnable();
  //     } else {
  //         opacityDisable();
  //     }     
  //   } else {
  //     setIsFirstRender(false);
  //   }
  // }, [props.open]);

    return (
        <View
          style={props.style}
        >
          {
              props.id && (
                <>
                <ReAnimated.View
                  
                  style={[{position: 'absolute', height: '100%', width: '100%', left: 0}, {opacity: props.percentOpen}]}
                >
                <LinearGradient 
                    // Background Linear Gradient
                    // 30 degrees from right to left
                    start={{ x: 0, y: 1 }}
                    end={{x: 1, y: 1 }}

                    colors={[rgba('#0f1e15', 0.1), rgba('#ffffff', 0.1)]}
                    locations={[0.2, 1]}
                    style={{height: '100%', width: '100%'}}
                >
                </LinearGradient>
                </ReAnimated.View>

                <View style={{ flexDirection: 'row', paddingVertical: 10, paddingHorizontal: 10, justifyContent: 'space-between', width: '100%'}}>
                <View style={{ flexDirection: 'row'}}>
                  <View style={{ flexDirection: 'column', alignSelf: 'center', marginRight: 10, height: '100%' }}>

                    <CircleNumber
                      size={25} 
                      number={formatNumber(props.order || 0)}
                    />
                  </View>
                  <View style={{ flexDirection: 'column', alignSelf: 'center' }}>
                    <Small
                      customStyle={`
                        margin-top: 5px;
                        margin-bottom: 5px;
                      `}
                      size={1}
                      regular
                      left
                    >
                      <Small size={1} left black >Código:</Small> {props.code}
                    </Small>
                    <Small
                      customStyle={`
                        opacity: 0.7;
                      `}
                      size={2}
                      regular
                      left
                    >
                      <Small size={2} left bold >Nombre:</Small> {props.name}
                    </Small>
                    <Small
                      customStyle={`
                        opacity: 0.7;
                      `}
                      size={2}
                      regular
                      left
                    >
                      <Small size={2} left bold >Dirección:</Small> {props.address}
                    </Small>
                    <Small
                      customStyle={`
                        opacity: 0.7;
                      `}
                      size={2}
                      regular
                      left
                    >
                      <Small size={2} left bold >Riesgo:</Small>  {props.risk}
                    </Small>
                  </View>
                
                </View>
                <Small
                  onPress={props.onView}
                  customStyle={`
                    align-self: flex-end;
                    margin-bottom: -5px;
                  `}
                  size={3}
                  medium
                >
                  Ver detalle
                </Small>
                
                </View>
                </>
              )
          }

        </View>
    );
};

const StyledComponent = styled(Component);

const UltimateComponent = ({ item, index, drag, isActive, onView, onPress }) => {
  return (
    <SwipeableItem
      key={item.key}
      item={item}
      renderOverlay={({ openDirection, percentOpen }) => {

        return (
          <TouchableOpacity
          style={{
            backgroundColor: isActive ? "rgba(0,0,0,0.3)" : item.backgroundColor,
            alignItems: "center",
            justifyContent: "center",
          }}
          onLongPress={item.id ? drag : null}
        >
          <StyledComponent 
            {...item} 
            open={!!openDirection} 
            percentOpen={percentOpen}
            onView={() => onView(item)}
          />
        </TouchableOpacity>
        )
      }}
      onChange={({ open }) => {
        if (open) {
        } else { 
        }
      }}
      overSwipe={20}
      renderUnderlayRight={({ percentOpen }) => {
        return (
          <LeftComponent 
            onPress={() => onPress(item)} 
            onView={() => onView(item)} 
            percentOpen={percentOpen} 
            {...item} 
          />
        )
      }}
      snapPointsRight={[40]}
    >

  </SwipeableItem>
    
  );
}


export default UltimateComponent;