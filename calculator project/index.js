console.log("welcome")


function read(){
    var in1 = document.getElementById("input1")
    var in2 = document.getElementById("input2")
    // console.log(in1.value,in2.value)
    console.log(in1,in2)
    return [Number(in1.value) , Number(in2.value)]
}

function write(y){
    var w = document.getElementById("answer");
    w.innerHTML = y;
}

function add(){
    var values = read()
    var a = values[0]
    var b = values[1]
    var sum  = a + b
    write(sum)
}

function subs(){
var values = read()
    var a = values[0]
    var b = values[1]
    var subs  = a - b
    write(subs)
}

function multiply(){
var values = read()
    var a = values[0]
    var b = values[1]
    var multiply = a*b
    write(multiply)
}

function divide(){
var values = read()
    var a = values[0]
    var b = values[1]
    var divide = a/b
    write(divide)
}


