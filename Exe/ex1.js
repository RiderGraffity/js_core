// Напишіть функцію, яка приймає рядок та виводить статистику: 
// кількість літер, кількість цифр та кількість інших знаків.


export function count_int_str_other_simbols(str) {
    let letters = 0;
    let digits = 0;
    let others = 0;

    for (const char of str) {
        if (
            (char >= 'a' && char <= 'z') ||
            (char >= 'A' && char <= 'Z')
        ) {
            letters++;
        } else if (char >= '0' && char <= '9') {
            digits++;
        } else {
            others++;
        }
    }

    return { letters, digits, others };
}
