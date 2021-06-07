import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    placeholderStyle: {
        fontSize: 14,
        color: '#A3A3A3',
        fontWeight: '700'
    },
    labelContainerStyle: {
        width: '100%',
        paddingHorizontal: 10
    },
    pickerStyle: {
        backgroundColor: '#ECF0F1', 
        height: 40,  
        paddingRight: 5, 
        paddingHorizontal: 0
    },
    inputContainerStyle: {
        marginBottom: 0,
        marginTop: 0,
        flexDirection: 'row',
        borderRadius: 5,
        backgroundColor: '#ECF0F1',
        borderBottomColor: 'transparent',
        borderBottomWidth: 0,
        height: 30,
        paddingHorizontal: 5      
    },
    dropDownStyle: {
        backgroundColor: '#fafafa', 
        alignSelf: 'center'
    },
    itemStyle: {
        justifyContent: 'flex-start',
        zIndex: 11,
    },
    pickerLabelStyle: {
        paddingHorizontal: 5
    },
    labelStyle:{
        fontSize: 15,
        color: '#737373',
        fontWeight: '700'
    },
    pickerContainerStyle: {
        height: 30,
        width: '100%',
        paddingHorizontal: 10,
        marginBottom: 5
    },
    fontStyle : {
        fontSize: 14,
        color: '#535353',
        fontWeight: '700'
    }
});

export default styles;
