// Desenhos usados nas cenas do computador e do celular.

export const CLARO = "#E9E8E4";
export const MEDIO = "#8A8FA0";
export const ESCURO = "#17181C";
export const LARANJA = "#FF5A2A";
export const PECA = "#262932";
export const FUNDO = "#191B21";
export const FIO = "#737887";

export const Ret = ({ x, y, w, h, c }: { x: number; y: number; w: number; h: number; c: string }) => (
  <rect x={x} y={y} width={w} height={h} fill={c} />
);

export const DESENHOS = [
  <>
    <Ret x={14} y={14} w={202} h={22} c={CLARO} /><Ret x={14} y={48} w={94} h={118} c={LARANJA} />
    <Ret x={120} y={48} w={96} h={12} c={CLARO} /><Ret x={120} y={70} w={96} h={8} c={MEDIO} />
    <Ret x={120} y={86} w={70} h={8} c={MEDIO} /><Ret x={120} y={112} w={96} h={54} c={MEDIO} />
    {[14, 85, 156].map((x) => <Ret key={x} x={x} y={180} w={60} h={36} c={MEDIO} />)}
  </>,
  <>
    {[14, 86, 158].map((x, i) => (
      <g key={x}>
        <Ret x={x} y={30} w={58} h={170} c={i === 1 ? LARANJA : MEDIO} /><Ret x={x + 6} y={42} w={46} h={60} c={ESCURO} />
        <Ret x={x + 6} y={110} w={46} h={10} c={CLARO} /><Ret x={x + 6} y={128} w={30} h={8} c={CLARO} />
      </g>
    ))}
  </>,
  <>
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <Ret x={20} y={20 + i * 50} w={190} h={36} c={i === 1 ? LARANJA : MEDIO} />
        <Ret x={30} y={32 + i * 50} w={60} h={12} c={ESCURO} /><Ret x={180} y={32 + i * 50} w={18} h={12} c={CLARO} />
      </g>
    ))}
  </>,
  <>
    {[0, 1, 2, 3, 4].flatMap((l) => [0, 1, 2, 3].map((c) => (
      <Ret key={`${l}${c}`} x={16 + c * 50} y={18 + l * 40} w={44} h={32} c={l === 0 ? CLARO : l === 2 && c < 3 ? LARANJA : MEDIO} />
    )))}
  </>,
  <>
    <path d="M50 60H180V115H50V175H180" fill="none" stroke={CLARO} strokeWidth={7} />
    {[[50, 60], [180, 60], [180, 115], [50, 115], [50, 175]].map(([x, y]) => <Ret key={`${x}${y}`} x={x - 19} y={y - 17} w={38} h={34} c={MEDIO} />)}
    <Ret x={158} y={154} w={46} h={42} c={LARANJA} />
  </>,
];

export function Peca({ tipo, feito }: { tipo: number; feito: boolean }) {
  const cor = { fill: feito ? LARANJA : PECA, stroke: feito ? LARANJA : FIO, strokeWidth: 2 };
  const risco = feito ? ESCURO : FIO;
  const ok = (t: string) => feito && <path d="M-11 0L-3 8L12 -9" transform={t} fill="none" stroke={ESCURO} strokeWidth={5} />;
  if (tipo === 0)
    return <><path d="M-38 -56H38V0H-38Z" {...cor} /><path d="M-38 -40H38M-12 -56V-40M12 -56V-40" stroke={risco} strokeWidth={2} />{ok("translate(0 -20) scale(.85)")}</>;
  if (tipo === 1)
    return <><path d="M-26 -72H14L28 -58V0H-26Z" {...cor} /><path d="M-14 -54H8M-14 -42H16" stroke={risco} strokeWidth={3} />{ok("translate(1 -18) scale(.9)")}</>;
  return <><path d="M-40 -52H40V-10H-10L-24 0V-10H-40Z" {...cor} />{!feito && <path d="M-24 -36H24M-24 -25H8" stroke={risco} strokeWidth={3} />}{ok("translate(0 -31)")}</>;
}

export const Barra = ({ w, h, c }: { w: string; h: number; c: string }) => <div style={{ width: w, height: h, background: c, borderRadius: 3, flex: "none" }} />;
export const CORPOS = [
  <div className="esb linha"><div className="esb coluna centro"><Barra w="100%" h={18} c={CLARO} /><Barra w="80%" h={18} c={CLARO} /><Barra w="60%" h={9} c={MEDIO} /><Barra w="84px" h={24} c={LARANJA} /></div><div className="esb foto" /></div>,
  <div className="esb linha">{[0, 1, 2, 3].map((i) => <div key={i} className="esb coluna"><div className="esb foto" style={{ background: i === 1 ? LARANJA : MEDIO }} /><Barra w="90%" h={9} c={CLARO} /><Barra w="50%" h={9} c={LARANJA} /></div>)}</div>,
  <div className="esb coluna espalha">{[0, 1, 2].map((i) => <div key={i} className="prato"><Barra w="40px" h={38} c={i ? MEDIO : LARANJA} /><div className="esb coluna centro"><Barra w="80%" h={9} c={CLARO} /><Barra w="50%" h={7} c={MEDIO} /></div><Barra w="28px" h={9} c={LARANJA} /></div>)}</div>,
  <div className="esb coluna"><Barra w="70%" h={16} c={CLARO} /><div className="esb foto" style={{ background: LARANJA }} /><div className="prato"><Barra w="30%" h={26} c={MEDIO} /><Barra w="30%" h={26} c={MEDIO} /><Barra w="30%" h={26} c={MEDIO} /></div></div>,
  <div className="esb linha"><div className="lateral" /><div className="esb coluna espalha">{[0, 1, 2, 3, 4].map((i) => <div key={i} className="prato"><Barra w="42%" h={15} c={i ? MEDIO : CLARO} /><Barra w="28%" h={15} c={i ? MEDIO : CLARO} /><Barra w="16%" h={15} c={i === 2 ? LARANJA : i ? MEDIO : CLARO} /></div>)}</div></div>,
];
export const PECAS = [
  <>{<Ret x={20} y={10} w={160} h={10} c={CLARO} />}{[0, 1, 2].flatMap((l) => [0, 1, 2, 3, 4].map((c) => <Ret key={`${l}${c}`} x={20 + c * 33} y={28 + l * 20} w={27} h={14} c={l === 1 && c === 2 ? LARANJA : MEDIO} />))}</>,
  <><Ret x={40} y={14} w={120} h={68} c={LARANJA} /><Ret x={40} y={28} w={120} h={12} c={ESCURO} /><Ret x={52} y={58} w={40} h={8} c={ESCURO} /></>,
  <><circle cx={100} cy={26} r={15} fill={MEDIO} /><Ret x={40} y={48} w={120} h={14} c={CLARO} /><Ret x={40} y={68} w={120} h={16} c={LARANJA} /></>,
  <><path d="M20 74L70 44L120 66L180 28" fill="none" stroke={MEDIO} strokeWidth={10} /><path d="M120 66C104 46 106 28 120 28S136 46 120 66Z" fill={LARANJA} /><circle cx={120} cy={41} r={5} fill={ESCURO} /></>,
  <>{[34, 58, 26, 48, 70].map((h, i) => <Ret key={i} x={28 + i * 30} y={86 - h} w={22} h={h} c={i === 4 ? LARANJA : MEDIO} />)}</>,
];
