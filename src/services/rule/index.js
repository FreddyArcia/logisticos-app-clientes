import {default as CoreService } from '../core/index';

const getItems = ({ p, rpp, query, params}) => {
    return new Promise((resolve, reject) => { 
        CoreService.getItems({
            url: CoreService.ruleUrl,
            p,
            rpp,
            query,
            params,
            headers: null
        }, (item) => {
            let response = {
                id: item.id,
                key: item.key,
                description: item.description,
            }
            return response
        })
        .catch((error) => { reject(error) })
        .then((result) => { resolve(result)});
    });
};

const RuleService = {
    getItems
};



export default RuleService;