// Todo o texto do site mora aqui. Para mudar uma frase, um projeto ou um link, edite este arquivo.

import alertaVida from "../assets/site/AlertaVida.png";
import greenEnergy from "../assets/site/GreenEnergy.png";
import vinheria from "../assets/site/VinheriaAgnello.png";
import moneytown from "../assets/site/moneytown.png";
import fotoNext from "../assets/site/next.jpg";
import fotoMit from "../assets/site/mit.jpg";
import schneider from "../assets/site/empresas/schneider.png";
import ibm from "../assets/site/empresas/ibm.svg";
import sap from "../assets/site/empresas/sap.png";
import microsoft from "../assets/site/empresas/microsoft.png";
import ancora from "../assets/site/empresas/ancora.png";
import heinz from "../assets/site/empresas/heinz.png";
import formulaE from "../assets/site/empresas/formulae.png";
import ultragaz from "../assets/site/empresas/ultragaz.png";
import b3 from "../assets/site/empresas/b3.svg";

export const WHATSAPP = "5511972886875";
export const linkWhatsApp = (mensagem: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;

// Uma seção por letra de OLIVEIRA. A frase precisa começar com a letra.
// "endereco" é o que aparece no link: oliveira.dev.br/#orcamento
export const SECOES = [
  { letra: "O", endereco: "projetos", frase: "O que eu já construí", apoio: "5 projetos, com o Snack já no ar" },
  { letra: "L", endereco: "sobre", frase: "Luana, prazer", apoio: "Três perguntas, três respostas" },
  { letra: "I", endereco: "tecnologias", frase: "Interfaces, código e dados", apoio: "As camadas de tudo o que eu faço" },
  { letra: "V", endereco: "saude", frase: "Vim da saúde", apoio: "Do laboratório ao desenvolvimento de software" },
  { letra: "E", endereco: "formacao", frase: "Engenharia na FIAP", apoio: "Projetos com empresas como IBM, SAP e Microsoft" },
  { letra: "I", endereco: "orcamento", frase: "Imagine o seu projeto", apoio: "Monte um esboço e peça o orçamento" },
  { letra: "R", endereco: "premios", frase: "Rendeu prêmio", apoio: "NEXT FIAP e MIT Hacking Medicine" },
  { letra: "A", endereco: "contato", frase: "Agora é com você", apoio: "Me escreva" },
] as const;

export const PROJETOS = [
  {
    nome: "Snack",
    ano: "2026",
    texto: "Marketplace de delivery para todo tipo de loja, com app para pedir e painel para vender.",
    tecnologias: "React Native, Expo, TypeScript, Node.js",
    cor: "#F8BC14",
  },
  {
    nome: "MoneyTown",
    ano: "2025",
    texto: "Educação financeira em forma de jogo, com modo história. Premiado no NEXT FIAP, em parceria com a B3.",
    tecnologias: "React Native, Expo, Firebase, TypeScript",
    marca: moneytown,
    largura: 300,
    fundo: "#1F3A2C",
    cor: "#3E8A5F",
  },
  {
    nome: "AlertaVida",
    ano: "2025",
    texto: "Alerta de enchentes com sensores IoT, mapa em tempo real e avisos da comunidade.",
    tecnologias: "React Native, Firebase, MQTT, IoT",
    marca: alertaVida,
    largura: 400,
    fundo: "#163A63",
    cor: "#2F74BD",
  },
  {
    nome: "GreenEnergy",
    ano: "2024",
    texto: "Rotas para carros elétricos que já contam com os pontos de recarga no caminho.",
    tecnologias: "React Native, Expo, Maps API",
    marca: greenEnergy,
    largura: 400,
    fundo: "#0E4B3C",
    cor: "#1E9478",
  },
  {
    nome: "VinheriaAgnello",
    ano: "2024",
    texto: "Loja de vinhos que começa com um quiz e monta a vitrine para o seu gosto.",
    tecnologias: "React, TypeScript, Node.js, SQL",
    marca: vinheria,
    largura: 360,
    fundo: "#4B1730",
    cor: "#A23A63",
  },
];

export const PERGUNTAS = [
  {
    pergunta: "Quem é você?",
    resposta:
      "Sou desenvolvedora de software, formada em Engenharia de Software pela FIAP. Antes disso, trabalhei na área da saúde.",
    marca: "desenvolvedora de software",
  },
  {
    pergunta: "O que você faz?",
    resposta: "Crio sites, aplicativos e automações, do desenho da tela até o código que roda por trás.", marca: "sites, aplicativos e automações",
  },
  {
    pergunta: "O que você traz da saúde?",
    resposta: "A vivência de um hospital: um ambiente em que o processo é crítico e o sistema precisa ser seguro.", marca: "processo é crítico",
  },
];

export const CAMADAS = [
  { nome: "Interface", usa: "React, TypeScript, JavaScript, UI/UX", onde: "O que a pessoa vê e toca. Está na VinheriaAgnello e neste site." },
  { nome: "Celular", usa: "React Native, Expo", onde: "O app no bolso. Está no Snack, MoneyTown, AlertaVida e GreenEnergy." },
  { nome: "Servidor", usa: "Node.js, .NET / C#, Java", onde: "As regras do negócio. Node.js está no Snack e na VinheriaAgnello." },
  { nome: "Dados", usa: "SQL, Firebase", onde: "Onde tudo fica guardado. SQL na VinheriaAgnello, Firebase no MoneyTown e no AlertaVida." },
  { nome: "Automação", usa: "Python, Power Automate", onde: "O trabalho repetido que anda sozinho. Usei no laboratório do Einstein." },
];

export const SAUDE =
  "No laboratório do Hospital Albert Einstein, automatizei tarefas que eram manuais. Hoje, desenvolver software é o meu trabalho.";
// no computador, "antes" é riscado e trocado por "depois"
export const VIRADA = {
  inicio: "No Hospital Albert Einstein, deixei tarefas do laboratório",
  antes: "manuais",
  depois: "automáticas",
  fim: "com Power Automate. Hoje, desenvolver software é o meu trabalho.",
};
export const TAREFAS = ["Caixas de arquivos externos", "Aprovação de exames", "Fluxos internos"];

// abre: [seção, item] leva para outra letra já com o item escolhido
type Bloco = { nome: string; abre?: [number, number]; destaque?: boolean };
export const ANOS: { ano: string; blocos: Bloco[] }[] = [
  { ano: "2022", blocos: [{ nome: "Entrei na FIAP" }] },
  { ano: "2023", blocos: [] },
  { ano: "2024", blocos: [{ nome: "VinheriaAgnello", abre: [0, 4] }, { nome: "GreenEnergy", abre: [0, 3] }] },
  {
    ano: "2025",
    blocos: [
      { nome: "AlertaVida", abre: [0, 2] },
      { nome: "MoneyTown", abre: [0, 1] },
      { nome: "MIT Hacking Medicine", abre: [6, 1], destaque: true },
      { nome: "Prêmio no NEXT", abre: [6, 0], destaque: true },
    ],
  },
  { ano: "2026", blocos: [{ nome: "Snack, no ar", abre: [0, 0] }, { nome: "Formada na FIAP", destaque: true }] },
];

// largura em px no computador; cada logo tem um peso visual diferente
export const EMPRESAS = [
  { nome: "Schneider Electric", logo: schneider, largura: 138 },
  { nome: "IBM", logo: ibm, largura: 92 },
  { nome: "SAP", logo: sap, largura: 78 },
  { nome: "Microsoft", logo: microsoft, largura: 42 },
  { nome: "Rede Ancora", logo: ancora, largura: 74 },
  { nome: "Heinz", logo: heinz, largura: 84 },
  { nome: "Fórmula E", logo: formulaE, largura: 140 },
  { nome: "Ultragaz", logo: ultragaz, largura: 108 },
  { nome: "B3", logo: b3, largura: 108 },
];

export const TIPOS = [
  { botao: "Site", frase: "um site" },
  { botao: "Loja virtual", frase: "uma loja virtual" },
  { botao: "Cardápio digital", frase: "um cardápio digital" },
  { botao: "Aplicativo", frase: "um aplicativo" },
  { botao: "Sistema", frase: "um sistema" },
];
export const EXTRAS = [
  { botao: "Agendamento", frase: "agendamento" },
  { botao: "Pagamento", frase: "pagamento online" },
  { botao: "Login", frase: "login de clientes" },
  { botao: "Mapa", frase: "mapa" },
  { botao: "Painel", frase: "painel de controle" },
];

export const PREMIOS = [
  {
    nome: "NEXT FIAP Festival",
    quando: "Novembro de 2025",
    texto: "O MoneyTown foi reconhecido como uma das melhores soluções acadêmicas do festival, em parceria com a B3.",
    foto: fotoNext,
    descricao: "Palco do NEXT FIAP Festival com os times premiados",
    foco: "50% 55%",
    link: "https://www.fiap.com.br/next/",
  },
  {
    nome: "MIT Hacking Medicine",
    quando: "Setembro de 2025",
    texto:
      "Participei da primeira edição brasileira do hackathon do MIT, com o Einstein e a Eretz.bio, criando soluções de saúde em um time de várias áreas.",
    foto: fotoMit,
    descricao: "Luana com o time do MIT Hacking Medicine",
    foco: "50% 6%",
    link: "https://www.eretz.bio/mit-einstein/",
  },
];

export const RECADOS = [
  "Tenho uma ideia e quero saber quanto custa.",
  "Preciso melhorar um site que já existe.",
];
export const CONTATOS = [
  { nome: "LinkedIn", valor: "luana-boliveira", link: "https://www.linkedin.com/in/luana-boliveira" },
  { nome: "GitHub", valor: "Lu-baptist", link: "https://github.com/Lu-baptist" },
  { nome: "Instagram", valor: "@lu_baptist", link: "https://www.instagram.com/lu_baptist/" },
  { nome: "WhatsApp", valor: "(11) 97288-6875", link: linkWhatsApp("Oi, Luana!") },
];
