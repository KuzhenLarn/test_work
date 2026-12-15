var ss = true;

let text1 = document.querySelector("h1");
let button1 = document.querySelector("#startB");

button1.onclick = function(){
    if(ss == true){
        text1.classList.add("textNone");
        ss = false;
    }else{
        text1.classList.remove("textNone");
        ss = true;
    }
};