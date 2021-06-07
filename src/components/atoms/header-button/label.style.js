import applyStyle from '_utils/apply-style/index';

const styles = props => `
    background-color: #ffffff;
    height: 35px;
    width: 100px;
    border-radius: 10px;
    position: absolute;
    justify-content: center;
    align-items: center;
    left: 20px;
    padding-left: 15px;

    ${props.customStyle};
`;

const styled = (component) => applyStyle(component)`${styles}`;

export default styled;