import React, { useState, useEffect } from 'react'; 
import { View, StatusBar, Alert, Dimensions, Pressable, Platform, ActivityIndicator, FlatList  } from 'react-native';
import CircleButton from '_atoms/circle-button/index';
import HeaderButton from '_atoms/header-button/index';
import TopRoundedView from '_atoms/top-rounded-view/index';
import Icon from '_atoms/icon/index';
import Heading from '_atoms/heading/index';
import CircleNumber from '_atoms/circle-number/index';
import Button from '_atoms/button/index';
import Small from '_atoms/small/index';
import Sheet from '_atoms/sheet/index';
import RouteList from '_atoms/route-draggable-list/index';
import Dialog from "react-native-dialog";
import Services from '_services/catalog';
import IssuesComponent from '_pages/issue';
import isValueEmpty from '_utils/is-value-empty/index';

const formatNumber = (number, template = "000") => {
    const stringNumber = number.toString();
    return template.substr(0, template.length - stringNumber.length) + stringNumber;
}

const PromptComponent = (props) => {
    const [text, setText] = useState('');
  
    return (
      <View>
        <Dialog.Container visible={props.visible}>
          <Dialog.Title>{props.title}</Dialog.Title>
          <Dialog.Description>
            { props.description}
          </Dialog.Description>
          <Dialog.Input onChangeText={(text) => setText(text)} value={text} keyboardType='numeric' />
          <Dialog.Button label="Cancelar" onPress={props.onCancel} />
          <Dialog.Button label="Guardar" onPress={() => {
              setText('');
              props.onSave(text);
          }} />
        </Dialog.Container>
    </View>
    )
}


const HeaderActionButton = (props) => {
    return (
        <CircleButton
            icon={props.issueOpen ? "up" :"left"}
            onPress={props.issueOpen ? props.onCloseIssue : (props.onPress ? props.onPress : props.onBack) } 
            size={40}
        />
    )
}

const TopContent = (props) => {
    const selectedRoute = props.selectedRoute;

    return (
        <>
            {
                props.issueOpen && (
                        <IssuesComponent
                            {...props}
                            onSelectIssue={props.onSelectIssue}
                            onCloseIssue={props.onCloseIssue}
                            issues={props.issues} 
                        />
                )
            }
            {
                !props.issueOpen && selectedRoute && (
                    <>
                        <Heading
                            customStyle={`
                                margin-top: auto;
                            `}
                            size={3}
                            regular
                            center
                        >
                            <Heading size={3} black center>CÓDIGO: </Heading> { selectedRoute.userCode || 'N/A' }
                        </Heading>
                        <Small
                            size={2}
                            regular
                            center
                        >
                            <Small size={2} bold center>Nombre:</Small> { selectedRoute.name }
                        </Small>

                        <Small
                            size={2}
                            regular
                            center
                        >
                            <Small size={2} bold center>Dirección:</Small> { selectedRoute.address }
                        </Small>
                    </>
                )
            }
            {
                !props.issueOpen &&  !selectedRoute && (
                    <>
                        <Heading
                            customStyle={`
                                margin-top: auto;
                            `}
                            size={3}
                            black
                            center
                        >
                            MIS PEDIDOS
                        </Heading>
                    </>       
                )
            }
        </>
    )
}

const BottomContent = (props) => {
    const window = Dimensions.get('window');
    const width = window.width;
    const selectedRoute = props.selectedRoute;
    const onPress = props.onPress;
    const onView = props.onView;
    const onChangePosition = props.onChangePosition;
    const sortedItems = props.sortedItems;

    return (
        <View
            style={{
                justifyContent: 'center',
                alignItems: 'center',
                paddingHorizontal: selectedRoute ? 0 : 15,
               
            }}
        >         
            {
                !selectedRoute && sortedItems && (
                    <RouteList
                        onChangePosition={onChangePosition}
                        onPress={onPress}
                        onView={onView}
                        items={sortedItems}
                    />
                )
            }            
        </View>
    );
}

const MemoizedBottomContent = React.memo(BottomContent, (prev, next) => {
    if(next.selectedRoute) {
        if(prev.selectedRoute == next.selectedRoute) {
            if(prev.selectedRoute.status == next.selectedRoute.status) {
                    if(prev.orderIsChangingStatus == next.orderIsChangingStatus) {
                        // Not re render
                        return true;   
                    }
            }
        }
    } else {
        if(prev.selectedRoute) {
            // Re render
            return false;
        }

    }


    // Re render
    return false;
});

const ActionBar = (props) => {
    return (
        <View
            style={{
                flexDirection: 'row',
                alignItems: 'center'
            }}
        >
            {
                (props.orders?.findIndex(order => order.status == 4 && isValueEmpty(order.incidences)) > -1) && 
                (
                    <HeaderButton
                        onPress={props.issueOpen ? props.onCloseIssue : props.onOpenIssue}
                        customStyle={`
                            margin-right: auto;
                        `} 
                        type={props.issueOpen ? "close" : "add" }
                        text="novedad"
                    />
                )
            }


            <Pressable
                onPress={props.onOpenMenu}
                style={{
                    marginLeft: 'auto'
                }}
            >
            <Icon 
                icon="ellipsis"
                height={20}
                width={20}
            />
            </Pressable>
        </View>   
    );
}

const useConfig = (props) => {
    const issueOpen = props.issueOpen;
    const setIssueOpen = props.setIssueOpen;
    const setScreen = props.setScreen;
    const setPrevScreen = props.setPrevScreen;
    const screen = props.screen;
    const prevScreen = props.prevScreen;


    const selectedRoute = props.selectedRoute;
    const setSelectedRoute = props.setSelectedRoute;
    const selectedItem = props.selectedItem;
    const setSelectedItem = props.setSelectedItem;
    const isDialogVisible = props.isDialogVisible;
    const setisDialogVisible = props.setisDialogVisible;

    const issues = props.issues;
    const setIssues = props.setIssues;
    const orders = props.orders;
    const setOrders = props.setOrders;


    const onGetIncidenceTypes = async (parentId = null) => {
        try {
            props.setIsIssuesLoading(true);
            const incideTypeResponse = await Services.onGetIncidenceTypes({
                params: {
                    parentId
                }
            });
    
            if(incideTypeResponse.error) {
                props.setIsIssuesLoading(false);
                Services.alert.error(incideTypeResponse.error);
                return;
            }

         
            setIssues(incideTypeResponse.data);
            props.setIsIssuesLoading(false);
        } catch(error) {
            props.setIsIssuesLoading(false);
            console.log(error);
            Services.alert.error('¡Ups! error de servidor, por favor contacte a soporte.');
        }
    };

    const onInit = async () => {
        try {
            setSelectedRoute(null);
            setSelectedItem(null);
            
            props.setBottomContentIsLoading(true);
            const orderResponse = await Services.onGetOrders();

            if(orderResponse.error) {
                props.setBottomContentIsLoading(false);
                Services.alert.error(orderResponse.error);
                return;
            }
    
            setOrders(orderResponse.data);
            props.setBottomContentIsLoading(false);
        } catch(error) {
            props.setBottomContentIsLoading(false);
            console.log(error);
            Services.alert.error('¡Ups! error de servidor, por favor contacte a soporte.');
        }
    }

    const onChangeStatus = async (order, newStatus) => {
        try {
            props.setOrderIsChangingStatus(true);
            const changeStatusResponse = await Services.onChangeOrderStatus({
                body: {
                    statusId: newStatus
                }
            }, order.id);
    
            if(changeStatusResponse.error) {
                props.setOrderIsChangingStatus(false);
                Services.alert.error(changeStatusResponse.error);
                return;
            }
    
            setOrders(orders.map(subOrder => {
                if(subOrder.id == order.id) {
                    subOrder.status = newStatus;
                    return subOrder;
                } else {
                    return subOrder;
                }
            }));
            setSelectedRoute({
                ...order,
                status: newStatus
            });
            props.setOrderIsChangingStatus(false);
        } catch(error) {
            props.setOrderIsChangingStatus(false);
            console.log(error);
            Services.alert.error('¡Ups! error de servidor, por favor contacte a soporte.');
        }

    };

    useEffect(() => {
        if(props.isActive) {
            onInit().then();
        }
    }, [props.isActive]);

    const onOpenIssue = () => {
        setIssueOpen(true);
    };

    const onCloseIssue = () => {
        setIssueOpen(false);
    };

    const onChat = () => {
        setSelectedRoute(null);
        setSelectedItem(null);
        setOrders(null);
        setPrevScreen('route');
        setScreen('chat');
    };

    const onBack = () => {
        setSelectedRoute(null);
        setSelectedItem(null);
        setOrders(null);
        setScreen('home');
    };

    useEffect(() => {
        if(issueOpen) {
            onGetIncidenceTypes();
        } else {
            setIssues(null);
        }
    }, [issueOpen]);  




    const sortedItems = orders?.sort((a, b) => a.order - b.order);
    // const sortedItems = orders;
 
    const onPress = (item) => {
      props.setOrderChatroom(item);
      setPrevScreen('route');
      setScreen('chat')
    }

    const onView = (item, index) => {
       setSelectedRoute({ ...item, displayOrder: index } );
       setPrevScreen('route');
       setScreen('route-detail');
    }

    const onChangePosition = (item, newPosition) => {
        console.log(item, newPosition);
        const oldPosition = item.order;
        const newItems = [];

        Services.onChangeOrderPosition({
            body: {
                id: item.id,
                position: newPosition
            }
        })
        .then((orderPositionResponse) => { return true; })
        .catch((err) => console.log(err));

        sortedItems.forEach((sortedItem, sortedItemIndex) => {
            if(sortedItem.id == item.id) {
              newItems.push({
                ...sortedItem,
                order: +newPosition
              });
            } else {
              if(newPosition >= sortedItem.order && sortedItem.order > oldPosition) {
                newItems.push({
                  ...sortedItem,
                  order: sortedItem.order - 1
                });
              } else if(newPosition <= sortedItem.order && sortedItem.order < oldPosition) {
                newItems.push({
                  ...sortedItem,
                  order: sortedItem.order + 1
                });
              } else {
                newItems.push({
                    ...sortedItem
                });
              }
            }
        });
    
        setOrders(newItems);
        setSelectedItem(null);

        if(selectedRoute) {
            setSelectedRoute({
                ...selectedRoute,
                order: +newPosition
            });
        }
    }

    const onSave = (text) => {
        if(!Number.isNaN(text) && Number.isInteger(+text) && text > 0 && text <= orders.length ) {
            onChangePosition(selectedItem, orders[text].order);
            setisDialogVisible(false);
        } else {
            Alert.alert('Necesitar ingresar un posición válida');
        }
    }

    const onCancel = () => setisDialogVisible(false);

    return {
        bottomFadeOut: !selectedRoute,
        prompt: (
            <PromptComponent
                onCancel={onCancel}
                onSave={onSave}
                visible={isDialogVisible}
                title="Alerta"
                description="Ingrese la nueva posición"
            />
        ),
        actionButton: null,
        topContent: (
            <TopContent 
                selectedRoute={selectedRoute}
                onSelectIssue={onGetIncidenceTypes}     
                issues={issues}
                {...props}
            />
        ),
        bottomContent: props.bottomContentIsLoading ? (
            <View
                style={{
                    width: '100%',
                    height: '100%',
                    justifyContent: 'center',
                    alignItems: 'center',
                }}
            >
                <ActivityIndicator 
                    size="large"
                    animating={true}
                    color="#73cd28"
                />
            </View>
        ) : (
            <BottomContent       
                {...props} 
                onChangePosition={onChangePosition}
                onPress={onPress}
                onView={onView}
                onChangeStatus={onChangeStatus}
                sortedItems={sortedItems}
                selectedRoute={selectedRoute}
            />
        ),
        actionBar: (
            <ActionBar 
                {...props}
                onChat={onChat}
                onOpenIssue={onOpenIssue}
                onCloseIssue={onCloseIssue}
            />
        ),
        headerActionButton: props.issueOpen ? (
            <HeaderActionButton
                onBack={onBack}
                onCloseIssue={onCloseIssue}
                {...props}
            />
        ) : null,
        
        expanded: props.issueOpen ? true : false,
        backgroundColor: null,
        headerExpandedType: props.issueOpen ? "full" : "middle"
    }
}

export default useConfig;