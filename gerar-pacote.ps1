# Gera um ZIP local; este script nao envia arquivos para a hospedagem.
$ErrorActionPreference = 'Stop'

# Lista explicita dos arquivos que fazem parte do site publicado.
$arquivos = @(
  'index.html'
  'empresa.html'
  'produtos.html'
  'servicos.html'
  'contato.html'
  'santus-escola.html'
  'santus-caixa.html'
  'santus-gestao.html'
  'santus-relacionamento.html'
  'css/estilos.css'
  'js/menu.js'
  'js/tema.js'
)

# PSScriptRoot e a pasta onde este script esta salvo.
foreach ($arquivo in $arquivos) {
  $origem = Join-Path $PSScriptRoot $arquivo
  if (-not (Test-Path -LiteralPath $origem -PathType Leaf)) {
    throw "Arquivo necessario ausente: $arquivo"
  }
}

$pastaSaida = Join-Path $PSScriptRoot 'publicacao'
[System.IO.Directory]::CreateDirectory($pastaSaida) | Out-Null
$caminhoZip = Join-Path $pastaSaida 'santus-site.zip'

Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

# Cada execucao recria apenas o pacote local gerado por este script.
$fluxo = [System.IO.File]::Open($caminhoZip, [System.IO.FileMode]::Create)
try {
  $zip = [System.IO.Compression.ZipArchive]::new(
    $fluxo, [System.IO.Compression.ZipArchiveMode]::Create, $true
  )
  try {
    foreach ($arquivo in $arquivos) {
      $origem = Join-Path $PSScriptRoot $arquivo
      [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
        $zip, $origem, $arquivo, [System.IO.Compression.CompressionLevel]::Optimal
      ) | Out-Null
    }
  } finally {
    $zip.Dispose()
  }
} finally {
  $fluxo.Dispose()
}

Write-Output "Pacote criado: $caminhoZip"
Write-Output "Arquivos incluidos: $($arquivos.Count)"