function print(template, ...args) {
    let result = "";

    for (let i = 0; i < template.length; i++) {
        if (template[i] === "%") {
            const index = Number(template[i + 1]);

            result += args[index - 1];

            i++;
        } else {
            result += template[i];
        }
    }

    return result;
}