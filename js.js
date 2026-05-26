// function enviar
function enviarCurriculo() {
    //const input com id do arquivo
    const arquivoInput = document.getElementById('arquivoInput');
    const arquivo = arquivoInput.files[0];
    const status = document.getElementById('status');
    const dados = document.getElementById('dados');
    const download = document.getElementById('download');

    // verificar se nenhum arquivo foi selecionado e enviar alerta
    if (!arquivo) {
            alert('Por favor, selecione um arquivo!');
            return;
    }

    if(arquivo.type !== "application/pdf" && arquivo.type !== "application/msword" && arquivo.type !== "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
        alert("Por favor, selecione um arquivo PDF ou Word");
        return;
    } else {
        console.log("Arquivo enviado com sucesso!");
    }
    
    //curriculo enviado com sucesso
    status.innerText = "Currículo enviado com sucesso!";

    //exibir informações do arquivo na tela com document.getElementByid
    dados.innerHTML = 
        `Nome do arquivo: ${arquivo.nome} <br>
        Tipo: ${arquivo.type} <br>
        Tamanho: ${(arquivo.size / 1024).toFixed(2)} KB`;

    download.style.display = "";
}
    
