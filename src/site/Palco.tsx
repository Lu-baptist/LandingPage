import { useEffect, useRef, type CSSProperties, type MouseEvent, type ReactNode, type TouchEvent } from "react";
import { Seta } from "./cenas";
import { SECOES } from "./conteudo";
import { Gancho, LARANJA, Letra, L_NO_O } from "./letras";
import { BOLSO, LARG, MESA, Motor } from "./motor";

const FIO = "#8A8FA0";
const ORCAMENTO = SECOES.findIndex((s) => s.endereco === "orcamento");

// Metal do braço: claro em cima, escuro embaixo, com um fio de luz na borda.
const Metais = () => (
  <defs>
    <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#5A5F70" /><stop offset=".35" stopColor="#2E313C" /><stop offset="1" stopColor="#15161B" />
    </linearGradient>
    <linearGradient id="borda" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#D5D8E2" stopOpacity={0.9} /><stop offset="1" stopColor="#737887" stopOpacity={0.35} />
    </linearGradient>
    <radialGradient id="disco" cx=".36" cy=".26" r=".85">
      <stop offset="0" stopColor="#6A7083" /><stop offset=".5" stopColor="#2B2E38" /><stop offset="1" stopColor="#121318" />
    </radialGradient>
    <radialGradient id="brasa">
      <stop offset="0" stopColor="#FFD9C9" /><stop offset=".35" stopColor={LARANJA} /><stop offset="1" stopColor={LARANJA} stopOpacity={0} />
    </radialGradient>
    <linearGradient id="dedo" x1="0" x2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#9A9EAC" /></linearGradient>
  </defs>
);

function Elo({ marca, a, b, e }: { marca: string; a: number; b: number; e: number }) {
  const L = 230;
  const forma = `M0 ${-a}C${L * 0.32} ${-a * 1.1} ${L * 0.62} ${-b} ${L} ${-b}V${b}C${L * 0.66} ${b} ${L * 0.36} ${a * 1.05} 0 ${a}Z`;
  const eixo = `M${L * 0.17} 0H${L * 0.87}`;
  return (
    <g data-a={marca}>
      <g transform={`scale(${e})`}>
      <path d={forma} fill="url(#metal)" stroke="url(#borda)" strokeWidth={1.2} />
      <path d={eixo} stroke="#0B0C0F" strokeWidth={9} strokeLinecap="round" />
      <path d={eixo} stroke={LARANJA} strokeOpacity={0.22} strokeWidth={6} strokeLinecap="round" />
      <path data-a={`${marca}luz`} d={eixo} stroke={LARANJA} strokeWidth={2} strokeLinecap="round" strokeDasharray="10 14" />
      </g>
    </g>
  );
}

const Junta = ({ r }: { r: number }) => (
  <>
    <circle r={r} fill="url(#disco)" stroke="url(#borda)" strokeWidth={1.2} />
    <circle r={r * 0.56} fill="#0D0E12" />
    <circle r={r * 0.4} fill="none" stroke={LARANJA} strokeWidth={1.3} />
    <circle r={r * 0.42} fill="url(#brasa)" />
  </>
);

function Braco({ e }: { e: number }) {
  const peca = { fill: "url(#metal)", stroke: "url(#borda)", strokeWidth: 1.2 };
  return (
    <g data-a="braco">
      <g data-a="carro">
        <rect data-a="haste" x={-5 * e} y={4} width={10 * e} height={0} {...peca} />
        <g transform={`scale(${e})`}>
        <rect x={-70} y={4} width={140} height={34} rx={9} {...peca} />
        {[LARANJA, "#F3F2EF", "#9FE3B4"].map((c, i) => <circle key={i} cx={-54 + i * 11} cy={21} r={2.4} fill={c} />)}
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${22 + i * 8} 15V27`} stroke="#0B0C0F" strokeWidth={2.4} strokeLinecap="round" />)}
        </g>
      </g>
      <Elo marca="elo1" a={17} b={12} e={e} />
      <Elo marca="elo2" a={14} b={9} e={e} />
      <g data-a="ombro"><Junta r={24 * e} /></g>
      <g data-a="cotovelo"><Junta r={19 * e} /></g>
      <g data-a="garra">
        <g transform={`scale(${0.8 * e})`}>
          <path d="M-6 0H6V50H-6Z" {...peca} />
          <path d="M-14 42H14V64H-14Z" {...peca} />
          <rect x={-28} y={66} width={56} height={11} rx={4} {...peca} />
          <circle cy={53} r={11} fill="url(#brasa)" opacity={0.9} />
          <path data-a="dedo1" d="M-24 77H-15V104L-11 112V134H-17L-24 115Z" fill="url(#dedo)" />
          <path data-a="dedo2" d="M24 77H15V104L11 112V134H17L24 115Z" fill="url(#dedo)" />
          <Junta r={17} />
        </g>
      </g>
    </g>
  );
}

/** A palavra OLIVEIRA é o menu e o braço robótico leva as letras. No celular ("cel") o palco fica em pé. */
export function Palco({ cel, aberta, tela, cor, escala, folga, ir, aoMostrar, cena }: {
  cel: boolean;
  aberta: number;
  tela: number;
  cor: string;
  escala: number;
  folga: number;
  ir: (i: number) => void;
  aoMostrar: (i: number) => void;
  cena: (i: number) => ReactNode;
}) {
  const quadro = useRef<HTMLDivElement>(null);
  const motor = useRef<Motor | null>(null);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  const anterior = useRef(aberta);
  const toque = useRef<{ x: number; y: number } | null>(null);
  const geo = cel ? BOLSO : MESA;
  const BARRA = geo.barra;

  useEffect(() => {
    const m = new Motor(quadro.current!, aoMostrar, aberta, folga, geo);
    motor.current = m;
    return () => m.parar();
  }, []);
  useEffect(() => {
    motor.current?.abrir(aberta);
    if (aberta < 0 && anterior.current >= 0) links.current[anterior.current]?.focus({ preventScroll: true });
    if (aberta < 0) motor.current?.passar(-1);
    anterior.current = aberta;
  }, [aberta]);
  useEffect(() => motor.current?.trocarTela(tela, cor), [tela, cor]);
  useEffect(() => motor.current?.ajustar(folga), [folga]);

  const clicar = (e: MouseEvent, i: number) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    ir(i === aberta ? -1 : i);
  };
  const emCasa = aberta < 0;
  const areas = `0 0 ${geo.w} ${geo.h}`;
  // no celular, arrastar para o lado passa para a letra vizinha
  const soltar = (e: TouchEvent) => {
    const t = toque.current;
    toque.current = null;
    if (!cel || !t || aberta < 0) return;
    const dx = e.changedTouches[0].clientX - t.x;
    const dy = e.changedTouches[0].clientY - t.y;
    const proxima = aberta - Math.sign(dx);
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 2 && SECOES[proxima]) ir(proxima);
  };
  let xLuana = 94;

  return (
    <div
      className={`palco ${cel ? "bolso" : "mesa-grande"} ${emCasa ? "em-casa" : ""}`}
      style={{ "--s": escala, "--folga": `${folga}px`, "--desce": `${folga * geo.desce}px`, "--cor": aberta === 0 ? cor : LARANJA } as CSSProperties}
      onPointerDown={() => motor.current?.pular()}
      onTouchStart={(e) => {
        const livre = !(e.target as HTMLElement).closest("textarea");
        toque.current = livre ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
      }}
      onTouchEnd={soltar}
      onPointerMove={(e) => {
        if (e.pointerType === "touch") return;
        const r = quadro.current!.getBoundingClientRect();
        motor.current?.mover({ x: (e.clientX - r.left) / escala, y: (e.clientY - r.top) / escala });
      }}
      onPointerLeave={() => motor.current?.mover(null)}
    >
      <div className="quadro" ref={quadro}>
        <div className="brilho" />
        <div data-a="luz" className="luz" />
        <div className="barra vidro" style={{ left: BARRA.x - BARRA.baixo * 0.58, width: BARRA.w + BARRA.baixo * 1.16, bottom: BARRA.baixo, height: BARRA.h }}>
          {aberta >= 0 && <i style={{ left: BARRA.casas[aberta].x + BARRA.casas[aberta].w / 2 + BARRA.baixo * 0.58 }} />}
        </div>
        <svg className="desenho" viewBox={areas} aria-hidden="true">
          <defs><clipPath id="abertura"><path data-a="mascara" d="M0 0H1440V1400H0Z" /></clipPath></defs>
          <g data-a="luana" color={LARANJA}>
            {["U", "A", "N", "A"].map((l, i) => {
              const x = xLuana;
              xLuana += (l === "A" ? 108 : 106) + 15;
              return <g key={i} transform={`translate(${x} 0)`}><Letra letra={l} marca={`u${i}`} /></g>;
            })}
          </g>
          {SECOES.map((s, i) => (
            <g key={i} data-a={`n${i}`} className="letra">
              {i === 0 ? <><Gancho marca="gancho" /><path data-a="L0" d={L_NO_O} fill={LARANJA} opacity={0} /></> : <Letra letra={s.letra} marca={`w${i}`} />}
            </g>
          ))}
          <g clipPath="url(#abertura)"><path data-a="L" fill={LARANJA} /></g>
        </svg>
        <div data-a="penumbra" className="penumbra" />
        <svg className="desenho" viewBox={areas} aria-hidden="true">
          <Metais />
          <path d="M-2000 14H3440M-2000 21H3440" stroke={FIO} strokeOpacity={0.45} />
          <path d="M-2000 17.5H3440" stroke={FIO} strokeOpacity={0.35} strokeWidth={3} strokeDasharray="1.5 22" />
          <Braco e={geo.braco} />
        </svg>

        <header className="topo">
          <a href="/" onClick={(e) => { e.preventDefault(); if (!emCasa) ir(-1); }}>
            <h1>Luana Oliveira<span>Desenvolvedora fullstack e designer UI/UX</span></h1>
          </a>
          {aberta !== ORCAMENTO && (
            <a className="pilula vidro" href="#orcamento" onClick={(e) => { e.preventDefault(); ir(ORCAMENTO); }}>Pedir orçamento <Seta /></a>
          )}
        </header>

        <nav aria-label="Seções">
          {SECOES.map((s, i) => (
            <a
              key={i}
              ref={(e) => { links.current[i] = e; }}
              href={`#${s.endereco}`}
              aria-label={`${s.frase}. ${s.apoio}`}
              aria-current={aberta === i ? "page" : undefined}
              className="letra-link"
              style={
                emCasa
                  ? { left: geo.letras[i].x - 8, top: `calc(${geo.letras[i].y - 8}px + var(--desce))`, width: LARG[i] * geo.letras[i].k + 16, height: 100 * geo.letras[i].k + 16 }
                  : { left: BARRA.x + BARRA.casas[i].x, bottom: BARRA.baixo, width: BARRA.casas[i].w, height: BARRA.h }
              }
              onClick={(e) => clicar(e, i)}
              onPointerEnter={() => motor.current?.passar(i)}
              onPointerLeave={() => motor.current?.passar(-1)}
              onFocus={(e) => e.currentTarget.matches(":focus-visible") && motor.current?.passar(i)}
              onBlur={() => motor.current?.passar(-1)}
            />
          ))}
        </nav>
        <span data-a="dica" className="dica" aria-hidden="true" />

        <div data-a="frase" className="frase" aria-hidden="true">
          <div><p data-a="linha"><b data-a="inicial" /><span data-a="resto" /></p></div>
          <p data-a="apoio" className="apoio" />
        </div>

        {SECOES.map((s, i) => (
          <section key={i} data-pagina={i} className="pagina" aria-label={s.frase}>{cena(i)}</section>
        ))}
        {!emCasa && <button type="button" className="devolver" onClick={() => ir(-1)}>{cel ? <><Seta para="volta" /><span className="so-leitor">Voltar ao início</span></> : "Devolver a letra"}</button>}
      </div>
    </div>
  );
}
