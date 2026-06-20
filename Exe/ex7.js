export function ex7(expression) {
    let operator;

    if (expression.includes("+")) operator = "+";
    else if (expression.includes("-")) operator = "-";
    else if (expression.includes("*")) operator = "*";
    else if (expression.includes("/")) operator = "/";

    const [a, b] = expression.split(operator);

    const num1 = Number(a);
    const num2 = Number(b);

    switch (operator) {
        case "+": return num1 + num2;
        case "-": return num1 - num2;
        case "*": return num1 * num2;
        case "/": return num1 / num2;
    }
}