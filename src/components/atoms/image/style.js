import applyStyle from '_utils/apply-style/index';

const styles = props => `
    height: ${props.size}px;
    width: ${props.size}px;
    ${props.aspectRatio ? `
        aspect-ratio: ${props.aspectRatio};
    ` : `
    
    `}
    

    ${props.customStyle};
`;

const styled = (component) => applyStyle(component)`${styles}`;

export default styled;