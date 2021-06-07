import React, {useState} from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import styles from './style';
import DropDownPicker from 'react-native-dropdown-picker';
import { Picker } from '@react-native-picker/picker';
//import ModalSelector from '../../../../external-components/react-native-modal-selector';
import ModalSelector from '../../../external-components/react-native-modal-selector';

const CustomPicker = (props) => {
    const [value, setValue] = useState(null);
    const label = props.label;
    const searchable = props.searchable;
    const items = props.items;
    const onChangeItem = props.onChangeItem;
    const searchablePlaceholder = props.searchablePlaceholder;
    const onConverter = props.onConverter;
    const pickerContainerStyle = StyleSheet.flatten([
        styles.pickerContainerStyle,
        props.pickerContainerStyle
    ])
    const zIndex = props.zIndex || 5000;

    if(props.useModalPicker) {
        return (
            <View
                style={pickerContainerStyle}
            >
               <ModalSelector
                    title={props.title || 'title'}
                    titleStyle={{
                        color: '#0f1e15',
                        fontWeight: '700',            
                        fontSize: 20,
                        textAlign: 'center'    
                    }}
                    cancelContainerStyle={{
                        height: 0,
                        padding: 0,
                        margin: 0,
                        display: 'none'
                    }}
                    backdropPressToClose={true}
                    optionContainerStyle={{
                        backgroundColor: '#ffffff'
                    }}
                    optionTextStyle={{
                        color: '#0f1e15',
                        fontWeight: '700'
                    }}
                    optionStyle={{
                        borderBottomWidth: 0
                    }}
                    //selectedKey={props.selectedValue}
                    keyExtractor= {item => item.value}
                    data={items?.map((item, index) => {
                        const converted = onConverter(item);
                        return converted;
                    })}
                    initValue="Seleccionar"
                    onChange={(option) => {
                        console.log(option);
                        setValue(option.label ? option.label : null);
                        onChangeItem(option.value);
                    }} >
                        {
                            value !== null && 
                            <View
                                style={{
                                    flexDirection:'row',
                                    justifyContent: 'space-between'
                                }}
                            >
                                <Text>{value}</Text>
                                <Icon
                                    name='caret-down'
                                    size={20}
                                    color='#a3a3a3'
                                />  
                            </View>
                        }
                        {
                            value === null &&
                            <View
                                style={{
                                    flexDirection:'row',                          
                                    justifyContent: 'space-between'
                                }}
                            >
                                <Text>Seleccionar</Text>
                                <Icon
                                    name='caret-down'
                                    size={20}
                                    color='#a3a3a3'
                                />  
                            </View>
                        }
                        
                </ModalSelector>  
            </View>
        );
    }

    if(props.useNative) {
        return (
            <View
                style={pickerContainerStyle}
            >
                <Picker
                selectedValue={props.selectedValue}
                style={{height: 50, fontSize: 14}}
                itemStyle={{fontSize: 14, height: 50}}
                onValueChange={onChangeItem}>
                    {
                        items?.map((item, index) => {
                            const converted = onConverter(item);

                            return (
                                <Picker.Item 
                                    key={index.toString()} 
                                    label={converted.label}
                                    value={converted.value} 
                                    />
                            );
                        })
                    }
                </Picker>                 
            </View>
        );
    }

    return (
        <>
        { 
            label && 
            <View 
            style={styles.labelContainerStyle}>
                <Text
                    style={styles.labelStyle}
                >
                    { label }
                </Text>
            </View> 
        }
        {
            items && 
            <DropDownPicker
                zIndex={zIndex}
                searchable={searchable}
                items={items?.map(onConverter)}
                customArrowUp={() => 
                    <Icon
                        name='caret-up'
                        size={20}
                        color='rgba(249,22,116,1)'
                    />                            
                }
                customArrowDown={() => 
                    <Icon
                        name='caret-down'
                        size={20}
                        color='rgba(249,22,116,1)'
                    />                            
                }
                placeholderStyle={styles.placeholderStyle}
                selectedLabelStyle={styles.fontStyle}
                labelStyle={styles.pickerLabelStyle}
                searchableError={() => <Text>No se han encontrado resultados</Text>}
                searchablePlaceholder={searchablePlaceholder}
                containerStyle={pickerContainerStyle}
                placeholder="Seleccionar"
                style={styles.pickerStyle}
                itemStyle={styles.itemStyle}
                dropDownStyle={styles.dropDownStyle}
                onChangeItem={onChangeItem}
            /> 
        }
        </>
    )
}

export default CustomPicker;
