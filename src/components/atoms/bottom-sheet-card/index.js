import React from  'react';
import { View } from 'react-native';
import styles from './style';

const BottomSheetCard = (props) => {
    
    return (
        <>
        {
            props.isSquare && 
            (
                <View style={props.style ? [styles.squareContainer, props.style] :  styles.squareContainer}>
                    { props.children }
                </View>
            )
        } 
        {
            !props.isSquare && 
            (
                <View style={props.style ? [styles.container, props.style] :  styles.container}>
                    { props.children }
                </View>
            )        
        }
        </>
    );
}

export default BottomSheetCard;