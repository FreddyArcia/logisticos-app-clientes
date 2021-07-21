const isEmpty = (value) => (value ? (typeof value == "object" ? Object.keys(value).length < 1 : !value) : true); 

export default isEmpty;