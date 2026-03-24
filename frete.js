function buscarCep() {
    let cep = document.getElementById("cep").value;

    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(res => res.json())
        .then(dados => {
            if (dados.erro) {
                document.getElementById("resultado").innerHTML = "CEP não encontrado.";
                return;
            }

            let uf = dados.uf;
            let frete = 45;
            let regiao = "Norte";

            
            if ("SP RJ MG ES".includes(uf)) { frete = 15; regiao = "Sudeste"; }
            else if ("PR SC RS".includes(uf)) { frete = 20; regiao = "Sul"; }
            else if ("MT MS GO DF".includes(uf)) { frete = 25; regiao = "Centro-Oeste"; }
            else if ("BA SE AL PE PB RN CE PI MA".includes(uf)) { frete = 35; regiao = "Nordeste"; }

            
            document.getElementById("resultado").innerHTML = `
                <p><strong>Cidade:</strong> ${dados.localidade} - ${uf}</p>
                <p><strong>Região:</strong> ${regiao}</p>
                <p><strong>Frete:</strong> R$ ${frete},00</p>
            `;
        })
        .catch(() => {
            document.getElementById("resultado").innerHTML = "Erro ao buscar CEP.";
        });
}