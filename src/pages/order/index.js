import React, {useState, useEffect, useContext} from 'react';
import { OrderTemplate } from '_templates';
import { OrderService } from '_services';
import { usePaginationList , usePushNotification } from '_utils';


const Order = ({ navigation }) => {
    const [isSubscribed, setIsSubscribed] = useState(true);
    const [notification] = usePushNotification();
    const [orders, executeOrderAction, orderContext] = usePaginationList({ 
        rpp: 100,
        service: OrderService,
        params: {
            status: 'activo'
        }
    });
    const [oldOrders, executeOldOrderAction, oldOrderContext] = usePaginationList({ 
        rpp: 100,
        service: OrderService,
        params: {
            status: 'inactivo'
        }
    });

    useEffect(() => {
        setIsSubscribed(true);

        return () => setIsSubscribed(false);
    });

    useEffect(() => {
        const unsubscribe = navigation
                                 .addListener('blur', () => {
                                    executeOrderAction({action: 'CLEAR'});
                                    executeOldOrderAction({action: 'CLEAR'});
                                 });
 
         const unsubscribeFocus = navigation
                                     .addListener('focus', () => {
                                        executeOrderAction({action: 'INITIALIZE'});  
                                        executeOldOrderAction({action: 'INITIALIZE'});
                                     });
         return () => {
             unsubscribe();
             unsubscribeFocus();
         };
     }, [navigation]);

    const transferBetweenOrderTypes = (isInFromList, items, fromItems, executeFromAction, executeToAction, data) => {
       // console.log(items, 'initiating the function');
        if(isInFromList) {
            if(fromItems?.length > 0) {
                console.log('enter in isInFromList');

                let newOrders = [...fromItems];
                newOrders = newOrders.filter(item => item.id != data.id);
                executeFromAction({action: 'SET_ITEMS', value: newOrders});
            } 
        }

        if(!items || items.length < 1) {
          //  console.log(items, 'enter in line 62');

            executeToAction({action: 'SET_ITEMS', value: [data]});
        } else {
            //console.log(items, 'before convert');
            let newOrders = [...items];
            const orderIndex = newOrders.findIndex(item => item.id == data.id);

            if(orderIndex > -1) {
                //console.log(newOrders, 'olOrders index', data, 'index:' + orderIndex);
                newOrders[orderIndex] = data;
            } else {
               // console.log(newOrders, 'olOrders no index', data);
                newOrders.push(data);
            }

           // console.log(newOrders, 'olOrders');

            executeToAction({action: 'SET_ITEMS', value: newOrders});
        }     
    }


    useEffect(() => {
        if(notification) {
            let data = notification?.request?.content?.data;

            if(data?.type == 'order') {
                OrderService
                    .getItem(data.props.id)
                    .catch(e => console.log(e))
                    .then(response => {
                        if(!response.error) {
                            if(isSubscribed) {
                                const isInOrders = orders.some(item => item.id == response.id);
                                const isInOldOrders = oldOrders.some(item => item.id == response.id);

                                if([1, 2, 3, 4, 5].includes(response.status.id)) {
                                    transferBetweenOrderTypes(isInOldOrders, orders, oldOrders, executeOldOrderAction, executeOrderAction, response)
                                } else {
                                    transferBetweenOrderTypes(isInOrders, oldOrders, orders, executeOrderAction, executeOldOrderAction, response);
                                }
                            }                    
                        }
                    })
              }
        }
    }, [notification]);


    const onSelectOrder = (order) => {
        navigation.navigate('OrderDetail', {
            order
        });
    } 

    // console.log(oldOrders, 'data old');
    return (      
        <OrderTemplate
            onNavigateBack={() => {
                navigation.goBack();
            }}
            // TODO: remove isModalVisible
            isModalVisible={false}
            // TODO: remove selectedOrder prop
            selectedOrder={null}
            onSelectOrder={onSelectOrder}
            // TODO: remove onModalClose prop
            onModalClose={() => {}}
            hasBack={true} 
            orders={orders}
            oldOrders={oldOrders}
            onOrdersEndReached={() => executeOrderAction({action: 'NEXT_PAGE'}) }
            onOldOrdersEndReached={() => executeOldOrderAction({action: 'NEXT_PAGE'}) }
        />
    );
}

export default Order;
