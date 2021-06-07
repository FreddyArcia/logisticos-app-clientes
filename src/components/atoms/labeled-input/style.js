import applyStyle from '_utils/apply-style/index';

const styles = props => `
    ${props.type == 'image' ? `
        width: 60%;
        max-height: 250px;
        overflow: hidden;
        border-radius: 10px;
    `: `
        width: 100%;    
    `}

    
    ${props.customStyle};
`;

const styled = (component) => applyStyle(component)`${styles}`;

export default styled;