import { Alert, Platform } from 'react-native';
import * as Permissions from 'expo-permissions';
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import Constants from 'expo-constants';
const registerForPushNotificationsAsync = async () => {
  let token;
  const projectId = Constants.expoConfig.extra.eas.projectId;
  if (Device.isDevice) {
    //const { status: existingStatus } = await Permissions.getAsync(Permissions.NOTIFICATIONS); deprecado
    const { status: existingStatus } = await  Notifications.requestPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
      //const { status } = await Permissions.askAsync(Permissions.NOTIFICATIONS); deprecado
      const { status } = await  Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== 'granted') {
      Alert
          .alert('Error obteniendo el token para notificaciones push.');
      return;
    }
    token = (await Notifications.getExpoPushTokenAsync(projectId)).data;
    console.log(token);
  } else {
    Alert
        .alert('Debes usar un dispositivo físico para las notificaciones push');
  }

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      sounds: true,
      lightColor: '#FF231F7C',
    });
  }

  return token;
}

export default registerForPushNotificationsAsync;