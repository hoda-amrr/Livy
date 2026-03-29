var d = new Date();
var h = d.getHours();
var m = d.getMinutes();
var a = h >= 12 ? 'PM' : 'AM';
h = h % 12 || 12;
var hh = (h < 10 ? '0' : '') + h;
var mm = (m < 10 ? '0' : '') + m;

// This directly exports the variable to the Maestro environment
output.currentTime = hh + ':' + mm + ' ' + a;