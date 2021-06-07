import applyStyle from '_utils/apply-style/index';

const styles = props => `
    background-color: #ffffff;

    ${props.size ? `
        height: ${props.size}px;
        width: ${props.size}px;    
    ` : `
        height: 50px;
        width: 50px;
    `}

    border-radius: 50px;

    ${props.customStyle};
`;

const styled = (component) => applyStyle(component)`${styles}`;

export default styled;