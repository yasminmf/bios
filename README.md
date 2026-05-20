# ASCII BIOS Image Converter

Conversor local de imagens PNG/JPEG para arte ASCII renderizada em canvas, com interface inspirada em BIOS e Windows 95, agora com painel reorganizado em blocos ao estilo de ferramentas como o Asciikit da Artkit.

## Como abrir

Abra `index.html` diretamente no navegador ou rode um servidor local dentro desta pasta:

```bash
python3 -m http.server 4173
```

Depois acesse `http://localhost:4173`.

Para usar webcam, prefira `http://localhost:4173`, porque muitos navegadores bloqueiam câmera em páginas abertas como arquivo local.

## Recursos

- Entrada PNG e JPEG.
- Compatível com desktop e mobile (Android/iOS) via navegador.
- Seleção de imagens da galeria do celular (input `image/*`).
- Controle de complexidade por largura em células ASCII.
- Ajustes de tamanho de símbolo, contraste, brilho e gama.
- Controles de tipografia: família da fonte, escala, espaçamento de caracteres e altura da linha.
- Painel de sequência de caracteres com preset base, edição manual e mapa de caracteres.
- Controles de composição: inverter tons, sobrepor original, opacidade da sobreposição e desfoque.
- Modos de cor: cores da imagem, fósforo monocromático, paleta limitada e luminância invertida.
- Escolha dos símbolos por caixa de texto ou mapa de caracteres.
- Preset binário `0/1` para imagens e vídeo com estética de arte binária.
- Presets de estilo: Terminal, Matrix, CRT Amber, Cyberpunk, Xerox, Blue Screen e Binary Ghost.
- Preset `RETROMAN` com geração de um clique inspirada no RetroMan da Artkit.
- Paleta em gradiente de três tons para sombras, meios tons e luzes.
- Presets extras de caracteres: blocos, braille, hexadecimal, código, denso e pontos.
- Prévia como imagem renderizada ou texto copiável.
- Comparador antes/depois com slider.
- Overlay CRT/HUD retrô com telemetria da renderização.
- Webcam em tempo real com imagem real na telinha auxiliar e ASCII em destaque.
- Busca de câmeras disponíveis, seleção do dispositivo e atualização quando o sistema muda.
- Seletor de lente preferida para mobile (frontal/traseira) quando não houver `deviceId` específico.
- Modo Matrix com caracteres dinâmicos durante vídeo ao vivo.
- Glitches opcionais: chuva binária no fundo, deslocamento cromático e scanlines corrompidas.
- Timeline de glitches para pulsos automáticos no vídeo.
- Preview ao vivo otimizado com detalhe de vídeo separado da exportação, cache de caracteres e glitches em baixa resolução.
- Pipeline de nitidez para imagens mais reconhecíveis, com realce de bordas e dithering configurável.
- Algoritmos de dithering retrô: Bayer, Floyd-Steinberg, Atkinson e Blue noise.
- Textura de ruído retrô injetada direto no canvas para dar acabamento pixelado mais sujo e nostálgico.
- Alternância de detecção de borda para enfatizar leitura ou suavizar a conversão.
- Captura de foto da arte ASCII e gravação de vídeos curtos em WebM/MP4 quando suportado pelo navegador.
- Modo tela cheia para a prévia ASCII, com miniatura da imagem original no canto inferior esquerdo.
- Fullscreen com fallback WebKit para Safari iOS.
- Modo pôster para exportar com moldura, título, timestamp e metadados.
- Galeria local da sessão com miniaturas das últimas capturas/exportações.
- Exportação PNG com fundo transparente opcional.
- Exportação JPEG com controle de qualidade.
- Exportação em escala alta e metadados de DPI entre 72 e 300.

## Uso da webcam

1. Clique em `BUSCAR CAMERAS` e autorize o navegador.
2. Escolha a câmera no seletor.
3. Clique em `ABRIR WEBCAM`.
4. Troque a câmera no seletor para reiniciar o vídeo com outro dispositivo.
