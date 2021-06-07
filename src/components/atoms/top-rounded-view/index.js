import React, { useState, useEffect } from 'react';
import { SafeAreaView, View, Text, Pressable, KeyboardAvoidingView, Platform, StatusBar} from 'react-native';
import styledContainer from './container.style';
import styledRounded from './rounded.style';
import { LinearGradient } from 'expo-linear-gradient';
import Header from '_atoms/header/index';

const StyledRoundedView = styledRounded(props => <View style={props.style} >{props.children}</View>);

const Component = (props) => {  
    const [expandedType, setExpandedType] = useState('collapsed');

    useEffect(() => {
        if(props.expanded) {
            setExpandedType( props.headerExpandedType);
        } else {
            setExpandedType( 'collapsed');    
        }
        
    }, [props.expanded, props.headerExpandedType, props.normalHeader ]);

    const renderActionButton = () => {
        if(props.headerExpandedType == 'full') {
            if(props.expanded) {
                return null;
            } else {
                return (
                    props.actionButton
                );
            }
        } else {
            return (
                props.actionButton
            );
        }
    }

    return (
        <SafeAreaView
          style={props.style}
        >
            {
                Platform.OS === "ios" && (
                    <StatusBar 
                        hidden={true}
                    />
                )
            }

            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={{
                    width: '100%',
                    height: '100%',
                    position: 'relative'
                }}
            >

            { props.prompt }
            <LinearGradient
                // Background Linear Gradient
                // 30 degrees from right to left
                start={{ x: 0, y: 1 }}
                end={{x: 1, y: 0.33 }}

                colors={['#12d164', '#73cd28']}
                locations={[0.2, 0.8]}
                style={{position: 'relative', height: '100%', width: '100%', paddingBottom: 30, zIndex: 0}}
            >
                <StyledRoundedView
                    backgroundColor={props.backgroundColor}
                >

                    {props.children}
                    {
                        props.bottomFadeOut && (
                            <LinearGradient 
                                // Background Linear Gradient
                                // 30 degrees from right to left
                                start={{ x: 1, y: 0 }}
                                end={{x: 1, y: 1 }}

                                colors={['rgba(255,255,255,0)', '#f0f1f2']}
                                locations={[0, 0.9]}
                                style={{position: 'absolute', height: 50, width: '100%', bottom: 0}}
                            >
                            </LinearGradient>
                        )
                    }
                </StyledRoundedView>
                {
                    !props.headerless && (
                        <Header 
                            transparentHeader={ props.transparentHeader }
                            normalHeader={ props.normalHeader }
                            actionButton={ props.headerActionButton }
                            expandedType={ expandedType }
                            absolute
                        >
                                { props.header }
                        </Header>                    
                    )
                }
                { /* </KeyboardAvoidingView> */}
                {
                    renderActionButton()
                }
            </LinearGradient>
       

             </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

export default styledContainer(Component);