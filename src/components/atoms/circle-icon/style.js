import applyStyle from '_utils/apply-style/index';

const styles = props => `
    background-color: #ffffff;
    ${props.size ? `
        height: ${props.size}px;
        width: ${props.size}px;    
    ` : `
        height: 50px;
        width: 50px;
    `}
    border-radius: 50px;
    ${props.icon == 'up' ? `
        transform: rotate(90deg);
    `: ``}
    ${props.icon == 'right' ? `
        transform: rotate(180deg);
    `: ``}
    ${props.absolute ? `
        position: absolute;
    `: ``}
    ${props.zIndex ? `
        z-index: ${props.zIndex};
    `: ``}


    ${props.customStyle};
`;

const styled = (component) => applyStyle(component)`${styles}`;

export default styled;