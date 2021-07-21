import React, { useState, useEffect } from 'react'; 
import { View, StatusBar, Alert, Dimensions, Pressable, Platform, ActivityIndicator, FlatList  } from 'react-native';
import CircleButton from '_atoms/circle-button/index';
import HeaderButton from '_atoms/header-button/index';
import Icon from '_atoms/icon/index';
import Heading from '_atoms/heading/index';
import CircleNumber from '_atoms/circle-number/index';
import Button from '_atoms/button/index';
import Small from '_atoms/small/index';
import Sheet from '_atoms/sheet/index';
import Dialog from "react-native-dialog";
import Services from '_services/catalog';
import IssuesComponent from '_pages/issue';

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
        </>
    )
}

const BottomContent = (props) => {
    const window = Dimensions.get('window');
    const width = window.width;
    const selectedRoute = props.selectedRoute;
    const onPress = props.onPress;

    const viewItems = selectedRoute ? [
        (
            <View
                style={{
                    flexDirection: 'row',
                    alignItems: 'center'
                }}
            >
                <Small
                    size={1}
                    bold
                    customStyle={`
                        margin-right: 5px;
                    `}
                >
                    Posición
                </Small>
                <CircleNumber 
                    size={25}
                    number={formatNumber(selectedRoute?.displayOrder || 0)}
                />
                <Small
                    onPress={() => onPress(selectedRoute)}
                    color="#ffa600"
                    size={3}
                    bold
                    customStyle={`
                        margin-left: auto;
                        text-decoration: underline;
                    `}
                >
                    CAMBIAR POSICIÓN
                </Small>
            </View>   
        ),
        (
            <View
                style={{
                    flexDirection: 'row',
                    alignItems: 'center'
                }}
            >
            <Small
                    size={1}
                    medium
                    customStyle={`
                        margin-right: 5px;
                    `}
                >
                    <Small bold size={1}>Estado:</Small> { selectedRoute.status == 2 ? 'Inactivo' : 
                                                            selectedRoute.status == 1 ? 'Activo' :
                                                            selectedRoute.status == 4 ? 'En proceso' :
                                                            selectedRoute.status == 6 ? 'Entregado' :
                    'No asignado'}
                </Small>  
            </View>
        
        ),
        (
            <View
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginTop: 10
                }}
            >
            <Small
                    size={2}
                    medium
                    customStyle={`
                        margin-right: 5px;
                        opacity: 0.7;
                    `}
                >
                    <Small bold size={2}>Riesgos:</Small> { selectedRoute.risk || 'Ninguno asignado' }
                </Small>  
            </View>
        ),
        (
            <View
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                }}
            >

            <Small
                    size={2}
                    medium
                    customStyle={`
                        margin-right: 5px;
                        opacity: 0.7;
                    `}
                >
                    <Small bold size={2}>Prevención de los riesgos:</Small> { selectedRoute.riskPrevention || 'Ninguna'}
                </Small>  
            </View>
        ),
        (
            <View
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginTop: 15
                }}
            >
                <Small
                    size={1}
                    medium
                    customStyle={`
                        margin-right: 5px;
                    `}
                >
                    <Small bold size={1}>Productos</Small>
                </Small>  
            </View>
        ),
        (
            <View
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginTop: 10
                }}
            >
                <Sheet 
                    columns={[
                        {
                            key: 'name',
                            display: 'Nombre'
                        },
                        {
                            key: 'quantity',
                            display: 'Cantidad'
                        }
                    ]}
                    items={selectedRoute.products}
                />
            </View>
        )
    ] : [];

    return (
        <View
            style={{
                justifyContent: 'center',
                alignItems: 'center',
                paddingHorizontal: selectedRoute ? 0 : 15,
               
            }}
        >   
            {
                selectedRoute && (
                    <View           
                        style={{
                            paddingHorizontal: 55,
                            paddingBottom: 40,
                            paddingTop: 120 + ((259 * width) / 1016) - ((Platform.OS === 'ios') ? 0 : StatusBar.currentHeight),
                            height: '100%',
                            width: '100%',
                        }}
                    >
                        <FlatList
                                    style={{
                                        marginBottom: 10
                                    }}
                                    showsVerticalScrollIndicator={false}
                                    data={viewItems}
                                    renderItem={({item}) => ( item ) }
                                    keyExtractor={(item, index) => item ? index.toString() : `empty-${index}`}
                        />

                        {
                            props.orderIsChangingStatus ? (
                                <View
                                    style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        marginTop: 'auto',
                                        height: 40,
                                    }}
                                >
                                    <ActivityIndicator 
                                        size="large"
                                        animating={true}
                                        color="#73cd28"
                                    />
                                </View>
                            ) : (
                                <>
                                    {
                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                alignItems: 'center',
                                                marginTop: 'auto',
                                                justifyContent: 'center',
                                                width: '100%'
                                            }}
                                        >
                                            {
                                                (selectedRoute.status == 6) && (selectedRoute.hasAvailableSurvey) && (
                                                    <Button 
                                                        secondary
                                                        fontSize={15}
                                                        height={35}
                                                        width={120}
                                                        fontColor="#f0f1f2"
                                                        text="calificar"
                                                        onPress={() => props.onSurvey(selectedRoute) }
                                                    />
                                                )
                                            }
                                        </View>
                                    }
                                </>
                            )
                        }


               
                    </View>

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
                    <HeaderButton
                        onPress={props.issueOpen ? props.onCloseIssue : props.onOpenIssue}
                        customStyle={`
                            margin-right: auto;
                        `} 
                        type={props.issueOpen ? "close" : "add" }
                        text="novedad"
                    />
            }
            {
                props.selectedRoute?.chatroomId && (
                    <Pressable
                        onPress={props.onChat}
                        style={{
                            marginRight: 15,
                            marginLeft: 'auto' 
                        }}
                    >
                    <Icon 
                        icon="chat"
                        height={30}
                        width={30}
                    />
                    </Pressable>
                )
            }


            <Pressable
                onPress={props.onOpenMenu}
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

    const onSurvey = async (order) => {
        setPrevScreen('route-detail');
        setScreen('survey');  
    }

    const onOpenIssue = () => {
        setIssueOpen(true);
    };

    const onCloseIssue = () => {
        setIssueOpen(false);
    };

    const onChat = () => {
        setSelectedItem(null);
        setOrders(null);
        props.setOrderChatroom(selectedRoute);
        setPrevScreen('route-detail');
        setScreen('chat');
    };

    const onBack = () => {
        setScreen('route');
        // setSelectedRoute(null);
        // setSelectedItem(null);
      
    };

    useEffect(() => {
        if(issueOpen) {
            onGetIncidenceTypes();
        } else {
            setIssues(null);
        }
    }, [issueOpen]);  




    const sortedItems = orders;

    const onPress = (item) => {
      setSelectedItem(item);
      setisDialogVisible(true);
    }

    const onView = (item, index) => {
        console.log('onView was pressed');
        setSelectedRoute({ ...item, displayOrder: index } );
    }

    const onChangePosition = (item, newPosition, displayPosition) => {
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
                order: +newPosition,
                displayOrder: displayPosition
            });
        }
    }

    const onSave = (text) => {
        if(!Number.isNaN(text) && Number.isInteger(+text) && text > 0 && text <= orders.length ) {
            
            onChangePosition(selectedItem, orders[text - 1].order, text);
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
            <MemoizedBottomContent       
                {...props} 
                onChangePosition={onChangePosition}
                onPress={onPress}
                onView={onView}
                onChangeStatus={onChangeStatus}
                onSurvey={onSurvey}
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
        headerActionButton: (
            <HeaderActionButton
                onBack={onBack}
                onCloseIssue={onCloseIssue}
                {...props}
            />
        ),
        
        expanded: props.issueOpen ? true : false,
        backgroundColor: null,
        headerExpandedType: props.issueOpen ? "full" : "middle"
    }
}

export default useConfig;