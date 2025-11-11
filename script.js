const one = document.getElementById("regbtnone")
const two = document.getElementById("instagramlogin")
if(one && two){
one.addEventListener("click",function(){
    two.style.display = "flex";
});
}

const three = document.getElementById("creation")
const four = document.getElementById("multiply")
if(three && four){
three.addEventListener("click",function(){
    four.style.display = "flex";
    two.style.display = "none";
});
}

const five = document.getElementById("backlog")
const six = document.getElementById("instagramlogin")
if(five && six){
five.addEventListener("click",function(){
    six.style.display = "flex";
    four.style.display = "none";
});
}


const seven = document.getElementById("logbutton")
const eight = document.getElementById("successone")
if(seven && eight){
seven.addEventListener("click",function(){
    eight.style.display = "flex";
    two.style.display = "none"
    four.style.display = "none";
    six.style.display = "none";


    setTimeout(()=>{
        window.location.href = "home.html";
    },1000)
});
}

const nine = document.getElementById("signsbtn")
const ten = document.getElementById("successtwo")
if(nine && ten){
nine.addEventListener("click",function(){
    ten.style.display = "flex";
    two.style.display = "none"
    four.style.display = "none";
    eight.style.display = "none";


    setTimeout(()=>{
        window.location.href = "home.html";
    },1000)
});
}

 const accone = document.getElementById("accountingone")
    const acctwo = document.getElementById("accountingtwo")
    accone.addEventListener("click",function() {
        if(acctwo.style.display === "block"){
            acctwo.style.display = "none";
        }else{
            acctwo.style.display = "block";
        }
    })

     const edit = document.getElementById("editorial")
    const magaz = document.getElementById("magazine")
    edit.addEventListener("click",function(){
        if(magaz.style.display === "block"){
        magaz.style.display = "none";
        }else{
            magaz.style.display = "block";
        }
    })

    const read = document.getElementById("write");
    read.addEventListener("click",function(){
        read.value = "weight loss program";
    })


