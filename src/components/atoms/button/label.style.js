import applyStyle from '_utils/apply-style/index';

const styles = props => `
    background-color: ${props.disabled ? 'transparent' : '#ffffff'};
    height: 100%;
    width: 100%;
    border-radius: 10px;
    position: absolute;
    justify-content: center;

    ${props.customStyle};
`;

const styled = (component) => applyStyle(component)`${styles}`;

export default styled;