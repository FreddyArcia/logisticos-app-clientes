import applyStyle from '_utils/apply-style/index';
import variables from '_styles/variables';

const styles = props => {
    let fontFamily = null;
    let fontSize = null;
    let tagSize = null;

    switch(props.tagSize) {
        case 1:
            tagSize = 'one';
            break;
        case 2:
            tagSize = 'two';
            break;
        case 3:
            tagSize = 'three';
            break;
        default:
            tagSize = 'default';
            break; 

    }

    switch(props.type) {
        case 'black':
            fontFamily = variables.font.family[props.fontFamily || 'montserrat'].black;
            break;
        case 'bold':
            fontFamily = variables.font.family[props.fontFamily || 'montserrat'].bold;
            break;
        case 'medium':
            fontFamily = variables.font.family[props.fontFamily || 'montserrat'].medium;
            break;
        case 'regular':
        default:
            fontFamily = variables.font.family[props.fontFamily || 'montserrat'].regular;
            break;
    }

    switch(props.sizeType) {
        case 'heading':
            fontSize = variables.font.size.heading[tagSize];
            break;
        case 'small':
            fontSize = variables.font.size.small[tagSize];
            break;
        case 'paragraph':
        default:
            fontSize = variables.font.size.paragraph[tagSize];
            break;
    }


    return `
        font-family: ${ fontFamily };
        font-size: ${ fontSize }px;
        text-align: ${ props.align };
        color: ${props.color || '#0f1e15' };

        ${props.customStyle};
    `;
};

const styled = (component) => applyStyle(component)`${styles}`;

export default styled;