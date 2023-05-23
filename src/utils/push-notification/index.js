import { useState, useEffect, useRef } from 'react';
import { Alert, Platform } from 'react-native';
import * as Permissions from 'expo-permissions';
import * as Notifications from 'expo-notifications';
// import { Notifications } from 'expo';
import Constants from 'expo-constants';
import { default as registerForPushNotificationsAsync } from '../register-device/index';


Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
    }),
});


const usePushNotification = () => {
    const [notification, setNotification] = useState(null);
    const [tapNotification, setTapNotification] = useState(null);
    const [pushToken, setPushToken] = useState(null);
    const notificationListener = useRef();
    const responseListener = useRef();

    useEffect(() => {
        registerForPushNotificationsAsync().then(token => {
            setPushToken(token);
            //console.log("Entra en el token");
        });

        //console.log('Is enter here');
        /*
        notificationListener.current = Notifications.addListener(data => {
          if(data.origin == "selected") {
            console.log("Was selected");

            setTapNotification(data);
          } else {
            setNotification(data);
          }
        });
        */


        // This listener is fired whenever a notification is received while the app is foregrounded
        notificationListener.current = Notifications.addNotificationReceivedListener(data => {
            //console.log("internal not");
            setNotification(data);
        });

        // This listener is fired whenever a user taps on or interacts with a notification (works when app is foregrounded, backgrounded, or killed)
        responseListener.current = Notifications.addNotificationResponseReceivedListener(response => {
            //console.log("external not");
            setTapNotification(response.notification);
        });


        return () => {
            Notifications.removeNotificationSubscription(notificationListener);
            Notifications.removeNotificationSubscription(responseListener);
        };
    }, []);


    return [notification, tapNotification];
};

export default usePushNotification;