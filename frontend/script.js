const url = "http://localhost:3000/looks";

const looks = [];
let LookAtual = null;

carregarLooks();

async function carregarLooks() {
  try {
    const response = await fetch(url + "/listar");

    if (!response.ok) {
      throw new Error("Erro ao buscar looks");
    }

    const data = await response.json();

    looks.length = 0;
    looks.push(...data);

    renderizarLooks();
  } catch (e) {
    console.error(e);
    alert("Erro ao carregar looks");
  }
}

function renderizarLooks() {
  const main = document.getElementById("lista-looks");

  main.innerHTML = "";

  looks.forEach((Look) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${Look.img}" alt="${Look.nome}" />
      <h3>${Look.nome}</h3>
      <p><strong>Marca:</strong> ${Look.marca}</p>
      <p><strong>Categoria:</strong> ${Look.categoria}</p>
      <p><strong>Preço:</strong> R$ ${Number(Look.preco).toFixed(2)}</p>

      <button onclick="abrirEditar(${Look.id}, '${Look.nome}', '${Look.marca}', '${Look.categoria}', '${Look.img}', ${Look.preco})">
        Atualizar
      </button>

      <button onclick="deletarLook(${Look.id})">Excluir</button>
    `;

    main.appendChild(card);
  });
}

function abrirModal() {
  document.getElementById("modal").style.display = "flex";
}

function fecharModal() {
  document.getElementById("modal").style.display = "none";
  limparCampos();
  LookAtual = null; 
}

function limparCampos() {
  document.getElementById("nome").value = "";
  document.getElementById("marca").value = "";
  document.getElementById("categoria").value = "";
  document.getElementById("img").value = "";
  document.getElementById("preco").value = "";
}

function abrirEditar(id, nome, marca, categoria, img, preco) {
  LookAtual = id;

  document.getElementById("nome").value = nome;
  document.getElementById("marca").value = marca;
  document.getElementById("categoria").value = categoria;
  document.getElementById("img").value = img;
  document.getElementById("preco").value = preco;

  abrirModal();
}

async function salvarLook() {
  const novoLook = {
    nome: document.getElementById("nome").value,
    marca: document.getElementById("marca").value,
    categoria: document.getElementById("categoria").value,
    img: document.getElementById("img").value,
    preco: parseFloat(document.getElementById("preco").value),
  };

  if (
    !novoLook.nome ||
    !novoLook.marca ||
    !novoLook.categoria ||
    !novoLook.img ||
    !novoLook.preco
  ) {
    alert("Preencha todos os campos!");
    return;
  }

  try {
    let response;

    if (LookAtual) {
      response = await fetch(url + "/atualizar/" + LookAtual, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(novoLook),
      });
    } else {
      response = await fetch(url + "/cadastrar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(novoLook),
      });
    }

    if (!response.ok) {
      throw new Error("Erro ao salvar Look.");
    }

    fecharModal();      
    carregarLooks();    // atualiza sem F5
  } catch (e) {
    console.error(e);
    alert("Erro ao salvar Look.");
  }
}

async function deletarLook(id) {
  const confirmacao = confirm("Tem certeza que deseja deletar este Look?");

  if (!confirmacao) return;

  try {
    const response = await fetch(url + "/excluir/" + id, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Erro ao deletar Look.");
    }

    carregarLooks();
  } catch (e) {
    console.error(e);
    alert("Erro ao deletar Look.");
  }
}

async function salvarRoupa() {
  const dados = {
    nome: document.getElementById("nome").value,
    marca: document.getElementById("marca").value,
    categoria: document.getElementById("categoria").value,
    img: document.getElementById("img").value,
    preco: parseFloat(document.getElementById("preco").value)
  };

  await fetch("http://localhost:3000/looks/cadastrar", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(dados)
  });
}