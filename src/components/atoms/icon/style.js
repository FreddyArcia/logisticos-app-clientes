import applyStyle from '_utils/apply-style/index';

const styles = props => `
    background-color: transparent;
    height: ${props.height}px;
    width: ${props.width}px;



    ${props.customStyle};
`;

const styled = (component) => applyStyle(component)`${styles}`;

export default styled;