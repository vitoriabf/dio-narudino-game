const icon = document.querySelector(".character")
const background = document.querySelector(".background");

//choosing character
const characterSelected = localStorage.getItem('character');
if (characterSelected === "sa-jump" || characterSelected === "na-jump" || characterSelected === "dino") {
    icon.classList.add(characterSelected);
    createCactus();
} else {
    alert("Clique em VOLTAR e Selecione um personagem");
    document.body.innerHTML = "<div class=flex> <a href=index.html class=button flex>Voltar</a> </div>";
}


let isJumping = false;
let position = 0;

function handleKeyUp(event) {
    if (event.keyCode === 32) {
        if (!isJumping) {
            jump();
        }
    }
}

function jump() {
    position = 0;
    isJumping = true;
    icon.classList.add("two");

    let upInterval = setInterval(() => {

        if (position >= 150) {
            clearInterval(upInterval);
            icon.classList.remove("two")
            icon.classList.add("three")
            //descendo
            let downInterval = setInterval(() => {
                if (position <= 0) {
                    clearInterval(downInterval);
                    isJumping = false;
                    icon.classList.remove("three")
                } else {
                    position -= 20;
                    icon.style.bottom = position + 'px';
                }

            }, 20)
        } else {
            //subindo
            
            position += 20;
            icon.style.bottom = position + 'px';
        }

    }, 20)
}

//////// CACTOS

function createCactus() {
    const cactus = document.createElement('div');
    let cactusPosition = 1000;
    let randomTime = Math.random() * 6000;

    cactus.classList.add('cactus');
    cactus.style.left = 1000 + "px";
    background.appendChild(cactus);

    let leftInterval = setInterval(() => {
        if (cactusPosition < -60) {
            clearInterval(leftInterval);
            background.removeChild(cactus);

        } else if (cactusPosition > 0 && cactusPosition < 57 && position < 60) {
            clearInterval(leftInterval);
            document.body.innerHTML = "<div class=flex> <h1 class=game-over>Fim de Jogo</h1> <a href=index.html class=button flex-item>Voltar</a></div>";

        } else {
            cactusPosition -= 10;
            cactus.style.left = cactusPosition + 'px';
        }
    }, 20)

    setTimeout(createCactus, randomTime);
}

document.addEventListener("keyup", handleKeyUp);