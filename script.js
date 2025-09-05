var age = prompt("Enter your age");

if (age <= 18) {
    alert("You are young. You have to study");
}
else if (age >= 19 && age <= 50) {
    alert("You have to work");
}
else if (age >= 51 && age <= 59) {
    alert("You are gonna retire soon");
}
else if (age >=60 && age <=100) {
    alert("You are a retiree");
}
else {
    alert("Something went wrong");
}