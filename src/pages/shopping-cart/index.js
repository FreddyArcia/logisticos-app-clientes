import React, {useState, useEffect, useContext} from 'react';
import { ShoppingCartTemplate } from '_templates';
import { DeliveryTimeService , CouponService, OrderService, ShoppingCartService } from '_services';
import { Alert, SafeAreaView, StatusBar, Text, View, Platform } from 'react-native';
import { AppContext, getProductsSubtotals, getHigherDistance, getDeliveryCost, time} from '_utils';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome';

const sortIntervals = (intervals) => {
    return intervals.sort((a, b) => a.interval.replace(/[^0-9]/g, "") - b.interval.replace(/[^0-9]/g, ""));   
}

const ShoppingCart = ({ navigation }) => {
    const { shoppingCart, addresses, checkForNewOrders, cleanShoppingCart, setShoppingCart } = useContext(AppContext);
    const [isLoading, setIsLoading] = useState(true);
    const [isSuscribed, setIsSuscribed] = useState(false);
    const [deliveryTimeTypes, setDeliveryTimeTypes] = useState(null);
    const [dates, setDates] = useState(null);
    const [intervals, setIntervals] = useState(null);
    const [paymentMethods, setPaymentMethods] = useState([
        {
            id: '0',
            name: ''
        },
        {
            id: '1',
            name: 'Efectivo'
        },
        {
            id: '2',
            name: 'Datafono'
        }
    ]);

    

    const [deliveryTimeType, setDeliveryTimeType] = useState(null);
    const [paymentMethod, setPaymentMethod] = useState(null);
    const [date, setDate] = useState(null);
    const [dateInterval, setDateInterval] = useState(null);
    const [coupons, setCoupons] = useState(null);
    const [isCompleted, setIsCompleted] = useState(false);
    const [loadDeliveryTypes, setLoadDeliveryTypes] = useState(false);
    const [createdOrderId, setCreatedOrderId] = useState(null);

    useEffect(() => {
        if(addresses) {
            let params = null;
                                        
            let currentAddress = addresses.find(item => item.isSelected);

            if(currentAddress) {
                params = {
                    latitude: currentAddress.latitude,
                    longitude: currentAddress.longitude
                }
            }
            setIsLoading(true);
            
            ShoppingCartService
            .getItem(params)
            .catch(error => {
                console.log('Error:', error);
            })
            .then(response => {
                if(response.error) {
                  setShoppingCart(null);
                  setIsLoading(false);
                } else {
                  setShoppingCart(response);
                  setIsLoading(false);
                }
            });
        }
    }, [addresses]);


    useEffect(() => {
        let interval = null;
        if(isCompleted) {
            interval = setTimeout(() => {
                navigation.navigate('Inicio');
            }, 3000);
            
        }

        return () => {
            if(interval) {
                clearTimeout(interval);
            }
        };
    }, [isCompleted])
    useEffect(() => {
        setIsSuscribed(true);

        const unsubscribe = navigation
                                .addListener('blur', () => {
                                    setIsSuscribed(false);
                                    setIsCompleted(false);
                                    setIsLoading(true);
                                    setCreatedOrderId(null);
                                    if(loadDeliveryTypes) {
                                        setLoadDeliveryTypes(false);
                                    }
                                });

        const unsubscribeFocus = navigation
                                .addListener('focus', () => {
                                    setIsSuscribed(true);
                                    setIsCompleted(false);
                                    setLoadDeliveryTypes(true);
                                    setIsLoading(true);

                                    if(addresses) {
                                        let params = null;
                                                                    
                                        let currentAddress = addresses.find(item => item.isSelected);
                            
                                        if(currentAddress) {
                                            params = {
                                                latitude: currentAddress.latitude,
                                                longitude: currentAddress.longitude
                                            }
                                        }
                                
                                        ShoppingCartService
                                        .getItem(params)
                                        .catch(error => {
                                            console.log('Error:', error);
                                        })
                                        .then(response => {
                                            if(response.error) {
                                              setShoppingCart(null);
                                              setIsLoading(false);
                                            } else {
                                              setShoppingCart(response);
                                              setIsLoading(false);
                                            }
                                        });
                                    }
                                });
    

        
        return () => {
            setIsSuscribed(false);
            unsubscribe();
            unsubscribeFocus();
        };
    }, [navigation]); 
    useEffect(() => {
        if(loadDeliveryTypes) {
            let params = {};

            params.getBy = 'tipoEntrega';

            let stores = shoppingCart?.products?.filter(item => !+item.parentId)?.map(item => item.store);
            let allIsOpen = stores?.every(item => {
                let isOpen = true;

                if(item.startTime && item.endTime) {
                    let storeDateNow = new Date();
                    let currentTime = storeDateNow.getHours() * 100 + storeDateNow.getMinutes();
                    let normalizedStartTime = time.normalizeTime(item.startTime);
                    let normalizedEndTime = time.normalizeTime(item.endTime);
                    isOpen = currentTime >= normalizedStartTime && currentTime < normalizedEndTime;        
                }

                return isOpen;
            });
            console.log(stores);

            let allAllowSchedule = stores?.every(item => {
                return item.allowSchedule;
            });

            if(allAllowSchedule && !allIsOpen) {
                params.stepSchedule = '2';  
            }

            if(!allAllowSchedule && allIsOpen) {
                params.allowSchedule = 0;  
            }
    
            console.log(params);
            DeliveryTimeService
            .getItems({
                p: 1,
                rpp: null,
                query: null,
                params
            })
            .catch(error => { 
                console.log('Error: Product', error); 
                setLoadDeliveryTypes(false); 
             })
            .then(response => {
                if(isSuscribed) {
                    if(response && response.data) {
                        setDeliveryTimeTypes([...[{deliveryTypeId:'0', name: ''}],...response.data]);
                    } else {
                        setDeliveryTimeTypes([{deliveryTypeId:'0', name: ''}]);                      
                    }
                }
                setLoadDeliveryTypes(false);
            });
        }
    }, [loadDeliveryTypes]);

    useEffect(() => {
        if(deliveryTimeType && deliveryTimeType.deliveryTypeId == 2) {
            let params = {};
            params.getBy = 'fecha';

            let stores = shoppingCart?.products.map(item => item.store);
            let allIsOpen = stores?.every(item => {
                let isOpen = true;

                if(item.startTime && item.endTime) {
                    let storeDateNow = new Date();
                    let currentTime = storeDateNow.getHours() * 100 + storeDateNow.getMinutes();
                    let normalizedStartTime = time.normalizeTime(item.startTime);
                    let normalizedEndTime = time.normalizeTime(item.endTime);
                    isOpen = currentTime >= normalizedStartTime && currentTime < normalizedEndTime;        
                }

                return isOpen;
            });
            let allAllowSchedule = stores?.every(item => {
                return item.allowSchedule;
            });

            if(allAllowSchedule && !allIsOpen) {
                params.stepSchedule = '2';  
            }
            DeliveryTimeService
            .getItems({
                p: 1,
                rpp: null,
                query: null,
                params
            })
            .catch(error => { 
                console.log('Error: Product', error);  
             })
            .then(response => {
                if(isSuscribed) {
                    if(response && response.data) {
                        response.data.sort((a, b) => a.diff - b.diff);

                        setDates([...[{date:'', month: '', day: ''}],...response.data]);
                    }
                }
                
            });
        }

    }, [deliveryTimeType]);

    useEffect(() => {
        if(date) {
            let params = {};

            params.getBy = 'intervalo';
            params.fecha = date.date;
            console.log(params);
            DeliveryTimeService
            .getItems({
                p: 1,
                rpp: null,
                query: null,
                params
            })
            .catch(error => { 
                console.log('Error: Product', error);  
             })
            .then(response => {
                if(isSuscribed) {
                    if(response && response.data) {

                        setIntervals([...[{id:'0', interval:''}], ...sortIntervals(response.data)]);
                    }
                }
                
            });
        }

    }, [date]);

    const showAlert = (title, message) => {
        Alert
        .alert(
            title,
            message,
            [
                {text: 'OK'}
            ],
            {
                cancelable: false
            }
        ) 
    }
    const showWarningAlert = (message) => {
        showAlert('Alerta', message);
    }
    const showErrorAlert = (message) => {
        showAlert('Error', message);
    }

    const onSave = () => {
        const currentAddress = addresses.filter(item => item.isSelected)[0];
        const { productsSubtotal } = getProductsSubtotals(coupons, shoppingCart.products, 3600);
        const validateDeliveryTimeTypes = deliveryTimeTypes && deliveryTimeTypes.filter(item => {
            let storeDateNow = new Date();
            let stores = shoppingCart.products.filter(subitem => !+subitem.parentId).map(subitem => subitem.store);
            let allIsOpen = stores?.every(subitem => {
                let isOpen = true;
    
                if(subitem.startTime && subitem.endTime) {
                    let currentTime = storeDateNow.getHours() * 100 + storeDateNow.getMinutes();
                    let normalizedStartTime = time.normalizeTime(subitem.startTime);
                    let normalizedEndTime = time.normalizeTime(subitem.endTime);
                    isOpen = currentTime >= normalizedStartTime && currentTime < normalizedEndTime;        
                }
    
                return isOpen;
            });
    
            return (shoppingCart.products?.filter(subitem => !+subitem.parentId)?.reduce((carry, current) => carry + current.quantity, 0) || 0) > 8
                 || !allIsOpen ?  item.deliveryTypeId != 1 : true;
        });

        if(!currentAddress) {
            showWarningAlert('La dirección es requerida');
        } else if(!shoppingCart || !shoppingCart.products || shoppingCart.products < 1) {
            showWarningAlert('Al menos un producto es requerido');        
        } else if(validateDeliveryTimeTypes?.length <= 1) {
            showWarningAlert('No se pueden pedir más de 8 productos de supermercado y a la vez un producto de entrega express');
        } else if(!deliveryTimeType 
            || (deliveryTimeType.deliveryTypeId == '0') 
            || (deliveryTimeType.deliveryTypeId == 2 
                    && (!date || date.date == '0'
                    || !dateInterval || dateInterval.id == '0'))) {
            showWarningAlert('El tiempo de entrega es requerido');
        } else if(!paymentMethod || paymentMethod.id == '0') {
            showWarningAlert('El método de pago es requerido');         
        } else if(productsSubtotal < 10000) {
            showWarningAlert('El monto mínimo del pedido es de $10.000');
        } else {
            let couponsIds = null;

            if(coupons?.length > 0) {
                couponsIds = coupons.map(item => item.id);
            }

            OrderService
            .post({
                products: shoppingCart.products,
                brief: '',
                deliveryTimeId: dateInterval && dateInterval.id,
                couponsIds,
                addressId: currentAddress.id,
                paymentMethodId: paymentMethod.id
            })
            .catch(error => { 
                console.log('Error: Coupon', error);  
                showErrorAlert('Se ha producido un problema creando el pedido');
             })
            .then(response => {
                if(isSuscribed) {
                    if(response.error) {
                        //showErrorAlert(response.error);
                        showErrorAlert('Se ha producido un problema creando el pedido');
                    } else {
                        setCreatedOrderId(response.id);
                        checkForNewOrders();                      
                        setDeliveryTimeTypes(null);
                        setDates(null);
                        setIntervals(null);
                        setDeliveryTimeType(null);
                        setPaymentMethod(null);
                        setDate(null);
                        setDateInterval(null);
                        setCoupons(null);   
                        setLoadDeliveryTypes(false);
                        setIsCompleted(true);
                        cleanShoppingCart('local');
                    }
                }
                
            });
        }
    };
    const onSetDeliveryTimeType = (value) => {
        setDeliveryTimeType(value);
    }
    const onSetDate = (value) => {
        setDate(value);
    }
    const onSetDateInterval = (value) => {
        setDateInterval(value);
    };
    const onSetPaymentMethod = (value) => {
        setPaymentMethod(value);
    };
    const onSetCoupon = ({ value, storesIds }) => {
        if(value) {
            let params = {};
            params.tiendas =  storesIds.join(',');
    
            CouponService
            .getItem({
                pathParams: {
                    path: '{code}',
                    items: {
                        code: value
                    }
                },
                params
            })
            .catch(error => { 
                console.log('Error: Coupon', error);  
                showErrorAlert('No se ha podido validar el cupón');
             })
            .then(response => {
    
                if(isSuscribed) {
                    if(response.error) {
                        showErrorAlert(response.error);
                    } else {
                        let mutableCoupons = null;
                        if(coupons?.length > 0) {
                            mutableCoupons = [...coupons];
                            const couponIndex = mutableCoupons.findIndex(item => 
                                item.storesIds.some(stId => response.storesIds.includes(stId)));

                            if(couponIndex > -1) {
                                mutableCoupons[couponIndex] = response;
                            } else {
                                mutableCoupons.push(response);
                            }

                        } else {
                            mutableCoupons = [
                                response
                            ];
                        }

                        setCoupons(mutableCoupons);
                    }
                }
                
            });
        } else {
            /*
            let mutableCoupons =  [...coupons];
            mutableCoupons = mutableCoupons.filter(item => {
                return item.storesIds.some(stId => !storesIds.includes(stId))
            });
            */

            setCoupons(null);
        }

    };

    useEffect(() => {
        if(isSuscribed && !isCompleted) {
            if(shoppingCart && shoppingCart.products &&  shoppingCart.products.length < 1) {
                navigation.goBack();
            }
        }

    }, [shoppingCart]);

    const onCleanShoppingCart = () => {
        cleanShoppingCart();
    };

    const higherDistance = getHigherDistance(shoppingCart?.products?.filter(item => !+item.parentId)?.reduce((carry, current) => {
        const store = carry.length > 0 && carry.find(item => item.store?.id === current.store.id);

        if(!store) {
            carry.push(current.store);
        }

        return carry;
    }, []));

    const deliveryCost =  getDeliveryCost(3600, 4000, 1000, 900, higherDistance);

    if(isCompleted) {
        return (
            <SafeAreaView style={{
                flex: 1,
                backgroundColor: '#ECF0F1'
              }}> 
                <StatusBar backgroundColor='transparent' translucent={true}
                    barStyle='light-content'
                />
                <LinearGradient
                colors={['rgba(255,222,72,1)', 'rgba(249,22,116,1)']}
                style={{ padding: 15, alignItems: 'center', flex:1, justifyContent: 'center'}}>
                    <View 
                        style={{
                            height: 120,
                            aspectRatio: 1,
                            borderRadius: 100,
                            borderColor:'#ffffff',
                            borderWidth: 15,
                            justifyContent: 'center',
                            alignItems: 'center'
                        }}
                    >
                        <Icon
                        name="check"
                        size={80}
                        color="#ffffff"
                        />
                    </View>
                    <Text
                        style={{
                            fontSize: 40,
                            color: '#ffffff',
                            textAlign:'center'
                        }}
                    >
                        Su pedido ha sido procesado
                    </Text>
                    {
                    createdOrderId &&
                    <Text
                        style={{
                            fontSize: 40,
                            color: '#ffffff',
                            textAlign:'center'
                        }}
                    >
                        Código: {createdOrderId}
                    </Text>
                    }
                </LinearGradient> 
            </SafeAreaView>
        );
    } else {
        return (                
            <ShoppingCartTemplate
                onNavigateBack={() => {
                    navigation.goBack();
                }}
                hasBack={true}
                deliveryCost={deliveryCost}  
                onCleanShoppingCart={onCleanShoppingCart}
                onSetCoupon={onSetCoupon}
                onSetDateInterval={onSetDateInterval}
                onSetDeliveryTimeType={onSetDeliveryTimeType}
                onSetPaymentMethod={onSetPaymentMethod}
                onSetDate={onSetDate}
                intervals={intervals}
                dates={dates}
                deliveryTimeTypes={deliveryTimeTypes}
                onSave={onSave}
                products={shoppingCart ? shoppingCart.products: []} 
                dateInterval={dateInterval} 
                date={date} 
                deliveryTimeType={deliveryTimeType}  
                paymentMethod={paymentMethod}
                paymentMethods={paymentMethods}  
                coupons={coupons}
                isLoading={isLoading}
            />
        );
    }
}

export default ShoppingCart;
