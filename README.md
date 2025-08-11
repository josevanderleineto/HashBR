# HashBR - Site de Criptomoedas e Airdrops

Um site moderno e responsivo para o canal HashBR, focado em criptomoedas, airdrops gratuitos e Web3.

## 🚀 Características

- **Design Moderno**: Interface escura com gradientes e animações suaves
- **Totalmente Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- **SPA (Single Page Application)**: Navegação fluida sem recarregamento de página
- **Tailwind CSS**: Framework CSS moderno para estilização
- **JavaScript Vanilla**: Funcionalidades interativas sem dependências externas

## 📁 Estrutura do Projeto

```
hashbr-site/
├── index.html          # Página principal
├── js/
│   └── script.js       # Funcionalidades JavaScript
├── images/             # Imagens e assets
├── blog/               # Artigos do blog em Markdown
├── PLANEJAMENTO.md     # Documento de planejamento
└── README.md           # Este arquivo
```

## 🎨 Seções do Site

### 1. Home
- Hero section com apresentação do canal
- Estatísticas animadas
- Airdrops em destaque
- Últimos artigos do blog

### 2. Airdrops
- Lista completa de airdrops ativos
- Sistema de filtros por categoria (DeFi, Gaming, Layer 2, NFT)
- Cards informativos com status e dificuldade
- Links diretos para participação

### 3. Blog
- Artigos sobre criptomoedas e Web3
- Sistema de busca
- Filtros por categoria
- Design de cards moderno

### 4. Sobre
- Informações sobre o canal HashBR
- Missão e valores
- Links para redes sociais

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **Tailwind CSS**: Estilização moderna e responsiva
- **JavaScript ES6+**: Funcionalidades interativas
- **CSS Grid/Flexbox**: Layout responsivo
- **LocalStorage**: Armazenamento local (futuras implementações)

## 🎯 Funcionalidades JavaScript

### Navegação SPA
- Troca de seções sem recarregamento
- Atualização da URL
- Suporte ao botão voltar do navegador

### Animações
- Contadores animados na seção de estatísticas
- Transições suaves entre seções
- Efeitos hover nos cards

### Filtros e Busca
- Filtros dinâmicos para airdrops por categoria
- Sistema de busca no blog
- Filtros de categoria para artigos

### Menu Mobile
- Menu hambúrguer responsivo
- Animações do ícone
- Fechamento automático após navegação

## 🎨 Paleta de Cores

- **Fundo Principal**: #0a0a0a (dark-bg)
- **Fundo Cards**: #1a1a1a (dark-card)
- **Bordas**: #333333 (dark-border)
- **Accent Bitcoin**: #f7931a (crypto-orange)
- **Accent Ethereum**: #627eea (crypto-blue)
- **Texto Principal**: #ffffff
- **Texto Secundário**: #cccccc, #999999

## 📱 Responsividade

O site é totalmente responsivo e funciona em:
- **Desktop**: 1024px+
- **Tablet**: 768px - 1023px
- **Mobile**: 320px - 767px

### Breakpoints Tailwind
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

## 🚀 Como Usar

1. **Abrir o Site**: Abra o arquivo `index.html` em qualquer navegador moderno
2. **Navegação**: Use o menu superior para navegar entre as seções
3. **Filtros**: Na seção Airdrops, use os filtros para encontrar oportunidades específicas
4. **Busca**: No blog, use a barra de busca para encontrar artigos
5. **Mobile**: O menu hambúrguer aparece automaticamente em dispositivos móveis

## 📝 Conteúdo

### Airdrops Incluídos
- Arbitrum Odyssey (Layer 2)
- Polygon zkEVM (Layer 2)
- Uniswap V4 Testnet (DeFi)
- Immutable X Gaming (Gaming)
- OpenSea Pro Beta (NFT)
- Compound V3 Lending (DeFi)

### Artigos do Blog
- As 6 Principais Tendências Web3 para 2025
- História Completa do Ethereum
- Guia Completo de DeFi para Iniciantes
- Bitcoin: Análise Técnica e Perspectivas
- NFTs: O Futuro dos Ativos Digitais
- Estratégias de Trading em Criptomoedas

## 🔧 Personalização

### Adicionar Novos Airdrops
Edite o array `airdropsData` em `js/script.js`:

```javascript
{
    id: 7,
    title: "Novo Airdrop",
    description: "Descrição do airdrop",
    category: "defi", // defi, gaming, layer2, nft
    status: "active", // active, coming, ended
    difficulty: "Fácil", // Fácil, Médio, Difícil
    reward: "TOKEN",
    link: "https://exemplo.com",
    image: "images/novo-airdrop.jpg"
}
```

### Adicionar Novos Artigos
Edite o array `blogData` em `js/script.js`:

```javascript
{
    id: 7,
    title: "Título do Artigo",
    excerpt: "Resumo do artigo...",
    category: "bitcoin", // bitcoin, ethereum, defi, nft, trading, web3
    date: "2025-01-15",
    image: "images/artigo.jpg",
    content: "Conteúdo completo do artigo..."
}
```

### Modificar Cores
Edite a configuração do Tailwind no `<head>` do `index.html`:

```javascript
tailwind.config = {
    theme: {
        extend: {
            colors: {
                'crypto-orange': '#f7931a',
                'crypto-blue': '#627eea',
                'dark-bg': '#0a0a0a',
                'dark-card': '#1a1a1a',
                'dark-border': '#333333'
            }
        }
    }
}
```

## 🌐 Deploy

Para fazer deploy do site:

1. **Hospedagem Estática**: Upload dos arquivos para qualquer serviço de hospedagem estática
2. **GitHub Pages**: Commit para um repositório e ativar GitHub Pages
3. **Netlify/Vercel**: Conectar repositório para deploy automático
4. **Servidor Web**: Servir os arquivos através de qualquer servidor HTTP

## 📞 Suporte

Para dúvidas ou sugestões sobre o site HashBR:
- Email: contato@hashbr.com
- YouTube: Canal HashBR
- Telegram: @HashBR
- Twitter: @HashBR

## 📄 Licença

Este projeto foi desenvolvido para o canal HashBR. Todos os direitos reservados.

---

**Desenvolvido com ❤️ para a comunidade cripto brasileira**

