// Movimento do palco: abertura, braço robótico e letras que viram título.
// Trabalha direto no DOM, pelos atributos data-a, para não passar pelo React a cada quadro.

import { LARANJA, larguraDe } from "./letras";
import { SECOES } from "./conteudo";

export const LETRAS = SECOES.map((s) => s.letra);
const ESPACO: Record<string, number> = { L: 14, I: 15, V: 8, E: 17, R: 12, A: 0 };
export const LARG = LETRAS.map(larguraDe);
const LARG_LUANA = 94 + 106 + 15 + 108 + 15 + 106 + 15 + 108;
const PEGA = [62, 9, 9, 13, 9, 9, 9, 99]; // onde a garra segura cada letra
const GRAFITE = "#2A2D37";
const CORES = ["#F8BC14", LARANJA, LARANJA, "#3A3E4B", "#1F222A", LARANJA, GRAFITE, LARANJA]; // a primeira muda com o projeto

type Lugar = { x: number; y: number; k: number };
type Geometria = {
  w: number;
  h: number; // a altura que sobra na tela vira "folga", e "desce" diz quanto dela empurra o palco
  desce: number;
  braco: number; // escala do braço
  letras: Lugar[]; // a palavra na tela inicial
  luana: Lugar;
  passo: number; // tamanho dos movimentos da garra na abertura
  corDoE: string;
  gigantes: Lugar[]; // a letra escolhida, atrás do objeto da seção
  barra: { x: number; w: number; h: number; baixo: number; k: number; casas: { x: number; w: number }[] };
  repouso: { x: number; y: number };
  trilho: (x: number) => number; // onde o carro fica quando a garra está em x
  trilhoAberto: (x: number) => number;
  fraseSegue: boolean; // a frase acompanha a letra
};

/** Letras de uma linha da palavra, da letra "de" até antes da letra "ate". */
const linha = (de: number, ate: number, x: number, y: number, k: number): Lugar[] => {
  let dx = 0;
  return LETRAS.slice(de, ate).map((l, n) => {
    const lugar = { x: x + dx * k, y, k };
    dx += LARG[de + n] + (l === "O" ? 15 : ESPACO[l]);
    return lugar;
  });
};
const barra = (w: number, h: number, baixo: number, k: number, minimo: number, sobra: number) => {
  const larguras = LARG.map((l) => Math.max(minimo, l * k + sobra));
  const total = larguras.reduce((a, b) => a + b, 0);
  return { x: (w - total) / 2, w: total, h, baixo, k, casas: larguras.map((c, i) => ({ x: larguras.slice(0, i).reduce((a, b) => a + b, 0), w: c })) };
};
const luana = (w: number, y: number, k: number) => ({ x: w / 2 - (LARG_LUANA * k) / 2, y, k });

const K = 920 / 744;
const TOPO = 178;
const GIGANTES: Lugar[] = [5, 5, 5, 3.9, 4.1, 5, 4.5, 5].map((k, i) => ({ x: i === 1 ? 500 : 720 - (LARG[i] * k) / 2, y: TOPO, k }));

export const MESA: Geometria = {
  w: 1440,
  h: 820,
  desce: 0.42,
  braco: 1,
  letras: linha(0, 8, 260, 350, K),
  luana: luana(1440, 210, K),
  passo: 1,
  corDoE: CORES[4],
  gigantes: GIGANTES,
  barra: barra(1440, 56, 24, 0.27, 46, 20),
  repouso: { x: 750, y: 272 },
  trilho: (x) => (x < 780 ? x * 0.8 + 330 : 954 + (x - 780) * 0.1),
  trilhoAberto: (x) => Math.min(x + 400, 1100),
  fraseSegue: true,
};

/** No celular a palavra vira um pôster de três linhas, e os objetos têm metade do tamanho. */
export const BOLSO: Geometria = {
  w: 390,
  h: 660,
  desce: 0.45,
  braco: 0.5,
  letras: [...linha(0, 3, 24, 150, 1.16), ...linha(3, 6, 24, 278, 1.16), ...linha(6, 8, 24, 406, 1.16)],
  luana: luana(390, 76, 0.6),
  passo: 0.5,
  corDoE: LARANJA,
  gigantes: GIGANTES.map((g) => ({ x: 195 + (g.x - 720) / 2, y: 104, k: g.k / 2 })).map((g, i) => {
    if (i === 0) return { x: 195 - (LARG[0] * 2.3) / 2, y: 104, k: 2.3 };
    if (i === 4) return { x: 70, y: 104, k: 0.96 }; // na FIAP a letra fica ao lado, e os anos ocupam a tela
    return i === 5 ? { x: 195 - (LARG[5] * 1.5) / 2, y: 104, k: 1.5 } : g; // menor, para os dois grupos caberem com folga
  }),
  barra: barra(390, 52, 14, 0.23, 42, 12),
  repouso: { x: 250, y: 122 },
  trilho: (x) => 235 + (x - 195) * 0.5,
  trilhoAberto: (x) => Math.min(x + 220, 366),
  fraseSegue: false,
};
const OMBRO = 50; // altura do trilho até o ombro do braço
const PUNHO = 96; // do punho até a ponta da garra
const ELO = 230;
const FIM = 6.5;
const CLARO = "#F3F2EF";

const trecho = (t: number, a: number, b: number) => Math.max(0, Math.min(1, (t - a) / (b - a)));
const suave = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const chega = (x: number) => 1 - Math.pow(1 - x, 3);
const mix = (a: number, b: number, x: number) => a + (b - a) * x;

// L de Luana (m = 0) até o L dentro do O (m = 1)
const L0 = [0, 0, 18, 0, 18, 82, 18, 82, 18, 82, 80, 82, 80, 100, 0, 100, 0, 100, 0, 100, 0, 100];
const L1 = [0, 39.6, 18.2, 33.6, 18, 79, 18, 82, 21, 82, 84.6, 82, 90.6, 99.4, 21, 100, 9.4, 100, 0, 90.6, 0, 79];
const tracoL = (m: number) => {
  const p = L0.map((v, i) => mix(v, L1[i], m).toFixed(2));
  return `M${p[0]} ${p[1]}L${p[2]} ${p[3]}L${p[4]} ${p[5]}Q${p[6]} ${p[7]} ${p[8]} ${p[9]}L${p[10]} ${p[11]}L${p[12]} ${p[13]}L${p[14]} ${p[15]}C${p[16]} ${p[17]} ${p[18]} ${p[19]} ${p[20]} ${p[21]}Z`;
};

type Fase = "" | "ir" | "pegar" | "levar";

export class Motor {
  private q: Record<string, SVGElement & HTMLElement> = {};
  private paginas: HTMLElement[];
  private telas: HTMLElement[];
  private menosMovimento = matchMedia("(prefers-reduced-motion: reduce)");
  private quadro = 0;
  private antes = 0;
  private t = 0;
  private pronto = false;
  private aberta = -1;
  private movendo = -1;
  private fase: Fase = "";
  private relogio = 0;
  private corProjeto = CORES[0];
  private sobre = -1;
  private mouse: { x: number; y: number } | null = null;
  private parado = 0;
  private garra: { x: number; y: number; vao: number };
  private ultima = { x: 0, y: 0 };
  private fluxo = 0;
  private repouso = 0;
  private altura = 0; // quanto o braço subiu para fora da tela
  private painel = false;
  private telaAtual = -1;
  private tela = 0; // 0 a 4 = projeto; 5 = Snack visto por quem vende
  private visivel = 0;
  private fraseAtual = -2;
  private letras: Lugar[];

  constructor(
    private raiz: HTMLElement,
    private aoMostrar: (secao: number) => void,
    inicial: number,
    private folga: number,
    private geo: Geometria,
  ) {
    this.garra = { ...geo.repouso, vao: 9 };
    raiz.querySelectorAll<SVGElement & HTMLElement>("[data-a]").forEach((e) => (this.q[e.dataset.a!] = e));
    this.paginas = [...raiz.querySelectorAll<HTMLElement>("[data-pagina]")];
    this.telas = [...raiz.querySelectorAll<HTMLElement>("[data-tela]")];
    this.letras = LETRAS.map((_, i) => this.emCasa(i));
    if (inicial >= 0 || this.menosMovimento.matches) this.pular();
    if (inicial >= 0) {
      this.aberta = inicial;
      this.letras = this.letras.map((_, i) => ({ ...this.lugar(i) }));
      this.mostrar(true);
    }
    this.acordar();
  }

  parar() {
    cancelAnimationFrame(this.quadro);
  }

  // ---- o que a página avisa
  abrir(i: number) {
    if (i === this.aberta) return;
    this.pular();
    this.movendo = i >= 0 ? i : this.aberta;
    this.aberta = i;
    this.fase = "ir";
    this.relogio = 0;
    this.sobre = -1;
    this.mostrar(false);
    this.acordar();
  }
  passar(i: number) {
    this.sobre = i;
    this.acordar();
  }
  mover(p: { x: number; y: number } | null) {
    this.mouse = p;
    this.parado = 0;
    this.acordar();
  }
  trocarTela(i: number, cor: string) {
    this.tela = i;
    this.corProjeto = cor;
    this.acordar();
  }
  ajustar(folga: number) {
    this.folga = folga;
    this.acordar();
  }
  private get desce() {
    return this.folga * this.geo.desce;
  }
  private emCasa(i: number): Lugar {
    const l = this.geo.letras[i];
    return { ...l, y: l.y + this.desce };
  }
  pular() {
    if (this.pronto) return;
    this.t = FIM;
    this.abertura(FIM);
    this.pronto = true;
  }

  // ---- relógio
  private acordar() {
    if (this.quadro) return;
    this.antes = 0;
    this.quadro = requestAnimationFrame(this.tique);
  }
  private tique = (agora: number) => {
    this.quadro = 0;
    const dt = this.antes ? Math.min(0.05, (agora - this.antes) / 1000) : 0.016;
    this.antes = agora;
    let segue = true;
    if (!this.pronto) {
      this.t += dt;
      this.abertura(Math.min(FIM, this.t));
      this.pronto = this.t >= FIM;
    } else segue = this.passo(dt);
    if (segue) this.quadro = requestAnimationFrame(this.tique);
  };
  private por(nome: string, atributo: string, valor: string | number) {
    this.q[nome].setAttribute(atributo, String(valor));
  }

  // ---- abertura: LUANA apaga, sobra o L, o braço encaixa em OLIVEIRA
  private abertura(t: number) {
    const { luana, repouso, passo } = this.geo;
    const o = this.emCasa(0);
    const yl = luana.y + this.desce;
    for (let i = 0; i < 4; i++) {
      this.por(`u${i}`, "transform", `translate(0 ${(130 * (1 - chega(trecho(t, 0.2 + i * 0.08, 0.8 + i * 0.08)))).toFixed(2)})`);
      this.por(`u${i}`, "opacity", t < 0.15 ? 0 : (1 - trecho(t, 1.5 + (3 - i) * 0.15, 1.72 + (3 - i) * 0.15)).toFixed(3));
    }
    this.por("luana", "transform", `translate(${luana.x} ${yl}) scale(${luana.k})`);
    this.letras.forEach((l, i) => this.por(`n${i}`, "transform", `translate(${l.x} ${l.y}) scale(${l.k})`));
    this.por("gancho", "stroke-dashoffset", (100 * (1 - suave(trecho(t, 2.1, 2.9)))).toFixed(2));
    for (let i = 1; i < 8; i++)
      this.por(`w${i}`, "transform", `translate(0 ${(130 * (1 - chega(trecho(t, 2.13 + i * 0.07, 2.83 + i * 0.07)))).toFixed(2)})`);

    const a = luana.x + 9 * luana.k;
    const b = o.x + 9 * o.k;
    const casa = { x: repouso.x, y: repouso.y + this.desce };
    const caminho = [
      [2.5, casa.x, casa.y], [3.1, a, yl - 40 * passo], [3.35, a, yl + 6], [3.5, a, yl + 6], [3.8, a, yl - 26 * passo],
      [4.6, b, o.y - 10 * passo], [4.95, b, o.y + 6 + 28.3 * o.k], [5.15, b, o.y + 6 + 28.3 * o.k], [5.6, b, o.y - 60 * passo], [FIM, casa.x, casa.y],
    ];
    let [, gx, gy] = caminho[0];
    for (let i = 1; i < caminho.length; i++) {
      if (t <= caminho[i - 1][0]) break;
      const e = suave(trecho(t, caminho[i - 1][0], caminho[i][0]));
      gx = mix(caminho[i - 1][1], caminho[i][1], e);
      gy = mix(caminho[i - 1][2], caminho[i][2], e);
    }
    const m = t > 3.5 ? suave(trecho(t, 3.8, 4.6)) : 0;
    const k = mix(luana.k, o.k, m);
    let { x } = luana;
    let y = yl + 130 * k * (1 - chega(trecho(t, 0.1, 0.7)));
    if (t > 3.45) [x, y] = [gx - 9 * k, gy - 6 - 32 * m * k];
    if (t >= 4.95) [x, y] = [o.x, o.y];
    this.por("mascara", "d", `M0 0H1440V${t < 1 ? yl + 100 * k : 1400}H0Z`);
    this.por("L", "d", tracoL(m));
    this.por("L", "transform", `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${k.toFixed(4)})`);
    this.por("L", "opacity", t >= FIM ? 0 : 1);
    this.por("L0", "opacity", t >= FIM ? 1 : 0);
    this.por("braco", "transform", `translate(0 ${(-620 * (1 - chega(trecho(t, 1.9, 2.7)))).toFixed(1)})`);
    this.textos(trecho(t, 5.4, 6.1));
    this.garra.x = gx;
    this.garra.y = gy;
    this.pose(9 * (1 - trecho(t, 3.35, 3.5) + trecho(t, 5, 5.15)));
  }

  private textos(v: number) {
    this.visivel = v;
    this.q.frase.style.opacity = v.toFixed(3);
  }
  private dizer(i: number) {
    if (this.fraseAtual === i) return;
    this.fraseAtual = i;
    const s = SECOES[i];
    this.q.inicial.textContent = s ? s.frase[0] : "";
    this.q.resto.textContent = s ? s.frase.slice(1) : "Escolha uma letra";
    this.q.apoio.textContent = s ? s.apoio : "Cada uma abre uma parte do meu trabalho";
    if (this.geo.fraseSegue) {
      const { letras } = this.geo;
      const fim = letras[7].x + LARG[7] * letras[7].k - this.q.frase.offsetWidth;
      this.q.frase.style.left = `${Math.round(Math.max(letras[0].x, Math.min(letras[Math.max(0, i)].x, fim)))}px`;
    }
    this.q.linha.classList.remove("sobe");
    void this.q.linha.offsetWidth; // reinicia a animação
    this.q.linha.classList.add("sobe");
  }

  // ---- braço: dois elos resolvidos a partir da posição da garra
  private pose(vao: number) {
    const { x: gx, y: gy } = this.garra;
    const { braco, trilho, trilhoAberto } = this.geo;
    const elo = ELO * braco;
    const wy = gy - PUNHO * braco;
    const ox = mix(trilho(gx), trilhoAberto(gx), this.repouso);
    // se a letra está longe, o ombro desce por uma haste
    const oy = OMBRO * braco + Math.max(0, wy - OMBRO * braco - 1.45 * elo);
    const dx = gx - ox;
    const dy = wy - oy;
    const d = Math.max(12, Math.min(2 * elo - 1, Math.hypot(dx, dy)));
    const h = Math.sqrt(elo * elo - (d * d) / 4);
    const cx = ox + dx / 2 + (h * dy) / d;
    const cy = oy + dy / 2 - (h * dx) / d;
    const grau = (x: number, y: number) => ((Math.atan2(y, x) * 180) / Math.PI).toFixed(2);
    const em = (x: number, y: number) => `translate(${x.toFixed(2)} ${y.toFixed(2)})`;
    this.por("carro", "transform", em(ox, 0));
    this.por("ombro", "transform", em(ox, oy));
    this.por("elo1", "transform", `${em(ox, oy)} rotate(${grau(cx - ox, cy - oy)})`);
    this.por("elo2", "transform", `${em(cx, cy)} rotate(${grau(gx - cx, wy - cy)})`);
    this.por("haste", "height", Math.max(0, oy).toFixed(1));
    this.por("cotovelo", "transform", em(cx, cy));
    this.por("garra", "transform", em(gx, wy));
    this.q.luz.style.transform = this.q.penumbra.style.transform = `translate(${gx.toFixed(1)}px, ${(wy + 60 * braco + this.altura).toFixed(1)}px)`;
    this.fluxo += Math.abs(gx - this.ultima.x) + Math.abs(gy - this.ultima.y);
    this.ultima = { x: gx, y: gy };
    this.por("elo1luz", "stroke-dashoffset", (-this.fluxo / 2).toFixed(1));
    this.por("elo2luz", "stroke-dashoffset", (-this.fluxo / 2).toFixed(1));
    this.por("dedo1", "transform", em(-vao, 0));
    this.por("dedo2", "transform", em(vao, 0));
  }

  // ---- letras como navegação
  private lugar(i: number) {
    if (i === this.aberta) return { ...this.geo.gigantes[i], y: this.geo.gigantes[i].y + this.desce };
    if (this.aberta < 0) return this.emCasa(i);
    const { x, h, baixo, k, casas } = this.geo.barra;
    return { x: x + casas[i].x + (casas[i].w - LARG[i] * k) / 2, y: this.geo.h + this.folga - baixo - h / 2 - 50 * k, k };
  }
  private cor(i: number) {
    return i === 0 ? this.corProjeto : i === 4 ? this.geo.corDoE : CORES[i];
  }
  private mostrar(v: boolean) {
    this.paginas.forEach((p, j) => p.classList.toggle("viva", v && j === this.aberta));
    this.aoMostrar(v ? this.aberta : -1);
  }

  private passo(dt: number) {
    const direto = this.menosMovimento.matches;
    let falta = 0;
    const vai = (de: number, ate: number, ritmo: number) => {
      const v = direto ? ate : de + (ate - de) * (1 - Math.exp(-dt * ritmo));
      falta = Math.max(falta, Math.abs(ate - v));
      return Math.abs(ate - v) < 0.002 ? ate : v;
    };
    const emCasa = this.aberta < 0;

    // sem ninguém mexendo, o braço passeia uma vez pelas letras
    if (emCasa && !this.fase && !direto && this.sobre < 0) {
      this.parado += dt;
      if (this.parado < 19.4) falta = 1;
    } else this.parado = 0;
    const passeio = this.parado > 1.6 && this.parado < 19.2 ? Math.floor((this.parado - 1.6) / 2.2) : -1;
    const foco = this.sobre >= 0 ? this.sobre : passeio;

    // aonde a garra vai
    const g = this.garra;
    const m = this.movendo;
    const letra = m >= 0 ? this.letras[m] : null;
    const { repouso, letras: casa, w, passo: p } = this.geo;
    let alvo = { x: repouso.x, y: repouso.y + this.desce };
    let vao = 9;
    if (letra && this.fase) {
      if (this.fase === "ir") {
        alvo = { x: letra.x + PEGA[m] * letra.k, y: letra.y + 6 };
        if (direto || (Math.hypot(alvo.x - g.x, alvo.y - g.y) < 4 && Math.abs(this.altura) < 4)) {
          this.fase = "pegar";
          this.relogio = 0;
        }
      }
      if (this.fase === "pegar") {
        alvo = { x: letra.x + PEGA[m] * letra.k, y: letra.y + 6 };
        vao = 0;
        this.relogio += dt;
        if (direto || this.relogio > 0.14) this.fase = "levar";
      }
      if (this.fase === "levar") {
        const s = this.lugar(m);
        letra.k = vai(letra.k, s.k, 7);
        alvo = { x: s.x + PEGA[m] * letra.k, y: s.y + 6 };
        vao = 0;
      }
    } else if (!emCasa) {
      // fica segurando a letra gigante ou, nos projetos, o aparelho
      const s = this.lugar(this.aberta);
      alvo = { x: this.aberta ? s.x + PEGA[this.aberta] * s.k : w / 2, y: s.y + (this.aberta ? 4 : -6) };
      vao = 0;
    }
    else if (foco >= 0) alvo = { x: casa[foco].x + PEGA[foco] * casa[foco].k, y: this.emCasa(foco).y - 26 * p };
    else if (this.mouse)
      alvo = { x: Math.max(casa[0].x, Math.min(w - casa[0].x, this.mouse.x)), y: Math.max(200 * p, Math.min(this.emCasa(0).y - 40 * p, this.mouse.y - 30)) };

    const ritmo = this.fase === "levar" ? 6.5 : this.fase ? 10 : 8;
    g.x = vai(g.x, alvo.x, ritmo);
    g.y = vai(g.y, alvo.y, ritmo);
    g.vao = vai(g.vao, vao, 22);

    if (letra && this.fase === "levar") {
      letra.x = g.x - PEGA[m] * letra.k;
      letra.y = g.y - 6;
      const s = this.lugar(m);
      if (direto || Math.hypot(letra.x - s.x, letra.y - s.y) < 1.5) {
        Object.assign(letra, s);
        this.fase = "";
        this.movendo = -1;
        if (this.aberta === m) this.mostrar(true);
      }
    }

    this.letras.forEach((l, i) => {
      const naGarra = i === m && this.fase !== "";
      if (!naGarra) {
        const s = this.lugar(i);
        const sobe = emCasa && !this.fase && foco === i ? -8 : 0;
        const r = 7 - Math.min(3, Math.abs(i - (m < 0 ? i : m)) * 0.45);
        l.x = vai(l.x, s.x, r);
        l.y = vai(l.y, s.y + sobe, sobe ? 14 : r);
        l.k = vai(l.k, s.k, r);
      }
      this.por(`n${i}`, "transform", `translate(${l.x.toFixed(2)} ${l.y.toFixed(2)}) scale(${l.k.toFixed(4)})`);
      this.q[`n${i}`].style.color = this.aberta === i ? this.cor(i) : foco === i || naGarra ? LARANJA : CLARO;
    });

    this.textos(vai(this.visivel, emCasa && !this.fase ? 1 : 0, 9));
    if (emCasa) this.dizer(foco);
    const dica = !emCasa && !this.fase && foco >= 0 && foco !== this.aberta ? SECOES[foco].frase : "";
    if (this.q.dica.textContent !== dica) {
      this.q.dica.textContent = dica;
      if (dica) this.q.dica.style.left = `${this.geo.barra.x + this.geo.barra.casas[foco].x + this.geo.barra.casas[foco].w / 2}px`;
    }

    this.projetor(direto, vai);
    this.pose(g.vao);
    return falta > 0.06 || this.fase !== "";
  }

  // ---- nos projetos, o braço busca e troca a tela; nas outras seções, fica com a letra
  private projetor(direto: boolean, vai: (de: number, ate: number, ritmo: number) => number) {
    const quieto = this.aberta >= 0 && !this.fase;
    const projetos = quieto && this.aberta === 0;
    this.repouso = vai(this.repouso, quieto ? 1 : 0, 6);
    if (!projetos) this.painel = false;
    const trocar = !this.painel || this.telaAtual !== this.tela;
    if (projetos && trocar && (direto || this.altura < -560)) {
      this.painel = true;
      this.telaAtual = this.tela;
      this.telas.forEach((e) => e.classList.toggle("ativa", e.dataset.tela === String(this.tela)));
    }
    const noLugar = this.painel && this.telaAtual === this.tela;
    this.altura = vai(this.altura, !quieto ? 0 : projetos && !noLugar ? -640 : 0, 7);
    if (projetos && this.painel) this.garra.vao = 0;
    this.por("braco", "transform", `translate(0 ${this.altura.toFixed(1)})`);
    this.q.painel.style.opacity = this.painel ? "1" : "0";
    this.q.painel.style.transform = `translateY(${this.altura.toFixed(1)}px)`;
  }
}
