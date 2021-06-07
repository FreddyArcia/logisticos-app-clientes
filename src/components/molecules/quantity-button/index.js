import React, { useEffect, useState } from 'react';
import { Alert, TextInput, Text, View, TouchableOpacity, TouchableWithoutFeedback } from 'react-native'

const CustomTextInput = (props) => {
    let self = null;

    useEffect(() => {
        if(self) {
            self.focus();
        }
    }, [self]);

    return (
        <TextInput
                ref={value => self = value}
                value={props.value}
                style={{
                    fontSize: 15
                }}
                keyboardType='numeric'
                onChange={(event) => {                
                    const {text} = event.nativeEvent;

                    props.onChangeText(text);
                }}
                onBlur={() => {
                    if(!props.value) {
                       props.onChangeText("0");
                    }
                   props.onBlur();
                }}
                
        />
    );
}

const QuantityButton = (props) => {
   // const [count, setCount] = useState(props.count || 0);
    const [isInputSelected, setIsInputSelected] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);
    // const [tempCount, setTempCount] = useState(0);
    // const [pressCounter, setPressCounter] = useState(0);
    //const [counter, setCounter] = useState(0);
    //let touchTimeout = null;
    //let count = tempCount > 0 ? tempCount : props.count;
    let count = props.count;

    let counterComponent = null;

    useEffect(() => {
        setIsLoaded(true);

        return () => setIsLoaded(false);
    });

    if(!isLoaded) {
        return null;
    }

    /*
    useEffect(() => {
        setTempCount(props.count);
    }, [props.count]);
    
    
    useEffect(() => {
        let touchTimeout = setTimeout(() => {
            if(pressCounter) {
                setPressCounter(0);
            } else {
                props.onSetCount(tempCount);
            }
        }, 25);

        return () => clearTimeout(touchTimeout);
    }, [pressCounter]);
    */

    /*
    useEffect(() => {
        let touchTimeout = setTimeout(() => {
            setWhileSome(false);
        }, 100);

        return () => clearTimeout(touchTimeout);
    }, [tempCount]);

    useEffect(() => {
        if(whileSome) {
            props.onSetCount(tempCount);
        }
    }, [whileSome])*/

    /*
    useEffect(() => {
        let touchTimeout = null;
        if(counter > 0) {
            touchTimeout = setTimeout(() => {
                setCounter(counter - 1);
            }, 1);
        } else {
            props.onSetCount(tempCount);
        }

        return () => {
            if(touchTimeout) {
                clearTimeout(touchTimeout);
            }
        };
    }, [counter]);
    */

    const onSetCount = (value) => {      
       // setTempCount(value);
       // setPressCounter(pressCounter + 1);
        // setCounter(10);
        props.onSetCount(value);     
    }

    const onUpPress = () => {
        onSetCount(count + 1);
    }

    if(isInputSelected) {
        counterComponent = (
            <CustomTextInput 
                value={count.toString()}
                onBlur={() => {
                    setIsInputSelected(false);
                }}
                onChangeText={(value) => {
                    let valueToSet = 0;
                    if(value) {
                        if(!Number.isNaN(value)) {
                            let numValue = Number(value);
                            if(Number.isInteger(numValue)) {
                                valueToSet = numValue;
                            } else {
                                valueToSet = count;
                            }
                            
                        } else {
                            valueToSet = count;
                        }
                    } else {
                        valueToSet = value ;
                    }

                    onSetCount(valueToSet);

                }}
            />        
        );
    } else {
        counterComponent = (
            <Text        
                style={{
                        fontSize: 15
                }}
            >
                {count}
            </Text>
        );
    }

    /*
    const [isPressingIn, setIsPressingIn] = useState(0);
    const [isPressingOut, setIsPressingOut] = useState(false);

    useEffect(() => {
        let customTimeOut = null;
        
        customTimeOut = setTimeout(() => {
            if(isPressingOut) {
                if(!isPressingIn) {
                    setIsPressingOut(false);
                    props.onSetCount(tempCount);
                } else {
                    setIsPressingIn(0);
                }
            }
        }, 20);

        return () => {
            if(customTimeOut) {
                clearTimeout(customTimeOut);
            }
        }
    }, [isPressingOut, isPressingIn]);

    const onUpPressIn = () => {
        setTempCount(count + 1);
        setIsPressingIn(isPressingIn + 1);
    };

    const onUpPressOut = () => {
        setIsPressingOut(true);
    };
    */


    return (
        <View style={{
            flexDirection: 'row',
            backgroundColor: '#ffffff',
            width: props.width || 100,
            height: 40,
            alignItems: 'center',
            borderRadius: 10,
            borderStyle: props.borderStyle || 'dashed',
            borderWidth: 1,
            borderColor: 'rgba(249,22,116,1)'

        }}>
            {
                count > 0 ? (
                    <>
                    <TouchableOpacity 
                    style={{
                        flex:1,
                        justifyContent: 'center',
                        alignItems: 'center'
                    }}
                    onPress={() => {
                        if((count -1) <= 0) {
                            Alert.alert(
                                "Alerta",
                                "¿Desea remover el producto del carrito de compras?",
                                [
                                  { text: "Sí", onPress: () => onSetCount(count - 1) },
                                  { text: "No" }
                                ],
                                { cancelable: false }
                            );
                        } else {
                            onSetCount(count - 1);             
                        }
                        
                    }}>
                        <Text style={{
                            fontSize: 15
                        }}>-</Text>
                    </TouchableOpacity>
                    <TouchableWithoutFeedback 
                        style={{
                            flex:1,
                            justifyContent: 'center',
                            alignItems: 'center'
                        }}
                        onPress={() => {
                            setIsInputSelected(true);
                        }}
                    > 
                    { counterComponent }
                    </TouchableWithoutFeedback>
                    <TouchableOpacity style={{
                        flex:1,
                        justifyContent: 'center',
                        alignItems: 'center'
                    }}
                        onPress={onUpPress}
                        // onPressIn={onUpPressIn}
                        // onPressOut={onUpPressOut}
                    >
                        <Text style={{
                            fontSize: 15
                        }}>+</Text>
                    </TouchableOpacity>
                    </>
                ) : (
                    <TouchableOpacity
                        style={{
                            height: '100%',
                            width: '100%',
                            alignItems: 'center',
                            justifyContent: 'center',
                            
                        }}
                        onPress={() => {
                            onSetCount(1);
                        }}
                    >
                        <Text 
                            style={{
                                fontSize: 20
                            }}
                        >
                            Agregar
                        </Text>
                    </TouchableOpacity>
                )
            } 

        </View>
    );
}

export default QuantityButton;