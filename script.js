let prod = 50;
let bio = 50;

function escolha(opcao) {
    if (opcao === 1) {
        prod += 20; bio -= 25;
        document.getElementById("pergunta").innerText = "Cenário 2: Você precisa expandir a área de plantio. O que faz?";
        document.getElementById("botoes").innerHTML = `
            <button onclick="final(1)">Desmatar uma parte da floresta</button>
            <button onclick="final(2)">Praticar a integração Lavoura-Pecuária-Floresta</button>
        `;
    } else {
        prod -= 5; bio += 20;
        document.getElementById("pergunta").innerText = "Cenário 2: Você precisa expandir a área de plantio. O que faz?";
        document.getElementById("botoes").innerHTML = `
            <button onclick="final(1)">Desmatar uma parte da floresta</button>
            <button onclick="final(2)">Praticar a integração Lavoura-Pecuária-Floresta</button>
        `;
    }
    atualizarPlacar();
}

function final(opcao) {
    if (opcao === 1) { prod += 20; bio -= 30; } 
    else { prod += 15; bio += 15; }
    
    atualizarPlacar();
    
    let resultado = "";
    if (bio <= 30) {
        resultado = "Fim de Jogo! Sua fazenda lucrou, mas o solo esgotou e a água secou. O futuro não foi sustentável.";
    } else if (prod <= 40) {
        resultado = "Fim de Jogo! A natureza está salva, mas a fazenda faliu por falta de produção.";
    } else {
        resultado = "Parabéns! Você alcançou o equilíbrio perfeito entre produção forte e meio ambiente protegido!";
    }
    
    document.getElementById("pergunta").innerText = resultado;
    document.getElementById("botoes").innerHTML = '<button onclick="location.reload()">Jogar Novamente</button>';
}

function atualizarPlacar() {
    document.getElementById("status-placar").innerText = `Produção: ${prod} | Meio Ambiente: ${bio}`;
}