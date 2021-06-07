import React, { useState } from 'react';
import { Image, Modal, Pressable, TouchableWithoutFeedback, View } from 'react-native';
import styled from './style';

const ImageModal = (props) => {
  console.log(props);

  const style = {
    borderRadius: 10,
    width: '80%',
    height: 'auto'
  };

  if(props.aspectRatio) {
    style.aspectRatio = props.aspectRatio;
  } else {
    style.height = '80%';
  }

  return (
      <Modal
        animationType="slide"
        transparent={true}
        visible={props.modalVisible}
        onRequestClose={() => {
         // props.setModalVisible(false);
        }}>
        <View style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(0,0,0, 0.8)'
          }}>
        <Pressable onPress={() => props.setModalVisible(false)} style={{
            width: '100%',
            height: '100%',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'row'
          }}>
              <Image 
                style={style}
                source={props.source}
              />
        </Pressable>        
        </View>

      </Modal>
  )
}

const Component = (props) => {  
  const [modalVisible, setModalVisible] = useState(false);

    return (
      <Pressable
        onPress={() => setModalVisible(true)}
      >
        <>
        <Image
          
          style={props.style}
          source={props.source}
        />
        {
            props.isExpandable && (
              <ImageModal 
                modalVisible={modalVisible}
                setModalVisible={setModalVisible}
                source={props.source}
                aspectRatio={props.aspectRatio}
              />
            )
        }
      
        </>
      </Pressable>
    );
};

export default styled(Component);