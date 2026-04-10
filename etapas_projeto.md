# Projeto IA: Estrutura dos Cases — Cartões de Alta Renda

**Data de Criação:** 25 de Março de 2026 | **Última Atualização:** 25 de Março de 2026
**Objetivo:** Organizar e estruturar os 9 cases de IA para apresentação ao time de cartões de alta renda
**Stack Principal:** StackSpot AI (Agentes, Knowledge Bases, Quick Commands, Multi-Agent)
**Ferramentas Complementares:** GitHub Copilot (prompt engineering, code review) | Devin (automações, endpoints, deploy)
**Segmento:** Cartões de crédito de alta renda (nível Itaú Personnalité / Bradesco Prime / Santander Select)
**Fontes Monitoradas:** InfoMoney, Exame, Valor, Visa, Mastercard, IBGE, Forbes, Sebrae

---

## 📋 VISÃO GERAL — 9 CASES

| # | Nome do Case | LLM | Objetivo Principal |
|---|---|---|---|
| 1 | Agente Analista de Mercado | GPT-4o | Monitorar concorrentes e gerar relatório executivo automaticamente |
| 2 | Mapeamento de Jornada do Cliente | GPT-4o | Visualizar gargalos e simular melhorias na jornada |
| 3 | Especialista em Regras (RAG) | Claude 3.5 Sonnet | Consulta rápida de T&C, elegibilidade e contratos com citação de fonte |
| 4 | Radar de Retenção / Churn | GPT-4o mini | Score de risco em tempo real + ação proativa de retenção |
| 5 | Briefings Executivos Automáticos | Claude 3.5 Sonnet | Consolidar KPIs e análise em 15 min (vs. 4–6h manual) |
| 6 | Simulador de Produtos e Campanhas | GPT-4o | Projetar impacto de novos produtos/campanhas em 3 cenários |
| 7 | Alerta Geopolítico-Patrimonial | GPT-4o mini | Monitorar riscos cambiais e patrimoniais para clientes expostos |
| 8 | Health & Wellness — Benefícios de Bem-Estar | Claude 3.5 Sonnet | Ativar benefícios de saúde e bem-estar pouco utilizados |
| 9 | Compliance Checker de Campanhas | Claude 3.5 Sonnet | Validar campanha vs. contratos de parceiros em < 30 segundos |

---

## 📊 CONTEXTO DE MERCADO (Março 2026)

### Tendências de Negócios e Financeiro

- **IA e Fintech em Alta:** Startups focadas em IA mapeadas para faturar R$ 100+ bi em 2026
- **IA Agêntica:** Alibaba lança plataforma de IA agêntica; movimentos em automação de processos
- **Pressão no Mercado:** Inadimplência brasileira atinge quase **50% da população adulta**
- **Crédito em Expansão:** Open banking e criptos ganham tração; fintechs como Revolut registram lucros recordes (US$ 2,28 bi)

### Cartões Premium — Análise Detalhada

**Segmento em Expansão Agressiva:**
- **Cartões Black** (alta renda tradicional): Anuidade ~R$ 4k; 4 pontos por dólar; acesso VIP, concierge
- **Visa Infinite Privilege** (mai/2025): Anuidade R$ 18k; Meet & Greet no aeroporto; voos de helicóptero; menu assinado por chef Bel Coelho
- **World Legend Mastercard** (out/2025): Parceria Guia Michelin; consultoria de arte (Nara Roesler); curadoria Teresa Perez Collection
- **World Legend Exclusive Mastercard** (2026): Air Companion — passagem executiva gratuita para acompanhante

**Cartões Mais Exclusivos do Mundo:**

| Cartão | Anuidade | Requisito | Diferencial |
|---|---|---|---|
| Centurion AmEx | US$ 5–10k + taxa de adesão | ~US$ 350–500k/ano em gastos | Invitational, metal pesado |
| J.P. Morgan Reserve | US$ 595 | US$ 10M em ativos | Reservado a clientes Private |
| Dubai First Royale | ~US$ 2k | Convite real | Ouro 24k com diamante real; gerente 24/7 |

**Requisitos do Segmento Alvo:**
- Renda mínima: R$ 10–30k/mês OU investimentos R$ 100–300k
- Perfil: Gastam em viagens, restaurantes e serviços premium
- **Risco Identificado:** Muitos bancos têm clientes de alta renda mas NÃO são a instituição principal — oportunidade de retenção!

### Mudança de Paradigma: Experiência vs. Transação

Grandes instituições estão reformulando agências em espaços premium:

| Instituição | Iniciativa | Objetivo |
|---|---|---|
| Bradesco Principal | Novo segmento renda >R$ 25k ou invest. R$ 300k–10M | Ser a instituição PRINCIPAL (não secundária) |
| Itaú Personnalité Investment Center | Espaço estratégico unindo serviços a experiências | Fidelização por lifestyle |
| Santander Select Flagships | Nasceu em 2023 | Transformar banco em "ambiente com prazer de visitar" |
| XP Spaces | Expansão física da empresa digital | Capturar riqueza em todo país (tem rooftop para eventos) |

**Insight Estratégico:** Instituições oferecem **eventos de lifestyle** (culinária com filhos, aulas exclusivas) para clientes selecionados, impactando posicionamento de marca.

### Insights Estratégicos Descobertos na Pesquisa

**Insight 1 — "Problema da Secundariedade" (Risco Alto)**
Bradesco descobriu que tinha clientes de alta renda que usavam o banco como conta secundária.
→ **Oportunidade StackSpot:** Case 4 (Radar de Retenção / Churn) para identificar e reter antes da migração.

**Insight 2 — Ciclo de Inovação Ultra Rápido**
3 novos cartões premium lançados em 6 meses (mai/2025 → 2026). Ficar para trás significa perder participação rapidamente.
→ **Oportunidade StackSpot:** Case 1 (Market Intel) com Web Search + Case 6 (Simulador de Produtos).

**Insight 3 — Novos Luxos Emergentes**
Licenças por ansiedade/burnout cresceram +68% em 2025. Wellness virou diferenciador premium.
→ **Oportunidade StackSpot:** Case 8 (Health & Wellness).

---

## 📦 ETAPA 2: DADOS NECESSÁRIOS POR CASE

> Documentar quais dados cada agente precisa — seja em **Knowledge Bases** (documentos, PDFs indexados) ou via **Quick Commands** (APIs internas construídas pelo Devin).

---

### Cases de Inteligência de Mercado (Cases 1 e 6)

**Case 1 — Agente Analista de Mercado**
- Portfólio atual de cartões (via Quick Command)
- Relatórios de concorrentes indexados na Knowledge Base (PDFs, planilhas)
- Histórico de lançamentos de produtos no setor

**Case 6 — Simulador de Produtos e Campanhas**

Base para simulações (Knowledge Base):

| Cartão | Lançamento | Qty | Receita Anual | Custo Anual | Margem | Churn % |
|---|---|---|---|---|---|---|
| Black | 2020 | 15.000 | R$ 60M | R$ 20M | R$ 40M | 8% |
| Premium | 2023 | 8.000 | R$ 32M | R$ 15M | R$ 17M | 12% |

- [ ] Histórico de cartões lançados (últimos 3 anos): quantidade, receita, custo, churn, NPS
- [ ] Estrutura de custos por benefício (parcerias, lounges, seguros)
- [ ] Parcerias potenciais identificadas pelo time de produto

**Quick Commands StackSpot:**
```
POST /api/simulacao/run                   → Devin constrói modelo + expõe endpoint
GET /api/cartoes-ativos                   → portfólio atual do banco
GET /api/inteligencia/concorrentes?segmento=altarenda
GET /api/base-clientes/segmento?perfil=XYZ
```

---

### Cases de Documentação e Compliance (Cases 3 e 9)

**Case 3 — Especialista em Regras (RAG)** e **Case 9 — Compliance Checker de Campanhas**

Documentação para indexar na Knowledge Base:
- [ ] Termos e Condições de todos os cartões atuais (PDFs)
- [ ] Critérios de Elegibilidade por Produto
- [ ] Contratos/Cláusulas com Parceiros (salas VIP, companhias aéreas, hotéis, restaurantes)
- [ ] Estrutura de custos por benefício
- [ ] Regulatório BACEN relevante ao segmento
- [ ] Políticas internas de marketing e Código de Defesa do Consumidor

**Estrutura de pastas da Knowledge Base:**
```
📁 KnowledgeBase_Regras/
├── 01_Cartões_Atuais/
│   ├── TC_Black_v2026.pdf
│   ├── TC_Premium_v2026.pdf
│   └── TC_Infinite_v2026.pdf
├── 02_Elegibilidade/
│   └── Critérios_por_produto.xlsx
├── 03_Parcerias/
│   ├── LoungeKey_contrato.pdf
│   ├── PriorityPass_clausulas.pdf
│   └── Parceiros_restaurantes.xlsx
└── 04_Regulatorio/
    └── BACEN_Resolucoes_2025-2026.pdf
```

**Quick Commands StackSpot:**
```
GET /api/regras/elegibilidade?cartao=X&cliente=Y
GET /api/parceiros/lounge-rules?aeroporto=Z
GET /api/parceiros/restricoes-ativas
GET /api/campanhas/historico-aprovadas
```

---

### Case de Retenção e Churn (Case 4)

**Base de dados histórica de clientes (últimos 24 meses):**

| Campo | Tipo | Por que importa |
|---|---|---|
| ID Cliente | string | Chave primária |
| Data Abertura da Conta | date | Senioridade na base |
| Renda Mensal (declarada/estimada) | numeric | Elegibilidade ao segmento |
| Volume de Investimentos | numeric | Potencial de upsell |
| Tipo de Cartão Atual | enum | Produto principal |
| Anuidade Paga (últimos 24m) | numeric | Engajamento financeiro |
| Status Atual | enum (ATIVO/INATIVO/MIGRADO) | Estado atual do cliente |

**Exemplo de estrutura CSV:**
```csv
id_cliente,data_abertura,renda_mensal,investimentos,cartao_tipo,anuidade_2025,anuidade_2026,status,data_saida
C001,2022-03-15,85000,500000,Black,4000,4000,ATIVO,NULL
C002,2023-06-20,45000,250000,Premium,0,0,MIGRADO,2026-02-10
C003,2021-11-08,120000,1500000,Infinite,18000,18000,ATIVO,NULL
```

**Dados de comportamento de gasto (últimos 12 meses):**
- [ ] Gasto Total Mensal (Média) — indicador de engajamento
- [ ] % em Viagens / Restaurantes / Serviços
- [ ] Uso de Salas VIP (acessos/mês) — engajamento com benefícios
- [ ] Resgate de Pontos (S/N + quantidade) — lealdade ao programa
- [ ] Score de Atividade (0–100) — indicador composto

**Outros dados úteis:**
- [ ] NPS e CSAT (pesquisas de satisfação)
- [ ] Chamados de Atendimento (motivo, frequência)
- [ ] Clientes que migraram para concorrentes (destino, data, motivo)

**Estrutura de arquivos:**
```
📁 Dados_Retenção/
├── 01_Base_Clientes_24m.csv         (ID, Renda, Investimentos, Status)
├── 02_Comportamento_Gasto_12m.csv   (Gasto, Viagens, Pontos, Atividade)
├── 03_Interacao_Feedback.csv        (NPS, Chamados, Risco)
└── 04_Competitivos.csv              (Migrações, Destino, Data, Motivo)
```

**Quick Commands StackSpot:**
```
GET /api/clientes/churn-score?id=X
GET /api/clientes/historico-gasto?id=X&meses=12
GET /api/clientes/perfil-completo?id=X
POST /api/acoes/criar-oferta
POST /api/acoes/agendar-contato-gerente
```

---

### Demais Cases (2, 5, 7, 8)

**Case 2 — Mapeamento de Jornada:** NPS histórico, feedbacks de clientes, logs de atendimento, dados de uso do app
- Quick Command: `GET /api/feedbacks/jornada?tipo=onboarding`

**Case 5 — Briefings Executivos:** KPIs de core banking, histórico de relatórios executivos para treinar formato
- Quick Commands: `GET /api/kpis/cartoes`, `GET /api/nps/mensal`

**Case 7 — Alerta Geopolítico:** Perfil de investimentos por cliente com exposição internacional; base de clientes do agronegócio ou exportação
- Quick Command: `GET /api/clientes/perfil-risco-cambial`

**Case 8 — Health & Wellness:** Catálogo de benefícios de saúde e wellness do portfólio; taxa de uso por benefício por segmento
- Quick Command: `GET /api/clientes/beneficios-sem-uso?categoria=wellness`

---

## 🔧 ETAPA 3: PROTOTIPAGEM E DEMOS

**Objetivo:** Criar exemplos funcionais com StackSpot para a apresentação ao time

### Demos Planejadas

| # | Demo | Case | Ferramenta | O que mostra |
|---|---|---|---|---|
| 1 | Agente de Regras | Case 3 | StackSpot AI + KB | Consulta em linguagem natural + citação de fonte |
| 2 | Radar de Retenção | Case 4 | StackSpot AI + Quick Commands | Score de churn + recomendação de ação |
| 3 | Compliance Checker | Case 9 | StackSpot AI + KB | Submissão de campanha → resposta em <30s |
| 4 | Market Intel | Case 1 | StackSpot Multi-Agent + Web Search | Relatório semanal gerado automaticamente |
| 5 | Briefing Executivo | Case 5 | StackSpot Multi-Agent | Briefing completo consolidado em PT-BR |

### Benchmark: Antes vs. Depois com StackSpot

| Processo | Tempo Manual (antes) | Tempo com StackSpot (depois) | Ganho |
|---|---|---|---|
| Validação de campanha vs. parceiro | 3–5 dias úteis | < 30 segundos | ~99% |
| Consulta de regra de elegibilidade | 15–30 min (busca manual) | < 1 minuto | ~95% |
| Briefing executivo semanal | 4–6 horas | 15–20 minutos | ~94% |
| Identificação de clientes em risco | Processo inexistente | Tempo real | ∞ |
| Análise de novo cartão concorrente | 2–3 dias de pesquisa | < 1 hora | ~90% |
| Onboarding de novo analista | 3–6 meses | 3–4 semanas | ~80% |

### Papel de Cada Ferramenta nas Demos

| Ferramenta | Responsabilidade no Demo |
|---|---|
| **StackSpot AI** | Executa o agente, processa a consulta, retorna resposta estruturada |
| **GitHub Copilot** | Criou o system prompt do agente, os templates de resposta, o Quick Command |
| **Devin** | Construiu o endpoint consumido pelo Quick Command; deploy do modelo de churn |

---

## 🎯 ETAPA 4: ESTRUTURA DA APRESENTAÇÃO

### Seções Planejadas

| # | Seção | Conteúdo | Duração Est. |
|---|---|---|---|
| 1 | Por que IA agora? | Contexto de mercado: ciclo de inovação acelerado, inadimplência, competição premium | 5 min |
| 2 | O Ecossistema IA | StackSpot + Copilot + Devin — como as 3 ferramentas se complementam | 8 min |
| 3 | Focus: StackSpot AI | Arquitetura: Agentes, KBs, Quick Commands, Multi-Agent | 10 min |
| 4 | Cases de Alto Impacto | 5 cases selecionados com Antes vs. Depois ao vivo | 20 min |
| 5 | Benchmark Global | JPMorgan, Klarna, Nubank, ING — quem já faz e o que aprendemos | 7 min |
| 6 | Próximos Passos | 9 cases priorizados, dependências de dados e ações concretas | 10 min |

### Cases Selecionados para o Live Demo (Top 5)

| Case | Nome | LLM | Impacto Principal |
|---|---|---|---|
| Case 3 | Especialista em Regras (RAG) | Claude 3.5 Sonnet | Consulta de T&C em segundos |
| Case 4 | Radar de Retenção / Churn | GPT-4o mini | Score de risco em tempo real |
| Case 9 | Compliance Checker | Claude 3.5 Sonnet | Validação de campanha <30s |
| Case 1 | Market Intel Multi-Agent | GPT-4o | Relatório automático de concorrentes |
| Case 6 | Simulador de Produtos | GPT-4o | Projeção de impacto de produto em 3 cenários |
