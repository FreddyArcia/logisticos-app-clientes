import applyStyle from '_utils/apply-style/index';

const styles = props => `
    flex-direction: row;
    width: 100%;
    border-bottom-width: 1px;
    border-bottom-color: #f0f1f2;
    border-style: solid;

    ${props.customStyle};
`;

const styled = (component) => applyStyle(component)`${styles}`;

export default styled;