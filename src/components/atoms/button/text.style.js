import applyStyle from '_utils/apply-style/index';
import variables from '_styles/variables';

const lineHeightToPixels = (size = 1) => { return `${14 * size}px` };

const styles = props => `
    text-transform: uppercase;
    text-align: center;
    
    font-family: ${ variables.font.family.montserrat[props.bold ? 'bold' : 'medium'] };
    ${props.color ? `
        color: ${props.color};
    ` : `
        color: #0f1e15;
    `}
    ${props.fontSize ? `
        font-size: ${props.fontSize}px;
    ` : `
        font-size: 13px;
    `}  
    line-height: ${lineHeightToPixels(1.5)};

    ${props.customStyle};
`;

const styled = (component) => applyStyle(component)`${styles}`;

export default styled;