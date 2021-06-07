import applyStyle from '_utils/apply-style/index';
import variables from '_styles/variables';

const lineHeightToPixels = (size = 1) => { return `${14 * size}px` };

const styles = props => `
    text-transform: uppercase;
    justify-content: center;
    font-size: 12px;
    font-family: ${ variables.font.family.montserrat.bold };
    ${props.color ? `
        color: ${props.color};
    ` : `
        color: #0f1e15;
    `}  
    line-height: ${lineHeightToPixels(1.5)};

    ${props.customStyle};
`;

const styled = (component) => applyStyle(component)`${styles}`;

export default styled;