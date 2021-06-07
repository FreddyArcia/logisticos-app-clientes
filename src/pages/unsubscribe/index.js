import React, {useState, useEffect, useContext} from 'react';
import { UnsubscribeTemplate } from '_templates';
import { UnsubscribeService } from '_services';
import { Alert } from 'react-native';
import { AppContext } from '_utils';

const Unsubscribe = ({navigation}) => {
    const [isSubscribed, setIsSubscribed] = useState(true);
    const [codeHasBeenRequested, setCodeHasBeenRequested] = useState(false);
    const { signOut } = useContext(AppContext);


    useEffect(() => {
        setIsSubscribed(true);

        return () => {
            setIsSubscribed(false);
        }
    });

    const onRequestCode = () => {
        UnsubscribeService
        .requestUnsubscribe()
        .catch(e => console.log(e))
        .then(r => console.log(r));

        setCodeHasBeenRequested(true);
    }

    const onRestartForm = () => {
        setCodeHasBeenRequested(false);
    }

    const onSave = (data) => {
        console.log(data);
        
        UnsubscribeService
        .unsubscribe(data)
        .catch(error => {
            console.log('Error:', error);
            if(isSubscribed) {
                Alert.alert(
                    "Error",
                    "No se ha podido validar el código",
                    [
                        { text: "OK", onPress: () => console.log("OK Pressed") }
                    ],
                    { cancelable: false }
                )
            }
        })
        .then(response => {
            if(isSubscribed) {
                if(!response.error) {
                    signOut();
                } else {
                    console.log(response.error);
                    Alert.alert(
                        "Error",
                        response.error,
                        [
                            { text: "OK", onPress: () => console.log("OK Pressed") }
                        ],
                        { cancelable: false }
                    )              
                }
            }
        });
        
    };
    

    const onPressMenuButton = () => {
        navigation.toggleDrawer();
    }
    
    return (      
        <UnsubscribeTemplate
            onNavigateBack={() => {
                navigation.goBack();
            }}
            hasBack={true}
            addresses={null}
            hasShoppingCart={false}
            onSave={onSave}
            onRequestCode={onRequestCode}
            onRestartForm={onRestartForm}
            onPressMenuButton={onPressMenuButton}
            codeHasBeenRequested={codeHasBeenRequested}      
        />
    );
}

export default Unsubscribe;
