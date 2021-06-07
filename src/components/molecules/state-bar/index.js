import React from 'react';
import styles from './style';
import { View } from 'react-native';
import { StateIcon } from '_atoms';

const firstStateActiveImage = require('_assets/firstStateActive.png'); 
const secondStateActiveImage = require('_assets/secondStateActive.png'); 
const thirdStateActiveImage = require('_assets/thirdStateActive.png'); 
const fourthStateActiveImage = require('_assets/fourthStateActive.png'); 

const firstStateInactiveImage = require('_assets/firstStateInactive.png'); 
const secondStateInactiveImage = require('_assets/secondStateInactive.png'); 
const thirdStateInactiveImage = require('_assets/thirdStateInactive.png'); 
const fourthStateInactiveImage = require('_assets/fourthStateInactive.png'); 

const firstStateMediumImage = require('_assets/firstStateMedium.png'); 
const secondStateMediumImage = require('_assets/secondStateMedium.png'); 
const thirdStateMediumImage = require('_assets/thirdStateMedium.png'); 
const fourthStateMediumImage = require('_assets/fourthStateMedium.png'); 

const StateBar = ({statusId}) => {
    const items = [
        statusId == 1 ? firstStateActiveImage : statusId > 1 ? firstStateInactiveImage : firstStateMediumImage,
        statusId == 2 ?  secondStateActiveImage : statusId > 2 ? secondStateInactiveImage: secondStateMediumImage,
        (statusId == 3 || statusId == 4) ? thirdStateActiveImage : statusId > 4 ? thirdStateInactiveImage:  thirdStateMediumImage,
        statusId == 5 ? fourthStateActiveImage : statusId > 5 ? fourthStateInactiveImage: fourthStateMediumImage
    ];

    return (
            <View
                style={styles.container}
            >
                {
                    items?.map((item, index) => 
                        <StateIcon 
                            imageUrl={item}
                            key={index.toString()}  
                        />
                    )
                }
            </View>
    );
}

export default StateBar;