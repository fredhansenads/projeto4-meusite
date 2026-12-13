# Preparação da publicação — SANTUS

Etapa 30, preparada em 13 de dezembro de 2026. O pacote é local; nada foi enviado à hospedagem.

## Ambiente informado pelo autor

- Domínio contratado: `santustech.com.br`.
- Hospedagem: Locaweb, plataforma Linux.
- Correção informada pelo autor na etapa 31: os sistemas existentes estão na VPS. O autor informa que ainda não publicou nada na Hospedagem de Sites. Preservar a VPS e os apontamentos dos subdomínios.
- Após acessar o WebFTP e mostrar a raiz da conta, o autor abriu `public_html` e confirmou que ela está vazia. Não havia conteúdo informado nessa pasta para copiar antes do envio.
- O conteúdo atual do domínio principal, o apontamento DNS e o HTTPS ainda não foram conferidos.

## Como gerar o pacote

No terminal PowerShell, dentro da pasta do projeto:

```powershell
.\gerar-pacote.ps1
```

O script recria `publicacao/santus-site.zip` com os arquivos atuais. Gere novamente após qualquer alteração no HTML, CSS ou JavaScript. O ZIP contém uma cópia do site no momento da geração; ele não se atualiza sozinho.

O script usa uma lista explícita de 11 arquivos. Se acrescentarmos imagens ou outros recursos, também precisaremos incluí-los nessa lista. Documentos de estudo, histórico Git e o próprio script ficam fora do pacote. A pasta `publicacao/` é ignorada pelo Git por conter arquivos gerados.

Estrutura dentro do ZIP:

```text
index.html
empresa.html
produtos.html
servicos.html
contato.html
santus-escola.html
santus-caixa.html
santus-gestao.html
santus-relacionamento.html
css/
  estilos.css
js/
  menu.js
```

O `index.html` está diretamente na raiz do ZIP. Para publicar, extraia o pacote localmente e envie esses arquivos e pastas ao diretório correto. Apenas colocar o ZIP no servidor não publica as páginas.

## Preparação do envio — próxima etapa

1. Resolver o acesso FTP à Hospedagem de Sites e identificar a pasta vinculada a `santustech.com.br`. Os sistemas atuais estão na VPS, conforme correção do autor; conferir os apontamentos existentes antes de qualquer futura alteração de DNS.
2. Conferir se há arquivos ou configurações padrão no destino e fazer cópia de segurança do que precisar ser substituído. O autor informou não ter publicado sites nessa hospedagem; o conteúdo FTP ainda não foi inspecionado.
3. Escolher o acesso disponível para transferência. O login será feito pelo autor, sem registrar senhas neste projeto.
4. Depois da aprovação da próxima etapa, enviar somente o conteúdo do pacote ao destino confirmado, preservando os sistemas da VPS e seus apontamentos. Não limpar a pasta inteira nem remover arquivos desconhecidos.
5. Conferir a página inicial, produtos, links de contato, CSS, JavaScript e HTTPS no domínio publicado. Conferir também se os subdomínios continuam funcionando.

## Orientações da Locaweb

A documentação da Locaweb indica `public_html` como pasta principal da hospedagem Linux. Isso é uma referência geral: a pasta deste domínio deve ser confirmada no painel, sem confundir a Hospedagem de Sites com a VPS utilizada pelos sistemas existentes. [Orientação sobre transferência de arquivos](https://www.locaweb.com.br/ajuda/wiki/como-usar-o-filezilla-hospedagem-de-sites/).

O painel também oferece WebFTP em **Arquivos e FTP**, para gerenciar os arquivos pelo navegador. [Orientação de acesso ao WebFTP](https://www.locaweb.com.br/ajuda/wiki/como-acessar-o-webftp-hospedagem-de-sites/).

## Situação

- Preparação local concluída.
- Conteúdo do pacote conferido contra os arquivos de origem.
- Etapas 30 e 31 aprovadas. Etapa 32 autorizada e em andamento: pacote extraído em `publicacao/site`, com 11 arquivos conferidos. O envio pelo WebFTP e a verificação do site remoto ainda estão pendentes.
- Nenhum arquivo remoto ou configuração de domínio foi alterado nesta etapa.
Durante o diagnóstico do login, foi orientado o teste com host alternativo conforme a [documentação de acesso FTP](https://www.locaweb.com.br/ajuda/wiki/como-ver-os-dados-de-acesso-ao-ftp-hospedagem-de-sites/). O autor conseguiu acessar depois; a causa e a solução específica do erro anterior não foram informadas.

## Etapa 32 — arquivos extraídos para envio

A pasta local `publicacao/site` contém os nove HTMLs e as pastas `css` e `js`, extraídos e comparados com os arquivos de origem. Enviar o conteúdo dessa pasta para `public_html`. O resultado esperado inclui `public_html/index.html`, `public_html/css/estilos.css` e `public_html/js/menu.js`.

A pasta local `site` serve apenas para organizar a extração. O destino remoto deve receber seu conteúdo diretamente, sem acrescentar uma pasta intermediária. O ZIP fica no computador.

Como o controle automatizado do navegador apresentou erro de diretório, o autor fará essa transferência no WebFTP já conectado. Depois, conferir a listagem e testar o domínio temporário exibido no painel: `santustech1.hospedagemdesites.ws`. O painel também mostrou o endereço SSL compartilhado `https://santustech1.websiteseguro.com`.

A transferência e os testes remotos ainda não foram confirmados. Os dados e apontamentos da VPS permanecem fora do escopo desta etapa.