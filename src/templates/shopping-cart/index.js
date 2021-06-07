import React, {useState, useEffect, useContext} from 'react';
import { KeyboardAvoidingView, Alert, FlatList, View, StatusBar, Text, TextInput, ImageBackground, TouchableOpacity, Keyboard, Platform} from 'react-native';
import { QuantityButton, HeaderBar } from '_molecules';
import { CustomPicker } from '_atoms';
import styles from './style';
import {Picker} from '@react-native-community/picker';
import {Button} from 'react-native-elements';
import Icon from 'react-native-vector-icons/FontAwesome';
import { AppContext, customRound, getProductsSubtotals, currencyFormat, time } from '_utils';
import { Image } from 'react-native-elements';

const ShoppingCartTemplate = (props) => {
    const [alertFired, setAlertFired] = useState(false);
    const { productsSubtotal, productTotalDiscount  } = getProductsSubtotals(props.coupons, props.products, props.deliveryCost);
    const subtotalNeeded = 10000 - (productsSubtotal);

    const getDeliveryTime = () => {
        let response = '0';

        if(props.deliveryTimeType) {
            if(totalProducts > 8){                
                response = props.deliveryTimeType.deliveryTypeId != 1 ? props.deliveryTimeType.deliveryTypeId : '0';
            } else {
                response = props.deliveryTimeType.deliveryTypeId;  
            }
        }

        const selected = displayDeliveryTimes && displayDeliveryTimes.filter(item => item.deliveryTypeId == response)[0];
        props.onSetDeliveryTimeType(selected);

        return response;
    }

    const totalProducts = props.products?.filter(subitem => !+subitem.parentId)?.reduce((carry, current) => {
        return carry + current.quantity;
    }, 0) || 0;
    const displayDeliveryTimes = props.deliveryTimeTypes && props.deliveryTimeTypes.filter(item => {
        let storeDateNow = new Date();
        let stores = props?.products.filter(subitem => !+subitem.parentId).map(subitem => subitem.store);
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

        return totalProducts > 8 || !allIsOpen ?  item.deliveryTypeId != 1 : true;
    });
    const displayDeliveryTime = getDeliveryTime();

    const productsByStore = props.products?.filter(subitem => !+subitem.parentId)?.reduce((carry, current) => {
        const store = carry.length > 0 && carry.find(item => item.store.id === current.store.id);
        const coupon = props.coupons?.find(item => item.storesIds.includes(current.storeId));

        if(store) {
            store.coupon = coupon;
            store.data.push(current);
        } else {
            carry.push({
                store: current.store,
                data: [current],
                coupon
            })
        }

        return carry;
    }, []) || [];

    useEffect(() => {
        if(displayDeliveryTimes?.length <= 1 && !alertFired) {
            Alert.
            alert(
                'Alerta',
                'No se pueden pedir más de 8 productos de supermercado y la vez un producto de entrega express',
                [
                    {
                        text: 'OK',
                        onPress: () => {
                          //  props.onNavigateBack();
                        }
                    }
                ],
                {
                    cancellable: false
                }
            );
            
            setAlertFired(true);
        }

        if(displayDeliveryTimes?.length > 1) {
            setAlertFired(false);
        }
        
    }, [displayDeliveryTimes]);


    //TODO: make a component of this
    /* Products List */
    const productsStoreComponents = productsByStore.map((item) => {
        return (
            <>
            <View
                style={[styles.sectionContainer, {
                    marginBottom: 20,
                    marginTop: 20
                }]}
            >
                <StoreHeader 
                    data={item.store}
                />
                <View
                    style={{
                        paddingHorizontal: 15
                    }}
                >
                    <ShoppingCartProductList 
                        items={item.data.filter(subitem => !+subitem.parentId)}
                    />
                </View>
            </View>
            </>
        );
    });

    const components = [
        /* Devlivery Mode, Payment method */
        (
            <View
                style={[styles.sectionContainer, {
                    marginBottom: 20,
                    marginTop: 20
                }]}
            >
                <View 
                style={{
                    flexDirection:'row'
                }}>
                    <View style={{
                        flex: 60,
                        justifyContent: 'center',
                    }}>
                        <Text>
                            Método de pago
                        </Text>
                    </View>
                    <CustomPicker
                        title="Elige tu método de pago"
                        useModalPicker={true}
                        //selectedValue={props.paymentMethod?.id}
                        useNative={true}
                        pickerContainerStyle={{
                            flex: 40,
                            justifyContent: 'center',
                            paddingHorizontal: 0
                        }}
                        items={props.paymentMethods}
                        onChangeItem={itemValue => {
                            const selected = props.paymentMethods.filter(item => item.id == itemValue)[0];
                            props.onSetPaymentMethod(selected);
                        }}
                        onConverter={(item) => {
                            return {
                                label: item.name,
                                value: item.id
                            }
                        }}
                    />
                </View>
                { displayDeliveryTimes &&
                <View style={{
                    flexDirection:'row'
                }}>
                    <View style={{
                        flex: 60,
                        justifyContent: 'center'
                    }}>
                        <Text>
                            Modo de entrega
                        </Text>
                    </View>
                    
                    <CustomPicker
                        title="Elige tu modo de entrega"
                        useModalPicker={true}
                        //selectedValue={displayDeliveryTime}
                        useNative={true}
                        pickerContainerStyle={{
                            flex: 40,
                            justifyContent: 'center',
                            paddingHorizontal: 0
                        }}
                        items={displayDeliveryTimes}
                        onChangeItem={itemValue => {
                            const selected = displayDeliveryTimes.filter(item => item.deliveryTypeId == itemValue)[0];
                            props.onSetDeliveryTimeType(selected);
                        }}
                        onConverter={(item) => {
                            return {
                                label: item.name,
                                value: item.deliveryTypeId
                            }
                        }}
                    />
                          
                </View>
                }
                { displayDeliveryTime == '2' && props.dates &&
                <View style={{
                    flexDirection:'row'
                }}>
                    <View style={{
                        flex: 60,
                        justifyContent: 'center'
                    }}>
                        <Text>
                            Fechas disponibles
                        </Text>
                    </View>
                    <CustomPicker
                        title="Elige el día que deseas recibir TuPedido"
                        useModalPicker={true}
                        //selectedValue={props.date ? props.date.date : ''}
                        useNative={true}
                        pickerContainerStyle={{
                            flex: 40,
                            justifyContent: 'center',
                            paddingHorizontal: 0
                        }}
                        items={props.dates}
                        onChangeItem={itemValue => {
                            const selected = props.dates.filter(item => item.date == itemValue)[0];
                            props.onSetDate(selected);
                        }}
                        onConverter={(item) => {
                            let dayOfWeek = '';

                            switch(item.date) {
                                case 1:
                                    dayOfWeek = 'Dom';
                                    break;
                                case 2:
                                    dayOfWeek = 'Lun';
                                    break;
                                case 3:
                                    dayOfWeek = 'Mar';
                                    break;
                                case 4:
                                    dayOfWeek = 'Mié';
                                    break;
                                case 5:
                                    dayOfWeek = 'Jue';
                                    break;
                                case 6:
                                    dayOfWeek = 'Vie';
                                    break;
                                case 7:
                                    dayOfWeek = 'Sáb';
                                    break;
                                default:
                                    break;
                            }

                            return {
                                label: dayOfWeek ? `${dayOfWeek} - ${item.day}/${item.month}`: '',
                                value: item.date
                            }
                        }}
                    />
                </View>
                } 
                { displayDeliveryTime == '2' && props.intervals &&
                <View style={{
                    flexDirection:'row'
                }}>
                    <View style={{
                        flex: 60,
                        justifyContent: 'center'
                    }}>
                        <Text>
                            Intervalos disponibles
                        </Text>
                    </View>
                    <CustomPicker
                        title="Elige la hora en la que deseas recibir TuPedido"
                        useModalPicker={true}
                        //selectedValue={props.dateInterval ? props.dateInterval.id: '0'}
                        useNative={true}
                        pickerContainerStyle={{
                            flex: 40,
                            justifyContent: 'center',
                            paddingHorizontal: 0
                        }}
                        items={props.intervals}
                        onChangeItem={itemValue => {
                            const selected = props.intervals.filter(item => item.id == itemValue)[0];
                            props.onSetDateInterval(selected);
                        }}
                        onConverter={(item) => {
                            return {
                                label: item.interval,
                                value: item.id
                            }
                        }}
                    />
                </View>
                } 
            </View>
        ),
        ...productsStoreComponents,
        (
            <View
                style={[styles.sectionContainer, {
                    marginBottom: 20,
                    marginTop: 20
                }]}
            >
                    <Button
                        title='Vaciar carrito'
                        containerStyle={{
                            flex:40,
                            height: 30, 
                            borderRadius: 10,
                        }}
                        buttonStyle={{
                            backgroundColor:'rgba(249,22,116,1)',
                            padding:0,
                            height: '100%'
                        }}
                        titleStyle={{
                            fontSize: 15
                        }}
                        
                        onPress={ () => {
                            Alert.
                                alert(
                                    'Alerta',
                                    '¿Desea vaciar el carrito de compras?',
                                    [
                                        {
                                            text: 'Sí',
                                            onPress: () => {
                                                props.onCleanShoppingCart();
                                            }
                                        },
                                        {
                                            text: 'No'
                                        }
                                    ],
                                    {
                                        cancellable: false
                                    }
                                )
                        } }       
                    />
            </View>
        ),
        /** Bill Detail */
        (
            <View
                style={styles.sectionContainer}
            >
                <BillDetail 
                    products={props.products}
                    tax={0}
                    deliveryCost={props.deliveryCost}
                    coupons={props.coupons}
                />
            </View>
        )
    ];

    /*
    if(totalProducts > 8) { 
        setAlertFired(true);
        Alert.
        alert(
            'Alerta',
            'No se pueden pedir más de 8 productos de supermercado y la vez un producto de entrega express',
            [
                {
                    text: 'OK',
                    onPress: () => {
                        props.onNavigateBack();
                    }
                }
            ],
            {
                cancellable: false
            }
        );
    } else {
        setAlertFired(false);
    }
    */

    return (
        <KeyboardAvoidingView style={styles.container} 
        behavior={Platform.OS == "ios" ? "padding" : "height"}
        >
        <StatusBar 
            backgroundColor='rgba(249,22,116,1)' 
            translucent={true} 
            barStyle={Platform.OS == "ios" ? 'dark-content' : 'light-content'}
            />
            {/* 
                Header
            */}
            <HeaderBar  hasShoppingCart={false}  addresses={[]} hasBack={props.hasBack} onNavigateBack={props.onNavigateBack} />
            {
                props.isLoading &&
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
            }
            {
                !props.isLoading &&
                <>
                    {
                        subtotalNeeded > 0 &&
                        <Text style={{
                            backgroundColor:'red',
                            color: '#ffffff',
                            textAlign: 'center'
                        }}> 
                            Te faltan {currencyFormat(subtotalNeeded)} para el pedido mínimo
                        </Text>
                    }

                    <FlatList 
                        data={components}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={({item}) => item}
                        ItemSeparatorComponent={() => <VerticalSeparator/>}
                    />
                    <View
                        style={[styles.sectionContainer]}
                    >
                        <CouponCode
                            coupon ={props.coupons?.length > 0 ? props.coupons[0] : null}
                            style={{marginBottom:10,marginTop:5}}
                            onSetValue={(couponCode) => {
                                props.onSetCoupon({
                                    value: couponCode,
                                    storesIds: productsByStore.map(pbs => pbs.store.id)
                                });
                            }}
                        />  
                    </View>
                    <View
                        style={[styles.sectionContainer, {
                                paddingRight: 0,
                                paddingLeft: 0,
                        }]}
                    >
                        <TopRoundedCard
                            isEnable={subtotalNeeded <= 0}
                            buttonText="Continuar"
                            onPress={() => {
                                if(subtotalNeeded <= 0) {
                                    props.onSave();
                                }
                            }}
                        />
                    </View>
                
                </>
            }
        </KeyboardAvoidingView>
    );
};
const TopRoundedCard = (props) => {
    return (
        <View style={{
                backgroundColor: "#FFFFFF",
                borderTopRightRadius: 20,
                borderTopLeftRadius: 20,
                padding: 15,
                width: "100%",
                borderWidth: 1,
                borderColor: "#a3a3a3",
                elevation: 50,
        }}>
            <Button 
                    raised
                    title={ props.buttonText }
                    onPress={ props.onPress }
                    containerStyle= { {
                        width: "100%",
                        alignSelf: "center",
                        flexBasis: "auto",
                        borderRadius: 10,
                        height: 30
                    } }
                    titleStyle={{
                        fontSize:15
                    }}
                    buttonStyle= { {
                        padding: 0,
                        height: '100%',
                        backgroundColor: props.isEnable ? "rgba(249,22,116,1)" : '#919191'
                    } }
                />
            <View style={{
                width: "25%",
                alignSelf: "center",
                flexBasis: "auto",
                height: 5,
                backgroundColor: '#000',
                marginTop: 10,
                borderRadius: 50
            }}></View>
        </View>
    );
}

const VerticalSeparator = (props) => {
    const backgroundColor = `rgba(0,0,0,${props.opacity || 1})`;

    return (
        <View style={[{
            height: 1,
            width: '100%',
            backgroundColor: backgroundColor
        },props.style]}></View>
    );
}

const CouponCode = (props) => {
    const [value, setValue] =  useState("");

    return (
        <View>
            {
                /*
                <Text style={{fontSize: 15, marginBottom:10, fontWeight: '500'}}>Cupon de descuento</Text>            
                */
            }
            <View style={[{
            flexDirection: 'row'
        },props.style]}>
            {
                !props.coupon && 
                <View style={{
                    borderStyle: 'dashed',
                    borderColor: '#919191',
                    borderWidth: 1,
                    borderRadius: 10,
                    height: 30,  
                    marginRight: 10,          
                    flex: 60
                }}>
                    <TextInput
                        placeholder="Ingrese cupón"
                        editable={!props.coupon} 
                        value={value}
                        onChangeText={setValue}
                        style={{
                            height: '100%',
                            paddingLeft: 15,
                            paddingRight: 15
                        }}       
                    />
                </View>
            }
            {
                !props.coupon &&
                <Button 
                    title='Aplicar'
                    containerStyle={{
                        flex:40,
                        height: 30, 
                        borderRadius: 10,
                        justifyContent: 'center'
                    }}
                    buttonStyle={{
                        backgroundColor:'#919191',
                        justifyContent: 'center',
                        padding: 0,
                        height: '100%'
                    }}
                    titleStyle={{
                        fontSize: 15
                    }} 
                    onPress={() => {
                        props.onSetValue(value);
                    }}
                />
            }
            {
                props.coupon &&
                <Button 
                    title='Remover'
                    containerStyle={{
                        flex:1,
                        height: 30, 
                        borderRadius: 10,
                        justifyContent: 'center'
                    }}
                    buttonStyle={{
                        backgroundColor:'#919191',
                        justifyContent: 'center',
                        padding: 0,
                        height: '100%'
                    }}
                    titleStyle={{
                        fontSize: 15
                    }} 
                    onPress={() => {
                        setValue("");
                        props.onSetValue("");
                    }}
                />
            }
        </View>
    
        </View>
    )
}

const BriefBillDetail = (props) => {
    const { productsSubtotal, productsDeliveryCost, productTotalDiscount } = getProductsSubtotals(props.coupon ? [props.coupon] : null, props.products, props.deliveryCost);
    const subtotalWithDiscount = productsSubtotal - productTotalDiscount;
    const totalTax = customRound((((subtotalWithDiscount + productsDeliveryCost) * props.tax) / 100));
    const total = subtotalWithDiscount + productsDeliveryCost + totalTax;

    let discountLine = null;

    if(productTotalDiscount && productTotalDiscount > 0 ) {
        discountLine = (
            <View style={{ marginBottom:5, flexDirection:'row', justifyContent:'space-between', paddingHorizontal: 15}}>
               <Text>
                   Descuento de cupón
               </Text>
               <Text>
                   {currencyFormat(productTotalDiscount)}
               </Text>
            </View> 
        );
    }
    
    return (
        <View>
            <Text style={{fontSize: 15, marginBottom:10}}>Detalles cuenta</Text>
            {
            /*
            <View style={{ marginBottom:5, flexDirection:'row', justifyContent:'space-between', paddingHorizontal: 15}}>
               <Text>
                   Valor pedido
               </Text>
               <Text>
                   {currencyFormat(productsSubtotal)}
               </Text>
            </View> 
            {discountLine}
            */
            }
            <View style={{ marginBottom:5, flexDirection:'row', justifyContent:'space-between', paddingHorizontal: 15}}>
               <Text>
                   Total
               </Text>
               <Text>
                   {currencyFormat(total)}
               </Text>
            </View>
        </View>
    );
} 

const BillDetail = (props) => {
    const { productsSubtotal, productsDeliveryCost, productTotalDiscount } = getProductsSubtotals(props.coupons, props.products, props.deliveryCost);
    const subtotalWithDiscount = productsSubtotal - productTotalDiscount;
    const totalTax = customRound((((subtotalWithDiscount + productsDeliveryCost) * props.tax) / 100));
    const total = subtotalWithDiscount + productsDeliveryCost + totalTax;

    let discountLine = null;

    if(productTotalDiscount && productTotalDiscount > 0 ) {
        discountLine = (
            <View style={{ marginBottom:5, flexDirection:'row', justifyContent:'space-between', paddingHorizontal: 15}}>
               <Text>
                   Descuento de cupón
               </Text>
               <Text>
                   {currencyFormat(productTotalDiscount)}
               </Text>
            </View> 
        );
    }
    
    return (
        <View>
            <Text style={{fontSize: 15, marginBottom:10}}>Detalle cuenta</Text>
            <View style={{ marginBottom:5, flexDirection:'row', justifyContent:'space-between', paddingHorizontal: 15}}>
               <Text>
                   Valor pedido
               </Text>
               <Text>
                   {currencyFormat(productsSubtotal)}
               </Text>
            </View> 
            {
               totalTax > 0 && 
               (
                <View style={{ marginBottom:5, flexDirection:'row', justifyContent:'space-between', paddingHorizontal: 15}}>
                <Text>
                        Impuestos
                    </Text>
                    <Text>
                        {currencyFormat(totalTax)}
                    </Text>
                </View> 
               )               
            }

            <View style={{ marginBottom:5, flexDirection:'row', justifyContent:'space-between', paddingHorizontal: 15}}>
               <Text>
                   Domicilio
               </Text>
               <Text
               >
                   {currencyFormat(productsDeliveryCost)}
               </Text>
            </View>
            {discountLine}
            <View style={{ marginBottom:5, flexDirection:'row', justifyContent:'space-between', paddingHorizontal: 15}}>
               <Text>
                   Total
               </Text>
               <Text>
                   {currencyFormat(total)}
               </Text>
            </View>
        </View>
    );
}

const ShoppingCartProductList = (props) => {
    return (
        <FlatList
            keyExtractor={(item, index) => index.toString()}
            data={props.items}  
            renderItem={({item}) => <ShoppingCartProductListItem {...item}/>}
            ItemSeparatorComponent= {() => <VerticalSeparator opacity={0.3}/>}
        />
    );
};

const ShoppingCartProductListItem = (props) => {
    const { removeShoppingCartProducts, addShoppingCartProducts, shoppingCart } = useContext(AppContext);
    const [quantity, setQuantity] = useState(0);
    let promotions = props.promotions;
    let subtotal = props.price;
    let promotionDescription = null;
    let totalPrice = 0;
    let extraPrice = shoppingCart?.products?.filter(item => item.parentId == props.id)?.reduce((carry, current) => carry + current.price * current.quantity, 0);

    const onSetCount = (value) => {
        let extras = shoppingCart?.products?.filter(item => item.parentId == props.id);

        if(value > quantity) {
            
            let toAdd = [{
                ...props,
                quantity: value
            }];

            extras?.forEach(item => {
                toAdd.push({
                    price: item.price,
                    id: item.id,
                    parentId: item.parentId,
                    quantity: value
                });
            });

            addShoppingCartProducts({
                products: toAdd,
                quantity: value
            });
        }
        if(value < quantity) {
            let toAdd = [{
                ...props,
                quantity: value
            }];

            extras?.forEach(item => {
                toAdd.push({
                    price: item.price,
                    id: item.id,
                    parentId: item.parentId,
                    quantity: value
                });
            });

            removeShoppingCartProducts({
                products: toAdd,
                quantity: value
            });
        }
    }
    useEffect(() => {
        if(shoppingCart?.products?.length) {
            const shoppingCartProduct = shoppingCart.products.filter(item => item.id == props.id)[0];

            if(shoppingCartProduct) {
                setQuantity(shoppingCartProduct.quantity);
            } else {
                setQuantity(0);               
            }
        } else {
            setQuantity(0);
        }
    });

    promotions?.forEach(promotion => {
        if(promotion) {
            let amount = 0;
            let toDrop = 0;
    
            if(promotion.type == 1) {
                // validate that subtotal don't down under 0
                amount = promotion.amount <= 100 ? promotion.amount : 100;
    
                toDrop = props.price * ((amount / 100));
                promotionDescription = promotion.description || `${amount}% de oferta`;
            }
    
            if(promotion.type == 2) {
                amount = promotion.amount <= props.price ? promotion.amount : props.price;
    
                toDrop = amount;
                promotionDescription = promotion.description || `${currencyFormat(amount)} de descuento`;
            }
    
            if(promotion.type == 3) {
                promotionDescription = promotion.description || 'Envío gratis';
            }

            subtotal -= toDrop;
        }
    });

    subtotal = subtotal < 0 ? 0 : subtotal;

    totalPrice = customRound(subtotal) * quantity;

    return (
        <View style={{
            flex: 1,
            flexDirection: 'row',
            paddingTop: 15,
            paddingBottom: 15
        }}>
            <View style={{
                flex: 40
            }}>
                    <Text 
                    numberOfLines={3}
                    style={{
                        fontWeight: 'bold',
                        fontSize: 16
                    }}>
                        {props.name}
                    </Text>
                    <Text 
                    numberOfLines={2}
                    style={{
                        opacity: 0.5,
                        fontSize: 12
                    }}>
                        {props.description}
                    </Text>
                    {
                        promotionDescription && 
                        <View style={{
                            flexDirection: 'row',
                            backgroundColor: 'rgba(249,22,116,0.5)',
                            minWidth: 100,
                            maxWidth: 120,
                            height: 40,
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: 10,
                            borderStyle: 'dashed',
                            borderWidth: 1,
                            borderColor: 'rgba(249,22,116,1)',
                            marginTop: 25
                        }}>
                            <Text style={
                                    {
                                        fontSize: 16,
                                        textAlign: 'center',
                                        alignSelf:'center'
                                    }
                                }>
                                    {promotionDescription}
                            </Text>
                        </View>
                    }
            </View>
            <View style={{
                flex: 20,
                paddingLeft: 15,
                paddingRight: 15,
                justifyContent: 'center'
            }}>
                <QuantityButton 
                borderStyle={'solid'}
                onSetCount={onSetCount} 
                count={quantity}
                 width='100%' />
            </View>
            <View style={{
                flex: 40
            }}>
                <View style={{height:40, justifyContent: 'center', alignItems:'flex-end'}}>
                <Text style={{
                    fontWeight: 'bold',
                    fontSize: 16
                }}> 
                   {currencyFormat(totalPrice)}
                </Text>
                {
                    extraPrice > 0 && 
                    <Text
                        style={{
                            color: '#a3a3a3',
                            fontSize: 12
                        }}
                    >
                        + {currencyFormat(extraPrice)}
                    </Text>   
                }
                </View>
                <View style={{flex: 1 , justifyContent: 'flex-end', alignItems:'flex-end'}}>
                    <Button
                        icon={
                            <Icon
                            name="trash"
                            size={20}
                            color="rgba(249,22,116,1)"
                            />
                        }
                        
                        onPress={ () => {
                            Alert.
                                alert(
                                    'Alerta',
                                    '¿Desea remover el producto del carrito de compras?',
                                    [
                                        {
                                            text: 'Sí',
                                            onPress: () => {
                                                onSetCount(0);
                                            }
                                        },
                                        {
                                            text: 'No'
                                        }
                                    ],
                                    {
                                        cancellable: false
                                    }
                                )
                        } }
                        containerStyle= {  {
                        } }
                        buttonStyle= {  {
                            backgroundColor: "transparent"
                        } }        
                    />
                </View>
            </View>
        </View>
    );
};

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

export default ShoppingCartTemplate;