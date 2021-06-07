import React, { useState, useEffect } from 'react';
import { Modal, View, Text, Alert, TouchableWithoutFeedback } from 'react-native';
import { Input, Button } from 'react-native-elements';
import Icon from 'react-native-vector-icons/FontAwesome';
import { CustomPicker } from '_atoms';
import { default as AddressList } from '../address-list/index';
import { default as AddressConfirmationModal } from '../address-confirmation-modal/index';
import styles from './style';
import DropDownPicker from 'react-native-dropdown-picker';
import { AddressService } from '_services';

const AddressModal = ({isModalVisible, onModalClose, addresses, onAddAddress, onDeleteAddress, onSelectAddress }) => {
    const [addressInputText, setAddressInputText] = useState("");
    const [aliasInputText, setAliasInputText] = useState("");
    const [infoInputText, setInfoInputText] = useState("");
    const [locality, setLocality] = useState(null);
    const [isPosting, setIsPosting] = useState(false);
    const [isModalConfirmationVisisble, setIsModalConfirmationVisible] = useState(false);
    const [localities, setLocalities] = useState(null);
    const [isSubscribed, setIsSubscribed] = useState(false);

    const onAddNewAddress = (coordinates, formattedAddress) => {
        if(addressInputText && aliasInputText && locality) {
            onAddAddress({
                address: formattedAddress,
                name: aliasInputText,
                info: infoInputText,
                latitude: coordinates.latitude,
                longitude: coordinates.longitude
            });
            setAddressInputText("");
            setAliasInputText("");
            setInfoInputText("");
            setLocality(null);
        }
    };

    const onRequestConfirmation = () => {      
        if(!isPosting) {
            setIsPosting(true);
            if(addressInputText && aliasInputText && locality) {
                setIsModalConfirmationVisible(true);
                setIsPosting(false);
            } else {
                Alert.alert(
                    "Alerta",
                    "Los campos son requeridos",
                    [
                        {text: 'OK'}
                    ],
                    {
                        cancelable: false
                    }
                );
                setIsPosting(false);
            }
        }

    }

    useEffect(() => {
        setIsSubscribed(true);

        return () => setIsSubscribed(false);
    });

    useEffect(() => {
        if(isModalVisible) {
            AddressService
            .getAuthorizedLocalities({
                p: 1,
                rpp: 200,
                query: null,
                params: null
            })
            .catch(error => console.log('Error:', error))
            .then(response => {
                if(isSubscribed) {
                    if(response?.data) {
                        setLocalities(response.data);
                    }
                }
            });
        }
    }, [isModalVisible]);

    return (
        <>
        <Modal    
        animationType="slide"
        transparent={true}
        visible={isModalVisible && !isModalConfirmationVisisble}
        >
        {   addresses &&
            <View style={styles.centeredView}>
                <TouchableWithoutFeedback onPress={onModalClose}>
                <View  
                    style={{
                        position: 'absolute', 
                        backgroundColor: 'transparent', 
                        height: '100%', 
                        width:'100%'
                    }}
                >           
                </View>
                </TouchableWithoutFeedback>
                <Text style={{color: '#ffffff'}} onPress={onModalClose}>Presione acá para cerrar</Text>
                <View style={styles.modalView}>
                    <View
                        style={{
                            flexDirection: 'column',
                            width: '100%',
                            paddingLeft: 10,
                            paddingRight: 10,
                            paddingTop: 10,
                            paddingBottom: 10,
                            alignItems: 'center',
                            justifyContent: 'center',
                            height: 'auto'
                        }}
                    >
                        <CustomPicker 
                            label="Municipio"
                            searchablePlaceholde="Escribe un municipio para buscar"
                            items={localities}
                            searchable={true}
                            onChangeItem={itemValue => {
                                setLocality({
                                    id: itemValue.value,
                                    name: itemValue.label
                                });
                            }}
                            onConverter={(item) => {
                                return {
                                    label: item.name,
                                    value: item.id
                                }
                            }}
                        />
                        <Input
                            placeholderTextColor='#A3A3A3'
                            label="Dirección"
                            labelStyle={styles.labelStyle}
                            rightIconContainerStyle= { styles.rightIconContainerStyle }
                            inputStyle = { styles.fontStyle }
                            containerStyle={ [styles.containerStyle] }
                            inputContainerStyle= { styles.inputContainerStyle }
                            value={addressInputText}
                            onChangeText={setAddressInputText}
                            errorStyle={styles.errorStyle}
                        />
                        <Input
                            placeholderTextColor='#A3A3A3'
                            label="Nombre de dirección"
                            labelStyle={styles.labelStyle}
                            placeholder="Casa, oficina ..."
                            rightIconContainerStyle= { styles.rightIconContainerStyle }
                            inputStyle = { styles.fontStyle }
                            containerStyle={ styles.containerStyle }
                            inputContainerStyle= { styles.inputContainerStyle }
                            value={aliasInputText}
                            onChangeText={setAliasInputText}
                            errorStyle={styles.errorStyle}
                        />
                        <Input
                            placeholderTextColor='#A3A3A3'
                            label="Información adicional"
                            placeholder="Punto de referencia"
                            labelStyle={styles.labelStyle}
                            rightIconContainerStyle= { styles.rightIconContainerStyle }
                            inputStyle = { styles.fontStyle }
                            containerStyle={ styles.containerStyle }
                            inputContainerStyle= { styles.inputContainerStyle }
                            value={infoInputText}
                            onChangeText={setInfoInputText}
                            errorStyle={styles.errorStyle}
                        />
                        <Button
                            title="Agregar"
                            onPress={onRequestConfirmation}
                            titleStyle={{
                                fontSize: 14
                            }} 
                            containerStyle= {  {
                                width: '30%',
                                height: 40,
                                marginTop: 10,
                                marginRight: 10,
                                alignSelf: 'flex-end'
                            } }
                            buttonStyle= {  {
                                backgroundColor: "rgba(249,22,116,1)",
                                justifyContent: 'center',
                                alignItems: 'center',
                                padding: 0,
                                height: '100%',
                                paddingLeft: 15,
                                paddingRight: 15,
                                paddingVertical: 5,
                                borderRadius: 10
                            } }      
                        />
                    </View>
                    <View style={{
                        width: '100%',
                        height: 10,
                        backgroundColor: '#F3F3F3'
                    }}></View>
                    <View style={{width: '100%', height: '100%', paddingTop: 10, flex:1}}>
                        <AddressList
                            items={addresses}
                            onDeleteAddress={onDeleteAddress}
                            onSelectAddress={onSelectAddress}
                        />
                    </View>
                </View>
                
                
            </View>
        }
        </Modal>
        <AddressConfirmationModal 
            onAddNewAddress={onAddNewAddress}
            localities={localities}
            locality={locality?.name}
            address={addressInputText}
            isModalVisible={isModalConfirmationVisisble}
            setIsModalVisible={setIsModalConfirmationVisible}
            administrativeAreaLevelOne="Cundinamarca"
            country="Colombia"
        />
        </>
      );
}




export default AddressModal;