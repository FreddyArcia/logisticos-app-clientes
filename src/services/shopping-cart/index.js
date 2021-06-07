import {default as CoreService } from '../core/index';
import AsyncStorage from '@react-native-community/async-storage';

const processProduct = ({id, quantity}) => {
    return new Promise((resolve, reject) => { 
        AsyncStorage
            .getItem('@UserData')
            .then((jsonValue) => { 
                const userData = jsonValue && JSON.parse(jsonValue);
            
                if(userData) {
                    CoreService.post({
                        url: CoreService.shoppingCartUrl,
                        pathParams: {
                            path: 'procesar-producto/{id}/{quantity}',
                            items: {
                                id,
                                quantity
                            }
                        },
                        params: null,
                        headers: {
                            'tokenApi': userData.tokenApi,
                            'Key': userData.hash
                        }
                    }, (item) => {
                        return null;
                    })
                    .catch((error) => { reject(error) })
                    .then((result) => { resolve(result)});
                }
            });
    });
};

const processProducts = ({ids, quantity}) => {
    return new Promise((resolve, reject) => { 
        AsyncStorage
            .getItem('@UserData')
            .then((jsonValue) => { 
                const userData = jsonValue && JSON.parse(jsonValue);
            
                if(userData) {
                    CoreService.post({
                        url: CoreService.shoppingCartUrl,
                        pathParams: {
                            path: 'procesar-productos/{quantity}',
                            items: {
                                quantity
                            }
                        },
                        params: {
                            ids
                        },
                        headers: {
                            'tokenApi': userData.tokenApi,
                            'Key': userData.hash
                        }
                    }, (item) => {
                        return null;
                    })
                    .catch((error) => { reject(error) })
                    .then((result) => { resolve(result)});
                }
            });
    });
};

const cleanShoppingCartProduct = () => {
    return new Promise((resolve, reject) => { 
        AsyncStorage
            .getItem('@UserData')
            .then((jsonValue) => { 
                const userData = jsonValue && JSON.parse(jsonValue);
            
                if(userData) {
                    CoreService.remove({
                        url: CoreService.shoppingCartUrl,
                        pathParams: {
                            path: 'vaciar'
                        },
                        params: null,
                        headers: {
                            'tokenApi': userData.tokenApi,
                            'Key': userData.hash
                        }
                    })
                    .catch((error) => { reject(error) })
                    .then((result) => { resolve(result)});
                }
            });
    });
};

const getItem = (params) => {
    return new Promise((resolve, reject) => { 
        AsyncStorage
            .getItem('@UserData')
            .then((jsonValue) => { 
                const userData = jsonValue && JSON.parse(jsonValue);
            
                if(userData) {
                    CoreService.getItem({
                        url: CoreService.shoppingCartUrl,
                        pathParams: null,
                        params,
                        headers: {
                            'tokenApi': userData.tokenApi,
                            'Key': userData.hash
                        }
                    }, (item) => {
                        if(item.error) {
                            return item;
                        }

                        let result = {
                            id: item.id
                        }
                        
                        if(item.productos) {
                            result.products = item.productos.map((product) => {
                                let response = {
                                    id: product.id,
                                    name: product.titulo,
                                    description: product.detalle,
                                    price: product.precio,
                                    storeId: product.tiendaId,
                                    quantity: product.cantidad,
                                    parentId: product.dependeId,
                                    imageUrl: {
                                        uri: product.urlImg
                                    }
                                }

                                if(product.tienda) {
                                    response.store = {
                                        id: product.tienda.id,
                                        name: product.tienda.nombre,
                                        document:  product.tienda.documento,
                                        allowSchedule:  product.tienda.aceptaPrograma,
                                        startTime:  product.tienda.horaApertura,
                                        endTime:  product.tienda.horaCierre,
                                        imageUrl: { 
                                            uri: product.tienda.urlImg 
                                        }
                                    } 

                                    
                                    if(product.tienda.distance) {
                                        response.store.distance = product.tienda.distance;
                                    }
                                    
                                    if(product.tienda.direccion) {
                                        response.store.address = {
                                            id: product.tienda.direccion.id,
                                            name: product.tienda.direccion.nombre,
                                            longitude: product.tienda.direccion.longitud,
                                            latitude: product.tienda.direccion.latitud,
                                            address: product.tienda.direccion.direccion,
                                            info: product.tienda.direccion.infoExtra
                                        };
                                    }
                                }
                
                                if(product.promociones) {
                                    response.promotions = product.promociones.map(promocion => {
                                        return {
                                            type: promocion.tipo,
                                            amount: promocion.monto,
                                            description: promocion.descripcion
                                        }
                                    })
                                }
                                return response
                            });
                        }
    
                        
    
                        return result;
                    })
                    .catch((error) => { reject(error) })
                    .then((result) => { resolve(result)});
                }


            });
    });
};

const ShoppingCartService = {
    // post,
    getItem,
    processProduct,
    processProducts,
    cleanShoppingCartProduct
};



export default ShoppingCartService;