import applyStyle from '_utils/apply-style/index';
import rgba from '_utils/rgba/index';

const styles = props => `
    width: 100%;
    min-height: 50px;
    padding-top: 10px;
    padding-bottom: 10px;

    ${props.id ? `
        border-bottom-width: 1px 
        border-style: solid;
        border-bottom-color: ${rgba('#0f1e15', 0.2)};    
    ` : ``}


    flex-direction: row;
    justify-content: space-between;

    ${props.customStyle};
`;

const styled = (component) => applyStyle(component)`${styles}`;

export default styled;