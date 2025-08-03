/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhanku" , roll: 1014 ,department: "cse" };
//write your code here

var emailFirst = student.name + student.roll + '.'+ student.department;
var emailExtention = '@ph.ac.bd';
var finalEmail = emailFirst + emailExtention;
console.log(finalEmail);

