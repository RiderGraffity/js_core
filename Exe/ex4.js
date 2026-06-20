// Напишіть функцію, яка перетворює назви CSS-стилів з дефісом у назву в Сamelcase-стилі:
// font-size у fontSize, background-color у backgroundColor, text-align у textAlign.

export function ex4(str) {
    let result = "";

    for (let i = 0; i < str.length; i++) {
        if (str[i] === "-") {
            result += str[i + 1].toUpperCase();
            i++;
        } else {
            result += str[i];
        }
    }

    return result;
}