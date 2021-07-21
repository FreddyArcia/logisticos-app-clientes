import React from 'react';
import { View } from 'react-native';
import styled from './style';
import ChangePositionIcon from  "_assets/iconChangePosition.svg" ;
import EyeIcon from  "_assets/iconEye.svg" ;
import ChatIcon from  "_assets/iconChat.svg" ;
import ActiveChatIcon from  "_assets/iconChatActive.svg" ;
import EllipsisIcon from  "_assets/iconEllipsis.svg" ;
import DarkCameraIcon from  "_assets/iconCameraDark.svg" ;
import CameraIcon from  "_assets/iconCamera.svg" ;
import AttachmentIcon from  "_assets/iconAttachment.svg" ;
import ChatWhiteIcon from  "_assets/iconChatWhite.svg" ;
import Icon from 'react-native-vector-icons/FontAwesome';

const Component = (props) => {  

    return (
        <View
          style={props.style}
        >
          {
            props.icon == "survey" && (
              <Icon
                name="comments"
                size={props.height}
                color={"#0f1e15"} 
              />
            )
          }
          {
            props.icon == "pdf" && (
              <Icon
                name="file-pdf-o"
                size={props.height}
                color={"#f0f1f2"} 
              />
            )
          }
          {
            props.icon == "camera" && (
              <CameraIcon 
                height={props.height}
                width={props.width}
              />
            )    
          }
          {
            props.icon == "attachment" && (
              <AttachmentIcon 
                height={props.height}
                width={props.width}
              />
            )    
          }
          {
            props.icon == "camera-dark" && (
              <DarkCameraIcon 
                height={props.height}
                width={props.width}
              />
            )    
          }
          {
            props.icon == "change-position" && (
              <ChangePositionIcon 
                height={props.height}
                width={props.width}
              />
            )
          }
          {
            props.icon == "eye" && (
              <EyeIcon 
                height={props.height}
                width={props.width}
              />
            )
          }
          {
            props.icon == "chat" && (
              <ChatIcon 
                height={props.height}
                width={props.width}
              />
            )
          }
          {
            props.icon == "chat-active" && (
              <ActiveChatIcon 
                height={props.height}
                width={props.width}
              />
            )
          }
          {
            props.icon == "chat-white" && (
              <ChatWhiteIcon 
                height={props.height}
                width={props.width}
              />
            )
          }
          {
            props.icon == "ellipsis" && (
              <EllipsisIcon 
                height={props.height}
                width={props.width}
              />
            )
          }
        </View>
    );
};

export default styled(Component);