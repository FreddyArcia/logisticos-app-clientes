import applyStyle from '_utils/apply-style/index';
import rgba from '_utils/rgba/index';
import { Dimensions, StatusBar, Platform } from 'react-native';

const styles = props => () => {
    const window = Dimensions.get('window');
    const width = window.width; 

    return `
        width: 100%;
        
        ${props.id ? `
            min-height: 50px;
            padding-top: 10px;
            padding-bottom: 10px;
            border-bottom-width: 1px;
            border-style: solid;
            border-bottom-color: ${rgba('#0f1e15', 0.2)};    
        ` : `
            ${props.isLast ? `
                min-height: 40px;
            ` : `
                min-height: ${120 + ((259 * width) / 1016) - ((Platform.OS === 'ios') ? 0 : StatusBar.currentHeight)}px;
            `}
            
        `}


        flex-direction: ${props.fieldType == 3 ? 'row' : 'column'};
        justify-content: flex-start;

        ${props.customStyle};
    `
};

const styled = (component) => applyStyle(component)`${styles}`;

export default styled;