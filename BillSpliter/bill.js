const totalPrice= Number(prompt("Enter amount : "))
const people = Number(prompt("Enter number of people : "))
const tip = Number(prompt("Tip percentage : "))


function splitBill(totalPrice, people, tip=0){
    let tipAmount = totalPrice * tip / 100;

    let total_bill = totalPrice + tipAmount;
    let each_people = total_bill / people;

    console.log(`Tip Amount: ${tipAmount}`);
    console.log(`Total bill: ${total_bill}`);
    console.log(`Each person should pay: ${each_people}`);
}


splitBill(totalPrice, people,tip);