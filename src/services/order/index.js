import {default as CoreService } from '../core/index';
import AsyncStorage from '@react-native-community/async-storage';


const post = (body) => {
    return new Promise((resolve, reject) => { 
        AsyncStorage
            .getItem('@UserData')
            .then((jsonValue) => { 
                const userData = jsonValue && JSON.parse(jsonValue);
            
                CoreService.post({
                    url: CoreService.orderUrl,
                    pathParams: null,
                    params: null,
                    headers: {
                        'tokenApi': userData.tokenApi,
                        'Key': userData.hash
                    },
                    body: body
                }, (item) => {
                    if(item && item.length > 0 && item[0].error) {
                        return {
                            error: item[0].error
                        }
                    } else {
                        return {
                            id: item.id
                        }
                    }
                }, (item) => {
                    return {
                        detalle: item.brief,
                        cuponesIds: item.couponsIds,
                        metodoPagoId: item.paymentMethodId,
                        direccionId: item.addressId,
                        tiempoEntregaId: item.deliveryTimeId
                    }
                })
                .catch((error) => { reject(error) })
                .then((result) => { resolve(result)});
            });
    });
}

const getItems = ({ p, rpp, query, params}) => {
    return new Promise((resolve, reject) => { 
        AsyncStorage
            .getItem('@UserData')
            .then((jsonValue) => { 
                const userData = jsonValue && JSON.parse(jsonValue);
            
                if(userData) {
                    CoreService.getItems({
                        url: CoreService.orderUrl,
                        p,
                        rpp,
                        query,
                        params,
                        headers: {
                            'tokenApi': userData.tokenApi,
                            'Key': userData.hash
                        }
                    }, (item) => {
                        let result = {
                            id: item.id,
                            totalPrice: item.precioTotal,
                            subtotal: item.subTotal,
                            tax: item.impuesto,
                            deliveryCost: item.precioEnvio,
                            creationDate: item.fechaCreacion,
                            brief: item.detalle,
                            addressId: item.direccionId,
                            statusId: item.estadoId,
                            deliveryDate: item.fechaEntrega,
                            lastUpdate: item.ultimaActualizacion,
                            deliveryCounterTime: item.tiempoEnvio,
                            paymentMethodId : item.metodoPagoId,
                            chatroomId : item.chatroomId,
                        }

                        if(item.direccion) {
                            const address = item.direccion;
                            result.address = {
                                id: address.id,
                                name: address.nombre,
                                longitude: address.longitud,
                                latitude: address.latitud,
                                address: address.direccion,
                                info: address.infoExtra
                            };
                        }

                        if(item.repartidor) {
                            const deliveryMan = item.repartidor;
                            result.deliveryMan = {
                                id: deliveryMan.id,
                                longitude: deliveryMan.longitud,
                                latitude: deliveryMan.latitud
                            };
                        }

                        if(item.tiendas) {
                            result.stores = item.tiendas.map(store => {
                                let response = {
                                    id: store.id,
                                    name: store.nombre,
                                    document:  store.documento,
                                    imageUrl: { 
                                        uri: store.urlImg 
                                    }
                                };
    
                                if(store.direccion) {
                                    response.address = {
                                        id: store.direccion.id,
                                        name: store.direccion.nombre,
                                        longitude: store.direccion.longitud,
                                        latitude: store.direccion.latitud,
                                        address: store.direccion.direccion,
                                        info: store.direccion.infoExtra
                                    };
                                }

                                return response;
                            });
                        }
                        
                        if(item.estadoPedido) {
                            const orderStatus = item.estadoPedido;
                            result.status = {
                                id: orderStatus.id,
                                name: orderStatus.nombre,
                            }                     
                        }
                        if(item.cupones) {
                            result.coupons = item.cupones.map((coupon) => {
                                return {
                                    id: coupon.id,
                                    name: coupon.nombre,
                                    couponTypeId: coupon.tipoCuponId,
                                    storesIds: coupon.tiendasIds,
                                    redeemableAmount: coupon.cantidadRedimible,
                                    endDate: coupon.fechaCaduca,
                                    discount: coupon.descuento
                                }
                            });
                        }
                        if(item.tiempoEntrega) {
                            const deliveryTime = item.tiempoEntrega;
                            result.deliveryTime = {
                                deliveryTypeId: deliveryTime.tipoEntregaId,
                                name: deliveryTime.nombre,
                                date: deliveryTime.fecha,
                                id: deliveryTime.id,
                                interval: deliveryTime.intervalo
                            }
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
                                    questionsCount: product.cantidadPreguntas,
                                    imageUrl: {
                                        uri: product.urlImg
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

const getItem = (id, params) => {
    return new Promise((resolve, reject) => { 
        AsyncStorage
            .getItem('@UserData')
            .then((jsonValue) => { 
                const userData = jsonValue && JSON.parse(jsonValue);
            
                CoreService.getItem({
                    url: `${CoreService.orderUrl}/item/${id}`,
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
                        id: item.id,
                        totalPrice: item.precioTotal,
                        subtotal: item.subTotal,
                        tax: item.impuesto,
                        deliveryCost: item.precioEnvio,
                        creationDate: item.fechaCreacion,
                        brief: item.detalle,
                        addressId: item.direccionId,
                        statusId: item.estadoId,
                        deliveryDate: item.fechaEntrega,
                        lastUpdate: item.ultimaActualizacion,
                        deliveryCounterTime: item.tiempoEnvio,
                        paymentMethodId : item.metodoPagoId,
                        chatroomId : item.chatroomId,
                    }

                    if(item.direccion) {
                        const address = item.direccion;
                        result.address = {
                            id: address.id,
                            name: address.nombre,
                            longitude: address.longitud,
                            latitude: address.latitud,
                            address: address.direccion,
                            info: address.infoExtra
                        };
                    }

                    if(item.repartidor) {
                        const deliveryMan = item.repartidor;
                        result.deliveryMan = {
                            id: deliveryMan.id,
                            longitude: deliveryMan.longitud,
                            latitude: deliveryMan.latitud
                        };
                    }

                    if(item.tiendas) {
                        result.stores = item.tiendas.map(store => {
                            let response = {
                                id: store.id,
                                name: store.nombre,
                                document:  store.documento,
                                distance:  store.distance,
                                imageUrl: { 
                                    uri: store.urlImg 
                                }
                            };

                            if(store.direccion) {
                                response.address = {
                                    id: store.direccion.id,
                                    name: store.direccion.nombre,
                                    longitude: store.direccion.longitud,
                                    latitude: store.direccion.latitud,
                                    address: store.direccion.direccion,
                                    info: store.direccion.infoExtra
                                };
                            }

                            return response;
                        });
                    }
                    
                    if(item.estadoPedido) {
                        const orderStatus = item.estadoPedido;
                        result.status = {
                            id: orderStatus.id,
                            name: orderStatus.nombre,
                        }                     
                    }
                    if(item.cupones) {
                        result.coupons = item.cupones.map((coupon) => {
                            return {
                                id: coupon.id,
                                name: coupon.nombre,
                                couponTypeId: coupon.tipoCuponId,
                                storesIds: coupon.tiendasIds,
                                redeemableAmount: coupon.cantidadRedimible,
                                endDate: coupon.fechaCaduca,
                                discount: coupon.descuento
                            }
                        });
                    }
                    if(item.tiempoEntrega) {
                        const deliveryTime = item.tiempoEntrega;
                        result.deliveryTime = {
                            deliveryTypeId: deliveryTime.tipoEntregaId,
                            name: deliveryTime.nombre,
                            date: deliveryTime.fecha,
                            id: deliveryTime.id,
                            interval: deliveryTime.intervalo
                        }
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
                                questionsCount: product.cantidadPreguntas,
                                imageUrl: {
                                    uri: product.urlImg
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
                .then((result) => { resolve(result) });

            });
    });
};


//TODO: get Item for order

const OrderService = {
    post,
    getItems,
    getItem
};



export default OrderService;