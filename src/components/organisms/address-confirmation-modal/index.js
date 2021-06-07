import React, { useState, useEffect } from 'react';
import MapView, { AnimatedRegion, Animated, Marker, PROVIDER_GOOGLE  }from 'react-native-maps';
import { Button } from 'react-native-elements';
import { Modal, View, Text, Alert, Image  } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { VerticalSeparator } from '_atoms';
import styles from './style';

const customerPin = require('_assets/customer-pin.png');

// administrativeAreaLevelOne, example: Cundinamarca, Department
const AddressConfirmationModal = ({localities, onAddNewAddress, isModalVisible, setIsModalVisible, address, locality, administrativeAreaLevelOne, country}) => {
    const [isValidatingAddress, setIsValidatingAddress] = useState(false);
    const getCleanedAddress = (data) => {
        /*
        return encodeURIComponent(data
                        .replace(/,/g, '+')
                        .replace(/ /g, '+'));
                        */
    
                
        return data
                    .replace(/#/g, '+%23')
                    .replace(/,/g, '+')
                    .replace(/ /g, '+');
                    
                    
    }


    const latitudeDelta = 0.00821756924255812;
    const longitudeDelta = 0.006588511168956757;
    const [isSubscribed, setIsSubscribed] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [region, setRegion] = useState(null);

    useEffect(() => {
        setIsSubscribed(true);

        return () => {
            setIsSubscribed(false);           
        }
    });

    const validateAddress = () => {
        let regionValue = region.__getValue();
        if(!isValidatingAddress) {
            setIsValidatingAddress(true);
            //TODO: move apikey to env file
            const apiKey = 'AIzaSyBJpQobE0-EUeitYJem5k72jLVbXPbzvOU';
            const latlng = `${regionValue.latitude},${regionValue.longitude}`;
            const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latlng}&key=${apiKey}`;
            console.log(url);
            fetch(url)
                .then(res => res.json())
                .catch((error) => { console.log(error) })
                .then(response => {
                    
                    if(isSubscribed) { 
                        if(response?.results?.length > 0) {
                            const geoAddress = response.results[0];
                            let administrativeAreaLevelTwoName = '';
                            let localityName = '';

                            locality = geoAddress.address_components.find(addressComponent => 
                                addressComponent.types.includes('locality')
                            );

                            let administrativeAreaLevelTwo = geoAddress.address_components.find(addressComponent => 
                                addressComponent.types.includes('administrative_area_level_2')
                            );

                            if(administrativeAreaLevelTwo) {
                                let string = administrativeAreaLevelTwo.long_name;

                                administrativeAreaLevelTwoName = string.normalize('NFD').replace(/[\u0300-\u036f]/g, "");                       
                            }

                            if(locality) {
                                let string = locality.long_name;

                                localityName = string.normalize('NFD').replace(/[\u0300-\u036f]/g, "");                       
                            }

                            
                            
                            if(localityName || administrativeAreaLevelTwoName) {
                                const mappedLocalities = localities.map(data => data.name);
                                
                                if(mappedLocalities
                                        .some(element => 
                                            (new RegExp(`${localityName}`, 'gi')).test(element) ||
                                            (new RegExp(`${administrativeAreaLevelTwoName}`, 'gi')).test(element))) {
        
                                    setIsModalVisible(false);
                                    onAddNewAddress(regionValue, geoAddress.formatted_address);
                                } else {
                                    Alert.alert(
                                        'Alerta',
                                        `La ubicación no está dentro de los municipios autorizados`,
                                        [
                                            { 
                                                text: "Ok"  
                                            }         
                                   
                                        ],
                                        { cancelable: false }
                                    );
                                }
                            } else {
                                Alert.alert(
                                    'Alerta',
                                    `La ubicación no está dentro de los municipios autorizados`,
                                    [
                                        { 
                                            text: "Ok"  
                                        }         
                               
                                    ],
                                    { cancelable: false }
                                );
                            }
                        }
                    }
                })
                .finally(() => setIsValidatingAddress(false));
        }

    }

    useEffect(() => {
        if(isModalVisible) {
            const fullAddres = getCleanedAddress(`${address} ${locality} ${administrativeAreaLevelOne} ${country}`);
            const apiKey = 'AIzaSyBJpQobE0-EUeitYJem5k72jLVbXPbzvOU';
            const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${fullAddres}&key=${apiKey}`
            console.log(url);
            fetch(url)
                .then(res => res.json())
                .catch((error) => { console.log(error) })
                .then(response => {

                    if(isSubscribed) { 
                        if(response?.results?.length > 0) {
                            const geoAddress = response.results[0];
                            setRegion(new AnimatedRegion({
                                latitude: geoAddress.geometry.location.lat,
                                longitude: geoAddress.geometry.location.lng,
                                latitudeDelta,
                                longitudeDelta
                            }))
                        }
                    }
                });
        } else {
            setRegion(null);
        }
    }, [/*address, locality, administrativeAreaLevelOne, */isModalVisible]);

    return (
        <Modal      
        animationType="slide"
        transparent={true}
        visible={isModalVisible}
      >
            <View style={styles.centeredView}>
                <View style={styles.modalView}>
                    <View
                        style={{
                            flex:4,
                            flexDirection: 'row',
                            padding: 15
                        }}
                    >
                        <View style={{
                            alignSelf: 'flex-start',
                            justifyContent: 'center',
                            alignItems: 'flex-end',
                            height: '100%',
                            flex: 1
                        }}>
                            <Button
                                icon={
                                    <Icon
                                    name="arrow-left"
                                    size={20}
                                    color="rgba(249,22,116,1)"
                                    />
                                }
                                onPress={() => {
                                    setIsModalVisible(false);
                                }}
                                containerStyle= {  {
                                    width: 'auto',
                                    alignSelf: "flex-start",
                                } }
                                buttonStyle= {  {
                                    backgroundColor: "transparent",
                                    padding: 0,
                                    alignSelf: 'flex-start'
                                } }        
                            />
                        </View>
                        <View style={{
                            justifyContent: 'center',
                            alignItems: 'center',
                            height: '100%',
                            flex: 9,
                            overflow: 'hidden'
                        }}>
                            <View style={{borderWidth:0, alignSelf:'flex-start'}}>
                                <Text 
                                    numberOfLines={1} 
                                    style={{fontSize: 18, width:'100%', alignSelf: 'flex-start' }}
                                >
                                    Confirmar dirección
                                </Text>
                            </View>

                        </View>                                          
                    </View>
                    <VerticalSeparator opacity={0.3} style={{width: '95%'}} />
                    <View
                        style={{
                            flex:75,
                            width: '100%',
                            padding: 15
                        }}
                    >
                        <View
                            style={{
                                backgroundColor: 'gray',
                                flex: 1
                            }}
                        >
                            {
                                region &&
                                <>
                                    <Animated style={{
                                        flex: 1
                                    }}
                                        region={region}
                                        onRegionChange={(newRegion) => {
                                            region.setValue(newRegion);
                                        }}
                                    >
                                    </Animated >
                                    <View pointerEvents="none" style={{position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, alignItems: 'center', justifyContent: 'center', backgroundColor: 'transparent'}}>
                                        <Image 
                                            pointerEvents="none" 
                                            source={customerPin} 
                                            style={{
                                                aspectRatio: 94/141,
                                                height: 50,
                                                marginTop: -47,
                                            }}
                                        />
                                    </View>
                                </>
                            }

                        </View>
                    </View>
                    <View
                        style={{
                            flex:10,
                            paddingLeft: 15,
                            paddingRight: 15
                        }}
                    >
                        <Text
                            style={{
                                fontSize: 12,
                                textAlign: 'justify'
                            }}
                        >
                            Arrastre y suelte el pin a la ubicación exacta, y luego presiones confirmar
                        </Text>
                    </View>
                    <View
                        style={{
                            flex:10,
                            paddingLeft: 15,
                            paddingRight: 15
                        }}
                    >
                        <Button
                            disabled={!!!region && isValidatingAddress}
                            title={isValidatingAddress ? "Validando..." : "Confirmar"}
                            containerStyle= {  {
                                width: '50%',
                                height: 30,

                            } }
                            titleStyle={{
                                fontSize: 14
                            }}                    
                            onPress={validateAddress}
                            buttonStyle= {  {
                                backgroundColor: !!region ? "rgba(249,22,116,1)": '#919191',
                                justifyContent: 'center',
                                alignItems: 'center',
                                padding: 0,
                                height: '100%',
                                paddingLeft: 15,
                                paddingRight: 15
                            } }        
                        />
                    </View>
                </View>
            </View>
      </Modal>
      );

};

export default AddressConfirmationModal;