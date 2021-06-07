const getDeliveryCost = (baseCost, baseDistance, distanceInterval, costPerDistanceInterval, distance) => {
    let response = baseCost;

    if(distance > baseDistance) {
        const newDistance = distance - baseDistance;
        const intervals = Math.floor(newDistance / distanceInterval);
        const extraCost = intervals * costPerDistanceInterval;
        response += extraCost;
    }

    return response;
}

export default getDeliveryCost;