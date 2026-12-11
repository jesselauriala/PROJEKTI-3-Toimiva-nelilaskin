
let result = document.querySelector("#result");
const buttons = document.querySelectorAll('.calc-btn');
const equals = document.querySelector("#equals");

const clearAllBtn = document.querySelector("#removeAll");
const clearLastBtn = document.querySelector("#removeLast");


// const operators = {
//   "+": (a, b) => a + b,
//   "-": (a, b) => a - b,
//   "*": (a, b) => a * b,
//   "/": (a, b) => a / b ?? "nan",
// };

let equation = "";

//Lukee käyttäjän laskelman button:eiten value:sta
// ja tekee siitä stringin
buttons.forEach(btn => {
    btn.addEventListener("click", (e) => {
        let value = e.target.value;
        equation += value;
        updateEquation();
    });
});
equals.addEventListener("click", () => {
    calcEval();
    updateEquation();
});

clearAllBtn.addEventListener("click", () => {
    equation = "0";
    updateEquation();
});

clearLastBtn.addEventListener("click", () =>{
    clearLastFromEquation();
    updateEquation();
});

//Laskee ja tulostaa laskun
function calcEval(){
    //Checkaa laskun jos siinä on %
    while (equation.includes("%")) {
        const percentIdx = equation.indexOf("%");
        const beforePercent = equation.slice(0, percentIdx);
        
        const lastOpIdx = Math.max(
            beforePercent.lastIndexOf("+"),
            beforePercent.lastIndexOf("-"),
            beforePercent.lastIndexOf("*"),
            beforePercent.lastIndexOf("/")
        );
        
        const numStr = beforePercent.slice(lastOpIdx + 1);
        const decimal = Number(numStr) / 100;
        const op = beforePercent[lastOpIdx];
        
        let replacement;
        //muunnetaan % kokonais luvuksi - ja + laskussa, x% laskettavasta luvusta, 
        // ja jos kyseessä on jako tai kerto, % muunnetaan desimaaliksi.
        if (op === "+" || op === "-") {
            const baseValue = eval(beforePercent.slice(0, lastOpIdx));
            replacement = baseValue * decimal;
        } else {
            replacement = decimal;
        }
        equation = equation.slice(0, lastOpIdx + 1) + replacement + equation.slice(percentIdx + 1);
    }
    equation = String(eval(equation));
    
    let j = equation;
    checkValidity(j);
    updateEquation();
}

function checkValidity(integer){
    if(String(integer).includes("."))
    {
        equation = Math.round(integer*10)/10;
    }
    else{ return; }
}

//Poistaa viimeisen merkin merkkijonosta
function clearLastFromEquation(){
    if(equation.length === 1){
        equation = "";
        return}
    equation = equation.slice(0, -1);
}
function updateEquation(){
    result.textContent = equation;
}

// function calcEquation(){
//     let equationArr = equation.split(/([+\-*/])/);
//     console.log(equationArr);
    
//     let filtered = equationArr.map(n => 
//         /[0-9]/.test(n) ? Number(n) : n);

//     const op = filtered[1];
//     console.log(op);
    
//     const result_ = operators[op](filtered[0], filtered[2]);
//     result.textContent = result_;
//     console.log(result_);
// }
