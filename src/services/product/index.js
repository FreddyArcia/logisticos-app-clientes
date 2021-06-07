import {default as CoreService } from '../core/index';

const getItems = ({ p, rpp, query, params}) => {
    return new Promise((resolve, reject) => { 
        CoreService.getItems({
            url: CoreService.productUrl,
            p,
            rpp,
            query,
            params,
            headers: null
        }, (item) => {
            let response = {
                id: item.id,
                name: item.titulo,
                description: item.detalle,
                price: item.precio,
                storeId: item.tiendaId,
                unitPrice: item.precioPorUnidad,
                statusId: item.estadoId,
                parentId: item.dependeId,
                questionsCount: item.cantidadPreguntas,
                imageUrl: {
                    uri: item.urlImg
                }
            }

            if(item.tienda) {
                let store = item.tienda;

                response.store = {
                    id: store.id,
                    name: store.nombre,
                    document:  store.documento,
                    allowSchedule: store.aceptaPrograma,
                    startTime:  store.horaApertura,
                    endTime:  store.horaCierre,
                    imageUrl: { 
                        uri: store.urlImg 
                    }
                } 
              
                if(store.distance) {
                    response.store.distance = store.distance;
                }

                if(store.direccion) {
                    response.store.address = {
                        id: store.direccion.id,
                        name: store.direccion.nombre,
                        longitude: store.direccion.longitud,
                        latitude: store.direccion.latitud,
                        address: store.direccion.direccion,
                        info: store.direccion.infoExtra
                    };
                }
            }

            if(item.promociones) {
                response.promotions = item.promociones.map(promocion => {
                    return {
                        type: promocion.tipo,
                        amount: promocion.monto,
                        description: promocion.descripcion
                    }
                })
            }
            
            return response
        })
        .catch((error) => { reject(error) })
        .then((result) => { resolve(result)});
    });
};

const getExtras = (id) => {
    return new Promise((resolve, reject) => { 
        CoreService.getItems({
            url: `${CoreService.productUrl}/extras/${id}`,
            p: null,
            rpp: 200,
            query: null,
            params: null,
            headers: null
        }, (item) => {
            let response = {
                id: item.id,
                text: item.texto,
                requiredChoices: item.cantRespuesta,
                typeId: item.tipoPreguntaId,
                choices: item.opciones.map(subitem => {
                    return {
                        id: subitem.id,
                        text: subitem.titulo,
                        price: subitem.precio,
                        productId: subitem.productoId,                  
                    }
                })
            };

            return response
        })
        .catch((error) => { reject(error) })
        .then((result) => { resolve(result)});
    }); 
}

const ProductService = {
    getItems,
    getExtras
};



export default ProductService;