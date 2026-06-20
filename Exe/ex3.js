// Напишіть функцію, яка замінює в отриманому рядку великі літери на маленькі,
// маленькі — на великі, а цифри — на знак нижнього підкреслення.

export function low_big_big_low(str){

    let new_str = "" ; 


    for (const char of str) {
        if (
            (char >= 'a' && char <= 'z')
        ) {
            new_str += char.toUpperCase() ; 
        } else if(char >= 'A' && char <= 'Z'){
            new_str += char.toLowerCase();
        } else {
            new_str += "_"
        }
    }
    return new_str
}