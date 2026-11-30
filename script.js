const message = document.getElementById("message");
const counter = document.getElementById("counter");

message.addEventListener("input", function () {
    counter.textContent = `${message.value.length} / 500`;
});


const genZWords = [
    "fr",
    "no cap",
    "cap",
    "bro",
    "bruh",
    "sus",
    "slay",
    "rizz",
    "fire",
    "lit",
    "based",
    "goated",
    "goat",
    "vibe",
    "vibes",
    "lowkey",
    "highkey",
    "ngl",
    "tbh",
    "idk",
    "imo",
    "rn",
    "irl",
    "iykyk",
    "periodt",
    "bet",
    "valid",
    "ate",
    "cooked",
    "delulu",
    "sigma",
    "sheesh",
    "ong",
    "wyd",
    "wsg",
    "lol",
    "lmao",
    "lmfao"
];


const emojis = [
    "😭",
    "💀",
    "😂",
    "🤣",
    "🗿",
    "🔥",
    "✨",
    "🙏",
    "🤡",
    "🫡",
    "👀",
    "💅",
    "❤️",
    "😎"
];


function analyze() {

    const text = message.value.trim();

    if (!text) {
        alert("Please enter some text first!");
        return;
    }


    const lower = text.toLowerCase();

    let slangCount = 0;

    let foundWords = [];


    genZWords.forEach(word => {

        const regex = new RegExp(
            `\\b${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`,
            "i"
        );

        if (regex.test(lower)) {

            slangCount++;

            foundWords.push(word);

        }

    });


    let emojiCount = 0;

    emojis.forEach(emoji => {

        if (text.includes(emoji)) {
            emojiCount++;
        }

    });


    const abbreviations = [
        "idk",
        "ngl",
        "tbh",
        "imo",
        "fr",
        "rn",
        "irl",
        "wyd",
        "wsg",
        "ong",
        "iykyk"
    ];


    let abbreviationCount = 0;


    abbreviations.forEach(word => {

        if (lower.includes(word)) {
            abbreviationCount++;
        }

    });


    let casualScore = 0;


    // Mostly lowercase
    if (text === text.toLowerCase()) {
        casualScore += 10;
    }


    // Multiple exclamation marks
    if (text.includes("!!!")) {
        casualScore += 5;
    }


    // Repeated letters
    if (/(.)\1{2,}/i.test(text)) {
        casualScore += 5;
    }


    // Emoji usage
    casualScore += Math.min(emojiCount * 3, 12);


    let score =
        slangCount * 12 +
        abbreviationCount * 6 +
        casualScore;


    score = Math.min(score, 100);


    if (text.length < 20 && score < 30) {
        score += 8;
    }


    score = Math.min(score, 100);


    let title;
    let description;
    let emoji;


    if (score >= 80) {

        title = "CERTIFIED GEN Z";

        description =
            "Your message is giving maximum Gen Z energy.";

        emoji = "🔥";

    }

    else if (score >= 60) {

        title = "VERY GEN Z";

        description =
            "Okayyy, you're definitely speaking internet language.";

        emoji = "😎";

    }

    else if (score >= 35) {

        title = "GEN Z-ISH";

        description =
            "You have some Gen Z energy, but there's room for more.";

        emoji = "✨";

    }

    else {

        title = "NOT VERY GEN Z";

        description =
            "This message is giving formal email energy.";

        emoji = "📚";

    }


    document.getElementById("resultTitle").textContent = title;

    document.getElementById("resultDescription").textContent =
        description;

    document.getElementById("resultEmoji").textContent =
        emoji;

    document.getElementById("score").textContent =
        score;

    document.getElementById("barFill").style.width =
        `${score}%`;


    document.getElementById("slangResult").textContent =
        foundWords.length
            ? foundWords.join(", ")
            : "None detected";


    document.getElementById("emojiResult").textContent =
        emojiCount
            ? `${emojiCount} emoji pattern${emojiCount > 1 ? "s" : ""} detected`
            : "No emoji detected";


    document.getElementById("internetResult").textContent =
        abbreviationCount
            ? "Online abbreviations detected"
            : "Standard language";


    document.getElementById("result").classList.remove("hidden");


    document.getElementById("result")
        .scrollIntoView({
            behavior: "smooth"
        });
}


function resetDetector() {

    message.value = "";

    counter.textContent = "0 / 500";

    document.getElementById("result")
        .classList.add("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}