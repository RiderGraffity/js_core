function ex8(url) {
    const parsedUrl = new URL(url);

    return `
Протокол: ${parsedUrl.protocol.replace(":", "")}
Домен: ${parsedUrl.hostname}
Шлях: ${parsedUrl.pathname}
`;
}