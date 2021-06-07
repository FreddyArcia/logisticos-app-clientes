import applyStyle from '_utils/apply-style/index';

const styles = props => `
    position: relative;
    display: flex;
    
    ${props.width ? `
        width: ${props.width}px;
    ` : `
        width: 100px;
    `}

    ${props.height ? `
        height: ${props.height}px;
    ` : `
        height: 50px;
    `}

    justify-content: center;

    ${props.customStyle};
`;

const styled = (component) => applyStyle(component)`${styles}`;

export default styled;