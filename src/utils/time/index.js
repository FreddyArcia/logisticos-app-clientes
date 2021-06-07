const formatTo12 = (time) => {
    time = normalizeTime(time);
    
    let amOrPm = time >= 1200 ? 'pm' : 'am';
    time = convert24to12(time);
    time = time || 1200;
    time = time.toString();
    let minutes = time.substr(time.length - 2);
    let hours = time.substr(0, time.length - 2)
    return hours + ':' + minutes + ' ' + amOrPm;  
}
  
const normalizeTime = (time) => {  
    if(isNaN(time)) { 
        time = time.replace(':', '');
    }

    return +time;
    
}
  
const convert24to12 = (time) => {
    time = (time % 1200); 
    return  time < 100 ? time + 1200 : time;
}

export default {
    formatTo12,
    normalizeTime
};