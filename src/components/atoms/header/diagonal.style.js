import applyStyle from '_utils/apply-style/index';
import { StatusBar, Platform } from 'react-native';

const styles = props => `
    padding-top: ${((Platform.OS === 'ios') ? 10 : StatusBar.currentHeight)}px;
    background-color: ${props.transparentHeader ? `transparent` : `#f5f6f7`};
    width: 100%;
    overflow: hidden;

    ${props.customStyle};
`;

const styled = (component) => applyStyle(component)`${styles}`;

export default styled;




// border-right-width: 50px;
// border-top-width: 90px;
// border-right-color: transparent;
// border-top-color: green;