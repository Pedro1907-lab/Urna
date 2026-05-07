var votosBranco = 0;
var votosFulano = 0;
var votosBeltrano = 0;
var votosNulo = 0;

var txtcandidato = document.getElementById("txtvoto");
var divresultado = document.getElementById("divresultado");
var btnconfirmar = document.getElementById("btnconfirmar");

txtcandidato.addEventListener("blur", validarcandidato);
btnconfirmar.addEventListener("click", votar);

function validarcandidato() {
    var voto = Number(txtcandidato.value);

    if (voto === 0 || voto === 13 || voto === 22 || voto === 99) {
        txtcandidato.style.background = "white";
        return true;
    } else {
        alert("Voto inválido! Digite 0, 13, 22 ou 99.");
        txtcandidato.style.background = "yellow";
        return false;
    }
}

function votar() {
    if (validarcandidato()) {
        var voto = Number(txtcandidato.value);

        txtcandidato.value = "";
        txtcandidato.focus();

        switch (voto) {
            case 0:
                votosBranco++;
                break;

            case 13:
                votosFulano++;
                break;

            case 22:
                votosBeltrano++;
                break;

            case 99:
                votosNulo++;
                break;
        }
    }
}

var btnresultado = document.getElementById("btnresultado");

btnresultado.addEventListener("click", mostrarResultado);

function mostrarResultado() {
    divresultado.innerHTML = `
        <h3>Resultado da votação</h3>
        <p>Branco: ${votosBranco}</p>
        <p>Fulano: ${votosFulano}</p>
        <p>Beltrano: ${votosBeltrano}</p>
        <p>Nulo: ${votosNulo}</p>
    `;
}