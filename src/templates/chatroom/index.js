import React, {useState, useEffect} from 'react';
import { TextInput, SafeAreaView, KeyboardAvoidingView, View, StatusBar, TouchableWithoutFeedback, Text, ScrollView, ImageBackground, Image, FlatList } from 'react-native';
import { CustomSearchBar, HeaderBar } from '_molecules';
import { OrderList, OrderModal } from '_organisms';
import styles from './style';
import { VerticalSeparator, BottomSheetCard } from '_atoms';
import Icon from 'react-native-vector-icons/FontAwesome';
import { Button } from 'react-native-elements';

const ChatroomTemplate = (props) => {
    const [message, setMessage] = useState(null);
    const getKey = (item, index) => {
        let response = '';

        if(!item.id) {
            response = item.tempId;
        }

        if(!item.tempId) {
            response = item.id;
        }

        return response.toString();
    };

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
            <SimpleHeaderBar 
                title={props.title}
                onBackButton={props.onNavigateBack}
            />
            <View
                style={{
                    paddingTop: 10,
                    flex: 1
                }}
            >
                {
                    props.messages && 
                    <FlatList
                        inverted
                        onEndReached={props.onEndReached}
                        showsVerticalScrollIndicator={false}
                        data={props.messages}
                        keyExtractor={getKey}
                        renderItem={({ item }) => <ChatBubble data={item}  onSendMessage={props.onSendMessage} />}                    
                    />
                }
            </View>
            <BottomSheetCard
                style={{
                    padding: 0,
                    paddingHorizontal: 15,
                    paddingBottom: 5,
                    borderWidth: 0
                }}
                isSquare
            >
                <VerticalSeparator opacity={0.3}/>
                <View
                    style={{
                        marginTop: 5,
                        flexDirection: 'row',
                        width: '100%',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}
                >
                    <View
                        style={{
                            backgroundColor: 'rgba(0,0,0,0.2)',
                            minHeight: 40,
                            maxHeight: 80,
                            flex: 7,
                            padding: 2,
                            borderRadius: 10,
                            overflow: 'hidden'
                        }}
                    >
                        <TextInput
                            placeholder="Escribir mensaje"
                            onChangeText={setMessage}
                            value={message}
                            multiline
                            textAlignVertical="center"
                            style={{
                                backgroundColor: '#ffffff',
                                minHeight: 40,
                                width: '100%',
                                borderRadius: 10,
                                paddingHorizontal: 5
                            }}
                        />
                    </View>
                    <Text
                        onPress={() => {
                            props.onSendMessage(message);
                            setMessage(null);
                        }}
                        style={{
                            color: 'rgba(249,22,116,1)',
                            flex: 3,
                            textAlign: 'center'
                        }}
                    >
                        Enviar
                    </Text>
                </View>
            </BottomSheetCard>
        </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const ChatBubble = (props) => {
    const data = props.data;
    const tempId = data.tempId;
    const message = data.message;
    const creationDate = data.creationDate;
    const isIncoming = data.isIncoming;
    const name = data.name;
    const isSending = data.isSending;
    const hasError = data.hasError || false;
    const direction = isIncoming ? 'left' : 'right';

    let timeToShow = '';

    if(isSending) {
        timeToShow = 'enviando...';
    } else if(hasError) {
        timeToShow = 'Ha sucedido un error enviando \nPresione para reenviar';
    } else {
        const originalDate = new Date(creationDate);
        const nowDate = new Date();
        // originalDate.setTime(originalDate.getTime() + (nowDate.getTimezoneOffset() * 60000));
        // nowDate.setTime(nowDate.getTime() - (nowDate.getTimezoneOffset() * 60000));
        let timeFromNow = Math.abs((nowDate - originalDate) / 1000);
    
        if(timeFromNow >= 3600) { 
            let hours = originalDate.getHours();
            let minutes = originalDate.getMinutes();
            
            const hour =  ("00".substr((hours).toString().length) + hours) + ':' + ("00".substr((minutes).toString().length) + minutes);
            const date =  originalDate.getDate() + '/' + (originalDate.getMonth() + 1) + '/' + originalDate.getFullYear();
            timeToShow = `Enviado a las ${hour} \n${date}`;
        } else if(timeFromNow >= 60) {
            const minutes = Math.round(timeFromNow / 60);
            timeToShow = `Enviado hace ${minutes} minutos`;    
        } else {
            const seconds = Math.round(timeFromNow);
            timeToShow = `Enviado hace ${seconds} segundos`;    
        }
    }





    return (
        <View
            style={{
                marginVertical: 5,
                marginHorizontal: 15,
                maxWidth: '60%',
                alignSelf: direction == 'left' ? 'flex-start' : 'flex-end',
                height: 'auto',
            }}
        >
            <BubbleBox
                direction={direction}
            >
                {
                    isIncoming && 
                    <Text
                        style={{
                            fontSize: 12,
                            fontWeight: 'bold'
                        }}
                    >
                        {name}
                    </Text>
                }
                <Text
                    style={{
                        marginVertical: 10,
                        color: '#a3a3a3'
                    }}
                >{message}</Text>
                {
                    !hasError && 
                    <Text
                        style={{
                            fontSize: 8
                        }}
                    >
                        {timeToShow}
                    </Text>
                }
                {
                    hasError && 
                    <Text
                        onPress={() => {
                            props.onSendMessage(message, tempId);
                        }}
                        style={{
                            fontSize: 8
                        }}
                    >
                        {timeToShow}
                    </Text>                  
                }
            </BubbleBox>
            <BubbleArrow 
                direction={direction}         
            />
        </View>
    );
}

const BubbleArrow = (props) => {
    let firstAditionalStyles = null;
    let secondAditionalStyles = null;

    if(props.direction == 'left') {
        firstAditionalStyles = {
            left: -10,  
            borderRightColor: 'transparent',
            borderRightWidth: 10,
            transform: [
                {rotate: '90deg'}
            ]           
        };
        secondAditionalStyles = {
            left: -6,
            borderRightColor: 'transparent',
            borderRightWidth: 8,
            transform: [
                {rotate: '90deg'}
            ]           
        }
    } else {
        firstAditionalStyles = {
            right: -10,  
            borderLeftColor: 'transparent',
            borderLeftWidth: 10,
            transform: [
                {rotate: '-90deg'}
            ]           
        };
        secondAditionalStyles = {
            right: -6,
            borderLeftColor: 'transparent',
            borderLeftWidth: 8,
            transform: [
                {rotate: '-90deg'}
            ]           
        }
    }

    return (
        <>
            <View 
                style={{
                    position: 'absolute',
                    top: 0,
                    width: 0,
                    height: 0,
                    backgroundColor: 'transparent',
                    borderStyle: 'solid',
                    borderTopWidth: 10,
                    borderTopColor: 'rgba(0,0,0,0.1)',
                    zIndex: 9,
                    ...firstAditionalStyles         
                }}
            >
            </View>   
            <View 
                style={{
                    position: 'absolute',
                    top: 2,
                    width: 0,
                    height: 0,
                    backgroundColor: 'transparent',
                    borderStyle: 'solid',
                    borderTopWidth: 8,
                    borderTopColor: '#ffffff',
                    zIndex: 11, 
                    ...secondAditionalStyles
                }}
            >
            </View>
       
        </>
    )
}

const BubbleBox = (props) => {
    const aditionalStyles = props.direction == 'left' ? { borderTopRightRadius: 5 } : { borderTopLeftRadius: 5 } 

    return (
        <View
            style={{
                padding: 2,
                borderBottomLeftRadius: 5,
                backgroundColor: 'rgba(0,0,0,0.1)',
                zIndex: 10,
                ...aditionalStyles
            }}
        >
            <View
                style={{
                    paddingHorizontal: 10,
                    paddingVertical: 2,
                    borderBottomRightRadius: 5,
                    borderBottomLeftRadius: 5,
                    backgroundColor: '#ffffff',
                    zIndex: 10,
                    ...aditionalStyles 
                }}
            >
                {props.children}
            </View>
        </View>
    );
}

const SimpleHeaderBar = ({ title, onBackButton }) => {
    return (
        <View>
            <View
                style={{
                    alignSelf: 'flex-start',
                    flexDirection: 'row',
                    justifyContent: 'flex-start',
                    width: '100%',
                    height: 50,
                    marginTop: 10,
                }}
            >
                <View style={{
                    alignSelf: 'flex-start',
                    justifyContent: 'center',
                    alignItems: 'flex-end',
                    height: '100%',
                    width: '20%'
                }}>
                    <Button
                        icon={
                            <Icon
                            name="arrow-left"
                            size={20}
                            color="rgba(249,22,116,1)"
                            />
                        }
                        
                        onPress={ onBackButton }
                        containerStyle= {  {
                            width: 50,
                            alignSelf: "center",
                            flexBasis: "auto"
                        } }
                        buttonStyle= {  {
                            backgroundColor: "transparent"
                        } }        
                    />
                </View>
                <View style={{
                        justifyContent: 'center',
                        alignItems: 'center',
                        height: '100%',
                        width:'60%',
                        overflow: 'hidden'
                    }}>
                        <View style={{borderWidth:0, alignSelf:'center'}}>
                            <Text 
                                numberOfLines={1} 
                                style={{fontSize: 18, width:'100%', alignSelf: 'center' }}
                            >
                                {title}
                            </Text>
                        </View>

                    </View>
            </View>
            <View 
                style={{
                    width: '100%',
                    height: 10,
                    backgroundColor: '#F3F3F3'
                }}
            ></View>
        </View>
    );
}

export default ChatroomTemplate;