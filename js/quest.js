const playButton = document.getElementById("playButton");

const audio = new Audio("../assets/audio/vowels/a_open.mp3");

playButton.addEventListener("click", function () {

    audio.currentTime = 0;

    audio.play();

});

const checkButton = document.getElementById("checkButton");
const result = document.getElementById("result");

checkButton.addEventListener("click", function () {

    const answer =
        document.querySelector('input[name="answer"]:checked');

    if (!answer) {

        result.textContent =
            "まずは答えを選ぼう！";

        return;

    }

    if (answer.value === "open") {

        result.textContent =
            "🌿 森の音が聞こえた！";

    } else {

        result.textContent =
            "🍃 惜しい！もう一度聞いてみよう！";

    }

});