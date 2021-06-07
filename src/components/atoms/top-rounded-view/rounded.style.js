import applyStyle from '_utils/apply-style/index';
import { StatusBar, Platform } from 'react-native';

const styles = props => `
    padding-top: ${(Platform.OS === 'ios') ? 0 : StatusBar.currentHeight}px;
    flex: 1;
    width: 100%;
    border-bottom-right-radius: 30px;
    border-bottom-left-radius: 30px;
    elevation: 0;
    position: relative;
    overflow: hidden;

    ${props.backgroundColor ? `
        background-color: ${props.backgroundColor};
    ` : `
        background-color: #f0f1f2;
    `}

    ${props.customStyle};
`;

const styled = (component) => applyStyle(component)`${styles}`;

export default styled;