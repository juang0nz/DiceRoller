function diceRoller (num){
    for (let i = 0; i < num; i++) {
        const random = Math.floor(Math.random() * 6);
        document.getElementById("miLista").innerHTML += `<li>${dado[random]}</li>`;
    }
}

document.getElementById("Roll").addEventListener("click", () => {
    let html = "";
    miLista.innerHTML = html;
    const setNum = document.getElementById("Roll-label").value;
    const setInt = parseInt(setNum);
    diceRoller(setInt);
})

const Roll = document.getElementById("Roll")
const dado = ["⚀","⚁","⚂","⚃","⚄","⚅"];
const miLista = document.getElementById("miLista");
let html = "";
miLista.innerHTML = html;  

        
