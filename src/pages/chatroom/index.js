import React, {useState, useEffect, useContext} from 'react';
import { ChatroomTemplate } from '_templates';
import { ChatService } from '_services';
import { usePaginationList, AppContext } from '_utils';
import IO from 'socket.io-client';


const Chatroom = ({ route, navigation }) => {
    const { profile } = useContext(AppContext);
    const chatroomId = route.params?.chatroomId;
    const title = route.params?.title;

    const [messages, executeAction, context] = usePaginationList({ 
        rpp: 20,
        service: ChatService
    });

    useEffect(() => {
        let socket = null;

        if(profile && chatroomId)  {
            let query = `?ownerId=${profile.id}&chatroomId=${chatroomId}`
            socket = IO(`https://chathandler-dot-tupedido-a6a95.uc.r.appspot.com${query}`);     
            
            socket.on('chatroom', function(data) {
                console.log(data);
                if(data) {

                    let newMessages = [...[{
                        isIncoming: true,
                        message: data.message,
                        creationDate: data.creationDate,
                        ownerId: data.ownerId,
                        name: data.nombres,
                        id: data.chatroomId
                    }], ...messages];
            
                    executeAction({action:'SET_ITEMS', value: newMessages });
                    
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

    useEffect(() => {
        const unsubscribe = navigation
                                 .addListener('blur', () => {
                                     executeAction({action: 'CLEAR'});
                                 });
 
         const unsubscribeFocus = navigation
                                     .addListener('focus', () => {
                                         let params = null;
 
                                         if(chatroomId) {
                                            params = {
                                                chatroomId
                                            }
                                         }
                                 
                                         executeAction({action:'RESET'});
                                         executeAction({action:'SET_PARAMS', value: params});  
                                     });
         return () => {
             unsubscribe();
             unsubscribeFocus();
         };
     }, [route.params, navigation]);

    const onSendMessage = (message, oldTempId = null) => {
       const timestamp = (new Date()).getTime();
       const tempId = `temp-${timestamp}`;
       let tempArray = [...messages];

       if(oldTempId) {
            tempArray = tempArray.filter(item => item.tempId != oldTempId);
            executeAction({action:'SET_ITEMS', value: tempArray});          
       }

        tempArray = [...[{
            isIncoming: false,
            isSending: true,
            message,
            tempId
        }], ...tempArray];

        executeAction({action:'SET_ITEMS', value: tempArray });

        ChatService
            .send({
                chatroomId,
                message,
                tempId
            })
            .catch(e => {
                let newMessages = [...tempArray];
                newMessages = newMessages.map(item => {
                    if(item.tempId && item.tempId == tempId) {
                        item.isSending = false;
                        item.hasError = true;
                    }

                    return item;
                });  
                
                executeAction({action:'SET_ITEMS', value: newMessages}); 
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
                        
                        executeAction({action:'SET_ITEMS', value: newMessages}); 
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
                        
                        executeAction({action:'SET_ITEMS', value: newMessages});  
                    }
                }
            })
    }

    return (      
        <ChatroomTemplate
            title={title}
            onEndReached={() => executeAction({action: 'NEXT_PAGE'}) }
            onNavigateBack={() => {
                navigation.goBack();
            }}
            hasBack={true}
            messages={messages}
            onSendMessage={onSendMessage}
        />
    );
}

export default Chatroom;
