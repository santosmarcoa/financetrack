import { useState, useEffect, useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area
} from "recharts";
import {
  Home, TrendingUp, ArrowUpCircle, ArrowDownCircle, CreditCard,
  Target, Settings, Plus, Edit2, Trash2, ChevronLeft, ChevronRight,
  AlertTriangle, CheckCircle, X, Wallet, Menu, Bell, Search,
  Shield, Calendar, FileText
} from "lucide-react";

// ══════════════════════════════════════════════════════════════════
// INJEÇÃO DE ESTILOS GLOBAIS
// ══════════════════════════════════════════════════════════════════
function useStyles() {
  useEffect(() => {
    if (document.getElementById("ff-css")) return;
    const el = document.createElement("style");
    el.id = "ff-css";
    el.textContent = `
      #ff-root * { font-family: 'Segoe UI', system-ui, -apple-system, sans-serif; box-sizing: border-box; margin: 0; padding: 0; }
      #ff-root { height: 100vh; overflow: hidden; background: #f1f5f9; display: flex; }
      .ff-sidebar { background: #0f172a; width: 220px; flex-shrink: 0; display: flex; flex-direction: column; transition: width 0.25s ease; overflow: hidden; }
      .ff-sidebar.collapsed { width: 60px; }
      .ff-nav-btn { display: flex; align-items: center; gap: 10px; padding: 10px 14px; border-radius: 10px; cursor: pointer; transition: all 0.15s; color: #64748b; font-size: 14px; font-weight: 500; background: none; border: none; width: 100%; white-space: nowrap; font-family: inherit; }
      .ff-nav-btn:hover { background: rgba(255,255,255,0.07); color: #cbd5e1; }
      .ff-nav-btn.active { background: rgba(99,102,241,0.18); color: #a5b4fc; }
      .ff-card { background: white; border-radius: 14px; border: 1px solid #e2e8f0; }
      .ff-input { width: 100%; padding: 9px 12px; border: 1.5px solid #e2e8f0; border-radius: 10px; font-size: 14px; background: #f8fafc; outline: none; font-family: inherit; color: #1e293b; transition: border-color 0.15s, box-shadow 0.15s; }
      .ff-input:focus { border-color: #6366f1; background: white; box-shadow: 0 0 0 3px rgba(99,102,241,0.12); }
      select.ff-input { appearance: none; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 10px center; padding-right: 34px; cursor: pointer; }
      textarea.ff-input { resize: none; }
      .ff-btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; padding: 9px 16px; border-radius: 10px; font-size: 13px; font-weight: 500; cursor: pointer; border: none; font-family: inherit; transition: all 0.15s; white-space: nowrap; }
      .ff-btn-indigo { background: #6366f1; color: white; }
      .ff-btn-indigo:hover { background: #4f46e5; box-shadow: 0 4px 14px rgba(99,102,241,0.35); transform: translateY(-1px); }
      .ff-btn-emerald { background: #10b981; color: white; }
      .ff-btn-emerald:hover { background: #059669; box-shadow: 0 4px 14px rgba(16,185,129,0.3); transform: translateY(-1px); }
      .ff-btn-slate { background: #f1f5f9; color: #475569; }
      .ff-btn-slate:hover { background: #e2e8f0; }
      .ff-btn-rose { background: #fff1f2; color: #f43f5e; border: 1px solid #fecdd3; }
      .ff-btn-rose:hover { background: #ffe4e6; }
      .ff-row { display: flex; align-items: center; padding: 12px 20px; border-bottom: 1px solid #f8fafc; transition: background 0.1s; }
      .ff-row:last-child { border-bottom: none; }
      .ff-row:hover { background: #f8fafc; }
      .ff-row:hover .ff-row-act { opacity: 1; }
      .ff-row-act { opacity: 0; transition: opacity 0.15s; display: flex; gap: 3px; }
      .ff-icon-btn { padding: 6px; border-radius: 8px; border: none; background: none; cursor: pointer; color: #94a3b8; transition: all 0.15s; display: flex; align-items: center; }
      .ff-icon-btn.edit:hover { color: #6366f1; background: #eef2ff; }
      .ff-icon-btn.del:hover { color: #f43f5e; background: #fff1f2; }
      .ff-overlay { position: fixed; inset: 0; background: rgba(15,23,42,0.55); backdrop-filter: blur(4px); z-index: 999; display: flex; align-items: center; justify-content: center; padding: 20px; }
      .ff-modal { background: white; border-radius: 18px; width: 100%; max-width: 560px; max-height: 90vh; overflow-y: auto; box-shadow: 0 25px 60px rgba(0,0,0,0.25); }
      .ff-chip { display: inline-flex; align-items: center; padding: 2px 7px; border-radius: 5px; font-size: 11px; font-weight: 500; flex-shrink: 0; }
      .ff-progress { height: 6px; background: #f1f5f9; border-radius: 99px; overflow: hidden; }
      .ff-progress-fill { height: 100%; border-radius: 99px; transition: width 0.6s ease; }
      ::-webkit-scrollbar { width: 4px; height: 4px; }
      ::-webkit-scrollbar-track { background: transparent; }
      ::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 4px; }
      @keyframes ff-spin { to { transform: rotate(360deg); } }
    `;
    document.head.appendChild(el);
  }, []);
}

// ══════════════════════════════════════════════════════════════════
// CONSTANTES
// ══════════════════════════════════════════════════════════════════
const CURRENCIES = {
  BRL: { symbol: "R$",   name: "Real Brasileiro"  },
  USD: { symbol: "US$",  name: "Dólar Americano"  },
  EUR: { symbol: "€",    name: "Euro"              },
};

const MONTHS   = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
const MONTHS_S = ["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"];

const INCOME_CAT = {
  "Salário":       ["Principal","Décimo Terceiro","Férias","Hora Extra","Adiantamento"],
  "Freelance":     ["Projeto","Consultoria","Serviço Pontual"],
  "Renda Passiva": ["Aluguel","Royalties","Licenciamento"],
  "Investimentos": ["Dividendos","CDB/LCI/LCA","FIIs","Ações","Tesouro Direto","Cripto"],
  "Reembolsos":    ["Trabalho","Saúde","Seguro","Outros"],
  "Vendas":        ["Bens Usados","Produtos","Marketplace"],
  "Bonificações":  ["Bônus","PLR","Comissão"],
  "Outros":        ["Herança","Doação","Premiação","Outros"],
};

const EXPENSE_CAT = {
  "Moradia":          ["Aluguel","Condomínio","IPTU","Manutenção","Seguro Residencial"],
  "Utilidades":       ["Água","Luz/Energia","Internet","Telefone","Gás"],
  "Supermercado":     ["Mercado","Feira","Mercearia","Hortifrúti"],
  "Farmácia":         ["Medicamentos","Higiene","Cuidados","Suplementos"],
  "Saúde":            ["Consulta","Exames","Plano de Saúde","Dentista","Terapia"],
  "Transporte":       ["Combustível","Manutenção Veículo","Transporte Público","App (Uber/99)","Pedágio","IPVA","Seguro Auto"],
  "Cartão de Créd.":  ["Fatura","Anuidade","Encargos"],
  "Assinaturas":      ["Streaming Vídeo","Streaming Música","Software","Academia","Clube"],
  "Educação":         ["Curso","Faculdade","Material","Livros","Idiomas"],
  "Lazer":            ["Entretenimento","Hobbies","Esportes","Cinema","Shows"],
  "Restaurantes":     ["Almoço","Jantar","Fast Food","Delivery","Café"],
  "Viagens":          ["Passagens","Hospedagem","Alimentação","Passeios","Seguro Viagem"],
  "Pets":             ["Ração","Veterinário","Pet Shop","Plano Pet"],
  "Impostos":         ["IR","IOF","Outros Impostos"],
  "Dívidas":          ["Empréstimo","Financiamento","Cheque Especial"],
  "Investimentos":    ["Ações","FIIs","CDB","Poupança","Previdência","Tesouro"],
  "Compras":          ["Roupas","Eletrônicos","Móveis","Presentes","Decoração"],
  "Emergências":      ["Saúde Urgente","Conserto Urgente","Imprevisto"],
  "Outros":           ["Doações","Serviços","Taxas Bancárias","Outros"],
};

const PAY_METHODS  = ["Dinheiro","PIX","Débito","Crédito","Boleto","TED/DOC"];
const RECURRENCES  = ["Única","Semanal","Quinzenal","Mensal","Bimestral","Trimestral","Semestral","Anual"];
const CARD_COLORS  = ["#6366f1","#8b5cf6","#ec4899","#f59e0b","#10b981","#3b82f6","#ef4444","#14b8a6","#f97316","#84cc16"];
const GOAL_CATS    = ["Viagem","Reforma","Veículo","Imóvel","Eletrônico","Educação","Reserva de Emergência","Investimento","Evento","Outro"];
const CHART_COLS   = ["#6366f1","#ec4899","#f59e0b","#10b981","#3b82f6","#8b5cf6","#ef4444","#14b8a6","#f97316","#84cc16"];

// Regras financeiras — baseadas em princípios amplamente difundidos de educação financeira
const FIN_RULES = [
  { key:"moradia",     label:"Moradia + Utilidades", cats:["Moradia","Utilidades"],          max:0.30, color:"#6366f1" },
  { key:"alimentacao", label:"Alimentação",           cats:["Supermercado","Restaurantes"],   max:0.15, color:"#10b981" },
  { key:"transporte",  label:"Transporte",            cats:["Transporte"],                    max:0.15, color:"#f59e0b" },
  { key:"lazer",       label:"Lazer & Assinaturas",   cats:["Lazer","Assinaturas"],            max:0.10, color:"#ec4899" },
  { key:"saude",       label:"Saúde & Farmácia",      cats:["Saúde","Farmácia"],               max:0.10, color:"#14b8a6" },
  { key:"dividas",     label:"Dívidas",               cats:["Dívidas"],                        max:0.30, color:"#ef4444" },
  { key:"invest",      label:"Investimentos",          cats:["Investimentos"],                  min:0.10, color:"#8b5cf6" },
];

// ══════════════════════════════════════════════════════════════════
// STORAGE (window.storage para o artefato; localStorage como fallback local)
// ══════════════════════════════════════════════════════════════════
const SK = { tx:"ff_tx", cards:"ff_cards", goals:"ff_goals", cfg:"ff_cfg" };

async function sGet(key) {
  try {
    if (window.storage) {
      const r = await window.storage.get(key);
      return r ? JSON.parse(r.value) : null;
    }
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : null;
  } catch { return null; }
}

async function sSet(key, val) {
  try {
    if (window.storage) { await window.storage.set(key, JSON.stringify(val)); return; }
    localStorage.setItem(key, JSON.stringify(val));
  } catch {}
}

// ══════════════════════════════════════════════════════════════════
// UTILITÁRIOS
// ══════════════════════════════════════════════════════════════════
const fmt    = (v, c="BRL") => `${CURRENCIES[c].symbol} ${Math.abs(v).toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2})}`;
const fmtDt  = s => s ? s.split("-").reverse().join("/") : "—";
const uid    = () => `${Date.now()}_${Math.random().toString(36).slice(2,6)}`;
const getNow = () => { const d=new Date(); return {month:d.getMonth(),year:d.getFullYear()}; };

// ── Motor de Análise Financeira ──────────────────────────────────
function analyze(txs) {
  const income   = txs.filter(t=>t.type==="income").reduce((s,t)=>s+t.amount,0);
  const expenses = txs.filter(t=>t.type==="expense").reduce((s,t)=>s+t.amount,0);
  const balance  = income - expenses;
  const rate     = income > 0 ? (balance/income)*100 : 0;
  const alerts   = [];

  if (income > 0) {
    FIN_RULES.forEach(r => {
      const total = txs.filter(t=>t.type==="expense"&&r.cats.includes(t.category)).reduce((s,t)=>s+t.amount,0);
      const pct = total / income;
      if (r.max && pct > r.max)
        alerts.push({ type:"danger",  msg:`${r.label}: ${(pct*100).toFixed(1)}% da renda — limite recomendado: ${(r.max*100).toFixed(0)}%` });
      if (r.min && pct < r.min)
        alerts.push({ type:"warning", msg:`${r.label}: ${(pct*100).toFixed(1)}% da renda — meta: mínimo de ${(r.min*100).toFixed(0)}%` });
    });
    if (expenses > income)
      alerts.push({ type:"danger",  msg:"⚠️ Despesas superam receitas este mês! Revise seu orçamento urgentemente." });
    else if (rate < 5)
      alerts.push({ type:"warning", msg:`Taxa de poupança em ${rate.toFixed(1)}% — tente poupar pelo menos 10% da renda` });
    else if (rate >= 20)
      alerts.push({ type:"success", msg:`Excelente! Taxa de poupança de ${rate.toFixed(1)}% — acima da meta recomendada de 20% ✓` });
  }
  return { income, expenses, balance, rate, alerts };
}

// ══════════════════════════════════════════════════════════════════
// COMPONENTES UI PRIMITIVOS
// ══════════════════════════════════════════════════════════════════
function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div className="ff-overlay" onClick={e => e.target===e.currentTarget && onClose()}>
      <div className="ff-modal">
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"18px 24px",borderBottom:"1px solid #f1f5f9"}}>
          <span style={{fontSize:16,fontWeight:600,color:"#0f172a"}}>{title}</span>
          <button onClick={onClose} className="ff-icon-btn"><X size={16}/></button>
        </div>
        <div style={{padding:"20px 24px"}}>{children}</div>
      </div>
    </div>
  );
}

function Fld({ label, req, hint, children }) {
  return (
    <div style={{display:"flex",flexDirection:"column",gap:5}}>
      <label style={{fontSize:12,fontWeight:500,color:"#374151"}}>
        {label}{req && <span style={{color:"#ef4444"}}> *</span>}
      </label>
      {children}
      {hint && <span style={{fontSize:11,color:"#9ca3af"}}>{hint}</span>}
    </div>
  );
}

function AlertCard({ type, msg }) {
  const s = {
    danger:  { bg:"#fff1f2", br:"#fecdd3", c:"#e11d48", ic:<AlertTriangle size={14}/> },
    warning: { bg:"#fffbeb", br:"#fde68a", c:"#d97706", ic:<AlertTriangle size={14}/> },
    success: { bg:"#f0fdf4", br:"#bbf7d0", c:"#16a34a", ic:<CheckCircle  size={14}/> },
    info:    { bg:"#eff6ff", br:"#bfdbfe", c:"#3b82f6", ic:<Bell         size={14}/> },
  }[type] || { bg:"#f8fafc", br:"#e2e8f0", c:"#64748b", ic:<Bell size={14}/> };
  return (
    <div style={{display:"flex",gap:10,alignItems:"flex-start",padding:"10px 14px",borderRadius:10,background:s.bg,border:`1px solid ${s.br}`,color:s.c,fontSize:13,lineHeight:1.5}}>
      <span style={{marginTop:1,flexShrink:0}}>{s.ic}</span>
      <span>{msg}</span>
    </div>
  );
}

function KpiCard({ label, val, sub, icon, bg, fg }) {
  return (
    <div className="ff-card" style={{padding:18}}>
      <div style={{width:38,height:38,borderRadius:10,background:bg,display:"flex",alignItems:"center",justifyContent:"center",color:fg,marginBottom:12}}>{icon}</div>
      <div style={{fontSize:12,color:"#94a3b8",marginBottom:3}}>{label}</div>
      <div style={{fontSize:20,fontWeight:700,color:"#0f172a",lineHeight:1.2}}>{val}</div>
      {sub && <div style={{fontSize:11,color:"#94a3b8",marginTop:3}}>{sub}</div>}
    </div>
  );
}

function G2({ children }) {
  return <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>{children}</div>;
}

// ══════════════════════════════════════════════════════════════════
// FORMULÁRIO DE TRANSAÇÃO
// ══════════════════════════════════════════════════════════════════
function TxForm({ type, tx, onSave, onClose, cards, cur }) {
  const cats  = type === "income" ? INCOME_CAT : EXPENSE_CAT;
  const today = new Date().toISOString().split("T")[0];

  const [f, setF] = useState({
    date:          tx?.date          || today,
    category:      tx?.category      || Object.keys(cats)[0],
    subcategory:   tx?.subcategory   || "",
    description:   tx?.description   || "",
    amount:        tx?.amount?.toString() || "",
    recurrence:    tx?.recurrence    || "Única",
    paymentMethod: tx?.paymentMethod || "PIX",
    cardId:        tx?.cardId        || "",
    installments:  tx?.installments  || 1,
    notes:         tx?.notes         || "",
  });

  const up  = k => e => setF(p => ({ ...p, [k]: e.target.value, ...(k==="category" ? {subcategory:""} : {}) }));
  const sub = cats[f.category] || [];

  const save = () => {
    if (!f.date || !f.amount || !f.category) { alert("Preencha Data, Categoria e Valor."); return; }
    const amt = parseFloat(f.amount.replace(",","."));
    if (isNaN(amt) || amt <= 0) { alert("Valor inválido."); return; }
    const d = new Date(f.date + "T12:00:00");
    onSave({ ...f, amount: amt, type, month: d.getMonth(), year: d.getFullYear() });
  };

  return (
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      <G2>
        <Fld label="Data" req><input className="ff-input" type="date" value={f.date} onChange={up("date")}/></Fld>
        <Fld label="Valor" req><input className="ff-input" type="number" step="0.01" min="0" placeholder="0,00" value={f.amount} onChange={up("amount")}/></Fld>
      </G2>
      <G2>
        <Fld label="Categoria" req>
          <select className="ff-input" value={f.category} onChange={up("category")}>
            {Object.keys(cats).map(c => <option key={c}>{c}</option>)}
          </select>
        </Fld>
        <Fld label="Subcategoria">
          <select className="ff-input" value={f.subcategory} onChange={up("subcategory")}>
            <option value="">Selecione...</option>
            {sub.map(s => <option key={s}>{s}</option>)}
          </select>
        </Fld>
      </G2>
      <Fld label="Descrição">
        <input className="ff-input" placeholder="Descreva esta transação..." value={f.description} onChange={up("description")}/>
      </Fld>
      <G2>
        <Fld label="Recorrência">
          <select className="ff-input" value={f.recurrence} onChange={up("recurrence")}>
            {RECURRENCES.map(r => <option key={r}>{r}</option>)}
          </select>
        </Fld>
        {type === "expense" && (
          <Fld label="Método de Pagamento">
            <select className="ff-input" value={f.paymentMethod} onChange={up("paymentMethod")}>
              {PAY_METHODS.map(m => <option key={m}>{m}</option>)}
            </select>
          </Fld>
        )}
      </G2>
      {type === "expense" && f.paymentMethod === "Crédito" && (
        <G2>
          <Fld label="Cartão">
            <select className="ff-input" value={f.cardId} onChange={up("cardId")}>
              <option value="">Sem cartão específico</option>
              {cards.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </Fld>
          <Fld label="Parcelas">
            <select className="ff-input" value={f.installments} onChange={up("installments")}>
              {Array.from({length:48},(_,i)=>i+1).map(n => <option key={n} value={n}>{n}x</option>)}
            </select>
          </Fld>
        </G2>
      )}
      <Fld label="Observações">
        <textarea className="ff-input" rows={2} placeholder="Notas adicionais..." value={f.notes} onChange={up("notes")}/>
      </Fld>
      <div style={{display:"flex",gap:10,justifyContent:"flex-end",paddingTop:6}}>
        <button className="ff-btn ff-btn-slate" onClick={onClose}>Cancelar</button>
        <button className={`ff-btn ${type==="income" ? "ff-btn-emerald" : "ff-btn-indigo"}`} onClick={save}>
          {tx ? "Salvar Alterações" : `Adicionar ${type==="income" ? "Receita" : "Despesa"}`}
        </button>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// DASHBOARD
// ══════════════════════════════════════════════════════════════════
function Dashboard({ mTx, allTx, month, year, cur, goals, cards }) {
  const { income, expenses, balance, rate, alerts } = useMemo(() => analyze(mTx), [mTx]);

  const catData = useMemo(() => {
    const m = {};
    mTx.filter(t => t.type==="expense").forEach(t => { m[t.category] = (m[t.category]||0) + t.amount; });
    return Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([name,value],i) => ({ name, value, color: CHART_COLS[i] }));
  }, [mTx]);

  const trend = useMemo(() => Array.from({length:6}, (_,i) => {
    let m = month - (5-i), y = year;
    while (m < 0) { m += 12; y--; }
    const tx  = allTx.filter(t => t.month===m && t.year===y);
    const inc = tx.filter(t=>t.type==="income").reduce((s,t)=>s+t.amount,0);
    const exp = tx.filter(t=>t.type==="expense").reduce((s,t)=>s+t.amount,0);
    return { name: MONTHS_S[m], receitas: inc, despesas: exp, saldo: inc - exp };
  }), [allTx, month, year]);

  const TT = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
      <div style={{background:"white",border:"1px solid #e2e8f0",borderRadius:12,padding:"10px 14px",boxShadow:"0 4px 20px rgba(0,0,0,0.1)",fontSize:12}}>
        <div style={{fontWeight:600,color:"#0f172a",marginBottom:6}}>{label}</div>
        {payload.map((p,i) => (
          <div key={i} style={{display:"flex",gap:8,alignItems:"center",marginBottom:3}}>
            <div style={{width:7,height:7,borderRadius:"50%",background:p.color}}/>
            <span style={{color:"#64748b"}}>{p.name}:</span>
            <span style={{fontWeight:600}}>{fmt(p.value,cur)}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      {/* KPIs */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14}}>
        <KpiCard label="Receita Total"   val={fmt(income,cur)}           sub={`${mTx.filter(t=>t.type==="income").length} lançamentos`}  icon={<ArrowUpCircle   size={18}/>} bg="#ecfdf5" fg="#10b981"/>
        <KpiCard label="Despesa Total"   val={fmt(expenses,cur)}         sub={`${mTx.filter(t=>t.type==="expense").length} lançamentos`} icon={<ArrowDownCircle size={18}/>} bg="#fff1f2" fg="#f43f5e"/>
        <KpiCard label="Saldo do Mês"    val={fmt(Math.abs(balance),cur)} sub={balance>=0?"Resultado positivo ✓":"⚠️ Déficit no período"} icon={<Wallet          size={18}/>} bg={balance>=0?"#eff6ff":"#fffbeb"} fg={balance>=0?"#6366f1":"#f59e0b"}/>
        <KpiCard label="Taxa de Poupança" val={`${Math.max(0,rate).toFixed(1)}%`} sub={rate>=20?"🏆 Acima da meta!":rate>=10?"✓ Meta atingida":"Meta: mínimo 10%"} icon={<TrendingUp size={18}/>} bg="#f5f3ff" fg="#7c3aed"/>
      </div>

      {/* Alertas */}
      {(alerts.length > 0 || income === 0) && (
        <div className="ff-card" style={{padding:18}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12,fontSize:14,fontWeight:600,color:"#0f172a"}}>
            <Bell size={15} color="#f59e0b"/> Inteligência Financeira
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {income === 0 && <AlertCard type="info" msg="Adicione receitas e despesas para ver a análise financeira completa deste mês"/>}
            {alerts.map((a,i) => <AlertCard key={i} type={a.type} msg={a.msg}/>)}
          </div>
        </div>
      )}

      {/* Gráficos linha 1 */}
      <div style={{display:"grid",gridTemplateColumns:"1.7fr 1fr",gap:16}}>
        <div className="ff-card" style={{padding:20}}>
          <div style={{fontSize:13,fontWeight:600,color:"#0f172a",marginBottom:16}}>Receitas × Despesas — 6 Meses</div>
          <ResponsiveContainer width="100%" height={210}>
            <BarChart data={trend} barGap={3} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false}/>
              <XAxis dataKey="name" tick={{fontSize:12,fill:"#94a3b8"}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:11,fill:"#94a3b8"}} axisLine={false} tickLine={false} tickFormatter={v=>`${(v/1000).toFixed(0)}k`}/>
              <Tooltip content={<TT/>}/>
              <Legend iconType="circle" iconSize={8} wrapperStyle={{fontSize:12,paddingTop:8}}/>
              <Bar dataKey="receitas" name="Receitas" fill="#10b981" radius={[5,5,0,0]}/>
              <Bar dataKey="despesas" name="Despesas" fill="#f43f5e" radius={[5,5,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="ff-card" style={{padding:20}}>
          <div style={{fontSize:13,fontWeight:600,color:"#0f172a",marginBottom:8}}>Despesas por Categoria</div>
          {catData.length === 0 ? (
            <div style={{height:240,display:"flex",alignItems:"center",justifyContent:"center",color:"#94a3b8",fontSize:13}}>Sem despesas este mês</div>
          ) : (
            <>
              <ResponsiveContainer width="100%" height={150}>
                <PieChart>
                  <Pie data={catData} cx="50%" cy="50%" innerRadius={44} outerRadius={68} paddingAngle={2} dataKey="value">
                    {catData.map((e,i) => <Cell key={i} fill={e.color}/>)}
                  </Pie>
                  <Tooltip formatter={v => fmt(v,cur)} contentStyle={{borderRadius:12,border:"1px solid #e2e8f0",fontSize:12}}/>
                </PieChart>
              </ResponsiveContainer>
              <div style={{display:"flex",flexDirection:"column",gap:7,marginTop:8}}>
                {catData.slice(0,5).map((d,i) => (
                  <div key={i} style={{display:"flex",alignItems:"center",gap:8,fontSize:12}}>
                    <div style={{width:7,height:7,borderRadius:"50%",background:d.color,flexShrink:0}}/>
                    <span style={{color:"#475569",flex:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{d.name}</span>
                    <span style={{color:"#94a3b8",fontWeight:500}}>{expenses>0?((d.value/expenses)*100).toFixed(0):0}%</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Gráficos linha 2 */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
        <div className="ff-card" style={{padding:20}}>
          <div style={{fontSize:13,fontWeight:600,color:"#0f172a",marginBottom:16}}>Saldo Mensal — 6 Meses</div>
          <ResponsiveContainer width="100%" height={190}>
            <AreaChart data={trend}>
              <defs>
                <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false}/>
              <XAxis dataKey="name" tick={{fontSize:12,fill:"#94a3b8"}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:11,fill:"#94a3b8"}} axisLine={false} tickLine={false} tickFormatter={v=>`${(v/1000).toFixed(0)}k`}/>
              <Tooltip content={<TT/>}/>
              <Area type="monotone" dataKey="saldo" name="Saldo" stroke="#6366f1" strokeWidth={2.5} fill="url(#sg)" dot={{fill:"#6366f1",strokeWidth:0,r:4}}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="ff-card" style={{padding:20}}>
          <div style={{fontSize:13,fontWeight:600,color:"#0f172a",marginBottom:14}}>Saúde Orçamentária</div>
          {income === 0 ? (
            <div style={{color:"#94a3b8",fontSize:13,textAlign:"center",paddingTop:52}}>Adicione receitas para ver análise</div>
          ) : (
            <div style={{display:"flex",flexDirection:"column",gap:11}}>
              {FIN_RULES.map(r => {
                const total = mTx.filter(t=>t.type==="expense"&&r.cats.includes(t.category)).reduce((s,t)=>s+t.amount,0);
                const pct   = income > 0 ? (total/income)*100 : 0;
                const lim   = (r.max||r.min)*100;
                const over  = r.max && pct > lim;
                const under = r.min && pct < lim;
                return (
                  <div key={r.key}>
                    <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4}}>
                      <span style={{color:"#475569"}}>{r.label}</span>
                      <span style={{fontWeight:600,color:over?"#ef4444":under?"#f59e0b":"#64748b"}}>
                        {pct.toFixed(1)}%
                        <span style={{fontWeight:400,color:"#94a3b8"}}> / {r.max?`≤${lim}%`:`≥${lim}%`}</span>
                      </span>
                    </div>
                    <div className="ff-progress">
                      <div className="ff-progress-fill" style={{width:`${Math.min((pct/lim)*100,100)}%`,background:over?"#ef4444":under?"#f59e0b":r.color}}/>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Mini objetivos */}
      {goals.length > 0 && (
        <div className="ff-card" style={{padding:20}}>
          <div style={{fontSize:13,fontWeight:600,color:"#0f172a",marginBottom:14}}>Progresso dos Objetivos</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:14}}>
            {goals.slice(0,4).map(g => {
              const p = g.targetAmount>0 ? Math.min((g.currentSaved/g.targetAmount)*100,100) : 0;
              return (
                <div key={g.id} style={{background:"#f8fafc",borderRadius:12,padding:14}}>
                  <div style={{fontSize:11,color:"#94a3b8",marginBottom:3}}>{g.category}</div>
                  <div style={{fontSize:13,fontWeight:600,color:"#0f172a",marginBottom:8}}>{g.name}</div>
                  <div className="ff-progress">
                    <div className="ff-progress-fill" style={{width:`${p}%`,background:"linear-gradient(90deg,#6366f1,#8b5cf6)"}}/>
                  </div>
                  <div style={{display:"flex",justifyContent:"space-between",marginTop:6,fontSize:11,color:"#94a3b8"}}>
                    <span>{fmt(g.currentSaved,cur)}</span>
                    <span style={{fontWeight:600,color:"#6366f1"}}>{p.toFixed(0)}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// PÁGINA DE TRANSAÇÕES
// ══════════════════════════════════════════════════════════════════
function Transactions({ mTx, onAdd, onEdit, onDel, cards, cur, month, year }) {
  const [tab,  setTab]  = useState("all");
  const [form, setForm] = useState(null);
  const [srch, setSrch] = useState("");
  const [catF, setCatF] = useState("");

  const inc = mTx.filter(t=>t.type==="income").reduce((s,t)=>s+t.amount,0);
  const exp = mTx.filter(t=>t.type==="expense").reduce((s,t)=>s+t.amount,0);

  const list = useMemo(() => mTx.filter(t => {
    if (tab==="income"  && t.type!=="income")  return false;
    if (tab==="expense" && t.type!=="expense") return false;
    if (catF && t.category !== catF) return false;
    if (srch && !`${t.description||""} ${t.category} ${t.subcategory||""}`.toLowerCase().includes(srch.toLowerCase())) return false;
    return true;
  }).sort((a,b) => new Date(b.date) - new Date(a.date)), [mTx,tab,srch,catF]);

  const allCats = [...new Set(mTx.map(t=>t.category))].sort();

  const save = d => {
    form.tx ? onEdit({...d,id:form.tx.id}) : onAdd(d);
    setForm(null);
  };

  return (
    <div style={{display:"flex",flexDirection:"column",gap:18}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div>
          <h1 style={{fontSize:22,fontWeight:700,color:"#0f172a"}}>Transações</h1>
          <p style={{fontSize:13,color:"#94a3b8",marginTop:3}}>{MONTHS[month]} de {year}</p>
        </div>
        <div style={{display:"flex",gap:8}}>
          <button className="ff-btn ff-btn-emerald" onClick={()=>setForm({type:"income", tx:null})}><Plus size={14}/>Receita</button>
          <button className="ff-btn ff-btn-indigo"  onClick={()=>setForm({type:"expense",tx:null})}><Plus size={14}/>Despesa</button>
        </div>
      </div>

      {/* Resumo */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12}}>
        {[
          {l:"Total Receitas", v:inc,     bg:"#ecfdf5", br:"#d1fae5", c:"#059669"},
          {l:"Total Despesas", v:exp,     bg:"#fff1f2", br:"#fecdd3", c:"#e11d48"},
          {l:"Saldo",          v:inc-exp, bg:inc-exp>=0?"#eff6ff":"#fffbeb", br:inc-exp>=0?"#c7d2fe":"#fde68a", c:inc-exp>=0?"#4f46e5":"#d97706"},
        ].map(s => (
          <div key={s.l} style={{background:s.bg,border:`1px solid ${s.br}`,borderRadius:12,padding:"12px 16px"}}>
            <div style={{fontSize:11,color:s.c,fontWeight:500,marginBottom:3}}>{s.l}</div>
            <div style={{fontSize:17,fontWeight:700,color:s.c}}>{fmt(Math.abs(s.v),cur)}</div>
          </div>
        ))}
      </div>

      {/* Filtros */}
      <div className="ff-card" style={{padding:14}}>
        <div style={{display:"flex",gap:10,flexWrap:"wrap",alignItems:"center"}}>
          <div style={{display:"flex",background:"#f8fafc",borderRadius:10,padding:3,gap:2}}>
            {[["all","Todas"],["income","Receitas"],["expense","Despesas"]].map(([v,l]) => (
              <button key={v} onClick={()=>setTab(v)}
                style={{padding:"6px 14px",borderRadius:8,border:"none",cursor:"pointer",fontSize:13,fontWeight:500,fontFamily:"inherit",
                  background:tab===v?"white":"transparent",color:tab===v?"#6366f1":"#64748b",
                  boxShadow:tab===v?"0 1px 3px rgba(0,0,0,0.08)":"none",transition:"all 0.15s"}}>
                {l}
              </button>
            ))}
          </div>
          <div style={{flex:1,minWidth:160,position:"relative"}}>
            <Search size={14} color="#94a3b8" style={{position:"absolute",left:11,top:"50%",transform:"translateY(-50%)"}}/>
            <input className="ff-input" style={{paddingLeft:32}} placeholder="Buscar transação..." value={srch} onChange={e=>setSrch(e.target.value)}/>
          </div>
          <select className="ff-input" style={{width:190}} value={catF} onChange={e=>setCatF(e.target.value)}>
            <option value="">Todas as categorias</option>
            {allCats.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {/* Lista */}
      <div className="ff-card" style={{overflow:"hidden"}}>
        {list.length === 0 ? (
          <div style={{padding:"50px 24px",textAlign:"center"}}>
            <div style={{width:52,height:52,borderRadius:14,background:"#f8fafc",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px"}}>
              <FileText size={22} color="#cbd5e1"/>
            </div>
            <div style={{fontSize:14,fontWeight:500,color:"#64748b"}}>Nenhuma transação encontrada</div>
            <div style={{fontSize:12,color:"#94a3b8",marginTop:4}}>Use os botões acima para adicionar receitas ou despesas</div>
          </div>
        ) : list.map(tx => {
          const card  = cards.find(c => String(c.id) === String(tx.cardId));
          const isInc = tx.type === "income";
          return (
            <div key={tx.id} className="ff-row">
              <div style={{width:36,height:36,borderRadius:10,background:isInc?"#ecfdf5":"#fff1f2",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginRight:12}}>
                {isInc ? <ArrowUpCircle size={17} color="#10b981"/> : <ArrowDownCircle size={17} color="#f43f5e"/>}
              </div>
              <div style={{flex:1,minWidth:0,marginRight:12}}>
                <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:3,flexWrap:"wrap"}}>
                  <span style={{fontSize:13,fontWeight:500,color:"#1e293b"}}>{tx.description || tx.subcategory || tx.category}</span>
                  <span className="ff-chip" style={{background:"#f1f5f9",color:"#64748b"}}>{tx.category}</span>
                  {tx.recurrence !== "Única" && <span className="ff-chip" style={{background:"#eff6ff",color:"#6366f1"}}>{tx.recurrence}</span>}
                  {card && <span className="ff-chip" style={{background:card.color+"22",color:card.color}}>{card.name}</span>}
                </div>
                <div style={{fontSize:11,color:"#94a3b8"}}>{fmtDt(tx.date)}{tx.paymentMethod ? ` · ${tx.paymentMethod}` : ""}</div>
              </div>
              <div style={{textAlign:"right",marginRight:10,flexShrink:0}}>
                <div style={{fontSize:14,fontWeight:700,color:isInc?"#10b981":"#f43f5e"}}>
                  {isInc ? "+" : "-"}{fmt(tx.amount,cur)}
                </div>
                {tx.installments > 1 && <div style={{fontSize:11,color:"#94a3b8"}}>{tx.installments}x parcelas</div>}
              </div>
              <div className="ff-row-act">
                <button className="ff-icon-btn edit" onClick={()=>setForm({type:tx.type,tx})}><Edit2 size={13}/></button>
                <button className="ff-icon-btn del"  onClick={()=>onDel(tx.id)}><Trash2 size={13}/></button>
              </div>
            </div>
          );
        })}
      </div>

      <Modal open={!!form} onClose={()=>setForm(null)}
        title={form?.tx ? "Editar Transação" : form?.type==="income" ? "Nova Receita" : "Nova Despesa"}>
        {form && <TxForm type={form.type} tx={form.tx} onSave={save} onClose={()=>setForm(null)} cards={cards} cur={cur}/>}
      </Modal>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// PÁGINA DE CARTÕES
// ══════════════════════════════════════════════════════════════════
function CardsPage({ cards, mTx, onAdd, onEdit, onDel, cur }) {
  const empty = { name:"", limit:"", closingDay:"25", dueDay:"5", color: CARD_COLORS[0] };
  const [form, setForm] = useState(null);
  const [cf,   setCf]   = useState(empty);
  const upCf = k => e => setCf(p => ({...p,[k]:e.target.value}));

  const openEdit = card => {
    setCf({name:card.name,limit:card.limit.toString(),closingDay:card.closingDay.toString(),dueDay:card.dueDay.toString(),color:card.color});
    setForm(card.id);
  };

  const save = () => {
    if (!cf.name || !cf.limit) { alert("Preencha nome e limite."); return; }
    const d = { name:cf.name, limit:parseFloat(cf.limit), closingDay:parseInt(cf.closingDay), dueDay:parseInt(cf.dueDay), color:cf.color };
    form === "add" ? onAdd(d) : onEdit({...d,id:form});
    setForm(null); setCf(empty);
  };

  const usage = card => {
    const used = mTx.filter(t=>t.type==="expense"&&String(t.cardId)===String(card.id)).reduce((s,t)=>s+t.amount,0);
    return { used, pct: card.limit>0 ? (used/card.limit)*100 : 0 };
  };

  const creditTx = mTx.filter(t=>t.type==="expense"&&t.paymentMethod==="Crédito").sort((a,b)=>new Date(b.date)-new Date(a.date));

  return (
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div>
          <h1 style={{fontSize:22,fontWeight:700,color:"#0f172a"}}>Cartões de Crédito</h1>
          <p style={{fontSize:13,color:"#94a3b8",marginTop:3}}>Gerencie limites, faturas e gastos</p>
        </div>
        <button className="ff-btn ff-btn-indigo" onClick={()=>{setCf(empty);setForm("add");}}><Plus size={14}/>Novo Cartão</button>
      </div>

      {cards.length === 0 ? (
        <div className="ff-card" style={{padding:60,textAlign:"center"}}>
          <div style={{width:52,height:52,borderRadius:14,background:"#f8fafc",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px"}}>
            <CreditCard size={22} color="#cbd5e1"/>
          </div>
          <div style={{fontSize:14,fontWeight:500,color:"#64748b"}}>Nenhum cartão cadastrado</div>
          <div style={{fontSize:12,color:"#94a3b8",marginTop:4}}>Adicione seus cartões para acompanhar limites e gastos</div>
        </div>
      ) : (
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:16}}>
          {cards.map(card => {
            const {used,pct} = usage(card);
            const barC = pct>80 ? "#ef4444" : pct>60 ? "#f59e0b" : "#10b981";
            const txtC = pct>80 ? "#dc2626" : pct>60 ? "#d97706" : "#059669";
            return (
              <div key={card.id} className="ff-card" style={{overflow:"hidden"}}>
                {/* Visual do cartão */}
                <div style={{padding:"22px 22px 18px",background:`linear-gradient(135deg,${card.color},${card.color}bb)`,color:"white",position:"relative",overflow:"hidden"}}>
                  <div style={{position:"absolute",top:-24,right:-24,width:96,height:96,borderRadius:"50%",background:"rgba(255,255,255,0.09)"}}/>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:20}}>
                    <div>
                      <div style={{fontSize:10,color:"rgba(255,255,255,0.6)",textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:4}}>Cartão de Crédito</div>
                      <div style={{fontSize:18,fontWeight:700}}>{card.name}</div>
                    </div>
                    <CreditCard size={26} color="rgba(255,255,255,0.45)"/>
                  </div>
                  <div style={{display:"flex",gap:22,fontSize:12}}>
                    <div><div style={{color:"rgba(255,255,255,0.55)",fontSize:10,marginBottom:2}}>Fechamento</div><div style={{fontWeight:500}}>Dia {card.closingDay}</div></div>
                    <div><div style={{color:"rgba(255,255,255,0.55)",fontSize:10,marginBottom:2}}>Vencimento</div><div style={{fontWeight:500}}>Dia {card.dueDay}</div></div>
                    <div><div style={{color:"rgba(255,255,255,0.55)",fontSize:10,marginBottom:2}}>Limite</div><div style={{fontWeight:500}}>{fmt(card.limit,cur)}</div></div>
                  </div>
                </div>
                {/* Dados de uso */}
                <div style={{padding:"16px 22px 18px"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8,fontSize:13}}>
                    <span style={{color:"#64748b"}}>Utilizado este mês</span>
                    <span style={{fontWeight:700,color:txtC}}>{pct.toFixed(1)}%</span>
                  </div>
                  <div className="ff-progress" style={{marginBottom:10}}>
                    <div className="ff-progress-fill" style={{width:`${Math.min(pct,100)}%`,background:barC}}/>
                  </div>
                  <div style={{display:"flex",justifyContent:"space-between",fontSize:12,color:"#94a3b8",marginBottom:12}}>
                    <span>Usado: {fmt(used,cur)}</span>
                    <span>Disponível: {fmt(Math.max(card.limit-used,0),cur)}</span>
                  </div>
                  {pct > 80 && <div style={{marginBottom:10}}><AlertCard type="danger"  msg="Uso acima de 80% — reduza os gastos neste cartão"/></div>}
                  {pct > 60 && pct <= 80 && <div style={{marginBottom:10}}><AlertCard type="warning" msg="Atenção: uso acima de 60% do limite"/></div>}
                  <div style={{display:"flex",gap:8}}>
                    <button className="ff-btn ff-btn-slate" style={{flex:1}} onClick={()=>openEdit(card)}><Edit2 size={13}/>Editar</button>
                    <button className="ff-btn ff-btn-rose"  style={{flex:1}} onClick={()=>onDel(card.id)}><Trash2 size={13}/>Remover</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Compras no crédito */}
      {creditTx.length > 0 && (
        <div className="ff-card">
          <div style={{padding:"14px 20px",borderBottom:"1px solid #f1f5f9",fontSize:14,fontWeight:600,color:"#0f172a"}}>Compras no Crédito — Este Mês</div>
          {creditTx.map(tx => {
            const card = cards.find(c => String(c.id) === String(tx.cardId));
            return (
              <div key={tx.id} style={{display:"flex",alignItems:"center",gap:14,padding:"11px 20px",borderBottom:"1px solid #f8fafc"}}>
                <div style={{width:8,height:8,borderRadius:"50%",background:card?.color||"#6366f1",flexShrink:0}}/>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:13,fontWeight:500,color:"#1e293b"}}>{tx.description||tx.category}</div>
                  <div style={{fontSize:11,color:"#94a3b8"}}>{card?.name||"Sem cartão"} · {fmtDt(tx.date)}</div>
                </div>
                <div style={{textAlign:"right"}}>
                  <div style={{fontSize:13,fontWeight:700,color:"#f43f5e"}}>{fmt(tx.amount,cur)}</div>
                  {tx.installments>1 && <div style={{fontSize:11,color:"#94a3b8"}}>{tx.installments}x</div>}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal open={!!form} onClose={()=>setForm(null)} title={form==="add"?"Novo Cartão":"Editar Cartão"}>
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          <Fld label="Nome do Cartão" req><input className="ff-input" placeholder="Ex.: Nubank, Itaú Visa..." value={cf.name} onChange={upCf("name")}/></Fld>
          <Fld label="Limite Total" req hint="Informe o limite total do cartão"><input className="ff-input" type="number" placeholder="0,00" value={cf.limit} onChange={upCf("limit")}/></Fld>
          <G2>
            <Fld label="Dia de Fechamento" hint="Dia em que a fatura fecha"><input className="ff-input" type="number" min="1" max="31" value={cf.closingDay} onChange={upCf("closingDay")}/></Fld>
            <Fld label="Dia de Vencimento" hint="Dia de pagamento da fatura"><input className="ff-input" type="number" min="1" max="31" value={cf.dueDay} onChange={upCf("dueDay")}/></Fld>
          </G2>
          <Fld label="Cor do Cartão">
            <div style={{display:"flex",gap:8,flexWrap:"wrap",paddingTop:2}}>
              {CARD_COLORS.map(c => (
                <button key={c} onClick={()=>setCf(p=>({...p,color:c}))}
                  style={{width:30,height:30,borderRadius:"50%",background:c,border:cf.color===c?"3px solid #0f172a":"3px solid transparent",cursor:"pointer",transition:"transform 0.15s",transform:cf.color===c?"scale(1.2)":"scale(1)"}}/>
              ))}
            </div>
          </Fld>
          <div style={{display:"flex",gap:10,justifyContent:"flex-end",paddingTop:6}}>
            <button className="ff-btn ff-btn-slate" onClick={()=>setForm(null)}>Cancelar</button>
            <button className="ff-btn ff-btn-indigo" onClick={save}>{form==="add"?"Adicionar Cartão":"Salvar Alterações"}</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// PÁGINA DE OBJETIVOS
// ══════════════════════════════════════════════════════════════════
function GoalsPage({ goals, onAdd, onEdit, onDel, monthBal, cur }) {
  const empty = { name:"", category:"Viagem", targetAmount:"", targetDate:"", currentSaved:"", notes:"" };
  const [form, setForm] = useState(null);
  const [gf,   setGf]   = useState(empty);
  const upGf = k => e => setGf(p => ({...p,[k]:e.target.value}));

  const openEdit = g => {
    setGf({name:g.name,category:g.category,targetAmount:g.targetAmount.toString(),targetDate:g.targetDate||"",currentSaved:g.currentSaved.toString(),notes:g.notes||""});
    setForm(g.id);
  };

  const save = () => {
    if (!gf.name || !gf.targetAmount) { alert("Preencha nome e valor."); return; }
    const d = { name:gf.name, category:gf.category, targetAmount:parseFloat(gf.targetAmount), targetDate:gf.targetDate, currentSaved:parseFloat(gf.currentSaved)||0, notes:gf.notes };
    form === "add" ? onAdd(d) : onEdit({...d,id:form});
    setForm(null); setGf(empty);
  };

  const calc = g => {
    const rem = Math.max(g.targetAmount - g.currentSaved, 0);
    const pct = g.targetAmount>0 ? Math.min((g.currentSaved/g.targetAmount)*100,100) : 0;
    let months=null, monthly=null;
    if (g.targetDate) {
      const diff = new Date(g.targetDate) - new Date();
      months  = Math.max(1, Math.ceil(diff / (1000*60*60*24*30)));
      monthly = rem / months;
    }
    return { rem, pct, months, monthly };
  };

  return (
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div>
          <h1 style={{fontSize:22,fontWeight:700,color:"#0f172a"}}>Objetivos Financeiros</h1>
          <p style={{fontSize:13,color:"#94a3b8",marginTop:3}}>Planeje, simule e acompanhe suas metas</p>
        </div>
        <button className="ff-btn ff-btn-indigo" onClick={()=>{setGf(empty);setForm("add");}}><Plus size={14}/>Nova Meta</button>
      </div>

      {goals.length === 0 ? (
        <div className="ff-card" style={{padding:60,textAlign:"center"}}>
          <div style={{width:52,height:52,borderRadius:14,background:"#f8fafc",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px"}}>
            <Target size={22} color="#cbd5e1"/>
          </div>
          <div style={{fontSize:14,fontWeight:500,color:"#64748b"}}>Nenhum objetivo definido</div>
          <div style={{fontSize:12,color:"#94a3b8",marginTop:4}}>Defina metas financeiras e acompanhe o progresso rumo a elas</div>
        </div>
      ) : (
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(290px,1fr))",gap:16}}>
          {goals.map(g => {
            const {rem,pct,months,monthly} = calc(g);
            const onTrack = monthly !== null && monthBal >= monthly;
            return (
              <div key={g.id} className="ff-card" style={{padding:20}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
                  <div>
                    <div style={{fontSize:11,color:"#94a3b8",textTransform:"uppercase",letterSpacing:"0.04em",marginBottom:3}}>{g.category}</div>
                    <div style={{fontSize:16,fontWeight:700,color:"#0f172a"}}>{g.name}</div>
                  </div>
                  <div style={{display:"flex",gap:3}}>
                    <button className="ff-icon-btn edit" onClick={()=>openEdit(g)}><Edit2 size={13}/></button>
                    <button className="ff-icon-btn del"  onClick={()=>onDel(g.id)}><Trash2 size={13}/></button>
                  </div>
                </div>

                <div style={{display:"flex",justifyContent:"space-between",fontSize:12,color:"#64748b",marginBottom:7}}>
                  <span>Guardado: {fmt(g.currentSaved,cur)}</span>
                  <span style={{fontWeight:700,color:"#6366f1"}}>{pct.toFixed(0)}%</span>
                </div>
                <div className="ff-progress" style={{marginBottom:4}}>
                  <div className="ff-progress-fill" style={{width:`${pct}%`,background:"linear-gradient(90deg,#6366f1,#8b5cf6)"}}/>
                </div>
                <div style={{fontSize:12,color:"#94a3b8",marginBottom:14}}>Meta total: {fmt(g.targetAmount,cur)}</div>

                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
                  <div style={{background:"#f8fafc",borderRadius:10,padding:"10px 12px"}}>
                    <div style={{fontSize:11,color:"#94a3b8",marginBottom:3}}>Falta guardar</div>
                    <div style={{fontSize:14,fontWeight:700,color:"#0f172a"}}>{fmt(rem,cur)}</div>
                  </div>
                  {monthly !== null && (
                    <div style={{background:onTrack?"#f0fdf4":"#fffbeb",borderRadius:10,padding:"10px 12px"}}>
                      <div style={{fontSize:11,color:onTrack?"#16a34a":"#d97706",marginBottom:3}}>Guardar/mês</div>
                      <div style={{fontSize:14,fontWeight:700,color:onTrack?"#15803d":"#b45309"}}>{fmt(Math.max(monthly,0),cur)}</div>
                    </div>
                  )}
                </div>

                {g.targetDate && (
                  <div style={{display:"flex",alignItems:"center",gap:6,marginTop:12,fontSize:12,color:"#94a3b8"}}>
                    <Calendar size={12}/> Prazo: {fmtDt(g.targetDate)}{months ? ` (${months} ${months===1?"mês":"meses"})` : ""}
                  </div>
                )}
                {monthly !== null && !onTrack && monthBal > 0 && (
                  <div style={{marginTop:10}}>
                    <AlertCard type="warning" msg="Saldo mensal atual insuficiente para atingir a meta no prazo"/>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <Modal open={!!form} onClose={()=>setForm(null)} title={form==="add"?"Nova Meta Financeira":"Editar Meta"}>
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          <Fld label="Nome do Objetivo" req><input className="ff-input" placeholder="Ex.: Viagem para Europa, Reserva de emergência..." value={gf.name} onChange={upGf("name")}/></Fld>
          <G2>
            <Fld label="Categoria">
              <select className="ff-input" value={gf.category} onChange={upGf("category")}>
                {GOAL_CATS.map(c => <option key={c}>{c}</option>)}
              </select>
            </Fld>
            <Fld label="Valor Total" req><input className="ff-input" type="number" placeholder="0,00" value={gf.targetAmount} onChange={upGf("targetAmount")}/></Fld>
          </G2>
          <G2>
            <Fld label="Já Guardado" hint="Quanto você já tem para este objetivo"><input className="ff-input" type="number" placeholder="0,00" value={gf.currentSaved} onChange={upGf("currentSaved")}/></Fld>
            <Fld label="Prazo" hint="Data limite para atingir a meta"><input className="ff-input" type="date" value={gf.targetDate} onChange={upGf("targetDate")}/></Fld>
          </G2>
          <Fld label="Observações"><textarea className="ff-input" rows={2} placeholder="Notas sobre este objetivo..." value={gf.notes} onChange={upGf("notes")}/></Fld>
          <div style={{display:"flex",gap:10,justifyContent:"flex-end",paddingTop:6}}>
            <button className="ff-btn ff-btn-slate" onClick={()=>setForm(null)}>Cancelar</button>
            <button className="ff-btn ff-btn-indigo" onClick={save}>{form==="add"?"Criar Objetivo":"Salvar Alterações"}</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// PÁGINA DE CONFIGURAÇÕES
// ══════════════════════════════════════════════════════════════════
function SettingsPage({ cur, onChangeCur }) {
  return (
    <div style={{maxWidth:600,display:"flex",flexDirection:"column",gap:20}}>
      <div>
        <h1 style={{fontSize:22,fontWeight:700,color:"#0f172a"}}>Configurações</h1>
        <p style={{fontSize:13,color:"#94a3b8",marginTop:3}}>Preferências do aplicativo</p>
      </div>

      <div className="ff-card" style={{padding:24}}>
        <div style={{fontSize:15,fontWeight:600,color:"#0f172a",marginBottom:4}}>Moeda de Exibição</div>
        <p style={{fontSize:13,color:"#64748b",marginBottom:16,lineHeight:1.6}}>Selecione a moeda para exibição de todos os valores. Apenas o símbolo é alterado — os valores numéricos permanecem os mesmos.</p>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12}}>
          {Object.entries(CURRENCIES).map(([code,{symbol,name}]) => (
            <button key={code} onClick={()=>onChangeCur(code)}
              style={{padding:16,borderRadius:12,border:`2px solid ${cur===code?"#6366f1":"#e2e8f0"}`,background:cur===code?"#eff6ff":"white",cursor:"pointer",textAlign:"left",transition:"all 0.15s",fontFamily:"inherit"}}>
              <div style={{fontSize:22,fontWeight:700,color:cur===code?"#4f46e5":"#1e293b",marginBottom:4}}>{symbol}</div>
              <div style={{fontSize:13,fontWeight:600,color:cur===code?"#4f46e5":"#475569"}}>{code}</div>
              <div style={{fontSize:11,color:"#94a3b8",marginTop:2}}>{name}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="ff-card" style={{padding:24}}>
        <div style={{fontSize:15,fontWeight:600,color:"#0f172a",marginBottom:4}}>Sobre o FinanceFlow</div>
        <p style={{fontSize:13,color:"#64748b",lineHeight:1.7,marginBottom:14}}>
          FinanceFlow é um aplicativo de gestão financeira pessoal completo. Todos os dados são armazenados localmente no seu navegador — nenhuma informação é enviada para servidores externos.
        </p>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          <div style={{display:"flex",alignItems:"center",gap:10,padding:"10px 14px",background:"#f0fdf4",borderRadius:10,fontSize:13,color:"#16a34a"}}>
            <Shield size={14}/> Dados armazenados localmente com segurança total
          </div>
          <div style={{display:"flex",alignItems:"center",gap:10,padding:"10px 14px",background:"#eff6ff",borderRadius:10,fontSize:13,color:"#4f46e5"}}>
            <TrendingUp size={14}/> Análise baseada em princípios amplamente recomendados de educação financeira
          </div>
        </div>
      </div>

      <div className="ff-card" style={{padding:24}}>
        <div style={{fontSize:15,fontWeight:600,color:"#0f172a",marginBottom:14}}>Regras Financeiras Utilizadas</div>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {[
            ["Moradia + Utilidades","≤ 30% da renda","Aluguel, condomínio, água, luz, internet e gás"],
            ["Alimentação",         "≤ 15% da renda","Supermercado e restaurantes/delivery"],
            ["Transporte",          "≤ 15% da renda","Combustível, manutenção, transporte público e apps"],
            ["Lazer & Assinaturas", "≤ 10% da renda","Entretenimento, hobbies e serviços por assinatura"],
            ["Saúde & Farmácia",    "≤ 10% da renda","Consultas, plano de saúde e medicamentos"],
            ["Dívidas",             "≤ 30% da renda","Empréstimos, financiamentos e parcelamentos"],
            ["Investimentos",       "≥ 10% da renda","Meta mínima recomendada de poupança e investimento"],
          ].map(([cat,rule,desc]) => (
            <div key={cat} style={{padding:"10px 14px",background:"#f8fafc",borderRadius:10}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:3}}>
                <span style={{fontSize:13,fontWeight:500,color:"#1e293b"}}>{cat}</span>
                <span style={{fontSize:12,fontWeight:600,color:"#6366f1",background:"#eff6ff",padding:"2px 8px",borderRadius:6}}>{rule}</span>
              </div>
              <div style={{fontSize:11,color:"#94a3b8"}}>{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// APP PRINCIPAL
// ══════════════════════════════════════════════════════════════════
export default function App() {
  useStyles();

  const [ready, setReady] = useState(false);
  const [txs,   setTxs]   = useState([]);
  const [cards, setCards] = useState([]);
  const [goals, setGoals] = useState([]);
  const [cur,   setCur]   = useState("BRL");
  const [nav,   setNav]   = useState("dashboard");
  const [side,  setSide]  = useState(true);
  const [period,setPeriod]= useState(getNow());

  // Carrega dados persistidos
  useEffect(() => {
    Promise.all([
      sGet(SK.tx).then(v    => { if(v) setTxs(v);   }),
      sGet(SK.cards).then(v => { if(v) setCards(v); }),
      sGet(SK.goals).then(v => { if(v) setGoals(v); }),
      sGet(SK.cfg).then(v   => { if(v?.cur) setCur(v.cur); }),
    ]).then(() => setReady(true));
  }, []);

  const mTx = useMemo(() => txs.filter(t => t.month===period.month && t.year===period.year), [txs,period]);
  const mBal = useMemo(() => {
    const i = mTx.filter(t=>t.type==="income").reduce((s,t)=>s+t.amount,0);
    const e = mTx.filter(t=>t.type==="expense").reduce((s,t)=>s+t.amount,0);
    return i - e;
  }, [mTx]);

  const chgMonth = dir => setPeriod(({month:m,year:y}) => {
    let nm=m+dir, ny=y;
    if(nm<0){nm=11;ny--;} if(nm>11){nm=0;ny++;}
    return {month:nm,year:ny};
  });

  // ── CRUD ─────────────────────────────────────────
  const addTx   = async d => { const n=[...txs,{...d,id:uid()}];       setTxs(n);   await sSet(SK.tx,n);    };
  const editTx  = async d => { const n=txs.map(t=>t.id===d.id?d:t);    setTxs(n);   await sSet(SK.tx,n);    };
  const delTx   = async id => {
    if (!window.confirm("Remover esta transação?")) return;
    const n=txs.filter(t=>t.id!==id); setTxs(n); await sSet(SK.tx,n);
  };
  const addCard  = async d => { const n=[...cards,{...d,id:uid()}];       setCards(n); await sSet(SK.cards,n); };
  const editCard = async d => { const n=cards.map(c=>c.id===d.id?d:c);    setCards(n); await sSet(SK.cards,n); };
  const delCard  = async id => {
    if (!window.confirm("Remover este cartão?")) return;
    const n=cards.filter(c=>c.id!==id); setCards(n); await sSet(SK.cards,n);
  };
  const addGoal  = async d => { const n=[...goals,{...d,id:uid()}];       setGoals(n); await sSet(SK.goals,n); };
  const editGoal = async d => { const n=goals.map(g=>g.id===d.id?d:g);    setGoals(n); await sSet(SK.goals,n); };
  const delGoal  = async id => {
    if (!window.confirm("Remover este objetivo?")) return;
    const n=goals.filter(g=>g.id!==id); setGoals(n); await sSet(SK.goals,n);
  };
  const changeCur = async c => { setCur(c); await sSet(SK.cfg,{cur:c}); };

  const NAV_ITEMS = [
    { id:"dashboard",    label:"Dashboard",     icon:<Home          size={17}/> },
    { id:"transactions", label:"Transações",    icon:<ArrowUpCircle size={17}/> },
    { id:"cards",        label:"Cartões",       icon:<CreditCard    size={17}/> },
    { id:"goals",        label:"Objetivos",     icon:<Target        size={17}/> },
    { id:"settings",     label:"Configurações", icon:<Settings      size={17}/> },
  ];

  // Tela de carregamento
  if (!ready) return (
    <div style={{height:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#f8fafc",fontFamily:"system-ui,sans-serif"}}>
      <div style={{textAlign:"center"}}>
        <div style={{width:44,height:44,border:"3px solid #e0e7ff",borderTopColor:"#6366f1",borderRadius:"50%",margin:"0 auto 14px",animation:"ff-spin 0.75s linear infinite"}}/>
        <p style={{color:"#94a3b8",fontSize:14}}>Carregando FinanceFlow...</p>
      </div>
    </div>
  );

  return (
    <div id="ff-root">
      {/* ── Sidebar ── */}
      <aside className={`ff-sidebar${side ? "" : " collapsed"}`}>
        {/* Logo */}
        <div style={{padding:"18px 14px",borderBottom:"1px solid rgba(255,255,255,0.07)",display:"flex",alignItems:"center",gap:10,overflow:"hidden",whiteSpace:"nowrap"}}>
          <div style={{width:34,height:34,borderRadius:9,background:"linear-gradient(135deg,#6366f1,#8b5cf6)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
            <TrendingUp size={16} color="white"/>
          </div>
          {side && (
            <div>
              <div style={{fontSize:14,fontWeight:700,color:"white",lineHeight:1.2}}>FinanceFlow</div>
              <div style={{fontSize:10,color:"#475569",marginTop:1}}>Controle Financeiro</div>
            </div>
          )}
        </div>

        {/* Navegação */}
        <nav style={{flex:1,padding:"10px 8px",display:"flex",flexDirection:"column",gap:2,overflowX:"hidden"}}>
          {NAV_ITEMS.map(item => (
            <button key={item.id} onClick={()=>setNav(item.id)}
              className={`ff-nav-btn${nav===item.id?" active":""}`}
              style={{justifyContent:side?"flex-start":"center"}}>
              <span style={{flexShrink:0}}>{item.icon}</span>
              {side && <span>{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* Colapsar */}
        <div style={{padding:"10px 8px",borderTop:"1px solid rgba(255,255,255,0.07)"}}>
          <button onClick={()=>setSide(p=>!p)} className="ff-nav-btn" style={{justifyContent:"center",width:"100%"}}>
            <Menu size={17}/>
          </button>
        </div>
      </aside>

      {/* ── Área principal ── */}
      <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",minWidth:0}}>
        {/* Topbar */}
        <header style={{background:"white",borderBottom:"1px solid #e2e8f0",padding:"10px 24px",display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0}}>
          <span style={{fontSize:14,fontWeight:600,color:"#0f172a"}}>
            {NAV_ITEMS.find(n=>n.id===nav)?.label}
          </span>

          {nav !== "settings" && (
            <div style={{display:"flex",alignItems:"center",gap:4,background:"#f8fafc",borderRadius:10,padding:"4px 4px"}}>
              <button onClick={()=>chgMonth(-1)} style={{width:28,height:28,borderRadius:7,border:"none",background:"transparent",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:"#64748b"}}>
                <ChevronLeft size={15}/>
              </button>
              <span style={{fontSize:13,fontWeight:600,color:"#0f172a",minWidth:150,textAlign:"center",whiteSpace:"nowrap"}}>
                {MONTHS[period.month]} de {period.year}
              </span>
              <button onClick={()=>chgMonth(1)} style={{width:28,height:28,borderRadius:7,border:"none",background:"transparent",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:"#64748b"}}>
                <ChevronRight size={15}/>
              </button>
            </div>
          )}

          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <span style={{fontSize:12,color:"#94a3b8",background:"#f8fafc",padding:"4px 10px",borderRadius:8,fontWeight:500}}>{cur}</span>
          </div>
        </header>

        {/* Conteúdo da página */}
        <main style={{flex:1,overflowY:"auto",padding:24,minWidth:0}}>
          {nav==="dashboard"    && <Dashboard mTx={mTx} allTx={txs} month={period.month} year={period.year} cur={cur} goals={goals} cards={cards}/>}
          {nav==="transactions" && <Transactions mTx={mTx} onAdd={addTx} onEdit={editTx} onDel={delTx} cards={cards} cur={cur} month={period.month} year={period.year}/>}
          {nav==="cards"        && <CardsPage cards={cards} mTx={mTx} onAdd={addCard} onEdit={editCard} onDel={delCard} cur={cur}/>}
          {nav==="goals"        && <GoalsPage goals={goals} onAdd={addGoal} onEdit={editGoal} onDel={delGoal} monthBal={mBal} cur={cur}/>}
          {nav==="settings"     && <SettingsPage cur={cur} onChangeCur={changeCur}/>}
        </main>
      </div>
    </div>
  );
}
