import React, {useEffect, useState, useContext } from 'react';
import { Modal, View, Text, TouchableWithoutFeedback, ActivityIndicator, FlatList, Alert } from 'react-native';
import styles from './style';
import { Image, Button } from 'react-native-elements';
import { QuantityButton } from '_molecules';
import { VerticalSeparator } from '_atoms';
import { AppContext, currencyFormat } from '_utils';
import { CheckBox } from 'react-native-elements';
import { ProductService } from '_services';

const ProductExtraModal = ({isModalVisible, onModalClose, product}) => {
    const [questions, setQuestions] = useState(null);

    useEffect(() => {
        if(product) {
            ProductService
            .getExtras(product.id)
            .catch(e => console.log(e))
            .then(response => {
                if(response?.data) {
                    setQuestions(response.data);
                }
            })
        }
    }, [product]);


    return (
        <Modal
        
        animationType="slide"
        transparent={true}
        visible={isModalVisible}
        onRequestClose={() => {
          //Alert.alert("Modal has been closed.");
        }}
      >
        {  product &&
            <View style={styles.centeredView}>
                <TouchableWithoutFeedback onPress={onModalClose}>
                <View  
                    style={{
                        position: 'absolute', 
                        backgroundColor: 'transparent', 
                        height: '100%', 
                        width:'100%'
                    }}
                >           
                </View>
                </TouchableWithoutFeedback>
                <Text style={{color: '#ffffff'}} onPress={onModalClose}>Presione acá para cerrar</Text>
                <View style={styles.modalView}>
                    <View style={{width: '100%', flex: 1}}>
                        <ProductDetail
                            product={product}
                            questions={questions}
                            onModalClose={onModalClose}
                        />
                    </View>
                </View>
            </View>
        }
      </Modal>
      );
}

const ProductDetail = ({product, questions, onModalClose}) => {
    //TODO: subir la lógica a unos componentes arriba
    const { addShoppingCartProducts } = useContext(AppContext);
    const [selectedChoices, setSelectedChoices] = useState([]);
    const [amount, setAmount] = useState(0);

    const onSetChoices = (question, choices) => {
        console.log(question, choices);
        if(selectedChoices?.length > 0) {
            let newChoices = [...selectedChoices];
            const choiceIndex = newChoices.findIndex(item => item.questionId == question.id);

            if(choiceIndex > -1) {
                newChoices[choiceIndex].choices = choices;
                setSelectedChoices(newChoices);  
            } else {
                setSelectedChoices([...newChoices, ...[{
                    questionId: question.id,
                    choices,              
                }]]);  
            }
        } else {
            setSelectedChoices([
                {
                    questionId: question.id,
                    choices,
                }
            ]);
        }
    };

    useEffect(() => {
        setAmount(selectedChoices.reduce((carry, current) => {
            return carry + current.choices.reduce((subcarry, subcurrent) => subcurrent.price + subcarry, 0);
        }, 0));
    }, [selectedChoices]);

    const onAdd = () => {
        let messages = [];
        let questionsToEvaluate = questions.filter(item => {
            return [1,2].includes(item.typeId);
        });

        questionsToEvaluate.forEach(item => {
            let isIn = selectedChoices.some(subitem => subitem.questionId == item.id);

            if(!isIn) {
                messages.push(`La pregunta: "${item.text}" es obligatoria`);
            } else {
                let selectedChoice = selectedChoices.find(subitem => subitem.questionId == item.id);

                if(selectedChoice.choices.length < item.requiredChoices) {
                    messages.push(`La pregunta: "${item.text}" requiere al menos ${item.requiredChoices} opciones`);      
                }
            }
        });

        if(messages?.length > 0) {
            Alert.
                alert(
                    'Alerta',
                    messages.reduce((carry, current) => carry + current + '\n', '')
                )
        } else {
            let toAdd = [{
                ...product,
                quantity: 1
            }];

            selectedChoices.forEach(item => {
                item.choices.forEach(subitem => {
                    toAdd.push({
                        price: subitem.price,
                        id: subitem.productId,
                        parentId: product.id,
                        quantity: 1
                    });
                })
            });

            addShoppingCartProducts({
                products: toAdd,
                quantity: 1
            });

            onModalClose();
        }
    }

    return (
        <View style={{
            flex: 1,
        }}>
            <View style={{
                paddingTop: 10, paddingRight: 10, paddingLeft:10, flex: 20
            }}>
                <View
                    style={{                    
                        flexDirection: 'row',
                        justifyContent: 'center',
                        marginBottom: 10
                    }}
                >
                <View style={
                            {
                                height: 150,
                                aspectRatio: 1,
                                borderRadius: 100,
                                elevation: 5,
                            }
                        }>
                        <Image 
                        PlaceholderContent={<ActivityIndicator />}    
                        style={
                            {
                                height: 150,
                                aspectRatio: 1,
                                borderRadius: 100,
                            }
                        }
                        source={ product.imageUrl }/>
                    </View>
                </View>
                <Text style={
                    {
                        fontWeight: 'bold',
                        fontSize: 18,
                        alignSelf: 'center',
                        textAlign: 'center'
                    }
                }>
                    {product.name}
                </Text>
                <Text
                style={{
                    fontSize: 12,
                    alignSelf: 'center',
                    marginBottom: 10,
                    textAlign: 'center'
                }}
                >
                    {product.description}
                </Text>
                {
                    questions?.length > 0 && 
                    <>
                    <View
                        style={{
                            flex: 1,
                            width: '100%',
                            paddingHorizontal: 20
                        }}
                    >
                        <VerticalSeparator
                            style={{
                                backgroundColor: "rgba(249,22,116,1)"
                            }}                        
                        />
                        <View
                            style={{
                                paddingVertical: 5,
                                flex: 1
                            }}
                        >
                            <QuestionList 
                                items={questions}
                                onSetChoices={onSetChoices}
                            />
                        </View>

                        <VerticalSeparator
                            style={{
                                backgroundColor: "rgba(249,22,116,1)"
                            }}   
                        />
                        <View
                            style={{
                                flexDirection:'row',
                                justifyContent: 'space-between',
                                marginTop: 5
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: 12,
                                    color: '#a3a3a3'
                                }}
                            >
                                Total
                            </Text>
                            <Text
                                style={{
                                    fontSize: 12,
                                    color: '#a3a3a3'
                                }}
                            >
                                {currencyFormat(amount)}
                            </Text>
                        </View>

                    </View>
                    <Button
                            title="Agregar"
                            onPress={onAdd}
                            titleStyle={{
                                fontSize: 12,
                                color: '#a3a3a3'
                            }} 
                            containerStyle= {  {
                                width: '40%',
                                height: 30,
                                marginTop: 10,
                                alignSelf: 'center',
                            } }
                            buttonStyle= {  {
                                borderWidth: 1,
                                borderColor:  "rgba(249,22,116,1)",
                                backgroundColor: "#ffffff",
                                justifyContent: 'center',
                                alignItems: 'center',
                                padding: 0,
                                height: '100%',
                                paddingLeft: 15,
                                paddingRight: 15,
                                paddingVertical: 5,
                                borderRadius: 10
                            } }      
                        />
                    </>
                }
            </View>
        </View>

    );
}

const QuestionList = (props) => {

    return (
        <FlatList
          //  ItemSeparatorComponent={() => <VerticalSeparator opacity={0.2} />}
            style= { {
                flex: 1,
                flexDirection: "column"
              }}
            data={props.items}
            keyExtractor={(item, index) => index.toString()}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) =>
                <Question data={item} onSetChoices={props.onSetChoices} />            
            }
            />
    )
}

const Question = ({data, onSetChoices}) => {
    return (
        <View
            style={{
                height: 'auto',
                minHeight: 60
            }}
        >
            <Text
                style={{
                    minHeight: 20,
                    fontSize: 18,
                    fontWeight: '700',
                    marginVertical: 5
                }}
            >
                {data.text}
            </Text>
            <View
                style={{
                    height: 'auto'
                }}
            >
                <ChoiceList 
                    items={data.choices}
                    type={data.typeId}
                    onSetChoices={(choices) => {
                        onSetChoices(data, choices);
                    }}
                />
            </View>
        </View>
    )
}

const ChoiceList = (props) => {
    const [items, setItems] = useState(null);

    useEffect(() => {
        setItems(props.items);
    }, [props.items]);

    useEffect(() => {
        if(items) {
            props.onSetChoices(items.filter(item => item.isSelected));
        }
    }, [items]);

    const onSelectChoice = (id, isSelected) => {
        let newItems = [...items];

        if([1,3].includes(+props.type)) {
            
            setItems(newItems?.map(item => {
                item.isSelected = item.id == id ? isSelected : false;
                return item;
            }));
        } else {
            setItems(newItems?.map(item => {
                item.isSelected = item.id == id ? isSelected : item.isSelected;
                return item;
            }));
        }
    }


    return (
        <>
            {
                items?.map((item, index) => <Choice data={item} onSelectChoice={onSelectChoice} key={index.toString()} type={props.type} />)
            }
        </>
    )
}

const Choice = ({data, type, onSelectChoice}) => {
    return (
        <View
            style={{
                minHeight: 35,
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'row',
                width:'100%',
                justifyContent: 'space-between'
            }}
        >
            <View
                style={{
                    width: '80%'
                }}
            >
                <Text
                    style={{
                        color: '#a3a3a3',
                        fontSize: 14,
                        lineHeight: 14
                    }}
                >
                    {data.text}
                </Text>
                <Text
                    style={{
                        color: '#a3a3a3',
                        fontSize: 12,
                        lineHeight: 12

                    }}
                >
                    + {currencyFormat(data.price)}
                </Text>
            </View>
            {
                [1,3].includes(+type) && 
                <RadioCheckBox 
                    isSelected={data.isSelected} 
                    onPress={() => {
                        onSelectChoice(data.id, !data.isSelected);
                    }}
                />
            }
            {
                [2,4].includes(+type) && 
                    <SquareCheckBox 
                    isSelected={data.isSelected} 
                    onPress={() => {
                        onSelectChoice(data.id, !data.isSelected);
                    }}
                />
            }
        </View>
    )
}

const RadioCheckBox = ({ isSelected, onPress }) => {
    return (
        <CheckBox
        wrapperStyle={{
            alignItems: 'center',
            justifyContent:'center',
            paddingTop: 3,
            height: 40
        }}
        containerStyle={{
            marginRight: 0
        }}
        checkedIcon='dot-circle-o'
        uncheckedIcon='circle-o'
        checked={isSelected}
        onPress={onPress}
        checkedColor="rgba(249,22,116,1)" 
        uncheckedColor="#a3a3a3"
        size={20}
    />
    )
}

const SquareCheckBox = ({ isSelected, onPress }) => {
    return (
        <CheckBox
        wrapperStyle={{
            alignItems: 'center',
            justifyContent:'center',
            paddingTop: 3,
            height: 40
        }}
        containerStyle={{
            marginRight: 0
        }}     
        checked={isSelected}
        onPress={onPress}
        checkedColor="rgba(249,22,116,1)" 
        uncheckedColor="#a3a3a3"
        size={20}
    />
    )
}




export default ProductExtraModal;