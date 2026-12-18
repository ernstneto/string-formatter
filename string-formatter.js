function cleanText(text) {
    return text.trim();
}

function capitalize(text) {
    text = text.trim();
    for (let i = 0; i < text.length; i++) {
        if (i === 0) {
            text = text[i].toUpperCase() + text.slice(1);
        }
        else{
            text = text.slice(0, i) + text[i].toLowerCase() + text.slice(i + 1);
        }
    }
    return text;
}

function formatDisplayName(firstName, lastName) {
    firstName = capitalize(firstName);
    lastName = capitalize(lastName);
    return `${firstName} ${lastName}`;
}

console.log(formatDisplayName('  ava', 'STONE  '));
console.log(formatDisplayName('nOAh', '  kim'));
console.log(formatDisplayName('  mINA  ', 'pATEL'));