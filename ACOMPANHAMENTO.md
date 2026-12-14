# Acompanhamento da construção do site

**Ponto de retomada em 13 de dezembro de 2026, complemento da etapa 33: aberturas padronizadas.** A pedido do autor, Empresa, Produtos, Serviços e Contato passaram a usar a mesma estrutura de abertura da página inicial: retângulo preto, títulos brancos com destaque laranja, texto de apresentação, botões e painel lateral. Reutilizados os estilos existentes, com conteúdo próprio em cada página. Temas claro e escuro preservados. Testados 54 layouts e as cores das novas aberturas; 125 referências locais válidas. Alterações somente locais, aguardando aprovação antes de atualizar o pacote e reenviar.

**Próximo ponto de retomada.** O autor deve avaliar Empresa, Produtos, Serviços e Contato no projeto local, conferindo as aberturas pretas nos dois temas e no celular. Após seu OK, atualizar o pacote e a pasta de envio com os 12 arquivos, reenviar a versão aprovada e retomar a conferência do domínio próprio e HTTPS. O pacote atual ainda contém a versão anterior ao redesign.

**Marca atualizada em 13 de dezembro de 2026.** Por solicitação expressa do autor, o assistente aplicou SANTUS aos títulos, descrições, textos, cabeçalhos e rodapés. Os produtos passaram a SANTUS Escola, SANTUS Caixa, SANTUS Relacionamento e SANTUS Gestão. As quatro páginas foram renomeadas para `santus-*.html`, com atualização dos links no site e nos documentos. O domínio contratado registrado no plano é `santustech.com.br`.

**Validação da mudança de marca.** O teste e a aprovação anteriores se referem à alteração de marca feita antes da aula 26. Na troca atual para SANTUS, a conferência estática das nove páginas verificou 109 referências locais (links e recursos), sem destinos ou seções ausentes. Na etapa 29, as nove páginas foram carregadas pelo assistente no Chrome; a marca SANTUS também foi conferida nas capturas da página inicial e de Contato.

**Paleta definida antes da aula 26.** Em 19 de novembro de 2026, o autor escolheu laranja, preto e branco para o site e as próximas etapas. Por solicitação expressa, o assistente aplicou a paleta à folha de estilos compartilhada. Foram escolhidos laranja `#ff7a00`, preto `#000` e branco `#fff`, centralizados nas variáveis `--cor-laranja`, `--cor-preta` e `--cor-branca`. Os botões usam fundo laranja e texto preto, os cartões têm fundo branco e borda laranja, e o rodapé usa fundo preto e texto branco. Na etapa 29, o assistente conferiu a paleta nas capturas da página inicial em tela larga e estreita e da página Contato em tela alta.

Os botões principal e do menu recebem fundo preto e texto branco ao passar o ponteiro. O cabeçalho usa texto preto e destaques laranja. Os próximos exercícios de estilo devem usar as três variáveis definidas em `:root`, por meio de `var(--cor-laranja)`, `var(--cor-preta)` e `var(--cor-branca)`. A revisão de formatação passou, e o contraste calculado entre texto preto e fundo laranja foi de aproximadamente 8,04 para 1.

## Dinâmica de aprendizagem a partir da etapa 27

Em 13 de dezembro de 2026, o autor autorizou o assistente a implementar o código e realizar as verificações locais, uma etapa por vez. Depois da implementação, o assistente mostra as mudanças e explica o processo no chat. O autor estuda, testa e dá o OK para seguir. O assistente deve aguardar esse OK antes de iniciar a próxima etapa e manter este acompanhamento atualizado.

Na aula 25, o assistente inseriu as descrições com autorização do autor. O autor considerou essa etapa concluída e escolheu retomar a digitação manual para favorecer o estudo e a aprendizagem.

**Conferência realizada.** O autor confirmou o teste da etapa de Contato no navegador. Após as correções nos menus, a revisão por leitura dos nove arquivos confirmou o fechamento das tags, um único `<h1>` por página e os cinco itens do menu na mesma ordem. Os links internos apontam para arquivos ou seções existentes. Nas quatro páginas de produto, “Voltar aos produtos” leva ao catálogo.

## Histórico das aulas

| Aula | O que foi feito | Onde conferir |
| --- | --- | --- |
| 1. Conteúdo | Definidos nome, história, públicos, quatro produtos, serviços e preferência de contato. | Conteúdo consolidado no plano. Dados comerciais pendentes abaixo. |
| 2. Esboço | Desenhado o percurso do visitante entre apresentação, produtos, empresa, serviços e contato. | Esboço concluído pelo autor. |
| 3. Primeira página | Criado o HTML em português do Brasil, com título da aba, apresentação e link “Conheça os sistemas”. | Elementos `title` e `h1` e link para `#produtos`. |
| 4. Produtos | Digitados os quatro cartões. CRM e ERP receberam o aviso “Em desenvolvimento”. | Quatro elementos `article` dentro de `#produtos`. |
| 5. Empresa e serviços | Acrescentadas a história da empresa e a lista com implantação, treinamento, suporte e customização. | Seções `#empresa` e `#servicos`. |
| 6. Menu | Ligados os itens do menu às seções da página por meio de âncoras. | Elemento `nav` no cabeçalho. Cada `href` interno corresponde a um `id`. |
| 7. Contato e rodapé | Acrescentados o texto de contato, a quinta âncora do menu e o link “Voltar ao início”. | Seção `#contato` e elemento `footer`. |
| 8. SANTUS Escola | Criada a primeira página de produto, com apresentação, funcionalidades por público e acompanhamento da equipe. Acrescentado o link no cartão da página inicial. | [santus-escola.html](santus-escola.html) e cartão correspondente em [index.html](index.html). |
| 9. SANTUS Caixa | Criada a página do PDV com abertura, vendas e pagamentos, atualização do estoque e fechamento do caixa. Acrescentado o link no cartão. | [santus-caixa.html](santus-caixa.html). |
| 10. SANTUS Relacionamento | Criada a página do CRM com aviso de desenvolvimento e funcionalidades previstas. Acrescentado o link no cartão. | [santus-relacionamento.html](santus-relacionamento.html). |
| 11. SANTUS Gestão | Criada a página do ERP com aviso de desenvolvimento e recursos previstos para compras, estoque, contas, notas e relatórios. Acrescentado o link no cartão. | [santus-gestao.html](santus-gestao.html). |
| 12. Empresa | Criada a página com história, público atendido e forma de trabalho. Acrescentado “Conheça nossa história” na página inicial. Atualizado o item Empresa nos menus das seis páginas. | [empresa.html](empresa.html). O menu dessa página usa `aria-current="page"` no item Empresa. |
| 13. Serviços | Detalhados implantação, treinamento, suporte e customização. O item Serviços do menu e o link “Conheça nossos serviços” da página inicial abrem a página completa. | [servicos.html](servicos.html). |
| 14. Contato | Criada a página de contato com informações sobre atendimento presencial e a distância. Os menus e os convites para falar com a equipe apontam para ela. | [contato.html](contato.html). Um comentário indica onde inserir o WhatsApp e o e-mail. |
| 15. Produtos | Criado o catálogo dos quatro sistemas, com o aviso “Em desenvolvimento” no CRM e no ERP. Atualizados os menus, o link da página Empresa e os rodapés dos produtos. | [produtos.html](produtos.html). Na [página inicial](index.html), “Conheça os sistemas” leva aos cartões e o item Produtos do menu abre o catálogo. |
| 16. Folha de estilos | Vinculado o mesmo CSS no `head` dos nove arquivos HTML. Definidas a fonte e a altura de linha do texto e a cor azul-escura dos títulos principais. | [estilos.css](css/estilos.css), regras `body` e `h1`. |
| 17. Cabeçalho e menu | Usado Flexbox para alinhar o nome da empresa e os links e permitir a quebra de linha. Definidos o sublinhado da página atual e o contorno de foco para navegação por teclado. | Regras de `header`, `header nav ul`, `[aria-current='page']` e `:focus-visible` na folha de estilos. |
| 18. Largura e espaçamento | Centralizado o conteúdo principal com largura máxima de `70rem`. Parágrafos limitados a `68ch` e margem de `2.5rem` entre seções consecutivas. | Regras `main`, `main p` e `main section + section`. Estrutura conferida em [Empresa](empresa.html) e [Serviços](servicos.html). |
| 19. Cartões dos produtos | Agrupados os quatro artigos dentro de `.grade-produtos` na página inicial e no catálogo. Corrigida a abertura do artigo SANTUS Escola na página inicial. A grade usa uma coluna em telas estreitas e duas a partir de `48rem`. | [Página inicial](index.html), [catálogo](produtos.html) e [folha de estilos](css/estilos.css). |
| 20. Links e botão principal | Estilizados os links do conteúdo, com sublinhado ao passar o ponteiro e contorno de foco pelo teclado. “Conheça os sistemas” recebeu a classe `botao-principal` e leva à seção `#produtos`. | Link na apresentação da página inicial e regras `main a` e `.botao-principal` no CSS. |
| 21. Rodapé e retorno ao início | Estilizados os nove rodapés. Na página inicial, o autor moveu o `id="inicio"` da primeira seção para o cabeçalho e confirmou no navegador que “Voltar ao início” agora leva ao nome SANTUS e ao menu. | Regras `footer` no CSS e ligação entre `href="#inicio"` e `<header id="inicio">` na [página inicial](index.html). |
| 22. Conferência visual e por teclado | O autor confirmou duas colunas na janela larga, uma coluna na estreita e navegação com contorno de foco visível pelo teclado. | Percursos da página inicial e do catálogo usando Tab e Enter, conforme o exercício da aula 22. |
| 23. Canais de atendimento | Inserida a seção “Fale com nossa equipe”, com botão de WhatsApp, número visível e link de e-mail. A digitação foi revisada por leitura e o autor confirmou o funcionamento dos testes no navegador. | [contato.html](contato.html). WhatsApp `https://wa.me/5586999397804` e e-mail `mailto:fredhansenfisico@gmail.com`. |
| 24. Menu móvel com JavaScript | Inseridos botão de abrir e fechar, vínculo com o script usando `defer` e identificação do menu nas nove páginas. O script atualiza `aria-expanded` e o texto do botão. Esc fecha o menu móvel quando o foco está em seus links e devolve o foco ao botão. Código revisado por leitura e testes confirmados pelo autor. | [menu.js](js/menu.js), regras de `.botao-menu` e `.menu-pronto` no [CSS](css/estilos.css) e cabeçalhos das nove páginas. |
| 25. Descrições das páginas | O assistente acrescentou uma `meta description` própria em cada página, após o título e antes do CSS. Foram conferidas nove ocorrências em nove arquivos e a formatação das alterações. O autor considerou a etapa concluída. | Elemento `meta` com `name="description"` no `head` de cada HTML. |
| Ajustes antes da aula 26 | Aplicadas, a pedido do autor, a marca então escolhida e a paleta laranja, preto e branco. A marca daquela etapa foi testada e aprovada; em 13 de dezembro de 2026, foi substituída por SANTUS. As cores foram revisadas no código e aguardam teste visual pelo autor. | Nove páginas HTML, [folha de estilos](css/estilos.css) e [plano do site](PLANO-DO-SITE.md). |
| 26. Pular para o conteúdo | Inserido o atalho antes do cabeçalho das nove páginas, com destino em `<main id="conteudo" tabindex="-1">`. As regras `.pular-conteudo` e `.pular-conteudo:focus` usam a paleta SANTUS e estão fora do bloco `@media`. Digitação revisada por leitura em 11 de dezembro de 2026. Teste no navegador pendente de confirmação. | Nove arquivos HTML e [folha de estilos](css/estilos.css) na nova pasta do projeto. |
| 27. Estrutura visual compartilhada | Aplicado `box-sizing: border-box` global; removida a margem padrão do corpo; usado Flexbox com altura mínima da tela e conteúdo principal flexível para posicionar o rodapé em páginas curtas. Textos longos podem quebrar linha. Implementação pelo assistente autorizada pelo autor. OK para avançar recebido em 13 de dezembro de 2026. | [Folha de estilos](css/estilos.css), regras universais, `body` e `main`. |
| 28. Revisão técnica da navegação | Inserido `aria-current="page"` em Início. O cabeçalho passa a receber eventos de teclado para fechar o menu móvel com Esc tanto no botão quanto nos links, quando o menu está aberto. Conferidas nove páginas e 109 referências locais, sem destinos ausentes; script verificado em simulação isolada de eventos. Teste no navegador e OK pendentes. | [Página inicial](index.html) e [script do menu](js/menu.js). |
| 29. Conferência no navegador | Verificadas nove páginas no Chrome em 320, 768 e 1440 pixels (27 combinações), sem transbordamento horizontal nem sobreposição do rodapé. Conferidas uma ou duas colunas nos cartões, menu móvel, atalho Tab/Enter/Tab, Esc no botão e nos links, rodapé de Contato em tela de 1440 × 1600 e navegação sem JavaScript. Sem exceções JavaScript durante os testes. Revisadas três capturas. Nenhuma mudança no código do site foi necessária. | HTML, CSS e JavaScript existentes. Relatório e capturas locais gerados fora do projeto. OK do autor pendente. |
| 30. Pacote de publicação | Criados `gerar-pacote.ps1`, `PUBLICACAO.md` e `.gitignore`. Gerado `publicacao/santus-site.zip` com nove HTMLs, um CSS e um JavaScript. Verificados os caminhos e a igualdade do conteúdo de todas as entradas com SHA-256; pasta gerada confirmada como ignorada pelo Git. Autor confirmou Linux e subdomínios existentes. | [Gerador](gerar-pacote.ps1), [guia](PUBLICACAO.md) e pacote local em `publicacao/`. Nenhum envio remoto. |
| 31. Destino e acesso | O autor conseguiu entrar no WebFTP, enviou captura da raiz da conta e confirmou `public_html` vazia. Não havia conteúdo informado nessa pasta para backup. Etapa concluída; a causa da falha anterior de login não foi informada. | Captura do WebFTP e confirmação do autor. Sistemas existentes permanecem na VPS. |
| 32. Envio e teste temporário | Autor corrigiu a organização e enviou nove HTMLs, CSS e JavaScript diretamente à `public_html`. Assistente confirmou HTTP 200 e igualdade SHA-256 dos 11 arquivos no endereço SSL compartilhado. A etapa seguinte foi redirecionada pelo autor para modernização visual local antes de prosseguir com domínio próprio. | Versão anterior no endereço temporário; documentação atualizada após pendência de gravação. |
| 33. Renovação visual | Nova abertura preta com destaque laranja, tipografia responsiva, cabeçalho com marca tipográfica, cartões com categorias e links alinhados, serviços em grade, chamada final de contato e estilos compartilhados nas nove páginas. Mantidos avisos de desenvolvimento, menu e atalho de teclado. Testados 27 layouts no Chrome (320, 768 e 1440 px), teclado e menu sem JavaScript. Revisadas capturas de tela. Novo visual somente local, aguardando OK. | [CSS](css/estilos.css), [Início](index.html), [Produtos](produtos.html) e quatro páginas de produto. |
| 33 — temas. Claro e escuro | Botão acessível nas nove páginas com `aria-pressed`, cores semânticas no CSS e `js/tema.js` carregado antes do CSS. Usa preferência do dispositivo na ausência de escolha válida, salva a escolha manual e funciona mesmo com armazenamento bloqueado. Testados dois temas × nove páginas × três larguras, persistência, Enter/Espaço, atalho e menu. | [Script de tema](js/tema.js), [CSS](css/estilos.css) e nove HTMLs. Gerador passa a incluir 12 arquivos. |
| 33 — aberturas. Empresa, Produtos e Serviços | Aplicada às três páginas a estrutura `.abertura`, com títulos brancos e trechos em laranja, botões e `.painel-areas`. Criadas âncoras para história, catálogo e implantação. Catálogo organizado em seção com `h2` e cartões com `h3`. Reutilizado o CSS da página inicial. Conferidos 54 layouts, cores nos dois temas, teclado e 125 referências locais. | [Empresa](empresa.html), [Produtos](produtos.html) e [Serviços](servicos.html). Capturas revisadas; aprovação e reenvio pendentes. |
| 33 — abertura de Contato | Aplicada a mesma estrutura preta da página inicial, com título branco e SANTUS em laranja, botões para WhatsApp e e-mail e painel de ajuda. Reutilizado o CSS compartilhado. Conferidos 54 layouts, cores da abertura nos dois temas, navegação por teclado e 125 referências locais. | [Contato](contato.html). Capturas conferidas em tela larga e celular; alteração local aguardando aprovação. |

## Entregas concluídas e próximas entregas

As marcações concluídas abaixo registram a construção e a revisão do código. A revisão prática completa da navegação continua prevista antes da publicação.

- [x] **Página inicial em HTML.** Construídos apresentação, menu, quatro cartões, história, serviços, contato e rodapé.
- [x] **SANTUS Escola.** Construída a página, ligada ao cartão da página inicial e revisada pelo código enviado.
- [x] **Demais páginas de produtos.** Construídas e revisadas as páginas do SANTUS Caixa, SANTUS Relacionamento e SANTUS Gestão, com links de ida e retorno.
- [x] **Empresa.** Construída e revisada a página, com o link do resumo e os menus atualizados.
- [x] **Serviços.** Página completa acessível pelos menus e pelo resumo da página inicial.
- [x] **Página de contato.** Estrutura HTML pronta e ligada aos menus e aos links de atendimento.
- [x] **Visão geral dos produtos.** Catálogo ligado às quatro páginas individuais, com caminho de volta em cada rodapé.
- [x] **CSS compartilhado e tipografia.** Vínculos conferidos nas nove páginas. Regras de cabeçalho, menu e conteúdo revisadas pela leitura do código nas aulas 16 a 18.
- [x] **Cartões dos produtos.** Grade e estrutura dos quatro artigos conferidas na página inicial e no catálogo.
- [x] **Links e rodapés.** Estilos revisados no CSS e destinos dos rodapés conferidos nas nove páginas. Retorno ao cabeçalho testado pelo autor.
- [x] **Conferência visual e por teclado.** Testes da aula 22 confirmados pelo autor em janelas largas e estreitas.
- [x] **Canais de atendimento.** WhatsApp e e-mail inseridos na página Contato, revisados por leitura e testados pelo autor com os destinos corretos.
- [x] **Interatividade do menu.** Controle de abertura e fechamento aplicado às nove páginas, revisado por leitura e testado pelo autor.
- [x] **Descrições das páginas.** Uma descrição própria inserida e conferida no `head` de cada um dos nove arquivos HTML.
- [x] **Marca SANTUS.** Nome da empresa e dos quatro produtos atualizado em 13 de dezembro de 2026, com páginas renomeadas e referências ajustadas. Teste no navegador pendente de confirmação pelo autor.
- [x] **Paleta laranja, preto e branco.** Cores aplicadas aos estilos existentes e registradas no plano para as próximas etapas.
- [x] **Atalho para o conteúdo.** HTML e CSS da aula 26 digitados e revisados nas nove páginas.
- [x] **Teste do atalho pelo teclado.** Percurso Tab, Enter e Tab verificado pelo assistente no Chrome na etapa 29.
- [x] **Conferência visual da paleta.** Textos, cartões, botão principal, menu móvel com foco visível e rodapé conferidos nas capturas da etapa 29. Estados de hover não fizeram parte dessa rodada.
- [x] **Estrutura visual da etapa 27.** Ajustes de dimensionamento, margem, altura e quebra de textos aplicados ao CSS compartilhado.
- [x] **Aprovação da etapa 27.** OK do autor para avançar recebido em 13 de dezembro de 2026.
- [x] **Revisão técnica da etapa 28.** Referências locais conferidas e ajustes do menu implementados e verificados.
- [x] **Validação da etapa 28.** OK do autor recebido; fechamento do menu com Esc no botão e nos links verificado no Chrome na etapa 29.
- [x] **Conferência da etapa 29.** Layout e teclado verificados no Chrome nas condições registradas acima.
- [x] **Aprovação da etapa 29.** OK do autor recebido para preparar a publicação.
- [ ] **Revisão final.** Testar navegação por teclado, links e contato no celular e no computador. Revisar os títulos das abas, a situação dos produtos e as descrições das imagens que forem usadas.
- [x] **Pacote da etapa 30.** ZIP com 11 arquivos gerado e conferido. Gerador e guia disponíveis no projeto.
- [x] **Aprovação da etapa 30.** OK do autor recebido para iniciar a conferência do destino e preparar o backup.
- [x] **Destino na Locaweb.** WebFTP acessado pelo autor; `public_html` confirmada vazia. Sistemas atuais estão na VPS, cujos apontamentos permanecem preservados.
- [x] **Transferência inicial.** Versão anterior enviada pelo autor e 11 recursos conferidos remotamente.
- [x] **Renovação visual da etapa 33.** Novo design implementado e conferido localmente.
- [x] **Temas claro e escuro.** Seletor e persistência implementados e testados nas nove páginas.
- [x] **Aberturas padronizadas.** Empresa, Produtos, Serviços e Contato usam o retângulo preto da página inicial, com títulos brancos e destaques em laranja.
- [x] **Contato no novo padrão.** Abertura com botões para WhatsApp e e-mail e painel “Como podemos ajudar”. Conferência local nos dois temas e em telas de celular e computador concluída.
- [ ] **Atualização do pacote.** Após aprovação visual, regenerar o ZIP e a pasta de envio com os 12 arquivos da versão atual; o pacote existente ainda é anterior ao redesign.
- [ ] **Aprovação da etapa 33.** Aguardar avaliação do novo visual e dos temas antes de regenerar o pacote e reenviar o site.
- [ ] **Publicação.** Conferir domínio e pasta de publicação na Locaweb, preservar eventual conteúdo existente e enviar os arquivos. Abrir o domínio por HTTPS e repetir os testes de navegação e contato no site publicado.

## Informações e materiais que dependem da empresa

| Item | Situação e ação quando estiver disponível |
| --- | --- |
| WhatsApp e e-mail | Definidos e publicados no código da página Contato. WhatsApp comercial (86) 99939-7804 e e-mail fredhansenfisico@gmail.com. O autor confirmou os testes dos dois links. |
| Hospedagem e subdomínios | Hospedagem GO Linux na Locaweb. Sistemas existentes na VPS. Autor conseguiu acessar o WebFTP e confirmou `public_html` vazia. Endereço temporário exibido no painel: `santustech1.hospedagemdesites.ws`. |
| Instagram | Perfil a definir. Incluir apenas se for um canal público da empresa. |
| Logotipo e imagens | A empresa ainda vai preparar esses materiais. Por enquanto, a identidade no cabeçalho usa o nome por extenso e os produtos são apresentados em texto. |
| Depoimentos | Aguardar relatos reais e autorização para divulgar. Depois, inserir a seção planejada na página inicial. |
| Formulário | Opcional. A decisão depende da preferência da empresa e dos recursos disponíveis no plano de hospedagem. |

## Como manter este registro

Ao terminar uma aula, acrescente uma linha ao histórico indicando o que construiu e onde conferir. Marque a entrega correspondente quando estiver completa. Depois de salvar no Git, atualize no topo a data, o commit e o próximo exercício. Assim, na retomada, você poderá abrir diretamente o arquivo e a etapa certos.
