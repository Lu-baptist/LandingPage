import { useCallback, useEffect, useState } from "react";
import { PROJETOS, SECOES } from "./conteudo";
import { Contato, Formacao, Orcamento, Premios, Projetos, Saude, Sobre, Tecnologias } from "./cenas";
import { Palco } from "./Palco";
import { BOLSO, MESA } from "./motor";
import "./site.css";

const lerEndereco = () => SECOES.findIndex((s) => `#${s.endereco}` === location.hash);

/** Cada letra tem um link próprio, e o botão voltar do navegador funciona. */
function useSecao() {
  const [aberta, setAberta] = useState(lerEndereco);
  useEffect(() => {
    const ler = () => setAberta(lerEndereco());
    addEventListener("popstate", ler);
    return () => removeEventListener("popstate", ler);
  }, []);
  const ir = useCallback((i: number) => {
    history.pushState(null, "", i < 0 ? location.pathname : `#${SECOES[i].endereco}`);
    setAberta(i);
  }, []);
  return [aberta, ir] as const;
}

function medir() {
  const { innerWidth: w, innerHeight: h } = window;
  const cel = w < 900 || h < 520 || h > w * 1.15;
  const palco = cel ? BOLSO : MESA;
  // em telas muito baixas o palco do celular para de encolher e passa a rolar
  const escala = Math.max(cel ? 0.8 : 0, Math.min(w / palco.w, h / palco.h));
  return { cel, escala, folga: Math.max(0, h / escala - palco.h) };
}
function useTamanho() {
  const [tamanho, setTamanho] = useState(medir);
  useEffect(() => {
    const medirDeNovo = () => setTamanho(medir());
    addEventListener("resize", medirDeNovo);
    return () => removeEventListener("resize", medirDeNovo);
  }, []);
  return tamanho;
}

export function Site() {
  const { cel, escala, folga } = useTamanho();
  const [aberta, ir] = useSecao();
  const [mostrada, setMostrada] = useState(-1);
  const [projeto, setProjeto] = useState(0);
  const [lado, setLado] = useState(0);
  const [premio, setPremio] = useState(0);

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && lerEndereco() >= 0 && ir(-1);
    addEventListener("keydown", tecla);
    return () => removeEventListener("keydown", tecla);
  }, [ir]);

  const irPara = (secao: number, item: number) => {
    if (secao === 0) setProjeto(item);
    else setPremio(item);
    ir(secao);
  };

  const cena = (i: number) =>
    [
      <Projetos aberto={projeto} abrir={setProjeto} lado={lado} virar={setLado} />,
      <Sobre />,
      <Tecnologias />,
      <Saude ativa={mostrada === 3} />,
      <Formacao irPara={irPara} />,
      <Orcamento />,
      <Premios aberto={premio} abrir={setPremio} />,
      <Contato />,
    ][i];
  return (
    <Palco
      key={String(cel)}
      cel={cel}
      aberta={aberta}
      tela={projeto === 0 && lado === 1 ? 5 : projeto}
      cor={PROJETOS[projeto].cor}
      escala={escala}
      folga={folga}
      ir={ir}
      aoMostrar={setMostrada}
      cena={cena}
    />
  );
}
