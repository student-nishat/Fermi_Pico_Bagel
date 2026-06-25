const secret =
    Math.floor(100 + Math.random() * 900)
    .toString();

function checkGuess(){

    let guess =
        document.getElementById("guessInput").value;

    if(guess === secret){
        document.getElementById("result").innerHTML =
        `
        <span style="
            color:#22c55e;
            font-size:32px;
            font-weight:bold;
        ">
            🎉 YOU WIN! 🎉
        </span>
        `;
        return;
    }

    let output = [];

for(let i = 0; i < 3; i++){

    if(guess[i] === secret[i]){
        output.push(`Fermi`);
    }
    else if(secret.includes(guess[i])){
        output.push(`Pico`);
    }
    else{
        output.push(`Bagel`);
    }
}

    if(output.length === 0){
        showResult("Bagel");
    }
    else{
        showResult(output.join(", "));
    }
}
function showResult(text){

    let result =
        document.getElementById("result");

    if(text.includes("Fermi")){
        result.innerHTML =
        `<span style="color:#22c55e">${text}</span>`;
    }
    else if(text.includes("Pico")){
        result.innerHTML =
        `<span style="color:#f59e0b">${text}</span>`;
    }
    else{
        result.innerHTML =
        `<span style="color:#ef4444">${text}</span>`;
    }
}