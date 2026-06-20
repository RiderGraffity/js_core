export function ex5(phrase) {
    return phrase
        .split(" ")
        .map(word => word[0].toUpperCase())
        .join("");
}