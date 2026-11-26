// Array com 15 palavras
const palavras = [
    { palavra: "FRAMEWORKS",  dica: "Conjuntos de ferramentas que aceleram o desenvolvimento de programas" },
    { palavra: "FRONTEND",    dica: "Parte do site que o usuário vê e usa" },
    {palavra: "CACHORRO",    dica: "Animal" },
    { palavra: "DINOSSAURO",  dica: "Animal" },
    { palavra: "LAMPARINA",   dica: "Pequena luz a óleo" },
    { palavra: "FUTEBOL",     dica: "Esporte" },
    { palavra: "GIRASSOL",    dica: "Flor" },
    { palavra: "HELICOPTERO", dica: "Veículo aéreo" },
    { palavra: "AMANDA",      dica: "Nome de uma pessoa" },
    { palavra: "JABUTICABA",  dica: "Fruta preta que nasce no tronco da árvore" },
    { palavra: "KIWI",        dica: "Fruta verde por dentro, peluda por fora" },
    { palavra: "MERCEARIA",   dica: "Local" },
    { palavra: "PYTHON",      dica: "Linguagem de programação com nome de cobra" },
    { palavra: "NOTEBOOK",    dica: "Objeto" },
    { palavra: "DANIEL",      dica: "Uma pessoa muuito querida" }
];

//Mostra o máximo de vidas
const MAX_VIDAS = 6;
let palavra, certas, erradas, vidas, fim;

const $ = id => document.getElementById(id);

function novoJogo(){
  // Math.random + Math.floor para sortear a palavra
    const sorteada = palavras[Math.floor(Math.random() * palavras.length)];
    palavra = sorteada.palavra;
    $("dica").textContent = "Dica: " + sorteada.dica;

    certas = new Set();
    erradas = [];
    vidas = MAX_VIDAS;
    fim = false;

    $("msg").textContent = "";
    $("msg").className = "";
    $("again").classList.remove("show");
    document.querySelectorAll(".part").forEach(p => p.classList.remove("show"));

    // Cria o teclado na tela de A até Z
    const kb = $("kb");
    kb.innerHTML = "";
    for (const l of "ABCDEFGHIJKLMNOPQRSTUVWXYZ") {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = l;
    b.id = "k" + l;
    b.addEventListener("click", () => jogar(l));
    kb.appendChild(b);
  }

    desenhar(false);
}

function desenhar(perdeu) {
    const w = $("word");
    w.innerHTML = "";
    for (const l of palavra) {
        const s = document.createElement("span");
        s.className = "slot";
        if (certas.has(l)) {
        s.textContent = l;
        } else if (perdeu) {
            s.textContent = l;    // Revela a palavra ao perder
            s.classList.add("lost");
        }
        if (certas.has(l)) {
            s.textContent = l;
        } else if (perdeu) {
            s.textContent = l;          // revela a palavra ao perder
            s.classList.add("lost");
        } else {
            s.textContent = "*";        // letra ainda escondida
        }   
        w.appendChild(s);
    }
    $("lives").textContent = vidas;
    $("wrong").textContent = erradas.length ? "Erradas: " + erradas.join(" ") : "";
}

function jogar(l) {
    if (fim || certas.has(l) || erradas.includes(l)) return;

    const btn = $("k" + l);
    btn.disabled = true;

    if (palavra.includes(l)) {
        certas.add(l);
        btn.classList.add("hit");
    } else {
        erradas.push(l);
        vidas--;
        btn.classList.add("miss");
        $("p" + (MAX_VIDAS - vidas)).classList.add("show");     // Mostra parte do boneco
    }

    const ganhou = [...palavra].every(c => certas.has(c));
    const perdeu = vidas === 0;

    desenhar(perdeu);
    if (ganhou || perdeu) terminar(ganhou);
}

function terminar(ganhou) {
    fim = true;
    const m = $("msg");
    m.textContent = ganhou
    ? "Meus Parabéns, você venceu!"
    : "Você perdeu! A palavra era " + palavra + ".";
    m.className = ganhou ? "win" : "lose";

    document.querySelectorAll("#kb button").forEach(b => b.disabled = true);
    $("again").classList.add("show");
}

// Digita letras no teclado físico (ignora acentos)
document.addEventListener("keydown", e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const l = e.key.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
    if (/^[A-Z]$/.test(l)) jogar(l);
});

$("again").addEventListener("click", novoJogo);

novoJogo();