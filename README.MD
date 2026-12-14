<h1 align="center">Gregory Cardoso · Portfólio</h1>

<p align="center">
  Desenvolvedor Full Stack Júnior · Nova Friburgo, RJ
</p>

<p align="center">
  <a href="https://meuportifolio-beryl-chi.vercel.app"><img src="https://img.shields.io/badge/ver_o_site-0d9488?style=for-the-badge&logo=vercel&logoColor=white" alt="Ver o site"></a>
  <a href="https://www.linkedin.com/in/gregoryqueirozcardoso/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"></a>
  <a href="https://wa.me/5521967469138"><img src="https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/versão-2.1.0-0d9488" alt="Versão 2.1.0">
  <img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript">
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="images/projetos/portfolio-dark.png">
    <img src="images/projetos/portfolio-light.png" alt="Página inicial do portfólio" width="900">
  </picture>
</p>

---

## Sobre

Este é o meu portfólio pessoal: um site de página única que reúne quem eu sou, as tecnologias com que trabalho, a minha trajetória e os projetos que construí, com um canal direto de contato.

Sou estudante de Sistemas de Informação no CEFET/RJ e vim do suporte de TI para o desenvolvimento de software. 👉 **[Conheça o site](https://meuportifolio-beryl-chi.vercel.app)**

## O que tem no site

| Seção | Conteúdo |
|---|---|
| **Início** | Apresentação, cargo, links para currículo e redes |
| **Sobre** | Minha trajetória e destaques (Hackcafé, faculdade, idiomas) |
| **Habilidades** | Tecnologias agrupadas por área e como eu trabalho em equipe |
| **Experiência** | Linha do tempo com experiência profissional, formação e premiação |
| **Projetos** | Cards com captura de tela, tecnologias e links para código e site |
| **Contato** | Formulário com validação e envio via Formspree, mais WhatsApp, LinkedIn e GitHub |

## Destaques técnicos

- 🌍 **7 idiomas** (inglês, português, espanhol, francês, alemão, italiano e turco): inglês por padrão para novos visitantes, escolha salva no navegador e link direto com `?lang=pt`, `?lang=es` etc.; o botão de currículo baixa o PDF no idioma escolhido
- 🌗 **Tema claro e escuro**, respeitando a preferência do sistema e aplicado antes da página aparecer (sem "piscar")
- 📱 **Responsivo**, do celular ao desktop, com menu mobile
- ✨ **Animações suaves ao rolar**, desativadas para quem prefere menos movimento (`prefers-reduced-motion`)
- 🧭 **Menu que destaca a seção visível**, com rolagem suave até cada parte
- ✉️ **Formulário com validação em tempo real**, aviso de erro de envio e proteção contra envio duplicado
- 🔗 **Prévia ao compartilhar o link** (Open Graph) no LinkedIn e no WhatsApp
- ⚡ **Sem etapa de build**: HTML, CSS e JavaScript puros, com Tailwind via CDN

## Projetos em destaque

| Projeto | Descrição | Tecnologias |
|---|---|---|
| [**Skins Manager**](https://github.com/GregoryCardoso/skins-manager) | App desktop para gerenciar inventário de skins de CS2: custo, preço mínimo sem prejuízo e lucro real por loja | Node.js, Express, SQLite, Next.js, TypeScript, Electron, Vitest |
| [**Trânsito Seguro**](https://transitoseguro.vercel.app) | Site de conscientização sobre segurança no trânsito em Nova Friburgo, projeto de extensão do CEFET/RJ | Astro, TypeScript, Tailwind CSS, Vitest |
| **Este portfólio** | Vitrine dos meus projetos e da minha trajetória | HTML, CSS, JavaScript, Tailwind CSS |

## Rodando localmente

O site não precisa de instalação nem de build.

```bash
git clone https://github.com/GregoryCardoso/Meu-Portifolio.git
cd Meu-Portifolio
```

Depois, abra o `index.html` no navegador ou use a extensão **Live Server** do VS Code.

> O Tailwind, as fontes e os ícones são carregados por CDN, então é preciso estar conectado à internet.

## Estrutura

```
├── vercel.json            redireciona os endereços antigos dos currículos (curriculo*.pdf) para os novos
├── index.html             página única com todas as seções (texto base em inglês)
├── Gregory-Cardoso-*.html/.pdf  currículos nos 7 idiomas (o HTML é a fonte do PDF):
│                                Curriculo-PT, Resume-EN, CV-ES, CV-FR, Lebenslauf-DE, CV-IT, Ozgecmis-TR
├── styles/
│   └── styles.css         estilos próprios (componentes, tema escuro, animações)
├── scripts/
│   ├── i18n.js            troca de idioma (lê os atributos data-i18n do HTML)
│   ├── i18n/              traduções: pt.js, es.js, fr.js, de.js, it.js, tr.js
│   ├── main.js            menu, tema, destaque do menu, animações e rodapé
│   └── form.js            validação e envio do formulário de contato
└── images/
    ├── gregory.jpg        foto de perfil
    └── projetos/          capturas de tela dos projetos
```

### Como adicionar um projeto

1. Salve a captura de tela em `images/projetos/` (de preferência 1280×800).
2. No `index.html`, copie um `<article class="project-card">` da seção **Projetos**.
3. Troque a imagem, o título, a descrição, as tecnologias e os links (em inglês).
4. Marque os textos com `data-i18n="chave"` e adicione a mesma chave, traduzida, em cada arquivo de `scripts/i18n/`.

### Como atualizar os currículos

Edite o `Gregory-Cardoso-*.html` do idioma e gere o PDF de novo (Chrome: Imprimir > Salvar como PDF, A4, sem cabeçalhos e rodapés). Mantenha as 7 versões com o mesmo conteúdo.

## Deploy

O site está publicado na **Vercel** em [meuportifolio-beryl-chi.vercel.app](https://meuportifolio-beryl-chi.vercel.app). Por ser estático, não precisa de configuração: a Vercel serve os arquivos como estão.

## Histórico de versões

- **2.1.0**: site e currículo em 7 idiomas
  - 🌍 Site traduzido para inglês, português, espanhol, francês, alemão, italiano e turco; o inglês é o idioma padrão para novos visitantes
  - 🏳️ Seletor de idioma com bandeiras: menu suspenso na navbar (com suporte a teclado) e bandeiras lado a lado no menu mobile
  - 💾 Idioma escolhido salvo no navegador e link direto por idioma (`?lang=pt`, `?lang=tr` etc.), aplicado antes da página aparecer (sem "piscar")
  - 📄 Currículo em PDF nos 7 idiomas, no mesmo formato compatível com ATS; o botão "Baixar currículo" entrega a versão do idioma escolhido
  - ✉️ Formulário de contato com mensagens traduzidas e campo de nome que aceita letras de qualquer alfabeto (turco, árabe, acentos)
  - 🔤 Título da aba, descrição, textos alternativos de imagens e rótulos de acessibilidade também traduzidos
- **2.0.0**: visual repaginado; novas seções de Experiência e Contato; habilidades em grupos; cards de projeto com fotos; animações, Open Graph e correções de bugs (links, menu mobile, tema e formulário)
- **1.0.x**: primeira versão, com sobre, habilidades, projetos, contato e tema escuro

## Contato

- 💼 [LinkedIn](https://www.linkedin.com/in/gregoryqueirozcardoso/)
- 💬 [WhatsApp](https://wa.me/5521967469138)
- 🐙 [GitHub](https://github.com/GregoryCardoso)

---

<p align="center">Feito por Gregory Cardoso</p>
