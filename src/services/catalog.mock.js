import AsyncStorage from '@react-native-community/async-storage';
import * as FileSystem from 'expo-file-system';
import { Alert  } from 'react-native';

// const host = "https://dev.logisticos.co";
const host = "http://localhost:8000";

const dummyChat = {
    "current_page": 1,
    "data": [
        {
            "id": 1,
            "nombres": "jose@Gonzalez.com",
            "ownerId": 2,
            "isIncoming": false,
            "creationDate": "2021-05-04T01:44:22.000000Z",
            "message": "Hola",
            "userType": true
        },
        {
            "id": 2,
            "nombres": "maria@Gonzalez.com",
            "ownerId": 3,
            "isIncoming": true,
            "creationDate": "2021-05-04T01:44:22.000000Z",
            "message": "Hola",
            "userType": true
        }
    ],
    "first_page_url": "http://127.0.0.1:8000/api/chat/messages?page=1",
    "from": 1,
    "last_page": 1,
    "last_page_url": "http://127.0.0.1:8000/api/chat/messages?page=1",
    "links": [
        {
            "url": null,
            "label": "&laquo; Previous",
            "active": false
        },
        {
            "url": "http://127.0.0.1:8000/api/chat/messages?page=1",
            "label": "1",
            "active": true
        },
        {
            "url": null,
            "label": "Next &raquo;",
            "active": false
        }
    ],
    "next_page_url": null,
    "path": "http://127.0.0.1:8000/api/chat/messages",
    "per_page": 15,
    "prev_page_url": null,
    "to": 2,
    "total": 2
}

const dummyBinnacle = {
    "id": 1,
    "message": "Bitacora test",
    "dateHour": "2021-05-04T01:44:21.000000Z",
    "statusId": 1,
    "routeId": 1,
    "vehicleId": 1,
    "entryDate": null,
    "chatroom_id": 1,
    "inspections_count": 0,
    "route": {
        "id": 1,
        "name": "test",
        "description": "test description",
        "statusId": 1
    }
}

const dummyQuestions = {
    "current_page": 1,
    "data": [
        {
            "id": 1,
            "module": "Antes de encender el vehículo, verifique:",
            "created_at": "2021-05-04T01:44:21.000000Z",
            "updated_at": null,
            "question_submodules": [
                {
                    "id": 1,
                    "sub_module": "Condición para operar y documentos",
                    "question_module_id": 1,
                    "created_at": "2021-05-04T01:44:21.000000Z",
                    "updated_at": null,
                    "questions": [
                        {
                            "id": 1,
                            "question": "¿El vehículo se encuentra desinfectado de acuerdo al protocolo de bioseguridad?",
                            "min_vital": 1,
                            "field_type": 3,
                            "sub_module_id": 1,
                            "created_at": "2021-05-04T01:44:22.000000Z",
                            "updated_at": null
                        },
                        {
                            "id": 2,
                            "question": "¿Mi licencia de conducción esta vigente y es apta para operar este vehículo?",
                            "min_vital": 1,
                            "field_type": 3,
                            "sub_module_id": 1,
                            "created_at": "2021-05-04T01:44:22.000000Z",
                            "updated_at": null
                        },
                        {
                            "id": 3,
                            "question": "¿Mi estado de salud y descanso es adecuado para conducir?",
                            "min_vital": 0,
                            "field_type": 3,
                            "sub_module_id": 1,
                            "created_at": "2021-05-04T01:44:22.000000Z",
                            "updated_at": null
                        },
                        {
                            "id": 4,
                            "question": "Estoy libre de medicamentos, drogas o alcohol que puedan afectar mi desempeño como conductor",
                            "min_vital": 0,
                            "field_type": 3,
                            "sub_module_id": 1,
                            "created_at": "2021-05-04T01:44:22.000000Z",
                            "updated_at": null
                        },
                        {
                            "id": 5,
                            "question": "Tarjeta de propiedad original",
                            "min_vital": 1,
                            "field_type": 3,
                            "sub_module_id": 1,
                            "created_at": "2021-05-04T01:44:22.000000Z",
                            "updated_at": null
                        },
                        {
                            "id": 6,
                            "question": "Indicaciones para actuar ante un accidente ¿Están publicadas en cabina?",
                            "min_vital": 0,
                            "field_type": 3,
                            "sub_module_id": 1,
                            "created_at": "2021-05-04T01:44:22.000000Z",
                            "updated_at": null
                        }
                    ]
                }
            ]
        }
    ],
    "first_page_url": "http://127.0.0.1:8000/api/questions?page=1",
    "from": 1,
    "last_page": 1,
    "last_page_url": "http://127.0.0.1:8000/api/questions?page=1",
    "links": [
        {
            "url": null,
            "label": "&laquo; Previous",
            "active": false
        },
        {
            "url": "http://127.0.0.1:8000/api/questions?page=1",
            "label": "1",
            "active": true
        },
        {
            "url": null,
            "label": "Next &raquo;",
            "active": false
        }
    ],
    "next_page_url": null,
    "path": "http://127.0.0.1:8000/api/questions",
    "per_page": 200,
    "prev_page_url": null,
    "to": 2,
    "total": 2
};

const dummyIncidences = {
    "current_page": 1,
    "data": [
        {
            id: 1,
            depends: null,
            name: 'Test 1',
            userId: 1,
            statusId: 1,
            children_count: 2
        },
        {
            id: 2,
            depends: 1,
            name: 'Test 2',
            userId: 1,
            statusId: 1,
            children_count: 0
        },
        {
            id: 3,
            depends: 1,
            name: 'Test 3',
            userId: 1,
            statusId: 1,
            children_count: 0
        }
    ],
    "first_page_url": "http://127.0.0.1:8000/api/questions?page=1",
    "from": 1,
    "last_page": 1,
    "last_page_url": "http://127.0.0.1:8000/api/questions?page=1",
    "links": [
        {
            "url": null,
            "label": "&laquo; Previous",
            "active": false
        },
        {
            "url": "http://127.0.0.1:8000/api/questions?page=1",
            "label": "1",
            "active": true
        },
        {
            "url": null,
            "label": "Next &raquo;",
            "active": false
        }
    ],
    "next_page_url": null,
    "path": "http://127.0.0.1:8000/api/questions",
    "per_page": 200,
    "prev_page_url": null,
    "to": 2,
    "total": 2 
}

        // setOrders()
const dummyOrders = {
    "current_page": 1,
    "data": [
        {
            id: '1',
            code: '1',
            position: 1,
            comment: 'test',
            customerName: 'Alfirio',
            address: 'Calle ciega #171 - Mi casa',
            statusId: 1,
            products: [
                {
                    id: '1',
                    name: 'Costeña',
                    pivot: {
                        amount: 3
                    }
                }
            ]
        },
        {
            id: '2',
            code: '2',
            position: 2,
            comment: 'test',
            customerName: 'Alfirio',
            address: 'Calle ciega #171 - Mi casa',
            statusId: 1,
            products: [
                {
                    id: '1',
                    name: 'Costeña',
                    pivot: {
                        amount: 3
                    }
                }
            ]
        },
        {
            id: '3',
            code: '3',
            position: 3,
            comment: 'test',
            customerName: 'Alfirio',
            address: 'Calle ciega #171 - Mi casa',
            statusId: 1,
            products: [
                {
                    id: '1',
                    name: 'Costeña',
                    pivot: {
                        amount: 3
                    }
                }
            ]
        },
        {
            id: '4',
            code: '4',
            position: 4,
            comment: 'test',
            customerName: 'Alfirio',
            address: 'Calle ciega #171 - Mi casa',
            statusId: 1,
            products: [
                {
                    id: '1',
                    name: 'Costeña',
                    pivot: {
                        amount: 3
                    }
                }
            ]
        },
    ],
    "first_page_url": "http://127.0.0.1:8000/api/questions?page=1",
    "from": 1,
    "last_page": 1,
    "last_page_url": "http://127.0.0.1:8000/api/questions?page=1",
    "links": [
        {
            "url": null,
            "label": "&laquo; Previous",
            "active": false
        },
        {
            "url": "http://127.0.0.1:8000/api/questions?page=1",
            "label": "1",
            "active": true
        },
        {
            "url": null,
            "label": "Next &raquo;",
            "active": false
        }
    ],
    "next_page_url": null,
    "path": "http://127.0.0.1:8000/api/questions",
    "per_page": 200,
    "prev_page_url": null,
    "to": 2,
    "total": 2
};
// {
//     "id": 1,
//     "message": "Bitacora test",
//     "dateHour": "2021-04-28 23:27:02",
//     "statusId": 1,
//     "routeId": 1,
//     "vehicleId": 1,
//     "inspections_count": 2,
//     "route": {
//         "id": 1,
//         "name": "test",
//         "description": "test description",
//         "statusId": 1
//     }
// }

const info = (message) => {
    Alert.alert('Info', message, [
        {
            text: 'ok'
        }
    ], {
        cancelable: true
    })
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

const success = (message, onPress) => {
    Alert.alert('Exito', message, [
        {
            text: 'ok',
            onPress : onPress ? onPress : null
        }
    ], {
        cancelable: true
    })
}

const prompt = (message, {onDone, onCancel}) => {
    Alert.alert('Info', message, [
        {
            text: 'sí',
            onPress : onDone
        },
        {
            text: 'no',
            onPress : onCancel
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
        code: 'NOT_FOUND',
        error: error.error
    };

    switch(error.code) {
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
    
        let jsonResponse = {...dummyBinnacle};

        if(jsonResponse && jsonResponse.length > 0) {
            let mappedError = await mapError(jsonResponse[0]);

            if(mappedError.notAuthorized) {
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

    try {
        let jsonResponse = {...dummyIncidences};
        console.log(data, 'getChildren');
        if(data?.params?.parentId) {
            console.log('parentId', data.params.parentId);
            jsonResponse.data = jsonResponse.data.filter(item => item.depends == data.params.parentId);
        } else {
            jsonResponse.data = jsonResponse.data.filter(item => item.depends == null);
        }

        console.log(jsonResponse.data);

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
        const jsonResponse = {
            token: 'XO9',
            tokenAPI: 'XO9'
        }

        // console.log(host);
        // let response = await fetch(`${host}/api/login`, request);
    
        // let jsonResponse = await response.json();

        // if(jsonResponse && jsonResponse.length > 0) {
        //     return await mapError(jsonResponse[0]);
        // } else {
        //     const jsonValue = jsonResponse && JSON.stringify(jsonResponse);

        //     await AsyncStorage
        //             .setItem('@UserData', jsonValue);
    
        //     return jsonResponse;
        // }

        const jsonValue = jsonResponse && JSON.stringify(jsonResponse);

        await AsyncStorage
                .setItem('@UserData', jsonValue);

        return jsonResponse;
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

// {
//     "value": "test",
//     "imageUrl": "http://localhost:8000/mobile/files/img-161966017114408.png",
//     "incidenceTypeId": 1
// }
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
    
        let jsonResponse = dummyQuestions;

        if(jsonResponse && jsonResponse.length > 0) {
            return await mapError(jsonResponse[0]);
        } else {
            return {
                ...jsonResponse,
                data: jsonResponse.data.map(item => ({
                        id: item.id,
                        module: item.module,
                        questionSubmodules: item.question_submodules.map(question_submodule => ({
                            id: question_submodule.id,
                            subModule: question_submodule.sub_module,
                            questions: question_submodule.questions.map(question => ({
                                id: question.id,
                                title: question.question,
                                description: 'texto corto para describir algo',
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

        let response = await fetch(`${host}/api/binnacle/current/inspection`, {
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
    
        let jsonResponse = {...dummyChat};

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

// {
//     "statusId": 1,
//     "insidenceTypeId": 1,
//     "orderId": 2,
//     "name": "test",
//     "description": "test",
//     "id": 3,
//     "chatroomId": 4
// }
const onGetCurrentIncidence = async(data) => {

    return {
        notFound: true,
        error: 'NOT_FOUND'
    }
    // return {
    //     statusId: 1,
    //     orderId: 1,
    //     name: 'test',
    //     description: 'test',
    //     id: 3,
    //     chatroomId: 4
    // }
}

const onGetCurrentOrder = async () => {
    const jsonResposne = {
        id: '1',
        code: '1',
        position: 1,
        comment: 'test',
        statusId: 1,
        bitacora: {
            risks: [
                {
                    name: 'Test'
                }
            ]
        },
        user: {
            person: {
                name: 'Alfirio'
            }
        },
        address: {
            value: 'street',
            municipality: {
                name: 'minucipality',
                department: {
                    name: 'department'
                }
            }
        },
        products: [
            {
                id: '1',
                name: 'Costeña',
                pivot: {
                    amount: 3
                }
            }
        ]
    };

    const onConvert = item => {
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

    // return {
    //     notFound: true
    // }
    return onConvert(jsonResposne);
};

const onSignup = async () => {

};

const onCheckAvailableSurvey = async () => {
    return {
        hasAvailableSurvey: true 
    }
}

const onValidateCustomerId = async (data) => {
    try {
        // const userData = await getUserData();

        // if(!userData) {
        //     return {
        //         error : 'No está autenticado',
        //         code : 'NOT_AUTHENTICATED',
        //         notAuthenticated: true
        //     };
        // }
        // const { tokenAPI, token } = userData;

        // let response = await fetch(`${host}/api/order/current/hasavailablesurvey`, {
        //     method: 'GET',
        //     headers: {
        //         'Content-Type' : 'application/json',
        //         'X-TOKEN-API': tokenAPI,
        //         'X-KEY': token
        //     }
        // });

        // let jsonResponse = await response.json();

        // if(jsonResponse && jsonResponse.length > 0) {
        //     let mappedError = await mapError(jsonResponse[0]);

        //     if(mappedError.notAuthorized || mappedError.notAuthenticated) {
        //         await AsyncStorage
        //                 .removeItem('@UserData');
        //     }

        //     return mappedError;
        // } else {
        //     return jsonResponse;
        // }
    } catch (error) {
        console.log(error);
        throw error;
    }
}


export default {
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
    alert: { error, success, prompt, info }
}