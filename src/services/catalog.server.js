import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system';
import { Alert  } from 'react-native';
import * as Updates from 'expo-updates';

let host;
if (Updates.releaseChannel.startsWith('prod')) {
    host = "https://myroutetracking.com"
} else if (Updates.releaseChannel.startsWith('staging')) {
    host = "https://staging.myroutetracking.com";
} else {
    host = "https://dev.myroutetracking.com";
}
const error = (message) => {
    Alert.alert('Error', message, [
        {
            text: 'ok'
        }
    ], {
        cancelable: true
    })
}

const info = (message, onPress) => {
    Alert.alert('Info', message, [
        {
            text: 'ok',
            onPress: onPress ? onPress : null
        }
    ], {
        cancelable: true
    })
}

const success = (message, onPress) => {
    Alert.alert('Exito', message, [
        {
            text: 'ok',
            onPress: onPress ? onPress : null
        }
    ], {
        cancelable: true
    })
}

const prompt = (message, {onDone, onCancel}) => {
    Alert.alert('Info', message, [
        {
            text: 'sí',
            onPress: onDone
        },
        {
            text: 'no',
            onPress: onCancel
        }
    ], {
        cancelable: true
    })
}

const getUserData = async () => {
    const data = await AsyncStorage
                        .getItem('@UserData');

    return data && JSON.parse(data);
};

const mapError = async (error) => {
    const response = {
        code: error.code || 'NOT_FOUND',
        error: error.error
    };

    switch (error.code) {
        case 'ALREADY_LOGGED_IN':
            response.alreadyAuthenticaded = true;
            break;
        case 'NOT_FOUND':
            response.notFound = true;
            break;
        case 'NOT_AUTHORIZED':
            response.notAuthorized = true;
            break;
    }

    return response;
}

const onGetBinnacle = async(data) => {

    try {
        const userData = await getUserData();

        if(!userData) {
            return {
                error : 'No está autenticado',
                code : 'NOT_AUTHENTICATED',
                notAuthenticated: true
            };
        }
        const { tokenAPI, token } = userData;

        let response = await fetch(`${host}/api/binnacle/current`, {
            method: 'GET',
            headers: {
                'Content-Type' : 'application/json',
                'X-TOKEN-API': tokenAPI,
                'X-KEY': token
            }
        });

        let jsonResponse = await response.json();

        if(jsonResponse && jsonResponse.length > 0) {
            let mappedError = await mapError(jsonResponse[0]);
            console.log(mappedError, 'mapped');
            if(mappedError.notAuthorized || mappedError.notAuthenticated) {
                await AsyncStorage
                        .removeItem('@UserData');
            }

            return mappedError;
        } else {
            const jsonValue = JSON.stringify(jsonResponse);
            await AsyncStorage
                .setItem('@Binnacle', jsonValue)
    
            return jsonResponse;
        }
    } catch (error) {
        console.log(error);
        throw error;
    }
}

const onGetIncidenceTypes = async(data) => {
    let params = '';

    if(data?.params?.parentId) {
        params += `?parentId=${data.params.parentId}`;
    }

    try {
        const userData = await getUserData();

        if(!userData) {
            return {
                error : 'No está autenticado',
                code : 'NOT_AUTHENTICATED',
                notAuthenticated: true
            };
        }
        const { tokenAPI, token } = userData;

        let response = await fetch(`${host}/api/incidence/types${params}`, {
            method: 'GET',
            headers: {
                'Content-Type' : 'application/json',
                'X-TOKEN-API': tokenAPI,
                'X-KEY': token
            }
        });
    
        let jsonResponse = await response.json();

        if(jsonResponse && jsonResponse.length > 0) {
            return await mapError(jsonResponse[0]);
        } else {
            return {
                ...jsonResponse,
                data: jsonResponse.data.map(item => ({
                        id: item.id,
                        parentId: item.depends,
                        title: item.name,
                        userId: item.userId,
                        statusId: item.statusId,
                        hasChildren: item.children_count > 0
                }))
            }
        }
    } catch (error) {
        console.log(error);
        throw error;
    }
}

const onLogin = async ({ username, password }) => {
    const request = {
        method: 'POST',
        headers: {
            'Content-Type' : 'application/json'
        },
        body: JSON.stringify({
            email: username,
            tipoUsuario: 2,
            password: password
        })
    };

    try {
        console.log(host);
        let response = await fetch(`${host}/api/login`, request);
    
        let jsonResponse = await response.json();

        if(jsonResponse && jsonResponse.length > 0) {
            return await mapError(jsonResponse[0]);
        } else {
            const jsonValue = jsonResponse && JSON.stringify(jsonResponse);

            await AsyncStorage
                    .setItem('@UserData', jsonValue);
    
            return jsonResponse;
        }
    } catch (error) {
        console.log(error);
        throw error;
    }
}

const onForgotPassword = async ({  email }) => {
    const request = {
        method: 'POST',
        headers: {
            'Content-Type' : 'application/json'
        },
        body: JSON.stringify({
            email: email,
            typeId: 2,
        })
    };

    try {
        let response = await fetch(`${host}/api/user/forgot-password`, request);
    
        let jsonResponse = await response.json();

        if(jsonResponse && jsonResponse.length > 0) {
            return await mapError(jsonResponse[0]);
        } else {

            return jsonResponse;
        }
    } catch (error) {
        console.log(error);
        throw error;
    }
}

const onResetPassword = async ({  email, code, password }) => {
    const request = {
        method: 'POST',
        headers: {
            'Content-Type' : 'application/json'
        },
        body: JSON.stringify({
            email: email,
            code: code,
            password: password,
            typeId: 2,
        })
    };

    try {
        let response = await fetch(`${host}/api/user/confirm-password`, request);
    
        let jsonResponse = await response.json();

        if(jsonResponse && jsonResponse.length > 0) {
            return await mapError(jsonResponse[0]);
        } else {
            
            return jsonResponse;
        }
    } catch (error) {
        console.log(error);
        throw error;
    }
}

const onPostIncidence = async (data) => {

    try {
        const userData = await getUserData();

        if(!userData) {
            return {
                error : 'No está autenticado',
                code : 'NOT_AUTHENTICATED',
                notAuthenticated: true
            };
        }
        const { tokenAPI, token } = userData;

        let response = await fetch(`${host}/api/binnacle/current/create-incidence`, {
            method: 'POST',
            headers: {
                'Content-Type' : 'application/json',
                'X-TOKEN-API': tokenAPI,
                'X-KEY': token
            },
            body: JSON.stringify(data.body)
        });
    
        let jsonResponse = await response.json();

        if(jsonResponse && jsonResponse.length > 0) {
            return await mapError(jsonResponse[0]);
        } else {
            return jsonResponse;
        }
    } catch (error) {
        console.log(error);
        throw error;
    }
}

const onUploadFile = async (data) => {

    try {
        const userData = await getUserData();

        if(!userData) {
            return {
                error : 'No está autenticado',
                code : 'NOT_AUTHENTICATED',
                notAuthenticated: true
            };
        }
        const { tokenAPI, token } = userData;

        let fileResponse = await FileSystem.uploadAsync(`${host}/api/file/upload`, data.body.uri, {
            httpMethod: 'POST',
            headers: {
                'Content-Type' : 'application/json',
                'X-TOKEN-API': tokenAPI,
                'X-KEY': token
            },
            uploadType: FileSystem.FileSystemUploadType.MULTIPART,
            fieldName: 'file'
        });

        if(fileResponse.status == 200) {
            console.log(fileResponse);
            const bodyResponse = fileResponse.body && JSON.parse(fileResponse.body);

            console.log(bodyResponse);

            if(bodyResponse) {
                return `${host}/${bodyResponse.original.path}${bodyResponse.original.name}`
            }
        }

        return null;

    } catch (error) {
        console.log(error);
        throw error;
    }
}

const onGetSurveyQuestions = async (data) => {

    try {
        const userData = await getUserData();

        if(!userData) {
            return {
                error : 'No está autenticado',
                code : 'NOT_AUTHENTICATED',
                notAuthenticated: true
            };
        }
        const { tokenAPI, token } = userData;

        let response = await fetch(`${host}/api/survey/current/getsurveyquestions`, {
            method: 'GET',
            headers: {
                'Content-Type' : 'application/json',
                'X-TOKEN-API': tokenAPI,
                'X-KEY': token
            }
        });
    
        let jsonResponse = await response.json();

        if(jsonResponse && jsonResponse.length > 0) {
            return await mapError(jsonResponse[0]);
        } else {
            console.log(jsonResponse);
            return {
                ...jsonResponse,
                data: jsonResponse.data.map(item => ({
                        id: item.id,
                        module: item.module,
                        questionSubmodules: item.question_submodules.map(question_submodule => ({
                            id: question_submodule.id,
                            subModule: question_submodule.sub_module,
                            questions: question_submodule.service_questions.map(question => ({
                                id: question.id,
                                title: question.question,
                                description: 'texto corto para describir algo',
                                minVital: question.min_vital,
                                fieldType: question.field_type
                            }))          
                        }))
                }))
            }
        }
    } catch (error) {
        console.log(error);
        throw error;
    }
}

const onPostSurvey = async (data) => {

    try {
        const userData = await getUserData();

        if(!userData) {
            return {
                error : 'No está autenticado',
                code : 'NOT_AUTHENTICATED',
                notAuthenticated: true
            };
        }
        const { tokenAPI, token } = userData;

        let response = await fetch(`${host}/api/survey/current/postsurvey`, {
            method: 'POST',
            headers: {
                'Content-Type' : 'application/json',
                'X-TOKEN-API': tokenAPI,
                'X-KEY': token
            },
            body: JSON.stringify(data.body)
        });
    
        let jsonResponse = await response.json();

        if(jsonResponse && jsonResponse.length > 0) {
            return await mapError(jsonResponse[0]);
        } else {
            return jsonResponse;
        }
    } catch (error) {
        console.log(error);
        throw error;
    }
}

const onChangeOrderPosition = async (data) => {

    try {
        const userData = await getUserData();

        if(!userData) {
            return {
                error : 'No está autenticado',
                code : 'NOT_AUTHENTICATED',
                notAuthenticated: true
            };
        }
        const { tokenAPI, token } = userData;

        console.log(data.body);

        let response = await fetch(`${host}/api/binnacle/current/orders/reorder`, {
            method: 'PUT',
            headers: {
                'Content-Type' : 'application/json',
                'X-TOKEN-API': tokenAPI,
                'X-KEY': token
            },
            body: JSON.stringify(data.body)
        });
    
        let jsonResponse = await response.json();

        if(jsonResponse && jsonResponse.length > 0) {
            return await mapError(jsonResponse[0]);
        } else {
            return jsonResponse;
        }
    } catch (error) {
        console.log(error);
        throw error;
    }
}

const onChangeOrderStatus = async (data, id) => {

    try {
        const userData = await getUserData();

        if(!userData) {
            return {
                error : 'No está autenticado',
                code : 'NOT_AUTHENTICATED',
                notAuthenticated: true
            };
        }
        const { tokenAPI, token } = userData;

        console.log(data.body);
        
        let response = await fetch(`${host}/api/binnacle/current/orders/update-status/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type' : 'application/json',
                'X-TOKEN-API': tokenAPI,
                'X-KEY': token
            },
            body: JSON.stringify(data.body)
        });
    
        let jsonResponse = await response.json();

        if(jsonResponse && jsonResponse.length > 0) {
            return await mapError(jsonResponse[0]);
        } else {
            return jsonResponse;
        }
    } catch (error) {
        console.log(error);
        throw error;
    }
}

const onChangeBinnacleStatus = async (data) => {

    try {
        const userData = await getUserData();

        if(!userData) {
            return {
                error : 'No está autenticado',
                code : 'NOT_AUTHENTICATED',
                notAuthenticated: true
            };
        }
        const { tokenAPI, token } = userData;

        console.log(data.body);
        
        let response = await fetch(`${host}/api/binnacle/current/update-status`, {
            method: 'PUT',
            headers: {
                'Content-Type' : 'application/json',
                'X-TOKEN-API': tokenAPI,
                'X-KEY': token
            },
            body: JSON.stringify(data.body)
        });
    
        let jsonResponse = await response.json();

        if(jsonResponse && jsonResponse.length > 0) {
            return await mapError(jsonResponse[0]);
        } else {
            return jsonResponse;
        }
    } catch (error) {
        console.log(error);
        throw error;
    }
}

const onPostDevice = async (data) => {

    try {
        const userData = await getUserData();

        if(!userData) {
            return {
                error : 'No está autenticado',
                code : 'NOT_AUTHENTICATED',
                notAuthenticated: true
            };
        }
        const { tokenAPI, token } = userData;

        console.log(data);
        let response = await fetch(`${host}/api/devices`, {
            method: 'POST',
            headers: {
                'Content-Type' : 'application/json',
                'X-TOKEN-API': tokenAPI,
                'X-KEY': token
            },
            body: JSON.stringify(data.body)
        });
    
        let jsonResponse = await response.json();

        console.log(jsonResponse);
        if(jsonResponse && jsonResponse.length > 0) {
            return await mapError(jsonResponse[0]);
        } else {
            return jsonResponse;
        }
    } catch (error) {
        console.log(error);
        throw error;
    }
}

const onGetMessages = async(chatroomId) => {

    try {
        const userData = await getUserData();

        if(!userData) {
            return {
                error : 'No está autenticado',
                code : 'NOT_AUTHENTICATED',
                notAuthenticated: true
            };
        }
        const { tokenAPI, token } = userData;
        console.log(`${host}/api/chat/messages?chatroomId=${chatroomId}`);
        let response = await fetch(`${host}/api/chat/messages?chatroomId=${chatroomId}`, {
            method: 'GET',
            headers: {
                'Content-Type' : 'application/json',
                'X-TOKEN-API': tokenAPI,
                'X-KEY': token
            }
        });
    
        let jsonResponse = await response.json();

        if(jsonResponse && jsonResponse.length > 0) {
            return await mapError(jsonResponse[0]);
        } else {
            console.log(jsonResponse);
            return {
                ...jsonResponse,
                data: jsonResponse.data.map(item => ({
                    id: item.id,
                    name: item.nombres,
                    ownerId: item.ownerId,
                    isIncoming: item.isIncoming,
                    creationDate: item.creationDate,
                    message: item.message
                }))
            }
        }
    } catch (error) {
        console.log(error);
        throw error;
    }
}


const onSendMessage = async(data, chatroomId) => {

    try {
        const userData = await getUserData();

        if(!userData) {
            return {
                error : 'No está autenticado',
                code : 'NOT_AUTHENTICATED',
                notAuthenticated: true
            };
        }
        const { tokenAPI, token } = userData;

        let response = await fetch(`${host}/api/chat/send?chatroomId=${chatroomId}`, {
            method: 'POST',
            headers: {
                'Content-Type' : 'application/json',
                'X-TOKEN-API': tokenAPI,
                'X-KEY': token
            },
            body: JSON.stringify({                                
                tempId: data.body.tempId,
                chatroomId: data.body.chatroomId,
                message: data.body.message
            })
        });
    
        let jsonResponse = await response.json();

        if(jsonResponse && jsonResponse.length > 0) {
            return await mapError(jsonResponse[0]);
        } else {
            console.log(jsonResponse);
            return {
                id: jsonResponse.id,
                tempId: jsonResponse.tempId,
                name: jsonResponse.nombres,
                ownerId: jsonResponse.ownerId,
                isIncoming: jsonResponse.isIncoming,
                creationDate: jsonResponse.creationDate,
                message: jsonResponse.message
            }
        }
    } catch (error) {
        console.log(error);
        throw error;
    }
}


const onGetCurrentIncidence = async(data) => {

    try {
        const userData = await getUserData();

        if(!userData) {
            return {
                error : 'No está autenticado',
                code : 'NOT_AUTHENTICATED',
                notAuthenticated: true
            };
        }
        const { tokenAPI, token } = userData;

        let response = await fetch(`${host}/api/binnacle/current/active-incidence`, {
            method: 'GET',
            headers: {
                'Content-Type' : 'application/json',
                'X-TOKEN-API': tokenAPI,
                'X-KEY': token
            }
        });
    
        let jsonResponse = await response.json();

        if(jsonResponse && jsonResponse.length > 0) {
            let mappedError = await mapError(jsonResponse[0]);

            if(mappedError.notAuthorized) {
                await AsyncStorage
                        .removeItem('@UserData');
            } else if(mappedError.notFound) {
                await AsyncStorage
                        .removeItem('@Incidence');
            }

            return mappedError;
        } else {
            const jsonValue = JSON.stringify(jsonResponse);
            await AsyncStorage
                .setItem('@Incidence', jsonValue)
    
            return jsonResponse;
        }
    } catch (error) {
        console.log(error);
        throw error;
    }
}

const onConvertOrder = item => {
    let customerName = item.user?.person?.name;

    let risks = item.bitacora?.risks?.reduce((carryRisk, nextRisk, indexRisk) => {
        if(indexRisk > 0) {
            return carryRisk + `, ${nextRisk.name}`;
        } else {
            return carryRisk + nextRisk.name
        }
        
    }, '');

    let address = item.address ? 
    item.address?.value + ', ' + item.address?.municipality?.name + ', ' + item.address?.municipality?.department?.name :
    '';

    return {
        id: item.id,
        code: item.id,
        order: item.position,
        risk: risks || '',
        riskPrevention: item.comment,
        name: customerName || '',
        address: address || '',
        status: item.statusId,
        products: item.products?.map(product => ({
            id: product.id,
            name: product.name,
            quantity: product.pivot.amount
        }))
    }
}

const onGetCurrentOrder = async () => {


    try {
        const userData = await getUserData();

        if(!userData) {
            return {
                error : 'No está autenticado',
                code : 'NOT_AUTHENTICATED',
                notAuthenticated: true
            };
        }
        const { tokenAPI, token } = userData;

        let response = await fetch(`${host}/api/binnacle/current/orders/inprocess`, {
            method: 'GET',
            headers: {
                'Content-Type' : 'application/json',
                'X-TOKEN-API': tokenAPI,
                'X-KEY': token
            }
        });

        let jsonResponse = await response.json();

        if(jsonResponse && jsonResponse.length > 0) {
            let mappedError = await mapError(jsonResponse[0]);
            console.log(mappedError, 'mapped');
            if(mappedError.notAuthorized || mappedError.notAuthenticated) {
                await AsyncStorage
                        .removeItem('@UserData');
            }

            return mappedError;
        } else {
            const jsonValue = JSON.stringify(jsonResponse);
            await AsyncStorage
                .setItem('@InProcessOrder', jsonValue)
    
            return onConvertOrder(jsonResponse);
        }
    } catch (error) {
        console.log(error);
        throw error;
    }
};

const onSignup = async (data) => {
    try {

        let response = await fetch(`${host}/api/signup`, {
            method: 'POST',
            headers: {
                'Content-Type' : 'application/json'
            },
            body: JSON.stringify(data.body)
        });
    
        let jsonResponse = await response.json();

        if(jsonResponse && jsonResponse.length > 0) {
            return await mapError(jsonResponse[0]);
        } else {
            return jsonResponse;
        }
    } catch (error) {
        console.log(error);
        throw error;
    }
};

const onCheckAvailableSurvey = async () => {
    try {
        const userData = await getUserData();

        if(!userData) {
            return {
                error : 'No está autenticado',
                code : 'NOT_AUTHENTICATED',
                notAuthenticated: true
            };
        }
        const { tokenAPI, token } = userData;

        let response = await fetch(`${host}/api/order/current/hasavailablesurvey`, {
            method: 'GET',
            headers: {
                'Content-Type' : 'application/json',
                'X-TOKEN-API': tokenAPI,
                'X-KEY': token
            }
        });

        let jsonResponse = await response.json();

        if(jsonResponse && jsonResponse.length > 0) {
            let mappedError = await mapError(jsonResponse[0]);

            if(mappedError.notAuthorized || mappedError.notAuthenticated) {
                await AsyncStorage
                        .removeItem('@UserData');
            }

            return mappedError;
        } else {
            return jsonResponse;
        }
    } catch (error) {
        console.log(error);
        throw error;
    }
}

const onValidateCustomerId = async (data) => {
    try {

        let response = await fetch(`${host}/api/user/bind-account`, {
            method: 'POST',
            headers: {
                'Content-Type' : 'application/json'
            },
            body: JSON.stringify(data.body)
        });
    
        let jsonResponse = await response.json();

        if(jsonResponse && jsonResponse.length > 0) {
            return await mapError(jsonResponse[0]);
        } else {
            return jsonResponse;
        }
    } catch (error) {
        console.log(error);
        throw error;
    }
}

const onGetFeatures = async (data) => {
    try {
        const appType = 'customer-mobile-app';
        let response = await fetch(`${host}/api/feature-flags/${appType}`, {
            method: 'GET',
            headers: {
                'Content-Type' : 'application/json'
            }
        });

        let jsonResponse = await response.json();

        if(jsonResponse && jsonResponse.length > 0) {
            let mappedError = await mapError(jsonResponse[0]);
            console.log(mappedError, 'mapped');
            if(mappedError.notAuthorized || mappedError.notAuthenticated) {
                await AsyncStorage
                        .removeItem('@UserData');
            }

            return mappedError;
        } else {
            return jsonResponse;
        }
    } catch (error) {
        console.log(error);
        throw error;
    }
}

const onGetUserData = async (data) => {
    try {
        const userData = await getUserData();

        if(!userData) {
            return {
                error : 'No está autenticado',
                code : 'NOT_AUTHENTICATED',
                notAuthenticated: true
            };
        }
        const { tokenAPI, token } = userData;

        let response = await fetch(`${host}/api/user/data`, {
            method: 'GET',
            headers: {
                'Content-Type' : 'application/json',
                'X-TOKEN-API': tokenAPI,
                'X-KEY': token
            }
        });

        let jsonResponse = await response.json();

        if(jsonResponse && jsonResponse.length > 0) {
            let mappedError = await mapError(jsonResponse[0]);
            console.log(mappedError, 'mapped');
            if(mappedError.notAuthorized || mappedError.notAuthenticated) {
                await AsyncStorage
                        .removeItem('@UserData');
            }

            return mappedError;
        } else {
            return jsonResponse;
        }
    } catch (error) {
        console.log(error);
        throw error;
    }
}

const onChangePassword = async (data) => {
    try {
        const userData = await getUserData();

        if(!userData) {
            return {
                error : 'No está autenticado',
                code : 'NOT_AUTHENTICATED',
                notAuthenticated: true
            };
        }
        const { tokenAPI, token } = userData;

        let response = await fetch(`${host}/api/user/change-password`, {
            method: 'POST',
            headers: {
                'Content-Type' : 'application/json',
                'X-TOKEN-API': tokenAPI,
                'X-KEY': token
            },
            body: JSON.stringify(data.body)
        });
    
        let jsonResponse = await response.json();

        if(jsonResponse && jsonResponse.length > 0) {
            return await mapError(jsonResponse[0]);
        } else {
            return jsonResponse;
        }
    } catch (error) {
        console.log(error);
        throw error;
    }
}



const onGetOrders = async(data) => {

    try {
        const userData = await getUserData();

        if(!userData) {
            return {
                error : 'No está autenticado',
                code : 'NOT_AUTHENTICATED',
                notAuthenticated: true
            };
        }
        const { tokenAPI, token } = userData;

        let response = await fetch(`${host}/api/binnacle/current/orders?rowsPerPage=500`, {
            method: 'GET',
            headers: {
                'Content-Type' : 'application/json',
                'X-TOKEN-API': tokenAPI,
                'X-KEY': token
            }
        });
    
        let jsonResponse = await response.json();

        if(jsonResponse && jsonResponse.length > 0) {
            return await mapError(jsonResponse[0]);
        } else {

            
            return {
                ...jsonResponse,
                data: jsonResponse.data.map(item => {
                    let userCode = item.user?.code;
                    let companyName = item.user?.companyName;
                    let customerName = item.user?.person?.name;
                    let risks = item.bitacora?.risks?.reduce((carryRisk, nextRisk, indexRisk) => {
                        if(indexRisk > 0) {
                            return carryRisk + `, ${nextRisk.risk_type?.name}`;
                        } else {
                            return carryRisk + nextRisk.risk_type?.name
                        }
                        
                    }, '');
                    let riskPrevention = item.bitacora?.risks?.reduce((carryRisk, nextRisk, indexRisk) => {
                        if(indexRisk > 0) {
                            return carryRisk + `\n${nextRisk.risk_type?.action}`;
                        } else {
                            return carryRisk + nextRisk.risk_type?.action
                        }

                    }, '');
                    let address = '';

                    if(item.address) {
                        address = item.address.value;

                        if(address && item.address.municipality) {
                            if(item.address.municipality.name) {
                                address += ', ' + item.address.municipality.name;
                            }
                         
                            if(item.address.municipality.department) {
                                address += ', ' + item.address.municipality.department.name;
                            }
                        }
                    }

                    return {
                        id: item.id,
                        chatroomId: item.chatroom_id,
                        code: item.id,
                        order: item.position,
                        incidences: item.insidence_type_details,
                        userCode: userCode || '',
                        companyName: companyName || '',
                        risk: risks || '',
                        riskPrevention: riskPrevention,
                        name: customerName || '',
                        address: address || '',
                        status: item.statusId,
                        hasAvailableSurvey: item.hasAvailableSurvey,
                        uiOrder: ((item.statusId == 6 ? 60000000000000000 : 0) + item.position),
                        products: item.products?.map(product => ({
                            id: product.id,
                            name: product.name,
                            quantity: product.pivot.amount
                        }))
                        
                    }
                })
            }
        }
    } catch (error) {
        console.log(error);
        throw error;
    }
}

export default {
    onChangePassword,
    onValidateCustomerId,
    onGetBinnacle,
    onPostSurvey,
    onGetIncidenceTypes,
    onLogin,
    onPostIncidence,
    onUploadFile,
    onGetSurveyQuestions,
    onChangeOrderPosition,
    onChangeOrderStatus,
    onChangeBinnacleStatus,
    onPostDevice,
    onGetMessages,
    onSendMessage,
    onForgotPassword,
    onResetPassword,
    onGetCurrentIncidence,
    onGetCurrentOrder,
    onSignup,
    onCheckAvailableSurvey,
    onGetFeatures,
    onGetUserData,
    onGetOrders,
    alert: { error, success, prompt, info }
}