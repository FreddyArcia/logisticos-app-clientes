const types = {
    TEXT_AREA: 1,
    DATE: 2,
    SWITCH: 3,
    SELECT: 4,
    NUMBER: 5,
    TEXT: 6,
    AUTOCOMPLETE: 40
};

export const hashMapType = {
    [types.TEXT_AREA]: 'textarea',
    [types.DATE]: 'datepicker',
    [types.SWITCH]: 'switch',
    [types.SELECT]: 'picker',
    [types.NUMBER]: 'number',
    [types.TEXT]: 'input',
    [types.AUTOCOMPLETE]: 'autocomplete',
};

export default types;