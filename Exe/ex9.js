function ex9(str, separator) {
    const result = [];
    let current = "";

    for (const char of str) {
        if (char === separator) {
            result.push(current);
            current = "";
        } else {
            current += char;
        }
    }

    result.push(current);

    return result;
}
