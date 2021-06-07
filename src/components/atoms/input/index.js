import React, { useState, useEffect } from 'react';
import { View, TextInput, TouchableOpacity, Pressable, Text } from 'react-native';
import styled from './style';
import variables from '_styles/variables';
import Icon from '_atoms/icon/index';
import Small from '_atoms/small/index';
import Paragraph from '_atoms/paragraph/index';
import Image from '_atoms/image/index';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import  CustomPicker  from '_atoms/custom-picker/index';

const formatDate = (date) => {
  let year = date.getFullYear();
  let day = date.getDate();
  let month = date.getMonth() + 1;

  month = "00".substr((month).toString().length) + month;
  year = "0000".substr((year).toString().length) + year;
  day = "00".substr((day).toString().length) + day;

  return `${year} - ${month} - ${day}`;
}

const Component = (props) => {  
    const { autoCapitalize = "sentences" } = props;
    const { type = "input" } = props;
    const [showDatePicker, setShowDatePicker] = useState(false);
    console.log(props.date);
    const formattedDate =  props.date ? formatDate(props.date) : 'Seleccione la Fecha';

    const pickImage = async () => {
      if(type == 'image' || type == 'chat') {
        if (Platform.OS !== 'web') {
          const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
          if (status !== 'granted') {
            alert('Sorry, we need camera roll permissions to make this work!');
          } else {
            let result = await ImagePicker.launchImageLibraryAsync({
              mediaTypes: ImagePicker.MediaTypeOptions.All,
              allowsEditing: true,
              // aspect: [4, 3],
              quality: 1,
            });

            if (!result.cancelled) {
              props.setImage(result);
            }
          }
        }
      }

    };

    const pickDocument = async () => {
      if(type == 'chat') {
          if (Platform.OS !== 'web') {
                let result = await DocumentPicker.getDocumentAsync();

                console.log(result);
                if(result.type == 'success') {
                  props.setFile(result);
                }
          }
      }

    };


    return (
        <View
          style={props.style}
        >
          {
            (type == 'datepicker') && (
              <>
              <Paragraph
                onPress={() => setShowDatePicker(true)}
                customStyle={`
                `}
              >
                {formattedDate }
              </Paragraph>
              {
                showDatePicker && (
                  <DateTimePicker
                    value={props.date || (new Date())}
                    mode={'date'}
                    is24Hour={true}
                    display="default"
                    onChange={(dateResult) => {
                      if(dateResult.type == 'dismissed') {
                        setShowDatePicker(false);
                      } else if(dateResult.type == 'set') {
                        setShowDatePicker(false);
                        props.onChangeDate(dateResult.nativeEvent.timestamp);
                      }
                    }}
                  />
                )
              }
              </>
            )
          }
          {
            (type == 'picker') && (
              <>
              {
                 props.items?.length > 0 && (
                  <CustomPicker
                    title={props.selectPlaceholder}
                    useModalPicker
                    useNative

                    pickerContainerStyle={{
                      width: '100%',
                      height: '100%',
                      justifyContent: 'center',
                      paddingHorizontal: 0
                    }}
                    selectedValue={props.value ? props.value.id : 0}
                    onChangeItem={itemValue => {
                      props.onSelectItem(props.items.find(subPickerItem => subPickerItem.id == itemValue))
                    }}
                    items={props.items}
                    onConverter={(item) => {
                        return {
                            label: item.value,
                            value: item.id
                        }
                    }}
                  />


                )
              }
              {
                 (true) ? null : (
                  <Pressable
                    pointerEvents='none'
                    style={{
                      position: 'absolute',
                      backgroundColor: '#ffffff',
                      width: '100%',
                      height: '100%',
                      paddingLeft: 10,
                      paddingRight: 10,
                      justifyContent: 'center'
                    }}
                  >          
                      <Paragraph
                        customStyle={`
    
                        `}
                      >
                          {props.value ? 
                            (props.value.id == 0  ? 
                              props.selectPlaceholder  : 
                              `${props.value.id} - ${props.value.value}`) : 
                              props.selectPlaceholder 
                          }
                      </Paragraph>
                  </Pressable>
                 )
              }
              </>
            )
          }
          {
            (type == 'image') && (
              <TouchableOpacity
                onPress={pickImage}
                activeOpacity={0.7}
                style={{
                  flexDirection: 'row',
                  height: '100%',
                  width: '100%',
                  alignItems: 'center'
                }}
              >
                  <>
                  <Icon
                    icon="camera-dark"
                    height={35}
                    width={35}
                  />
                  <Small 
                    customStyle={`
                      text-transform: uppercase;
                      margin-left: 10px;
                    `}
                    size={2}
                    uppercase
                    left
                    medium
                  >
                    CARGAR IMAGEN
                  </Small>
                  </>

              </TouchableOpacity>
            )
          }
          {
            (type == 'input') && (
              <TextInput
                  keyboardType={props.keyboardType}
                  multiline={props.textarea ? true : false }
                  placeholder={props.placeholder}
                  placeholderTextColor={props.fontColor}
                  value={props.value}
                  autoCapitalize={autoCapitalize}
                  onBlur={props.onBlur}
                  onChangeText={props.onChangeText}
                  onChange={props.onChange}
                  onSelectionChange={props.onSelectionChange}
                  secureTextEntry={props.secureTextEntry}
                  keyboardType={props.keyboardType}
                  style={{
                    color: props.fontColor,
                    textAlignVertical: props.textarea ? 'top' : 'auto',
                    paddingVertical: props.textarea ? 10 : 0,
                    flexWrap:  props.textarea ? 'wrap' : 'nowrap',
                    height: '100%',
                    width: '100%',
                    maxWidth: '100%',
                    fontFamily: variables.font.family.montserrat.regular
                  }}         
              />
            )
          }
          {
            (type == 'chat') && (
              <View style={{
                height: '100%',
                width: '100%',
                flexDirection: 'row',
                alignItems: 'center'
                }}>
              <TextInput
                  value={props.value}
                  onChangeText={props.onChangeText}
                  placeholder={props.placeholder}
                  placeholderTextColor={props.fontColor}
                  style={{
                    paddingRight: 5,
                    color: props.fontColor,
                    height: '100%',
                    flex: 1,
                    fontFamily: variables.font.family.montserrat.regular
                  }}         
              />
              
              {/* <Pressable
                onPress={pickDocument}
              >
              <Icon 
                height={20}
                width={20}
                icon="attachment"
              />
              </Pressable> */}
              
              <Pressable
                onPress={pickImage}
                style={{
                  marginLeft: 15
                }}
              >
              <Icon 
                height={20}
                width={20}
                icon="camera"
              />
              </Pressable>
              </View>
            )
          }
        </View>
    );
};

export default styled(Component);