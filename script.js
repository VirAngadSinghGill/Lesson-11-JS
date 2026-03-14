var mySister={"name":"Amaira","age":15,"Fav subject(s)":"Math and Biology"};
document.write(mySister+"<br>");
// Lets convert objects into JSON
var jjj=JSON.stringify(mySister);
document.write(jjj+"<br>")
// Lets convert back from JSON to object
var mynewobj=JSON.parse(jjj)
document.write(mySister.name+"<br>");
document.write(mySister.age+"<br>");
document.write(mySister["Fav subject(s)"]+"<br><br>");

function Displayer(value)
{
    document.getElementById("result").innerHTML= "5 + 9 = "+ value;
}
function Calculator(num1, num2, Callback)
{
    let sum = num1 + num2
    Callback(sum);
}
Calculator(5, 9, Displayer)

async function add(a,b) {
    let response = await a + b;
    Display(response);
}
function Display(some){
    document.getElementById("ans").innerHTML=some;
}

add(23,6)