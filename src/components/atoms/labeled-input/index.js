import React, { useState } from 'react';
import { View } from 'react-native';
import styled from './style';
import Input from '_atoms/input/index';
import Small from '_atoms/small/index';

import Image from '_atoms/image/index';

const Component = (props) => {  
    const [image, setImage] = useState(null);


    return (
        <View
          style={props.style}
        >
          <Small 
            customStyle={`
              text-transform: uppercase;
              margin-bottom: 5px;
            `}
            size={2}
            uppercase
            left
            medium
          >
            {props.label}
          </Small>
          <Input
            keyboardType={props.keyboardType}
            secureTextEntry={props.secureTextEntry}
            setImage={(imageData) => {
              console.log(imageData);
              props.onSetImage(imageData.uri);
              setImage(imageData);
            }}
            type={props.type}
            height={props.height}
            width={props.width} 
            value={props.value}
            onChangeText={props.onChangeText}
            onSelectItem={(selectedItem) => {
              props.onSelectItem(selectedItem);
            }}
            items={props.items}
            selectPlaceholder={props.selectPlaceholder}
            onBlur={props.onBlur}
            onChange={props.onChange}
            onSelectionChange={props.onSelectionChange}        
            autoCapitalize={props.autoCapitalize}
          />
          {
            image && (
                <Image
                  isExpandable 
                  source={{ uri: image.uri }}
                  width={100}
                  height={100}
                  aspectRatio={image.width / image.height }
                  customStyle={`
                    margin-top: -5px;
                    width: 100%;
                    height: auto;
                  `}
                />
            )
          }
        </View>
    );
};

export default styled(Component);