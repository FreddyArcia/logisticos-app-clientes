const getHigherDistance = (stores) => {
    let response = 0;

    stores?.forEach(store => {
        if(store.distance > response) {
            response = store.distance;
        } 
    });

    return response;
}

export default getHigherDistance;