# 🎯 BRANDVAKT ACADEMY - STATUS DO PROJETO

## ✅ ARQUIVOS JÁ CRIADOS

### Estrutura Base
- ✅ `styles/global.css` - Design system completo (cores Treccert/Academy, componentes)
- ✅ `styles/navbar.css` - Navbar dual com seções Certificações e Academy
- ✅ `styles/footer.css` - Footer segmentado em 4 colunas
- ✅ `data/criadores-database.js` - Database com informações dos 5 criadores

### Páginas HTML
- ✅ `index.html` - Homepage DUAL com 2 CTAs principais (418 linhas)
- ✅ `certificacoes-treccert.html` - Hub certificações ANAB (429 linhas)

---

## 📋 PÁGINAS QUE FALTAM CRIAR

### Prioridade 1 (Core do Negócio)
1. **academy-assinatura.html** - Landing page R$29,99/mês
   - Hero com destaque do preço
   - Grid dos 5 criadores
   - Benefícios da assinatura
   - 6 categorias disponíveis
   - FAQ
   - CTA forte para assinar

2. **criadores.html** - Página dos criadores (ESTRELAS)
   - Card individual para cada criador
   - Foto profissional + bio completa
   - Especialidades
   - Curso que ministra
   - Link para LinkedIn
   - Design que DESTACA os criadores como celebridades

3. **catalogo-certificacoes.html** - Só cursos Treccert
   - Filtros por categoria
   - Preços R$ 547 a R$ 2.497
   - Badge ANAB em cada curso
   - Links para compra
   - Visual premium/dourado

4. **catalogo-academy.html** - Só conteúdo Academy
   - Filtros por 6 categorias
   - Foto do criador em cada curso
   - Badge "ACADEMY"
   - Preview/Amostra grátis
   - Visual cyan/roxo

---

## 🎨 IDENTIDADE VISUAL DEFINIDA

### Certificações Treccert (Premium/Corporativo)
```
Cores: Dourado #FFD700 + Azul #0A2463
Badge: ANAB logo sempre visível
Tom: Formal, profissional, global
Palavras-chave: Certificação, ANAB, Global, Carreira
```

### Brandvakt Academy (Acessível/Community)
```
Cores: Cyber cyan #00D9FF + Roxo #7C3AED
Badge: "ACADEMY" + foto criador
Tom: Dinâmico, prático, networking
Palavras-chave: Assinatura, Experts, Prático
```

---

## 👥 OS 5 CRIADORES

1. **Kamila Cordier** - CEO Fenix Cloud | Curso: Estratégia Comercial
2. **Marcelo Manenti** - CISSP, CISM | Curso: Preparação Certificações
3. **Susana Leone** - CIPP-E | Curso: Certificação IAPP
4. **Ivens Pereira Fonseca** - Psicoterapeuta | Curso: Ser Melhor Profissional
5. **Raphael Rego** - AI Security Engineer | Curso: DevSecOps Prática

*Dados completos em `/data/criadores-database.js`*

---

## 📊 CATEGORIAS ACADEMY

🛡️ **Cyber** - Segurança da informação
🔒 **Privacidade** - LGPD, GDPR
📊 **Gestão** - Negócios, estratégia
🚀 **Empreendedorismo** - Startups, inovação
🎯 **Mentoria Profissional** - Carreira, soft skills
💻 **Desenvolvimento e Programação** - DevSecOps, código

---

## 🔧 COMPONENTES CRÍTICOS IMPLEMENTADOS

### Navbar Dual
✅ Seção 1: Certificações (Catálogo, Parceria Treccert, Verificar)
✅ Seção 2: Academy (Assinatura, Criadores, Conteúdo)
✅ Logo com ícone Home
✅ 2 CTAs: "Ver Certificações" + "Assinar Academy"
✅ Menu mobile responsivo

### Footer Segmentado
✅ Coluna 1: Logo + Badge ANAB
✅ Coluna 2: Links Certificações Treccert
✅ Coluna 3: Links Brandvakt Academy
✅ Coluna 4: Suporte
✅ Social media + legal links

---

## 🎯 DIFERENCIAÇÃO CLARA

| Aspecto | Certificações Treccert | Brandvakt Academy |
|---------|----------------------|-------------------|
| **Modelo** | Venda unitária | Assinatura mensal |
| **Preço** | R$ 547 a R$ 2.497 | R$ 29,99/mês |
| **Diferencial** | Certificação ANAB global | Acesso ilimitado + criadores |
| **Target** | Profissionais buscando certificação | Desenvolvimento contínuo |
| **Posicionamento** | Premium, corporativo | Acessível, prático |

---

## 📦 ASSETS NECESSÁRIOS

### Logos
- `assets/logo_ANAB.png` - Logo ANAB (já referenciado)
- `assets/TRECCERT-Negative.svg` - Logo Treccert (já referenciado)

### Fotos Criadores
- `assets/criadores/Kamila.jpg`
- `assets/criadores/Marcelo.jpg`
- `assets/criadores/Susana.jpg`
- `assets/criadores/Ivens.jpg`
- `assets/criadores/Raphael.jpg`

---

## 🚀 PRÓXIMOS PASSOS

### Para você (usuário):
1. Revisar as 2 páginas já criadas (index.html e certificacoes-treccert.html)
2. Fornecer feedback sobre design e estrutura
3. Confirmar se a direção está correta
4. Providenciar os assets (logos + fotos dos criadores)

### Para continuação do projeto:
5. Criar as 4 páginas restantes (academy-assinatura, criadores, 2 catálogos)
6. Implementar sistema de busca/filtros nos catálogos
7. Adicionar chatbot conforme especificado
8. Criar páginas secundárias (Sobre, Contato, FAQ)
9. Implementar integração de pagamento
10. Deploy e testes finais

---

## 💡 OBSERVAÇÕES IMPORTANTES

### ✅ O QUE ESTÁ FUNCIONANDO BEM:
- Design system robusto e consistente
- Separação visual clara entre as duas frentes
- Navbar e footer implementados profissionalmente
- Responsividade mobile-first
- Identidade visual distinta para cada produto

### ⚠️ CONTRA-ARGUMENTOS E RISCOS:

**Risco 1: Confusão do Usuário**
- **Problema**: Duas frentes no mesmo site pode confundir
- **Mitigação**: Visual MUITO distinto (dourado vs cyan), CTAs claros, separação explícita

**Risco 2: Canibalização**
- **Problema**: Academy de R$29,99 pode canibalizar certificações de R$547+
- **Mitigação**: Posicionamento claro - Academy = aprendizado contínuo, Treccert = certificação internacional que vale dinheiro na carreira

**Risco 3: Expectativa dos Criadores**
- **Problema**: Criadores podem não gerar conteúdo suficiente
- **Mitigação**: Ter plano B com mais criadores, sistema de incentivo robusto (2% por conclusão)

**Risco 4: Complexidade Técnica**
- **Problema**: Gerenciar dois modelos de negócio aumenta complexidade
- **Mitigação**: Sistemas separados de pagamento, mas CRM unificado

---

## 📝 TEMPLATE PARA PRÓXIMAS PÁGINAS

Todas as próximas páginas devem seguir este padrão:

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <!-- Meta tags -->
  <!-- Estilos: global.css, navbar.css, footer.css -->
  <!-- Google Fonts: Inter -->
</head>
<body>
  <!-- Navbar (copiar de index.html) -->
  
  <!-- Conteúdo principal -->
  
  <!-- Footer (copiar de index.html) -->
  
  <!-- Scripts mobile menu -->
</body>
</html>
```

---

## 🎨 CORES PARA COPIAR/COLAR

```css
/* Treccert */
--treccert-gold: #FFD700;
--treccert-blue: #0A2463;

/* Academy */
--academy-cyan: #00D9FF;
--academy-purple: #7C3AED;

/* Neutras */
--bg-primary: #0D1117;
--text-primary: #FFFFFF;
--text-secondary: #C9D1D9;
```

---

**Status Atual**: 2/6 páginas principais criadas (33% completo)  
**Próximo Marco**: Criar academy-assinatura.html + criadores.html  
**Tempo Estimado**: 2-3 horas para completar todas as páginas restantes
