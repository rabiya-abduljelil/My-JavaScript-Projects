console.log("Linked Successfully");
//variable are dynamically assigned a datatype(from a value), we dont need to declare the datatype
//let = for value changing variable, const = for constant variables
//var = old code, have scope issue (we can still use it tho)
//typeof = to tell us the type of the variable == there is no double, int, float = all are taken as number
// undefined = no value assigned.... null= porposely emptyed
// (7/2) = 3.5
// maths.flore(7/2) = 3
// number("5")+3 = 53 ---- it changed it to concatination since they are different datatypes
// equating - == - ckeck value (dont care about datatype) -- first it convert them to same datatype
            //=== - check value and datatype
            // "5" == 5 - True
            // "5" === 5 - False
            // 0 == false - true
            // 0 === false - false

// Template literals == back tick
    // const name= "rabia"
    // const age=20
    // consol.log("Hi" + name +" ,age:"+ age);
    // consol.log(`Hi $(name), age: $(age)`);
//Input accepting
    //const name = prompt("Enter your name");   
    //const age = prompt("Enter your age");
//-- prompt always accept input as string(even if we accept number)

//if-else in short form--
    //const passed = mark >= 50 && mark <=100;
    //const label = passed ? "Passed" : "Failed";

//loop types-- 
    //for-of (for accessing each element on the array) 
    // example: for (const m of marks)
    // forEach () 
    // example: let mark = {78, 92, 68,90};
            //  for (let i=0; i<=mark.length; i++){
            //      console.log(mark[i]);}   
            //-----------using for-of--------------
            //  for (const m of mark){
            //      console.log(mark[m]);}
            //-----------using forEach--------------
            //  mark.forEach(function(m)){
            //      console.log(m);}

