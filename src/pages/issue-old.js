import React, { useState } from 'react'; 
import { View, ActivityIndicator } from 'react-native';
import Button from '_atoms/button/index';
import Heading from '_atoms/heading/index';
import LabeledInput from '_atoms/labeled-input/index';
import IssueCategoryList from '_atoms/issue-category-list/index';
import Services from '_services/catalog';

const IssuesComponent = (props) => {
    const { 
        fields,
        setFields,
        selectedTree,
        setSelectedTree,
        latestBranch,
        setLatestBranch
    } = props;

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
        } else {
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

            setFields(toPush);
        } 
    }

    const onSend = async() => {
        //TOOD: make a loading
        let image = fields.find(field => field.type == 'image' && field.value);
        let text = fields.find(field => field.type == 'input' && field.value);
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
                incidenceTypeId: latestBranch.id
            }
        });

        if(postIncidenceResponse.error) {
            props.setIsIssuesLoading(false);
            Services.alert.error(postIncidenceResponse.error);
            return;
        }

        props.setIsIssuesLoading(false);
        props.setIncidence(postIncidenceResponse);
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
                            (props.issues && !fields) && (
                                <>
                                {
                                    props.isIssuesLoading ? (
                                        <ActivityIndicator 
                                            size="large"
                                            animating={true}
                                            color="#73cd28"
                                        />
                                    ) : (
                                        <IssueCategoryList 
                                            onSelect={onSelect}
                                            items={props.issues}
                                        />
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