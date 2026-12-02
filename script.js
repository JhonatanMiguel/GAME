const jogos = [
    ["Cyberpunk 2077", "RPG", 1091500, "Explore Night City em um mundo futurista cheio de tecnologia e aventuras."],
    ["Elden Ring", "RPG", 1245620, "Explore as Terras Intermédias e enfrente desafios em um mundo de fantasia."],
    ["GTA V", "Ação", 271590, "Explore Los Santos em um mundo aberto cheio de missões e possibilidades."],
    ["Red Dead Redemption 2", "Aventura", 1174180, "Viva uma grande aventura no Velho Oeste com Arthur Morgan."],
    ["The Witcher 3", "RPG", 292030, "Acompanhe Geralt em uma jornada repleta de monstros e mistérios."],
    ["Baldur's Gate 3", "RPG", 1086940, "Crie sua aventura em um universo de fantasia e escolhas."],
    ["Hades", "Ação", 1145360, "Enfrente criaturas da mitologia grega em uma aventura intensa."],
    ["Counter-Strike 2", "Ação", 730, "Participe de partidas competitivas e trabalhe em equipe."],
    ["Dota 2", "Estratégia", 570, "Escolha seu herói e participe de batalhas estratégicas."],
    ["Stardew Valley", "Simulação", 413150, "Construa sua fazenda e desenvolva sua própria comunidade."],
    ["Terraria", "Aventura", 105600, "Explore cavernas, construa estruturas e descubra tesouros."],
    ["Rust", "Ação", 252490, "Sobreviva em um mundo aberto e construa sua base."],
    ["Team Fortress 2", "Ação", 440, "Escolha sua classe e participe de batalhas em equipe."],
    ["Portal 2", "Aventura", 620, "Resolva desafios usando portais e raciocínio lógico."],
    ["Left 4 Dead 2", "Ação", 550, "Trabalhe em equipe para superar desafios em um mundo pós-apocalíptico."],
    ["Hogwarts Legacy", "Aventura", 990080, "Explore o mundo mágico de Hogwarts e descubra seus segredos."],
    ["Monster Hunter World", "Ação", 582010, "Explore ambientes incríveis e enfrente criaturas gigantes."],
    ["PUBG", "Ação", 578080, "Participe de partidas de sobrevivência em um grande mapa."],
    ["Warframe", "Ação", 230410, "Explore o universo futurista em missões cooperativas."],
    ["Apex Legends", "Ação", 1172470, "Entre em partidas competitivas com personagens e habilidades diferentes."],
    ["Dying Light", "Ação", 239140, "Explore uma cidade em mundo aberto com desafios de sobrevivência."],
    ["The Binding of Isaac", "Aventura", 250900, "Explore salas e desafios diferentes em cada partida."],
    ["Garry's Mod", "Simulação", 4000, "Crie experiências e explore possibilidades em um ambiente sandbox."],
    ["Europa Universalis IV", "Estratégia", 236850, "Administre uma nação e construa sua própria história."]
].map((jogo, index) => ({
    id: index + 1,
    nome: jogo[0],
    categoria: jogo[1],
    imagem: `https://cdn.cloudflare.steamstatic.com/steam/apps/${jogo[2]}/header.jpg`,
    descricao: jogo[3]
}));

const lista = document.getElementById("lista-jogos");
const favoritosLista = document.getElementById("lista-favoritos");
const pesquisa = document.getElementById("pesquisa");
const categoria = document.getElementById("categoria");
const ordem = document.getElementById("ordem");
const modal = new bootstrap.Modal(document.getElementById("modalJogo"));

let favoritos = JSON.parse(localStorage.getItem("favoritos") || "[]");
let filtroAtual = "todos";
let jogoAtual = null;

function card(jogo) {
    const salvo = favoritos.includes(jogo.id);

    return `
        <div class="col-6 col-md-4 col-lg-3">
            <article class="game-card">
                <div class="game-image-box">
                    <img class="game-image" src="${jogo.imagem}"
                    alt="${jogo.nome}" loading="lazy"
                    onerror="this.src='https://placehold.co/600x300/151c32/25d9ed?text=GameZone'">
                    <span class="game-category">${jogo.categoria}</span>
                </div>
                <div class="game-body">
                    <h3>${jogo.nome}</h3>
                    <p>Descubra este jogo na GameZone.</p>
                    <div class="game-actions">
                        <button class="details-btn" data-detalhe="${jogo.id}">Detalhes</button>
                        <button class="favorite-btn ${salvo ? "active" : ""}"
                        data-favorito="${jogo.id}">${salvo ? "♥ Salvo" : "♡ Salvar"}</button>
                    </div>
                </div>
            </article>
        </div>`;
}

function renderizar() {
    const texto = pesquisa.value.toLowerCase().trim();
    let resultado = jogos.filter(jogo =>
        jogo.nome.toLowerCase().includes(texto) &&
        (categoria.value === "todos" || jogo.categoria === categoria.value) &&
        (filtroAtual === "todos" || jogo.categoria === filtroAtual)
    );

    if (ordem.value === "az") {
        resultado.sort((a, b) => a.nome.localeCompare(b.nome));
    }

    if (ordem.value === "za") {
        resultado.sort((a, b) => b.nome.localeCompare(a.nome));
    }

    lista.innerHTML = resultado.map(card).join("");
    document.getElementById("total").textContent = `${resultado.length} jogos`;
    document.getElementById("vazio").classList.toggle("d-none", resultado.length > 0);
}

function renderizarFavoritos() {
    const salvos = jogos.filter(jogo => favoritos.includes(jogo.id));

    favoritosLista.innerHTML = salvos.map(card).join("");
    document.getElementById("totalFavoritos").textContent = `${salvos.length} salvos`;
    document.getElementById("semFavoritos").classList.toggle("d-none", salvos.length > 0);
}

function alternarFavorito(id) {
    favoritos = favoritos.includes(id)
        ? favoritos.filter(item => item !== id)
        : [...favoritos, id];

    localStorage.setItem("favoritos", JSON.stringify(favoritos));
    renderizar();
    renderizarFavoritos();
    atualizarBotaoModal();
}

function abrirDetalhes(id) {
    const jogo = jogos.find(item => item.id === id);
    if (!jogo) return;

    jogoAtual = id;
    document.getElementById("modalTitulo").textContent = jogo.nome;
    document.getElementById("modalImagem").src = jogo.imagem;
    document.getElementById("modalCategoria").textContent = jogo.categoria;
    document.getElementById("modalDescricao").textContent = jogo.descricao;

    atualizarBotaoModal();
    modal.show();
}

function atualizarBotaoModal() {
    if (jogoAtual === null) return;

    document.getElementById("modalFavorito").textContent =
        favoritos.includes(jogoAtual) ? "♥ Remover dos favoritos" : "♡ Adicionar aos favoritos";
}

function tratarClique(evento) {
    const detalhe = evento.target.closest("[data-detalhe]");
    const favorito = evento.target.closest("[data-favorito]");

    if (detalhe) abrirDetalhes(Number(detalhe.dataset.detalhe));
    if (favorito) alternarFavorito(Number(favorito.dataset.favorito));
}

lista.addEventListener("click", tratarClique);
favoritosLista.addEventListener("click", tratarClique);

pesquisa.addEventListener("input", renderizar);
categoria.addEventListener("change", renderizar);
ordem.addEventListener("change", renderizar);

document.querySelectorAll(".filter").forEach(botao => {
    botao.addEventListener("click", () => {
        filtroAtual = botao.dataset.filtro;
        categoria.value = "todos";

        document.querySelector(".filter.active").classList.remove("active");
        botao.classList.add("active");

        renderizar();
    });
});

document.getElementById("limpar").addEventListener("click", () => {
    pesquisa.value = "";
    categoria.value = "todos";
    ordem.value = "padrao";
    filtroAtual = "todos";

    document.querySelector(".filter.active").classList.remove("active");
    document.querySelector('[data-filtro="todos"]').classList.add("active");

    renderizar();
});

document.getElementById("modalFavorito").addEventListener("click", () => {
    if (jogoAtual !== null) alternarFavorito(jogoAtual);
});

renderizar();
renderizarFavoritos();