var a = Number( prompt ('a='));
var b = Number( prompt ('b='));
var c = Number( prompt ('c='));

var delta = (b**2)-4*a*c

window.alert(delta)

if (delta>0) {x1 = (-b-delta**(1/2))/2*a};

if (delta>0) {x2 =(-b+delta**(1/2))/2*a};


if (delta=0) {x3 = (-b/(2*a))};

if (delta<0) {x4='there is no solutions'};

window.alert(x1);
window.alert(x2);
window.alert(x3);
window.alert(x4);

