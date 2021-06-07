import applyStyle from '_utils/apply-style/index';

const styles = props => `

    ${props.customStyle};
`;

const styled = (component) => applyStyle(component)`${styles}`;

export default styled;