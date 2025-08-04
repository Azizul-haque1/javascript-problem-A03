/** Problem -01 ( Divide the Asset ) */
var area = 2060;
//write your code here

 var divideArea = area / 2;
console.log(divideArea);



/** Problem -02 ( Cycle or Laptop ) */
var money = 9999;
//write your code here
if(money >= 25000){
    console.log('Laptop');
}
else if (money >= 10000){
    console.log('Cycle');
}
else{
    console.log('Chocolate');
}


/** Problem -03 ( Medicine Planner ) */
var lastDay = 11 ;
//write your code here

for(var i = 1 ; i <= lastDay ; i++){
    if(i % 3 ==  0){
        console.log(i, '- medicine');
    }
    else{
        console.log(i, '- rest');
    }
}



/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
//write your code here

if(fileName.includes('.pdf') || fileName.includes('.docx') || fileName.includes('#')){
    console.log('Store');
}
else{
    console.log('Delete');

}


/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhanku" , roll: 1014 ,department: "cse" };
//write your code here

var emailFirst = student.name + student.roll + '.'+ student.department;
var emailExtention = '@ph.ac.bd';
var finalEmail = emailFirst + emailExtention;
console.log(finalEmail);



/** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 30000;

//write your code here

var currentSalary = startingSalary;

for(var i = 1 ; i  <= experience ; i++){
    currentSalary = currentSalary + (currentSalary * (5 / 100))
}
console.log(currentSalary.toFixed(2));
