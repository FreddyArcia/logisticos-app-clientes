import applyStyle from '_utils/apply-style/index';

const styles = props => `
    background-color: #ffffff;
    ${props.size ? `
        height: ${props.size}px;
        width: ${props.size}px;    
    ` : `
        height: 35px;
        width: 35px;    
    `}

    border-radius: 50px;
    elevation: 0;
    justify-content: center;
    align-items: center;

    ${props.customStyle};
`;

const styled = (component) => applyStyle(component)`${styles}`;

export default styled;