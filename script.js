//control flow//


//if and else//
let marks = 60;

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 75) {
    console.log("Grade B");
} else if (marks >= 50) {
    console.log("Grade C");
} else {
    console.log("Fail");
}
//switch//
let day = 4;

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid day");
}
//function//
function add(a, b) {
    console.log(a + b);
}

add(5, 10);
add(20, 30);
//operators//
let a = 10, b = 3;
console.log(a + b);
console.log(a % b);


//2//
let x = 10;
x += 5;
console.log(x);


//3//
let c = 5, d = 10;

if (c > 0 && c > 0) {
    console.log("Both are positive");
}
