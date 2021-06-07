import React, {useState} from 'react';
import { CustomSearchBar, HeaderBar } from '_molecules';
import { SafeAreaView, KeyboardAvoidingView, TouchableOpacity, TouchableWithoutFeedback, TouchableHighlight, View, FlatList, StatusBar, ScrollView, TextInput, Text, Image } from 'react-native';
import { ButtonGroup, Input, Button } from 'react-native-elements';
import styles from './style';
import { BottomSheetCard, VerticalSeparator } from '_atoms';

const profileImage = require("../../assets/profile.png");

const UnsubscribeTemplate = (props) => {
    return (
        <SafeAreaView style={styles.container}>
                <KeyboardAvoidingView
                    behavior={Platform.OS == "ios" ? "padding" : "height"}
                    style={{
                        flex: 1
                    }}
                >        
                <StatusBar 
                    backgroundColor='rgba(249,22,116,1)' 
                    translucent={true} 
                    barStyle='light-content'/>
                <HeaderBar
                subtitle=""
                title="Cancelar tu subscripción"
                hasShoppingCart={false} addresses={null} hasBack={props.hasBack} onNavigateBack={props.onNavigateBack} />
                <View
                    style={{
                        paddingHorizontal: 15,
                        paddingTop: 30
                    }}
                >
                    <Text
                        style={{
                            fontSize: 30,
                            fontWeight: 'bold',
                            textAlign: 'center'
                        }}                    
                    >
                        Ejecuta esta acción solo si estás seguro de hacerlo
                    </Text>
                </View>
                <BottomSheetCard
                    style={{
                        padding: 0,
                        paddingHorizontal: 15,
                        paddingBottom: 5,
                        borderWidth: 0
                    }}
                >
                    {
                        props.codeHasBeenRequested && 
                        <ProfileForm 
                            data={props.data}
                            onSubmit={props.onSave}
                            onCancel={props.onRestartForm}
                        />
                    }
                    {
                        !props.codeHasBeenRequested && 
                        <View
                        style={ {
                            height: 'auto',
                            flexDirection: "column",
                            backgroundColor: "#ffffff",
                            borderTopRightRadius: 20,
                            borderTopLeftRadius: 20,
                            padding: 15,
                            width: "100%",
                            justifyContent: "flex-end",
                            alignSelf: "flex-end"
                        } }
                        >
                            <Button 
                                raised
                                onPress={ props.onRequestCode }
                                title="Solicitar código"
                                containerStyle= {  {
                                    width: "60%",
                                    height: 40,
                                    alignSelf: "center",
                                    flexBasis: "auto"
                                } }
                                buttonStyle= {  {
                                    backgroundColor: "rgba(249,22,116,1)"
                                } }
                            /> 
                        </View>             
                    }

                </BottomSheetCard>
                </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const ProfileForm = ({onSubmit, onCancel, data}) => {
    const [code, setCode] = useState("");

    const onPressButton = () => {
        onSubmit({
            code
        });
    }

    return (
        <View
        style={ {
            height: 'auto',
            flexDirection: "column",
            backgroundColor: "#ffffff",
            borderTopRightRadius: 20,
            borderTopLeftRadius: 20,
            padding: 15,
            width: "100%",
            justifyContent: "flex-end",
            alignSelf: "flex-end"
        } }
        >
            <View 
                style= { {
                    justifyContent: "center",
                    alignItems: "center",
                    flexDirection: "column",
                    height: 'auto'
                } }
            >
            <CodeInput 
                //value={ inputs[idx].value }
                onChangeValue = { (value) => setCode(value) } 
            />

            </View>
            <View
                style={{
                    flexDirection: 'row',
                    justifyContent: 'center'
                }}
            >
                <Button 
                        
                        title="Cancelar"
                        onPress={ onCancel }
                        titleStyle={{
                            color: "rgba(249,22,116,1)"
                        }}
                        containerStyle= {  {
                            width: "30%",
                            height: 40,
                            alignSelf: "center",
                            flexBasis: "auto",
                            marginRight: 5
                        } }
                        buttonStyle= {  {
                            backgroundColor: "transparent"
                        } }
                    />
                <Button 
                        raised
                        title="Enviar"
                        onPress={ onPressButton }
                        containerStyle= {  {
                            width: "30%",
                            height: 40,
                            alignSelf: "center",
                            flexBasis: "auto"
                        } }
                        buttonStyle= {  {
                            backgroundColor: "rgba(249,22,116,1)"
                        } }
                    />
            </View>
        </View>
    );
    
};


const CodeInput = (props) => {
    const [values, setValues] = useState([
        "",
        "",
        "",
        ""
    ]);
    let fieldsRef = []; 

    const onChangeValue = (value, idx) => {
        const newValues = values.map((item, itemIdx) => {
            if (itemIdx == idx) {
                item = value;
            }
            return item;
        });
        setValues(newValues);

        props.onChangeValue(newValues.reduce((previousValue, value) => {
            return previousValue + value;
        }, ""));

        if(value) {
            if(idx < 3) {
                fieldsRef[idx + 1].focus();
            }
        } else {
            if(idx > 0) {
                fieldsRef[idx - 1].focus();
            }
        }
    };

    return (
        <View style={ {
            flexDirection: 'column',
            height: 'auto',
            justifyContent: 'flex-start',
            alignItems: 'flex-start', 
            marginBottom: 10,
            paddingBottom: 16,
            paddingLeft: 10,
            paddingRight: 10
        }          
        }>
            <Text style={{
                fontSize: 12,
                fontWeight: 'bold',
                marginBottom: 5
            }}>Código</Text>
            <View style={ {
            flexDirection: 'row',
            height: 'auto',
        }          
        }>
            <TextInput
                ref={(value) => fieldsRef[0] = value}
                numberOfLines={1}
                keyboardType='numeric'
                maxLength={1}
                editable={true}
                style={
                    {  
                        textAlign:'center', 
                        justifyContent: 'center',
                        alignItems: 'center',
                        color: "black",
                        fontSize: 12 ,
                        borderWidth: 1,
                        borderRadius: 5,  
                        borderColor: 'rgba(0,0,0,0.5)',
                        marginRight: 5,
                        flex: 1,
                        flexGrow: 1,
                        height: 42,                     
                        paddingLeft: 10,
                        paddingRight: 10,
                    }
                }
                placeholder=""
                value={ values[0] }
                onChangeText={(text) => onChangeValue(text, 0)}
            />
            <TextInput
                ref={(value) => fieldsRef[1] = value}
                numberOfLines={1}
                keyboardType='numeric'
                maxLength={1}
                editable={true}
                style={
                    {
                        textAlign:'center',
                        justifyContent: 'center',
                        alignItems: 'center',
                        color: "black",
                        fontSize: 12 ,
                        borderWidth: 1,
                        borderRadius: 5,  
                        borderColor: 'rgba(0,0,0,0.5)',
                        marginRight: 5,
                        flex: 1,
                        flexGrow: 1,
                        height: 42,                     
                        paddingLeft: 10,
                        paddingRight: 10
                    }
                }
                placeholder=""
                value={ values[1] }
                onChangeText={(text) => onChangeValue(text, 1)}
            />
            <TextInput
                ref={(value) => fieldsRef[2] = value}
                numberOfLines={1}
                keyboardType='numeric'
                maxLength={1}
                editable={true}
                style={
                    {
                        textAlign:'center',
                        justifyContent: 'center',
                        alignItems: 'center',
                        color: "black",
                        fontSize: 12 ,
                        borderWidth: 1,
                        borderRadius: 5,  
                        borderColor: 'rgba(0,0,0,0.5)',
                        marginRight: 5,
                        flex: 1,
                        flexGrow: 1,
                        height: 42,                     
                        paddingLeft: 10,
                        paddingRight: 10
                    }
                }
                placeholder=""
                value={ values[2] }
                onChangeText={(text) => onChangeValue(text, 2)}
            />
            <TextInput
                ref={(value) => fieldsRef[3] = value}
                numberOfLines={1}
                keyboardType='numeric'
                maxLength={1}
                editable={true}
                style={
                    {
                        textAlign:'center',
                        justifyContent: 'center',
                        alignItems: 'center',
                        color: "black",
                        fontSize: 12 ,
                        borderWidth: 1,
                        borderRadius: 5,  
                        borderColor: 'rgba(0,0,0,0.5)',
                        flex: 1,
                        flexGrow: 1,
                        height: 42,                     
                        paddingLeft: 10,
                        paddingRight: 10
                    }
                }
                placeholder=""
                value={ values[3] }
                onChangeText={(text) => onChangeValue(text, 3)}
            />
            </View>
        </View>
    );
}

export default UnsubscribeTemplate;