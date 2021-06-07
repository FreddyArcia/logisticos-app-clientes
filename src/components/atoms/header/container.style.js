import applyStyle from '_utils/apply-style/index';

const styles = props => `
    width: 100%;
    z-index: 10;
    ${props.absolute ? `
        position: absolute;
    ` :``}

    ${props.customStyle};
`;

const styled = (component) => applyStyle(component)`${styles}`;

export default styled;