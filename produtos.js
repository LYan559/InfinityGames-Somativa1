fetch("https://api.exchangerate-api.com/v4/latest/USD")
    .then(response => response.json())
    .then(data => {
        const cotacao = data.rates.BRL;

        document.getElementById("real1").innerText = 
            "R$ " + (69.90 * cotacao).toFixed(2);

        document.getElementById("real2").innerText = 
            "R$ " + (59.90 * cotacao).toFixed(2);

        document.getElementById("real3").innerText = 
            "R$ " + (59.90 * cotacao).toFixed(2);

        document.getElementById("real4").innerText = 
            "R$ " + (49.90 * cotacao).toFixed(2);

        document.getElementById("real5").innerText = 
            "R$ " + (29.90 * cotacao).toFixed(2);

        document.getElementById("real6").innerText = 
            "R$ " + (19.90 * cotacao).toFixed(2);
    })
    .catch(() => {
        document.getElementById("real1").innerText = "Erro ao carregar";
        document.getElementById("real2").innerText = "Erro ao carregar";
        document.getElementById("real3").innerText = "Erro ao carregar";
        document.getElementById("real4").innerText = "Erro ao carregar";
        document.getElementById("real5").innerText = "Erro ao carregar";
        document.getElementById("real6").innerText = "Erro ao carregar";
    });