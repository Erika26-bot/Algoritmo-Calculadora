var m = ""
var mr1 = 0
var mr2 = 0
var op = 0
function borrar(){
 m = ""
 mr1 = 0
 mr2 = 0  
    document.getElementById("n1").value = ""
    document.getElementById("n2").value = "0"  
}
function opigual(){
    if(op == 1){
    mr2 = parseInt(m) //parseFloat parsedouble
    document.getElementById("n1").value = mr1 + mr2
    document.getElementById("n2").value = mr1 + " + " + mr2 + " = "
    m = 0
    mr1 = 0
    mr2 = 0
    } else {
    mr2 = parseInt(m) //parseFloat parsedouble
    document.getElementById("n1").value = (mr1 - mr2)
    document.getElementById("n2").value = mr1 + " - " + mr2 + " = "
    m = 0
    mr1 = 0
    mr2 = 0
    }
}

function opmas(){
    op = 1
    mr1 = parseInt(m)
    document.getElementById("n2").value = mr1 + "+ "
    m = ""
}
function opmenos(){
    op = 2
    mr1 = parseInt(m)
    document.getElementById("n2").value = mr1 + "-"
    m = ""
}


function nuno(){
   // n1= parseInt(document.getElementById("n1").value)
   m = m + "1"
   document.getElementById("n1").value = m
}

function ndos(){
    m = m + "2"
    document.getElementById("n1").value = m
}
function ntres(){
    m = m + "3"
    document.getElementById("n1").value = m
}
function ncuatro(){
    m = m + "4"
    document.getElementById("n1").value = m
}
function ncinco(){
    m = m + "5"
    document.getElementById("n1").value = m
}
function nseis(){
    m = m + "6"
    document.getElementById("n1").value = m
}
function nsiete(){
    m = m + "7"
    document.getElementById("n1").value = m
}
function nocho(){
    m = m + "8"
    document.getElementById("n1").value = m
}
function nnueve(){
    m = m + "9"
    document.getElementById("n1").value = m
}
function ncero(){
    m = m + "0"
    document.getElementById("n1").value = m
}