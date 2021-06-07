import applyStyle from '_utils/apply-style/index';

const styles = props => `
    position: relative;
    display: flex;
    height: 50px;
    width: 130px;
    justify-content: center;

    ${props.customStyle};
`;

const styled = (component) => applyStyle(component)`${styles}`;

export default styled;