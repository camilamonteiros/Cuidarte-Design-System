import { useState } from "react";

const fl = document.createElement("link");
fl.href = "https://fonts.googleapis.com/css2?family=Raleway:wght@300;400;600&family=Sora:wght@300;400;500;600;700&display=swap";
fl.rel = "stylesheet";
if (!document.head.querySelector('link[href*="Sora"]')) document.head.appendChild(fl);

// ── TOKENS ────────────────────────────────────────────────────────────────
const T = {
  // Brand greens
  green1: "#B8D94E",
  green2: "#7CB342",
  green3: "#4A8C3F",
  // Brand blues / teal
  teal:   "#3A9E91",
  blue1:  "#2E86C1",
  blue2:  "#1A5276",
  // Neutrals
  gray:       "#8A8A8A",
  grayDark:   "#4A4A4A",
  grayLight:  "#C5C5C5",
  bg:         "#F7F9F4",
  white:      "#FFFFFF",
  // Semantic
  danger: "#E8734A",
  warn:   "#F5A623",
  good:   "#7CB342",
  great:  "#3A9E91",
  purple: "#8E44AD",
};

const FONTS = {
  body: "'Sora', sans-serif",
  logo: "'Raleway', sans-serif",
};

const STATUSES = [
  { label: "Altamente Favorável", range: "≥ 5.0",   color: T.great,  bg: "#E8F5E9" },
  { label: "Favorável",           range: "4.5–4.9", color: T.good,   bg: "#F1F8E9" },
  { label: "Necessita Atenção",   range: "4.0–4.4", color: T.warn,   bg: "#FFF8E1" },
  { label: "Requer Monitoramento",range: "< 4.0",   color: T.danger, bg: "#FFF3E0" },
];

const DIMS = [
  { key: "rel", icon: "🤝", label: "Relações Interpessoais e Liderança", short: "REL", color: T.green2 },
  { key: "inf", icon: "✨", label: "Significado do Trabalho",              short: "INF", color: T.teal  },
  { key: "dem", icon: "⚡", label: "Demandas Laborais",                    short: "DEM", color: T.danger },
  { key: "mae", icon: "🏗️", label: "Meio Ambiente e Equipamentos",         short: "MAE", color: T.blue1 },
];

// ── HELPERS ───────────────────────────────────────────────────────────────
const Divider = ({ mt = 32, mb = 32 }) => (
  <div style={{ height: 1, background: `linear-gradient(90deg, ${T.green2}44, ${T.blue1}44)`, margin: `${mt}px 0 ${mb}px` }} />
);

const SectionLabel = ({ children }) => (
  <p style={{ fontFamily: FONTS.body, fontWeight: 400, fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: T.gray, marginBottom: 12, marginTop: 0 }}>{children}</p>
);

const SectionTitle = ({ children }) => (
  <h2 style={{ fontFamily: FONTS.body, fontWeight: 700, fontSize: 20, color: T.blue2, margin: "0 0 4px" }}>{children}</h2>
);

const Chip = ({ children, color = T.blue1 }) => (
  <span style={{ display: "inline-block", fontSize: 11, fontWeight: 600, padding: "3px 9px", borderRadius: 99, background: `${color}18`, color, letterSpacing: "0.04em", border: `1px solid ${color}22` }}>{children}</span>
);

const Card = ({ children, style = {} }) => (
  <div style={{ background: T.white, border: "1px solid rgba(26,82,118,0.07)", borderRadius: 14, padding: "16px 20px", boxShadow: "0 2px 12px rgba(26,82,118,0.04)", ...style }}>{children}</div>
);

function Petals({ size = 60, opacity = 0.5 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120">
      <ellipse cx="45" cy="55" rx="16" ry="36" fill={T.green1} transform="rotate(-20 45 55)" opacity={opacity} />
      <ellipse cx="52" cy="50" rx="15" ry="34" fill={T.green2} transform="rotate(-10 52 50)" opacity={opacity} />
      <ellipse cx="60" cy="48" rx="14" ry="33" fill={T.green3} transform="rotate(0 60 48)"   opacity={opacity} />
      <ellipse cx="68" cy="50" rx="14" ry="33" fill={T.teal}   transform="rotate(8 68 50)"   opacity={opacity} />
      <ellipse cx="75" cy="55" rx="15" ry="34" fill={T.blue1}  transform="rotate(16 75 55)"  opacity={opacity} />
      <ellipse cx="80" cy="60" rx="14" ry="32" fill={T.blue2}  transform="rotate(22 80 60)"  opacity={opacity} />
    </svg>
  );
}

// ── NAV ───────────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { id: "tokens",     label: "Tokens" },
  { id: "typography", label: "Tipografia" },
  { id: "status",     label: "Status" },
  { id: "components", label: "Componentes" },
  { id: "dimensions", label: "Dimensões" },
  { id: "layout",     label: "Layout" },
];

function NavBar({ active, onNav }) {
  return (
    <nav style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 32 }}>
      {NAV_ITEMS.map(n => (
        <button key={n.id} onClick={() => onNav(n.id)} style={{
          fontFamily: FONTS.body, fontSize: 13, fontWeight: active === n.id ? 600 : 400,
          padding: "6px 14px", borderRadius: 20, border: "none", cursor: "pointer",
          background: active === n.id ? T.blue2 : "transparent",
          color: active === n.id ? "#fff" : T.gray,
          transition: "all 0.2s",
        }}>{n.label}</button>
      ))}
    </nav>
  );
}

// ── SECTIONS ──────────────────────────────────────────────────────────────

function TokensSection() {
  const palette = [
    { group: "Brand Greens",    tokens: [["green1","#B8D94E","Lima"],["green2","#7CB342","Apple"],["green3","#4A8C3F","Forest"]] },
    { group: "Brand Blues",     tokens: [["teal","#3A9E91","Teal"],["blue1","#2E86C1","Ocean"],["blue2","#1A5276","Navy"]] },
    { group: "Semantic",        tokens: [["great","#3A9E91","Great"],["good","#7CB342","Good"],["warn","#F5A623","Warn"],["danger","#E8734A","Danger"],["purple","#8E44AD","Purple"]] },
    { group: "Neutros",         tokens: [["grayDark","#4A4A4A","Dark"],["gray","#8A8A8A","Mid"],["grayLight","#C5C5C5","Light"],["bg","#F7F9F4","Bg"],["white","#FFFFFF","White"]] },
  ];
  return (
    <div>
      <SectionTitle>Paleta de Cores</SectionTitle>
      <SectionLabel>Design tokens — objeto C</SectionLabel>
      {palette.map(g => (
        <div key={g.group} style={{ marginBottom: 20 }}>
          <p style={{ fontSize: 12, fontWeight: 600, color: T.grayDark, marginBottom: 8 }}>{g.group}</p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {g.tokens.map(([key, hex, name]) => (
              <div key={key} style={{ textAlign: "center", width: 68 }}>
                <div style={{ width: 68, height: 48, borderRadius: 10, background: hex, border: hex === "#FFFFFF" ? "1px solid #e0e0e0" : "none", marginBottom: 4 }} />
                <div style={{ fontSize: 11, fontWeight: 600, color: T.grayDark }}>{name}</div>
                <div style={{ fontSize: 10, color: T.gray, fontFamily: "monospace" }}>{hex}</div>
                <div style={{ fontSize: 10, color: T.grayLight }}>C.{key}</div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <Divider mt={24} mb={24} />

      <SectionTitle>Escala de Métricas</SectionTitle>
      <SectionLabel>Range da avaliação psicossocial</SectionLabel>
      <Card>
        <div style={{ display: "flex", alignItems: "center", gap: 0, position: "relative", height: 28 }}>
          {[1,2,3,4,5,6,7].map(n => (
            <div key={n} style={{ flex: 1, textAlign: "center" }}>
              <div style={{ width: 28, height: 28, borderRadius: 14, background: n <= 3 ? T.danger : n <= 4 ? T.warn : n <= 5 ? T.good : T.great, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 12, color: "#fff", margin: "0 auto" }}>{n}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
          <span style={{ fontSize: 11, color: T.danger }}>← Crítico</span>
          <span style={{ fontSize: 11, color: T.great }}>Excelente →</span>
        </div>
      </Card>

      <Divider mt={24} mb={24} />

      <SectionTitle>Gradiente de Marca</SectionTitle>
      <SectionLabel>Usado em progress bars e divisores</SectionLabel>
      <div style={{ height: 6, borderRadius: 3, background: `linear-gradient(90deg, ${T.green2}, ${T.blue1})`, marginTop: 8 }} />
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
        <span style={{ fontSize: 11, color: T.gray, fontFamily: "monospace" }}>C.green2 → C.blue1</span>
        <Chip color={T.blue1}>linear-gradient(90deg, ...)</Chip>
      </div>
    </div>
  );
}

function TypographySection() {
  // Escala revisada para uso em auditório (canvas 1280×720, projeção em tela grande)
  // Regra: mín. 22px corpo, 48px+ títulos. Nada abaixo de 20px visível pela plateia.
  const scale = [
    { role: "Display / Logo",       size: 66, weight: 300, font: FONTS.logo, sample: "CUIDARTE®",                                    token: "F.logo / 300 · S01" },
    { role: "H1 Título de slide",   size: 48, weight: 700, font: FONTS.body, sample: "Diagnóstico 2026",                              token: "F.body / 700 · S.h1" },
    { role: "Título principal capa",size: 42, weight: 700, font: FONTS.body, sample: "Gestão de Riscos Psicossociais",                token: "F.body / 700 · S01 h2" },
    { role: "Número grande (gauge)",size: 36, weight: 700, font: FONTS.body, sample: "4.9",                                          token: "F.body / 700 · GaugeBar" },
    { role: "H3 Seção / Card",      size: 26, weight: 600, font: FONTS.body, sample: "Pontos Positivos",                             token: "F.body / 600 · cards" },
    { role: "H2 Subtítulo slide",   size: 22, weight: 400, font: FONTS.body, sample: "INDICADORES GERAIS",                           token: "F.body / 400 uppercase · S.sub" },
    { role: "Body / Listas",        size: 22, weight: 400, font: FONTS.body, sample: "Percepção favorável de liderança e colaboração.",token: "F.body / 400 · BulletList" },
    { role: "Badge de status",      size: 20, weight: 600, font: FONTS.body, sample: "ALTAMENTE FAVORÁVEL",                          token: "F.body / 600 · Badge" },
    { role: "Label secundário",     size: 20, weight: 400, font: FONTS.body, sample: "de adesão · Março de 2026",                    token: "F.body / 400 · mín. auditório" },
  ];
  return (
    <div>
      <SectionTitle>Tipografia</SectionTitle>
      <SectionLabel>Sora (corpo) + Raleway (logo)</SectionLabel>

      <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
        <Card style={{ flex: 1 }}>
          <div style={{ fontSize: 11, color: T.gray, marginBottom: 6 }}>F.body</div>
          <div style={{ fontFamily: FONTS.body, fontSize: 24, fontWeight: 600, color: T.blue2 }}>Sora</div>
          <div style={{ fontFamily: FONTS.body, fontSize: 13, color: T.gray }}>300 · 400 · 500 · 600 · 700</div>
          <div style={{ fontFamily: FONTS.body, fontSize: 13, color: T.grayLight, marginTop: 8, letterSpacing: "0.02em" }}>ABCDEFGHIJKLMNOPQRSTUVWXYZ</div>
          <div style={{ fontFamily: FONTS.body, fontSize: 13, color: T.grayLight }}>abcdefghijklmnopqrstuvwxyz 0123456789</div>
        </Card>
        <Card style={{ flex: 1 }}>
          <div style={{ fontSize: 11, color: T.gray, marginBottom: 6 }}>F.logo</div>
          <div style={{ fontFamily: FONTS.logo, fontSize: 24, fontWeight: 300, color: T.gray, letterSpacing: "0.12em" }}>Raleway</div>
          <div style={{ fontFamily: FONTS.logo, fontSize: 13, color: T.gray }}>300 · 400 · 600</div>
          <div style={{ fontFamily: FONTS.logo, fontSize: 13, color: T.grayLight, marginTop: 8, letterSpacing: "0.1em" }}>CUIDARTE TERAPIAS INTEGRADAS</div>
        </Card>
      </div>

      <Card>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid #f0f0f0" }}>
              {["Papel","Amostra","Token"].map(h => (
                <th key={h} style={{ textAlign: "left", fontSize: 10, fontWeight: 600, color: T.gray, padding: "0 0 8px", letterSpacing: "0.08em", textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {scale.map((s, i) => (
              <tr key={i} style={{ borderBottom: "1px solid #f7f7f7" }}>
                <td style={{ padding: "8px 0", fontSize: 11, color: T.gray, whiteSpace: "nowrap", paddingRight: 12 }}>{s.role}</td>
                <td style={{ padding: "8px 0", fontFamily: s.font, fontSize: s.size * 0.55, fontWeight: s.weight, color: T.grayDark }}>{s.sample}</td>
                <td style={{ padding: "8px 0", fontSize: 10, fontFamily: "monospace", color: T.blue1, whiteSpace: "nowrap" }}>{s.token}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <div style={{ marginTop: 12, background: "#FFF8E1", border: `1px solid ${T.warn}44`, borderLeft: `3px solid ${T.warn}`, borderRadius: 8, padding: "10px 14px" }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: T.warn }}>⚠ Regra de auditório — </span>
        <span style={{ fontSize: 12, color: T.grayDark }}>Nenhum texto visível pela plateia deve ser menor que <strong>20px</strong> no canvas 1280×720. Corpo mínimo: <strong>22px</strong>. Títulos de slide: <strong>48px+</strong>.</span>
      </div>

      <Divider mt={20} mb={20} />

      <SectionTitle>Tokens de Gráfico</SectionTitle>
      <SectionLabel>Recharts — tamanhos revisados para projeção</SectionLabel>
      <Card>
        {[
          { elem: "XAxis tick",        size: "28px / 700", note: "Shortcodes REL · INF · DEM · MAE" },
          { elem: "YAxis tick",        size: "22px / 400", note: "Escala 0–7" },
          { elem: "Legend",            size: "24px / 400", note: "Nome das unidades" },
          { elem: "Tooltip label",     size: "22px / 600", note: "CTooltip — cabeçalho" },
          { elem: "Tooltip body",      size: "20px / 400", note: "CTooltip — valores" },
          { elem: "Barra maxBarSize",  size: "28px",       note: "Largura máx. de cada barra" },
        ].map((r, i) => (
          <div key={i} style={{ display: "flex", gap: 12, alignItems: "center", padding: "7px 0", borderBottom: i < 5 ? "1px solid #f5f5f5" : "none" }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: T.grayDark, width: 130, flexShrink: 0 }}>{r.elem}</span>
            <span style={{ fontSize: 11, fontFamily: "monospace", color: T.blue1, width: 90, flexShrink: 0 }}>{r.size}</span>
            <span style={{ fontSize: 11, color: T.gray }}>{r.note}</span>
          </div>
        ))}
      </Card>
    </div>
  );
}

function StatusSection() {
  return (
    <div>
      <SectionTitle>Sistema de Status</SectionTitle>
      <SectionLabel>Função statusOf(value) — escala 1–7</SectionLabel>

      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
        {STATUSES.map((s, i) => (
          <Card key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", borderLeft: `4px solid ${s.color}` }}>
            <div style={{ flex: "0 0 42px" }}>
              <div style={{ fontFamily: FONTS.body, fontWeight: 700, fontSize: 18, color: s.color }}>{s.range}</div>
            </div>
            <div style={{ flex: 1 }}>
              <span style={{ display: "inline-block", padding: "4px 12px", borderRadius: 16, fontSize: 12, fontWeight: 600, background: s.bg, color: s.color }}>{s.label}</span>
            </div>
            <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
              <div style={{ width: 14, height: 14, borderRadius: 7, background: s.color }} />
              <span style={{ fontSize: 10, fontFamily: "monospace", color: T.gray }}>{s.color}</span>
            </div>
          </Card>
        ))}
      </div>

      <SectionTitle>Badge Component</SectionTitle>
      <SectionLabel>Renderizado a partir do statusOf()</SectionLabel>
      <Card style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        {[6.1, 4.8, 4.2, 3.6].map(v => {
          const s = STATUSES.find((_, i) => v >= [5, 4.5, 4, 0][i]) || STATUSES[3];
          const correct = v >= 5 ? STATUSES[0] : v >= 4.5 ? STATUSES[1] : v >= 4 ? STATUSES[2] : STATUSES[3];
          return (
            <div key={v} style={{ textAlign: "center" }}>
              <div style={{ fontWeight: 700, fontSize: 22, color: correct.color, marginBottom: 4 }}>{v}</div>
              <span style={{ display: "inline-block", padding: "3px 10px", borderRadius: 16, fontSize: 12, fontWeight: 600, background: correct.bg, color: correct.color }}>{correct.label}</span>
            </div>
          );
        })}
      </Card>
    </div>
  );
}

function ComponentsSection() {
  const [openExpand, setOpenExpand] = useState(false);
  const [barRun, setBarRun] = useState(false);

  return (
    <div>
      {/* GaugeBar */}
      <SectionTitle>GaugeBar</SectionTitle>
      <SectionLabel>Barra de progresso com animação e badge de status</SectionLabel>
      <Card style={{ marginBottom: 16 }}>
        {DIMS.map((d, i) => {
          const v = [4.9, 5.4, 3.7, 4.8][i];
          const pct = barRun ? (v / 7) * 100 : 0;
          const status = v >= 5 ? STATUSES[0] : v >= 4.5 ? STATUSES[1] : v >= 4 ? STATUSES[2] : STATUSES[3];
          return (
            <div key={d.key} style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 5 }}>
                <span style={{ fontSize: 13, fontWeight: 500, color: T.grayDark }}>{d.label}</span>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ fontSize: 18, fontWeight: 700, color: d.color }}>{v}</span>
                  <span style={{ display: "inline-block", padding: "2px 8px", borderRadius: 14, fontSize: 11, fontWeight: 600, background: status.bg, color: status.color }}>{status.label}</span>
                </div>
              </div>
              <div style={{ height: 8, borderRadius: 4, background: "#EEF2E8", overflow: "hidden" }}>
                <div style={{ height: "100%", borderRadius: 4, background: d.color, width: `${pct}%`, transition: "width 1s cubic-bezier(0.22,1,0.36,1)" }} />
              </div>
            </div>
          );
        })}
        <button onClick={() => setBarRun(r => !r)} style={{ marginTop: 8, fontFamily: FONTS.body, fontSize: 12, padding: "6px 14px", borderRadius: 20, border: `1px solid ${T.blue1}`, background: "transparent", color: T.blue1, cursor: "pointer" }}>
          {barRun ? "↺ Resetar" : "▶ Animar"}
        </button>
      </Card>

      <Divider mt={16} mb={16} />

      {/* ExpandBox */}
      <SectionTitle>ExpandBox</SectionTitle>
      <SectionLabel>Card colapsável com ícone e borda lateral animada</SectionLabel>
      <div onClick={() => setOpenExpand(o => !o)} style={{ ...{ background: T.white, borderRadius: 14, padding: "16px 20px", boxShadow: "0 2px 12px rgba(26,82,118,0.04)" }, cursor: "pointer", borderLeft: openExpand ? `4px solid ${T.teal}` : "1px solid rgba(26,82,118,0.07)", transition: "all 0.35s ease", marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 22 }}>✨</span>
            <span style={{ fontWeight: 700, fontSize: 16, color: openExpand ? T.teal : T.blue2 }}>Significado do Trabalho</span>
          </div>
          <span style={{ fontSize: 16, color: T.grayLight, transition: "transform 0.3s", transform: openExpand ? "rotate(180deg)" : "none" }}>▼</span>
        </div>
        <div style={{ maxHeight: openExpand ? 200 : 0, opacity: openExpand ? 1 : 0, overflow: "hidden", transition: "max-height 0.5s ease, opacity 0.4s ease", marginTop: openExpand ? 12 : 0 }}>
          {["Autonomia no trabalho", "Alinhamento de valores", "Percepção de propósito"].map((it, i) => (
            <div key={i} style={{ display: "flex", gap: 8, marginBottom: 5 }}>
              <span style={{ width: 5, height: 5, borderRadius: 3, background: T.teal, marginTop: 6, flexShrink: 0 }} />
              <span style={{ fontSize: 13, color: T.grayDark }}>{it}</span>
            </div>
          ))}
        </div>
      </div>

      <Divider mt={8} mb={16} />

      {/* BulletList */}
      <SectionTitle>BulletList</SectionTitle>
      <SectionLabel>Lista com marcador colorido — props: items[], color</SectionLabel>
      <div style={{ display: "flex", gap: 12 }}>
        {[[T.good, "✅ Positivos", ["Média 5,5 em INF", "Alta adesão: 86,4%", "Relações favoráveis"]], [T.danger, "🔴 Riscos", ["DEM abaixo de 4,0", "Ritmo intenso", "Fadiga ocupacional"]]].map(([color, title, items]) => (
          <Card key={title} style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color, marginBottom: 8 }}>{title}</div>
            {items.map((it, i) => (
              <div key={i} style={{ display: "flex", gap: 7, marginBottom: 5, alignItems: "flex-start" }}>
                <span style={{ width: 5, height: 5, borderRadius: 3, background: color, marginTop: 5, flexShrink: 0 }} />
                <span style={{ fontSize: 13, color: T.grayDark, lineHeight: 1.5 }}>{it}</span>
              </div>
            ))}
          </Card>
        ))}
      </div>

      <Divider mt={16} mb={16} />

      {/* Petals decoration */}
      <SectionTitle>Petals — Elemento Decorativo</SectionTitle>
      <SectionLabel>Ícone SVG da marca Cuidarte (size, opacity)</SectionLabel>
      <Card style={{ display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
        {[32, 52, 72, 96].map(s => (
          <div key={s} style={{ textAlign: "center" }}>
            <Petals size={s} opacity={0.7} />
            <div style={{ fontSize: 10, color: T.gray, marginTop: 4 }}>{s}px</div>
          </div>
        ))}
      </Card>
    </div>
  );
}

function DimensionsSection() {
  return (
    <div>
      <SectionTitle>4 Dimensões Psicossociais</SectionTitle>
      <SectionLabel>Cores, ícones e shortcodes por dimensão</SectionLabel>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {DIMS.map(d => (
          <Card key={d.key} style={{ borderLeft: `4px solid ${d.color}`, padding: "14px 16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <span style={{ fontSize: 24 }}>{d.icon}</span>
              <div>
                <span style={{ fontWeight: 700, fontSize: 14, color: d.color, letterSpacing: "0.06em" }}>{d.short}</span>
                <p style={{ fontSize: 13, color: T.grayDark, margin: 0, fontWeight: 500 }}>{d.label}</p>
              </div>
            </div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              <Chip color={d.color}>{d.color}</Chip>
              <Chip color={T.gray}>DIM_COLORS.{d.key}</Chip>
            </div>
          </Card>
        ))}
      </div>

      <Divider mt={20} mb={20} />

      <SectionTitle>Mapeamento Unidades → Cores</SectionTitle>
      <SectionLabel>Cor de identidade por unidade operacional</SectionLabel>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {[
          ["Teresina", T.green2],
          ["Caxias",   T.blue1],
          ["Piripiri", T.teal],
          ["Picos",    T.blue2],
          ["Floriano", T.purple],
        ].map(([name, color]) => (
          <div key={name} style={{ textAlign: "center" }}>
            <div style={{ width: 44, height: 44, borderRadius: 22, background: color, margin: "0 auto 5px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontWeight: 700, fontSize: 11, color: "#fff" }}>{name.slice(0,2).toUpperCase()}</span>
            </div>
            <div style={{ fontSize: 11, fontWeight: 600, color: T.grayDark }}>{name}</div>
            <div style={{ fontSize: 10, fontFamily: "monospace", color: T.gray }}>{color}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LayoutSection() {
  return (
    <div>
      <SectionTitle>Estrutura de Slide</SectionTitle>
      <SectionLabel>Base: 1280 × 720px com scale responsivo</SectionLabel>
      <Card style={{ marginBottom: 16 }}>
        <div style={{ background: "#EEF2E8", borderRadius: 8, padding: 12, position: "relative", fontFamily: "monospace", fontSize: 11, color: T.grayDark }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
            <span style={{ color: T.gray }}>1280 × 720px</span>
            <span style={{ color: T.blue1 }}>scale = min(vw/1280, vh/720)</span>
          </div>
          <div style={{ border: `2px dashed ${T.grayLight}`, borderRadius: 8, padding: "8px 12px" }}>
            <div style={{ background: `linear-gradient(90deg, ${T.green2}, ${T.blue1})`, height: 3, borderRadius: 2, marginBottom: 6 }} />
            <div style={{ display: "flex", gap: 8, marginBottom: 6 }}>
              <div style={{ background: T.white, borderRadius: 6, padding: "6px 8px", fontSize: 11, color: T.grayDark, flex: 1 }}>H1 — fontWeight 700, fontSize 36, color blue2</div>
              <div style={{ background: T.white, borderRadius: 6, padding: "6px 8px", fontSize: 11, color: T.gray }}>top: 10px, right: 20px → slide counter</div>
            </div>
            <div style={{ background: T.white, borderRadius: 6, padding: "6px 8px", fontSize: 11, color: T.gray, marginBottom: 6 }}>SUB — fontSize 18, letterSpacing 0.06em, uppercase, color gray</div>
            <div style={{ background: "#F7F9F4", borderRadius: 6, height: 32, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 10, color: T.gray }}>slide content area — flex column, overflowY auto</span>
            </div>
            <div style={{ background: "rgba(255,255,255,0.95)", border: `1px solid rgba(26,82,118,0.06)`, borderRadius: 6, height: 28, display: "flex", alignItems: "center", justifyContent: "center", marginTop: 6 }}>
              <span style={{ fontSize: 10, color: T.gray }}>nav bar — height 56, backdropFilter blur(12px) — ◁ ● ● ● ● ▷</span>
            </div>
          </div>
        </div>
      </Card>

      <Divider mt={16} mb={16} />

      <SectionTitle>Tokens de Espaçamento e Sombra</SectionTitle>
      <SectionLabel>Valores usados nos cards e slides</SectionLabel>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {[
          { label: "Card border-radius", value: "14px" },
          { label: "Card padding",       value: "20px 24px" },
          { label: "Card shadow",        value: "0 2px 16px rgba(26,82,118,0.05)" },
          { label: "Slide padding",      value: "36px 48px 72px" },
          { label: "Nav dot active",     value: "24px × 9px, br:5" },
          { label: "Nav dot inactive",   value: "9px × 9px, br:5" },
          { label: "Progress bar h",     value: "3px topo / 8px gauge" },
          { label: "Transition padrão",  value: "cubic-bezier(0.22,1,0.36,1) 1s" },
        ].map(t => (
          <div key={t.label} style={{ background: "#F7F9F4", borderRadius: 8, padding: "8px 12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 12, color: T.gray }}>{t.label}</span>
            <span style={{ fontSize: 11, fontFamily: "monospace", color: T.blue1 }}>{t.value}</span>
          </div>
        ))}
      </div>

      <Divider mt={16} mb={16} />

      <SectionTitle>Animações</SectionTitle>
      <SectionLabel>Padrões de motion da apresentação</SectionLabel>
      <Card>
        {[
          { name: "AnimNum",       desc: "Count-up com easing cúbico (900ms), delay configurável por dimensão" },
          { name: "GaugeBar width","desc": "width 0% → N%, transition 1s cubic-bezier(0.22,1,0.36,1), delay * 150ms" },
          { name: "Slide enter",   desc: "opacity 0→1 + translateY(30px)→0, 0.5s ease, via prop visible" },
          { name: "ExpandBox",     desc: "maxHeight 0→1200px + opacity, 0.6s ease — conteúdo colapsável" },
          { name: "Border expand", desc: "border 1px solid → borderLeft 4px solid color, 0.35s ease" },
        ].map(a => (
          <div key={a.name} style={{ display: "flex", gap: 10, marginBottom: 10, paddingBottom: 10, borderBottom: "1px solid #f5f5f5" }}>
            <Chip color={T.blue1}>{a.name}</Chip>
            <span style={{ fontSize: 12, color: T.grayDark, lineHeight: 1.5 }}>{a.desc}</span>
          </div>
        ))}
      </Card>
    </div>
  );
}

// ── MAIN ──────────────────────────────────────────────────────────────────
export default function DesignSystem() {
  const [tab, setTab] = useState("tokens");

  const sections = {
    tokens:     <TokensSection />,
    typography: <TypographySection />,
    status:     <StatusSection />,
    components: <ComponentsSection />,
    dimensions: <DimensionsSection />,
    layout:     <LayoutSection />,
  };

  return (
    <div style={{ fontFamily: FONTS.body, background: "#F7F9F4", minHeight: "100vh", padding: "0 0 48px" }}>
      {/* Header */}
      <div style={{ background: T.white, borderBottom: "1px solid rgba(26,82,118,0.07)", padding: "20px 32px", marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Petals size={44} opacity={0.7} />
          <div>
            <div style={{ fontFamily: FONTS.logo, fontWeight: 300, fontSize: 22, color: T.gray, letterSpacing: "0.14em" }}>
              CUIDARTE<span style={{ fontSize: 11, verticalAlign: "super" }}>®</span>
            </div>
            <h1 style={{ fontFamily: FONTS.body, fontWeight: 700, fontSize: 18, color: T.blue2, margin: 0 }}>
              Design System — Mind Corporativo
            </h1>
          </div>
          <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
            <Chip color={T.green2}>Sora + Raleway</Chip>
            <Chip color={T.blue1}>Recharts</Chip>
            <Chip color={T.teal}>React 18</Chip>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 860, margin: "0 auto", padding: "0 24px" }}>
        <NavBar active={tab} onNav={setTab} />
        {sections[tab]}
      </div>
    </div>
  );
}
