import { useId } from "react";

// Letras do logo, desenhadas em traço numa altura de 100.
// [largura, traço principal, traço interno cortado na vertical]
const TRACOS: Record<string, [number, string, string?]> = {
  L: [80, "M9 0V91H80"],
  I: [18, "M9 0V100"],
  V: [112, "M6.4 -12L56 80L105.6 -12"],
  E: [86, "M86 9H9V91H86", "M9 63L100 32.7"],
  R: [
    102,
    "M9 100V9H68a21.5 21.5 0 0 1 21.5 21.5C89.5 43 82 49.5 71 53L9 73.7M62 56C82 57 92.5 74 92.5 102",
  ],
  A: [108, "M9 102C9 46 40 9 80 9H99V102M15 73.3L99 45.3"],
  U: [106, "M9 0V56a35 35 0 0 0 35 35H62a35 35 0 0 0 35 -35V0"],
  N: [106, "M9 100V12L97 88V0"],
};

export const LARGURA_O = 124;
const CORTE_O = "M-5 32.7L36 19.03V60H86.3L103 110H135V-10H-5Z";
const GANCHO_O = "M9 62V44a35 35 0 0 1 35 -35H84a31 31 0 0 1 31 31V60a31 31 0 0 1 -31 31H70";
/** O L de Luana já encaixado no O de Oliveira. */
export const L_NO_O =
  "M0 39.6L18.2 33.6L18 79Q18 82 21 82L84.6 82L90.6 99.4L21 100C9.4 100 0 90.6 0 79Z";

export const LARANJA = "#FF5A2A";

export const larguraDe = (letra: string) =>
  letra === "O" ? LARGURA_O : TRACOS[letra][0];

/** Traços de uma letra (menos o O). A cor vem de currentColor. */
export function Letra({ letra, marca }: { letra: string; marca?: string }) {
  const id = useId();
  const [largura, traco, interno] = TRACOS[letra];
  return (
    <>
      <defs>
        <clipPath id={id}>
          <path d={`M-2 0H${largura + 2}V100H-2Z`} />
        </clipPath>
        <clipPath id={`${id}i`}>
          <path d="M0 0H78V100H0Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <g data-a={marca} fill="none" stroke="currentColor" strokeWidth={18} strokeMiterlimit={10}>
          <path d={traco} />
          {interno && <path d={interno} clipPath={`url(#${id}i)`} />}
        </g>
      </g>
    </>
  );
}

/** O corpo do O, sem o L laranja. */
export function Gancho({ marca }: { marca?: string }) {
  const id = useId();
  return (
    <>
      <defs>
        <clipPath id={id}>
          <path d={CORTE_O} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <path
          data-a={marca}
          d={GANCHO_O}
          fill="none"
          stroke="currentColor"
          strokeWidth={18}
          pathLength={100}
          strokeDasharray="100 100"
        />
      </g>
    </>
  );
}

/** Uma letra do logo como figura solta, usada no celular. */
export function Glifo({ letra, className }: { letra: string; className?: string }) {
  const largura = larguraDe(letra);
  return (
    <svg
      viewBox={`0 0 ${largura} 100`}
      className={className}
      style={{ aspectRatio: `${largura} / 100` }}
      aria-hidden="true"
    >
      {letra === "O" ? (
        <>
          <Gancho />
          <path className="l-do-o" d={L_NO_O} fill={LARANJA} />
        </>
      ) : (
        <Letra letra={letra} />
      )}
    </svg>
  );
}
