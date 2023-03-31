import React, { useState, useEffect, useRef } from 'react'; 
import { 
    StatusBar, 
    View, 
    KeyboardAvoidingView, 
    Modal, 
    Pressable, 
    Animated, 
    Keyboard, 
    ActivityIndicator, 
    Platform, 
    Alert, 
    ScrollView, 
    Dimensions, 
} from 'react-native';
import TopRoundedView from '_atoms/top-rounded-view/index';
import Logo from '_atoms/logo/index';
import Button from '_atoms/button/index';
import Image from '_atoms/image/index';
import Heading from '_atoms/heading/index';
import Paragraph from '_atoms/paragraph/index';
import Small from '_atoms/small/index';
import LabeledInput from '_atoms/labeled-input/index';
import Icon from '_atoms/icon/index';
import CircleButton from '_atoms/circle-button/index';
import useRouteConfig from '_pages/route/index';
import useRouteDetailConfig from '_pages/route-detail/index';
import useSurveyConfig from '_pages/survey/index';
import useChatConfig from '_pages/new-chat/index';
import Services from '_services/catalog';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { registerForPushNotificationsAsync, usePushNotification  } from '_utils';
import * as Updates from 'expo-updates';


const LoginBottomContent = (props) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={{
                flex: 1,         
                justifyContent: 'center',
                alignItems: 'center',
                paddingHorizontal: 80,
                paddingBottom: 40,
            }}
        >
        <Logo
            customStyle={`
                margin-top: auto;
                margin-bottom: 40px;
            `}
            size={100}
        />  

        <LabeledInput
            customStyle={`
                margin-bottom: 10px;
            `}
            label="Email"
            value={username}
            secureTextEntry={Platform.OS == "ios" ? false : true}
            keyboardType={Platform.OS == "ios" ? null : "visible-password" }
            onChangeText={(text) => {       
                setUsername(text.toLowerCase());
            }}
            height={40}

        />
        <LabeledInput
            customStyle={`
                margin-bottom: 30px;
            `}
            label="contraseña"
            secureTextEntry={true}
            value={password}
            onChangeText={setPassword}
            height={40}
        />
        {
            props.loginIsLoading ? (
                <ActivityIndicator 
                    animating={true}
                    color="#73cd28"
                />
            ) : (
                <Button        
                    primary
                    text="ingresar"
                    fontSize={16}
                    height={40}
                    width={120}
                    fontColor="#f0f1f2"
                    onPress={() => {
                        props.onNext({ username, password });
                    }}
                />
            )
        }
                <Animated.View
                    style={[
                        {
                            marginTop: 'auto',
                            alignSelf: 'center',
                            width: '100%',
                            marginBottom: Platform.OS === "ios" ? props.iosMarginBottomAnim : 0,
                            flexDirection: 'row',
                            justifyContent: 'center'
                        },
                        {
                            
                            top: props.topAnim,
                        }
                    ]}
                >
                    {
                        props.features?.bindAccount ? (
                            <>
                            <View
                                style={{
                                    flex: 1,
                                    justifyContent: 'center',
                                    minHeight: 40,
                                    paddingRight: 10,
                                    borderRightColor: 'rgba(98,98,98, 0.3)',
                                    borderRightWidth: 1,
                                    borderStyle: 'solid'
                                    
                                }}
                            >
                                <Small
                                    onPress={() => props.onForgot()}
                                    color="#ffa600"
                                    size={2}
                                    bold
                                    right
                                >
                                    OLVIDÉ MI CONTRASEÑA
                                </Small>
                            </View>
                            <View
                                style={{
                                    flex: 1,            
                                    justifyContent: 'center',
                                    minHeight: 40,
                                    paddingLeft: 10,
                                }}
                            >
                                <Small
                                    onPress={() => props.onSignup()}
                                    color="#ffa600"
                                    size={2}
                                    bold
                                    left
                                >
                                    REGISTRARSE
                                </Small>
                            </View>
               
                            </>
                        ) : (
                            <Small
                                onPress={() => props.onForgot()}
                                color="#ffa600"
                                size={2}
                                bold
                                right
                            >
                                OLVIDÉ MI CONTRASEÑA
                            </Small>
                        )
                    }
                </Animated.View>
                

        </KeyboardAvoidingView>  
    )
}

const ChangePasswordBottomContent = (props) => {
    const window = Dimensions.get('window');
    const width = window.width; 
    const height = window.height; 
    let statusBarHeight = ((Platform.OS === 'ios') ? 0 : StatusBar.currentHeight);
    const paddingBottom = 30;
    let headerElementSize = (((223 * width) / 1016) + 120) - statusBarHeight;
    let size = height - paddingBottom - headerElementSize - statusBarHeight;

    const [ verifyPassword, setVerifyPassword ] = useState('');
    const [ password, setPassword ] = useState('');
    const [ oldPassword, setOldPassword ] = useState('');
    const [ isLoading , setIsLoading ] = useState(false);

    const onNext = async () => {
        try {
            let errorMessages = '';
            if(!password || !verifyPassword || !oldPassword) {
                errorMessages += errorMessages ? '\nDebe llenar los campos de contraseña' : 'Debe llenar los campos de contraseña';
            }

            if(password != verifyPassword) {
                errorMessages += errorMessages ? '\nLas contraseñas no coinciden' : 'Las contraseñas no coinciden';
            }

            if(errorMessages) {
                Services.alert.error(errorMessages);
                return;
            }  

            setIsLoading(true);
            const changePasswordResponse = await Services.onChangePassword({
                body: { 
                    password, 
                    oldPassword 
                }
            });

            if(changePasswordResponse.error) {
                setIsLoading(false);
                Services.alert.error(changePasswordResponse.error);
                return;
            }

            Services.alert.success('Se ha cambiado su contraseña exitosamente');
            setIsLoading(false);
            props.onNext();
        } catch(error) {
            setIsLoading(false);
            console.log(error);
            Services.alert.error('¡Ups! error de servidor, por favor contacte a soporte.');
        }
    } 

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={{
                flex: 1,         
                justifyContent: 'center',
                alignItems: 'center',
                paddingHorizontal: 80,
            }}
        >
        <ScrollView
            showsVerticalScrollIndicator={false}
            style={{
                flex: 1,
                width: '100%',
                height: '100%',
            }}
        >
            <View
                style={{
                    width: '100%',
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: size,
                    marginTop: headerElementSize,
                    paddingBottom: statusBarHeight,
                }}
            >
                <LabeledInput
                    customStyle={`
                       
                        margin-bottom: 10px;
                    `}
                    label="anterior contraseña"
                    secureTextEntry={true}
                    value={oldPassword}
                    onChangeText={setOldPassword}
                    height={40}
                />
                <LabeledInput
                    customStyle={`
                        margin-bottom: 10px;
                    `}
                    label="contraseña"
                    secureTextEntry={true}
                    value={password}
                    onChangeText={setPassword}
                    height={40}
                />
                <LabeledInput
                    customStyle={`
                        margin-bottom: 30px;
                    `}
                    label="confirmar contraseña"
                    secureTextEntry={true}
                    value={verifyPassword}
                    onChangeText={setVerifyPassword}
                    height={40}
                />
                <View
                    style={{
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                >
                {
                    isLoading ? (
                        <ActivityIndicator 
                            animating={true}
                            color="#73cd28"
                        />
                    ) : (
                        <Button        
                            primary
                            text="enviar"
                            fontSize={16}
                            height={40}
                            width={120}
                            fontColor="#f0f1f2"
                            onPress={onNext}
                        />
                    )
                }
                </View>

            </View>

        </ScrollView>

              
                

        </KeyboardAvoidingView>  
    )
}

const ForgotBottomContent = (props) => {
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState('');
    const [code, setCode] = useState('');
    const [password, setPassword] = useState('');
    const [verifyPassword, setVerifyPassword] = useState('');
    const [ isLoading , setIsLoading ] = useState(false);

    const onNextStep = async () => {
        if(step == 1) {
            //Todo: send email
            try {
                if(!email) {
                    Services.alert.error("Por favor ingrese un email");
                    return;
                }

                setIsLoading(true);
                const emailResponse = await Services.onForgotPassword({ email });

                if(emailResponse.notFound) {
                    setIsLoading(false);
                    Services.alert.error("Usuario no encontrado");
                    return;
                }

                if(emailResponse.error) {
                    setIsLoading(false);
                    Services.alert.error(emailResponse.error);
                    return;
                }

                Services.alert.success('Se le ha enviado un email con un código');
                setIsLoading(false);
                setStep(step + 1);    
            } catch(error) {
                setIsLoading(false);
                console.log(error);
                Services.alert.error('¡Ups! error de servidor, por favor contacte a soporte.');
            }

        } else if (step == 2) {
            if(!code) {
                Services.alert.error("Por favor ingrese un código");
                return;
            }
            setStep(step + 1);
        } else if (step == 3) {
            if(password != verifyPassword) {
                Services.alert.error("Las contraseñas no coinciden");
                return;
            }
            try {
                setIsLoading(true);
                const resetResponse = await Services.onResetPassword({ email, code, password });

                if(resetResponse.error) {
                    setIsLoading(false);
                    Services.alert.error(resetResponse.error);
                    return;
                }

                Services.alert.success('Se ha reestablecido su contraseña exitosamente');
                setIsLoading(false);
                setStep(step + 1);    
                props.onComplete();
            } catch(error) {
                setIsLoading(false);
                console.log(error);
                Services.alert.error('¡Ups! error de servidor, por favor contacte a soporte.');
            }
        }
    };

    return (
        (
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={{
                    flex: 1,         
                    justifyContent: 'center',
                    alignItems: 'center',
                    paddingHorizontal: 80,
                    paddingBottom: 40
                }}
            >
            <Logo
                customStyle={`
                    margin-bottom: 40px;         
                    margin-top: auto;
                `}
                size={100}
            />  
            {
                step == 1 && (
                    <>
                    <LabeledInput
                        customStyle={`
                            margin-bottom: 10px;
                        `}
                        label="Introduzca su email"
                        value={email}
                        secureTextEntry={Platform.OS == "ios" ? false : true}
                        keyboardType={Platform.OS == "ios" ? null : "visible-password" }
                        onChangeText={(text) => {       
                            setEmail(text.toLowerCase());
                        }}
                        height={40}
        
                    />
                    {
                        isLoading ? (
                            <ActivityIndicator 
                                animating={true}
                                color="#73cd28"
                            />
                        ) : (
                            <Button                    
                                primary
                                text="enviar"
                                fontSize={16}
                                height={40}
                                width={120}
                                fontColor="#f0f1f2"
                                onPress={onNextStep}
                            />
                        )
                    }
                    </>
                )
            }
            {
                step == 2 && (
                    <>
                    <LabeledInput
                        customStyle={`
                            margin-bottom: 10px;
                        `}
                        label="Código de verificación"
                        value={code}
                        onChangeText={setCode}
                        height={40}
        
                    />
                    {
                    isLoading ? (
                            <ActivityIndicator 
                                animating={true}
                                color="#73cd28"
                            />
                        ) : (
                            <Button                    
                                primary
                                text="ingresar"
                                fontSize={16}
                                height={40}
                                width={120}
                                fontColor="#f0f1f2"
                                onPress={onNextStep}
                            />
                        )
                    }
                    </>
                )
            }
            {
                step == 3 && (
                    <>
                    <LabeledInput
                        customStyle={`
                            margin-bottom: 10px;
                        `}
                        label="Contraseña"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry={true}
                        height={40}
        
                    />
                    <LabeledInput
                        customStyle={`
                            margin-bottom: 10px;
                        `}
                        label="Confirme contraseña"
                        value={verifyPassword}
                        onChangeText={setVerifyPassword}
                        secureTextEntry={true}
                        height={40}
        
                    />
                    {
                        isLoading ? (
                            <ActivityIndicator 
                                animating={true}
                                color="#73cd28"
                            />
                        ) : (
                            <Button                    
                                primary
                                text="enviar"
                                fontSize={16}
                                height={40}
                                width={120}
                                fontColor="#f0f1f2"
                                onPress={onNextStep}
                            />
                        )
                    }

                    </>
                )
            }
            <Animated.View
                style={[
                    {
                        marginTop: 'auto',
                        alignSelf: 'center',
                        marginBottom: Platform.OS === "ios" ? props.iosMarginBottomAnim : 0,
                    },
                    {
                        
                        top: props.topAnim,
                    }
                ]}
            >
                {
                            <Small
                            onPress={() => props.onCancel()}
                            color="#ffa600"
                            size={2}
                            bold
                        >
                            CANCELAR
                        </Small>
                }

            </Animated.View>
            </KeyboardAvoidingView>  
        )
    )
    
}


const SignupBottomContent = (props) => {
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState('');
    const [customerId, setCustomerId] = useState('');
    const [ isLoading , setIsLoading ] = useState(false);

    const onNextStep = async () => {
        let errorMessages = "";
   

        if(step == 1) {
            if(!email) {
                errorMessages += 'Por favor ingrese un email';
            }


            if(!customerId) {
                errorMessages += errorMessages ? '\nPor favor ingrese su id' : 'Por favor ingrese su id';
            }

            if(customerId && !(/^\d+$/gim.test(customerId))) {
                errorMessages += errorMessages ? '\nPor favor ingrese un id numérico' : 'Por favor ingrese un id numérico';
            }
 
            if(errorMessages) {
                Services.alert.error(errorMessages);
                return;
            }  

            setIsLoading(true);

            const validateCustomerResponse = await Services.onValidateCustomerId({
                body: {
                    customerId: customerId,
                    email: email
                }
            });

            
            if(validateCustomerResponse.error) {
                setIsLoading(false);
                Services.alert.error(validateCustomerResponse.error);
                return;
            }

            Services.alert.success('¡Ya puede ingresar con su correo y la contraseña que le ha sido asignada!');
            setIsLoading(false);
            props.onComplete();
            setStep(step + 1);
        } 
    };

    return (
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={{
                    flex: 1,         
                    justifyContent: 'center',
                    alignItems: 'center',
                    paddingHorizontal: 80,
                    paddingBottom: 40
                }}
            >
            <Logo
                customStyle={`
                    margin-bottom: 40px;         
                    margin-top: auto;
                `}
                size={100}
            />  
            {
                step == 1 && (
                    <>
                    <LabeledInput
                        customStyle={`
                            margin-bottom: 10px;
                        `}
                        label="Introduzca su id de sap"
                        value={customerId}
                        height={40}
                        onChangeText={(text) => {
                            if(text) {
                                if(/^\d+$/gim.test(text)) {
                               
                                    setCustomerId(text);
                                } else {
                                    setCustomerId(customerId);
                                }
                            } else {
                                setCustomerId('');
                            }

                           
                        }}
                        keyboardType="numeric"
        
                    />
                    <LabeledInput
                        customStyle={`
                            margin-bottom: 10px;
                        `}
                        label="Introduzca su email"
                        value={email}
                        secureTextEntry={Platform.OS == "ios" ? false : true}
                        keyboardType={Platform.OS == "ios" ? null : "visible-password" }
                        onChangeText={(text) => {       
                            setEmail(text.toLowerCase());
                        }}
                        height={40}
        
                    />
                    {
                        isLoading ? (
                            <ActivityIndicator 
                                animating={true}
                                color="#73cd28"
                            />
                        ) : (
                            <Button                    
                                primary
                                text="validar"
                                fontSize={16}
                                height={40}
                                width={120}
                                fontColor="#f0f1f2"
                                onPress={onNextStep}
                            />
                        )
                    }
                    </>
                )
            }

                    <Animated.View
                        style={[
                            {
                                marginTop: 'auto',
                                alignSelf: 'center'
                            },
                            {
                                
                                top: props.topAnim,
                                marginBottom: Platform.OS === "ios" ? props.iosMarginBottomAnim : 0
                            }
                        ]}
                    >
                        {
                                    <Small
                                    onPress={() => props.onCancel()}
                                    color="#ffa600"
                                    size={2}
                                    bold
                                >
                                    CANCELAR
                                </Small>
                        }

                    </Animated.View>
            </KeyboardAvoidingView>  
    
    )
}

const EmptyScreenBottomContent = (props) => {
    return (
       
        <View
            style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                paddingHorizontal: 50
            }}
        >


            <Image
                source={require('_assets/iconWait.png')}
                size={200}
                aspectRatio={388/537}
            />  
            <Heading
                size={1}
                black
                center
            >
                PEDIDO DEL DÍA
            </Heading>
            <Paragraph
                regular
                center
            >
                En este momento, usted no tiene un pedido asignado para el día de hoy
            </Paragraph>

        </View>

    )
}

const EmptyScreenActionButton = (props) => {
    return (
        <Button 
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
            text="salir"
            onPress={props.onExit}
        />
    )
}

const useLoginConfig = (props) => {
    return {
        bottomContent: (
            <LoginBottomContent {...props}/>
        ),
        headerless: true,
        actionButton: null,
        expanded: false,
        bottomFadeOut: false,
        backgroundColor: null,
        normalHeader: false,
        headerActionButton: null, 
        actionBar: null,
        headerExpandedType: 'collapsed'
    };
}

const ChangePasswordHeaderActionButton = (props) => {
    return (
        <CircleButton
            icon={"left"}
            onPress={props.onBack } 
            size={40}
        />
    )
}

const ChangePasswordTopContent = (props) => {

    return (
        <>
        <Heading
            customStyle={`
                margin-top: auto;
            `}
            size={3}
            regular
            center
        >
            <Heading size={3} black center>CAMBIAR CONTRASEÑA: </Heading>
        </Heading>
        <Small
            size={2}
            regular
            center
        >
            <Small size={2} regular center>acá podrá renovar su contraseña</Small>
        </Small>
    </>
    )
}

const useChangePasswordConfig = (props) => {
    return {
        bottomContent: (
            <ChangePasswordBottomContent {...props}/>
        ),
        headerless: false,
        actionButton: null,
        expanded: false,
        bottomFadeOut: false,
        backgroundColor: null,
        normalHeader: false,
        headerActionButton: (
            <ChangePasswordHeaderActionButton 
                onBack={props.onBack}
            />
        ), 
        actionBar: null,
        headerExpandedType: 'collapsed',
        topContent: (
            <ChangePasswordTopContent
                {...props}
            />
        ),
    };
}

const useForgotPasswordConfig = (props) => {
    return {
        bottomContent: (
            <ForgotBottomContent {...props}/>
        ),
        headerless: true,
        actionButton: null,
        expanded: false,
        bottomFadeOut: false,
        backgroundColor: null,
        normalHeader: false,
        headerActionButton: null, 
        actionBar: null,
        headerExpandedType: 'collapsed'
    }
}

const useSignupConfig = (props) => {
    return {
        bottomContent: (
            <SignupBottomContent {...props}/>
        ),
        headerless: true,
        actionButton: null,
        expanded: false,
        bottomFadeOut: false,
        backgroundColor: null,
        normalHeader: false,
        headerActionButton: null, 
        actionBar: null,
        headerExpandedType: 'collapsed'
    }
}

const EmptyScreenActionBar = (props) => {
    
    return (
        <View
            style={{
                flexDirection: 'row',
                alignItems: 'center',
                minHeight: 40
            }}
        >
                    <Pressable
                        onPress={props.onOpenMenu}
                        style={{
                            marginLeft:  !props.hasAvailableSurvey ? 'auto': 0,
                            marginRight: 15,
                        }}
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
const useEmptyScreenConfig = (props) => {
    const onInit = async () => {
        try {
            const surveyResponse = await Services.onCheckAvailableSurvey();

            if(surveyResponse.error) {
                props.setHasAvailableSurvey(false);
                return;
            }
    
            props.setHasAvailableSurvey(surveyResponse.hasAvailableSurvey);
        } catch (error) {
            console.log(error);
            props.setHasAvailableSurvey(false);
            Services.alert.error('¡Ups! error de servidor, por favor contacte a soporte.');
        }
    }
    
    useEffect(() => {
        if(props.isActive) {
            onInit().then();
        }
    }, [props.isActive]);

    return {
        bottomContent: (
            <EmptyScreenBottomContent {...props}/>
        ),
        headerless: false,
        transparentHeader: true,
        actionButton: (
            <EmptyScreenActionButton {...props}/>
        ),
        expanded: true,
        bottomFadeOut: false,
        backgroundColor: null,
        normalHeader: true,
        headerActionButton: null, 
        actionBar: (
            <EmptyScreenActionBar 
                onSurvey={props.onSurvey}
                onOpenMenu={props.onOpenMenu}
                hasAvailableSurvey={props.hasAvailableSurvey}
            />
        ),
        headerExpandedType: 'collapsed'
    }
}

const CommonScreen = (props) => {

    return (
        <TopRoundedView
            transparentHeader={props.transparentHeader}
            headerless={props.headerless}
            prompt={props.prompt}
            bottomFadeOut={props.bottomFadeOut}
            backgroundColor={props.backgroundColor}
            headerExpandedType={props.headerExpandedType}
            expanded={props.expanded}
            headerActionButton={props.headerActionButton} 
            normalHeader={props.normalHeader}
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

const SplashScreen = () => {
    return (
        <TopRoundedView
            headerless
        >
            <View
                style={{
                    flex: 1,
                    justifyContent: 'center',
                    alignItems: 'center'
                }}
            >
                <Logo
                    size={150}
                />   
            </View>
        </TopRoundedView>
    )
}

const MainScreen = (props) => {
    return (
        <CommonScreen      
          {...props}
        />
    )
}

const HorizontalLine = (props) => (
    <View 
        style={{
            height: props.height || 1,
            width: props.width || '80%',
            alignSelf: props.alignSelf || 'center',
            backgroundColor:  props.backgroundColor || 'rgba(98,98,98, 0.3)'
        }}
    />
)

const LogoutComponent = (props) => {
    return (
        <Modal
          animationType="slide"
          transparent={true}
          visible={props.isMenuOpen}
          onRequestClose={() => {
           // props.setModalVisible(false);
          }}>
          <View style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: 'rgba(0,0,0, 0.6)'
            }}>
          <Pressable onPress={() => props.onCloseMenu(false)} style={{
              width: '100%',
              height: '100%',
              justifyContent: 'flex-end',
              alignItems: 'center',
            }}>
                <Small
                    color="#ffffff"
                    bold
                    center
                    size={3}
                >
                    PRESIONE ACÁ PARA CERRAR
                </Small>
               <View 
                style={{
                    backgroundColor: '#ffffff',
                    width: '100%',
                    height: 'auto',
                    paddingBottom: 15,
                    paddingTop: 15,
                    borderTopRightRadius: 30,
                    marginTop: 5,
                    borderTopLeftRadius: 30
                }}
               >
                   {
                       props.features?.changePassword && (
                           <>
                            <View
                                style={{
                                    paddingVertical: 15
                                }}
                            >
                                <Paragraph
                                    onPress={props.onChangePassword}
                                    color="#ffa600"
                                    bold
                                    center
                                >
                                        CAMBIAR CONTRASEÑA
                                </Paragraph>
                            </View>
                            <HorizontalLine/>
                           </>
                       )
                   }

                   <View
                        style={{
                            paddingVertical: 15
                        }}
                   >
                    <Paragraph
                        onPress={props.onExit}
                        color="#ffa600"
                        bold
                        center
                    >
                            CERRAR SESIÓN
                    </Paragraph>
                   </View>
                </View> 
          </Pressable>        
          </View>
  
        </Modal>
    )
}


const useIssuesData = () => {
    const [fields, setFields] = useState(null);
    const [selectedTree, setSelectedTree] = useState(null);
    const [latestBranch, setLatestBranch] = useState(null);
    const [isIssuesLoading, setIsIssuesLoading] = useState(false);

    return { 
        fields,
        setFields,
        selectedTree,
        setSelectedTree,
        latestBranch,
        setLatestBranch,
        isIssuesLoading,
        setIsIssuesLoading
    };
}

const DevApp = (props) => {
    const [ hasAvailableSurvey, setHasAvailableSurvey ] = useState(false);
    const [ user, setUser ] = useState(null);
    const [ incidence, setIncidence ] = useState(null);
    const [ prevScreen, setPrevScreen ] = useState(null);
    const [ screen, setScreen ] = useState(null);
    const [ orders, setOrders ] = useState(null);
    const [ isReady, setIsReady ] = useState(false);
    const [ isMenuOpen, setIsMenuOpen ] = useState(false); 
    const [ issueOpen, setIssueOpen ] = useState(false);
    const [ isAuthenticated, setIsAuthenticated ] = useState(false);
    const [ notification, tapNotification ] = usePushNotification();
    const [ config, setConfig ] = useState(null);
    const [ issues, setIssues ] = useState(null);
    const [ selectedRoute, setSelectedRoute ] = useState(null);
    const [ selectedItem, setSelectedItem ] = useState(null);
    const [ isDialogVisible, setisDialogVisible ] = useState(false);
    const [ questions, setQuestions ] = useState(null);
    const [ messages, setMessages ] = useState(null);
    const [ bottomContentIsLoading, setBottomContentIsLoading ] = useState(false);
    const [ homeContentIsLoading, setHomeContentIsLoading ] = useState(false);
    const [ isValidatingInspection, setIsValidatingInspection ] = useState(false);
    const [ isKeyboardShowed , setIsKeyboardShowed ] = useState(false);
    const [ routeIsChangingStatus, setRouteIsChangingStatus ] = useState(false);
    const [ orderIsChangingStatus, setOrderIsChangingStatus ] = useState(false);
    const [ isCheckingForUpdates, setIsCheckingForUpdates ] = useState(true);
    const [ featuresHasBeenLoaded, setFeaturesHasBeenLoaded ] = useState(false);
    const [ features, setFeatures ] = useState(null);
    const [ orderChatroom, setOrderChatroom ] = useState(null);

    // Login Data
    const [ loginIsLoading, setLoginIsLoading ] = useState(false);

    const issueData = useIssuesData();

    const opacityAnim = useRef(new Animated.Value(1)).current;
    const topAnim = useRef(new Animated.Value(0)).current;
    const iosMarginBottomAnim = useRef(new Animated.Value(40)).current;

    const keyboardDidShow = (event) => {
       
        Animated.parallel([
            Animated.timing(opacityAnim, {
                duration: event.duration,
                toValue: 0,
                useNativeDriver: false
            }),
            Animated.timing(topAnim, {
                duration: event.duration,
                toValue: 10000,
                useNativeDriver: false
            }),
            Animated.timing(iosMarginBottomAnim, {
                duration: event.duration,
                toValue: 0,
                useNativeDriver: false
            }),
        ])
        .start();
      };
    
    const keyboardDidHide = (event) => {
       
        Animated.parallel([
            Animated.timing(opacityAnim, {  
                duration: event.duration,
                toValue: 1,
                useNativeDriver: false
            }),             
            Animated.timing(topAnim, {
                duration: event.duration,
                toValue: 0,
                useNativeDriver: false
            }),
            Animated.timing(iosMarginBottomAnim, {
                duration: event.duration,
                toValue: 40,
                useNativeDriver: false
            }),
        ])
        .start();
      };

    useEffect(() => {
        Keyboard.addListener("keyboardDidShow", keyboardDidShow);
        Keyboard.addListener("keyboardDidHide", keyboardDidHide);
    
        // cleanup function
        return () => {
          Keyboard.removeListener("keyboardDidShow", keyboardDidShow);
          Keyboard.removeListener("keyboardDidHide", keyboardDidHide);
        };
    }, []);

    const onLogin = async ({username, password}) => {
        try {
            let errorMessages = "";

            if(!username) {
                errorMessages += 'Necesita ingresar el usuario';
            }

            if(!password) {
                errorMessages += errorMessages ? '\nNecesita ingresar la contraseña' : 'Necesita ingresar la contraseña';
            }

            if(errorMessages) {
                Services.alert.error(errorMessages);
                return;
            }  

            setLoginIsLoading(true);
            const loginResponse = await Services.onLogin({ username, password });
            console.log(loginResponse, 'loginResponse');

            if(loginResponse.notFound) {
                setLoginIsLoading(false);
                Services.alert.error('Usuario no registrado');
                return;
            } 

            if(loginResponse.notAuthorized) {
                setLoginIsLoading(false);
                Services.alert.error(loginResponse.error);
                return;
            } 
            
            setUser(loginResponse);
            checkDefaultPasswordAsync();

            const orderResponse = await Services.onGetOrders();

            if(orderResponse.notFound) {
                setScreen('empty');
                setIsReady(true);
                setIsAuthenticated(true);
                setSelectedRoute(null);
                setIncidence(null);
                setLoginIsLoading(false);
                return;
            }  
            if(orderResponse.notAuthorized) {
                setLoginIsLoading(false);
                Services.alert.error(orderResponse.error);
                return;
            }  
            
            if(orderResponse.error) {
                setLoginIsLoading(false);
                Services.alert.error(orderResponse.error);
                return;
            }
            
            if(!orderResponse.data || orderResponse.data.length < 1) {
                checkDefaultPasswordAsync();
                setScreen('empty');
                setIsReady(true);
                setIsAuthenticated(true);
                setSelectedRoute(null);
                setIncidence(null);

                return;
            }
    
            setLoginIsLoading(false);
            setIsAuthenticated(true);
            setOrders(orderResponse.data);
            setScreen('route');
        } catch(error) {
            setLoginIsLoading(false);
            console.log(error, 'onLogin Error');
            Services.alert.error('¡Ups! error de servidor, por favor contacte a soporte.');
        }

    }

    const onExit = () => {
        Services.alert.prompt('¿Deseas cerrar sesión?', {
            onDone: () => {
                AsyncStorage.removeItem('@UserData').then(() => {
                    setUser(null);
                    setScreen('login');
                    setIsAuthenticated(false);
                    setIsMenuOpen(false);
                })
            },
            onCancel: () => { 

            }  
        })
    }

    const onChangePassword = () => {
        setIsMenuOpen(false);
        setPrevScreen(screen);
        setScreen('change-password');
    }

    const onRefreshIncidence = async() => {
        if(isAuthenticated) {
            try {
                if(screen == 'chat') {
                    setIsValidatingInspection(true);
                    const messagesResponse = await Services.onGetMessages(incidence?.chatroomId);
        
                     if(messagesResponse.error) {
                        setIsValidatingInspection(false);
                        Services.alert.error(messagesResponse.error);
                        return;
                    } 
        
                    setMessages(messagesResponse.data);    
                    setIsValidatingInspection(false); 
                }
    
    
            } catch (error) {
                setIsValidatingInspection(false); 
                console.log(error);
                Services.alert.error('¡Ups! error de servidor, por favor contacte a soporte.');
            }
        }

    }

    const onRefreshOrders = async() => {
        if(isAuthenticated) {
            try {
                setIsValidatingInspection(true);
                const orderResponse = await Services.onGetOrders();

                if(orderResponse.error) {
                    setIsValidatingInspection(false);
                    Services.alert.error(orderResponse.error);
                    return;
                }

                setOrders(orderResponse.data);
                setIsValidatingInspection(false);

                if(screen == 'route-detail') {
                    let routeExists = orderResponse.data.find(ord => ord.id == selectedRoute.id);

                    if(routeExists) {
                        setSelectedRoute({
                            ...routeExists
                        });
                    }
                }

                return orderResponse.data;
            } catch (error) {
                setIsValidatingInspection(false);
                console.log(error);
                Services.alert.error('¡Ups! error de servidor, por favor contacte a soporte.');
            }
        }
    }

    // const onRefreshOrders = async() => {
    //     if(isAuthenticated) {
    //         try {
    //             const orderResponse = await Services.onGetCurrentOrder();

    //             if(orderResponse.notFound) {
    //                 setScreen('empty');
    //                 setIsReady(true);
    //                 setIsAuthenticated(true);
    //                 setSelectedRoute(null);
    //                 setIncidence(null);
    //                 setLoginIsLoading(false);
    //                 return;
    //             }  
    //             if(orderResponse.notAuthorized) {               
    //                 setIsAuthenticated(false);
    //                 setSelectedRoute(null);
    //                 setIncidence(null);
    //                 setLoginIsLoading(false);
    //                 setScreen('login');
    //                 return;
    //             }  
                
    //             if(orderResponse.error) {
    //                 setLoginIsLoading(false);
    //                 Services.alert.error(orderResponse.error);
    //                 return;
    //             }
        
    //             setSelectedRoute(orderResponse);

    //             if(screen != 'route') {
    //                 setScreen('route');
    //             }    
    //         } catch (error) {
    //             console.log(error);
    //             Services.alert.error('¡Ups! error de servidor, por favor contacte a soporte.');
    //         }
    //     }
    // }

    const checkDefaultPasswordAsync = async () => {
        try {
            console.log(features);

            if(features?.checkDefaultPassword) {
                const userDataResponse = await Services.onGetUserData();

                if(userDataResponse.hasDefaultPassword) {
                    Services.alert.info('¡Recuerda actualizar tu contraseña!');
                }
            }
  
        } catch(error) {
            console.log(error, 'on init error');
            Services.alert.error('¡Ups! error de servidor, por favor contacte a soporte.');
        }    
    }
    

    const onInitAsync = async () => {
                
        try {
            const stringUserData = await AsyncStorage
                                                .getItem('@UserData');

            const userData = stringUserData && JSON.parse(stringUserData);

            if(userData) {
                setUser(userData);
            }

            const orderResponse = await Services.onGetOrders();
            console.log(orderResponse);

            if(orderResponse.notFound) {
                checkDefaultPasswordAsync();
                setScreen('empty');
                setIsReady(true);
                setIsAuthenticated(true);
                setSelectedRoute(null);
                setIncidence(null);
            } else if(orderResponse.notAuthorized || orderResponse.notAuthenticated) {
                setScreen('login');
                setIsReady(true);
                setSelectedRoute(null);
                setIncidence(null);
            } else if(orderResponse.error) {
                Services.alert.error(orderResponse.error);
                setIsReady(true);
                setSelectedRoute(null);
                setIncidence(null);
                setScreen('login');
            } else if(!orderResponse.data || orderResponse.data.length < 1) {
                checkDefaultPasswordAsync();
                setScreen('empty');
                setIsReady(true);
                setIsAuthenticated(true);
                setSelectedRoute(null);
                setIncidence(null);
            } else {
                checkDefaultPasswordAsync();
               
                setOrders(orderResponse.data);
                setScreen('route');
                setIsReady(true);
                setIsAuthenticated(true);
            }
        } catch(error) {
            console.log(error, 'on init error');
            setIsReady(true);
            setSelectedRoute(null);
            setIncidence(null);
            setScreen('login');
            Services.alert.error('¡Ups! error de servidor, por favor contacte a soporte.');
        }
    } 

    const onLoadFeaturesAsync = async () => {
                
        try {
            const featuresResponse = await Services.onGetFeatures();

            setFeatures(featuresResponse);
            setFeaturesHasBeenLoaded(true);


        } catch(error) {
            console.log(error, 'on init error');
            setIsReady(true);
            setSelectedRoute(null);
            setIncidence(null);
            setScreen('login');
            Services.alert.error('¡Ups! error de servidor, por favor contacte a soporte.');
        }
    } 

    useEffect(() => {
        if(props.fontsLoaded) {
            onLoadFeaturesAsync().then();
        }
    }, [props.fontsLoaded]);

    useEffect(() => {
        if(features && featuresHasBeenLoaded) {
            onInitAsync().then();
        }
    }, [featuresHasBeenLoaded, features]);

    const onSetConfig = () => {
        if(screen) {
            if(screen == 'empty' && isAuthenticated) {
                setConfig(emptyScreenConfig);
            } else if(screen == 'survey' && isAuthenticated) {
                setConfig(surveyConfig);
            } else if(screen == 'route' && isAuthenticated) {
                setConfig(routeConfig);
            } else if(screen == 'route-detail' && isAuthenticated) {
                setConfig(routeDetailConfig);
            } else if(screen == 'chat' && isAuthenticated) {
                setConfig(chatConfig);
            } else if (screen == 'change-password' && isAuthenticated) {
                setConfig(changePassword);
            } else if(screen == 'forgot') {
                setConfig(forgotPasswordConfig);
            }  else if(screen == 'login') {
                setConfig(loginConfig);
            }  else if(screen == 'signup') {
                setConfig(signupConfig);
            }
        }

    }

    const loginConfig = useLoginConfig({
        features,
        iosMarginBottomAnim,
        isKeyboardShowed,
        loginIsLoading,
        opacityAnim,
        topAnim,
        isReady,
        isActive: false,
        onNext: onLogin,
        onForgot: () => {
            setScreen('forgot');
        },
        onSignup: () => {
            if(features.bindAccount) {
                setScreen('signup');
            } else {
                Services.alert.info('¡Ups! Esta característica está en desarrollo. \n ¡Por favor esté atento a la siguiente actualización!');
            }
         
        }
    });
    const changePassword = useChangePasswordConfig({
        features,
        iosMarginBottomAnim,
        isKeyboardShowed,
        loginIsLoading,
        opacityAnim,
        topAnim,
        isReady,
        isActive: screen == 'change-password',   
        onNext: () => {
            setScreen(selectedRoute ? 'route' : 'empty');
            setPrevScreen(null);
        },
        onBack: () => {
            setScreen(prevScreen || (selectedRoute ? 'route' : 'empty'));
        }
    });
    const forgotPasswordConfig = useForgotPasswordConfig({
        iosMarginBottomAnim,
        isKeyboardShowed,
        loginIsLoading,
        opacityAnim,
        topAnim,
        isReady,
        isActive: false,
        onCancel: () => {
            setScreen('login');
        },
        onComplete: () => {
            setScreen('login');
        }
    });
    const signupConfig = useSignupConfig({
        iosMarginBottomAnim,
        isKeyboardShowed,
        loginIsLoading,
        opacityAnim,
        topAnim,
        isReady,
        isActive: false,
        onCancel: () => {
            setScreen('login');
        },
        onComplete: () => {
            setScreen('login');
        }
    });
    const emptyScreenConfig = useEmptyScreenConfig({
        onOpenMenu: () => setIsMenuOpen(true),
        hasAvailableSurvey, 
        setHasAvailableSurvey,
        isReady,
        isActive: screen == 'empty',
        onExit: onExit,
        onSurvey: () => {
            setPrevScreen(screen);
            setScreen('survey');
        }
    });
    const routeConfig = useRouteConfig({
        ...issueData,
        onRefreshOrders,
        // canGoOn,
        isReady,
        isActive: screen == 'route',
        // binnacle: binnacle,
        issueOpen: issueOpen,
        setIssueOpen,
        incidence,
        bottomContentIsLoading,
        setBottomContentIsLoading,
        setOrderIsChangingStatus,
        orderIsChangingStatus,
        orders,
        issues,
        setOrders,
        setIssues,
        selectedRoute,
        setSelectedRoute,
        selectedItem,
        setSelectedItem,
        isDialogVisible,
        setisDialogVisible,
        setIncidence,
        onSetConfig: onSetConfig,
        setScreen: setScreen,
        screen,
        setPrevScreen: setPrevScreen,
        onOpenMenu: () => setIsMenuOpen(true),
        setOrderChatroom,
        orderChatroom,
    });
    const routeDetailConfig = useRouteDetailConfig({
        ...issueData,
        onRefreshOrders,
        // canGoOn,
        isReady,
        isActive: screen == 'route-detail',
        // binnacle: binnacle,
        issueOpen: issueOpen,
        setIssueOpen,
        incidence,
        bottomContentIsLoading,
        setBottomContentIsLoading,
        setOrderIsChangingStatus,
        orderIsChangingStatus,
        orders,
        issues,
        setOrders,
        setIssues,
        selectedRoute,
        setSelectedRoute,
        selectedItem,
        setSelectedItem,
        isDialogVisible,
        setisDialogVisible,
        setIncidence,
        onSetConfig: onSetConfig,
        setScreen: setScreen,
        screen,
        prevScreen,
        setPrevScreen: setPrevScreen,
        onOpenMenu: () => setIsMenuOpen(true),
        setOrderChatroom,
        orderChatroom,
        
    });
    // const routeConfig = useRouteConfig({
    //     ...issueData,
    //     isReady,
    //     isActive: screen == 'route',
    //     issueOpen: issueOpen,
    //     setIssueOpen,
    //     incidence,
    //     bottomContentIsLoading,
    //     setBottomContentIsLoading,
    //     setOrderIsChangingStatus,
    //     orderIsChangingStatus,
    //     issues,
    //     setIssues,
    //     selectedRoute, 
    //     setSelectedRoute,
    //     selectedItem, 
    //     setSelectedItem,
    //     isDialogVisible, 
    //     setisDialogVisible,
    //     setIncidence,
    //     onSetConfig: onSetConfig,
    //     setScreen: setScreen,
    //     setPrevScreen: setPrevScreen,
    //     onOpenMenu: () => setIsMenuOpen(true),  
    // });
    const surveyConfig = useSurveyConfig({
        ...issueData,
        selectedRoute,
        setSelectedRoute,
        setHasAvailableSurvey,
        isValidatingInspection,
        setIsValidatingInspection,
        isReady,
        isActive: screen == 'survey',
        issueOpen: issueOpen,  
        bottomContentIsLoading,
        setBottomContentIsLoading,
        incidence,
        setIssueOpen,   
        issues,
        questions,
        setQuestions,
        setIssues,
        setIncidence,
        onSetConfig: onSetConfig,
        prevScreen,
        setScreen: setScreen,
        setPrevScreen: setPrevScreen,
        onOpenMenu: () => setIsMenuOpen(true),  
    });
    const chatConfig = useChatConfig({
        ...issueData,
        onRefreshOrders,
        // canGoOn,
        user,
        isReady,
        isActive: screen == 'chat',
        orders,
        issues,
        messages,
        setMessages,
        setIssues,
        onSetConfig: onSetConfig,
        bottomContentIsLoading,
        setBottomContentIsLoading,
        // binnacle: binnacle,
        incidence: incidence,
        issueOpen: issueOpen,
        setIssueOpen,
        setScreen: setScreen,
        screen,
        setPrevScreen: setPrevScreen,
        prevScreen: prevScreen,
        setIncidence,
        onOpenMenu: () => setIsMenuOpen(true),
        setOrderChatroom,
        orderChatroom,
        selectedRoute,
        setSelectedRoute,
    });


    useEffect(() => {

        if(isReady) {
            onSetConfig();
        }
    }, [
        screen, 
        issueOpen, 
        isAuthenticated, 
        isReady, 
        incidence, 
        issues, 
        selectedRoute, 
        selectedItem, 
        isDialogVisible,
        questions,
        messages,
        issueData.fields,
        issueData.selectedTree,
        issueData.latestBranch,
        issueData.isIssuesLoading,
        loginIsLoading,
        bottomContentIsLoading,
        isValidatingInspection,
        homeContentIsLoading,
        isKeyboardShowed,
        routeIsChangingStatus,
        orderIsChangingStatus,
        hasAvailableSurvey,
        featuresHasBeenLoaded,
        features
    ]);

    useEffect(() => {

        if(issueOpen && isAuthenticated) {
            onRefreshOrders().then();
        } else {
            setIssues(null);
            issueData.setFields(null);
            issueData.setSelectedTree(null);
            issueData.setLatestBranch(null);
            issueData.setIsIssuesLoading(false);   
        }

        return () => {
        }
    }, [
        issueOpen,
        isAuthenticated
    ]);

    useEffect(() => {
        if(tapNotification) {
            let data = tapNotification?.request?.content?.data;
            
            if(data?.type == 'chatroom') { 
                setScreen('chat');
            }
        }
    }, [tapNotification]);

    useEffect(() => {
        if(notification && isAuthenticated) {
            let data = notification?.request?.content?.data;
            console.log(data);
            if(data?.type == 'refresh-incidence') { 
                onRefreshOrders().then();
                onRefreshIncidence().then();
            }   
            if(data?.type == 'refresh-orders') { 
                onRefreshOrders().then();
            }   
            if(data?.type == 'refresh-incidences') {
                onRefreshOrders().then();
                onRefreshIncidence().then();
            }
        }
    
    }, [notification]);



    useEffect(() => {
        if(isAuthenticated) {
            registerForPushNotificationsAsync()
            .then(token => {
                console.log(token, 'token');
                Services.onPostDevice({
                    body: {
                      deviceId: Math.random().toString(16).replace('0.'),
                      app: 'customer',
                      pushToken: token                 
                    }
                })

            });
        }
    }, [isAuthenticated]);

    const onUpdate = async() => {
        Alert.alert('Info', 'Hay una actualización disponible se actualizará el app', [
            {
                text: 'ok',
                onPress : async () => {
                    await Updates.fetchUpdateAsync();
                    setIsCheckingForUpdates(false);
                    Updates.reloadAsync();
                }                    
            }
        ], {
            cancelable: false
        });
    }

    const onCheckUpdates = async() => {
        if(__DEV__) {
            setIsCheckingForUpdates(false);
        } else {
            try {
           
                setIsCheckingForUpdates(true);
                const update = await Updates.checkForUpdateAsync();
    
                if (update.isAvailable) {
                    await onUpdate();
                } else {
                    setIsCheckingForUpdates(false);
                }
              } catch (e) {
                    console.log(e);
                    setIsCheckingForUpdates(false);
              }
        }
    };

    useEffect(() => {
        onCheckUpdates().then();
    }, []);

    if(!isReady || !config || isCheckingForUpdates || !featuresHasBeenLoaded) {
        return (
            <SplashScreen/>
        )
    }
  
    return (
        <>
        <MainScreen
            {...config}
        />
        <LogoutComponent 
            isMenuOpen={isMenuOpen} 
            onCloseMenu={setIsMenuOpen} 
            onExit={onExit} 
            onChangePassword={onChangePassword}
            features={features}    
        />
        </>
    )

}


export default DevApp;
