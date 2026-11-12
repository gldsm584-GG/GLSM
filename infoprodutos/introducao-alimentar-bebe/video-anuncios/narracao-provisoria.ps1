# Narração PROVISÓRIA dos 3 vídeos com a voz "Microsoft Maria" do Windows, só para acertar o tempo das cenas e da legenda.
# Antes de anunciar, trocar pela voz do Gustavo (ou ElevenLabs) e refazer os tempos com o Whisper.
# Gera public/audio/<id>.wav e src/narracao/<id>.json (palavras com início e fim, no formato do Whisper).
# Uso: powershell -ExecutionPolicy Bypass -File narracao-provisoria.ps1 [-Rate 1]
param([int]$Rate = 1)
$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Speech
Add-Type -ReferencedAssemblies System.Speech -TypeDefinition @"
using System; using System.Collections.Generic; using System.Speech.Synthesis;
public class Narrador {
  public static List<string> Falar(string texto, string wav, int rate) {
    var s = new SpeechSynthesizer(); s.SelectVoice("Microsoft Maria Desktop"); s.Rate = rate;
    var lista = new List<string>();
    s.SpeakProgress += (o, e) => lista.Add(e.AudioPosition.TotalMilliseconds.ToString(System.Globalization.CultureInfo.InvariantCulture) + "|" + e.CharacterPosition + "|" + e.Text);
    // 16 kHz: com o formato padrão (22 kHz) a posição das palavras vem na escala de 16 kHz e não bate com o áudio
    s.SetOutputToWaveFile(wav, new System.Speech.AudioFormat.SpeechAudioFormatInfo(16000, System.Speech.AudioFormat.AudioBitsPerSample.Sixteen, System.Speech.AudioFormat.AudioChannel.Mono));
    s.Speak(texto); s.SetOutputToNull(); s.Dispose();
    return lista;
  }
}
"@
$aqui = $PSScriptRoot
$roteiros = Get-Content -Raw -Encoding UTF8 (Join-Path $aqui "roteiros.json") | ConvertFrom-Json
New-Item -ItemType Directory -Force (Join-Path $aqui "src\narracao") | Out-Null
foreach ($r in $roteiros) {
  $wav = Join-Path $aqui ("public\audio\" + $r.id + ".wav")
  $marcas = [Narrador]::Falar($r.texto, $wav, $Rate)
  # duração pelo cabeçalho do WAV (bytes por segundo no byte 28, tamanho dos dados no fim do cabeçalho)
  $b = [IO.File]::ReadAllBytes($wav)
  $porSeg = [BitConverter]::ToInt32($b, 28)
  $dados = $b.Length - 44; for ($k = 12; $k -lt 200; $k++) { if ([Text.Encoding]::ASCII.GetString($b, $k, 4) -eq "data") { $dados = [BitConverter]::ToInt32($b, $k + 4); break } }
  $dur = $dados / $porSeg
  # números geram duas marcas na mesma posição do texto: fica só a primeira
  $vistos = @{}; $marcas = @($marcas | Where-Object { $c = $_.Split("|")[1]; if ($vistos.ContainsKey($c)) { $false } else { $vistos[$c] = 1; $true } })
  # Cada marca cobre o trecho do roteiro até a próxima marca. A voz junta número e palavra ("6 meses" vira uma
  # marca só), então o trecho pode ter mais de uma palavra: o tempo é dividido entre elas pelo tamanho.
  $inv = [Globalization.CultureInfo]::InvariantCulture
  $palavras = @()
  for ($i = 0; $i -lt $marcas.Count; $i++) {
    $p = $marcas[$i].Split("|", 3)
    $ini = [double]::Parse($p[0], $inv) / 1000
    $fim = if ($i + 1 -lt $marcas.Count) { [double]::Parse($marcas[$i + 1].Split("|")[0], $inv) / 1000 } else { $dur }
    $pos = [int]$p[1]
    $ate = if ($i + 1 -lt $marcas.Count) { [int]$marcas[$i + 1].Split("|")[1] } else { $r.texto.Length }
    $toks = @($r.texto.Substring($pos, $ate - $pos).Trim() -split "\s+" | Where-Object { $_ })
    $soma = ($toks | Measure-Object -Property Length -Sum).Sum
    $t0 = $ini
    foreach ($tok in $toks) {
      $t1 = $t0 + ($fim - $ini) * $tok.Length / $soma
      $palavras += [ordered]@{ start = [math]::Round($t0, 3); end = [math]::Round($t1, 3); word = " " + $tok }
      $t0 = $t1
    }
  }
  $json = [ordered]@{ duracao = [math]::Round($dur, 3); segments = @([ordered]@{ words = $palavras }) } | ConvertTo-Json -Depth 6
  [IO.File]::WriteAllText((Join-Path $aqui ("src\narracao\" + $r.id + ".json")), $json, (New-Object Text.UTF8Encoding $false))
  "{0}: {1:N1} s, {2} palavras" -f $r.id, $dur, $palavras.Count
}
