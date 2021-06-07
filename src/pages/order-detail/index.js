import React, {useState, useEffect, useContext} from 'react';
import { OrderDetailTemplate } from '_templates';
import { OrderService } from '_services';
import { usePushNotification } from '_utils';
import IO from 'socket.io-client';


const OrderDetail = ({ route, navigation }) => {
    const [notification] = usePushNotification();
    const [subscribed, setSubscribed] = useState(true);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [order, setOrder] = useState(null);
    const orderId = route.params.orderId;


    useEffect(() => {
        const unsubscribe = navigation
                                 .addListener('blur', () => {
                                     setSubscribed(false);
                                     setOrder(null);
                                 });
 
         const unsubscribeFocus = navigation
                                     .addListener('focus', () => {      
                                        setSubscribed(true);
                                     });
         return () => {
             unsubscribe();
             unsubscribeFocus();
         };
     }, [route.params, navigation]);

    useEffect(() => {
        let socket = null;
        
        if(order && [3,4,5].includes(+order.statusId)) {
            socket = IO(`https://tupedido-a6a95.uc.r.appspot.com?orderId=${order.id}`);     
            
            socket.on('order-coords', function(data) {
                console.log(data);
                if(data) {
                    let newOrder = null;
                    if(order?.deliveryMan) {
                        newOrder = {
                            ...order,
                            deliveryMan: {
                                ...order.deliveryMan,
                                latitude: data.latitude,
                                longitude: data.longitude
                            }
                        }
                    } else {
                        newOrder = {
                            ...order,
                            deliveryMan: {
                                latitude: data.latitude,
                                longitude: data.longitude
                            }
                        }            
                    }
    
                    setOrder(newOrder);
                }
            });
        }

        return () => {
            if(socket) {
                socket.emit('disconnect', () => {});
                socket.off();
            }
        }
    });



    /*
    useEffect(() => {
        setSubscribed(true);

        return () =>  { 
            setSubscribed(false);   
        }
    });
    */

    useEffect(() => {
        setSubscribed(true);
        if(notification) {
            let data = notification?.request?.content?.data;

            if(data?.type == 'order') {
                OrderService
                    .getItem(data.props.id)
                    .catch(e => console.log(e))
                    .then(response => {
                        if(!response.error) {
                            if(subscribed) {
                                if([1,2,3,4,5].includes(+response.statusId)) {
                                    setOrder(response);
                                } else {
                                    navigation.navigate('Inicio');
                                }
                            }                    
                        }
                    })
              }
        }
    }, [notification]);


    useEffect(() => {
        if(!route.params.order) {
            console.log(orderId);
            OrderService
                .getItem(orderId)
                .catch(e => console.log(e))
                .then(response => {
                    if(response) {
                        if(subscribed) {
                            setOrder(response);
                        }                    
                    }
                });
        } else {
            if(subscribed) {
                OrderService
                .getItem(route.params.order.id)
                .catch(e => console.log(e))
                .then(response => {
                    if(response) {
                        if(subscribed) {
                            setOrder(response);
                        }                    
                    }
                });
            }
        }
    }, [route.params.order, route.params.orderId, subscribed]);


    const onModalDisplay = () => {
        setIsModalVisible(true);
    };

    const onModalClose = () => {
        setIsModalVisible(false);
    };

    const onOpenChat = () => {
        if(order.chatroomId) {
            navigation.navigate('Chatroom', {
                chatroomId: order.chatroomId,
                title: 'Chat pedido'
            });
        }
    }


    return (      
        <OrderDetailTemplate
            onOpenChat={onOpenChat}
            onNavigateBack={() => {
                navigation.goBack();
            }}
            isModalVisible={isModalVisible}
           // selectedOrder={selectedOrder}
           onModalDisplay={onModalDisplay}
            onModalClose={onModalClose}
            hasBack={true}
            order={order} 
           // orders={ordersState && ordersState.filter(item => item.statusId > 0)}
           // oldOrders={oldOrdersState}
        />
    );
}

export default OrderDetail;
