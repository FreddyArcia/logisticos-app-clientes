import React, {useState, useEffect} from 'react';
import { SafeAreaView, View, StatusBar, TouchableWithoutFeedback, Text, ScrollView } from 'react-native';
import { CustomSearchBar, HeaderBar } from '_molecules';
import { OrderList, OrderModal } from '_organisms';
import styles from './style';
import { VerticalSeparator } from '_atoms';
import Icon from 'react-native-vector-icons/FontAwesome';
import { Button } from 'react-native-elements';
import MapView, { AnimatedRegion, Animated, Marker } from 'react-native-maps';
import { StateBar } from '_molecules';
import { CheckBox } from 'react-native-elements'
import { customRound, currencyFormat, getProductsSubtotals, getHigherDistance, getDeliveryCost } from '_utils';
import { Image } from 'react-native-elements';


const customerPin = require('_assets/customer-pin.png');
const deliveryManPin = require('_assets/delivery-man-pin.png');
const storePin = require('_assets/store-pin.png');

const OrderDetailTemplate = (props) => {

    return (
        <SafeAreaView style={styles.container}>
        <StatusBar 
            backgroundColor='rgba(249,22,116,1)' 
            translucent={true} 
            barStyle='light-content'/>
            <SimpleHeaderBar 
                title={props.order ? `Orden: ${props.order.id}` : ''}
                onBackButton={props.onNavigateBack}
            />
            <OrderDetail 
                data={props.order}
                onModalDisplay={props.onModalDisplay}
                onOpenChat={props.onOpenChat}
            />
            <OrderModal 
                    order={props.order}
                    onModalClose={props.onModalClose}
                    isModalVisible={props.isModalVisible}
                /> 
        </SafeAreaView>
    );
};

const SimpleHeaderBar = ({ title, onBackButton }) => {
    return (
        <View>
            <View
                style={{
                    alignSelf: 'flex-start',
                    flexDirection: 'row',
                    justifyContent: 'flex-start',
                    width: '100%',
                    height: 50,
                    marginTop: 10,
                }}
            >
                <View style={{
                    alignSelf: 'flex-start',
                    justifyContent: 'center',
                    alignItems: 'flex-end',
                    height: '100%',
                    width: '20%'
                }}>
                    <Button
                        icon={
                            <Icon
                            name="arrow-left"
                            size={20}
                            color="rgba(249,22,116,1)"
                            />
                        }
                        
                        onPress={ onBackButton }
                        containerStyle= {  {
                            width: 50,
                            alignSelf: "center",
                            flexBasis: "auto"
                        } }
                        buttonStyle= {  {
                            backgroundColor: "transparent"
                        } }        
                    />
                </View>
                <View style={{
                        justifyContent: 'center',
                        alignItems: 'center',
                        height: '100%',
                        width:'60%',
                        overflow: 'hidden'
                    }}>
                        <View style={{borderWidth:0, alignSelf:'center'}}>
                            <Text 
                                numberOfLines={1} 
                                style={{fontSize: 18, width:'100%', alignSelf: 'center' }}
                            >
                                {title}
                            </Text>
                        </View>

                    </View>
            </View>
            <View 
                style={{
                    width: '100%',
                    height: 10,
                    backgroundColor: '#F3F3F3'
                }}
            ></View>
        </View>
    );
}

const Map = ({markers}) => {
    let deliveryManMarker = markers.find(marker => marker.type === 'deliveryMan');
    let customerMarker = markers.find(marker => marker.type === 'customer'); 
    let markersToCenter = [];
    let map = null;

    if(deliveryManMarker) {
        markersToCenter.push(deliveryManMarker);      
    }

    if(customerMarker) {
        markersToCenter.push(customerMarker);       
    }

    let markersCoords = markersToCenter.map(mtc => mtc.coordinates);

    useEffect(() => {
        map?.fitToCoordinates(markersCoords, {
            edgePadding: {
                top: 100,
                right: 100,
                bottom: 100,
                left: 100
            },
            animated: true
        });
    }, [markersCoords]);
    return (
        <View
            style={{
                backgroundColor: 'gray',
                flex: 1
            }}
        >
            {
                markersToCenter &&
                <MapView style={{
                    flex: 1
                }}         
                    ref={value => map = value}
                >
                    {
                        markers?.map((marker, index) => 
                            <MapView.Marker
                                key={index.toString()}
                                coordinate={marker.coordinates}
                                identifier={marker.type}
                            >
                                <Image 
                                    source={marker.image}
                                    style={{
                                        aspectRatio: 94/141,
                                        height: 50
                                    }}
                                />
                                
                            </MapView.Marker>
                        )
                    }
                </MapView >
            
            }
        </View>
    );
}

const OrderDetail = ({ data, onModalDisplay, onOpenChat }) => {
    const [isOpen, setIsOpen] = useState(false);
    
    const states = [
        {
            ids: [1, 2],
            times: {
                past: 'La orden se ha confirmado',
                present: 'La orden está siendo confirmada',
                future: 'La orden será confirmada'
            }
        },
        {
            ids: [3],
            times: {
                past: 'La orden ha sido recogida',
                present: 'La orden está siendo recogida',
                future: 'La orden será recogida'
            }
        },
        {
            ids: [4],
            times: {
                past: 'La orden ha estado en camino',
                present: 'La orden está en camino',
                future: 'La orden estará en camino'
            }
        },
        {
            ids: [5],
            times: {
                past: 'La orden ha sido entregada',
                present: 'La orden está en puerta',
                future: 'La orden estará en puerta'
            }
        }
    ];

    if(!data) {
        return (
            <View
                style={{
                    marginTop: 10,
                    flex: 2,
                    width: '100%',
                    alignSelf: "center",
                    paddingLeft: 10,
                    paddingRight: 10
                }}
            >
                <Text style={ { fontSize: 20, marginBottom: 10, textAlign: 'left'  }}>Cargando...</Text>
            </View>
        );       
    }

    const onToggleDetails = () => {
        setIsOpen(!isOpen);
    }

    let markers = [];
    
    if(data.address) {
        markers.push({
            type: 'customer',
            image: customerPin,
            coordinates: {
                latitude: +data.address.latitude,
                longitude: +data.address.longitude,
            }
        });
    }

    if(data.deliveryMan) {
        console.log(data.deliveryMan, 'REPARTIDOR');
        markers.push({
            type: 'deliveryMan',
            image: deliveryManPin,
            coordinates: {
                latitude: +data.deliveryMan.latitude,
                longitude: +data.deliveryMan.longitude,
            }
        });
    }

    if(data.stores) {
        data.stores.forEach(store => {
            if(store.address) {
                markers.push({
                    type: 'store',
                    image: storePin,
                    coordinates: {
                        latitude: +store.address.latitude,
                        longitude: +store.address.longitude,
                    }
                });                
            }        
        });
    }

    console.log(markers);


    return (
        <ScrollView>
            {
                data.chatroomId != null &&
                <View
                    style={{
                        marginTop: 10,
                        paddingHorizontal: 15,
                        justifyContent: 'center',
                    }}
                >
                        <Button
                            title="Ver chat"
                            onPress={onOpenChat}
                            titleStyle={{
                                fontSize: 14
                            }} 
                            containerStyle= {  {
                                width: '30%',
                                height: 40,
                                marginTop: 10,
                                marginRight: 0,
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
            }
            <View
                style={{
                    paddingHorizontal: 15
                }}
            >
                <View
                    style={{
                        height: 300,
                        width: '100%',
                        paddingVertical: 15
                    }}
                >
                    <Map
                        markers={markers} 
                    />
                </View>
                <View
                    style={{
                        paddingHorizontal: 15,
                        paddingVertical: 5
                    }}
                >
                    <StateBar 
                        statusId={data.status.id}                
                    />
                </View>
            </View>
            <View
                style={{              
                    paddingHorizontal: 10
                }}
            >
                { 
                    isOpen && 
                    <>
                        <VerticalSeparator 
                            opacity={0.5}
                            style={{
                                width: '100%',
                                alignSelf: 'center'
                            }}
                        />
                        <StateList 
                            statusId={data.status.id}
                            items={states}
                        />
                    </>               
                }
                <TouchableWithoutFeedback
                    onPress={onToggleDetails}
                >
                    <View style={{
                        flexDirection: 'row', 
                        aligItems: 'flex-end', 
                        justifyContent: 'flex-end',
                        marginVertical: 2
                    }} >
                        <Text style={{textAlignVertical: 'bottom', marginRight: 10}}>             
                            {isOpen ? "Menos detalles" : "Más detalles"}
                        </Text>
                        <Icon
                            name={isOpen ? "caret-up" : "caret-down"}
                            size={20}
                            color="rgba(249,22,116,1)"
                        />
                    </View>
                </TouchableWithoutFeedback>
                <VerticalSeparator 
                    opacity={0.5}
                    style={{
                        width: '100%',
                        alignSelf: 'center'
                    }}
                />    
            </View>        
            <View
                style={{
                    paddingHorizontal: 15
                }}
            >
                <OrderDetailDescription
                    onModalDisplay={onModalDisplay}
                    order={data}
                />
            </View>
        </ScrollView>
    );
}

const OrderDetailDescription = ({onModalDisplay, order}) => {
    const totalProducts = order.products.filter(item => !+item.parentId).reduce((carry, item) => item.quantity + carry, 0)
    const higherDistance = getHigherDistance(order.stores);

    const deliveryCost =  getDeliveryCost(3600, 4000, 1000, 900, higherDistance);
    
    const { productsSubtotal, productsDeliveryCost } = getProductsSubtotals(order.coupon, order.products, deliveryCost);
    const totalTax = customRound((((productsSubtotal + productsDeliveryCost) * order.tax) / 100));
    const total = productsSubtotal + productsDeliveryCost + totalTax;

    return (
        <>

        {
            order?.stores?.map((store) => {
                return (
                    <StoreHeader 
                        key={store.id.toString()}
                        data={store}
                    />
                );
            })
        }
        <OrderDetailDescriptionItem 
            title='Dirección de envío'
            body={order.address?.address}
            hasSeparator
        />
        <OrderDetailDescriptionItem 
            title='Método de pago'
            body={order.paymentMethodId == 1 ? 'Efectivo' : 'Datafono'}
            hasSeparator
        /> 
        <OrderDetailDescriptionItem 
            title='Cantidad de productos'
            body={totalProducts}
            action={{
                text: 'Ver productos',
                onExecute: onModalDisplay
            }}
            hasSeparator
        />    
        <OrderDetailDescriptionItem 
            title='Total'
            body={currencyFormat(total)}
        /> 
        </>
    );
}

//TODO: move to _atoms
const StoreHeader = ({data}) => {
    if(!data?.name) {
        return null;
    }

    const title = data.name;
    const address = data.address?.address;
    const firstLetter = title[0].toUpperCase();
    
    return (
        <View style={{flexDirection: 'row', paddingVertical: 5}}>
            <View
                style={{
                    backgroundColor: 'rgba(249,22,116,1)',
                    height: 40,
                    width: 40,
                    borderRadius: 5,
                    marginRight: 10
                }} 
            >
                <Image
                    source= { data.imageUrl }
                    PlaceholderContent={
                        <Text
                            style={{
                                backgroundColor: 'rgba(249,22,116,1)',
                                height: 40,
                                width: 40,
                                textAlign: 'center',
                                textAlignVertical: 'center',
                                fontSize: 30,
                                color: '#ffffff',
                                borderRadius: 5,
                                marginRight: 10
                            }} 
                        >
                            {firstLetter}
                        </Text>
                    }
                    style= { {
                        flex: 1,
                        resizeMode: "cover",
                        justifyContent: "center",
                        aspectRatio: 1
                    }}
                ></Image>  
            </View>
            <View style={{ justifyContent: 'space-between', height: 40}}>
                <Text
                    style={{
                        fontSize: 18,
                        fontWeight: '700',
                        textTransform: 'capitalize',
                        color: '#737373'
                    }}
                >
                    {title}
                </Text>
                { 
                    address?.length > 0 && 
                    <Text
                        style={{
                            fontSize: 10,
                            fontWeight: '700',
                            textTransform: 'capitalize',
                            color: '#737373'
                        }}
                    >
                        {address}
                    </Text>
                }
            </View>
        </View>
    );
}

const OrderDetailDescriptionItem = (props) => {
    const title = props.title;
    const body = props.body;
    const action = props.action;
    const hasSeparator = props.hasSeparator;

    return (
        <View
        >
            <Text
                style={{
                    color: '#737373',
                    fontWeight: '700',
                    fontSize: 16,
                    marginBottom: 5
                }}
            >{title}</Text>
            <View
                style={{                
                    paddingHorizontal: 5
                }}
            >
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between'
                    }}
                >
                    <Text
                        style={{
                            fontSize: 14,
                            color: '#A3A3A3',
                            fontWeight: '700',
                        }}
                    >{body}</Text> 
                    {
                        action &&
                        <Text
                            style={{
                                alignSelf:'flex-end',
                                color: 'rgba(249,22,116,1)',
                                fontSize: 12,
                                fontWeight: '700'
                            }}
                            onPress={action.onExecute}
                        >
                            {action.text}
                        </Text>
                    }
                </View>              
                {
                    hasSeparator &&
                    <VerticalSeparator
                        style={{
                            marginBottom: 5
                        }} 
                        opacity={0.3}
                    />
                }
            </View>
        </View>
    );
};

const StateList = ({items, statusId}) => {

    return (
        <View
            style={{
                paddingHorizontal: 15
            }}
        >
            {
                items?.map((item, index) => 
                    <StateListItem 
                        item={item} 
                        statusId={statusId}
                        key={index.toString()}
                    />
                )
            }
        </View>
    )
}

const StateListItem = ({item, statusId}) => {
    const time = item.ids.every(id => statusId > id) ? -1: item.ids.some(id => id == statusId) ? 0: 1;

    const timeText = time == 1 ? item.times.future : time == 0 ? item.times.present : item.times.past;

    return (
        <View>
            <View
                style={{
                    flexDirection: 'row',
                    marginVertical: 5
                }}
            >
                            <CheckBox
                                
                                wrapperStyle={{
                                    alignItems: 'center',
                                    justifyContent:'center',
                                    padding: 0
                                }}
                                containerStyle={{
                                    padding: 0,
                                }}                   
                                checked={ time < 0 }
                                uncheckedColor={time == 0 ? "rgba(249,22,116,1)" : '#919191'}
                                checkedColor={ time == 0 ? "rgba(249,22,116,1)" : '#919191'  }
                                size={20}
                            />
                            <Text
                                style={{
                                    textAlignVertical: 'center',
                                    color: time == 0 ? "rgba(249,22,116,1)" : '#919191'
                                }}
                            >
                                {timeText}
                            </Text>
            </View>
            <VerticalSeparator 
                opacity={0.5}
            />
        </View>
    )
}

export default OrderDetailTemplate;