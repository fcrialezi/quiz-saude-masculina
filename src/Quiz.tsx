import { useState, type ReactNode } from "react";

const WA_NUMBER = "5541991016939";

// ─── TYPES ────────────────────────────────────────────────────────────────────
interface SectionResult {
  level: string;
  color: string;
  bg: string;
  border: string;
  desc: string;
  rec: string;
}

interface ResultEntry extends SectionResult {
  score: number;
  maxScore: number;
}

type ResultMap = Record<string, ResultEntry>;
type AnswerMap = Record<string, Record<string, number>>;

const sections = [
  {
    id: "de", title: "Disfunção Erétil", subtitle: "SHIM / IIEF-5 — AUA Guideline 2018",
    color: "#1a3a6a", light: "#e8eef8", border: "#90aad4",
    questions: [
      { id: "de1", text: "Como você avalia sua confiança em conseguir e manter uma ereção?",
        opts: [{ label: "Muito baixa", v: 1 }, { label: "Baixa", v: 2 }, { label: "Moderada", v: 3 }, { label: "Alta", v: 4 }, { label: "Muito alta", v: 5 }] },
      { id: "de2", text: "Quando teve ereções com estimulação sexual, com que frequência eram rígidas o suficiente para a penetração?",
        opts: [{ label: "Quase nunca ou nunca", v: 1 }, { label: "Poucas vezes (< metade)", v: 2 }, { label: "Às vezes (~metade)", v: 3 }, { label: "Na maioria das vezes", v: 4 }, { label: "Quase sempre ou sempre", v: 5 }] },
      { id: "de3", text: "Durante a relação sexual, com que frequência conseguiu manter a ereção após a penetração?",
        opts: [{ label: "Quase nunca ou nunca", v: 1 }, { label: "Poucas vezes (< metade)", v: 2 }, { label: "Às vezes (~metade)", v: 3 }, { label: "Na maioria das vezes", v: 4 }, { label: "Quase sempre ou sempre", v: 5 }] },
      { id: "de4", text: "Durante a relação sexual, quão difícil foi manter a ereção até o final?",
        opts: [{ label: "Extremamente difícil", v: 1 }, { label: "Muito difícil", v: 2 }, { label: "Difícil", v: 3 }, { label: "Levemente difícil", v: 4 }, { label: "Não foi difícil", v: 5 }] },
      { id: "de5", text: "Quando tentou ter relação sexual, com que frequência foi satisfatória para você?",
        opts: [{ label: "Quase nunca ou nunca", v: 1 }, { label: "Poucas vezes (< metade)", v: 2 }, { label: "Às vezes (~metade)", v: 3 }, { label: "Na maioria das vezes", v: 4 }, { label: "Quase sempre ou sempre", v: 5 }] },
    ],
    maxScore: 25,
    bands: ["Grave 5–7", "Moderada 8–11", "Leve-Mod 12–16", "Leve 17–21", "Sem DE 22–25"],
    getResult(s: number): SectionResult {
      if (s >= 22) return { level: "Sem DE", color: "#2e7d32", bg: "#e8f5e9", border: "#a5d6a7", desc: "Função erétil preservada. Mantenha hábitos saudáveis e acompanhamento periódico.", rec: "Avaliação preventiva anual recomendada após os 40 anos." };
      if (s >= 17) return { level: "DE Leve", color: "#558b2f", bg: "#f1f8e9", border: "#aed581", desc: "Sinais de disfunção erétil leve. Fatores como estresse, sedentarismo e tabagismo são causas frequentes e modificáveis.", rec: "Avaliação clínica com urologista para identificar causas reversíveis." };
      if (s >= 12) return { level: "DE Leve-Moderada", color: "#e65100", bg: "#fff3e0", border: "#ffcc80", desc: "Disfunção erétil leve a moderada. Investigação de comorbidades (diabetes, dislipidemia, hipogonadismo) é necessária.", rec: "Consulta especializada com exames hormonais e metabólicos." };
      if (s >= 8)  return { level: "DE Moderada", color: "#bf360c", bg: "#fbe9e7", border: "#ffab91", desc: "Disfunção erétil moderada com impacto significativo. Pode indicar causa vascular ou hormonal subjacente.", rec: "Avaliação urológica completa com ecodoppler peniano e perfil hormonal." };
      return { level: "DE Grave", color: "#b71c1c", bg: "#ffebee", border: "#ef9a9a", desc: "Disfunção erétil grave. Avaliação clínica urgente indicada para descartar causas vasculares, neurológicas ou hormonais.", rec: "Consulta urológica prioritária. Não utilize medicamentos sem prescrição médica." };
    },
  },
  {
    id: "hipo", title: "Hipogonadismo", subtitle: "AMS — Aging Males' Symptoms Scale",
    color: "#4a1a6a", light: "#f3eaf8", border: "#c9a0dc",
    questions: [
      { id: "h1", text: "Você sente queda no desejo sexual (libido) ou na frequência de relações?", opts: [{ label: "Nunca", v: 0 }, { label: "Raramente", v: 1 }, { label: "Às vezes", v: 2 }, { label: "Frequentemente", v: 3 }] },
      { id: "h2", text: "Você tem fadiga ou falta de energia mesmo após repouso adequado?", opts: [{ label: "Nunca", v: 0 }, { label: "Raramente", v: 1 }, { label: "Às vezes", v: 2 }, { label: "Frequentemente", v: 3 }] },
      { id: "h3", text: "Percebe perda de massa muscular ou dificuldade de ganho mesmo treinando?", opts: [{ label: "Nunca", v: 0 }, { label: "Raramente", v: 1 }, { label: "Às vezes", v: 2 }, { label: "Frequentemente", v: 3 }] },
      { id: "h4", text: "Houve aumento de gordura corporal, especialmente na região abdominal?", opts: [{ label: "Nunca", v: 0 }, { label: "Raramente", v: 1 }, { label: "Às vezes", v: 2 }, { label: "Frequentemente", v: 3 }] },
      { id: "h5", text: "Você apresenta alterações de humor, irritabilidade ou tristeza sem causa aparente?", opts: [{ label: "Nunca", v: 0 }, { label: "Raramente", v: 1 }, { label: "Às vezes", v: 2 }, { label: "Frequentemente", v: 3 }] },
      { id: "h6", text: "Tem dificuldade de concentração, memória ou raciocínio mais lento?", opts: [{ label: "Nunca", v: 0 }, { label: "Raramente", v: 1 }, { label: "Às vezes", v: 2 }, { label: "Frequentemente", v: 3 }] },
    ],
    maxScore: 18,
    bands: ["Baixo 0–6", "Moderado 7–12", "Alto 13–18"],
    getResult(s: number): SectionResult {
      if (s <= 6)  return { level: "Baixo Risco", color: "#2e7d32", bg: "#e8f5e9", border: "#a5d6a7", desc: "Sintomas não sugestivos de deficiência androgênica. Acompanhamento preventivo recomendado após os 35 anos.", rec: "Dosagem de testosterona total anual a partir dos 40 anos." };
      if (s <= 12) return { level: "Risco Moderado", color: "#e65100", bg: "#fff3e0", border: "#ffcc80", desc: "Perfil sintomático compatível com deficiência androgênica. O diagnóstico exige confirmação laboratorial (testosterona total e livre, LH, FSH, prolactina).", rec: "Consulta com urologista ou endocrinologista para avaliação hormonal completa." };
      return { level: "Alto Risco", color: "#b71c1c", bg: "#ffebee", border: "#ef9a9a", desc: "Sintomas fortemente sugestivos de hipogonadismo. A TRT pode ser indicada após avaliação clínica e laboratorial completa.", rec: "Consulta especializada prioritária. Não inicie reposição hormonal sem avaliação médica." };
    },
  },
  {
    id: "ep", title: "Ejaculação Precoce", subtitle: "PEDT — Premature Ejaculation Diagnostic Tool",
    color: "#1a5a3a", light: "#e8f5ee", border: "#90d4b0",
    questions: [
      { id: "p1", text: "Com que frequência você ejacula antes de querer durante a relação sexual?", opts: [{ label: "Quase nunca ou nunca", v: 0 }, { label: "Menos que metade das vezes", v: 1 }, { label: "Cerca de metade das vezes", v: 2 }, { label: "Mais que metade das vezes", v: 3 }, { label: "Quase sempre ou sempre", v: 4 }] },
      { id: "p2", text: "Você ejacula antes de querer com pouca ou nenhuma estimulação sexual?", opts: [{ label: "Quase nunca ou nunca", v: 0 }, { label: "Menos que metade das vezes", v: 1 }, { label: "Cerca de metade das vezes", v: 2 }, { label: "Mais que metade das vezes", v: 3 }, { label: "Quase sempre ou sempre", v: 4 }] },
      { id: "p3", text: "Você ejacula antes de querer sem conseguir retardar a ejaculação?", opts: [{ label: "Quase nunca ou nunca", v: 0 }, { label: "Menos que metade das vezes", v: 1 }, { label: "Cerca de metade das vezes", v: 2 }, { label: "Mais que metade das vezes", v: 3 }, { label: "Quase sempre ou sempre", v: 4 }] },
      { id: "p4", text: "Você se sente angustiado ou preocupado com o tempo para ejacular?", opts: [{ label: "Não angustiado", v: 0 }, { label: "Levemente", v: 1 }, { label: "Moderadamente", v: 2 }, { label: "Muito angustiado", v: 3 }, { label: "Extremamente angustiado", v: 4 }] },
      { id: "p5", text: "Quão preocupado está com o tempo que leva para ejacular?", opts: [{ label: "Nada preocupado", v: 0 }, { label: "Levemente", v: 1 }, { label: "Moderadamente", v: 2 }, { label: "Muito preocupado", v: 3 }, { label: "Extremamente preocupado", v: 4 }] },
    ],
    maxScore: 20,
    bands: ["Sem EP ≤8", "Provável 9–10", "EP ≥11"],
    getResult(s: number): SectionResult {
      if (s <= 8)  return { level: "Sem Ejaculação Precoce", color: "#2e7d32", bg: "#e8f5e9", border: "#a5d6a7", desc: "Padrão ejaculatório não sugestivo de ejaculação precoce.", rec: "Avaliação preventiva periódica com urologista recomendada." };
      if (s <= 10) return { level: "Provável EP", color: "#e65100", bg: "#fff3e0", border: "#ffcc80", desc: "Pontuação compatível com ejaculação precoce provável. Avaliação clínica necessária para confirmação diagnóstica.", rec: "Consulta urológica para avaliação e discussão de opções terapêuticas." };
      return { level: "Ejaculação Precoce", color: "#b71c1c", bg: "#ffebee", border: "#ef9a9a", desc: "Pontuação consistente com diagnóstico de EP segundo o PEDT (α=0,93). DSM-5 define EP como IELT ≤120 segundos de forma persistente.", rec: "Avaliação urológica indicada. Opções incluem técnicas comportamentais, dapoxetina e outros recursos validados." };
    },
  },
  {
    id: "ipss", title: "Sintomas Urinários", subtitle: "IPSS — International Prostate Symptom Score (AUA/EAU)",
    color: "#7a3a00", light: "#fff8f0", border: "#ffcc80",
    questions: [
      { id: "i1", text: "No último mês, com que frequência você teve sensação de esvaziamento incompleto da bexiga após urinar?",
        opts: [{ label: "Nenhuma vez", v: 0 }, { label: "Menos de 1 em cada 5 vezes", v: 1 }, { label: "Menos da metade das vezes", v: 2 }, { label: "Cerca da metade das vezes", v: 3 }, { label: "Mais da metade das vezes", v: 4 }, { label: "Quase sempre", v: 5 }] },
      { id: "i2", text: "No último mês, com que frequência você teve que urinar novamente menos de 2 horas após ter urinado?",
        opts: [{ label: "Nenhuma vez", v: 0 }, { label: "Menos de 1 em cada 5 vezes", v: 1 }, { label: "Menos da metade das vezes", v: 2 }, { label: "Cerca da metade das vezes", v: 3 }, { label: "Mais da metade das vezes", v: 4 }, { label: "Quase sempre", v: 5 }] },
      { id: "i3", text: "No último mês, com que frequência você parou e recomeçou a urinar várias vezes?",
        opts: [{ label: "Nenhuma vez", v: 0 }, { label: "Menos de 1 em cada 5 vezes", v: 1 }, { label: "Menos da metade das vezes", v: 2 }, { label: "Cerca da metade das vezes", v: 3 }, { label: "Mais da metade das vezes", v: 4 }, { label: "Quase sempre", v: 5 }] },
      { id: "i4", text: "No último mês, com que frequência você teve dificuldade de segurar a urina?",
        opts: [{ label: "Nenhuma vez", v: 0 }, { label: "Menos de 1 em cada 5 vezes", v: 1 }, { label: "Menos da metade das vezes", v: 2 }, { label: "Cerca da metade das vezes", v: 3 }, { label: "Mais da metade das vezes", v: 4 }, { label: "Quase sempre", v: 5 }] },
      { id: "i5", text: "No último mês, com que frequência o jato urinário foi fraco?",
        opts: [{ label: "Nenhuma vez", v: 0 }, { label: "Menos de 1 em cada 5 vezes", v: 1 }, { label: "Menos da metade das vezes", v: 2 }, { label: "Cerca da metade das vezes", v: 3 }, { label: "Mais da metade das vezes", v: 4 }, { label: "Quase sempre", v: 5 }] },
      { id: "i6", text: "No último mês, com que frequência você teve que forçar para iniciar a urina?",
        opts: [{ label: "Nenhuma vez", v: 0 }, { label: "Menos de 1 em cada 5 vezes", v: 1 }, { label: "Menos da metade das vezes", v: 2 }, { label: "Cerca da metade das vezes", v: 3 }, { label: "Mais da metade das vezes", v: 4 }, { label: "Quase sempre", v: 5 }] },
      { id: "i7", text: "No último mês, quantas vezes por noite você normalmente levantou para urinar?",
        opts: [{ label: "Nenhuma vez", v: 0 }, { label: "1 vez", v: 1 }, { label: "2 vezes", v: 2 }, { label: "3 vezes", v: 3 }, { label: "4 vezes", v: 4 }, { label: "5 vezes ou mais", v: 5 }] },
      { id: "i8", text: "Questão de qualidade de vida: se você tivesse que conviver com seus sintomas urinários atuais pelo resto da vida, como se sentiria?",
        opts: [{ label: "Muito satisfeito", v: 0 }, { label: "Satisfeito", v: 1 }, { label: "Mais satisfeito que insatisfeito", v: 2 }, { label: "Indiferente", v: 3 }, { label: "Mais insatisfeito que satisfeito", v: 4 }, { label: "Infeliz", v: 5 }, { label: "Péssimo", v: 6 }],
        qol: true },
    ],
    maxScore: 35,
    bands: ["Leve 0–7", "Moderado 8–19", "Grave 20–35"],
    getResult(s: number): SectionResult {
      // score excludes QoL question (i8)
      if (s <= 7)  return { level: "Sintomas Leves", color: "#2e7d32", bg: "#e8f5e9", border: "#a5d6a7", desc: "Sintomas urinários leves, sem impacto funcional significativo. Vigilância ativa é a conduta recomendada.", rec: "Acompanhamento urológico anual com PSA e urofluxometria a partir dos 40 anos." };
      if (s <= 19) return { level: "Sintomas Moderados", color: "#e65100", bg: "#fff3e0", border: "#ffcc80", desc: "Sintomas urinários moderados sugestivos de disfunção do trato urinário inferior (DTUI). Hiperplasia prostática benigna (HPB) é a causa mais frequente nessa faixa.", rec: "Avaliação urológica com PSA, ultrassonografia de vias urinárias e urofluxometria." };
      return { level: "Sintomas Graves", color: "#b71c1c", bg: "#ffebee", border: "#ef9a9a", desc: "Sintomas urinários graves com impacto importante na qualidade de vida. Obstrução infravesical e bexiga hiperativa devem ser investigadas.", rec: "Consulta urológica prioritária. Risco de retenção urinária aguda — não procrastinar avaliação." };
    },
  },
];

// ─── HELPERS ─────────────────────────────────────────────────────────────────
const URGENCY_COLORS = { alto: "#b71c1c", moderado: "#e65100", baixo: "#2e7d32" };

function getOverallUrgency(results: ResultMap) {
  const levels = Object.values(results).map((r: ResultEntry) => r.level.toLowerCase());
  if (levels.some(l => l.includes("grave") || l.includes("alto") || l.includes("ejaculação precoce"))) return "alto";
  if (levels.some(l => l.includes("moderado") || l.includes("leve") || l.includes("provável"))) return "moderado";
  return "baixo";
}

function buildWaMsg(results: ResultMap) {
  const lines = sections.map(s => {
    const r = results[s.id];
    return r ? `• ${s.title}: ${r.level} (${r.score}/${s.maxScore} pts)` : null;
  }).filter(Boolean).join("\n");
  return encodeURIComponent(`Olá, Dr. Fábio! Fiz a avaliação completa de saúde masculina e gostaria de agendar uma consulta.\n\nMeus resultados:\n${lines}`);
}

// ─── SUB-COMPONENTS ───────────────────────────────────────────────────────────
function Header() {
  return (
    <div style={{ background: "#1a2a4a", padding: "18px 24px", color: "#fff" }}>
      <div style={{ fontSize: 11, color: "#90caf9", letterSpacing: 1, textTransform: "uppercase", marginBottom: 2 }}>
        Dr. Fábio Monteiro Crialezi · CRM-PR 23691 · RQE Urologia 2834
      </div>
      <div style={{ fontSize: 17, fontWeight: 700 }}>Avaliação de Saúde Masculina</div>
      <div style={{ fontSize: 12, color: "#b0bec5", marginTop: 2 }}>SHIM · AMS · PEDT · IPSS — instrumentos validados</div>
    </div>
  );
}

function SectionPill({ sec }: { sec: typeof sections[0] }) {
  return (
    <div style={{ marginTop: 16, display: "inline-block", background: sec.color, color: "#fff", borderRadius: 20, padding: "4px 14px", fontSize: 12, fontWeight: 700 }}>
      {sec.title}
    </div>
  );
}

function ProgressTabs({ sIdx }: { sIdx: number }) {
  return (
    <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
      {sections.map((s, i) => (
        <div key={s.id} style={{ flex: 1, height: 5, borderRadius: 99, background: i < sIdx ? s.color : i === sIdx ? sections[sIdx].color : "#e0e0e0" }} />
      ))}
    </div>
  );
}

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div style={{ background: "#fff", borderRadius: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.07)", padding: "18px", marginTop: 10 }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: "#1a2a4a", marginBottom: 8 }}>{title}</div>
      {children}
    </div>
  );
}

function WhatsAppCTA({ waMsg }: { waMsg: string }) {
  return (
    <a href={`https://wa.me/${WA_NUMBER}?text=${waMsg}`} target="_blank" rel="noopener noreferrer"
      style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, width: "100%", marginTop: 16, padding: "16px 0", borderRadius: 12, background: "#25d366", color: "#fff", fontSize: 15, fontWeight: 700, textDecoration: "none", boxSizing: "border-box", boxShadow: "0 4px 14px rgba(37,211,102,0.35)" }}>
      <svg width="22" height="22" viewBox="0 0 32 32" fill="white"><path d="M16 3C9.373 3 4 8.373 4 15c0 2.385.668 4.61 1.832 6.5L4 29l7.75-1.813A12.94 12.94 0 0 0 16 28c6.627 0 12-5.373 12-12S22.627 3 16 3zm0 2c5.523 0 10 4.477 10 10s-4.477 10-10 10c-1.97 0-3.804-.573-5.355-1.559l-.373-.23-4.602 1.078 1.117-4.477-.246-.387A9.96 9.96 0 0 1 6 15c0-5.523 4.477-10 10-10zm-3.09 5.5c-.22 0-.576.082-.879.41-.302.328-1.152 1.125-1.152 2.742 0 1.617 1.18 3.18 1.344 3.398.164.22 2.32 3.543 5.625 4.828 2.782 1.082 3.348.868 3.95.813.601-.055 1.94-.793 2.213-1.559.274-.766.274-1.422.192-1.559-.082-.136-.301-.218-.629-.382-.328-.164-1.94-.957-2.241-1.066-.301-.11-.52-.164-.738.164-.22.328-.85 1.066-.984 1.285-.137.22-.274.246-.602.082-.328-.164-1.382-.51-2.633-1.624-.973-.868-1.63-1.94-1.821-2.268-.192-.328-.02-.504.144-.668.148-.148.328-.383.492-.574.164-.191.219-.328.328-.547.11-.219.055-.41-.027-.574-.082-.164-.738-1.781-1.012-2.437-.273-.656-.547-.547-.738-.547z"/></svg>
      Falar com Dr. Fábio — Agendar consulta
    </a>
  );
}

function FooterCredit() {
  return <div style={{ textAlign: "center", marginTop: 24, fontSize: 12, color: "#90a4ae" }}>Dr. Fábio Monteiro Crialezi · Urologista · CRM-PR 23691 · Curitiba – PR</div>;
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────
export default function Quiz() {
  const [sIdx, setSIdx] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [curQ, setCurQ] = useState(0);
  const [results, setResults] = useState<ResultMap>({});
  const [phase, setPhase] = useState("intro");

  const sec = sections[sIdx];
  const secAns = answers[sec.id] || {};
  const totalQ = sec.questions.length;
  const answeredCount = Object.keys(secAns).length;

  const calcScore = (id: string): number => {
    const secDef = sections.find(s => s.id === id);
    return Object.entries(answers[id] || {})
      .filter(([k]) => !secDef?.questions.find(q => q.id === k)?.qol)
      .reduce((a, [, v]) => a + (v as number), 0);
  };

  const handleSelect = (qId: string, val: number) => {
    const updated = { ...answers, [sec.id]: { ...secAns, [qId]: val } };
    setAnswers(updated);
    setTimeout(() => { if (curQ < totalQ - 1) setCurQ(c => c + 1); }, 280);
  };

  const handleSectionResult = () => {
    const score = calcScore(sec.id);
    setResults(prev => ({ ...prev, [sec.id]: { score, maxScore: sec.maxScore, ...sec.getResult(score) } }));
    setPhase("result");
  };

  const handleNextSection = () => {
    if (sIdx < sections.length - 1) { setSIdx(i => i + 1); setCurQ(0); setPhase("intro"); }
    else setPhase("summary");
  };

  const handleRestart = () => { setSIdx(0); setAnswers({}); setCurQ(0); setResults({}); setPhase("intro"); };

  const wrap = (children: ReactNode) => (
    <div style={{ minHeight: "100vh", background: "#f4f6f9", fontFamily: "'Segoe UI', sans-serif" }}>
      <Header />
      <div style={{ maxWidth: 580, margin: "0 auto", padding: "0 16px 48px" }}>{children}</div>
    </div>
  );

  // ── SUMMARY ────────────────────────────────────────────────────────────────
  if (phase === "summary") {
    const urgency = getOverallUrgency(results);
    const urgColor = URGENCY_COLORS[urgency];
    const waMsg = buildWaMsg(results);
    const urgLabel = urgency === "alto" ? "Consulta prioritária recomendada" : urgency === "moderado" ? "Avaliação médica indicada" : "Acompanhamento periódico";
    const urgDesc = {
      alto: "Um ou mais domínios avaliados apresentam resultados que requerem investigação clínica prioritária. Não adie a consulta.",
      moderado: "Seus resultados indicam alterações que se beneficiam de avaliação especializada. Uma consulta permitirá esclarecer causas e discutir opções terapêuticas.",
      baixo: "Seus resultados são tranquilizadores. Manter acompanhamento preventivo regular é a conduta mais adequada.",
    }[urgency];

    return wrap(
      <>
        {/* Overall verdict */}
        <div style={{ marginTop: 20, background: urgColor, borderRadius: 14, padding: "20px", textAlign: "center", color: "#fff" }}>
          <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1.2, opacity: 0.85, marginBottom: 6 }}>Resultado Geral</div>
          <div style={{ fontSize: 22, fontWeight: 800 }}>{urgLabel}</div>
          <div style={{ fontSize: 13, marginTop: 8, opacity: 0.9, lineHeight: 1.55 }}>{urgDesc}</div>
        </div>

        {/* Per-section cards */}
        <div style={{ marginTop: 14, fontSize: 13, fontWeight: 700, color: "#546e7a", textTransform: "uppercase", letterSpacing: 0.8 }}>Detalhamento por domínio</div>
        {sections.map(s => {
          const r = results[s.id];
          if (!r) return null;
          const pct = Math.round((r.score / s.maxScore) * 100);
          return (
            <div key={s.id} style={{ background: "#fff", border: `1px solid ${r.border}`, borderLeft: `4px solid ${s.color}`, borderRadius: 12, padding: "14px 16px", marginTop: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ fontSize: 11, color: s.color, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.7 }}>{s.title}</div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: r.color, marginTop: 2 }}>{r.level}</div>
                  <div style={{ fontSize: 11, color: "#90a4ae", marginTop: 1 }}>{s.subtitle}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: r.color, lineHeight: 1 }}>{r.score}</div>
                  <div style={{ fontSize: 11, color: "#90a4ae" }}>de {s.maxScore}</div>
                </div>
              </div>
              <div style={{ background: "#f0f0f0", borderRadius: 99, height: 5, marginTop: 10 }}>
                <div style={{ background: r.color, height: 5, borderRadius: 99, width: `${pct}%` }} />
              </div>
              <div style={{ fontSize: 12, color: "#546e7a", marginTop: 8, lineHeight: 1.5 }}>{r.rec}</div>
            </div>
          );
        })}

        {/* Disclaimer */}
        <div style={{ background: "#f5f5f5", borderRadius: 10, padding: "12px 16px", marginTop: 14, fontSize: 12, color: "#78909c", lineHeight: 1.6 }}>
          ⚠️ Esta avaliação utiliza instrumentos validados (SHIM/IIEF-5, AMS, PEDT, IPSS) com finalidade educacional. O diagnóstico definitivo exige avaliação clínica presencial e exames complementares. Não inicie qualquer tratamento sem orientação médica.
        </div>

        {/* CTA */}
        <div style={{ background: "#fff", borderRadius: 14, padding: "20px", marginTop: 14, border: "1px solid #e0e0e0", textAlign: "center" }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#1a2a4a", marginBottom: 4 }}>Pronto para dar o próximo passo?</div>
          <div style={{ fontSize: 13, color: "#546e7a", marginBottom: 4, lineHeight: 1.5 }}>
            Seus resultados serão enviados automaticamente para o Dr. Fábio ao clicar abaixo. A consulta pode ser presencial ou por telemedicina.
          </div>
          <WhatsAppCTA waMsg={waMsg} />
        </div>

        <button onClick={handleRestart} style={{ width: "100%", marginTop: 10, padding: "13px", borderRadius: 10, border: "1.5px solid #cfd8dc", background: "#fff", color: "#546e7a", fontSize: 14, cursor: "pointer" }}>
          Refazer avaliação
        </button>
        <FooterCredit />
      </>
    );
  }

  // ── RESULT (per section) ───────────────────────────────────────────────────
  if (phase === "result") {
    const r = results[sec.id];
    const isLast = sIdx === sections.length - 1;
    return wrap(
      <>
        <SectionPill sec={sec} />
        <div style={{ background: r.bg, border: `1.5px solid ${r.border}`, borderRadius: 14, padding: "24px 20px", marginTop: 14, textAlign: "center" }}>
          <div style={{ fontSize: 12, color: r.color, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>{r.level}</div>
          <div style={{ fontSize: 52, fontWeight: 800, color: r.color, lineHeight: 1 }}>{r.score}</div>
          <div style={{ fontSize: 13, color: "#546e7a", marginTop: 4 }}>pontos de {sec.maxScore}</div>
          <div style={{ background: "#e0e0e0", borderRadius: 99, height: 8, margin: "16px 0 8px" }}>
            <div style={{ background: r.color, height: 8, borderRadius: 99, width: `${(r.score / sec.maxScore) * 100}%`, transition: "width 0.6s" }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "#90a4ae" }}>
            {sec.bands.map((b, i) => <span key={i}>{b}</span>)}
          </div>
        </div>
        <Card title="O que isso significa?"><p style={{ fontSize: 14, color: "#37474f", lineHeight: 1.65, margin: 0 }}>{r.desc}</p></Card>
        <Card title="📋 Recomendação clínica"><p style={{ fontSize: 14, color: "#37474f", lineHeight: 1.65, margin: 0 }}>{r.rec}</p></Card>
        <button onClick={handleNextSection} style={{ width: "100%", marginTop: 16, padding: "14px", borderRadius: 10, border: "none", background: sec.color, color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer" }}>
          {isLast ? "Ver resultado completo →" : `Próxima seção: ${sections[sIdx + 1].title} →`}
        </button>
        <FooterCredit />
      </>
    );
  }

  // ── INTRO ──────────────────────────────────────────────────────────────────
  if (phase === "intro") return wrap(
    <>
      <SectionPill sec={sec} />
      <ProgressTabs sIdx={sIdx} />
      <div style={{ background: sec.light, border: `1px solid ${sec.border}`, borderRadius: 12, padding: "18px", marginTop: 14, fontSize: 13, color: "#1a2a4a", lineHeight: 1.7 }}>
        <strong>Seção {sIdx + 1} de {sections.length}: {sec.title}</strong><br />
        <span style={{ color: "#546e7a", fontSize: 12 }}>{sec.subtitle}</span><br /><br />
        {totalQ} pergunta{totalQ > 1 ? "s" : ""} sobre seus sintomas nas últimas 4 semanas. Responda com base na sua experiência real.
      </div>
      {sIdx === 0 && (
        <div style={{ background: "#e3f2fd", border: "1px solid #90caf9", borderRadius: 10, padding: "12px 16px", marginTop: 10, fontSize: 12, color: "#1a2a4a", lineHeight: 1.6 }}>
          Esta avaliação é composta por <strong>4 seções</strong> e leva cerca de <strong>5 minutos</strong>. Ao final, você receberá um resultado completo com orientação clínica individualizada.
        </div>
      )}
      <button onClick={() => setPhase("quiz")} style={{ width: "100%", marginTop: 16, padding: "14px", borderRadius: 10, border: "none", background: sec.color, color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer" }}>
        Iniciar esta seção →
      </button>
      <FooterCredit />
    </>
  );

  // ── QUIZ ───────────────────────────────────────────────────────────────────
  const q = sec.questions[curQ];
  const allAnswered = answeredCount >= totalQ;
  return wrap(
    <>
      <SectionPill sec={sec} />
      <div style={{ marginTop: 14, marginBottom: 6 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#546e7a", marginBottom: 5 }}>
          <span>Pergunta {curQ + 1} de {totalQ}</span>
          <span>{answeredCount} respondida{answeredCount !== 1 ? "s" : ""}</span>
        </div>
        <div style={{ background: "#cfd8dc", borderRadius: 99, height: 5 }}>
          <div style={{ background: sec.color, height: 5, borderRadius: 99, width: `${((curQ + 1) / totalQ) * 100}%`, transition: "width 0.4s" }} />
        </div>
      </div>
      {q.qol && (
        <div style={{ background: "#fff8e1", border: "1px solid #ffe082", borderRadius: 8, padding: "8px 12px", marginTop: 6, fontSize: 12, color: "#7a6000" }}>
          Questão de qualidade de vida — não entra na pontuação de sintomas, mas orienta a conduta clínica.
        </div>
      )}
      <div style={{ background: "#fff", borderRadius: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.08)", padding: "22px 18px", marginTop: 10 }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: "#1a2a4a", lineHeight: 1.55, marginBottom: 18 }}>{q.text}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
          {q.opts.map(opt => {
            const sel = secAns[q.id] === opt.v;
            return (
              <button key={opt.v} onClick={() => handleSelect(q.id, opt.v)} style={{
                padding: "11px 14px", borderRadius: 8,
                border: sel ? `2px solid ${sec.color}` : "1px solid #cfd8dc",
                background: sel ? sec.light : "#fafafa", color: "#1a2a4a",
                fontWeight: sel ? 700 : 400, fontSize: 14, cursor: "pointer", textAlign: "left", transition: "all 0.15s"
              }}>
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>
      <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
        <button onClick={() => setCurQ(c => Math.max(0, c - 1))} disabled={curQ === 0}
          style={{ flex: 1, padding: "12px", borderRadius: 8, border: "1px solid #cfd8dc", background: "#fff", color: "#546e7a", fontSize: 14, cursor: curQ === 0 ? "not-allowed" : "pointer", opacity: curQ === 0 ? 0.4 : 1 }}>
          ← Anterior
        </button>
        {curQ < totalQ - 1 ? (
          <button onClick={() => setCurQ(c => c + 1)} disabled={secAns[q.id] === undefined}
            style={{ flex: 1, padding: "12px", borderRadius: 8, border: "none", background: secAns[q.id] !== undefined ? sec.color : "#cfd8dc", color: "#fff", fontSize: 14, cursor: secAns[q.id] !== undefined ? "pointer" : "not-allowed", fontWeight: 600 }}>
            Próxima →
          </button>
        ) : (
          <button onClick={handleSectionResult} disabled={!allAnswered}
            style={{ flex: 1, padding: "12px", borderRadius: 8, border: "none", background: allAnswered ? sec.color : "#cfd8dc", color: "#fff", fontSize: 14, cursor: allAnswered ? "pointer" : "not-allowed", fontWeight: 700 }}>
            Ver resultado
          </button>
        )}
      </div>
      {!allAnswered && curQ === totalQ - 1 && (
        <div style={{ marginTop: 10, fontSize: 12, color: "#e65100", textAlign: "center" }}>
          {totalQ - answeredCount} pergunta{totalQ - answeredCount > 1 ? "s" : ""} ainda não respondida{totalQ - answeredCount > 1 ? "s" : ""}
        </div>
      )}
      <FooterCredit />
    </>
  );
}
