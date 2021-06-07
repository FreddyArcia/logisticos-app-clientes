import applyStyle from '_utils/apply-style/index';

const styles = props => `
    height: 26px;
    width: 56px;
    border-radius: 50px;
    background-color: #838383;
    flex: 1;
    overflow: hidden;

    ${props.customStyle};
`;

const styled = (component) => applyStyle(component)`${styles}`;

export default styled;