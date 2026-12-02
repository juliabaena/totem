# Baixa uma foto leve de cada post do conteudo.js e cria o arquivo fotos.js.
# Assim o totem mostra imagens guardadas no próprio site em vez de abrir o Instagram/LinkedIn inteiro.
# Como usar: clique com o botão direito neste arquivo > "Executar com o PowerShell".
# Depois suba no GitHub a pasta "fotos" e o arquivo "fotos.js".

$ErrorActionPreference = 'Continue'
$ProgressPreference = 'SilentlyContinue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
Add-Type -AssemblyName System.Drawing

$raiz = if ($PSScriptRoot) { $PSScriptRoot } else { (Get-Location).Path }
$ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36'
$LARGURA = 1080   # largura máxima das fotos
$QUALIDADE = 80   # qualidade do JPG (0-100)

$texto = [IO.File]::ReadAllText((Join-Path $raiz 'conteudo.js'), [Text.Encoding]::UTF8)

# salva a imagem reduzida e comprimida
$jpg = [Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$par = New-Object Drawing.Imaging.EncoderParameters 1
$par.Param[0] = New-Object Drawing.Imaging.EncoderParameter ([Drawing.Imaging.Encoder]::Quality), ([long]$QUALIDADE)
function Save-Foto($bytes, $destino) {
  $ms = New-Object IO.MemoryStream (,$bytes)
  $img = [Drawing.Image]::FromStream($ms)
  $w = [Math]::Min($LARGURA, $img.Width); $h = [int]($img.Height * $w / $img.Width)
  $bmp = New-Object Drawing.Bitmap $w, $h
  $g = [Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = 'HighQualityBicubic'; $g.Clear([Drawing.Color]::White)
  $g.DrawImage($img, 0, 0, $w, $h)
  New-Item -ItemType Directory -Force (Split-Path $destino) | Out-Null
  $bmp.Save($destino, $jpg, $par)
  $g.Dispose(); $bmp.Dispose(); $img.Dispose(); $ms.Dispose()
}
function Get-Bytes($url) { (Invoke-WebRequest -UseBasicParsing -Uri $url -UserAgent $ua -TimeoutSec 30).Content }

$fotos = [ordered]@{}
$ok = 0; $falhas = @(); $logosFeitos = @{}

# cada marca: do  id: "x"  até o próximo  id: "
$blocos = [regex]::Matches($texto, '(?s)id:\s*"([\w-]+)"(.*?)(?=id:\s*"|\z)')
foreach ($b in $blocos) {
  $marca = $b.Groups[1].Value; $corpo = $b.Groups[2].Value
  $iIg = $corpo.IndexOf('instagram:'); $iLi = $corpo.IndexOf('linkedin:')
  $partes = @{}
  if ($iIg -ge 0) { $fim = if ($iLi -gt $iIg) { $iLi } else { $corpo.Length }; $partes['instagram'] = $corpo.Substring($iIg, $fim - $iIg) }
  if ($iLi -ge 0) { $fim = if ($iIg -gt $iLi) { $iIg } else { $corpo.Length }; $partes['linkedin'] = $corpo.Substring($iLi, $fim - $iLi) }

  # Instagram: o próprio Instagram entrega a foto do post em /media/
  if ($partes['instagram']) {
    foreach ($m in [regex]::Matches($partes['instagram'], 'instagram\.com/(?:[\w.]+/)?(?:p|reel|tv)/([\w-]+)')) {
      $code = $m.Groups[1].Value
      $rel = "fotos/$marca/instagram/$code.jpg"
      Write-Host "Instagram $marca $code ... " -NoNewline
      try {
        Save-Foto (Get-Bytes "https://www.instagram.com/p/$code/media/?size=l") (Join-Path $raiz $rel)
        $fotos[$code] = [ordered]@{ img = $rel }; $ok++; Write-Host 'ok'
      } catch { $falhas += "Instagram $code"; Write-Host "falhou ($($_.Exception.Message))" }
      Start-Sleep -Milliseconds 700
    }
  }

  # LinkedIn: lê a página pública do post (texto + primeira imagem)
  if ($partes['linkedin']) {
    foreach ($m in [regex]::Matches($partes['linkedin'], '(activity|share|ugcPost)[:\-](\d{15,22})')) {
      $tipo = $m.Groups[1].Value; $id = $m.Groups[2].Value
      Write-Host "LinkedIn $marca $id ... " -NoNewline
      try {
        $html = (Invoke-WebRequest -UseBasicParsing -Uri "https://www.linkedin.com/embed/feed/update/urn:li:${tipo}:$id" -UserAgent $ua -TimeoutSec 30).Content
        $info = [ordered]@{}
        $t = [regex]::Match($html, '(?s)embed-card__commentary"[^>]*>(.*?)</p>')
        if ($t.Success) {
          $s = $t.Groups[1].Value -replace '<br\s*/?>', "`n" -replace '<[^>]+>', ''
          $info.texto = ([Net.WebUtility]::HtmlDecode($s)).Trim()
        }
        # dados do cabeçalho e das reações, para o cartão ficar igual ao post no LinkedIn
        $n = [regex]::Match($html, '(?s)actor-name"[^>]*>\s*(.*?)\s*</a>')
        if ($n.Success) { $info.nome = [Net.WebUtility]::HtmlDecode(($n.Groups[1].Value -replace '<[^>]+>', '').Trim()) }
        $sg = [regex]::Match($html, '([\d.,]+[KkMm]?)\s+followers')
        if ($sg.Success) { $info.seguidores = $sg.Groups[1].Value -replace ',', '.' }
        $rc = [regex]::Match($html, 'data-num-reactions="(\d+)"'); if ($rc.Success) { $info.reacoes = [int]$rc.Groups[1].Value }
        $cm = [regex]::Match($html, 'data-num-comments="(\d+)"'); if ($cm.Success) { $info.comentarios = [int]$cm.Groups[1].Value }
        $tipos = @([regex]::Matches($html, 'data-reaction-type="(\w+)"') | ForEach-Object { $_.Groups[1].Value } | Select-Object -Unique)
        if ($tipos.Count) { $info.tipos = $tipos }
        $lg = [regex]::Match($html, 'https://media\.licdn\.com/dms/image/[^"]*company-logo[^"]*')
        if ($lg.Success) {
          $relLogo = "fotos/$marca/linkedin-logo.jpg"
          if (-not $logosFeitos[$marca]) { Save-Foto (Get-Bytes ([Net.WebUtility]::HtmlDecode($lg.Value))) (Join-Path $raiz $relLogo); $logosFeitos[$marca] = $true }
          $info.logo = $relLogo
        }
        $info.fotos = ([regex]::Matches($html, 'feed-images-content__list-item')).Count
        $img = $null
        foreach ($u in [regex]::Matches($html, 'https://media\.licdn\.com/dms/image/[^"&]+(?:&amp;[^"&]+)*')) {
          $v = [Net.WebUtility]::HtmlDecode($u.Value)
          if ($v -match 'feedshare|article|video|cover') { $img = $v; break }
        }
        if ($img) {
          $rel = "fotos/$marca/linkedin/$id.jpg"
          Save-Foto (Get-Bytes $img) (Join-Path $raiz $rel)
          $info.img = $rel
        }
        if ($info.Count) { $fotos[$id] = $info; $ok++; Write-Host 'ok' } else { $falhas += "LinkedIn $id"; Write-Host 'sem conteúdo' }
      } catch { $falhas += "LinkedIn $id"; Write-Host "falhou ($($_.Exception.Message))" }
      Start-Sleep -Milliseconds 700
    }
  }
}

$json = $fotos | ConvertTo-Json -Depth 4
$saida = "/* Gerado pelo atualizar-fotos.ps1 em $(Get-Date -Format 'dd/MM/yyyy HH:mm'). Não precisa editar. */`r`nwindow.FOTOS = $json;`r`n"
[IO.File]::WriteAllText((Join-Path $raiz 'fotos.js'), $saida, (New-Object Text.UTF8Encoding $false))

Write-Host ''
Write-Host "Pronto: $ok posts com foto." -ForegroundColor Green
if ($falhas.Count) { Write-Host ("Sem foto (vão abrir do jeito antigo): " + ($falhas -join ', ')) -ForegroundColor Yellow }
Write-Host 'Agora suba no GitHub a pasta "fotos" e o arquivo "fotos.js".'
if ($Host.Name -eq 'ConsoleHost' -and -not $env:TOTEM_SEM_PAUSA) { Read-Host 'Aperte Enter para fechar' | Out-Null }
