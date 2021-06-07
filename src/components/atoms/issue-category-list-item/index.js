import React from 'react';
import { View } from 'react-native';
import styled from './style';
import Small from '_atoms/small/index';
import CircleButton from '_atoms/circle-button/index';

const Component = (props) => {  

    return (
        <View
          style={props.style}
        >
          {
              props.id && (
                <>
                  <View style={{ flexDirection: 'column', alignSelf: 'center' }}>
                    <Small
                      customStyle={`
                        text-transform: capitalize;
                      `}
                      size={1}
                      black
                      left
                    >
                      {props.title}
                    </Small>
                    <Small
                      size={3}
                      regular
                      left
                    >
                      {props.description}
                    </Small>
                  </View>

                  <CircleButton
                    onPress={() => props.onSelect(props.item)}
                    size={40}
                    icon="right"
                    customStyle={`
                      align-self: center;
                    `}
                  />
                </>
              )
          }

        </View>
    );
};

export default styled(Component);