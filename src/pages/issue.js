import React, { useState, useEffect } from 'react'; 
import { View, ActivityIndicator, Platform } from 'react-native';
import Button from '_atoms/button/index';
import Heading from '_atoms/heading/index';
import LabeledInput from '_atoms/labeled-input/index';
import IssueCategoryList from '_atoms/issue-category-list/index';
import Services from '_services/catalog';
import isValueEmpty from '_utils/is-value-empty/index';

const IssuesComponent = (props) => {
    // const [fields, setFields] = useState(null);
    // const [selectedTree, setSelectedTree] = useState(null);
    // const [latestBranch, setLatestBranch] = useState(null);

    const { 
        fields,
        setFields,
        selectedTree,
        setSelectedTree,
        latestBranch,
        setLatestBranch
    } = props;

    useEffect(() => {
        if(props.issueOpen && latestBranch && !latestBranch.hasChildren) {
            let toPush = [{
                id: 1,
                type: 'input',
                name: 'Descripción',
                value: ''
            },{
                id: 2,
                type: 'image',
                name: 'Imagen'
            }];

            const anyInProcessOrder = props.orders?.findIndex(order => order.status == 4 && isValueEmpty(order.incidences)) > -1;
            let ordersToSelect = null;
            console.log(anyInProcessOrder, "anyInProcessOrder")
            if(!anyInProcessOrder) {
                ordersToSelect = props.orders?.filter(order => isValueEmpty(order.incidences))
                                        .map(order => ({
                                            id: order.id,
                                            value: `${order.id} - ${order.userCode} - ${order.companyName}`
                                        }));
        
                if(ordersToSelect?.length > 0) {
                    toPush = [{
                        id: toPush.length + 1,
                        items: [{id: '0', value: 'Seleccione Orden'}, ...ordersToSelect],
                        type: 'picker',
                        name: 'Ordenes',
                        placeholder: 'Seleccione Orden'
                    }, ...toPush];
                } 
            } 

            setFields(toPush);
        }

    }, [props.issueOpen, props.orders, latestBranch])

    const onSelect = async (item) => {
        if(selectedTree && latestBranch) {
            setSelectedTree({
                ...selectedTree,
                child: item
            });

        } else {
            setSelectedTree({
                ...item
            });   
        }

        setLatestBranch(item);

        if(item.hasChildren) {
            await props.onSelectIssue(item.id);
        }
    }

    const onSend = async() => {
        //TOOD: make a loading
        let image = fields.find(field => field.type == 'image' && field.value);
        let text = fields.find(field => field.type == 'input' && field.value);
        let pickedItem = fields.find(field => field.type == 'picker' && field.value);
        let imageUrl = null;

        if(!text) {
            Services.alert.error('Necesita suministrar alguna descripción');
            return;
        }

        props.setIsIssuesLoading(true);
        
        if(image) {
           
            imageUrl = await Services.onUploadFile({
                body: {
                    uri: image.value
                }
            });  
        }
        
        const postIncidenceResponse = await Services.onPostIncidence({
            body: {
                value: text.value,
                imageUrl: imageUrl,
                incidenceTypeId: latestBranch.id,
                orderId: pickedItem?.value?.id
            }
        });

        if(postIncidenceResponse.error) {
            props.setIsIssuesLoading(false);
            Services.alert.error(postIncidenceResponse.error);
            return;
        }

       
        props.setIncidence(postIncidenceResponse);

        // TODO: optimize flow by getting order from api response, maybe.
        const ordersData = await props.onRefreshOrders(); 
        
        props.setOrderChatroom({
            ...ordersData.find(orderItem => orderItem.id == postIncidenceResponse.orderId )
        });

        if(props.screen != 'chat') {
            props.setPrevScreen(props.screen);
            props.setScreen('chat');
        }

        props.setIsIssuesLoading(false);
        Services.alert.success('Se ha creado la incidencia exitosamente', () => {
            props.setIssueOpen(false);
        });
        
    };

    return (
                    <>
                    <View
                        style={{
                            paddingHorizontal: 15,
                            height: 400
                        }}
                    >
                        <Heading
                            customStyle={`
                                margin-vertical: 15px;
                            `}
                            size={1}
                            center
                            black
                        >
                            { latestBranch ? latestBranch.title : '¡Cuéntanos que ocurre!' }
                        </Heading>
                        {
                            (!fields) && (
                                <>
                                {
                                    props.isIssuesLoading ? (
                                        <ActivityIndicator 
                                            size="large"
                                            animating={true}
                                            color="#73cd28"
                                        />
                                    ) : (
                                        <>
                                            {
                                                props.issues && (
                                                    <IssueCategoryList 
                                                        onSelect={onSelect}
                                                        items={props.issues}
                                                    />
                                                )
                                            }
                                        </>
                                    )
                                }
                                </>
                            ) 
                        }
                        {
                            (fields) && (
                                <>
                                    {
                                        fields.map((field, fieldIndex) => (
                                            <LabeledInput
                                                key={field.id.toString()}
                                                value={field.value}
                                                items={field.items}
                                                selectPlaceholder={field.placeholder}
                                                secureTextEntry={Platform.OS == "ios" ? false : true}
                                                keyboardType={Platform.OS == "ios" ? null : "visible-password" }
                                                onSelectItem={(item) => {
                                                    setFields(fields.map((subfield) => {
                                                        if(subfield.id == field.id) {
                                                            subfield.value = item;
                                                            return subfield;
                                                        } else {    
                                                            return subfield;
                                                        }
                                                    }));
                                                }}
                                                onChangeText={(text) => {
                                                    setFields(fields.map((subfield) => {
                                                        if(subfield.id == field.id) {
                                                            subfield.value = text;
                                                            return subfield;
                                                        } else {    
                                                            return subfield;
                                                        }
                                                    }));
                                                }}
                                                onSetImage={(text) => {
                                                    setFields(fields.map((subfield) => {
                                                        if(subfield.id == field.id) {
                                                            subfield.value = text;
                                                            return subfield;
                                                        } else {    
                                                            return subfield;
                                                        }
                                                    }));
                                                }}
                                                customStyle={`
                                                    margin-bottom: 10px;
                                                `}
                                                label={field.name}
                                                type={field.type}
                                                height={40}
                                            />
                                        ))
                                    }
                                </>
                            )
                        }

                    </View>
                    {
                        (fields) && (
                            <View
                            style={{
                                paddingHorizontal: 15,
                                justifyContent: 'center',
                                height: 55
                            }}
                        >
                            <>
                            {
                                props.isIssuesLoading ? (
                                    <ActivityIndicator 
                                        animating={true}
                                        color="#73cd28"
                                    />
                                ) : (
                                    <Button
                                        onPress={() => {
                                            console.log(fields);
                                            onSend();
                                        }} 
                                        secondary
                                        customStyle={`
                                            align-self: center;
                                            margin-top: 15px;
                                        `}
                                        bold
                                        fontSize={16}
                                        height={40}
                                        width={110}
            
                                        fontColor="#f0f1f2"
                                        text="enviar"
                                    />
                                )
                            }
                            </>

                        </View>
                        )
                    }

                    </>
                                                
                
    )
}

export default IssuesComponent;