const btnCarregar = document.getElementById("btnCarregar");
const titulo = document.getElementById("titulo");
const conteudo = document.getElementById("conteudo");
const erro = document.getElementById("erro");
const spinner = document.getElementById("spinner");

async function carregarPost() {
    const id = Math.floor(Math.random() * 100) + 1;

    spinner.classList.remove("hidden");
    erro.textContent = "";

    try {
        const resposta = await fetch(
            `https://jsonplaceholder.typicode.com/posts/${id}`
        );

        if (!resposta.ok) {
            throw new Error("Erro ao buscar post");
        }

        const post = await resposta.json();

        titulo.textContent = post.title;
        conteudo.textContent = post.body;

    } catch (error) {
        erro.textContent =
            "Não foi possível carregar o post. Verifique sua conexão.";
    } finally {
        spinner.classList.add("hidden");
    }
}

btnCarregar.addEventListener("click", carregarPost);