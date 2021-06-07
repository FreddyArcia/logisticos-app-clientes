import applyStyle from '_utils/apply-style/index';

const styles = props => `
    height: ${props.size}px;
    width: ${props.size}px;
    aspect-ratio: ${365/203};

    ${props.customStyle};
`;

const styled = (component) => applyStyle(component)`${styles}`;

export default styled;