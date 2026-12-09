// Contacto de WhatsApp (formato internacional, sem + nem espaços)
const WHATSAPP = "258844123041";

// Níveis de ensino: [título, descrição, valor em MT, imagem]
const NIVEIS = [
  ["Pré-escolar", "1 aos 5 anos", "8 400", "img/kids.webp"],
  ["1ª classe", "Os primeiros passos na escola", "7 900", "img/tkd.webp"],
  ["2ª e 3ª classes", "Bases de leitura e cálculo", "8 300", "img/xadrez.webp"],
  ["4ª a 6ª classes", "Aprender fazendo", "9 400", "img/horta.webp"],
  ["7ª a 9ª classes", "Autonomia e projectos", "9 700", "img/prof.webp"],
  ["10ª a 12ª classes", "Preparação para a universidade", "9 900", "img/lab.webp"],
];

const lista = document.getElementById("niveis");
const form = document.getElementById("form-matricula");
const campoNome = document.getElementById("nome");
const campoNivel = document.getElementById("nivel");

// Cartões de níveis
lista.innerHTML = NIVEIS.map(
  ([titulo, descricao, valor, imagem], i) => `
  <article class="p">
    <img src="${imagem}" alt="">
    <div>
      <h3>${titulo}</h3>
      <p>${descricao}</p>
      <p class="price">${valor} MT</p>
      <a href="#contacto" data-i="${i}">Pedir informações</a>
    </div>
  </article>`
).join("");

// Opções do formulário
NIVEIS.forEach(([titulo]) => campoNivel.add(new Option(titulo)));

// Ao clicar num cartão, pré-selecciona o nível no formulário
lista.addEventListener("click", (e) => {
  const i = e.target.dataset.i;
  if (i !== undefined) campoNivel.selectedIndex = i;
});

// Envia o pedido para o WhatsApp
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const texto = `Olá, sou ${campoNome.value}. Gostaria de informações sobre a matrícula: ${campoNivel.value}.`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank");
});
