import applyStyle from '_utils/apply-style/index';
import variables from '_styles/variables';
import rgba from '_utils/rgba/index';

const styles = props => `
    ${props.type == 'chat' ? `
        flex: 1;
    ` : `
        width: 100%;
    `}
    
    height: ${props.height}px;
    
    
    background-color: #ffffff;
    border-radius: 10px;
    elevation: 2;
    padding-left: 10px;
    padding-right: 10px;
    font-family: ${ variables.font.family.montserrat.regular };
    border: 1px solid ${rgba('#0f1e15', 0.2)};
    overflow: hidden;
    
    ${props.type == 'datepicker' ? `
    justify-content: center;
    ` : ``}


    ${props.customStyle};
`;

const styled = (component) => applyStyle(component)`${styles}`;

export default styled;