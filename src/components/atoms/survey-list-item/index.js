import React, { useState } from 'react';
import { View } from 'react-native';
import styled from './style';
import Small from '_atoms/small/index';
import Switch from '_atoms/switch/index';
import Input from '_atoms/input/index';


const toUpperCaseFirstLetter = (sentence) => {

  let fragments = sentence.split(" ");
  let firstFragment = fragments[0];
  let firstMatch = /[a-z]/gmi.exec(firstFragment)[0]
  const letter = firstMatch?.[0]?.toUpperCase();
  
  firstFragment = firstFragment.replace(/[a-z]{1}/i, letter);
  fragments[0] = firstFragment;
  
  return fragments.join(" ");
  
};

const Component = (props) => {
    console.log('Re render feature list item');
    return (
        <View
          style={props.style}
        >
          {
              props.id && (
                <>
                  <View style={{ 
                      flexDirection: 'column', 
                      alignSelf: props.fieldType == 3 ? 'center' : 'flex-start', 
                      marginBottom: props.fieldType == 3 ? 0 : 10,
                      width: '70%' 
                    }}>
                    <Small
                      size={1}
                      black
                      left
                      color={props.isNeeded ? 'red' : null}
                    >
                       {props.title ? toUpperCaseFirstLetter(props.title) : ''}
                    </Small>
                    <Small
                      size={3}
                      regular
                      left
                    >
                      {props.description}
                    </Small>
                  </View>
                  {/* {
                    props.fieldType == 1 && (
                      <Input  
                        textarea 
                        value={props.value}
                        onChangeText={(text) => {
                          props.onChange({
                            id: props.id,
                            value: text
                          });
                        }}
                        height={120}
                        customStyle={`
                          align-self: center;
                          margin-left: auto;
                        `}
                      />
                    )
                  }
                  {
                    props.fieldType == 2 && (
                      <Input   
                        type="datepicker"
                        date={props.value}
                        onChangeDate={(date) => {
                          props.onChange({
                            id: props.id,
                            value: new Date(date)
                          });
                        }}
                        height={40}
                        customStyle={`
                          align-self: center;
                          margin-left: auto;
                        `}
                      />
                    )
                  } */}
                  {/* {
                    props.fieldType == 3 && (
                      <Switch 
                        customStyle={`
                          align-self: center;
                          margin-left: auto;
                        `}
                        onPress={() => {
                          props.onChange({
                            id: props.id,
                            value: !props.value
                          })
                        }}
                        isActive={props.value}
                      />
                    )
                  } */}
                      <Switch 
                        customStyle={`
                          align-self: center;
                          margin-left: auto;
                        `}
                        onPress={() => {
                          props.onChange({
                            id: props.id,
                            value: !props.value
                          })
                        }}
                        isActive={props.value}
                      />
                </>
              )
          }

        </View>
    );
};

const MemoizedComponent = React.memo(Component,  (prev, next) => {
  if(prev.value == next.value) {
      // Not re render
      return true;
  } 

  // Re render
  return false;
});

export default styled(MemoizedComponent);