let btn = document.getElementById("btn")
let input = document.getElementById("hi")
let input2 = document.getElementById("bye")
let textarea = document.getElementById("textarea")
let input3 = document.getElementById("no")

btn.onclick = function(e){
    e.preventDefault()
    if(input.value === "" || textarea.value === "" || input2.value === "" ||input3.value === ""){
        alert("Fill the required fields ❌")

    }
    else{
        
        alert("Your Form is successfully submitted ✅");
        input.value = "";
        textarea.value = "";
        input2.value = "";
        input3.value = "";
    }    
}

