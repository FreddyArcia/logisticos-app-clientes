import {default as CoreService } from '../core/index';
import AsyncStorage from '@react-native-community/async-storage';


const post = (body) => {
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
                }

                CoreService.post({
                    url: CoreService.deviceUrl,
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
                        return null
                    }
                }, (item) => {
                    return {
                        deviceId: item.deviceId,
                        pushToken: item.pushToken,
                        app: item.app
                    }
                })
                .catch((error) => { reject(error) })
                .then((result) => { resolve(result)});
            });
    });
}

const DeviceService = {
    post
};



export default DeviceService;