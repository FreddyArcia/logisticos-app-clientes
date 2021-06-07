import {default as CoreService } from '../core/index';

const getItems = ({ p, rpp, query, params}) => {
    return new Promise((resolve, reject) => {
        CoreService.getItems({
            url: CoreService.storeUrl,
            p,
            rpp,
            query,
            params,
            headers: null
        }, (item) => {
            let response = {
                id: item.id,
                name: item.nombre,
                document:  item.documento,
                allowSchedule:  item.aceptaPrograma,
                startTime:  item.horaApertura,
                endTime:  item.horaCierre,
                imageUrl: { 
                    uri: item.urlImg 
                }
            };

            if(item.distance) {
                response.distance = item.distance;
            }
            
            return response;
        })
        .catch((error) => { reject(error) })
        .then((result) => { resolve(result)});     
    });
};

const StoreService = {
    getItems
};



export default StoreService;