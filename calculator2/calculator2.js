let display = document.getElementById("display");
let run = true;
let check = 0;
document.getElementById("main").addEventListener("mousedown", function (event) {
    if (!run) {
        display.value = "";
        run = true;
    }
    let button = event.target.closest('button');
    if (button.hasAttribute('value')) {
        let num = button.getAttribute('value');
        if(display.value == "" && "*^/%".includes(num)){
            return;
        }
        display.value += num;
        display.focus();
        display.setSelectionRange(display.value.length, display.value.length);
        console.log(num);
        let expression = document.getElementById("display").value;
        if (expression.includes(" ")) {
            document.getElementById("display").value += "\n" + " ".repeat(expression.length) + "Error";
            check = 1;
            return;
        };
    }
});
document.getElementById("del").addEventListener("click", function (event) {
del();
});
function del(){
    display.value = "";

}
document.addEventListener("keydown", () => {
    if (!run) {
        display.value = "";
        run = true;
    }
    if (event.key === "Enter") {
        event.preventDefault();
        answer();
        run = false;
    }
     if (event.key === "Backspace") {
        event.preventDefault();
        back();
    }
    if (event.key === "Delete") {
        event.preventDefault();
        del();
    }
    if(event.key.length === 1){
        if (event.key == "1"|| event.key == "2"||event.key == "3"||event.key == "4"||event.key == "5"||event.key == "6"||event.key == "7"||event.key == "8"||event.key == "9"||event.key == "0"||event.key == "."||event.key == "-"||event.key == "+"||event.key == "*"||event.key == "/"||event.key == "%"||event.key == "^"){
            if(display.value == "" && "*^/%".includes(event.key)){
                return;
            }
            display.value += event.key;
            display.focus();
            display.setSelectionRange(display.value.length, display.value.length);
            console.log(event.key);
        }
    }
});
document.getElementById("esc").addEventListener("click", function (event) {
    back();
});
function back(){
    let answer = document.getElementById("display").value;
    let start = display.selectionStart;
    let end = display.selectionEnd;
    console.log(start, end);
    if (start > 0) {
        display.value = display.value.slice(0, start - 1) + display.value.slice(end);
        display.selectionStart = display.selectionEnd = start - 1;
        answer = display.value;
        console.log(answer,start);
    }
}
function extractInnermostBracket(expression) {
    let start;
    for (let i = 0; i < expression.length; i++) {
        if (expression[i] == '(') {
            start = i;
        }
        else if (expression[i] == ')') {
            let end = i;
            return {
                inner: expression.slice(start + 1, i),
                start: start,
                end: end
            };
        }
    }
    return;
}
function tokenizeExpression(expression) {
    let tokens = [];
    let current = "";
    for (let i = 0; i < expression.length; i++) {
        let char = expression[i];
        if ("0123456789.".includes(char)) {
            current += char;
            continue;
        }
        if (char === '-') {
            let allCheck = tokens.length > 0 ? tokens[tokens.length - 1] : "";
            if (i === 0 || /^[+\-*/^%()]$/.test(allCheck) || /^(sinh|cosh|tanh|ʸ√|√|³√|!|ln|rad|deg|rand|π|log|EE|asinh|acosh|atanh|asin|acos|atan|sin|cos|tan)$/.test(allCheck)) {
                console.log(current,char);
            }
             else{
                if (current != "") {
                    tokens.push(current);
                    console.log(tokens,current);
                    current = "";
                }
                tokens.push(char);
                console.log(tokens,char);
                continue;
            }
        }
        let remaining = expression.slice(i);
        let match = remaining.match(/^(sinh|cosh|tanh|ʸ√|√|³√|!|ln|rad|deg|rand|π|log|EE|asinh|acosh|atanh|asin|acos|atan|sin|cos|tan)/);
        if (match) {
            if (current != "") {
                tokens.push(current);
                console.log(tokens,current);
                current = "";
        }
            tokens.push(match[0]);
            console.log(match,tokens);
            i += match[0].length - 1;
            continue;
        }
        if (current != "") {
            tokens.push(current);
            console.log(tokens,current);
            current = "";
        }
        if ("+-*^/%".includes(char)) {
            tokens.push(char);
        }
    }
    tokens.push(current);
    return tokens;
}
document.getElementById("equal").addEventListener("click", () => {
    answer();
});
function answer() {
    expression = document.getElementById("display").value;
    equ = expression;
    console.log(expression);
    let final;
    let result, open = 0, close = 0;
    let space = Math.max(expression.length - 5, 0);
    let twoDot, twoOp;
    twoOp = /[+*/%^]{2,}|([+*/%^])-{2,}|--{2,}/.test(expression);
    if (twoOp) {
        document.getElementById("display").value += "\n" + " ".repeat(space) + "Error";
        return "error";
    }
    twoDot = /\d*\.\d*\./.test(expression);
    if (twoDot) {
        document.getElementById("display").value += "\n" + " ".repeat(space) + "Error";
        return "error";
    }
    for (let i = 0; i < expression.length; i++) {
        if (expression[i] == "(") {
            open++;
        }
        else if (expression[i] == ")") {
            close++;
        }
        console.log(open, close);
    }
    if (close !== open) {
        document.getElementById("display").value += "\n" + " ".repeat(space) + "Error";
        return "error";
    }
    let firstChar = expression[0];
    let lastChar = expression[expression.length - 1];
    console.log(firstChar, lastChar);
    console.log(("*/%^".includes(firstChar) || "+-*/^".includes(lastChar)));
    if ("*/%^".includes(firstChar) || "+-*/^".includes(lastChar)) {
        document.getElementById("display").value += "\n" + " ".repeat(space) + "Error";
        return "error";
    }
    expression = expression.replace(/sin-1/g, "asin")
        .replace(/cos-1/g, "acos")
        .replace(/tan-1/g, "atan")
        .replace(/sinh-1/g, "asinh")
        .replace(/cosh-1/g, "acosh")
        .replace(/tanh-1/g, "atanh")
        .replace(/sin/g, "sin")
        .replace(/cos/g, "cos")
        .replace(/tan/g, "tan")
        .replace(/sinh/g, "sinh")
        .replace(/cosh/g, "cosh")
        .replace(/tanh/g, "tanh");
    console.log(expression);
    equation = tokenizeExpression(expression);
    console.log(equation);
    numbers = [];
    operators = [];
    equation.forEach(item => {
        if (isFinite(item)) {
            numbers.push(Number(item));
            console.log(numbers);
        }
        else {
            operators.push(item);
            console.log(operators);
        }
    });
    console.log(numbers, operators);
    while (expression.includes('(')) {
        console.log(numbers, operators);
        let space1 = Math.max(expression.length - 5, 0);
        let { inner, start, end } = extractInnermostBracket(expression);
        inner = inner.replace(/sin-1/g, "asin")
            .replace(/cos-1/g, "acos")
            .replace(/tan-1/g, "atan")
            .replace(/sinh-1/g, "asinh")
            .replace(/cosh-1/g, "acosh")
            .replace(/tanh-1/g, "atanh")
            .replace(/sin/g, "sin")
            .replace(/cos/g, "cos")
            .replace(/tan/g, "tan")
            .replace(/sinh/g, "sinh")
            .replace(/cosh/g, "cosh")
            .replace(/tanh/g, "tanh");
        console.log(inner);
        let equation = tokenizeExpression(inner);
        console.log(equation);
        numbers = [];
        operators = [];
        equation.forEach(item => {
            if (isFinite(item)) {
                numbers.push(Number(item));
                console.log(numbers);
            }
            else {
                operators.push(item);
                console.log(operators);
            }
        });
        console.log(numbers, operators);
        console.log(inner, start, end);
        twoDot = /\d*\.\d*\./.test(inner);
        if (twoDot) {
            document.getElementById("display").value += "\n" + " ".repeat(space1) + "Error";
            return "error";
        }
        twoOp = /[+*/%^]{2,}|([+*/%^])-{2,}|--{2,}/.test(inner);
        if (twoOp) {
            document.getElementById("display").value += "\n" + " ".repeat(space1) + "Error";
            return "error";
        }
        let fChar = inner[0];
        let lChar = inner[inner.length - 1];
        console.log(fChar, lChar);
        console.log(("*/%^".includes(fChar) || "+-*/^".includes(lChar)));
        if ("*/%^".includes(fChar) || "+-*/^".includes(lChar)) {
            document.getElementById("display").value += "\n" + " ".repeat(space1) + "Error";
            return "error";
        }
        for (let i = 0; i < operators.length; i++) {
            if (operators[i] == "!") {
                if (numbers[i] < 0 && operators[i] === "!") {
                    document.getElementById("display").value += "\n" + " ".repeat(space1) + "Error";
                    return;
                }
                result = 1;
                if (numbers[i] !== 0 && numbers[i] !== 1) {
                    for (let j = 2; j <= numbers[i]; j++) {
                        result *= j;
                        console.log(result, j);
                    }
                    numbers.splice(i, 1, result);
                    operators.splice(i, 1);
                    i--;
                    console.log(result);
                }
            }
        }
        for (let i = 0; i < operators.length; i++) {
            if (operators[i] == "√") {
                if ((numbers[i] < 0)) {
                    document.getElementById("display").value += "\n" + " ".repeat(space1) + "Math Error";
                    return;
                }
                result = Math.sqrt(numbers[i]);
                console.log("root" + result);
                numbers.splice(i, 1, result);
                operators.splice(i, 1);
                i--;
            }
        }
        for (let i = 0; i < operators.length; i++) {
            if (operators[i] == "³√") {
                result = Math.cbrt(numbers[i]);
                console.log(result);
                numbers.splice(i, 1, result);
                operators.splice(i, 1);
                i--;
            }
        }
        for (let i = 0; i < operators.length; i++) {
            if (operators[i] == "ʸ√") {
                result = Math.pow(numbers[i + 1], 1 / numbers[i]);
                console.log(result);
                numbers.splice(i, 2, result);
                operators.splice(i, 1);
                i--;
            }
        }
        for (let i = 0; i < operators.length; i++) {
            if (operators[i] == "sin") {
                result = Math.sin(numbers[i]);
                result = Math.round(result * 1e10) / 1e10;
                console.log("sin" + result);
                numbers.splice(i, 1, result);
                operators.splice(i, 1);
                i--;
            }
        }
        for (let i = 0; i < operators.length; i++) {
            if (operators[i] === "cos") {
                result = Math.cos(numbers[i]);
                console.log(result);
                numbers.splice(i, 1, result);
                operators.splice(i, 1);
                i--;
                if (Math.abs(result) < 1e-10) {
                    result = 0;
                }
            }
        }
        for (let i = 0; i < operators.length; i++) {
            if (operators[i] === "tan") {
                if ((numbers[i] * 180/ Math.PI)%180 == 90) {
                    document.getElementById("display").value += "\n" + " ".repeat(space1) + "Math Error";
                    return;
                }
                let result = Math.tan(numbers[i]);
                result = Math.round(result * 1e10) / 1e10;
                console.log(result);
                numbers.splice(i, 1, result);
                operators.splice(i, 1);
                i--;
            }
        }
        for (let i = 0; i < operators.length; i++) {
            if (operators[i] == "sinh") {
                result = Math.sinh(numbers[i]);
                console.log(result);
                numbers.splice(i, 1, result);
                operators.splice(i, 1);
                i--;
            }
        }
        for (let i = 0; i < operators.length; i++) {
            if (operators[i] == "cosh") {
                result = Math.cosh(numbers[i]);
                console.log(result);
                numbers.splice(i, 1, result);
                operators.splice(i, 1);
                i--;
            }
        }
        for (let i = 0; i < operators.length; i++) {
            if (operators[i] == "tanh") {
                result = Math.tanh(numbers[i]);
                console.log(result);
                numbers.splice(i, 1, result);
                operators.splice(i, 1);
                i--;
            }
        }
        for (let i = 0; i < operators.length; i++) {
            if (operators[i] === "asin") {
                let result = Math.asin(numbers[i]);
                console.log(result);
                numbers.splice(i, 1, result);
                operators.splice(i, 1);
                i--;
            }
        }
        for (let i = 0; i < operators.length; i++) {
            if (operators[i] === "acos") {
                let result = Math.acos(numbers[i]);
                console.log(result);
                numbers.splice(i, 1, result);
                operators.splice(i, 1);
                i--;
            }
        }
        for (let i = 0; i < operators.length; i++) {
            if (operators[i] === "atan") {
                let result = Math.atan(numbers[i]);
                console.log(result);
                numbers.splice(i, 1, result);
                operators.splice(i, 1);
                i--;
            }
        }
        for (let i = 0; i < operators.length; i++) {
            if (operators[i] === "asinh") {
                let result = Math.asinh(numbers[i]);
                console.log(result);
                numbers.splice(i, 1, result);
                operators.splice(i, 1);
                i--;
            }
        }
        for (let i = 0; i < operators.length; i++) {
            if (operators[i] === "acosh") {
                let result = Math.acosh(numbers[i]);
                console.log(result);
                numbers.splice(i, 1, result);
                operators.splice(i, 1);
                i--;
            }
        }
        for (let i = 0; i < operators.length; i++) {
            if (operators[i] === "atanh") {
                let result = Math.atanh(numbers[i]);
                console.log(result);
                numbers.splice(i, 1, result);
                operators.splice(i, 1);
                i--;
            }
        }
        for (let i = 0; i < operators.length; i++) {
            if (operators[i] == "log") {
                if (operators[i] === "log" && (numbers[i] === 0)) {
                    document.getElementById("display").value += "\n" + " ".repeat(space1) + "Math Error";
                    return;
                }
                result = Math.log10(numbers[i]);
                console.log("log" + result);
                numbers.splice(i, 1, result);
                operators.splice(i, 1);
                i--;
            }
        }
        for (let i = 0; i < operators.length; i++) {
            if (operators[i] == "ln") {
                if (operators[i] === "ln" && (numbers[i] < 0)) {
                    document.getElementById("display").value += "\n" + " ".repeat(space1) + "Math Error";
                    return;
                }
                result = Math.log(numbers[i]);
                console.log(result);
                numbers.splice(i, 1, result);
                operators.splice(i, 1);
                i--;
            }
        }
        for (let i = 0; i < operators.length; i++) {
            if (operators[i] == "rand") {
                result = Math.random();
                console.log(result);
                numbers.splice(i, 0, result);
                operators.splice(i, 1);
                i--;
                console.log(numbers, operators);
            }
        }
        for (let i = 0; i < operators.length; i++) {
            if (operators[i] == "π") {
                result = Math.PI;
                console.log(result);
                numbers.splice(i, 0, result);
                operators.splice(i, 1);
                i--;
                console.log(numbers, operators);
            }
        }
        for (let i = 0; i < operators.length; i++) {
            if (operators[i] == "deg") {
                result = numbers[i] * 180 / Math.PI;
                console.log(result);
                numbers.splice(i, 1, result);
                operators.splice(i, 1);
                i--;
            }
        }
        for (let i = 0; i < operators.length; i++) {
            if (operators[i] == "rad") {
                result = numbers[i] * Math.PI / 180;
                console.log(result);
                numbers.splice(i, 1, result);
                operators.splice(i, 1);
                i--;
            }
        }
        for (let i = 0; i < operators.length; i++) {
            if (operators[i] == "^") {
                result = Number(Math.pow(numbers[i], numbers[i + 1]));
                numbers.splice(i, 2, result);
                operators.splice(i, 1);
                i--;
            }
        }
        for (let i = 0; i < operators.length; i++) {
            if (operators[i] == "2^") {
                result = Math.pow(2, numbers[i]);
                numbers.splice(i, 2, result);
                operators.splice(i, 1);
                console.log(result);
                i--;
            }
        }
        console.log(numbers, operators);
        for (let i = 0; i < operators.length; i++) {
            if (operators[i] == "%") {
                result = Number(numbers[i] % numbers[i + 1]);
            }
            else if (operators[i] == "*") {
                result = numbers[i] * numbers[i + 1];
            }
            else if (operators[i] == "/") {
                if (operators[i] === "/" && numbers[i + 1] === 0) {
                    document.getElementById("display").value += "\n" + " ".repeat(space) + "Math Error";
                    return;
                }
                result = numbers[i] / numbers[i + 1];
            }
            else {
                continue;
            };
            numbers.splice(i, 2, result);
            operators.splice(i, 1);
            i--;
        };
        for (let i = 0; i < operators.length; i++) {
            if (operators[i] == "EE") {
                console.log(numbers[i] * (10 ** numbers[i + 1]));
                result = numbers[i] * (10 ** numbers[i + 1]);
                console.log(result);
                numbers.splice(i, 2, result);
                operators.splice(i, 1);
                i--;
            }
        }
        numbers = numbers.map(Number);
        console.log(numbers, operators);
        let final = numbers[0];
        for (let i = 0; i < operators.length; i++) {
            if (operators[i] == "+") {
                final += numbers[i + 1];
                console.log(final);
            }
            else if (operators[i] == "-") {
                final -= numbers[i + 1];
            };
        };
        console.log(final);
        expression = expression.slice(0, start) + final + expression.slice(end + 1);
    }
    console.log(expression);
    expression = expression.replace(/sin-1/g, "asin")
        .replace(/cos-1/g, "acos")
        .replace(/tan-1/g, "atan")
        .replace(/sinh-1/g, "asinh")
        .replace(/cosh-1/g, "acosh")
        .replace(/tanh-1/g, "atanh")
        .replace(/sin/g, "sin")
        .replace(/cos/g, "cos")
        .replace(/tan/g, "tan")
        .replace(/sinh/g, "sinh")
        .replace(/cosh/g, "cosh")
        .replace(/tanh/g, "tanh");
    console.log(expression);
    equation = tokenizeExpression(expression);
    console.log(equation);
    numbers = [];
    operators = [];
    equation.forEach(item => {
        if (isFinite(item)) {
            numbers.push(Number(item));
            console.log(numbers);
        }
        else {
            operators.push(item);
            console.log(operators);
        }
    });
    console.log(numbers, operators);
    for (let i = 0; i < operators.length; i++) {
        if (operators[i] == "!") {
            if (numbers[i] < 0 && operators[i] === "!") {
                document.getElementById("display").value += "\n" + " ".repeat(space) + "Error";
                return;
            }
            result = 1;
            if (numbers[i] !== 0 && numbers[i] !== 1) {
                for (let j = 2; j <= numbers[i]; j++) {
                    result *= j;
                    console.log(result, j);
                }
                numbers.splice(i, 1, result);
                operators.splice(i, 1);
                i--;
                console.log(result);
            }
        }
    }
    for (let i = 0; i < operators.length; i++) {
        if (operators[i] == "√") {
            if ((numbers[i] < 0)) {
                document.getElementById("display").value += "\n" + " ".repeat(space1) + "Math Error";
                return;
            }
            result = Math.sqrt(numbers[i]);
            console.log(result);
            numbers.splice(i, 1, result);
            operators.splice(i, 1);
            i--;
        }
    }
    for (let i = 0; i < operators.length; i++) {
        if (operators[i] == "³√") {
            result = Math.cbrt(numbers[i]);
            console.log(result);
            numbers.splice(i, 1, result);
            operators.splice(i, 1);
            i--;
        }
    }
    for (let i = 0; i < operators.length; i++) {
        if (operators[i] == "ʸ√") {
            result = Math.pow(numbers[i + 1], 1 / numbers[i]);
            console.log(result);
            numbers.splice(i, 2, result);
            operators.splice(i, 1);
            i--;
        }
    }
    for (let i = 0; i < operators.length; i++) {
        if (operators[i] == "sin") {
            result = Math.sin(numbers[i]);
            result = Math.round(result * 1e10) / 1e10;
            console.log(result);
            numbers.splice(i, 1, result);
            operators.splice(i, 1);
            i--;
        }
    }
    for (let i = 0; i < operators.length; i++) {
        if (operators[i] === "cos") {
            result = Math.cos(numbers[i]);
            console.log(result);
            long = 1e-10;
            if (Math.abs(result) < long) {
                result = 0;
            }
            numbers.splice(i, 1, result);
            operators.splice(i, 1);
            i--;
        }
    }
    for (let i = 0; i < operators.length; i++) {
        if (operators[i] === "tan") {
            if ((numbers[i] * 180/ Math.PI)%180 == 90) {
                document.getElementById("display").value += "\n" + " ".repeat(space) + "Math Error";
                return;
            }
            let result = Math.tan(numbers[i]);
            result = Math.round(result * 1e10) / 1e10;
            console.log(result);
            numbers.splice(i, 1, result);
            operators.splice(i, 1);
            i--;
        }
    }
    for (let i = 0; i < operators.length; i++) {
        if (operators[i] == "sinh") {
            result = Math.sinh(numbers[i]);
            console.log(result);
            numbers.splice(i, 1, result);
            operators.splice(i, 1);
            i--;
        }
    }
    for (let i = 0; i < operators.length; i++) {
        if (operators[i] == "cosh") {
            result = Math.cosh(numbers[i]);
            console.log(result);
            numbers.splice(i, 1, result);
            operators.splice(i, 1);
            i--;
        }
    }
    for (let i = 0; i < operators.length; i++) {
        if (operators[i] == "tanh") {
            result = Math.tanh(numbers[i]);
            console.log(result);
            numbers.splice(i, 1, result);
            operators.splice(i, 1);
            i--;
        }
    }
    for (let i = 0; i < operators.length; i++) {
        if (operators[i] === "asin") {
            let result = Math.asin(numbers[i]);
            console.log(result);
            numbers.splice(i, 1, result);
            operators.splice(i, 1);
            i--;
        }
    }
    for (let i = 0; i < operators.length; i++) {
        if (operators[i] === "acos") {
            let result = Math.acos(numbers[i]);
            console.log(result);
            numbers.splice(i, 1, result);
            operators.splice(i, 1);
            i--;
        }
    }
    for (let i = 0; i < operators.length; i++) {
        if (operators[i] === "atan") {
            let result = Math.atan(numbers[i]);
            console.log(result);
            numbers.splice(i, 1, result);
            operators.splice(i, 1);
            i--;
        }
    }
    for (let i = 0; i < operators.length; i++) {
        if (operators[i] === "asinh") {
            let result = Math.asinh(numbers[i]);
            console.log(result);
            numbers.splice(i, 1, result);
            operators.splice(i, 1);
            i--;
        }
    }
    for (let i = 0; i < operators.length; i++) {
        if (operators[i] === "acosh") {
            let result = Math.acosh(numbers[i]);
            console.log(result);
            numbers.splice(i, 1, result);
            operators.splice(i, 1);
            i--;
        }
    }
    for (let i = 0; i < operators.length; i++) {
        if (operators[i] === "atanh") {
            let result = Math.atanh(numbers[i]);
            console.log(result);
            numbers.splice(i, 1, result);
            operators.splice(i, 1);
            i--;
        }
    }
    for (let i = 0; i < operators.length; i++) {
        if (operators[i] == "log") {
            if (operators[i] === "log" && (numbers[i] === 0)) {
                document.getElementById("display").value += "\n" + " ".repeat(space) + "Math Error";
                return;
            }
            result = Math.log10(numbers[i]);
            console.log(result);
            numbers.splice(i, 1, result);
            operators.splice(i, 1);
            i--;
        }
    }
    for (let i = 0; i < operators.length; i++) {
        if (operators[i] == "ln") {
            if ((numbers[i] < 0)) {
                document.getElementById("display").value += "\n" + " ".repeat(space) + "Math Error";
                return;
            }
            result = Math.log(numbers[i]);
            console.log(result);
            numbers.splice(i, 1, result);
            operators.splice(i, 1);
            i--;
        }
    }
    for (let i = 0; i < operators.length; i++) {
        if (operators[i] == "rand") {
            result = Math.random();
            console.log(result);
            numbers.splice(i, 0, result);
            operators.splice(i, 1);
            i--;
            console.log(numbers, operators);
        }
    }
    for (let i = 0; i < operators.length; i++) {
        if (operators[i] == "π") {
            result = Math.PI;
            console.log(result);
            numbers.splice(i, 0, result);
            operators.splice(i, 1);
            i--;
            console.log(numbers, operators);
        }
    }
    for (let i = 0; i < operators.length; i++) {
        if (operators[i] == "deg") {
            result = numbers[i] * 180 / Math.PI;
            console.log(result);
            numbers.splice(i, 1, result);
            operators.splice(i, 1);
            i--;
        }
    }
    for (let i = 0; i < operators.length; i++) {
        if (operators[i] == "rad") {
            result = numbers[i] * Math.PI / 180;
            console.log(result);
            numbers.splice(i, 1, result);
            operators.splice(i, 1);
            i--;
        }
    }
    for (let i = 0; i < operators.length; i++) {
        if (operators[i] == "^") {
            result = Math.pow(numbers[i], numbers[i + 1]);
            numbers.splice(i, 2, result);
            operators.splice(i, 1);
            console.log(result);
            i--;
        }
    }
    for (let i = 0; i < operators.length; i++) {
        if (operators[i] == "2^") {
            result = Math.pow(2, numbers[i]);
            numbers.splice(i, 2, result);
            operators.splice(i, 1);
            console.log(result);
            i--;
        }
    }
    for (let i = 0; i < operators.length; i++) {
        if (operators[i] == "%") {
            result = numbers[i] % numbers[i + 1];
        }
        else if (operators[i] == "*") {
            result = numbers[i] * numbers[i + 1];
        }
        else if (operators[i] == "/") {
            if (operators[i] === "/" && numbers[i + 1] === 0) {
                document.getElementById("display").value += "\n" + " ".repeat(space) + "Math Error";
                return;
            }
            result = numbers[i] / numbers[i + 1];
        }
        else {
            continue;
        };
        numbers.splice(i, 2, result);
        operators.splice(i, 1);
        i--;
    }
    for (let i = 0; i < operators.length; i++) {
        if (operators[i] == "EE") {
            console.log(numbers[i] * (10 ** numbers[i + 1]));
            result = numbers[i] * (10 ** numbers[i + 1]);
            console.log(result);
            numbers.splice(i, 2, result);
            operators.splice(i, 1);
            i--;
        }
    }
    console.log(numbers, operators);
    final = numbers[0];
    for (let i = 0; i < operators.length; i++) {
        if (operators[i] == "+") {
            final += numbers[i + 1];
        }
        else if (operators[i] == "-") {
            final -= numbers[i + 1];
        };
    };
    console.log(final);
    final = String(final);
    console.log(final);
    console.log(expression.length, final.length);
    let spaces = Math.max(expression.length - final.length, 0);
    if(final == "NaN" || final == "undefined"){
        document.getElementById("display").value +="\n" + " ".repeat(Math.max(equ.length - 5, 0)) + "Error";
        return;
    }
    document.getElementById("display").value += "\n" + " ".repeat(spaces) + final;
};
document.getElementById("equal").addEventListener('mouseup', function (event) {
    run = false;
})