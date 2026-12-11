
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
    equation = "";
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
    result.textContent = eval(equation);
}
function checkValidity(){
    if(equation.includes("."))
        Math.round(equation);
}
//Poistaa viimeisen merkin merkkijonosta
function clearLastFromEquation(){
    const lastChar = equation.at(-1);
    for(const char of equation)
        if(char === lastChar)
            equation.replace(char, "");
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
