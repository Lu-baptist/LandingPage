// As oito cenas do computador. Todas seguem a mesma grade:
// título e texto à esquerda, objeto no centro (na frente da letra gigante), escolhas à direita.

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import fotoLuana from "../assets/site/luana.jpg";
import logoFiap from "../assets/site/fiap.png";
import marcaSnack from "../assets/site/snack.svg";
import appSnack from "../assets/site/appsnack.jpg";
import painelSnack from "../assets/site/painel.jpg";
import {
  ANOS, CAMADAS, CONTATOS, EMPRESAS, EXTRAS, PERGUNTAS, PREMIOS, PROJETOS, RECADOS, SECOES, TAREFAS, TIPOS, VIRADA, linkWhatsApp,
} from "./conteudo";
import { Barra, CORPOS, DESENHOS, FIO, LARANJA, PECAS, Peca } from "./desenhos";
import { Letra } from "./letras";
import { Marca } from "./marcas";

// ============ peças comuns ============
const ordem = (n: number) => ({ "--n": n }) as CSSProperties;

/** Cada palavra sobe de trás de uma máscara. */
function Titulo({ secao }: { secao: number }) {
  return (
    <h2 className="titulo">
      {SECOES[secao].frase.split(" ").map((palavra, n) => (
        <span key={n} className="mascara">
          <span style={ordem(n)}>{n ? palavra : <><b>{palavra[0]}</b>{palavra.slice(1)}</>}</span>{" "}
        </span>
      ))}
    </h2>
  );
}

/** Texto em cascata, com um trecho grifado a marca-texto. */
function Cascata({ texto, marca }: { texto: string; marca: string }) {
  const [antes, depois] = texto.split(marca).map((t) => t.split(" ").filter(Boolean));
  const colado = !texto.split(marca)[1].startsWith(" ");
  const palavras = (lista: string[], inicio: number) =>
    lista.map((p, n) => <span key={n} className="palavra" style={ordem(inicio + n)}>{p} </span>);
  return (
    <>
      {palavras(antes, 0)}
      <mark style={ordem(antes.length)}>{marca}</mark>
      {!colado && " "}
      {palavras(depois, antes.length + 2)}
    </>
  );
}

function Lista({ rotulo, itens, ativo, abrir }: {
  rotulo: string; itens: readonly { nome: string; nota?: string }[]; ativo: number; abrir: (i: number) => void;
}) {
  return (
    <ul className="lista" aria-label={rotulo}>
      {itens.map((item, i) => (
        <li key={item.nome} style={ordem(i)}>
          <button type="button" aria-pressed={i === ativo} onClick={() => abrir(i)}>
            {item.nome}{item.nota && <span>{item.nota}</span>}
          </button>
        </li>
      ))}
    </ul>
  );
}

const SETAS = { fora: "M4.5 11.5L11.5 4.5M5.5 4.5H11.5V10.5", volta: "M13 8H3.5M7.5 3.8L3.3 8L7.5 12.2" };
export const Seta = ({ para = "fora" }: { para?: keyof typeof SETAS }) => (
  <svg className="seta" viewBox="0 0 16 16" aria-hidden="true">
    <path
      d={SETAS[para]}
      fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"
    />
  </svg>
);
const Fora = ({ href, className, children }: { href: string; className: string; children: ReactNode }) => (
  <a className={className} href={href} target="_blank" rel="noreferrer">{children}</a>
);

// ============ O: o que eu já construí ============
export function Projetos({ aberto, abrir, lado, virar }: {
  aberto: number; abrir: (i: number) => void; lado: number; virar: (l: number) => void;
}) {
  const p = PROJETOS[aberto];
  return (
    <>
      <div className="esq">
        <Titulo secao={0} />
        <div key={aberto} className="ficha">
          {aberto ? <h3>{p.nome}</h3> : <img className="marca-snack" src={marcaSnack} alt="Snack" />}
          <p>{p.texto}</p>
          <p className="nota">{p.tecnologias}</p>
        </div>
        {aberto === 0 && (
          <div className="acoes">
            <div className="chave vidro" role="group" aria-label="Lado do Snack" data-lado={lado}>
              {["Quem pede", "Quem vende"].map((nome, l) => (
                <button key={nome} type="button" aria-pressed={lado === l} onClick={() => virar(l)}>{nome}</button>
              ))}
            </div>
            <Fora className="link" href="https://www.snackapp.com.br/">snackapp.com.br <Seta /></Fora>
          </div>
        )}
      </div>
      <div data-a="painel" className="painel">
        <i className="suporte" />
        <div className="tela" data-tela="0">
          <div className="fone"><img src={appSnack} alt="Cardápio de uma pizzaria no app do Snack" /></div>
        </div>
        <div className="tela" data-tela="5">
          <div className="note">
            <div><img src={painelSnack} alt="Painel da loja no Snack, com o faturamento e os pedidos do dia" /></div>
            <i />
          </div>
        </div>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="tela" data-tela={i}>
            <div className="placa" style={{ "--f": PROJETOS[i].fundo } as CSSProperties}>
              <img src={PROJETOS[i].marca} alt={`Marca do projeto ${PROJETOS[i].nome}`} style={{ width: PROJETOS[i].largura! * 0.78 }} />
            </div>
          </div>
        ))}
      </div>
      <div className="dir">
        <Lista rotulo="Projetos" itens={PROJETOS.map((x) => ({ nome: x.nome, nota: x.ano }))} ativo={aberto} abrir={abrir} />
      </div>
    </>
  );
}

// ============ L: Luana, prazer ============
export function Sobre() {
  const [i, setI] = useState(0);
  return (
    <>
      <div className="esq">
        <Titulo secao={1} />
        <p key={i} className="resposta" aria-live="polite"><Cascata texto={PERGUNTAS[i].resposta} marca={PERGUNTAS[i].marca} /></p>
      </div>
      <img className="retrato" src={fotoLuana} alt="Luana sorrindo, com a medalha do NEXT FIAP" />
      <div className="dir">
        <Lista rotulo="Perguntas" itens={PERGUNTAS.map((p) => ({ nome: p.pergunta }))} ativo={i} abrir={setI} />
      </div>
    </>
  );
}

// ============ I: interfaces, código e dados ============
export function Tecnologias() {
  const [i, setI] = useState(0);
  const plano = (y: number) => `matrix(.866 .42 -.866 .42 270 ${y})`;
  return (
    <>
      <div className="esq">
        <Titulo secao={2} />
        <div key={i} className="ficha">
          <h3>{CAMADAS[i].usa}</h3>
          <p>{CAMADAS[i].onde}</p>
        </div>
      </div>
      <svg className="camadas" viewBox="60 0 420 560" role="img" aria-label="Cinco camadas de um sistema, da interface à automação">
        <defs>
          <linearGradient id="vidro-camada" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#4B5060" stopOpacity={0.85} />
            <stop offset="1" stopColor="#1B1D24" stopOpacity={0.78} />
          </linearGradient>
          <linearGradient id="fio-camada" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#C9CCD6" stopOpacity={0.9} />
            <stop offset="1" stopColor="#737887" stopOpacity={0.25} />
          </linearGradient>
        </defs>
        {CAMADAS.map((c, j) => {
          const y = 34 + j * 74;
          return (
            <g key={c.nome} className={`camada ${j === i ? "on" : j < i ? "acima" : "abaixo"}`} onClick={() => setI(j)}>
              <rect width={230} height={230} rx={14} transform={plano(y + 22)} className="sombra-camada" />
              <rect width={230} height={230} rx={14} transform={plano(y + 7)} fill="#0E0F13" fillOpacity={0.8} />
              <rect width={230} height={230} rx={14} transform={plano(y)} fill="url(#vidro-camada)" stroke="url(#fio-camada)" strokeWidth={1.4} />
              <g className="risco" transform={plano(y)}>{DESENHOS[j]}</g>
            </g>
          );
        }).reverse()}
      </svg>
      <div className="dir">
        <Lista rotulo="Camadas" itens={CAMADAS} ativo={i} abrir={setI} />
      </div>
    </>
  );
}

// ============ V: vim da saúde ============
// O V vira funil: a tarefa manual entra por cima e sai resolvida por baixo.
const CICLO = 7.2;
const entre = (x: number) => Math.max(0, Math.min(1, x));

export function Saude({ ativa }: { ativa: boolean }) {
  const [tarefa, setTarefa] = useState(0);
  const svg = useRef<SVGSVGElement>(null);
  const tempo = useRef(4.4);

  useEffect(() => {
    const antes = svg.current!.querySelectorAll<SVGGElement>("[data-antes]");
    const depois = svg.current!.querySelectorAll<SVGGElement>("[data-depois]");
    const cinta = svg.current!.querySelector(".cinta")!;
    const desenhar = () => {
      for (let k = 0; k < 4; k++) {
        const t = (tempo.current + (k * CICLO) / 4) % CICLO;
        const cai = entre(t / 3.2);
        const lado = [-34, 26, -14, 38][k] * (1 - cai);
        antes[k].setAttribute("transform", `translate(${360 + lado} ${104 + 226 * cai * cai}) rotate(${(lado / 3).toFixed(1)}) scale(${(1.05 - 0.45 * cai).toFixed(3)})`);
        antes[k].setAttribute("opacity", entre(t / 0.5).toFixed(2));
        const sai = entre((t - 3.4) / 0.5);
        const anda = entre((t - 3.9) / 3.3);
        depois[k].setAttribute("transform", `translate(${360 + 300 * anda} ${420 + 80 * sai * sai}) scale(${(0.5 + 0.4 * sai).toFixed(3)})`);
        depois[k].setAttribute("opacity", (t < 3.4 ? 0 : 1 - entre((anda - 0.8) / 0.2)).toFixed(2));
      }
      cinta.setAttribute("stroke-dashoffset", (-tempo.current * 91).toFixed(1));
    };
    desenhar();
    if (!ativa || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    let ultimo = 0;
    const tique = (n: number) => {
      tempo.current += ultimo ? Math.min(0.05, (n - ultimo) / 1000) : 0;
      ultimo = n;
      desenhar();
      id = requestAnimationFrame(tique);
    };
    id = requestAnimationFrame(tique);
    return () => cancelAnimationFrame(id);
  }, [ativa]);

  return (
    <>
      <div className="esq">
        <Titulo secao={3} />
        <p className="resposta">
          {VIRADA.inicio} <span className="virada"><s>{VIRADA.antes}</s> <b>{VIRADA.depois}</b></span> {VIRADA.fim}
        </p>
      </div>
      {/* 720 x 560, com o V ocupando x 141 a 579 e y 58 a 448 */}
      <svg ref={svg} className="funil" viewBox="0 0 720 560" role="img" aria-label={`${TAREFAS[tarefa]}: entra manual e sai automática`}>
        <defs>
          <clipPath id="boca"><path d="M231 58L360 296L489 58V44H231Z" /></clipPath>
          <clipPath id="saida"><path d="M300 449H720V560H300Z" /></clipPath>
          <linearGradient id="esteira" gradientUnits="userSpaceOnUse" x1="280" x2="690" y1="0" y2="0">
            <stop offset="0" stopColor={FIO} stopOpacity={0} />
            <stop offset=".18" stopColor={FIO} />
            <stop offset=".75" stopColor={FIO} />
            <stop offset="1" stopColor={FIO} stopOpacity={0} />
          </linearGradient>
          <linearGradient id="feixe" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={LARANJA} stopOpacity={0.55} />
            <stop offset="1" stopColor={LARANJA} stopOpacity={0} />
          </linearGradient>
        </defs>
        <path d="M352 449H368L392 500H328Z" fill="url(#feixe)" />
        <path d="M280 506H690" stroke="url(#esteira)" strokeWidth={2} />
        <path className="cinta" d="M280 512H690" stroke="url(#esteira)" strokeWidth={4} strokeDasharray="2 12" />
        <g clipPath="url(#boca)">{[0, 1, 2, 3].map((k) => <g key={k} data-antes={k}><Peca tipo={tarefa} feito={false} /></g>)}</g>
        <g clipPath="url(#saida)">{[0, 1, 2, 3].map((k) => <g key={k} data-depois={k}><Peca tipo={tarefa} feito /></g>)}</g>
      </svg>
      <div className="dir">
        <Lista rotulo="Tarefas" itens={TAREFAS.map((nome) => ({ nome }))} ativo={tarefa} abrir={setTarefa} />
      </div>
    </>
  );
}

// ============ E: engenharia na FIAP ============
export function Formacao({ irPara }: { irPara: (secao: number, item: number) => void }) {
  return (
    <>
      <div className="esq">
        <Titulo secao={4} />
        <img className="marca-fiap" src={logoFiap} alt="FIAP" />
        <p>Formada em Engenharia de Software em 2026</p>
      </div>
      <ol className="anos">
        {ANOS.map((a, n) => (
          <li key={a.ano} className={a.blocos.length ? undefined : "vazio"} style={ordem(n)}>
            <span className="ano">{a.ano}</span>
            {a.blocos.map((b, j) => {
              const classe = b.destaque ? "marco forte" : "marco";
              return b.abre ? (
                <button key={b.nome} type="button" className={`${classe} vidro`} style={ordem(n + j)} onClick={() => irPara(...b.abre!)}>
                  {b.nome}<Seta />
                </button>
              ) : (
                <span key={b.nome} className={classe} style={ordem(n + j)}>{b.nome}</span>
              );
            })}
          </li>
        ))}
      </ol>
      <div className="empresas">
        <h3>Na graduação, criei projetos em parceria com</h3>
        <ul>
          {EMPRESAS.map((e, n) => (
            <li key={e.nome} style={ordem(n)}><img src={e.logo} alt={e.nome} style={{ width: e.largura * 0.8 }} /></li>
          ))}
        </ul>
      </div>
    </>
  );
}

// ============ I: imagine o seu projeto ============
export function Orcamento() {
  const [tipo, setTipo] = useState(0);
  const [extras, setExtras] = useState<number[]>([0]);
  const nomes = extras.map((e) => EXTRAS[e].frase);
  const com = nomes.length > 1 ? `${nomes.slice(0, -1).join(", ")} e ${nomes.at(-1)}` : nomes[0];
  const frase = TIPOS[tipo].frase;
  const pedido = `Oi, Luana! Quero ${frase}${com ? ` com ${com}` : ""}.`;
  const marcar = (i: number) => setExtras((v) => (v.includes(i) ? v.filter((e) => e !== i) : [...v, i].sort()));
  return (
    <>
      <div className="esq">
        <Titulo secao={5} />
        <div className="grupo" role="group" aria-label="Eu quero, escolha um">
          <h3>Eu quero <span>escolha um</span></h3>
          <div className="chips">
          {TIPOS.map((t, i) => <button key={t.botao} type="button" className="chip vidro" aria-pressed={i === tipo} onClick={() => setTipo(i)}>{t.botao}</button>)}
          </div>
        </div>
        <div className="grupo" role="group" aria-label="Que tenha, marque quantos quiser">
          <h3>Que tenha <span>marque quantos quiser</span></h3>
          <div className="chips">
          {EXTRAS.map((e, i) => <button key={e.botao} type="button" className="chip extra" aria-pressed={extras.includes(i)} onClick={() => marcar(i)}><svg viewBox="0 0 12 12" aria-hidden="true"><path d={extras.includes(i) ? "M2 6.4L4.8 9.2L10 3.2" : "M6 2V10M2 6H10"} /></svg>{e.botao}</button>)}
          </div>
        </div>
      </div>
      <div className="mesa">
        <div className={tipo === 2 || tipo === 3 ? "esboco em-pe" : "esboco"} role="img" aria-label="Esboço do projeto que você está montando">
          <div className="topo-esboco"><Barra w="44px" h={8} c={LARANJA} /><i /><Barra w="30px" h={5} c="#8A8FA0" /><Barra w="30px" h={5} c="#8A8FA0" /></div>
          <div key={tipo} className="corpo-esboco">{CORPOS[tipo]}</div>
          <div className="pecas">
            {extras.map((i) => <div key={i} className="peca"><svg viewBox="0 0 200 96" aria-hidden="true">{PECAS[i]}</svg></div>)}
          </div>
        </div>
      </div>
      <div className="dir">
        <p className="pedido" aria-live="polite">Oi, Luana! Quero <b>{frase}</b>{com && <> com <b>{com}</b></>}.</p>
        <Fora className="principal" href={linkWhatsApp(pedido)}><Marca nome="WhatsApp" /> Pedir no WhatsApp</Fora>
      </div>
    </>
  );
}

// ============ R: rendeu prêmio ============
// A foto fica apagada e só acende dentro do R. Com o mouse em cima, acende inteira.
export function Premios({ aberto, abrir }: { aberto: number; abrir: (i: number) => void }) {
  const p = PREMIOS[aberto];
  const foto = { src: p.foto, alt: "", style: { objectPosition: p.foco } };
  return (
    <>
      <div className="esq">
        <Titulo secao={6} />
        <div key={aberto} className="ficha">
          <p>{p.texto}</p>
          <Fora className="link" href={p.link}>{p.quando} <Seta /></Fora>
        </div>
      </div>
      <figure className="foto" tabIndex={0} role="img" aria-label={p.descricao}>
        <svg width="0" height="0" aria-hidden="true">
          <mask id="foto-no-r" maskUnits="userSpaceOnUse" x="0" y="0" width="660" height="450">
            <g transform="translate(100.5 0) scale(4.5)" color="#fff"><Letra letra="R" /></g>
          </mask>
        </svg>
        <img className="apagada" {...foto} />
        <img className="no-r" {...foto} />
        <img className="inteira" {...foto} />
      </figure>
      <div className="dir">
        <Lista rotulo="Prêmios" itens={PREMIOS.map((x) => ({ nome: x.nome }))} ativo={aberto} abrir={abrir} />
      </div>
    </>
  );
}

// ============ A: agora é com você ============
export function Contato() {
  const [recado, setRecado] = useState(RECADOS[0]);
  return (
    <>
      <div className="esq">
        <Titulo secao={7} />
        <p>Me conta em uma frase o que você precisa. A mensagem já chega pronta no meu WhatsApp.</p>
      </div>
      <div className="recado">
        <div className="escrever vidro">
          <label className="so-leitor" htmlFor="recado">Sua mensagem</label>
          <textarea id="recado" value={recado} onChange={(e) => setRecado(e.target.value)} />
          <Fora className="principal" href={linkWhatsApp(`Oi, Luana! ${recado.trim()}`)}><Marca nome="WhatsApp" /> Enviar no WhatsApp</Fora>
        </div>
        <div className="sugestoes">
          {RECADOS.map((r) => <button key={r} type="button" className="chip vidro" aria-pressed={r === recado} onClick={() => setRecado(r)}>{r}</button>)}
        </div>
      </div>
      <ul className="dir lista redes">
        {CONTATOS.map((c, n) => (
          <li key={c.nome} style={ordem(n)}>
            <a href={c.link} target="_blank" rel="noreferrer"><Marca nome={c.nome} />{c.valor}<span>{c.nome}</span></a>
          </li>
        ))}
      </ul>
    </>
  );
}
