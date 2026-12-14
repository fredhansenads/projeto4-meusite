# Preparação da publicação — SANTUS

Preparação iniciada na etapa 30. A primeira versão foi enviada pelo autor na etapa 32 e conferida remotamente. Na etapa 33, o autor solicitou um novo visual local; essa renovação aguarda aprovação antes do reenvio.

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

O script usa uma lista explícita de 12 arquivos desde a inclusão de `js/tema.js` no complemento da etapa 33. O pacote deve ser regenerado após aprovação para receber o novo visual e os temas. Se acrescentarmos imagens ou outros recursos, também precisaremos incluí-los nessa lista. Documentos de estudo, histórico Git e o próprio script ficam fora do pacote. A pasta `publicacao/` é ignorada pelo Git por conter arquivos gerados.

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
  tema.js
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
- A versão anterior foi enviada pelo autor à pasta correta e teve os 11 arquivos conferidos remotamente (HTTP 200 e conteúdo idêntico ao pacote). A renovação visual da etapa 33 está apenas nos arquivos locais, aguardando aprovação.
- Nenhuma alteração remota foi realizada pelo assistente durante a renovação visual. DNS e VPS permanecem preservados.
Durante o diagnóstico do login, foi orientado o teste com host alternativo conforme a [documentação de acesso FTP](https://www.locaweb.com.br/ajuda/wiki/como-ver-os-dados-de-acesso-ao-ftp-hospedagem-de-sites/). O autor conseguiu acessar depois; a causa e a solução específica do erro anterior não foram informadas.

## Etapa 32 — arquivos extraídos para envio

A pasta local `publicacao/site` contém os nove HTMLs e as pastas `css` e `js`, extraídos e comparados com os arquivos de origem. Enviar o conteúdo dessa pasta para `public_html`. O resultado esperado inclui `public_html/index.html`, `public_html/css/estilos.css` e `public_html/js/menu.js`.

A pasta local `site` serve apenas para organizar a extração. O destino remoto deve receber seu conteúdo diretamente, sem acrescentar uma pasta intermediária. O ZIP fica no computador.

O autor realizou a primeira transferência pelo WebFTP. A listagem final mostrou os nove HTMLs e as pastas `css` e `js` diretamente em `public_html`. O assistente confirmou resposta HTTP 200 em `http://santustech1.hospedagemdesites.ws/` e `https://santustech1.websiteseguro.com/`, além da igualdade dos 11 recursos com o pacote da primeira versão.

A primeira transferência foi conferida. A versão renovada da etapa 33 aguarda aprovação local antes de reenvio. Os dados e apontamentos da VPS permanecem fora do escopo dessa renovação.
## Novo visual da etapa 33

O ZIP e a pasta extraída serão atualizados após a aprovação do novo visual. Para avaliar esta versão, abra o index.html da raiz do projeto. Não use a pasta publicacao/site para avaliar o redesign enquanto ela contiver o pacote anterior.

## Inclusão do seletor de tema

O gerador foi atualizado para incluir `js/tema.js`: nove HTMLs, um CSS e dois scripts, totalizando 12 arquivos. Após a aprovação, regenerar o ZIP e a pasta de envio. Ao reenviar, conferir também `public_html/js/tema.js`. Os registros de 11 arquivos acima descrevem a primeira versão já enviada, anterior ao redesign e ao seletor de tema.

Para conferir a persistência entre páginas, use o site servido por HTTP/HTTPS: o teste automatizado utilizou um servidor local temporário. Ao abrir arquivos diretamente com `file:`, o armazenamento pode ser tratado de forma diferente pelo navegador.
A padronização das aberturas de Empresa, Produtos, Serviços e Contato também integra a etapa 33 local. Após aprovação, regenerar o pacote para incluir os quatro HTMLs atualizados; o total permanece em 12 arquivos.
