localStorage.removeItem('character');


function handleActive() {
    const select = this.id;

    if (select === "naruto") {
        document.getElementById("dino").classList.remove("active");
        document.getElementById("sasuke").classList.remove("active");

        this.classList.toggle("active");
        localStorage.setItem("character", changeCharacter());

    } else if (select === "sasuke") {
        document.getElementById("dino").classList.remove("active");
        document.getElementById("naruto").classList.remove("active");

        this.classList.toggle("active");
        localStorage.setItem("character", changeCharacter());

    } else if (select === "dino") {
        document.getElementById("sasuke").classList.remove("active");
        document.getElementById("naruto").classList.remove("active");

        this.classList.toggle("active");
        localStorage.setItem("character", changeCharacter());
    }

}

function changeCharacter() {
    const naruto = document.getElementById("naruto");
    const sasuke = document.getElementById("sasuke");
    const dino = document.getElementById("dino");

    if (naruto.classList[1] === "active") {
        console.log("Naruto is " + naruto.classList[1])
        return "na-jump";
    } else if (sasuke.classList[1] === "active") {
        console.log("Sasuke is " + sasuke.classList[1])
        return "sa-jump";
    } else if (dino.classList[1] === "active") {
        console.log("Dino is " + sasuke.classList[1])
        return "dino";
    }
}

document.getElementById("naruto").addEventListener("click", handleActive, false);
document.getElementById("sasuke").addEventListener("click", handleActive, false);
document.getElementById("dino").addEventListener("click", handleActive, false);

// document.getElementById("init").addEventListener("click", ()=>{
//     localStorage.setItem("character", changeCharacter());
// }, false);


