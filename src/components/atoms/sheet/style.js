import applyStyle from '_utils/apply-style/index';

const styles = props => `
    border-radius: 10px;
    overflow: hidden;
    width: 100%;
    min-height: 170px;

    ${props.customStyle};
`;

const styled = (component) => applyStyle(component)`${styles}`;

export default styled;