import React, { useState, useEffect } from 'react'; 
import { View, Text, FlatList, Pressable, ActivityIndicator  } from 'react-native';
import CircleButton from '_atoms/circle-button/index';
import HeaderButton from '_atoms/header-button/index';
import TopRoundedView from '_atoms/top-rounded-view/index';
import Image from '_atoms/image/index';
import Icon from '_atoms/icon/index';
import Input from '_atoms/input/index';
import IssueCategoryList from '_atoms/issue-category-list/index';
import Heading from '_atoms/heading/index';
import LabeledInput from '_atoms/labeled-input/index';
import Services from '_services/catalog';
import IssuesComponent from '_pages/issue';
import IO from 'socket.io-client';
import Small from '_atoms/small/index';
import AsyncStorage from '@react-native-community/async-storage';

const ChatInput = (props) => {
    const [text, setText] = useState('');

    return (
        <View
            style={{
                flexDirection: 'row',
                height: 40,
                width: '100%',
                position: 'absolute',
                bottom: 15,
                alignSelf: 'center',
                paddingHorizontal: 10,
                zIndex: 1,
            }}
        >
            <Input
                onChangeText={setText}
                value={text}
                setImage={props.onSelectImage}
                setFile={props.onSelectFile}
                type={"chat"}
                fontColor={"#f0f1f2"}
                customStyle={`
                    background-color: #163535;
                    border-radius: 50px;
                    padding-left: 15px;
                    padding-right: 15px;
                `} 
                placeholder={"Escribe un mensaje"}
                height={40}
            />
            <CircleButton 
                onPress={() => {
                    props.onSend(text);
                    setText('');
                }}
                customStyle={`
                    margin-left: 5px;
                `} 
                icon="send"
                size={40}
            />
        </View>
    );
}

const ChatBubble = (props) => {


    if(props.data.isLast) {
        return (
            <View
                style={{
                    minHeight: 40
                }}
            >
            
            </View>
        )
    }

    if(props.data.isFirst) {
        return (
            <View
                style={{
                    minHeight: 80
                }}
            >
            
            </View>
        )
    }

    const data = props.data;
    const { type = 'text' } = props.data;
    const tempId = data.tempId;
    const message = data.message;
    const creationDate = data.creationDate;
    const isIncoming = data.isIncoming;
    const name = data.name;
    const isSending = data.isSending;
    const hasError = data.hasError || false;
    const direction = isIncoming ? 'left' : 'right';
    const openedIncidence = /(OPENED_INCIDENCE\[(.*)\])/.exec(message);
    const closedIncidence = /(CLOSED_INCIDENCE\[(.*)\])/.exec(message);

    let timeToShow = '';

    if(isSending) {
        timeToShow = 'enviando...';
    } else if(hasError) {
        timeToShow = 'Ha sucedido un error enviando \nPresione para reenviar';
    } else {
        const originalDate = new Date(creationDate);
        const nowDate = new Date();
        // originalDate.setTime(originalDate.getTime() + (nowDate.getTimezoneOffset() * 60000));
        // nowDate.setTime(nowDate.getTime() - (nowDate.getTimezoneOffset() * 60000));
        let timeFromNow = Math.abs((nowDate - originalDate) / 1000);
    
        if(timeFromNow >= 3600) { 
            let hours = originalDate.getHours();
            let minutes = originalDate.getMinutes();
            
            const hour =  ("00".substr((hours).toString().length) + hours) + ':' + ("00".substr((minutes).toString().length) + minutes);
            const date =  originalDate.getDate() + '/' + (originalDate.getMonth() + 1) + '/' + originalDate.getFullYear();
            timeToShow = `Enviado a las ${hour} \n${date}`;
        } else if(timeFromNow >= 60) {
            const minutes = Math.round(timeFromNow / 60);
            timeToShow = `Enviado hace ${minutes} minutos`;    
        } else {
            const seconds = Math.round(timeFromNow);
            timeToShow = `Enviado hace ${seconds} segundos`;    
        }
    }

    if(openedIncidence || closedIncidence) {
        return (
            <View
                style={{
                    marginVertical: 5,
                    marginHorizontal: 15,
                    maxWidth: '100%',
                    height: 30,
                    justifyContent: 'center',
                    borderBottomWidth: 1,
                    borderStyle: 'solid',
                    borderBottomColor: openedIncidence ? '#73cd28' : (closedIncidence ? 'red' : 'transparent')
                }}
            >
                <Small
                    bold
                    center
                    size={1}
                >
                    Incidencia Nro. {openedIncidence ? openedIncidence[2] : (closedIncidence ? closedIncidence[2] : 0)} 
                    { openedIncidence ? ' Abierta': (closedIncidence ? ' Cerrada' : ' Sin estado')}
                </Small>
            </View>
        )
    }



    return (
        <View
            style={{
                marginVertical: 5,
                marginHorizontal: 15,
                maxWidth: '60%',
                alignSelf: direction == 'left' ? 'flex-start' : 'flex-end',
                height: 'auto',
            }}
        >
            <BubbleBox
                direction={direction}
            >
                {
                    isIncoming && 
                    <Text
                        style={{
                            fontSize: 12,
                            fontWeight: 'bold',
                            color: '#f0f1f2'
                        }}
                    >
                        {name}
                    </Text>
                }
                {
                    (/(.jpeg)$|(.webp)$|(.png)$|(.jpg)$/gim.test(message)) && (
                        <Image 
                            isExpandable
                            source={{
                                uri: message,
                                height: 100,
                                width: 200,
                            }}
                            width={50}
                            height={50}
                            customStyle={`
                                margin-top: 10px;
                                margin-bottom: 10px;
                                width: 100%;
                                height: 100px;
                            `}
                        />
                    )
                }
                {
                     (/(.pdf)$|(.docx)$|(.xls)$/gim.test(message)) && (
                        <Icon 
                            customStyle={`
                                align-self: center;
                                margin-left: auto;
                                margin-right: auto;
                                margin-top: 10px;
                                margin-bottom: 10px;
                            `}
                            icon="pdf"
                            height={60}
                            width={60}
                        />
                    )
                }
                {
                    !(/(.jpeg)$|(.webp)$|(.png)$|(.jpg)$/gim.test(message)) && 
                    !(/(.pdf)$|(.docx)$|(.xls)$/gim.test(message)) &&
                    (
                            <Text
                                style={{
                                    marginVertical: 10,
                                    color: '#f0f1f2'
                                }}
                            >
                                {message}
                            </Text>
                    )
                }
                
                {
                    !hasError && 
                    <Text
                        style={{
                            fontSize: 8,
                            color: '#f0f1f2'
                        }}
                    >
                        {timeToShow}
                    </Text>
                }
                {
                    hasError && 
                    <Text
                        onPress={() => {
                            props.onSendMessage(message, tempId);
                        }}
                        style={{
                            fontSize: 8
                        }}
                    >
                        {timeToShow}
                    </Text>                  
                }
            </BubbleBox>
            <BubbleArrow 
                direction={direction}         
            />
        </View>
    );
}

const BubbleArrow = (props) => {
    let firstAditionalStyles = null;
    let secondAditionalStyles = null;

    if(props.direction == 'left') {
        firstAditionalStyles = {
            left: -10,  
            borderRightColor: 'transparent',
            borderRightWidth: 10,
            transform: [
                {rotate: '90deg'}
            ]           
        };
        secondAditionalStyles = {
            left: -6,
            borderRightColor: 'transparent',
            borderRightWidth: 8,
            transform: [
                {rotate: '90deg'}
            ]           
        }
    } else {
        firstAditionalStyles = {
            right: -10,  
            borderLeftColor: 'transparent',
            borderLeftWidth: 10,
            transform: [
                {rotate: '-90deg'}
            ]           
        };
        secondAditionalStyles = {
            right: -6,
            borderLeftColor: 'transparent',
            borderLeftWidth: 8,
            transform: [
                {rotate: '-90deg'}
            ]           
        }
    }

    return (
        <>
            <View 
                style={{
                    position: 'absolute',
                    top: 0,
                    width: 0,
                    height: 0,
                    backgroundColor: 'transparent',
                    borderStyle: 'solid',
                    borderTopWidth: 0,
                    borderTopColor: 'rgba(0,0,0,0.1)',
                    zIndex: 9,
                    ...firstAditionalStyles         
                }}
            >
            </View>   
            <View 
                style={{
                    position: 'absolute',
                    top: 2,
                    width: 0,
                    height: 0,
                    backgroundColor: 'transparent',
                    borderStyle: 'solid',
                    borderTopWidth: 8,
                    borderTopColor: props.direction == 'left' ? '#163535' : '#2e5445',
                    zIndex: 11, 
                    ...secondAditionalStyles
                }}
            >
            </View>
       
        </>
    )
}

const BubbleBox = (props) => {
    const aditionalStyles = props.direction == 'left' ? { borderTopRightRadius: 5 } : { borderTopLeftRadius: 5 } 

    return (
        <View
            style={{
                padding: 2,
                borderBottomLeftRadius: 5,
                backgroundColor: 'rgba(0,0,0,0)',
                zIndex: 10,
                ...aditionalStyles
            }}
        >
            <View
                style={{
                    paddingHorizontal: 10,
                    paddingVertical: 2,
                    borderBottomRightRadius: 5,
                    borderBottomLeftRadius: 5,
                    backgroundColor: props.direction == 'left' ? '#163535' : '#2e5445',
                    zIndex: 10,
                    ...aditionalStyles 
                }}
            >
                {props.children}
            </View>
        </View>
    );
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
        </>
    )
}

const BottomContent = (props) => {
    const messages = props.messages;


    let withEmptyMessages = null;
    if(messages) {
        withEmptyMessages =  [ { isLast: true },  ...messages, { isFirst: true}];
    } 

    const getKey = (item, index) => {
        let response = '';

        if(!item.id) {
            response = item.tempId;
        }

        if(!item.tempId) {
            response = item.id;
        }

        if(item.isLast || item.isFirst) {
            response = `empty-${index}`;
        }

        return response.toString();
    };

    return (
        <View
            style={{
                height: '100%',
                justifyContent: 'center',
                alignItems: 'center',
                paddingHorizontal: 15
            }}
        >  
            {
                withEmptyMessages && 
                <FlatList
                    style={{
                        maxHeight: '100%',
                        width: '100%'
                    }}
                    inverted
                    onEndReached={props.onEndReached}
                    showsVerticalScrollIndicator={false}
                    data={withEmptyMessages}
                    keyExtractor={getKey}
                    renderItem={({ item }) => <ChatBubble data={item}  onSendMessage={props.onSend} />}                    
                />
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
            <CircleButton
                onPress={props.onBack}
                customStyle={`
                    margin-right: 5px;
                `} 
                icon="left"
                size={40}
            />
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

            <Icon 
                customStyle={`
                    margin-right: 15px;
                    margin-left: ${ props.incidence ? 'auto' : '0px'};
                `} 
                icon="chat-active"
                height={30}
                width={30}
            />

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


// export default Component;

const useConfig = (props) => {
    const issueOpen = props.issueOpen;
    const setIssueOpen = props.setIssueOpen;
    const setScreen = props.setScreen;
    const prevScreen = props.prevScreen;
    const incidence = props.incidence;

    const issues = props.issues;
    const setIssues = props.setIssues;
    const messages = props.messages;
    const setMessages = props.setMessages;

    useEffect(() => {
        let socket = null;

        AsyncStorage
                .getItem('@UserData')
                .then((stringUserData) => {
                    const userData = stringUserData && JSON.parse(stringUserData);

                    if(incidence && incidence.chatroomId && userData)  {
                        let query = `?ownerId=${userData.id}&chatroomId=${incidence.chatroomId}`
                        socket = IO(`https://socket-study.herokuapp.com${query}`);     
                        
                        socket.on('chatroom', function(data) {
                            console.log(data);
                            if(data && props.isActive) {
            
                                let newMessages = [...[{
                                    isIncoming: true,
                                    message: data.message,
                                    creationDate: data.creationDate,
                                    ownerId: data.ownerId,
                                    name: data.nombres,
                                    chatroomId: data.chatroomId,
                                    id: data.id
                                }], ...messages];
                        
                                setMessages(newMessages);
                            }
                        });
                    }
                });



        return () => {
            if(socket) {
                socket.emit('disconnect', () => {});
                socket.off();
            }
        }
    });


    const onSend = (message, oldTempId = null) => {
        const timestamp = (new Date()).getTime();
        const tempId = `temp-${timestamp}`;
        let tempArray = [...messages];
 
        if(oldTempId) {
             tempArray = tempArray.filter(item => item.tempId != oldTempId); 
             setMessages(tempArray);      
        }
 
         tempArray = [...[{
             isIncoming: false,
             isSending: true,
             message,
             tempId
         }], ...tempArray];

        setMessages(tempArray);

        Services.onSendMessage({
            body: {
                chatroomId: incidence.chatroomId,
                message,
                tempId
        }}, incidence.chatroomId)
        .catch(e => {
            let newMessages = [...tempArray];
            newMessages = newMessages.map(item => {
                if(item.tempId && item.tempId == tempId) {
                    item.isSending = false;
                    item.hasError = true;
                }

                return item;
            });  
            console.log(e);
            setMessages(newMessages);
        })
        .then(response => {
            if(response) {
                if(response.error) {
                    let newMessages = [...tempArray];
                    newMessages = newMessages.map(item => {
                        if(item.tempId && item.tempId == tempId) {
                            item.isSending = false;
                            item.hasError = true;
                        }

                        return item;
                    });  
                    setMessages(newMessages);
                }
                else {
                    let newMessages = [...tempArray];
                    newMessages = newMessages.map(item => {
                        if(item.tempId && item.tempId == response.tempId) {
                            item.isSending = false;
                            item.id = response.id;
                            item.tempId = null;
                            item.creationDate = response.creationDate;
                        }

                        return item;
                    });  
                    setMessages(newMessages);
                }
            }
        })
    }

    const onSelectImage = async (image) => {
        try {
            const fileUrl = await Services.onUploadFile({
                body: {
                    uri: image.uri
                }
            });  
            onSend(fileUrl);
        } catch(e) {
            console.log(e);
        }
        
    }

    const onSelectFile = async (image) => {
        try {
            const fileUrl = await Services.onUploadFile({
                body: {
                    uri: image.uri
                }
            });  
            onSend(fileUrl);
        } catch(e) {
            console.log(e);
        }
    }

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
        if(incidence) {
            try {
                props.setBottomContentIsLoading(true);
                const messagesResponse = await Services.onGetMessages(incidence?.chatroomId);
    
                if(messagesResponse.error) {
                    props.setBottomContentIsLoading(false);
                    Services.alert.error(messagesResponse.error);
                    return;
               } 
   
               setMessages(messagesResponse.data);
               props.setBottomContentIsLoading(false);
            } catch (error) {
                props.setBottomContentIsLoading(false);
                console.log(error);
                Services.alert.error('¡Ups! error de servidor, por favor contacte a soporte.');
            }
        }
    }



    useEffect(() => {
        if(props.isActive) {
            onInit().then();
        }
    }, [props.isActive, incidence]);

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

    const onBack = () => {
        setScreen(prevScreen || 'route');
    };

    const onCloseIssue = () => {
        setIssueOpen(false);
    };

    return {
        normalHeader: props.issueOpen ? false : true,
        bottomFadeOut: true,
        prompt: null,
        actionButton: props.incidence ? (
            <ChatInput
                onSelectImage={onSelectImage}
                onSelectFile={onSelectFile}
                onSend={onSend}
            />
        ) : null,
        topContent: (
            <TopContent 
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
                messages={messages}
                onSend={onSend}      
                {...props}
            />
        ),
        actionBar: (
            <ActionBar 
                {...props}
                onBack={onBack}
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
        headerExpandedType: props.issueOpen ? "full" : "collapsed",
        shouldUseKeyboardAvoidingView: true,
    }
}

export default useConfig;