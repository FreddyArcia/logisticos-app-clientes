import React, {useState, useEffect} from 'react';
import styles from './style';
import { TouchableOpacity, ImageBackground, Text, View, Image, Alert } from 'react-native';
import { time } from '_utils';


const storePin = require('_assets/store-pin.png');
const schedulePin = require('_assets/time-icon.png');


const SquareListItem = ({onPressItem, item, aspectRatio, hasSubtitle, isSquare}) => {
    const [isSubscribed, setisSubscribed] = useState(false);
    const [isOpen, setIsOpen] = useState(true);
    const [hasTime, setHasTime] = useState(false);
    const [startTime, setStartTime] = useState(0);
    const [endTime, setEndTime] = useState(0);
    const [counter, setCounter] = useState(0);

    let hasDistance = false;
    let distance = 0;
   // let hasTime = false;
   // let startTime = 0;
   // let endTime = 0;
   // let isOpen = true;

    /*
    useEffect(() => {
        if(date && item.startTime && item.endTime) {
            //let date = new Date();
            let currentTime = date.getHours() * 100 + date.getMinutes();
            let normalizedStartTime = time.normalizeTime(item.startTime);
            let normalizedEndTime = time.normalizeTime(item.endTime);
            isOpen = currentTime >= normalizedStartTime && currentTime < normalizedEndTime;
    
            hasTime = true;
            startTime = time.formatTo12(item.startTime);
            endTime = time.formatTo12(item.endTime);   
        }
    }, [date]);
    */

    useEffect(() => {
        setisSubscribed(true);

        return () => setisSubscribed(false);
    });

    useEffect(() => {
        let timer = setTimeout(() => {
            if(item.startTime && item.endTime && isSubscribed) {
                let date = new Date();
                let currentTime = date.getHours() * 100 + date.getMinutes();
                let normalizedStartTime = time.normalizeTime(item.startTime);
                let normalizedEndTime = time.normalizeTime(item.endTime);
                setIsOpen(currentTime >= normalizedStartTime && currentTime < normalizedEndTime);
                setHasTime(true);
                setStartTime(time.formatTo12(item.startTime));
                setEndTime(time.formatTo12(item.endTime));  
                setCounter(counter + 1);
            }
        }, 500);

        return () => clearTimeout(timer);
    });



    if(item.distance) {
        hasDistance = true;
        distance = item.distance;
    }


    let toRender = null;
    if(isSquare) {
        toRender = (
            <TouchableOpacity 
                onPress={() => {
                    if(isOpen || item.allowSchedule) {
                        onPressItem(item);
                    } else {
                        Alert
                            .alert(
                                'Alerta',
                                'La tienda se encuentra cerrada'
                            );
                    }

                }}
            >
                <View
                    style={styles.squareContainer}
                >
                    <View
                        style={[styles.imageContainer, {
                            marginBottom: hasDistance ? 5 : 0
                        }]}
                    >
                        <ImageBackground
                            source= { item.imageUrl }
                            style= { [styles.image, {
                                aspectRatio
                            }] }
                        >
                        </ImageBackground>
                    </View>
                    {
                        (hasDistance || hasTime) &&
                        <View
                            style={styles.textContainer}
                        >
                            {
                                hasDistance && 
                                <View
                                    style={{
                                        flexDirection: 'row',
                                        justifyContent: 'flex-start',
                                        alignItems: 'center'
                                    }}
                                >
                                    <Image 
                                        style={{
                                            width: 8,
                                            aspectRatio: 94/141
                                        }}
                                        source={storePin}
                                    />
                                    <Text
                                        style={{
                                            fontSize: 8,
                                            marginLeft: 5,
                                        }}
                                    >
                                        Tienda: a {distance} mts de tu ubicación
                                    </Text>
                                </View>
                            }
                            {
                                hasTime && 
                                <View
                                    style={{
                                        flexDirection: 'row',
                                        justifyContent: 'flex-start',
                                        alignItems: 'center'
                                    }}
                                >
                                    <Image 
                                        style={{
                                            width: 8,
                                            aspectRatio: 1
                                        }}
                                        source={schedulePin}
                                    />
                                    <Text
                                        style={{
                                            fontSize: 8,
                                            marginLeft: 5,
                                        }}
                                    >
                                        {startTime} - {endTime} / <Text style={{color: isOpen ? 'green' : 'red'}}>{ isOpen ? 'Abierto' : 'Cerrado'}</Text>
                                    </Text>
                                </View>
                            }
                        </View>
                    }
                </View>

            </TouchableOpacity>
        );
    } else {
        toRender = (
            <TouchableOpacity 
                style= { [styles.container,
                    {
                        width: aspectRatio == 1 ? '49%' : '100%',
                        justifyContent: 'center',
                        alignItems: 'center',
                        aspectRatio,
                        marginBottom: aspectRatio == 1 ? 10 : 5
                    }
                ] }
                onPress={() => {
                    onPressItem(item);
                }}
            >
                <ImageBackground
                    source= { item.imageUrl }
                    style= { [styles.image, {
                        aspectRatio
                    }] }
                >
                </ImageBackground>
            </TouchableOpacity>
        );
    }

    return toRender;
};

export default SquareListItem;

