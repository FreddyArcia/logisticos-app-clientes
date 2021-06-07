import applyStyle from '_utils/apply-style/index';

const styles = props => `
    flex-direction: row;
    width: 100%;

    ${props.customStyle};
`;

const styled = (component) => applyStyle(component)`${styles}`;

export default styled;