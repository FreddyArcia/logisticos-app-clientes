import React, { useState, useEffect } from 'react'; 
import { View, Pressable, ActivityIndicator  } from 'react-native';
import CircleButton from '_atoms/circle-button/index';
import HeaderButton from '_atoms/header-button/index';
import TopRoundedView from '_atoms/top-rounded-view/index';
import Button from '_atoms/button/index';
import Heading from '_atoms/heading/index';
import Small from '_atoms/small/index';
import Icon from '_atoms/icon/index';
import SurveyList from '_atoms/survey-list/index';
import Services from '_services/catalog';
import IssuesComponent from '_pages/issue';

const HeaderActionButton = (props) => {
    return (
        <CircleButton
            icon={props.issueOpen ? "up" :"left"}
            onPress={props.issueOpen ? props.onCloseIssue : props.onBack } 
            size={40}
        />
    )
}

const TopContent = (props) => {
    return (
        <>
        {
            props.issueOpen && (
                    <IssuesComponent
                        {...props}
                        onSelectIssue={props.onSelectIssue}
                        onCloseIssue={props.onCloseIssue}
                        issues={props.issues} 
                    />
            )
        }
        {
            !props.issueOpen && (
                <>
                    <Heading
                        customStyle={`
                            margin-top: auto;
                        `}
                        size={3}
                        black
                        center
                    >
                        ENCUESTA DE SATISFACCIÓN
                    </Heading>
                    <Small
                        size={2}
                        regular
                        center
                    >
                        Por favor califique su último pedido
                    </Small>
                </>
            )
        }
        </>
    )
}

const BottomContent = (props) => {

    console.log('SurveyList render');
    return (
        <View
            style={{
                justifyContent: 'center',
                alignItems: 'center',
                paddingHorizontal: 15
            }}
        >  
        {
            props.questions && (
                <SurveyList
                    items={props.questions}
                    onChange={props.onChange}
                /> 
            )
        }

        </View>
    );
}

const MemoizedBottomContent = React.memo(BottomContent, (prev, next) => {
    if(prev.questions == next.questions) {
        // Not re render
        return true;
    } 

    // Re render
    return false;
});

const ActionBar = (props) => {
    return (
        <View
            style={{
                flexDirection: 'row',
                alignItems: 'center'
            }}
        >
            {
                !props.incidence && (
                    <HeaderButton
                        onPress={props.issueOpen ? props.onCloseIssue : props.onOpenIssue}
                        customStyle={`
                            margin-right: auto;
                        `} 
                        type={props.issueOpen ? "close" : "add" }
                        text="novedad"
                    />
                )
            }
            {
                props.incidence && (
                    <Pressable
                        onPress={props.onChat}
                        style={{
                            marginRight: 15,
                            marginLeft: props.incidence ? 'auto' : 0
                        }}
                    >
                    <Icon 
                        icon="chat"
                        height={30}
                        width={30}
                    />
                    </Pressable>
                )
            }


            <Pressable
                onPress={props.onOpenMenu}
            >
            <Icon 
                icon="ellipsis"
                height={20}
                width={20}
            />
            </Pressable>
        </View>   
    );
}

const CommonScreen = (props) => {

    return (
        <TopRoundedView
            prompt={props.prompt}
            bottomFadeOut={props.bottomFadeOut}
            backgroundColor={null}
            headerExpandedType={props.issueOpen ? "full" : "middle"}
            expanded={props.issueOpen ? true : false }
            headerActionButton={props.headerActionButton} 
            header={(
                <View
                    style={{
                        height: '100%',
                        width: '100%',
                        paddingHorizontal: 10,
                        position: 'relative'
                    }}
                >
                    {
                        props.actionBar
                    }
                    {
                        props.topContent
                    }
                </View>
            )}
            actionButton={props.actionButton}
        >
            {
                props.bottomContent
            }
        </TopRoundedView>
    )   
}

const CheckingCarScreen = (props) => {
    return (
        <CommonScreen
            {...props}
        />
    )
};

const Component = (props) => {
          

    return (
        <CheckingCarScreen
        />
    );
} 

// export default Component;


const useConfig = (props) => {
    const issueOpen = props.issueOpen;
    const setIssueOpen = props.setIssueOpen;
    const setScreen = props.setScreen;
    const setPrevScreen = props.setPrevScreen;

    const issues = props.issues;
    const setIssues = props.setIssues;
    const questions = props.questions;
    const setQuestions = props.setQuestions;
    

    const onGetIncidenceTypes = async (parentId = null) => {
        try {
            props.setIsIssuesLoading(true);
            const incideTypeResponse = await Services.onGetIncidenceTypes({
                params: {
                    parentId
                }
            });
    
            if(incideTypeResponse.error) {
                props.setIsIssuesLoading(false);
                Services.alert.error(incideTypeResponse.error);
                return;
            }

         
            setIssues(incideTypeResponse.data);
            props.setIsIssuesLoading(false);
        } catch(error) {
            props.setIsIssuesLoading(false);
            console.log(error);
            Services.alert.error('¡Ups! error de servidor, por favor contacte a soporte.');
        }
    };

    const onInit = async () => {
        try {
            props.setBottomContentIsLoading(true);
            const inspectionQuestionResponse = await Services.onGetSurveyQuestions();

            if(inspectionQuestionResponse.error) {
                props.setBottomContentIsLoading(false);
                Services.alert.error(inspectionQuestionResponse.error);
                return;
            }
    
            setQuestions(inspectionQuestionResponse.data);
            props.setBottomContentIsLoading(false);
        } catch (error) {
            props.setBottomContentIsLoading(false);
            console.log(error);
            Services.alert.error('¡Ups! error de servidor, por favor contacte a soporte.');
        }
    }

    const onValidate = async() => {
        const newQuestions = questions.reduce((carryModule, module) => {
            let resultQuestions = module.questionSubmodules.reduce((carrySubModule, subModule) => {
                return [...carrySubModule, ...subModule.questions];
            }, []);

            return [...carryModule, ...resultQuestions];
       }, []);

        const answers = newQuestions.map(question => ({
                questionId: question.id,
                fieldType: question.fieldType,
                value: !!question.value ? 1 : 0
        }));

        try {
            props.setIsValidatingInspection(true);
            const postInspectionResponse = await Services.onPostSurvey({
                body: {
                    answers: answers,
                    orderId: props.selectedRoute.id
                }
            });
    
            if(postInspectionResponse.error) {
                props.setIsValidatingInspection(false);
                Services.alert.error(postInspectionResponse.error);
                return;
            }
    
            props.setIsValidatingInspection(false);
            props.setHasAvailableSurvey(false);
            props.setSelectedRoute({
                ...props.selectedRoute,
                hasAvailableSurvey: false
            })
            setScreen('route-detail'); 
        } catch(error) {
            props.setIsValidatingInspection(false);
            console.log(error);
            Services.alert.error('¡Ups! error de servidor, por favor contacte a soporte.');
        }

    }

    const onChange = (newQuestion, newSubModule) => {
        setQuestions(questions.map(module => {
            return {
                ...module,
                questionSubmodules: module.questionSubmodules.map(subModule => {
                    let newSubModuleLastUpate = subModule.id == newSubModule.id ? new Date() : subModule.lastUpade;

                    return {
                        ...subModule,
                        lastUpdate: newSubModuleLastUpate,
                        questions: subModule.questions.map(question => {
                            if(question.id == newQuestion.id) {
                                question.value = newQuestion.value;
                                return question;
                            } else {
                                return question;
                            }
                        })
                    } 
                })
            };
        }));   
    };

    const onBack = () => { 
        setQuestions(null);
        setScreen(props.prevScreen);
    };

    useEffect(() => {
        if(props.isActive) {
            onInit().then();
        }
    }, [props.isActive]);

    useEffect(() => {
        if(issueOpen) {
            onGetIncidenceTypes();
        } else {
            setIssues(null);
        }
    }, [issueOpen]); 

    return {
        bottomFadeOut: true,
        prompt: null,
        actionButton: props.isValidatingInspection ? (
            <Button 
                isTag={true}
                onPress={null}
                customStyle={`
                position: absolute;
                bottom: 15px;
                align-self: center;
                z-index: 10;
                elevation: 3;
            `}
                secondary
                fontSize={19}
                height={40}
                width={180}
                text=""
                loading={(
                    <ActivityIndicator 
                        size="large"
                        animating={true}
                        color="#ffffff"
                    />          
                )}
            />
        ) : (
            <>
                    <Button 
                        onPress={onValidate}
                        customStyle={`
                        position: absolute;
                        bottom: 15px;
                        align-self: center;
                        z-index: 10;
                        elevation: 3;
                    `}
                        secondary
                        fontSize={19}
                        height={40}
                        width={180}
                        text="Enviar"
                    />
            </>
        ),
        topContent: (
            <TopContent 
                onSelectIssue={onGetIncidenceTypes}     
                issues={issues}
                {...props}
            />
        ),

        bottomContent: props.bottomContentIsLoading ? (
            <View
                style={{
                    width: '100%',
                    height: '100%',
                    justifyContent: 'center',
                    alignItems: 'center',
                }}
            >
                <ActivityIndicator 
                    size="large"
                    animating={true}
                    color="#73cd28"
                />
            </View>
        ) : (
            <MemoizedBottomContent 
                onChange={onChange}
                questions={questions}
            />
        ),
        actionBar: null,
        headerActionButton: (
            <HeaderActionButton
                onBack={onBack}
                {...props}
            />
        ), 
        expanded: false,
        backgroundColor: null,
        headerExpandedType: "collapsed"
    }
}

export default useConfig;