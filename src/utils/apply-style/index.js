import styled from 'styled-components/native';

const applyStyle = (component) => {
    return styled(component)
                .attrs(props => ({
                    customStyle: props.customStyle || ``
                }));
};

export default applyStyle;