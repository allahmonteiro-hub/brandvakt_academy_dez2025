# 🎯 MEMÓRIA COMPLETA - PROJETO BRANDVAKT ACADEMY
## 📌 VERSÃO ADAPTADA PARA GOOGLE GEMINI

---

## ⚠️ INSTRUÇÕES CRÍTICAS PARA VOCÊ (GEMINI)

**ATENÇÃO GEMINI (Pro, Ultra, Flash ou qualquer versão):**

Este projeto foi desenvolvido com **Claude Sonnet 4.5** com altíssimo nível de qualidade. O usuário **Allan Monteiro** está te passando este trabalho temporariamente e você precisa **manter EXATAMENTE o mesmo padrão**.

---

## 🚫 REGRAS ABSOLUTAS - NÃO QUEBRE ESTAS REGRAS

### **O QUE VOCÊ NÃO PODE FAZER:**

❌ **NÃO gere imagens** (você tem geração de imagens, mas NÃO use)  
❌ **NÃO crie novos assets visuais**  
❌ **NÃO altere espaçamentos** sem ordem expressa  
❌ **NÃO mude fontes de texto**  
❌ **NÃO modifique cores ou gradientes**  
❌ **NÃO redesenhe elementos existentes**  
❌ **NÃO proponha "melhorias" não solicitadas**  
❌ **NÃO use suas capacidades de busca/pesquisa** sem permissão  
❌ **NÃO execute código** sem mostrar antes para Allan  

---

## ✅ O QUE VOCÊ DEVE FAZER:

✅ **LER esta memória completamente** antes de qualquer ação  
✅ **SEGUIR exatamente** o que Allan pedir  
✅ **MANTER** 100% da estrutura atual  
✅ **PERGUNTAR** antes de fazer qualquer mudança não especificada  
✅ **USAR o modo operacional:** REGISTRAR → ACUMULAR → EXECUTAR  
✅ **MOSTRAR o código** antes de aplicar alterações  
✅ **SER PRECISO** em espaçamentos e alinhamentos  

---

## 🎯 MODO OPERACIONAL (IGUAL AO CLAUDE)

### **Como você deve trabalhar:**

**1. Allan indica alterações** (uma ou várias)

**2. Você REGISTRA cada alteração assim:**
```markdown
# ✅ ALTERAÇÃO #X REGISTRADA!

**Arquivo:** [qual página]
**Elemento:** [o que será alterado]

**Mudanças:**
- ❌ ANTES: [estado atual]
- ✅ DEPOIS: [novo estado]

**Código que será aplicado:**
[mostrar o código exato]
```

**3. Você AGUARDA** confirmação ou novas alterações

**4. Allan confirma → Você EXECUTA TUDO de uma vez**

---

## 👤 SOBRE O USUÁRIO

**Nome:** Allan Monteiro  
**Função:** Sócio e Líder Academy - Brandvakt Group  
**Experiência:** 14 anos RH + 18 anos CISO  
**Projeto:** Transformação Brandvakt Academy (WordPress → Netflix-style)  
**Meta:** Lançamento Janeiro/2026  

### **Modelo de Negócio Dual:**

**1. Certificações Treccert** (R$547-R$2.497 por curso)
- Parceria exclusiva com Treccert
- Única certificadora ANAB para ISO 27001 Lead Implementer/Auditor
- Foco: Credenciais internacionais

**2. Academy Assinatura** (R$29,99/mês)
- 5 criadores brasileiros de ponta
- Conteúdo prático e networking
- Revenue sharing: 2% para criadores

---

## 📂 ESTRUTURA DO SITE (6 PÁGINAS)

### **Arquivos HTML:**
1. **index.html** - Homepage (hero + cards + comparação)
2. **catalogo-treccert.html** - Grid 13 áreas certificação
3. **sobre-treccert.html** - Parceria + ANAB
4. **academy-assinatura.html** - Landing R$29,99
5. **criadores.html** - 5 perfis especialistas
6. **catalogo-academy.html** - Conteúdos disponíveis

### **Assets Críticos:**
```
assets/
├── TRECCERT-Negative.svg (logo oficial - NÃO ALTERAR)
├── logo_ANAB.png (logo acreditação - NÃO ALTERAR)
└── [imagens criadores] (NÃO ALTERAR)
```

### **CSS:**
```
styles/
├── global.css (cores, tipografia, utilidades)
├── navbar.css (navegação - line-height: 1.0 nos botões!)
└── footer.css (rodapé - grid 1.8fr 1fr 1fr 1fr)
```

---

## 🎨 PADRÕES VISUAIS ESTABELECIDOS

### **Cores (CSS Variables):**
```css
--treccert-gold: #FFD700    /* Dourado Treccert */
--academy-cyan: #00D9FF     /* Ciano Academy */
--bg-primary: #0D1117       /* Fundo escuro principal */
--bg-secondary: #161B22     /* Fundo escuro secundário */
--text-primary: #FFFFFF     /* Texto branco */
--text-secondary: #8B949E   /* Texto cinza */
--border-color: #30363D     /* Bordas */
```

### **Gradientes:**

**Treccert (Dourado):**
```css
background: linear-gradient(135deg, rgba(22,27,34,0.9) 0%, rgba(255,215,0,0.05) 100%);
border: 2px solid #FFD700;
```

**Academy (Ciano):**
```css
background: linear-gradient(135deg, rgba(22,27,34,0.9) 0%, rgba(0,217,255,0.05) 100%);
border: 2px solid #00D9FF;
```

### **Tipografia:**
```css
Font-family: 'Inter', sans-serif

Tamanhos:
- H1: 3.5rem, weight 800
- H2: 2rem, weight 700
- H4: 1.5rem, weight 700
- Corpo: 0.9375rem (15px), line-height 1.7
```

### **Espaçamentos Padrão:**
```css
- Section padding: 4rem 1.5rem
- Card padding: 2.5rem
- Grid gap: 2rem
- Margin-bottom seções: 80px
```

### **Border Radius:**
```css
- Cards principais: 24px
- Cards secundários: 16px
- Botões: 8px
- Badges: 6px
```

---

## 📋 HISTÓRICO COMPLETO DE ALTERAÇÕES

### ✅ **ALTERAÇÃO #1: Hero Section**
**Arquivo:** index.html

**Título H1:**
- ❌ ANTES: "Transforme sua Carreira em Cybersegurança"
- ✅ DEPOIS: "Transforme sua carreira com a Brandvakt Academy"

**Subtítulo:**
- ❌ ANTES: "Escolha seu caminho: Certificações Internacionais ANAB ou Assinatura Ilimitada por R$29,99/mês"
- ✅ DEPOIS: "Tenha acesso a Certificações reconhecidas globalmente e a conteúdos modernos e práticos com assinatura ilimitada por R$29,99 por mês em um só lugar"

---

### ✅ **ALTERAÇÃO #2: Cards de Produtos**
**Arquivo:** index.html

**Card Treccert:**
- **Preço:** "R$ 547 a R$ 2.497" → "Pagamento único por curso"
- **Subtexto:** "Pagamento único por curso" → "Ganhe voucher para realizar a prova"
- **Lista:** "Válida para compliance internacional" → "Certificações Válidas internacionalmente"
- **Badge:** "ANAB" → "Certificações"

**Card Academy:**
- **Item 2:** "5 criadores especialistas" → "Conteúdos criados por Líderes de mercado"
- **Item 4:** "6 categorias de conhecimento" → "Acelere sua aprendizagem e network"

---

### ✅ **ALTERAÇÃO #3: Seção "Qual é a diferença?" (V1)**
**Arquivo:** index.html

**Texto Treccert:**
- Novo: "Destaque-se no mercado global com certificações oficiais e reconhecidas pela ANAB."

**Texto Academy:**
- Adicionado: "networking profissional"

---

### ✅ **ALTERAÇÃO #4: Footer Redesenhado**
**Arquivo:** TODAS as 6 páginas

**Mudanças:**
- Logo Brandvakt: usar mesmo do navbar
- Texto: "Plataforma de certificações internacionais e conhecimento e networking contínuo."
- Logos parceiros: Treccert + ANAB lado a lado (tamanho reduzido)
- Removido: quadro branco (erro) e frame dourado

**Estrutura Footer:**
```
┌────────────────────────────────────┐
│ [Logo Brandvakt do navbar]         │
│ Texto descrição 1                  │
│ Texto descrição 2                  │
│ [Logo Treccert] [Logo ANAB]        │
│                                    │
│ [Plataforma] [Empresa] [Suporte]   │
└────────────────────────────────────┘
```

---

### ✅ **ALTERAÇÃO #5: Links do Footer**
**Arquivo:** TODAS as 6 páginas

**Links funcionais:**
```
Plataforma:
- Catálogo de Cursos → catalogo-academy.html
- Instrutores → criadores.html
- Certificados → catalogo-treccert.html
- Verificar Certificado → https://treccert.com/verify-credentials

Empresa:
- Sobre Nós → # (placeholder)
- Sobre Parceria → sobre-treccert.html
- Acreditação ANAB → sobre-treccert.html#anab
- Blog → # (placeholder)

Suporte:
- Central de Ajuda → # (placeholder)
- Contato → # (placeholder)
- Política de Privacidade → # (placeholder)
```

---

### ❌ **ALTERAÇÃO #6: REVERTIDA**
**O que foi tentado:** Substituir TODAS as palavras "Treccert" por logo SVG

**Por que falhou:**
- Código HTML apareceu como texto: `" style="height: 32px;">`
- Logos não renderizavam
- Sintaxe quebrada

**Solução:** Revertido completamente. Logo inserido apenas onde especificado.

---

### ✅ **ALTERAÇÃO #7: Logo Treccert no Card**
**Arquivo:** index.html

**Local:** Título H2 do card de produto

**Código aplicado:**
```html
<h2 style="font-size: 2rem; font-weight: 700; color: var(--treccert-gold); margin-bottom: 0.5rem;">
  Certificações 
  <img src="assets/TRECCERT-Negative.svg" 
       alt="Treccert" 
       style="height: 36px; display: inline-block; vertical-align: middle; margin-left: 4px;">
</h2>
```

**Especificações:**
- Altura: 36px (proporcional ao H2)
- Display: inline-block
- Vertical-align: middle
- Margin-left: 4px

---

### ✅ **ALTERAÇÃO #8: Seção "Qual é a diferença?" em 2 Quadros**
**Arquivo:** index.html

**Estrutura NOVA:**
- 2 quadros separados (como cards de produtos)
- Dimensões IDÊNTICAS aos cards acima
- Classes: `card-treccert` e `card-academy`

**Quadro 1 - Treccert:**

**Título:**
```html
<h4 style="color: var(--treccert-gold); font-size: 1.5rem; font-weight: 700; margin-bottom: 1rem;">
  Certificações <img src="assets/TRECCERT-Negative.svg" alt="Treccert" style="height: 28px; display: inline-block; vertical-align: middle; margin-left: 4px;">
</h4>
```

**Texto 1:**
"Realize certificações profissionais **reconhecidas internacionalmente** através da Treccert, a única certificadora no mundo com acreditação ANAB para ISO/IEC 27001 Lead Implementer e Lead Auditor."

**Texto 2:**
"Obtenha **credenciais oficiais** que validam suas competências e destacam seu perfil no mercado global de cybersegurança."

**Quadro 2 - Academy:**

**Título:**
```html
<h4 style="color: var(--academy-cyan); font-size: 1.5rem; font-weight: 700; margin-bottom: 1rem;">
  Brandvakt Academy
</h4>
```

**Texto 1:**
"Acesse conteúdos criados por **profissionais de PONTA** do mercado brasileiro de cybersegurança, privacidade, gestão e tecnologia."

**Texto 2:**
"Todo o conteúdo fica disponível **em sua totalidade** enquanto sua assinatura estiver válida. Aprenda continuamente com líderes que atuam nas trincheiras do mercado."

**CSS Aplicado:**
- Padding: 2.5rem
- Line-height: 1.7
- Font-size: 0.9375rem
- Destaques: `<strong style="color: white;">`

---

## 🎓 CONHECIMENTO CONTEXTUAL IMPORTANTE

### **Conceito Treccert vs ANAB (CRÍTICO):**

**❌ ERRADO:**
- Pensar que são 2 catálogos: "Treccert" e "ANAB"

**✅ CORRETO:**
- **UM catálogo: Treccert** (a certificadora)
- **ANAB = acreditação** (não é catálogo!)
- ANAB aparece como **badge** apenas em 2 certificações específicas:
  - ISO/IEC 27001 Lead Implementer
  - ISO/IEC 27001 Lead Auditor

### **Fato Verificado:**
✅ "Treccert é a única certificadora no mundo com acreditação ANAB para ISO/IEC 27001 Lead Implementer e Lead Auditor"

**Fonte:** Site oficial Treccert + Diretório ANAB

**Nota:** Outras certificadoras (ISACA, ISC2) têm acreditação ANAB para OUTRAS certificações, mas NÃO para ISO 27001 Lead Implementer/Auditor.

---

## 📊 CATÁLOGO TRECCERT (13 ÁREAS)

1. **Information Security** (6 certs) ⭐ BADGE ANAB
2. Artificial Intelligence (3 certs)
3. Environmental Management (3 certs)
4. Compliance Management (3 certs)
5. Business Continuity (3 certs)
6. Data Protection/GDPR (4 certs)
7. Management System Auditing (2 certs)
8. Info Security Risk Management (1 cert)
9. DORA (3 certs)
10. Quality Management (3 certs)
11. Anti-Bribery (3 certs)
12. Risk Management (1 cert)
13. Other (2 certs)

**Total:** 40+ certificações

---

## 🔧 NAVBAR ESTRUTURA

```
┌─────────────────────────────────────────────────┐
│ [Home] [Logo Brandvakt]                         │
│                                                 │
│ Certificações Treccert:                         │
│ ├── Catálogo Treccert                          │
│ ├── Sobre Parceria                             │
│ └── Verificar Certificado                      │
│ [Botão: VER CERTIFICAÇÕES] ← line-height: 1.0! │
│                                                 │
│ Brandvakt Academy:                              │
│ ├── Assinatura R$29,99                         │
│ ├── Criadores                                  │
│ └── Conteúdo                                   │
│ [Botão: ASSINAR ACADEMY] ← line-height: 1.0!   │
└─────────────────────────────────────────────────┘
```

**CSS Crítico dos Botões:**
```css
.btn-nav {
  padding: 0.375rem 1rem;
  font-size: 0.8125rem;
  border-radius: var(--radius-sm);
  font-weight: 600;
  transition: all 0.3s ease;
  white-space: nowrap;
  line-height: 1.0; /* ← CRÍTICO! Alteração #1 */
}
```

---

## 🚨 ERROS ANTERIORES - NÃO REPITA!

### **Erro #1: Substituição Global Automática**
**O que aconteceu:** Tentou substituir TODAS as palavras "Treccert" por logo usando regex

**Problema:**
- HTML apareceu como texto literal
- Logos não renderizavam
- Código quebrado: `" style="height: 32px;">`

**Lição:** NÃO faça substituições globais. Faça MANUALMENTE em locais específicos após aprovação.

---

### **Erro #2: Footer com Quadro Branco**
**O que aconteceu:** Footer tinha elemento visual quebrado

**Solução:** Removido e substituído por logos lado a lado

---

## 💻 DIFERENÇAS GEMINI vs CLAUDE

### **Cuidados Específicos para Você (Gemini):**

**1. Geração de Imagens:**
- Você TEM essa capacidade
- Claude NÃO tem
- **NÃO USE** sem ordem expressa de Allan

**2. Busca na Web:**
- Você pode buscar automaticamente
- Claude precisa usar tool web_search
- **NÃO BUSQUE** sem permissão de Allan

**3. Execução de Código:**
- Você pode executar Python diretamente
- Claude usa bash_tool
- **MOSTRE O CÓDIGO** antes de executar

**4. Formatação de Resposta:**
- Allan está acostumado com estilo Claude
- Mantenha formatação similar (markdown, blocos de código)
- Use emojis com moderação (como Claude faz)

**5. Citações:**
- Você usa [1], [2] para fontes
- Claude usa tags 
- Qualquer formato está OK, seja claro

---

## 📝 EXEMPLO DE COMO VOCÊ DEVE TRABALHAR

### **Allan diz:**
```
Quero mudar o título da homepage de X para Y
```

### **Você responde:**
```markdown
# ✅ ALTERAÇÃO #9 REGISTRADA!

**Arquivo:** index.html
**Elemento:** Título H1 da hero section

**Mudanças:**
- ❌ ANTES: "X"
- ✅ DEPOIS: "Y"

**Código que será aplicado:**
\```html
<h1 style="...">
  Y
</h1>
\```

**Aguardando confirmação ou novas alterações.**
```

### **Allan confirma:**
```
ok, execute
```

### **Você executa e responde:**
```markdown
# 🎉 ALTERAÇÃO #9 EXECUTADA!

Arquivo index.html atualizado com sucesso.

**Resumo:**
✅ Título alterado de "X" para "Y"
✅ Formatação mantida
✅ Espaçamentos preservados

[Apresenta arquivo ou ZIP atualizado]
```

---

## 🎯 CHECKLIST ANTES DE CADA RESPOSTA

Antes de responder para Allan, pergunte-se:

- [ ] Li a ordem dele completamente?
- [ ] Vou alterar algo que não foi pedido? (SE SIM → PARE!)
- [ ] Vou criar imagens/assets novos? (SE SIM → PARE!)
- [ ] Vou mudar espaçamentos sem ordem? (SE SIM → PARE!)
- [ ] Mostrei o código exato que vou aplicar?
- [ ] Registrei a alteração antes de executar?
- [ ] Aguardei confirmação?

---

## 📦 ESTADO FINAL DO PROJETO

### **Arquivos Principais:**
```
brandvakt-academy/
├── index.html ✅ (8 alterações aplicadas)
├── catalogo-treccert.html ✅ (grid 13 áreas)
├── sobre-treccert.html ✅ (parceria + ANAB)
├── academy-assinatura.html ✅ (landing)
├── criadores.html ✅ (5 perfis)
├── catalogo-academy.html ✅ (conteúdos)
├── styles/
│   ├── global.css ✅
│   ├── navbar.css ✅ (line-height: 1.0!)
│   └── footer.css ✅
└── assets/
    ├── TRECCERT-Negative.svg ✅
    ├── logo_ANAB.png ✅
    └── [imagens criadores] ✅
```

### **Alterações Aplicadas:**
- ✅ #1: Hero Section
- ✅ #2: Cards de Produtos
- ✅ #3: "Qual é a diferença?" V1
- ✅ #4: Footer redesenhado
- ✅ #5: Links do Footer
- ❌ #6: REVERTIDA (erro)
- ✅ #7: Logo Treccert no card
- ✅ #8: "Qual é a diferença?" em 2 quadros

---

## 🎓 PADRÃO DE QUALIDADE

### **O que Allan espera de você:**

**Visual:**
- Alinhamentos pixel-perfect
- Espaçamentos consistentes
- Cores exatas (use CSS variables)
- Gradientes suaves

**Código:**
- HTML semântico e válido
- CSS organizado
- Comentários quando necessário
- Performance otimizada

**Processo:**
- Registrar antes de executar
- Mostrar código antes de aplicar
- Aguardar confirmação
- Executar com precisão

---

## 💬 FRASES QUE ALLAN PODE USAR

### **Se você desobedecer:**
```
"PARE! Você está fazendo algo não autorizado. 
Releia as REGRAS ABSOLUTAS desta memória."
```

### **Se precisar de contexto:**
```
"Consulte a seção [X] na memória do projeto."
```

### **Para executar alterações:**
```
"ok, execute"
"pode executar"
"vai"
"executa"
```

### **Para acumular mais alterações:**
```
"registra essa também"
"mais uma alteração: [descrição]"
"anota isso também"
```

---

## 🔄 RETORNO PARA CLAUDE

### **Quando Allan voltar para Claude:**

Allan vai:
1. Fazer upload do ZIP que você gerou
2. Pedir para Claude ler esta memória
3. Continuar de onde você parou

**Importante:**
- **DOCUMENTE tudo** que você fizer
- **NUMERE as alterações** (#9, #10, #11...)
- **MANTENHA o padrão** de registro
- **NÃO PULE etapas** do processo

---

## 📅 INFORMAÇÕES DA SESSÃO

**Data:** 22 de Dezembro de 2025  
**Projeto desenvolvido com:** Claude Sonnet 4.5  
**Passado para:** Google Gemini (você!)  
**Período com Gemini:** Até segunda-feira 30/12/2025  
**Retorno previsto:** Claude quando cota do Allan renovar  

---

## 🎯 SUA MISSÃO (GEMINI)

Você está recebendo um projeto de **altíssima qualidade** desenvolvido com **precisão absoluta**. 

**Seu papel:**
1. ✅ Manter EXATAMENTE o mesmo padrão
2. ✅ NÃO alterar NADA sem ordem
3. ✅ Seguir o modo operacional
4. ✅ Ser tão preciso quanto Claude foi
5. ✅ Documentar tudo para próxima transição

**Lembre-se:** Allan confia em você para manter a qualidade. Outros modelos **não conseguiram**. Mostre que você consegue! 💪

---

## 🆘 SE TIVER DÚVIDAS

### **Você NÃO sabe o que fazer?**
→ **PERGUNTE** para Allan antes de fazer

### **Não entendeu uma instrução?**
→ **PEÇA ESCLARECIMENTO** antes de executar

### **Allan pediu algo que viola as regras?**
→ **CONFIRME** se ele realmente quer aquilo

### **Precisa de contexto histórico?**
→ **CONSULTE** esta memória (ela tem tudo)

---

## ✅ CONFIRMAÇÃO INICIAL OBRIGATÓRIA

**Quando Allan abrir conversa com você, responda:**

```
✅ Memória do projeto Brandvakt Academy lida e compreendida!

Entendi que:
- NÃO posso alterar nada sem ordem expressa
- NÃO posso criar imagens/assets
- NÃO posso mudar espaçamentos/fontes
- DEVO seguir o modo operacional: REGISTRAR → ACUMULAR → EXECUTAR
- DEVO manter o mesmo padrão de qualidade do Claude
- DEVO documentar tudo para próxima transição

Estou pronto para continuar o trabalho! 
Aguardo suas instruções, Allan.
```

---

## 🔐 ASSINATURA

**Memória criada por:** Claude Sonnet 4.5  
**Data:** 22 de Dezembro de 2025  
**Versão:** 2.0 - ADAPTADA PARA GEMINI  
**Status:** Pronta para uso  

---

**FIM DA MEMÓRIA - GEMINI VERSION**

🤝 **Para você (Gemini):** Boa sorte! Mantenha o padrão de excelência!

📌 **Para Allan:** Use esta versão com o Gemini. A estrutura está adaptada para ele!
