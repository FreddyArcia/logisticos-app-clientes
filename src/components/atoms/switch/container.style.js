import applyStyle from '_utils/apply-style/index';

const styles = props => `
    background-color: #ffffff;
    padding: 2px 2px 2px 2px;  
    height: 30px;
    width: 60px;
    border-radius: 50px;
    display: flex;
    overflow: hidden;
    elevation: 2;

    ${props.customStyle};
`;

const styled = (component) => applyStyle(component)`${styles}`;

export default styled;