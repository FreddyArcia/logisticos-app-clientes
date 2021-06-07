import React, { useEffect, useState } from 'react'; 
import { View, Pressable, ActivityIndicator  } from 'react-native';
import StaticCheckbox from '_atoms/static-checkbox/index';
import CircleButton from '_atoms/circle-button/index';
import HeaderButton from '_atoms/header-button/index';
import TopRoundedView from '_atoms/top-rounded-view/index';
import Button from '_atoms/button/index';
import Heading from '_atoms/heading/index';
import Small from '_atoms/small/index';
import Icon from '_atoms/icon/index';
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
                !props.issueOpen && (
                    <>
                        <View
                            style={{
                                flexDirection: 'row',
                                justifyContent: 'center',
                                alignItems: 'center',
                                marginTop: 'auto',
                                marginBottom: 15,
                            }}
                        >
                            <StaticCheckbox isActive={props.binnacle?.passed_inspections_count > 0} />
                            <StaticCheckbox isActive={props.binnacle?.passed_inspections_count > 1} />
                        </View>
                        <Heading
                            size={3}
                            black
                            center
                        >
                            INSPECCIÓN DE VEHÍCULOS
                        </Heading>
                        <Small
                            size={2}
                            regular
                            center
                        >
                            Realizar la inspección a un vehículo
                        </Small>
                        { 
                            !props.incidence && (
                                <>
                                    {
                                        props.binnacle?.statusId == 6 ? (
                                            <Button 
                                                disabled={props.binnacle?.passed_inspections_count > 1}
                                                customStyle={`
                                                    align-self: center;
                                                    margin-top: 15px;
                                                `}
                                                bold
                                                primary
                                                fontSize={16}
                                                height={40}
                                                width={180}
                                                text={props.binnacle?.passed_inspections_count > 1 ? "inspeccionado" : "inspeccionar"}
                                                onPress={props.onCheckCar}
                                            />
                                        ) : (
                                            <Button 
                                                disabled={props.binnacle?.passed_inspections_count > 0}
                                                customStyle={`
                                                    align-self: center;
                                                    margin-top: 15px;
                                                `}
                                                bold
                                                primary
                                                fontSize={16}
                                                height={40}
                                                width={180}
                                                text={props.binnacle?.passed_inspections_count > 0 ? "inspeccionado" : "inspeccionar"}
                                                onPress={props.onCheckCar}
                                            />
                                        )
                                    }
                                </>
                            )
                        }

                    </>
                )
            }
        </>
    )
}

const BottomContent = (props) => {
   
    return (
        <View
            style={{
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: 'auto',
                paddingHorizontal: 50,
                height: '50%' 
            }}
        >
                <Heading
                    customStyle={`
                        text-transform: uppercase;
                    `}
                    color="#f0f1f2"
                    size={3}
                    black
                    center
                >
                    { props.binnacle?.route?.name}
                </Heading>
                <Small
                    color="#f0f1f2"
                    size={2}
                    regular
                    center
                >
                    Tu asignación es: Conductor
                </Small>
                {
                    !props.incidence && (
                        <Button 
                            customStyle={`
                                align-self: center;
                                margin-top: 15px;
                            `}
                            bold
                            primary
                            fontSize={16}
                            height={40}
                            width={110}
                            text="ver ruta"
                            onPress={props.onCheckRoute}
                        />  
                    )
                }  
        </View>
    );
}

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
    const binnacle = props.binnacle;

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
            const binnacleResponse = await Services.onGetBinnacle();

            if(binnacleResponse.notFound) {
              //  setScreen('empty');
              //  setIsReady(true);
            } else if(binnacleResponse.notAuthorized || binnacleResponse.notAuthenticated) {
              //  setScreen('login');
              //  setIsReady(true);
            } else if(binnacleResponse.error) {
                Services.alert.error(binnacleResponse.error);
              //  setIsReady(true);
            } else {
                props.setBinnacle(binnacleResponse);
               // setScreen('home');
               // setIsReady(true);
            }
        } catch(error) {
            console.log(error);
            Services.alert.error('¡Ups! error de servidor, por favor contacte a soporte.');
        }
    }

    const onChangeStatus = async (newStatus) => {
        try {
            props.setRouteIsChangingStatus(true);

            const changeStatusResponse = await Services.onChangeBinnacleStatus({
                body: {
                    statusId: newStatus
                }
            });
    
            if(changeStatusResponse.error) {
                props.setRouteIsChangingStatus(false);
                Services.alert.error(changeStatusResponse.error);
                return;
            }
    
            props.setBinnacle({
                ...binnacle,
                statusId: newStatus
            });
            props.setRouteIsChangingStatus(false);
        } catch(error) {
            props.setRouteIsChangingStatus(false);
            console.log(error);
            Services.alert.error('¡Ups! error de servidor, por favor contacte a soporte.');
        }

    };

    useEffect(() => {
        onInit().then();
    }, []);

    useEffect(() => {
        if(issueOpen) {
            onGetIncidenceTypes();
        } else {
            setIssues(null);
        }
    }, [issueOpen]); 

    const onOpenIssue = () => {
        setIssueOpen(true);
    };

    const onCloseIssue = () => {
        setIssueOpen(false);
    }

    const onCheckCar = () => {
        setScreen('feature');
    }

    const onCheckRoute = () => {
        setScreen('route');
    };

    const onChat = () => {
        setPrevScreen('home');
        setScreen('chat');
    }



    return {
        actionButton: props.routeIsChangingStatus ? (
            <Button 
                isTag={true}
                onPress={null}
                customStyle={`
                position: absolute;
                bottom: 15px;
                align-self: center;
                z-index: 10;
                elevation: 3;
            `}
                secondary
                fontSize={19}
                height={40}
                width={180}
                text=""
                loading={(
                    <ActivityIndicator 
                        size="large"
                        animating={true}
                        color="#ffffff"
                    />          
                )}
            />
        ) : (
            props.incidence ? null : 
            props.binnacle?.statusId == 6 ? (props.binnacle?.passed_inspections_count > 1 ? (
                <Button 
                    isTag={props.binnacle?.statusId == 4 ? true : false}
                    onPress={() => {
                        if(props.binnacle.statusId == 6) {
                            onChangeStatus(7);
                        } else {
                            onChangeStatus(4);
                        }
                    } }
                    customStyle={`
                    position: absolute;
                    bottom: 15px;
                    align-self: center;
                    z-index: 10;
                    elevation: 3;
                `}
                    secondary
                    fontSize={19}
                    height={40}
                    width={180}
                    text={ props.binnacle?.statusId == 4 ? "Ruta iniciada" : (props.binnacle?.statusId == 6 ? "Finalizar" : "Iniciar ruta") }
                />
            ) : null)
            
            : (props.binnacle?.passed_inspections_count > 0 ? (
                <Button 
                    isTag={props.binnacle?.statusId == 4 ? true : false}
                    onPress={() => {
                        if(props.binnacle.statusId == 6) {
                            onChangeStatus(7);
                        } else {
                            onChangeStatus(4);
                        }
                    } }
                    customStyle={`
                    position: absolute;
                    bottom: 15px;
                    align-self: center;
                    z-index: 10;
                    elevation: 3;
                `}
                    secondary
                    fontSize={19}
                    height={40}
                    width={180}
                    text={ props.binnacle?.statusId == 4 ? "Ruta iniciada" : (props.binnacle?.statusId == 6 ? "Finalizar" : "Iniciar ruta") }
                />
            ) : null)
        ),
        topContent:  props.homeContentIsLoading ? ( 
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
            <TopContent 
                {...props}
                onCheckCar={onCheckCar}
                onSelectIssue={onGetIncidenceTypes}     
                issues={issues}
            />
        ),
        bottomContent: props.homeContentIsLoading ? null : (
            <BottomContent        
                {...props}
                onCheckRoute={onCheckRoute}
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
                onCloseIssue={onCloseIssue}
                {...props}
            />
        ) : null,
        expanded: true,
        backgroundColor: "#0f1e15",
        headerExpandedType: props.issueOpen ? "full" : "middle"

    }
}

export default useConfig;