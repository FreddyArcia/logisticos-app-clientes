import React, { useEffect, useState, useRef, useCallback } from 'react';
import { View, Text, Pressable, UIManager, TouchableOpacity, Easing, Animated } from 'react-native';
import styled from './style';
import Small from '_atoms/small/index';
import CircleNumber from '_atoms/circle-number/index';
import Icon from '_atoms/icon/index';
import { LinearGradient } from 'expo-linear-gradient';
import rgba from '_utils/rgba/index';
import orderStatus from '_utils/order-status/index';
import isValueEmpty from '_utils/is-value-empty/index';
import SwipeableItem from '../../../external-components/react-native-swipeable-item';

import ReAnimated from 'react-native-reanimated';

const formatNumber = (number, template = "000") => {
  const stringNumber = number.toString();
  return template.substr(0, template.length - stringNumber.length) + stringNumber;
}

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
  // console.log('Left component is rendering: ', props.id);

  return (
    <ReAnimated.View
      style={[{
        backgroundColor: '#0f1e15',
        width: 40,
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '100%'
      },{ opacity: props.percentOpen }]}
    >
      {
        props.chatroomId && (
          <Pressable
            onPress={props.onPress}
            style={{ 
                  height: '50%', 
                  width: '100%', 
                  flexDirection: 'row', 
                  alignItems: 'center',
                  justifyContent: 'center'
            }}
          
          >
            <Icon
                icon="chat-white"
                height={20}
                width={20}
            />
          </Pressable>
        )
      }

      <Pressable
        onPress={props.onView}
        style={{ 
                  height: props.chatroomId ? '50%' : '100%', 
                  width: '100%', 
                  flexDirection: 'row', 
                  alignItems: 'center',
                  justifyContent: 'center'
        }}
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
  //  console.log('is re render overlay component: ', props.id);

    return (
        <View
          style={props.style}
        >
          {
              props.id && (
                <>
                {
                  props.status == orderStatus.DELIVERED ? (
                      <View
                      
                        style={[{position: 'absolute', height: '100%', width: '100%', left: 0}]}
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
                      </View>
                  ) : (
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
                  )
                }

                <View
                   style={{
                     height: '100%', 
                     width: 3,                      
                     backgroundColor: props.status == orderStatus.DELIVERED ?  
                                                                    '#61d9ad' : isValueEmpty(props.incidences) ? 
                                                                    "#f6c23e" : "#ef2c58" }}
                >

                </View>
                <View style={{ flexDirection: 'row', paddingVertical: 10, paddingHorizontal: 10, justifyContent: 'space-between', width: '100%'}}>
                  <View style={{ flexDirection: 'row', width: '80%'}}>
                    <View style={{ flexDirection: 'column', alignSelf: 'center', marginRight: 10, height: '100%' }}>

                      <CircleNumber
                        size={25} 
                        number={formatNumber(props.displayOrder || 0)}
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
                        <Small size={1} left black >Código:</Small> {props.userCode || 'N/A'} - { props.id }
                      </Small>
                      <Small
                        customStyle={`
                          opacity: 0.7;
                        `}
                        size={2}
                        regular
                        left
                      >
                        <Small size={2} left bold>Establecimiento:</Small> {props.companyName || 'N/A'}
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
                        numberOfLines={1}
                      >
                        <Small size={2} left bold >Riesgo:</Small>  {props.risk || 'N/A'}
                      </Small>
                    </View>
                  
                  </View>
                  
                  <Small
                    customStyle={`
                      align-self: flex-end;
                      margin-bottom: -5px;
                      margin-right: 10px;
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

const MemoizedComponent = React.memo(StyledComponent, (prev, next) => {
  if(prev.displayOrder == next.displayOrder) {
      // Not re render
      return true;
  } 

  // Re render
  return false;
})

const UltimateComponent = ({ item, index, drag, isActive, onView, onPress }) => {

  console.log('is re render order-draggable-item: ', item.id);

  // return (
  //   <StyledComponent 
  //     {...item} 
  //     displayOrder={index}
  //     // open={!!openDirection} 
  //     // percentOpen={percentOpen}
  //   /> 
  // )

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
            // onLongPress={item.id ? drag : null}
            onPress={() => {  console.log('inner press view'); onView(item, index);}}
          >
            <StyledComponent 
              {...item} 
              displayOrder={index}
              open={!!openDirection} 
              percentOpen={percentOpen}
            />
          </TouchableOpacity>
        )
      }}
      overSwipe={20}
      renderUnderlayRight={({ percentOpen }) => {
        return (
          <LeftComponent 
            onPress={() => onPress(item)} 
            onView={() => onView(item, index)} 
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