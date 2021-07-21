import applyStyle from '_utils/apply-style/index';

const styles = props => `
   
    justify-content: flex-start;
    align-items: flex-start;
    flex: 1;
    position: relative;
    width: 100%;
    
    ${props.customStyle};
`;

const styled = (component) => applyStyle(component)`${styles}`;

export default styled;