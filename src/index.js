import { registerRootComponent } from 'expo';
import React from 'react'; 
import { useFonts } from 'expo-font';
import AppLoading from 'expo-app-loading';
import DevApp from './dev';

const App = () => {
    let [fontsLoaded, error] = useFonts({
        'montserrat-black': require('_assets/fonts/Montserrat-Black.otf'),
        'montserrat-bold': require('_assets/fonts/Montserrat-Bold.otf'),
        'montserrat-medium': require('_assets/fonts/Montserrat-Medium.otf'),
        'montserrat-regular': require('_assets/fonts/Montserrat-Regular.otf'),
    });

    return (
        <DevApp fontsLoaded={fontsLoaded} />
    );
};

//export default App;
registerRootComponent(App);
