import {default as CoreService } from '../core/index';
import AsyncStorage from '@react-native-community/async-storage';


const send = (body) => {
    return new Promise((resolve, reject) => { 
        AsyncStorage
            .getItem('@UserData')
            .then((jsonValue) => { 
                let headers = null;
                const userData = jsonValue && JSON.parse(jsonValue);

                if(userData) {
                    headers = {
                        tokenApi: userData.tokenApi,
                        Key: userData.hash
                    }

                    CoreService.post({
                        url: `${CoreService.chatUrl}/enviar-mensaje`,
                        pathParams: null,
                        params: null,
                        headers,
                        body
                    }, (item) => {
                        if(item.error) {
                            return {
                                error: item.error
                            }
                        } else {
                            return {
                                id: item.id,
                                tempId: item.tempId,
                                name: item.nombres,
                                ownerId: item.ownerId,
                                isIncoming: item.isIncoming,
                                creationDate: item.creationDate,
                                message: item.message
                            }
                        }
                    }, (item) => {
                        return {
                            tempId: item.tempId,
                            chatroomId: item.chatroomId,
                            message: item.message
                        }
                    })
                    .catch((error) => { reject(error) })
                    .then((result) => { resolve(result)});
                }
            });
    });
}

const getItems = ({ p, rpp, query, params}) => {
    return new Promise((resolve, reject) => { 
        AsyncStorage
            .getItem('@UserData')
            .then((jsonValue) => { 
                let headers = null;
                const userData = jsonValue && JSON.parse(jsonValue);

                if(userData) {
                    console.log('entra acá');
                    headers = {
                        tokenApi: userData.tokenApi,
                        Key: userData.hash
                    }

                    CoreService.getItems({
                        url: `${CoreService.chatUrl}/obtener-mensajes`,
                        p,
                        rpp,
                        query,
                        params,
                        headers
                    }, (item) => {
                        return {
                            id: item.id,
                            name: item.nombres,
                            ownerId: item.ownerId,
                            isIncoming: item.isIncoming,
                            creationDate: item.creationDate,
                            message: item.message
                        };
                    })
                    .catch((error) => { reject(error) })
                    .then((result) => { resolve(result)});
                }


            });
    });
}

const ChatService = {
    send,
    getItems
};



export default ChatService;