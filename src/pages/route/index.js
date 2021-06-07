import React, { useState, useEffect } from 'react'; 
import { View, StatusBar, Alert, Dimensions, Pressable, Platform, ActivityIndicator  } from 'react-native';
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
                            <Heading size={3} black center>CÓDIGO: </Heading> { selectedRoute.code }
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

    return (
        <View
            style={{
                justifyContent: 'center',
                alignItems: 'center',
                paddingHorizontal: selectedRoute ? 55 : 15
            }}
        >   
            {
                selectedRoute && (
                    <View
                        style={{
                            paddingBottom: 40,
                            paddingTop: 120 + ((259 * width) / 1016) - ((Platform.OS === 'ios') ? 0 : StatusBar.currentHeight),
                            height: '100%',
                            width: '100%',
                            justifyContent: 'center'
                        }}
                    >
                        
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
                                <Small bold size={2}>Riesgo:</Small> { selectedRoute.risk || 'Ninguno asignado' }
                            </Small>  
                        </View>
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
                                <Small bold size={2}>Prevención del riesgo:</Small> { selectedRoute.riskPrevention || 'Ninguna'}
                            </Small>  
                        </View>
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
            // Not re render
            return false;
        } else {
            if(prev.sortedItems == next.sortedItems) {
                // Not re render
                return true;
            } 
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
                !props.incidence && (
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
            {
                props.incidence && (
                    <Pressable
                        onPress={props.onChat}
                        style={{
                            marginRight: 15,
                            marginLeft: props.incidence ? 'auto' : 0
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
    const selectedRoute = props.selectedRoute;
    const setSelectedRoute = props.setSelectedRoute;

    const issues = props.issues;
    const setIssues = props.setIssues;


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
            
            props.setBottomContentIsLoading(true);
            const orderResponse = await Services.onGetCurrentOrder();

            if(orderResponse.error) {
                props.setBottomContentIsLoading(false);
                Services.alert.error(orderResponse.error);
                return;
            }
    
            setSelectedRoute(orderResponse);
            props.setBottomContentIsLoading(false);
        } catch(error) {
            props.setBottomContentIsLoading(false);
            console.log(error);
            Services.alert.error('¡Ups! error de servidor, por favor contacte a soporte.');
        }
    }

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
        setPrevScreen('route');
        setScreen('chat');
    };

    const onBack = () => {
        setSelectedRoute(null);
        setScreen('route');
    };

    useEffect(() => {
        if(issueOpen) {
            onGetIncidenceTypes();
        } else {
            setIssues(null);
        }
    }, [issueOpen]);  

    return {
        bottomFadeOut: !selectedRoute,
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
                onPress={selectedRoute ? () => {
                    setSelectedRoute(null);
                }: null}
                {...props}
            />
        ) : null,
        
        expanded: props.issueOpen ? true : false,
        backgroundColor: null,
        headerExpandedType: props.issueOpen ? "full" : "middle"
    }
}

export default useConfig;