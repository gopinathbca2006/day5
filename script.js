// var a = document.getElementById("hey")
// var btn = document.getElementById("btn") 
// console.log(heytextContent);
// function reflect() {
//     hey.textContent = "Welcome to dom manipulation";
// }


 var a = document.getElementById("btn");
a.addEventListener("click",function reflect(){
    document.getElementById("hey").innerHTML = "clicked" ;
 });


var b = document.getElementById("clt");
b .addEventListener("dblclick", function () {
    document.getElementById("hey").innerHTML = "on next";
});

var c = document.getElementById("btn");
c.addEventListener("mouseover", function () {
    document.getElementById("hey").innerHTML = "clicked";
    c.style.backgroundColor = "purple";
    c.style.color = "black";
});

var c = document.getElementById("btn");
c.addEventListener("mouseout", function () {
    document.getElementById("hey").innerHTML = "clicked";
    c.style.backgroundColor = "";
    c.style.color = "black";
});