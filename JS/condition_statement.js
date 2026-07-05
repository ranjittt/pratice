//task 

let totalScore = 500;
let studentScore = 400;
let percentage = (studentScore/totalScore) * 100;
if (percentage >= 80 ) {
    console.log("Distriction");
}else if(percentage >= 60){
    console.log("first Division");
}else if (percentage >= 45){
    console.log("Second Division");
}else if(percentage >=32){
    console.log("Third Division");
}else{
    console.log("Failed");
}