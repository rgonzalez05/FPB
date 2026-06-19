document.addEventListener("DOMContentLoaded", () => {
    const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));


    const stems = document.querySelectorAll(".stem");
    const finalMessage = document.querySelector(".final-message");

    const messageCards = {
        clouds: document.querySelector(".cloud-message"),
        tulips: document.querySelector(".tulip-message"),
        gerberas: document.querySelector(".gerbera-message"),
        lilies: document.querySelector(".lily-message"),
        roses: document.querySelector(".rose-message")
    };

    function lockSelectionAndCopy() {
        document.addEventListener("selectstart", (event) => {
            event.preventDefault();
        });

        document.addEventListener("copy", (event) => {
            event.preventDefault();
        });

        document.addEventListener("cut", (event) => {
            event.preventDefault();
        });

        document.addEventListener("dragstart", (event) => {
            event.preventDefault();
        });

        document.addEventListener("contextmenu", (event) => {
            event.preventDefault();
        });

        document.addEventListener("keydown", (event) => {
            const key = event.key.toLowerCase();
            const isShortcut = event.ctrlKey || event.metaKey;

            if (isShortcut && ["a", "c", "x", "s", "u"].includes(key)) {
                event.preventDefault();
            }
        });
    }

    function showLayer(id) {
        const layer = document.getElementById(id);

        if (!layer) {
            console.warn(`No se encontró la capa: ${id} `);
            return;
        }

        layer.classList.add("show-layer");
    }

    function prepareStems() {
        stems.forEach((stem) => {
            const length = stem.getTotalLength();

            stem.style.strokeDasharray = length;
            stem.style.strokeDashoffset = length;
            stem.style.transition = "stroke-dashoffset 1.8s ease";
        });
    }

    function drawStems() {
        showLayer("stem-layer");

        setTimeout(() => {
            stems.forEach((stem) => {
                stem.style.strokeDashoffset = "0";
            });
        }, 80);
    }

    function prepareMessages() {
        Object.values(messageCards).forEach((card) => {
            if (!card) return;

            card.classList.remove("hidden");
            card.classList.remove("is-visible");
            card.classList.remove("is-past");
        });
    }

    async function revealMessage(card, duration = 1700) {
        if (!card) return;

        Object.values(messageCards).forEach((message) => {
            if (!message || message === card) return;

            if (message.classList.contains("is-visible")) {
                message.classList.remove("is-visible");
                message.classList.add("is-past");
            }
        });

        card.classList.remove("is-past");
        card.classList.add("is-visible");

        await wait(duration);

        card.classList.remove("is-visible");
        card.classList.add("is-past");
    }

    function showFinalMessage() {
        if (!finalMessage) return;

        finalMessage.classList.remove("hidden");

        setTimeout(() => {
            finalMessage.classList.add("is-visible");
        }, 80);
    }

    async function startBouquetAnimation() {
        prepareMessages();
        prepareStems();

        await wait(500);

        showLayer("glow-layer");

        await wait(600);

        drawStems();

        await wait(1400);

        showLayer("wrap-layer");

        showLayer("ribbon-layer");

        await wait(900);

        showLayer("cloud-layer");
        showLayer("sparkle-layer");
        await revealMessage(messageCards.clouds, 1900);

        await wait(350);

        showLayer("tulip-layer");
        await revealMessage(messageCards.tulips, 1900);

        await wait(350);

        showLayer("gerbera-layer");
        await revealMessage(messageCards.gerberas, 1900);

        await wait(350);

        showLayer("lily-layer");
        await revealMessage(messageCards.lilies, 1900);

        await wait(350);

        showLayer("rose-layer");
        await revealMessage(messageCards.roses, 2200);

        await wait(900);

        showFinalMessage();
    }

    lockSelectionAndCopy();
    startBouquetAnimation();


});
