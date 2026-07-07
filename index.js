let emoji = document.getElementById("emoji");
let desc = document.getElementById("desc");

let result;

async function fetchEmoji() {
    let res = await fetch(
        "https://emoji-api.com/emojis?access_key=5ecc2a84923aa60db9fe2c33abc6e0408e268383"
    );
    result = await res.json();
}

fetchEmoji();

emoji.addEventListener("click", () => {
    let randNum = Math.floor(Math.random() * result.length);
    let description = result[randNum].unicodeName.split('.');
    let des2 = description[1].substring(2, description[1].length);

    emoji.innerHTML = result[randNum].character;
    desc.innerHTML = des2;
});