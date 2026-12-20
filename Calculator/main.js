let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset");
let del=document.querySelector("#delete");
let display=document.querySelector("#screen");
let calSin=document.querySelector("#sin");
let calCos=document.querySelector("#cos");
let calTan=document.querySelector("#tan");
let calPi=document.querySelector("#pi");
let calRad=document.querySelector("#rad");
let power=document.querySelector("#power");
let cubepow=document.querySelector("#cubePow");
let equalBtn=document.querySelector("#equal");


const reset=() =>{
display.value="";
}


const deleteLast = () =>{
display.value=display.value.slice(0, -1);
}

del.addEventListener("click",deleteLast)
resetBtn.addEventListener("click" ,reset);


for (let box of boxes) {
    if (box.id === "reset" ||  box.id === "delete" || box.id === "equal" || box.id === "sin" ||box.id==="cos" ||box.id==="tan" ||box.id==="pi" ||box.id==="rad" || box.id === "power" ||box.id ==="cubePow") {
        continue;
    }
    
    box.addEventListener("click", () => {
        display.value+=box.innerText;
    
    });
}

const calculate=()=>{
    
    
    if(display.value.startsWith("sin")){
    let number = Number(display.value.slice(3));
    let radian=number *Math.PI /180;
    let answer=Math.sin(radian);
    display.value=answer;
    }
    else if(display.value.startsWith("cos")){
        let number = Number(display.value.slice(3));
        let radian=number* Math.PI /180;
        let answer=Math.cos(radian);
        display.value=answer;
    }
    else if(display.value.startsWith("tan")){
        let number = Number(display.value.slice(3));
        let radian=number* Math.PI /180;
        let answer=Math.tan(radian);
        display.value=answer;

    }
    else if(display.value.startsWith("rad")){
        let number = Number(display.value.slice(3));
        let radian = number * Math.PI / 180;
        display.value=radian;
    }
    else if(display.value.includes("π")){
    display.value = display.value.replace("π", Math.PI);
    display.value = eval(display.value);
    }
    else if(display.value.includes("√")){
        let number = Number(display.value.slice(1));
        let answer=Math.sqrt(number);
        display.value=answer;
    }
    else if(display.value.includes("∛")){
        let number = Number(display.value.slice(1));
        let answer=Math.cbrt(number);
        display.value=answer;
    }
    else if(display.value.includes("^2")){
        let number = Number(display.value.slice(0,-2));
        let answer=Math.pow(number,2);
        display.value=answer;
    }
    else if(display.value.includes("^3")){
        let number=Number(display.value.slice(0,-2));
        let answer=Math.pow(number,3);
        display.value=answer;
    }
    else{
        try {
            let answer = eval(display.value);

            if(answer === Infinity || Number.isNaN(answer)){
                display.value = "Error!";
            }
            else{
                display.value = answer;
            }

        } catch(error){
            display.value = "Error!";
        }
    }
}
    

equalBtn.addEventListener("click", calculate);

const calculateSin=()=>{
    
    display.value = "sin" + display.value + "";
}
    
const calculateCos=()=>{
    display.value = "cos" + display.value + "";
}  
const calculateTan=()=>{
    display.value = "tan" + display.value + "";
}
const calculatePi=()=>{
display.value =  display.value + "π";

}
const calculateRad=()=>{
    display.value = "rad" + display.value + "";
}
const calculateSqrt=()=>{
    
}
const calculateCubert=()=>{

}
const calculateSquarePower=()=>{
display.value =  display.value + "^2";
}
const calculateCubePower=()=>{
    display.value = display.value + "^3";
    
}

calSin.addEventListener("click", calculateSin);
calCos.addEventListener("click", calculateCos);
calTan.addEventListener("click", calculateTan);
calPi.addEventListener("click", calculatePi);
calRad.addEventListener("click",calculateRad);
power.addEventListener("click",calculateSquarePower);
cubepow.addEventListener("click", calculateCubePower);