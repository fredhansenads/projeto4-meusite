# Plano de construção do site da SANTUS

O site deve ajudar o visitante a reconhecer uma solução para sua rotina, entender o que ela faz e conversar com a SANTUS. Dois percursos orientarão a construção e a revisão do site. Um diretor de escola deve conseguir descobrir como funciona a emissão de boletins. Um comerciante deve conseguir verificar se o caixa aceita Pix e entrar em contato.

## Público e conteúdo

A SANTUS nasceu em 2026, em Teresina (PI), fundada por um professor de Física da rede pública. O primeiro produto surgiu do trabalho com notas e boletins em uma escola. A procura de comerciantes por controle de vendas e estoque deu origem ao SANTUS Caixa.

O site se dirige a escolas, cursos livres, comércios e pequenas e médias empresas. A implantação presencial atende Piauí e Maranhão. Suporte, treinamento e ajustes também podem acontecer a distância.

| Produto | O que o visitante precisa encontrar |
| --- | --- |
| SANTUS Escola | Matrículas, documentos, frequência, notas e boletins. Explicar o que a secretaria, os professores e as famílias podem fazer. |
| SANTUS Caixa | Venda no balcão, recebimento em dinheiro, cartão ou Pix, comprovante, abertura e fechamento de caixa e baixa no estoque. |
| SANTUS Relacionamento | CRM **em desenvolvimento**. Apresentar os recursos previstos para histórico de contatos, acompanhamento de negociações e lembretes de retorno. |
| SANTUS Gestão | ERP **em desenvolvimento**. Apresentar os recursos previstos para compras, estoque, contas a pagar e a receber, notas e relatórios. |

## Mapa do site

| Página | Conteúdo e navegação |
| --- | --- |
| Início | Apresentação curta, cartões dos quatro produtos, resumo da história e dos serviços e acesso ao contato. Cada cartão levará à página do produto. |
| Empresa | História da fundação, experiência na primeira escola e expansão para o comércio. |
| Produtos | Visão geral das quatro soluções, público atendido e acesso às quatro páginas individuais. |
| Página de cada produto | Problema atendido, tarefas que o sistema facilita, situação do produto e caminho até o contato. |
| Serviços | Implantação e migração de dados, treinamento, suporte técnico e customização. Indicar como e onde a equipe atende. |
| Contato | WhatsApp comercial como ação principal e e-mail como alternativa. Incluir Instagram se a empresa decidir divulgá-lo. |

No cabeçalho, usar o nome SANTUS por extenso. Os cartões podem ser apresentados com texto enquanto a empresa prepara imagens. A seção de depoimentos entrará na página inicial quando houver relatos reais com autorização para publicação.

## Paleta de cores

Em 19 de novembro de 2026, o autor definiu laranja, preto e branco para os estilos atuais e as próximas etapas. O CSS centraliza as cores em três variáveis no seletor `:root`.

| Cor | Valor | Aplicação |
| --- | --- | --- |
| Laranja | `#ff7a00` | Fundo dos botões, bordas dos cartões e destaques de navegação. |
| Preto | `#000` | Textos e títulos sobre branco, texto dos botões laranja e fundo do rodapé. |
| Branco | `#fff` | Fundo da página e dos cartões e texto sobre fundos pretos. |

Os botões recebem fundo preto e texto branco ao passar o ponteiro. Os novos estilos devem usar `var(--cor-laranja)`, `var(--cor-preta)` e `var(--cor-branca)` para seguir a paleta.

## Fases do plano aprovado

| Fase | Entrega |
| --- | --- |
| 1. Preparar o conteúdo | Reunir história, público, produtos, serviços e informações de contato. Registrar o que depende de definição da empresa. |
| 2. Desenhar a navegação | Esboçar os blocos da página inicial e os caminhos de quem procura um produto ou atendimento. |
| 3. Começar no VS Code | Organizar a pasta do projeto, criar o arquivo inicial e abri-lo no navegador. |
| 4. Construir as páginas em HTML | Criar a página inicial, as páginas internas e os links entre elas. Usar a primeira página de produto como exercício para as demais. |
| 5. Dar forma ao site com CSS | Definir tipografia, cores, espaçamento e disposição dos cartões. Adaptar o conteúdo para celular e computador. |
| 6. Conectar navegação e contato | Implementar a interação do menu móvel com JavaScript, se necessária, e ligar os canais comerciais. Se a empresa optar por formulário, conferir os recursos da hospedagem e testar envio e recebimento. |
| 7. Revisar antes de publicar | Percorrer os dois caminhos descritos no início do plano. Testar links, teclado, contato e visualização em telas diferentes. Revisar textos e títulos das páginas. |
| 8. Publicar na Locaweb | Identificar a pasta de publicação e conferir o apontamento do domínio. Fazer cópia de segurança de conteúdo existente antes do envio. Publicar e testar páginas, HTTPS e contato em `santustech.com.br`. |

## Forma de trabalho

A partir da etapa 27, por autorização do autor em 13 de dezembro de 2026, o assistente implementa e confere uma etapa por vez, apresenta o código alterado e explica o processo no chat. O autor estuda, testa e dá o OK antes de começar a próxima etapa. A implementação e as verificações locais estão autorizadas; o avanço para a etapa seguinte depende desse OK. Os marcos continuam sendo salvos no Git.

As fases acima descrevem o projeto inteiro. As aulas dividem essas fases em exercícios menores. Para saber onde a construção parou, consulte o [guia de acompanhamento](ACOMPANHAMENTO.md).

## Preparação da publicação

Na etapa 30, o autor confirmou hospedagem Linux na Locaweb. Na etapa 31, esclareceu que os sistemas existentes estão na VPS e que ainda não publicou nada na Hospedagem de Sites. O pacote local é gerado por [gerar-pacote.ps1](gerar-pacote.ps1). O [guia de publicação](PUBLICACAO.md) registra os arquivos incluídos e as verificações necessárias antes do envio, com preservação dos subdomínios e do conteúdo existente.

## Renovação visual — etapa 33

Em 13 de dezembro de 2026, o autor pediu um visual mais moderno antes de prosseguir com a publicação no domínio próprio. A marca permanece SANTUS, com laranja, preto e branco; transparências de preto e branco compõem bordas e superfícies neutras.

A apresentação inicial usa um bloco preto, título grande com destaque laranja, dois caminhos de ação e um painel de áreas de atuação. Os cartões recebem categorias, bordas discretas, realce ao interagir e links alinhados. A história, os serviços e o contato ganham seções visualmente distintas. O CSS compartilhado aplica a tipografia, o cabeçalho, os botões e o rodapé às nove páginas. As páginas individuais de produtos também recebem grades de funcionalidades.

A tipografia usa fontes do sistema. O layout usa `clamp()`, CSS Grid e Flexbox. O foco permanece visível pelo teclado e as transições respeitam a preferência por movimento reduzido. A revisão visual usa capturas reais do site no Chrome. Não foram adicionados depoimentos, números de clientes, imagens ou funcionalidades de produto não confirmados.

A nova versão deve ser aprovada localmente pelo autor antes de substituir a versão anterior enviada à hospedagem.
### Escolha de tema pelo visitante

Como complemento da etapa 33, o autor solicitou modo claro (fundo branco e texto preto) e escuro (fundo preto e texto branco). O laranja permanece nos destaques. Um botão no cabeçalho permite alternar; a escolha fica no `localStorage`. No primeiro acesso, o script consulta a preferência do dispositivo. Sem escolha manual, acompanha mudanças dessa preferência; depois da escolha, respeita a opção salva.

As variáveis de fundo, texto, superfície e bordas mudam com `data-tema` no elemento `html`. A abertura e o rodapé preservam a identidade preta com texto branco, e a faixa laranja mantém texto preto em ambos os modos. O script é carregado antes da folha de estilos para aplicar a escolha logo no início. Sem JavaScript, o seletor fica oculto e a navegação continua disponível. A restrição de armazenamento não impede a troca na página aberta.
### Aberturas das páginas institucionais

Empresa, Produtos, Serviços e Contato reutilizam o bloco de abertura da página inicial: fundo preto, texto branco, palavras em laranja, botões de navegação e painel lateral. A estrutura em duas colunas passa a uma coluna em telas menores e mantém essas cores nos dois temas. O conteúdo detalhado continua abaixo da abertura; no catálogo, os produtos mantêm as indicações de desenvolvimento.