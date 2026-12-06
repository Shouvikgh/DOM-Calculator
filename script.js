let string =" ";
let input = document.querySelector('.input');
let buttons =document.querySelectorAll('.button');
const operators = ['+', '-', '*', '/'];
Array.from(buttons).forEach((button)=>{
    button.addEventListener('click',(e)=>{
        if(e.target.innerHTML == '='){
            const expr = string.trim();
            if(expr === ""){
                alert("Please enter a calculation first");
                return;
            }
            if(operators.includes(expr[expr.length-1])){
                alert("Please enter the second number");
                return;   
            }
            if(!/[+/*-/]/.test(expr.slice(1))){
                alert("Please enter an operator");
                return;
            }
            try{
                const result = eval(expr);
                if(!isFinite(result)){
                    alert("Cannot divide by zero");
                    return;
                }
                string = String(result);
            } catch(error){
                    alert("Invalid input");
                    string = "";
            }
            input.value = string;
            
        }
    else if(e.target.innerHTML == 'C'){
            string = " ";
            input.value = string;
    }
    else if (e.target.innerHTML == '%') {
    const match = string.match(/(\d+\.?\d*)$/);
    if (!match) {
        alert("Enter a number before pressing %.");
        return;
    }
    const num = parseFloat(match[1]);
    const before = string.slice(0, match.index);
    const operator = before.slice(-1);
    const base = before.slice(0, -1);
    if ((operator === '+' || operator === '-') && base !== "") {
        // your formula, using the number 200 instead of the text "200+"
        string = before + ((eval(base) * num) / 100);
    } else {
        string = before + num / 100;
    }
    input.value = string;
    
}
        else {
            string = string + e.target.innerHTML;
            input.value =  string;
        }
        }) //edike if else ta use na korle answer er sathe equal sign show kore
       
    });
