import {default as CoreService } from '../core/index';
import AsyncStorage from '@react-native-community/async-storage';


const requestUnsubscribe = () => {
    return new Promise((resolve, reject) => { 
        AsyncStorage
            .getItem('@UserData')
            .then((jsonValue) => { 
                const userData = jsonValue && JSON.parse(jsonValue);
            
                CoreService.post({
                    url: `${CoreService.profileUrl}`,
                    pathParams: {
                        path: 'solicitar-cancelacion'
                    },
                    params: null,
                    headers: {
                        'tokenApi': userData.tokenApi,
                        'Key': userData.hash
                    },
                    body: null
                }, (item) => {
                    return null;
                }, (item) => {
                    return null;
                })
                .catch((error) => { reject(error) })
                .then((result) => { resolve(result)});

            });
    });
}

const unsubscribe = (body) => {
    return new Promise((resolve, reject) => { 
        AsyncStorage
            .getItem('@UserData')
            .then((jsonValue) => { 
                const userData = jsonValue && JSON.parse(jsonValue);
            
                CoreService.post({
                    url: `${CoreService.profileUrl}`,
                    pathParams: {
                        path: 'cancelar-subscripcion'
                    },
                    params: null,
                    headers: {
                        'tokenApi': userData.tokenApi,
                        'Key': userData.hash
                    },
                    body
                }, (item) => {
                    return item;
                }, (item) => {
                    return item;
                })
                .catch((error) => { reject(error) })
                .then((result) => { resolve(result)});

            });
    });
}

const UnsubscribeService = {
    requestUnsubscribe,
    unsubscribe
};



export default UnsubscribeService;