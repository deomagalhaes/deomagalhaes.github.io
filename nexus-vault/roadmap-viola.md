# Roadmap & Diário de Engenharia — Plataforma Viola Caipira & Violão (/viola/index.html)

Este documento registra o backlog de projetos, histórico de implementações e metas do **Engenheiro Autônomo da Plataforma Independente de Viola Caipira & Violão** (`/viola/index.html`).

> [!IMPORTANT]
> **Superfície Canônica de Destino:** Todas as implementações de interface, novos recursos musicais e melhorias técnicas atuam exclusivamente na página dedicada `/viola/index.html` (e no motor modular `nexus-vault/js/tab-viola.js`), sem atuar nem interferir na antiga Aba 3 de `nexus-vault/index.html`. Toda entrega deve ser validada no layout de 5 estações e modo foco da nova página.

---

## 🎯 Projeto Prioritário Atual: Fase 39 — Conversor Inteligente de Afinações Cruzadas (Cross-Tuning Tab & Melody Converter)

- **Status:** ⏳ Próximo na esteira diária
- **Objetivos Técnicos:**
  1. Motor de otimização biomecânica (programação dinâmica / *Viterbi* de menor abertura de mão) convertendo qualquer tablatura, ponteio ou ideia transcrita (**F7**, **F34**, **F37**, **F38**) entre *Cebolão em Mi*, *Cebolão em Ré*, *Rio Abaixo (Sol)*, *Boiadeira*, *Rio Acima*, *Meia-Guitarra*, *São Lourenço*, *Cana-Verde* e *Violão 6 Cordas*.
  2. Comparativo visual lado a lado (Tab Origem × Tab Destino) com métricas de ergonomia (*stretch* máximo, cordas soltas ganhas, alcance de casas e alertas de notas fora da tessitura), braço SVG dual (**Canhoto/Destro**) e audição A/B Web Audio API.
  3. Pontes diretas em 1 clique para **Editor de Tablaturas (F7)**, **Exportador `.MID`/`.MusicXML` (F36)** e **Leitor `.MusicXML` (F37)**, integrado às 5 Estações em Modo Foco.
---

## 📋 Backlog de Inovações Futuras (Projetos Proativos)

O agente autônomo selecionará diariamente o próximo projeto prioritário desta lista:

1. **[x] Módulo de Ritmos Tradicionais Caipiras no Metrônomo:**
   - Adicionados padrões percussivos e de palhetada com áudio sintetizado para: *Cururu*, *Pagode de Viola*, *Cateretê*, *Guarânia*, *Toada* e *Querência*.
2. **[x] Dicionário e Buscador Reverso de Acordes (Canhoto & Destro):**
   - Motor de dedução harmônica algorítmica a partir de digitações livres nas casas ou no braço SVG, identificação de inversões, funções modais caipiras, dedilhado Web Audio e presets curados.
3. **[x] Treinador Auditivo de Afinação e Pares Oitavados (Acoustic Beats Ear Trainer):**
   - Módulo completo de treino perceptivo com simulação física de batimentos acústicos, teste cego em 4 níveis de dificuldade, simulador de cravelha manual em cents, osciloscópio de envoltória em Canvas e patentes de violeiro (Iniciante até Tião Carreiro).
4. **[x] Biblioteca Expandida de Ponteios & Solos Canônicos de Viola Caipira (Fase 6 Concluída):**
   - Mapeamento e reprodução passo a passo de 10 clássicos em terças e sextas com visualização sincronizada no braço SVG, tablatura digital interativa com dedilhado de mão direita e controle de andamento didático.
5. **[x] Gerador / Editor e Exportador de Tablaturas e Cifras Caipiras (Fase 7 Concluída):**
   - Motor completo de criação, edição e composição de tablaturas para Viola Caipira (5 pares) e Violão (6 cordas), integração bidirecional com o braço SVG, técnicas caipiras em 1 clique (Tap, Rasq, Terças e Sextas), reprodutor Web Audio, exportação multiformato (ASCII formatado e Canvas HD PNG / Impressão PDF) e persistência de múltiplos projetos no cofre.
6. **[x] Treinador de Escalas Modais Caipiras (Modo Lídio, Mixolídio, Dórico & Nordestino na Viola e Violão) (Fase 8 Concluída):**
   - Mapeamento sonoro e visual completo dos modos litúrgicos e folclóricos do sertão brasileiro ao longo de todo o braço SVG, diferenciação cromática de notas características, 5 exercícios guiados por modo, sequenciador Web Audio API e filtros de região do braço.
7. **[x] Analisador de Tensão e Calibre de Cordas (String Tension & Action Calculator) (Fase 9 Concluída):**
   - Cálculo de tensão mecânica em kgf por par para cordas de aço e nylon em afinações Cebolão, Rio Abaixo, Boiadeira e Violão com alertas de fadiga do tampo, simulação de ação no 1º e 12º traste e regulagem em osso para Canhoto e Destro.
8. **[x] Módulo de Afinações Históricas & Regionais Raras (Meia-Guitarra, Rio Acima, São Lourenço, Cana-Verde) (Fase 10 Concluída):**
   - Expansão lutherística com temperamentos e afinações do folclore do Vale do Jequitinhonha, cerrado mineiro e sertão baiano, compêndio etnomusicológico, áudio de licks e acordes abertos, assistente de reafinação guiada e projeção no braço SVG.
9. **[x] Gerador de Modulações & Preparação Harmônica Caipira (Fase 11 Concluída):**
   - Laboratório analítico e prático de transição tonal com 15 fórmulas canônicas (Dominantes Secundárias V7/X, Diminutos de Passagem ♯IV°, ♯I°, ♯II°, Empréstimo Modal ♭VI, ♭VII, iv e Subidas de Tom), simulador de pestanas móveis do estradão, calculadora de pontes harmônicas livres e sequenciador Web Audio API com sincronização no braço SVG canhoto/destro.
10. **[x] Dicionário de Licks & Frases de Resposta de Folia de Reis (Fase 12 Concluída):**
    - Mapeamento sistemático de toques litúrgicos de devoção aos Três Santos Reis (Minas Gerais, Goiás e Vale do Paraíba), diálogos em terças e sextas entre Mestre e Contra-Mestre, contracantos de turina, batidas no tampo [TAP] e abafamentos [CHOCK], sequenciador Web Audio com filtro de voz e clonagem em 1 clique para o Editor de Tablaturas.
11. **[x] Simulador de Capotraste & Transposição Inteligente para Duplas (Fase 13 Concluída):**
    - Matriz de tessitura vocal caipira (1ª e 2ª voz), posicionamento paramétrico de braçadeira móvel da 1ª à 9ª casa no braço SVG canhoto/destro com zona inativa sombreada, equivalência harmônica Viola (Cebolão) ⟷ Violão, sintetizador multitrack com formantes vocais e exportação em 1 clique para o Editor de Tablaturas.
12. **[x] Reconhecedor Auditivo Polifônico de Acordes por Microfone (Fase 14 Concluída):**
    - Processamento de sinal com FFT e autocorrelação (YIN) para detecção de notas e digitações reais captadas ao vivo pelo microfone do violeiro com feedback imediato no braço SVG, desvio em cents por ordem e diagnóstico postural.
13. **[x] Gerador de Arranjos Polifônicos & Contraponto Caipira a Duas Violas (Fase 15 Concluída):**
    - Geração algorítmica de duetos contrapontísticos com separação estéreo binaural real (pan 1ª viola -50% e 2ª viola +50%), condução de vozes em movimento contrário, oblíquo e antifonia, algoritmo anti-choque de oitavadas e exportação para tablatura.
14. **[x] Simulador Acústico de Madeiras & Ressonâncias Lutherísticas de Chladni (Fase 16 Concluída):**
    - Física e propriedades acústicas de tampos (Spruce/Abeto, Cedro Canadense, Pinho Brasileiro/Araucária, Engelmann) e fundos/laterais (Jacarandá da Bahia, Caviúna Paulista, Mogno, Imbuia, Maple). Simulação gráfica interativa de padrões nodais de Chladni com 1400 partículas em Canvas 2D, síntese Web Audio API (Tap Tone, Arpejo Cebolão, Rasqueado e Comparador A/B), laudo lutherístico com 4 medidores analíticos e integração com o braço SVG virtual no modo `displayMode: 'TONEWOOD'` com nós harmônicos naturais.
15. **[x] Treinador de Solfejo & Ditado Melódico Caipira (Fase 17 Concluída):**
    - Percepção intervalar das modas de viola e treino auditivo de intervalos típicos (terças maiores/menores, sextas caipiras, quartas aumentadas de folia, quintas de bordão e oitavas). Síntese vocal de solfejo com formantes acústicos (F1/F2) e vibrato natural caipira, estúdio de ditado melódico com 10 clássicos (Chico Mineiro, Menino da Porteira, Pagode em Brasília, etc.) e gerador procedural. Entrada dupla interativa via braço virtual SVG e teclado de solfejo de 12 notas, gamificação com 4 patentes de violeiro (Iniciante da Roça até Mestre Tião Carreiro) e persistência total no Vault.
16. **[x] Gerador de Introduções Clássicas em Pagode de Viola (Fase 18 Concluída):**
    - Motor algorítmico de licks em semicolcheias com repique, contratempos e batidas de tampo.
17. **[x] Afinador Estroboscópico de Alta Precisão com Análise de Harmônicos Superiores (Fase 19 Concluída):**
    - Visualizador circular estroboscópico em Canvas 2D com 4 anéis concêntricos (1x a 8x), análise espectral FFT de 8 harmônicos com estimativa do coeficiente de inarmonicidade *B*, temperamentos caipiras (Igual, Cebolão Doce e Justa Pura) e calculadora de compensação milimétrica de rastilho/pestana para 12ª e 19ª casas (Canhoto e Destro).
18. **[x] Simulador de Captação Acústica, Microfonia & Equalização Paramétrica de Palco (Fase 20 Concluída):**
    - Modelagem de blend piezo/condensador com atraso acústico de 0.42 ms e inversão de fase 0°/180°, filtro notch anti-microfonia (60–250 Hz) com Auto-Notch, equalizador paramétrico interativo de 5 bandas (`BiquadFilterNode`) com nós arrastáveis e espectro FFT em Canvas 2D, limiter de segurança e 6 presets de palco/estúdio compatíveis com Canhoto e Destro.
19. **[x] Estúdio de Improviso Modal, Backing Tracks Caipiras & Looper Polifônico de 4 Pistas (Fase 21 Concluída):**
    - Looper multipista Web Audio API de 4 pistas sincronizado ao Lookahead Scheduler (quantização 1/4, 1/8, 1/16 e livre, contagem de entrada, overdubbing em camadas com undo seletivo, mute/solo, volume e balanço estéreo), 5 bases harmônicas caipiras em síntese de 3 stems (Violão + Viola + Caixa/Tampo) e guia visual dinâmico no braço SVG (Canhoto/Destro) alternando modos e escalas duadas por acorde em tempo real.
20. **[x] Laboratório de Técnicas Expressivas Caipiras (Ligados, Arrastes/Slides, Harmônicos Artificiais & Biomecânica de Mão) (Fase 22 Concluída):**
    - Síntese física Web Audio API pura para *hammer-on*, *pull-off*, *slide* contínuo (`exponentialRampToValueAtTime`), *trinado*, *harmônico artificial (+12)* e *palm mute*, 8 exercícios progressivos cronometrados com metrônomo Lookahead e aceleração progressiva, projeção vetorial animada em 60 FPS no braço SVG (Canhoto/Destro), bancada Sandbox + diagrama biomecânico SVG e exportação em 1 clique para o Editor de Tablaturas.
21. **[x] Estúdio de Rasqueados, Repiques & Levadas Regionais (Síntese Direcional de Dedilhados & Captura Rítmica) (Fase 23 Concluída):**
    - Síntese multi-cordas direcional (`p-i-m-a`) com micro-latência paramétrica, repique de bordão (`p⇄`), estalo de caixa e abafamento seco (`CHOCK`) para *Pagode*, *Cururu*, *Cana-Verde*, *Guarânia*, *Chamamé* e *Catira*; sequenciador editável de sub-pulsos, trajetória vetorial animada em 60 FPS no braço SVG (Canhoto/Destro), analisador acústico RMS via microfone (+ simulador) e exportação direta para Tablaturas e Looper 4P.
22. **[x] Estúdio de Baixarias, Caminhos de Baixo & Condução Contrapontística (Viola & Violão) (Fase 24 Concluída):**
    - Aproximações cromáticas e inversões de bordão entre acordes, síntese Web Audio diferenciada (bordão/cantadeira) no braço SVG (Canhoto/Destro) e exportação para Tablaturas e Looper (Pista 3).
23. **[x] Arpejos, Dedilhados Clássicos (P-I-M-A) & Treinador de Independência de Polegar (Viola & Violão) (Fase 25 Concluída):**
    - Padrões arpejados com independência dinâmica de polegar (`p`) vs dedos (`i-m-a`), realce de melodia oculta, aceleração progressiva, projeção animada no braço SVG (Canhoto/Destro) e exportação para Tablaturas e Looper 4 Pistas.
24. **[x] Laboratório de Leitura Rítmica, Partitura ↔ Tablatura & Compassos Compostos (6/8, 9/8, 12/8 e Hemiolas) (Fase 26 Concluída):**
    - Renderização vetorial sincronizada partitura oitavada (`8`) + tablatura numérica em 2/4, 3/4, 4/4, 6/8, 9/8 e 12/8 com hemiola caipira, gerador procedural à primeira vista, ditado rítmico por toque/teclado/microfone RMS e conversão bidirecional com o Editor de Tablaturas.
25. **[x] Caderno de Cifras, Setlist & Teleprompter de Palco com Transposição Instantânea (Fase 27 Concluída):**
    - Repertório organizado em setlists de apresentação com busca, tags de tom/ritmo, importação/exportação JSON e `.TXT`, conversor de cifra colada para ChordPro, rolagem automática calibrada por BPM, atalhos de pedal/teclado, diagramas SVG instantâneos em Cebolão Mi/Ré e Violão (Canhoto/Destro) e modo alto contraste OLED de palco.
26. **[x] Analisador de Acordes & Harmonia Funcional de Cifras / Progressões Livres (Fase 28 Concluída):**
    - Parser textual (progressões livres, ChordPro e cifras empilhadas com importação direta do Caderno de Cifras), detecção automática entre 24 tonalidades, identificação de dominantes secundárias (`V7/X`, `iiø/v`), empréstimo modal (`♭VI`, `♭VII`, `iv`, `II` lídio, `IV7` dórico), diminutos de passagem (`♯I°`, `♯II°`, `♯IV°`) e substituições tritonais (`subV7/X`), sugestões de escalas/duadas em 3ªs e 6ªs, mapa SVG de tensão/resolução e exportação para Looper 4 Pistas e Baixarias.
27. **[x] Laboratório de Reharmonização Caipira & Substituições Criativas (Smart Reharm) (Fase 29 Concluída):**
    - Geração algorítmica de reharmonizações (*Moda de Raiz*, *Seresta/Choro*, *Modal/Lídio–Mixolídio* e *Sofisticado/II–V/SubV7*), comparador A/B lado a lado com Web Audio API pura, curva dual de tensão A × B, destaque de trítono e baixo cromático no braço SVG (Canhoto/Destro) e exportação direta para Caderno de Cifras (Fase 27), Baixarias (Fase 24) e Looper 4 Pistas (Fase 21).
28. **[x] Treinador de Repertório por Memória, Repetição Espaçada & Diário de Estudo (Practice Tracker) (Fase 30 Concluída):**
    - Revisão espaçada (SM-2) unificando Cifras (F27), Ponteios (F6), Pagodes (F18), Técnicas Expressivas (F22) e itens personalizados; cronômetro por 4 blocos diários, checklist postural Canhoto/Destro, curvas SVG semanais e de BPM, heatmap 28 dias, 6 badges e exportação/importação `.JSON` / resumo `.TXT`.
29. **[x] Gerador de Apostilas, Cartões de Acordes & Método Imprimível (Chord Sheet & Method Builder) (Fase 31 Concluída):**
    - Compositor editorial A4 modular com 6 tipos de blocos, 3 temas de papel (*Editorial*, *P&B Fotocópia* e *Sépia*), diagramas SVG e Canvas 2D HD PNG espelhados nativamente para Canhoto/Destro, áudio Web Audio API por clique, impressão limpa (`@media print`), exportação `.MD`/`.JSON` e importadores em 1 clique do Caderno (F27), Fila SM-2 (F30), Smart Reharm (F29) e Tablaturas (F7).
30. **[x] Estúdio de Gravação Offline, Mixer Master & Exportação `.WAV` (Stem Renderer) (Fase 32 Concluída):**
    - Renderização `OfflineAudioContext` em 2 estágios (stems dry em cache + barramento master rápido) para exportação estéreo PCM 16/24-bit (`44.1`/`48 kHz`) `.WAV` e pacote `.ZIP` (CRC32 STORE puro) de Looper 4P, Smart Reharm, Baixarias e Arpejos P-I-M-A, com EQ 3 bandas, reverb convolutivo IR (4 salas), compressor, limiter `−1.0 dBTP`, Waveform/VU Canvas 2D e presets locais.
31. **[x] Sequenciador Multi-Cenas & Arranjador Completo de Modas (Song Arranger) (Fase 33 Concluída):**
    - Linha do tempo multi-seções (*Intro*, *Estrofe A*, *Refrão B*, *Ponte/Solo*, *Final*) com voltas **1ª/2ª vez**, transições (*Corte*, *Tampo/Repique*, *Caminhada de Baixo*, *Swell*), 5 camadas integradas (Rasqueado F23, Arpejo P-I-M-A F25, Baixarias F24, Smart Reharm F29 e Looper 4P F21), reprodução Web Audio sincronizada ao braço SVG (**Canhoto/Destro**), 5ª origem no Estúdio Offline `.WAV` (Fase 32 — 6 stems em motor PCM rápido) e exportação direta para o Caderno de Cifras (Fase 27).
32. **[x] Studio de Composição Melódica, Harmonização em Terças/Sextas & Voz Guia (2ª Voz) (Fase 34 Concluída):**
    - Editor melódico *piano-roll* diatônico com geração automática de 2ª voz caipira (`3ª ↓`, `6ª ↓`, `3ª ↑`, movimento contrário anti-choque e híbrida raiz), guia vocal em formantes estéreo (`F1/F2/F3`), mapeamento duado no braço SVG (**Canhoto/Destro**), 6ª origem no Estúdio `.WAV` (Fase 32) e pontes para Arranjador (F33), Caderno (F27), Tablaturas (F7) e Apostilas (F31).
33. **[x] Laboratório de Métrica Poética Caipira, Redondilha, Rimas & Prosódia Melódica (Fase 35 Concluída):**
    - Escansão silábica em português com sinalefa (`‿`), overrides de hiatos caipiras, classificação rímica fonética (consoantes/toantes), dicionário local de 28 famílias sertanejas, casamento tônico com os tempos fortes da Fase 34, síntese Web Audio de pulso métrico/formantes, braço SVG (`PROSODY_LAB` Canhoto/Destro) e pontes para Fase 34, Caderno (F27) e Apostila A4 (F31).
34. **[x] Exportador & Importador Universal `.MID` (SMF Tipo 1) & `.MusicXML` (Fase 36 Concluída):**
    - Serializador zero-dependências SMF Tipo 1 (`.mid`) e `.musicxml` 3.1 para F7, F24, F25, F33 e F34 com letras/sílabas da Fase 35, pan Canhoto/Destro, Piano-Roll Canvas 2D, empacotamento `.ZIP` e importador `.mid` (SMF 0/1) com ponte para Fase 34 e Tab F7.
35. **[x] Importador `.MusicXML`, Leitor de Pauta Vetorial Sincronizado & Play-Along (Fase 37 Concluída):**
    - Parser `DOMParser` zero-dependências de `score-partwise`, pauta/TAB SVG vetorial sincronizada a 60 FPS com loop A-B, andamento didático (`50%–125%`), braço SVG (**Canhoto/Destro**) e pontes bidirecionais com F7, F27, F34 e F36.
36. **[x] Gravador & Transcritor de Ideias por Microfone — Audio-to-TAB / Melodia (Fase 38 Concluída):**
    - Captação YIN + *onset* com filtro passa-banda, simulador DSP em tempo real (`AnalyserNode`), quantização (`1/4`, `1/8`, `1/16`, `1/8T`), edição inline sem colisão, braço SVG (**Canhoto/Destro**) e pontes para F7, F34, F36 e F37.
37. **[ ] Conversor Inteligente de Afinações Cruzadas — Cross-Tuning Converter (Fase 39):**
    - Conversão biomecânica (Viterbi) de tablaturas e melodias (F7/F34/F37/F38) entre as 9 afinações da plataforma com comparativo A/B e áudio.

---

## 📝 Histórico de Implementações Diárias

- **02/01/2027 — Sessão 38** (Fase 38 Concluída):
  - **Gravador & Transcritor de Ideias por Microfone — Audio-to-TAB / Melodia (`/viola/index.html` + `nexus-vault/js/tab-viola.js`)**:
    - **Motor DSP Monofônico YIN + *Onset* com Filtro Passa-Banda (`ATB_FILTER_PRESETS`, `atbDetectPitchYIN`, `atbProcessAudioFrame`, `atbStartMicCapture`, `atbStartSimulation`)**:
      - Captação ao vivo via `getUserMedia` (sem *echoCancellation*/*noiseSuppression*/*AGC* e sem retorno ao alto-falante para evitar microfonia) com cadeia `BiquadFilterNode` (*Viola 95–1250 Hz*, *Violão 70–1250 Hz* e *Voz/Solfejo 110–950 Hz*) + `AnalyserNode` (`fftSize = 4096`).
      - Algoritmo **YIN (CMNDF)** com interpolação parabólica, referência **A4 calibrável (`432–448 Hz`)**, gate de ruído (`−62` a `−24 dB`), detecção de *onset* energético (`+3` a `+16 dB`), limiar YIN (`0.08–0.30`), tolerância de afinação (`±10¢` a `±45¢`) e filtro mediano de 3 quadros para eliminar saltos transitórios de palhetada.
      - **Simulador DSP em Tempo Real (`◎ Simular Mic`)** com 3 presets (*Ponteio em Mi*, *Toada da Serra em 6/8* e *Frase de Pagode 2/4*) roteando síntese real (`wavSynthStringNote`) através dos mesmos filtros e do mesmo `AnalyserNode` + `atbDetectPitchYIN` (com fallback rápido caso o relógio de áudio esteja bloqueado).
    - **Quantização Rítmica, Detecção de Tom, Canvas 2D & Edição Inline Sem Colisão (`atbQuantizeRawNotes`, `atbDetectKey`, `atbDrawLiveCanvas`, `atbBuildTabAscii`)**:
      - Grade rítmica configurável (`1/4`, `1/8`, `1/16`, `1/8T`) vinculada ao BPM (`40–200`) e compasso (`2/4`, `3/4`, `4/4`, `6/8`), inferência tonal major/minor com ponderação por duração para afinações de viola e resolução automática `(par/corda, casa)` via `melMapSingleMidiToFret`.
      - Canvas 2D duplo: osciloscópio + contorno de altura + barra de RMS/gate durante captação e mini *piano-roll* colorido por afinação/seleção em repouso.
      - 3 sub-abas compactas em Modo Foco sem rolagem externa: **Grade & Edição** (`−1/+1 st`, `Dur−/+` e `+ Nota` com deslocamento automático anti-colisão, `Pausa`, `Ouvir`, `× Apagar`), **TAB & Afinação** (ASCII dinâmico 5 pares / 6 cordas + tabela de Hz, cents e confiança `%`) e **DSP & Filtro**.
    - **Braço SVG `AUDIO_TRANSCRIBER`, Canhoto/Destro & 4 Pontes Bidirecionais (`/viola/index.html`)**:
      - Novo modo **`AUDIO_TRANSCRIBER`** no braço SVG exibindo nota ativa/selecionada (**esmeralda/âmbar** com badge de desvio em cents `OK`/`±¢` ou rosa se fora da tolerância), prévia da próxima nota (**violeta `→`**) e demais notas da frase (**ciano**), com espelhamento nativo **Canhoto ↔ Destro** e clique direto no braço para editar a nota selecionada (`Braço edita nota`).
      - Pontes em 1 clique: **`→ Tab F7`**, **`→ Melodia F34`**, **`→ .MID/XML` (F36)** (adicionada a 6ª origem `'transcritor'` em `MIDI_XML_SOURCES` e `mxBuildScoreFromSource`) e **`→ Pauta F37`** (gerando MusicXML 3.1 válido via `DOMParser` com `<technical><string>/<fret>` em âmbar).
      - Registrada como recurso **#40** (`transcritor-audio`) na **Estação 3 (*Afinação & Percepção Auditiva*, agora com 6 ferramentas; `40` recursos totais)**, botão rápido na Visão Geral (`Audio→TAB (Mic)`), atalhos `[Espaço]`, `[R]`, `[←/→]` e `[Delete]`, persistência sanitizada em `dm_vault_viola` (`state.audioTranscriber`) e parada limpa em `stopAllAudio()`.
      - **Validação E2E + Visual em Chrome Headless + CDP (perfil limpo, `TOTAL_ERRORS = 0`):** `toolsCount = 40`, `afinacaoCount = 6`, `bodyOverflowY = hidden`, `hasNaNOrUndef = false`, `hasRawLatex = false`, espelhamento `Canhoto ↔ Destro` (`cxLeft: 989 ↔ cxRight: 91`), presets (`8 / 9 / 10` notas), **Simulador DSP real captando e quantizando `8/8` notas via YIN (`8 nota(s) quantizadas em 1/8 (96 BPM)`)**, edição sem colisão (`count = 9, overlaps = 0`), **4/4 pontes** aprovadas (**F7**, **F34**, **F36 `'transcritor'`** e **F37 MusicXML validado via `DOMParser`: `1 parte, 3 comp., 8 notas, 3 acordes`**) e inspeção visual das capturas aprovada (`nexus-vault/index.html` intacto).

- **01/01/2027 — Sessão 37** (Fase 37 Concluída):
  - **Importador `.MusicXML`, Leitor de Pauta Vetorial Sincronizado & Play-Along (`/viola/index.html` + `nexus-vault/js/tab-viola.js`)**:
    - **Parser Zero-Dependências `score-partwise` via `DOMParser` (`mxlParseMusicXML`, `mxlBuildTempoMap`, `mxlParseHarmonyEl`, `mxlResolveNoteTabPos`)**:
      - Leitura local de arquivos `.musicxml` / `.xml` reconstruindo `<work-title>`, `<creator>`, `<part-list>`, `<divisions>`, `<key><fifths>/<mode>`, `<time>`, `<clef>`, `<staff-details><staff-tuning>`, `<sound tempo>` (mapa de andamento real por compasso), `<harmony>` (com baixos/inversões), `<lyric>`, `<technical><string>/<fret>`, `<backup>`/`<forward>`, `<chord/>`, `<time-modification>`, `<unpitched>`, `<barline><repeat>` e ligaduras `<tie>`/`<tied>` (preservando visualização entre compassos e fundindo duração sonora sem *re-pluck*).
      - Validação robusta (`parsererror`, recusa limpa de `score-timewise`, limites de segurança `128 comp.` / `2200 notas`) + **3 presets reais em MusicXML 3.1** validados pelo mesmo `DOMParser`: *Moda do Estradão (Dueto & Viola)* (`2/4`, `E`, 2 partes, ligadura entre compassos), *Ponteio em Terças (Cebolão Mi)* (`2/4`, `E`, 28 notas duadas com `<technical>` canônico nos pares `1–2` e `3–4`) e *Toada do Vale em 6/8* (`6/8`, `A`, compasso composto).
    - **Leitor Vetorial SVG de Pauta + Tablatura Sincronizada (`mxlBuildScoreSVG`, `mxlSvgTrebleClef`, `mxlSvgBassClef`, `mxlUpdatePlayheadDOM`)**:
      - Gravura vetorial pura (zero dependência de fontes SMuFL) para Claves de Sol/Fá/Percussão, pausas, hastes, bandeirolas, linhas suplementares, acidentes relativos à armadura/memória de compasso, curvas de ligadura, `<harmony>` acima e `<lyric>` abaixo.
      - Heurística inteligente de oitava `8vb` (`medianMidi < 63 && part.role !== 'vocal'`) mantendo voz e ponteios agudos perfeitamente centralizados dentro do pentagrama.
      - Tablatura numérica alinhada ao mesmo `X` de cada nota, distinguindo visualmente digitações explícitas (`<technical>` em âmbar) de mapeamento automático (`melMapSingleMidiToFret` em ciano), adaptada a **Viola (5 pares)** / **Violão (6 cordas)** e perspectiva *Diagrama/Músico*.
      - Cursor *playhead* SVG dedicado atualizado a 60 FPS via `requestAnimationFrame` com auto-scroll estritamente interno (`#mxl-score-scroll`), clique para *seek* + audição prévia e `Shift+Clique` para definir o fim do Loop B.
    - **Play-Along Web Audio API, Braço SVG Canhoto/Destro & Pontes Bidirecionais (`/viola/index.html`)**:
      - Motor `mxlAudioGraph` com limiter (`−4 dB`), velocidades didáticas (`50%`, `60%`, `75%`, `85%`, `100%`, `110%`, `125%`), **Loop A-B** de compassos, **Count-in** opcional, clique guia, Mute/Solo por parte, formantes vocais (`melSynthFormantVoice`) e cordas (`wavSynthStringNote`) com pan estéreo espelhado automaticamente em **Canhoto/Destro**.
      - Novo modo **`SCORE_READER`** no braço SVG exibindo notas ativas (**esmeralda** lead / **ciano** duada), prévia da próxima nota (**violeta `→`**) e acorde `<harmony>` (**âmbar** translúcido), com espelhamento nativo **Canhoto ↔ Destro**.
      - Pontes em 1 clique: **`→ Tab F7`**, **`→ Melodia F34`**, **`→ Caderno F27`** (ChordPro com acordes e letras por compasso), **`← F36`** e novo botão **`→ Leitor F37`** dentro da **Fase 36** (`midi-musicxml`).
      - Registrada como recurso **#39** (`musicxml-reader`) na **Estação 2 (*Repertório & Tablaturas*, agora com 10 ferramentas; `39` recursos totais)**, botão rápido na Visão Geral (`Leitor .MusicXML`), atalhos `[Espaço]`, `[L]` e `[←/→]`, persistência sanitizada em `dm_vault_viola` (`state.scoreReader`) e parada limpa em `stopAllAudio()`.
      - **Validação E2E + Visual em Chrome Headless + CDP (perfil limpo, zero erros JS/console):** `toolsCount = 39`, `repertorioCount = 10`, `bodyOverflowY = hidden`, `hasNaNOrUndef = false`, `hasRawLatex = false`, presets validados (`13/13`, `28/28` e `16` notas), `tabLines = { viola: 5, violao: 6 }`, espelhamento `Canhoto ↔ Destro` (`741.5 ↔ 338.5` e pan `R28,L39 ↔ L28,R39`), *seek* Comp. `2/4`, `Shift+Click` Loop B = `3`, Play-Along `▶ ↔ ■`, **5/5 origens da Fase 36 → Fase 37** aprovadas (`melodia: 14`, `arranjador: 640`, `tab: 20`, `baixaria: 16`, `arpejo: 16`, zero erros), pontes **F7 (`5`), F34 (`5`) e F27 (`7`, ChordPro)** confirmadas e inspeção visual das capturas aprovada (`nexus-vault/index.html` intacto).

- **31/12/2026 — Sessão 36** (Fase 36 Concluída):
  - **Exportador & Importador Universal `.MID` (SMF Tipo 1) & `.MusicXML` (`/viola/index.html` + `nexus-vault/js/tab-viola.js`)**:
    - **Representação Intermediária Unificada & 5 Origens Integradas (`MIDI_XML_SOURCES`, `mxBuildScoreFromSource`, `mxGetProsodySyllablesPool`)**:
      - Normalização musical determinística (`PPQ = 480`, `divisions = 12`) reunindo **Composição & 2ª Voz (F34)**, **Arranjador Multi-Cenas (F33)**, **Editor de Tablaturas (F7 — compatível com os formatos `notes[]` e `frets[]`)**, **Baixarias & Contraponto (F24)** e **Arpejos P-I-M-A (F25)**, com overlay opcional de letras/sílabas da **Fase 35** (`Letras F35`), acordes/marcadores, oitavas dos pares 3–5 da viola e clique guia no Canal 10.
    - **Serializador Binário `.MID` SMF Tipo 1 & Parser `.MID` SMF 0/1 Zero-Dependências (`mxEncodeMidiSMF1`, `mxParseMidiBytes`, `mxWriteVLQ`, `mxReadVLQ`)**:
      - Geração `MThd` formato `1` com trilha condutora (`FF 03` nome, `FF 58` compasso, `FF 59` armadura de clave, `FF 51` BPM + mudanças de tempo de cena e `FF 06` marcadores de acorde) e `MTrk` independentes por voz com `CC7`, `CC10` (espelhado em **Canhoto/Destro**), `Program Change`, `FF 05` **Lyric UTF-8** e ordenação `Note Off` antes de `Note On` no mesmo tick.
      - Importador local completo (`MThd`/`MTrk`, *running status*, *SysEx* seguro, fila FIFO para notas sobrepostas, leitura de `FF 05`/`51`/`58`/`59`), botão **`↻ Round-trip (Auto-Teste)`** e pontes em 1 clique **`→ Editar na Fase 34`**, **`→ Enviar p/ Tab F7`** e **`↓ Converter p/ .MusicXML`**.
    - **Gerador `.MusicXML` 3.1 Válido & Auditoria de Compassos (`mxEncodeMusicXML`, `mxDecomposeDuration`, `mxChordToHarmonyXml`)**:
      - Emissão completa `score-partwise` 3.1 com `<divisions>12</divisions>`, `<key><fifths>`, `<time>`, `<clef>`, `<staff-details><staff-tuning>` + `<technical><string>/<fret>` para cordas/pares, `<harmony>` (com inversões `<bass>`), `<lyric>`, `<tie>`/`<tied>`, `<time-modification>` (tercinas exatas), `<unpitched>` para percussão e garantia matemática de soma exata por compasso (`100%` validado).
    - **Prévia Web Audio API, Piano-Roll Canvas 2D, `.ZIP` & Integração às 5 Estações (`/viola/index.html`)**:
      - Piano-Roll multitrilha em Canvas 2D clicável para *scrubbing*, síntese **Web Audio API pura** com limiter (`−4 dB`), formantes vocais (1ª/2ª voz) e cordas dedilhadas com pan espelhado **Canhoto/Destro**, exportação `.ZIP` (`.mid` + `.musicxml` + `relatorio-midi-xml.txt` reusando `wavBuildZipBlob`) e parada limpa em `stopAllAudio()`.
      - Registrada como recurso **#38** (`midi-musicxml`) na **Estação 5 (*Lutheria, Acústica & Palco*, agora com 6 ferramentas; `38` recursos totais)**, botão rápido na Visão Geral (`MIDI & MusicXML`), atalhos **`→ .MID/XML`** em **F7, F24, F25, F33, F34 e F35**, atalho `[Espaço]` e persistência sanitizada em `dm_vault_viola` (`state.midiXml`).
      - **Validação E2E em Chrome Headless + CDP (perfil limpo, zero erros JS):** `toolsCount = 38`, `lutheriaCount = 6`, `bodyOverflowY = hidden`, `hasNaNOrUndef = false`, `hasRawLatex = false`, `canvasOk = true`, espelhamento `Canhoto ↔ Destro` (`R34,L34 ↔ L34,R34`), `inspectorOk = true`, `roundtripOk = true`, ponte **`→ Fase 34`** (`4 → 5` composições), **6/6 pontes** confirmadas (`f7`–`f35`), **100% XML válido via `DOMParser` e 100% compassos exatos** nas 5 origens (`melodia`: `1028 B`, `4` partes/`5` trilhas, `28` `<lyric>`, `4` `<harmony>`; `arranjador`: `8231 B`, `29` comp., `25` `<harmony>`; `tab`: `666 B`, `8` `<lyric>`; `baixaria`: `838 B`, `16` `<lyric>`; `arpejo`: `683 B`, `4` `<lyric>`). `nexus-vault/index.html` permaneceu intacto.

- **30/12/2026 — Sessão 35** (Fase 35 Concluída):
  - **Laboratório de Métrica Poética Caipira, Redondilha, Rimas & Prosódia Melódica (`/viola/index.html` + `nexus-vault/js/tab-viola.js`)**:
    - **Motor de Escansão Poética em Português (`POETIC_METRIC_FORMS`, `POETIC_SYLLABLE_OVERRIDES`, `POETIC_STRESS_EXCEPTIONS`, `poSplitWordSyllables`, `poDetectWordStressIdx`, `poCanElide`, `poScanVerse`, `poScanPoem`)**:
      - Suporte a **5 formas métricas canônicas**: *Redondilha Maior (7 síl.)*, *Redondilha Menor (5 síl.)*, *Hexassílabo / Sexta (6 síl.)*, *Decassílabo Heroico (10H)* e *Decassílabo Sáfico (10S)* com verificação de acentos internos clássicos.
      - Separação silábica em português com tabela de overrides para hiatos típicos do cancioneiro caipira (*vi-o-la*, *vi-o-lei-ro*, *pon-tei-o*, *po-ei-ra*, *to-a-da*, *boi-a-da*, *turina*, *toeira*, *saúde*, *raiz*), **sinalefa/elisão vocálica (`‿`)** opcional em tempo real e contagem portuguesa até a última sílaba tônica (exibindo pós-tônicas finais como `+` esmaecidas e classificando *Oxítona*, *Paroxítona* e *Proparoxítona*).
    - **Esquema Rímico Fonético & Dicionário Local Caipira (`POETIC_RHYME_BANK`, `poExtractRhymeKeys`, `poAnalyzeRhymeScheme`, `poFindRhymesForWord`)**:
      - Normalização fonética (`ç`/`ss` → `s` e preservação nasal `-ão`/`-õe`) permitindo identificar corretamente rimas como *compasso ↔ abraço* (`A/A`) e *violeiro ↔ verdadeiro* (`A/A`).
      - Classificação automática de estrofes (`ABAB`, `AABB`, `ABBA`, `ABCB`, `AAAA`) com badges cromáticos e **28 famílias lexicais caipiras** para consulta de rimas **consoantes** e **toantes** (incluindo vocabulário do próprio poema), com substituição em 1 clique no final do verso selecionado.
    - **Prosódia Melódica, Síntese Web Audio & Braço SVG Canhoto/Destro (`poBuildProsodyReport`, `ensureProsodyAudioGraph`, `poStartPlayback`, `stopProsodyLabAudio`)**:
      - Matriz sílaba × tempo forte alinhando automaticamente o verso selecionado aos passos ativos de `state.melodyStudio` (**Fase 34**), calculando o índice de prosódia (`%`), tônicas em tempos fortes e choques prosódicos (`⚠ Tônica em fraco` / `⚠ Átona em forte`).
      - Síntese **Web Audio API pura** com limiter (`−4 dB`) em 3 modos (*Pulso Métrico*, *Voz Guia 1ª* e *Dueto 1ª+2ª* reaproveitando os formantes `F1/F2/F3` da Fase 34) e pan estéreo espelhado para **Canhoto/Destro**.
      - Novo modo no braço SVG (`displayMode: 'PROSODY_LAB'`) destacando a sílaba ativa (tônica em âmbar `★`, átona em ciano `•`, choque em rosa `⚠`), 2ª voz em esmeralda e notas do acorde em âmbar translúcido, com espelhamento nativo **Canhoto ↔ Destro**.
    - **4 Presets 100% Exatos, Pontes Bidirecionais & Integração (`/viola/index.html`)**:
      - 4 presets literários validados com **100% de métrica exata e esquema `ABAB`**: *Estradão em Redondilha Maior (7 síl.)*, *Pagode de Cinco Sílabas (5 síl.)*, *Martelo em Decassílabo Sáfico (10 síl.)* e *Toada do Ipê (7 síl.)*, além de CRUD (`+ Novo`, excluir) e atalho `[Espaço]`.
      - Pontes em 1 clique: **`← Fase 34`**, **`← Caderno F27`**, **`Aplicar Letra F34` / `Abrir Fase 34 →`**, **`→ Caderno F27`** (ChordPro com acordes da Fase 34 distribuídos pelos versos) e **`→ Apostila F31`** (folha A4 com escansão, acordes e checklist postural).
      - Registrada como recurso **#37** (`metrica-poetica`) na **Estação 4 (*Ritmos, Modos & Improviso*, agora com 9 ferramentas; `37` recursos totais)**, botão rápido na Visão Geral (`Métrica & Rimas`), persistência sanitizada em `dm_vault_viola` (`state.prosodyLab`) e parada limpa em `stopAllAudio()`.
      - **Validação E2E em Chrome Headless + CDP (perfil limpo, zero erros JS):** `toolsCount = 37`, `ritmosCount = 9`, `bodyOverflowY = hidden`, `hasNaNOrUndef = false`, `svgDots = 88`, espelhamento `Canhoto ↔ Destro` (`x1: 989 ↔ x2: 91`), 28/28 versos exatos nos 4 presets com rimas `ABAB` confirmadas (*compasso/abraço* e *violeiro/verdadeiro* em `A/A`), `rhymeConsCount = 19`, `prosodyRows = 14`, CRUD `4 → 5 → 4`, pontes **Caderno F27**, **Apostila F31** e **Aplicar F34** aprovadas. `nexus-vault/index.html` permaneceu intacto.

- **29/12/2026 — Sessão 34** (Fase 34 Concluída):
  - **Studio de Composição Melódica, Harmonização em Terças/Sextas & Voz Guia (2ª Voz) (`/viola/index.html` + `nexus-vault/js/tab-viola.js`)**:
    - **Motor de Harmonização Diatônica & Anti-Choque (`MELODY_HARMONY_MODES`, `MELODY_PRESETS`, `melBuildScalePcs`, `melPickBestHarmonyMidi`, `melBuildHarmonyPlan`, `melMapDuadToInstrument`)**:
      - 5 modos de condução para **2ª voz caipira**: *Terças Abaixo (`3ª ↓`)*, *Sextas Abaixo (`6ª ↓`)*, *Terças Acima (`3ª ↑`)*, *Movimento Contrário Anti-Choque (`Contr.`)* e *Híbrida Raiz (`Raiz` — 3ªs abrindo em 6ªs nas cadências)*.
      - Sensibilidade automática ao acorde ativo (`chordObj.pitchClasses`) respeitando a sensível menor em dominantes (ex.: `A#3` / `6m` sobre `F#7` em `Bm` na *Guarânia do Vale*), prevenção de choques de 2ª menor/7ª maior/oitava acidental e paralelismo de quintas/oitavas com ajuste manual fino (`2ª−` / `2ª+` / `Auto`) por passo.
      - Mapeamento físico inteligente (`melMapDuadToInstrument`) alocando `1ª voz` e `2ª voz` em pares distintos do instrumento ativo (Cebolão em Mi/Ré, Rio Abaixo, Boiadeira, Violão 6 cordas, etc.) para execução real em dueto.
      - 4 composições prontas (*Moda do Estradão em Mi*, *Toada do Sertão em Lá*, *Pagode em Movimento Contrário* e *Guarânia do Vale em Si Menor*) + CRUD completo (`+ Nova`, excluir, título/artista) e transposição `−1/+1 st` sincronizada.
    - **Síntese Estéreo de Formantes Web Audio & Motor PCM Rápido (`ensureMelodyAudioGraph`, `melSynthFormantVoice`, `melStartPlayback`, `wavFastRenderMelodyStem`)**:
      - Síntese vocal pura Web Audio API (`sawtooth` + `triangle` + vibrato laríngeo independente) com **3 filtros bandpass em paralelo (`F1`, `F2`, `F3`)** ajustados dinamicamente à vogal extraída de cada sílaba em português (`melExtractVowel`) e deslocamento de trato vocal `0.94×` na 2ª voz, mais viola de apoio arpejada e limiter (`−4 dB`).
      - Pan estéreo espelhado automaticamente para **Canhoto/Destro**, mute individual (`1ª Voz`, `2ª Voz`, `Viola`, `Clique`), atalho `[Espaço]` e audição imediata ao clicar em qualquer célula ou acorde.
      - Integrada como a **6ª origem** (`melodia`) no **Estúdio Offline `.WAV`/`.ZIP` (Fase 32)** com **4 stems discretos** (`mel_voz1`, `mel_voz2`, `mel_viola`, `pulse_click`) em renderizador biquad PCM rápido.
    - **Piano-Roll Interativo, Braço SVG & Pontes Bidirecionais (`/viola/index.html`)**:
      - Três sub-abas em Modo Foco sem rolagem externa: **Piano-Roll** (grade diatônica clicável com inspetor de pausa/sustentação/sílaba e `Braço→Passo`), **Acordes & Tom** (edição de progressão, mini-diagramas SVG clicáveis e transposição) e **2ª Voz & Contraponto** (tabela diagnóstica + métricas de qualidade, `%` de 3ªs/6ªs, movimentos contrários e choques evitados).
      - Braço principal SVG (`displayMode: 'MELODY_STUDIO'`) exibindo simultaneamente `1ª` (esmeralda), `2ª` (ciano/fúcsia se corrigida) e notas do acorde (âmbar translúcido) com espelhamento nativo **Canhoto/Destro** e clique direto no braço para gravar notas no cursor.
      - Pontes em 1 clique: **`← Arranjador F33`**, **`← Caderno F27`**, **`→ Tab F7`**, **`→ Apostila` (F31)** e **`→ .WAV` (F32)**.
      - Registrada como recurso **#36** (`composicao-melodica`) na **Estação 4 (*Ritmos, Modos & Improviso*, agora com 8 ferramentas; `36` recursos totais)**, botão rápido na Visão Geral (`Composição & 2ª Voz`), persistência sanitizada em `dm_vault_viola` (`state.melodyStudio`) e parada limpa em `stopAllAudio()`.
      - **Validação E2E em Chrome Headless + CDP (perfil limpo, zero erros JS):** `toolsCount = 36`, `ritmosCount = 8`, `bodyOverflowY = hidden`, `hasNaNOrUndef = false`, espelhamento `Canhoto ↔ Destro` (`x: 869.8 ↔ 210.2`), 4 presets e 5 modos harmônicos validados, correção de `chordObj.pitchClasses` confirmada na *Guarânia (Bm)* gerando `A#3 (3P:2) 6m` sobre `F#7`, `svgHasChordDots = true`, *Pagode em Movimento Contrário* com `100% Harmonia`, CRUD `4 → 5 → 4`, pontes **Caderno F27**, **Arranjador F33**, **Tab F7**, **Apostila F31** e renderização real **`.WAV` F32** (`Mix pronta em 1143 ms • 44.1 kHz • 16-bit • True Peak −2.9 dBTP`, `7.1s`, `0` clips, `1ª Voz: 16 ev.`, `2ª Voz: 16 ev.`). `nexus-vault/index.html` permaneceu intacto.

- **28/12/2026 — Sessão 33** (Fase 33 Concluída):
  - **Sequenciador Multi-Cenas & Arranjador Completo de Modas — Song Arranger (`/viola/index.html` + `nexus-vault/js/tab-viola.js`)**:
    - **Motor de Compilação Multi-Seções (`ARRANGER_SECTION_TYPES`, `ARRANGER_TRANSITIONS`, `ARRANGER_PRESETS`, `arrCompileSong`, `arrApplyReharmList`, `arrChordObjToBar`)**:
      - Linha do tempo modular suportando 5 tipos semânticos de cena (*Introdução*, *Estrofe A*, *Refrão B*, *Ponte / Solo*, *Final / Coda*), repetições `1×–4×` com **volta 1ª/2ª vez** (`ending1Text` / `ending2Text` substituindo o último compasso conforme a passagem), compasso (`2/4`, `3/4`, `4/4`, `6/8`) e *override* de BPM por cena.
      - Encadeamento real das 5 camadas anteriores sem mutar o estado de origem: **Rasqueado & Levada (Fase 23)** via `computeRasqStepEvents`, **Arpejo P-I-M-A (Fase 25)** via `generateArpejoSequence`, **Baixarias & Contraponto (Fase 24)** via `generateBaixariaArrangement`, **Smart Reharm (Fase 29)** via `rhBuildSlotCandidates` (intensidade `1–3`) e **Looper 4 Pistas (Fase 21)** sobreposto automaticamente por compasso.
      - **4 transições de saída** entre cenas: *Corte Seco*, *Repique & Tampo*, *Caminhada de Baixo* (aproximação cromática rumo à tônica seguinte) e *Ponteio Aberto (Swell)*.
      - 3 modas completas prontas (*Moda do Estradão em Mi*, *Pagode da Porteira em Lá* e *Guarânia do Vale Verde*) + biblioteca local com CRUD completo (`+ Moda`, excluir, renomear, duplicar/mover/excluir cenas) e backup `.JSON`.
    - **Reprodutor Web Audio Lookahead, Braço SVG Canhoto/Destro & Renderizador Rápido de Stems (`ensureArrangerAudioGraph`, `arrStartPlayback`, `arrUpdatePlayheadDOM`, `wavFastRenderArrangerStem`)**:
      - Reprodução contínua com limiter (`−4 dB`), *Count-in*, modo **Loop Cena / Música Toda**, *seek* clicável na barra de progresso, atalho `[Espaço]`, pan estéreo espelhado automaticamente para **Canhoto/Destro**, sincronização de acorde no braço SVG (`displayMode: 'ARRANGER'`) e mini-diagramas SVG clicáveis para audição individual.
      - Integrada como a **5ª origem** (`arranjador`) no **Estúdio Offline `.WAV`/`.ZIP` (Fase 32)** com **6 stems discretos** (`arr_rasqueado`, `arr_arpejo`, `arr_baixaria`, `arr_looper`, `arr_perc_trans`, `pulse_click`). Motor DSP aditivo rápido (`wavFastRenderArrangerStem`) evita gargalo de milhares de `OscillatorNode`s em `OfflineAudioContext` para músicas longas, alimentando o barramento Master real (EQ 3 bandas, Reverb IR, Compressor e Limiter `−1.0 dBTP`).
    - **Pontes Bidirecionais & Integração às 5 Estações (`/viola/index.html`)**:
      - Pontes em 1 clique: **`← Smart Reharm (F29)`**, **`← Caderno (F27)`** (importando seções `[INTRO]`/`[ESTROFE]`/`[REFRÃO]` automaticamente), **`→ Looper 4P (F21)`**, **`→ .WAV (F32)`**, **`→ Caderno (F27)`** (gerando ChordPro completo com voltas 1ª/2ª vez e notas de camadas) e cópia ChordPro.
      - Registrada como recurso **#35** (`arranjador-modas`) na **Estação 4 (*Ritmos, Modos & Improviso*, agora com 7 ferramentas; `35` recursos totais)**, botão rápido na Visão Geral (`Arranjador Multi-Cenas`), persistência sanitizada em `dm_vault_viola` (`state.songArranger`) e parada limpa em `stopAllAudio()`.
      - **Validação E2E em Chrome Headless + CDP (perfil limpo, zero erros JS):** `toolsCount = 35`, `ritmosCount = 7`, `bodyOverflowY = hidden`, `hasBadText = false`, 3 presets (`5 / 4 / 4` cenas), CRUD de cenas (`5 → 6 → 5`), `miniMirrored = true` (`Canhoto ↔ Destro`), ponte **`→ .WAV`** com renderização real `OfflineAudioContext` dos 6 stems (`arr_rasqueado: 376 ev.`, `arr_arpejo: 325 ev.`, `arr_baixaria: 227 ev.`, `arr_looper: 0 ev.`, `arr_perc_trans: 24 ev.`, `pulse_click: 56 ev.`, `38.6s`, `True Peak −3.1 dBTP`, `0` clips) e ponte **`→ Caderno`** gerando `[Arranjo]` e seções ChordPro confirmadas. `nexus-vault/index.html` permaneceu intacto.

- **27/12/2026 — Sessão 32** (Fase 32 Concluída):
  - **Estúdio de Gravação Offline, Mixer Master & Exportação `.WAV` — Stem Renderer (`/viola/index.html` + `nexus-vault/js/tab-viola.js`)**:
    - **Motor `OfflineAudioContext` em 2 Estágios (`wavRenderRawStemsIfNeeded`, `wavRunMasterGraph`, `wavRenderMasterMix`)**:
      - Estágio 1 sintetiza cada stem *dry* em cache isolado por assinatura de origem (`sourceSig`), respeitando o instrumento e afinação ativa (`state.instrumentId`), número de ciclos (`1×–4×`), taxa de amostragem (`44.1`/`48 kHz`) e cauda de reverberação (`0.8–3.0 s`), sem mutar o estado de reprodução ao vivo das ferramentas de origem.
      - Estágio 2 aplica em `< 60 ms` o barramento Master sobre os stems em cache: Ganho, Pan estéreo (`L↔R` com espelhamento automático para **Canhoto/Destro**), Mute/Solo, **Reverb de Sala Acústica** por convolução sintética (`wavBuildRoomIRChannels` com PRNG determinístico em 4 ambientes: *Estúdio Seco*, *Sala de Madeira*, *Igreja / Capela* e *Salão Caipira* + pré-delay), **EQ de 3 Bandas** (`lowshelf`, `peaking` com Q ajustável, `highshelf`), **Compressor**, **Mono Check** e **Limiter `−1.0 dBTP`** (estágio suave Web Audio + teto *brickwall* `tanh` em amostra).
      - **4 Origens Integradas ao Vivo:** **Looper 4 Pistas (Fase 21 — até 7 stems: Violão, Viola, Caixa/Tampo + P1–P4)**, **Smart Reharm (Fase 29 — Original A, Reharm B ou A→B + Baixo Guia + Clique)**, **Baixarias & Contraponto (Fase 24 — Bordão, Cantadeira +8ª, Apoio Harmônico + Clique)** e **Arpejos P-I-M-A (Fase 25 — Polegar `p`, Dedos `i-m-a` com realce de melodia oculta + Clique)**.
    - **Codificação `.WAV` PCM & Empacotador `.ZIP` Zero-Dependências (`wavEncodeAudioBufferToBytes`, `wavCrc32`, `wavBuildZipBlob`, `wavExportMasterFile`, `wavExportSingleStem`, `wavExportStemsZip`)**:
      - Exportação **RIFF/WAVE PCM 16-bit ou 24-bit estéreo** (`44.1 kHz` / `48 kHz`), individual por stem (*Dry* pré-master ou *Wet* pós-master), Master completa e pacote **`.ZIP` STORE + CRC32** contendo `00_mix-master.wav`, todos os stems ativos e `relatorio-mix.txt`.
    - **Medição Real, Waveform, VU Estéreo & Curva EQ (`wavEstimateTruePeakDbtp`, `wavAnalyzeBuffer`, `wavDrawWaveformCanvas`, `wavDrawVuMetersCanvas`, `wavRenderEqCurveSVG`)**:
      - Estimador de **True Peak (`dBTP`)** com sobreamostragem cúbica Catmull-Rom 4× nos trechos altos, **RMS geral e L/R**, **Crest Factor**, **Correlação L/R** e contagem de amostras clipadas.
      - **Waveform Estéreo Canvas 2D** clicável para *scrubbing*/audição (`[Espaço]`), linhas de referência `−1 dBTP`, **VU Meters duplos L/R Canvas 2D** a 60 FPS com *peak hold* e **curva SVG exata da EQ de 3 bandas** via função de transferência biquad.
    - **Presets Locais, Integração às 5 Estações & Qualidade (`/viola/index.html`)**:
      - 5 presets de fábrica (*Estúdio Natural*, *Moda de Raiz*, *Brilho Cebolão*, *Folia & Capela* e *Master Loudness*) + CRUD completo de presets do usuário persistidos em `dm_vault_viola` (`state.wavStudio`, sanitizado em `loadViolaState`/`saveViolaState`), sem salvar buffers binários no `localStorage`.
      - Registrada como recurso **#34** (`estudio-gravacao`) na **Estação 5 (*Lutheria, Acústica & Palco*, agora com 5 ferramentas; `34` recursos totais)**, botão rápido na Visão Geral (`Estúdio Offline & .WAV`), atalhos diretos **`→ .WAV`** nas ferramentas de origem (F21, F24, F25 e F29) e parada limpa em `stopAllAudio()`.
      - **Validação E2E em Chrome Headless (perfil limpo, zero erros JS):** `toolsCount = 34`, `lutheriaCount = 5`, `bodyOverflowY = hidden`, `hasNaNOrUndef = false`, espelhamento `Canhoto ↔ Destro` (`R35` ↔ `L35`), renderização real `OfflineAudioContext` aprovada nas 4 origens (`looper`: `−4.0 dBTP` / `11.8s`, `reharm`: `−2.0 dBTP` / `8.4s`, `baixaria`: `−6.7 dBTP` / `6.8s`, `arpejo`: `−6.2 dBTP` / `7.9s`, `0` clips em todas), curva EQ SVG ativa, persistência de presets confirmada e 4 atalhos `→ .WAV` verificados. `nexus-vault/index.html` permaneceu intacto.

- **26/12/2026 — Sessão 31** (Fase 31 Concluída):
  - **Gerador de Apostilas, Cartões de Acordes & Método Imprimível — Chord Sheet & Method Builder (`/viola/index.html` + `nexus-vault/js/tab-viola.js`)**:
    - **Montador Editorial Modular em 6 Tipos de Blocos (`METHOD_BLOCK_TYPES`, `METHOD_PRESET_META`, `mbMakePresetBlocks`, `mbMakeEmptyBlock`, `mbRenderBlockEditorCard`)**:
      - Composição livre de apostilas/lições com reordenação (`▲`/`▼`), duplicação e remoção entre **Grade de Acordes SVG**, **Progressão / Reharmonização A × B** (reutilizando `haParseProgressionInput`, `haAnalyzeChordSequence` e `rhBuildSlotCandidates` sem mutar `state.reharmLab`), **Escala Duada (3ªs/6ªs) / Escala Modal**, **Tablatura Curta (Fase 7)**, **Folha de Cifra & Letra (Fase 27)** e **Notas da Lição & Biomecânica** (injetando `PRACTICE_POSTURE_CHECKS` adaptadas a **Canhoto** / **Destro**).
      - 3 presets prontos em 1 clique: **Referência de Acordes**, **Rotina de Aquecimento** e **Repertório de Roda**, além de biblioteca local com múltiplas apostilas (criar, duplicar, renomear, excluir).
    - **Importação Direta das Ferramentas Irmãs (`mbImportFromSongbook`, `mbImportFromSm2Queue`, `mbImportFromReharm`, `mbImportFromTabEditor`)**:
      - Pontes em 1 clique puxando a música ativa do **Caderno de Cifras (Fase 27)** (`lyrics` e `rhythmTag` transpostos), a **Fila Prioritária SM-2 (Fase 30)** com coleta automática de cartões de acordes das cifras pendentes, o comparativo **A × B do Smart Reharm (Fase 29)** e compassos do **Editor de Tablaturas (Fase 7)**.
    - **Renderização Vetorial Papel Claro, Temas & Orientação Canhoto/Destro (`mbGetThemePalette`, `mbRenderPaperChordCardSVG`, `mbRenderPaperScaleNeckSVG`, `mbRenderPaperSheetHTML`)**:
      - 3 temas de impressão (*Editorial Cor*, *P&B Fotocópia* e *Caderno Sépia*), formatos *A4 Retrato* e *Cartões Compactos*, espelhamento nativo de pestana, cordas e marcadores de escala para **Canhoto** e **Destro** (ou travamento por folha) e perspectiva *Diagrama* / *Músico*, mais detecção visual de pestana.
      - Prévia sonora em **Web Audio API pura** com limiter (`−4 dB`) ao clicar em qualquer cartão de acorde ou no botão **`▶ Ouvir`** das escalas (`playMethodChordAudio`, `playMethodScaleBlockAudio`).
    - **Exportação Multiformato: PDF (`@media print`), Canvas 2D HD PNG (`1600px`), Markdown & JSON (`mbExportSheetPngHD`, `mbBuildMarkdownExport`, `mbImportDocJsonText`)**:
      - Regras `@media print` em `/viola/index.html` isolando exclusivamente `#mb-print-paper` em página A4 limpa sem chrome escuro e com `break-inside: avoid` em blocos e cartões.
      - Exportador **Canvas 2D HD PNG** (`1600px` de largura, altura dinâmica medida em 2 passos para zero corte) desenhando cabeçalho, diagramas de acordes espelhados, progressões, escalas, tablaturas e notas diretamente em bitmap pronto para compartilhamento.
    - **Integração, Persistência & Validação E2E (`/viola/index.html`)**:
      - Registrada como recurso **#33** (`apostilas-metodo`) na Estação 2 (*Repertório & Tablaturas*, agora com 9 ferramentas; `33` recursos totais no estúdio), botão rápido na Visão Geral (`Apostilas & Método`), persistência sanitizada (`loadViolaState`/`saveViolaState`) em `dm_vault_viola` e parada limpa em `stopAllAudio()`.
      - **Validação E2E em Chrome Headless (perfil limpo, zero erros JS):** `toolsCount = 33`, `bodyOverflowY = hidden`, `hasNaNOrUndef = false`, espelhamento `Canhoto ↔ Destro` (`nutMirrorOk = true`), os 4 importadores em 1 clique validados (corrigindo referência `song.lyrics`/`song.rhythmTag` na ponte com o Caderno de Cifras), 3 presets, troca de temas `Editorial`/`Sépia`/`P&B` e geração PNG HD confirmada (`445 KB` data URL). `nexus-vault/index.html` permaneceu intacto.

- **25/12/2026 — Sessão 30** (Fase 30 Concluída):
  - **Treinador de Repertório por Memória, Repetição Espaçada (SM-2) & Diário de Estudo (`/viola/index.html` + `nexus-vault/js/tab-viola.js`)**:
    - **Catálogo Unificado em Tempo Real & Itens Customizados (`ptBuildUnifiedItems`, `PRACTICE_SOURCE_META`)**:
      - Integração direta sem duplicação de dados com **4 fontes canônicas**: **Caderno de Cifras (Fase 27 — dinâmico com músicas do usuário)**, **Ponteios Clássicos (Fase 6 — 10 peças)**, **Introduções de Pagode (Fase 18 — 8 introduções)** e **Técnicas Expressivas (Fase 22 — 8 estudos)**, além de cadastro/remoção de **estudos personalizados**.
      - Botão **`Abrir no Estúdio →`** abre diretamente a ferramenta de destino já posicionada no item selecionado (Teleprompter da cifra, Ponteio carregado, Pagode selecionado ou Exercício Expressivo ativo), mantendo o cronômetro da sessão ativo em segundo plano.
    - **Algoritmo SM-2 Instrumental & Fila Inteligente (`ptComputeSM2`, `ptGetStageInfo`, `ptGetFilteredQueue`, `ptApplyReview`)**:
      - Cálculo adaptativo de repetições (`reps`), intervalo (`1d–365d`), fator de facilidade (`easeFactor` 1.30–3.40), lapsos e estágio (*Novo*, *Aprendendo*, *Consolidando*, *Dominado*).
      - 4 avaliações rápidas com atalhos **`1–4`** e prévia exata do próximo retorno em cada botão: **Errei (`q=1`)**, **Difícil (`q=3`)**, **Bom (`q=4`)** e **Dominado (`q=5`)**, com registro de **BPM atingido**, recorde pessoal e notas de memória/digitação.
      - Ordenação priorizando atrasados → vencimento hoje → novos → futuros, com filtros por status (`Todos`, `Fila Hoje`, `Atrasados`, `Novos`, `Dominados`), por fonte e busca textual em tempo real.
    - **Cronômetro por Meta Diária, Síntese Web Audio API & Checklist Postural Canhoto/Destro (`PRACTICE_TRACKER_BLOCKS`, `PRACTICE_POSTURE_CHECKS`, `ensurePracticeAudioGraph`, `playPracticeChime`, `startPracticePulse`)**:
      - 4 blocos configuráveis de meta diária (*Aquecimento*, *Leitura & Percepção*, *Repertório SM-2* e *Improviso & Criação*, padrão `10+5+15+10 = 40 min`) com cronômetro em tempo real (`[Espaço]`), adição manual `+5 min` e zerar bloco.
      - Síntese Web Audio API pura com limiter (`−4 dB`): sino/acorde oitavado na fundamental do instrumento ativo ao atingir meta de bloco, meta diária ou classificação *Dominado*, e **pulso de metrônomo (`[M]`)** no BPM do trecho em estudo.
      - Checklist ergonômico diário com **5 pontos biomecânicos** adaptados dinamicamente ao modo **Canhoto** e **Destro**.
    - **Curvas SVG, Heatmap 28 Dias, Badges & Backup (`renderPracticeWeeklyMinutesSVG`, `renderPracticeBpmCurveSVG`, `renderPracticeHeatmapHTML`, `ptBuildTextReport`, `ptImportJsonText`)**:
      - Gráfico **SVG empilhado de minutos dos últimos 7 dias** vs linha tracejada de meta diária, **curva SVG de evolução de BPM** por peça (com área gradiente e linha de BPM alvo), **heatmap de consistência de 28 dias** e **6 badges automáticos** (*Primeira Revisão*, *Firme na Estrada*, *Rotina de Violeiro*, *Meta Batida*, *Memória de Ouro* e *Mestre do Andamento*).
      - Persistência sanitizada 100% local em `dm_vault_viola` (`state.practiceTracker`), exportação/importação dedicada **`.JSON`** e relatório **`.TXT`** (download e cópia).
    - **Integração & Qualidade (`/viola/index.html`)**:
      - Registrada como recurso **#32** (`pratica-espacada`) na Estação 2 (*Repertório & Tablaturas*, agora com 8 ferramentas; `32` recursos totais no estúdio), botão rápido na Visão Geral (`Treinador SM-2 & Diário`), 4 sub-abas compactas em Modo Foco sem rolagem externa e parada limpa de áudio em `stopAllAudio()`. `nexus-vault/index.html` permaneceu intacto.

- **24/12/2026 — Sessão 29** (Fase 29 Concluída):
  - **Laboratório de Reharmonização Caipira & Substituições Criativas — Smart Reharm (`/viola/index.html` + `nexus-vault/js/tab-viola.js`)**:
    - **Motor Algorítmico de Reharmonização em 4 Escolas (`REHARM_STYLES_CATALOG`, `REHARM_TECHNIQUE_META`, `REHARM_PRESETS`, `rhBuildSlotCandidates`, `rhGenerateReharmonization`)**:
      - Geração instantânea em cima de qualquer progressão analisada na Fase 28 (novo botão **`→ Reharmonizar`** em `harmonia-funcional`), importada do **Caderno de Cifras (Fase 27)** preservando letras/seções, ou selecionada entre 5 presets curados (*Moda Simples em Mi*, *Toada Clássica em Lá*, *Folia & Sertão em Ré*, *Guarânia Menor em Bm* e *Choro & Seresta em Sol*).
      - 4 estilos harmônicos distintos: **Moda de Raiz** (inversões de bordão `/3`/`/5`, `V7/IV`, `♯IV°` e `sus4`), **Seresta & Choro** (diminutos cromáticos `♯I°`, `♯II°`, `♯IV°`, `♭III°`, `V7/vi`, `ii–V`), **Modal / Lídio–Mixolídio** (`I7`, `II` lídio de Folia, `♭VII`, `♭VI`, `iv` plagal menor, `IV7` dórico e `add9`) e **Sofisticado** (pares `ii–V`/`iiø–V7` secundários, **SubV7 tritonal** compartilhando exatamente o trítono `3ª–7ª`, cadência *backdoor* `iv7 → ♭VII7`, `7M` e `m7`).
      - Controles de **Intensidade (`1–3`)**, preservação de **Melodia** (score `%` de compatibilidade de notas comuns e *guide tones* do trítono), **Manter Baixo**, **Travar Tônica Final**, botão **Variar** e troca individual de candidatos por compasso (`customSwaps`).
    - **Comparador A × B Lado a Lado, Curva SVG & Áudio Web Audio (`renderReharmCompareSVG`, `ensureReharmAudioGraph`, `playReharmSlotAB`, `toggleReharmPlayback`, `playReharmTritoneAudio`)**:
      - Grafo Web Audio dedicado com limiter (`−4 dB`) e barramento grave (`triangle` + filtro passa-baixas 420 Hz) para evidenciar condução cromática de baixo e resoluções de trítono.
      - Reprodução comparativa **▶ A (Original)**, **▶ B (Reharmonizada)**, **⇄ A → B** (sequência completa), **⇄ Ouvir Slot A→B** por compasso e **♪ Trítono**, além de subdivisão automática em compassos duplos (`ii–V`, `IV→♯IV°`, `V7→subV7`).
      - Gráfico **SVG Comparador de Tensão A × B** (curva original tracejada verde × curva reharmonizada sólida lilás), cards A/B lado a lado com mini-diagramas SVG e aba **Tabela & ChordPro** com justificativa harmônica e exportação de relatório (Copiar / `.TXT`).
    - **Braço SVG Interativo Canhoto/Destro (`displayMode: 'REHARM_LAB'`)**:
      - Três modos de visualização: **Braço A**, **Braço B** e **A↔B (Overlay)** destacando notas de trítono (`TRI` em fúcsia), baixo cromático (`½st` em rosa), notas preservadas (`COM` em esmeralda) e marcador fantasma do baixo original (`A·Bx`), com espelhamento nativo para **Canhoto** e **Destro** (e perspectivas Diagrama/Músico).
    - **Exportação Direta & Integração (`/viola/index.html`)**:
      - Registrada como recurso **#31** (`reharmonizacao`) na Estação 1 (*Harmonia & Acordes*, agora com 9 ferramentas; `31` recursos totais no estúdio), botão de acesso rápido na Visão Geral (`Reharmonização (Smart Reharm)`), atalho `[Espaço]` para Play/Parar A→B, persistência sanitizada (`loadViolaState`/`saveViolaState`), parada limpa em `stopAllAudio()` e exportação em 1 clique para **Caderno de Cifras (Fase 27)**, **Estúdio de Baixarias (Fase 24)** e **Looper 4 Pistas (Fase 21 — Pistas 2 e 3 com compassos divididos)**.
      - **Validação E2E em Chrome Headless (sem erros JS):** confirmados `toolsCount = 31`, `bodyOverflowY = hidden`, zero `NaN`/`undefined`, correção do parâmetro `bassSemi = -1` em `at()` (eliminando inversões espúrias em diminutos), saídas harmônicas reais validadas nos 4 estilos, 5 presets, importação ChordPro do Caderno, alternância `A / B / A↔B`, troca `Canhoto → Destro`, ponte Fase 28 → Fase 29 e exportações para Caderno, Baixarias e Looper 4P. `nexus-vault/index.html` permaneceu intacto.

- **23/12/2026 — Sessão 28** (Fase 28 Concluída):
  - **Analisador de Acordes & Harmonia Funcional de Cifras / Progressões Livres (`/viola/index.html` + `nexus-vault/js/tab-viola.js`)**:
    - **Parser Multiformato & Detector Tonal (`haParseChordToken`, `haParseProgressionInput`, `haIsChordProText`, `haScoreCandidateKey`, `haDetectKeyCandidates`)**:
      - Suporte nativo a **3 formatos de entrada**: progressões livres com barras/espaços (`| E | C#7 | F#m | B7 |`), **ChordPro** (`[E]letra...`) e **cifras tradicionais empilhadas** (acordes em linha acima da letra, via `convertStackedToChordPro`), com distinção robusta entre tags de seção (`[INTRO]`, `[FINAL]`, `[ABERTURA]`) e acordes entre colchetes.
      - Algoritmo de detecção tonal avaliando **24 tonalidades (12 Maiores + 12 Menores)** considerando diatonismo, início/fim na tônica, cadências `V(7) → I(i)` / `IV → I`, dominantes secundárias, substituições tritonais e empréstimo modal, com Top 3 candidatos clicáveis e trava manual de tom.
      - Importação em 1 clique de qualquer música do **Caderno de Cifras (Fase 27)** preservando seções e transposição ativa no palco.
    - **Motor de Análise Funcional Contextual (`haAnalyzeChordSequence`, `HARMONY_ANALYZER_FN_META`, `HARMONY_ANALYZER_PRESETS`)**:
      - Classificação contextual de cada acorde olhando antecessor e sucessor: **Tônica**, **Subdominante**, **Dominante** (incluindo `V7` harmônica em tom menor), **Dominante Secundária (`V7/X` e `iiø/v`)**, **Substituição Tritonal (`subV7/X` com cálculo do trítono compartilhado)**, **Empréstimo Modal (`♭VI`, `♭VII`, `iv`, `♭III`, `iiø`, `II` lídio de Folia, `IV7` dórico, `I7` mixolídio e terça de Picardia)** e **Diminutos de Passagem** com grafia cromática correta (`♯I°`, `♯II°`, `♯IV°` ascendentes vs descendentes).
      - Análise de inversões (`/3`, `/5`, `/7`), movimento cromático/diatônico do baixo e detecção automática de cadências (`ii–V–I`, `Plagal Menor`, `Épica ♭VI–♭VII–I`, `SubV7 Tritonal`, `V7/X` e passagens cromáticas com diminuto).
      - 6 presets curados prontos para estudo: *Estradão & Dominantes Secundárias (E)*, *Modão com Empréstimo Modal & ♯IV° (E)*, *Guarânia em Bm com SubV7 Tritonal (Bm)*, *Choro & Cadeia de Diminutos (G)*, *Folia Lídia & Cadência Mixolídia (D)* e *Sertanejo Sofisticado & SubV7 em Cadeia (A)*.
    - **Escalas, Duadas (3ªs/6ªs), Curva de Tensão SVG & Web Audio (`HARMONY_ANALYZER_EXTRA_SCALES`, `haComputeDuadStepsForScale`, `renderTensionMapSVG`, `ensureHarmonyAnalyzerAudioGraph`, `toggleHarmonySequencePlayback`)**:
      - Biblioteca estendida de escalas (*Lídio ♭7 / Acústica*, *Frígio*, *Lócrio*, *Lócrio ♮2*, *Frígio Dominante / Mixolídio ♭9♭13*, *Diminuta Tom–Semitom de 8 notas*, *Menor Harmônica*, *Menor Melódica* e *Alterada*) integrada a `MODAL_SCALES` e `IMPROV_EXTRA_MODES`.
      - Cálculo e audição Web Audio API pura de **Acordes**, **Escalas sugeridas**, **Duadas em Terças e Sextas** (suportando escalas de 7 e 8 notas) e **Sequenciador da Progressão Completa** com limiter (`−4 dB`), pulso opcional de baixo e destaque sincronizado no braço SVG.
      - Projeção sincronizada no braço principal SVG (`displayMode: 'HARMONY_ANALYZER'`) nos modos **Acorde**, **Escala**, **3ªs** e **6ªs**, mais mini-diagramas SVG nos cards — 100% compatíveis com **Canhoto** e **Destro** (e perspectivas Diagrama/Músico).
      - **Mapa Visual de Tensão / Resolução Harmônica** em SVG responsivo com zonas *Tensão / Movimento / Repouso*, curva Bézier, setas de resolução (`V→I`, `V/X`, `subV`, `½st`) e pontos clicáveis.
    - **Integração & Exportações (`/viola/index.html`)**:
      - Registrada como recurso **#30** (`harmonia-funcional`) na Estação 1 (*Harmonia & Acordes*, agora com 8 ferramentas; `30` recursos totais no estúdio), botão de acesso rápido na Visão Geral (`Harmonia Funcional`), atalho `[Espaço]` para Play/Parar, exportação em 1 clique para **Looper 4 Pistas (Fase 21 — Pistas 2 e 3)**, **Estúdio de Baixarias (Fase 24 — `customBars`)** e relatório analítico (Copiar / `.TXT`), persistência sanitizada (`loadViolaState`/`saveViolaState`) e parada limpa em `stopAllAudio()`.
      - **Validação E2E em Chrome Headless (sem erros fatais JS):** validados os 6 presets, parser `stacked`, importação ChordPro do Caderno, os 4 modos do braço SVG (`scale`, `duad3`, `duad6`, `shape`), alternância `Canhoto → Destro`, exportações para Baixarias e Looper 4P, ausência de `NaN`/`undefined` e layout sem rolagem externa no `body` (`overflow-y: hidden`). `nexus-vault/index.html` permaneceu intacto.

- **21/12/2026 — Sessão 27** (Fase 27 Concluída):
  - **Caderno de Cifras, Setlist & Teleprompter de Palco com Transposição Instantânea (`/viola/index.html` + `nexus-vault/js/tab-viola.js`)**:
    - **Biblioteca de Repertório & Gerenciador de Setlists (`DEFAULT_SONGBOOK_SONGS`, `DEFAULT_SONGBOOK_SETLISTS`, `renderSongbookSection`, `bindSongbookEvents`)**:
      - Acervo inicial com 6 cifras didáticas/domínio público completas (*Moda do Estradão em Mi*, *Pagode da Porteira em Lá*, *Alvorada da Folia*, *Toada da Ribeira*, *Guarânia do Vale Verde* e *Cateretê do Cruzeiro*) e 2 setlists prontos (*Roda de Viola* e *Noite de Seresta & Toadas*).
      - CRUD completo de cifras (criar, editar, duplicar, excluir) e setlists (criar, renomear, excluir, adicionar/remover e reordenar `▲`/`▼` a fila de palco), busca textual em tempo real, filtros por ritmo e tom, importação/exportação JSON e exportação `.TXT` da cifra já transposta.
    - **Motor de Transposição Instantânea & Editor ChordPro (`parseStageChordSymbol`, `sbTransposeChordSymbol`, `sbShouldUseFlats`, `convertStackedToChordPro`, `parseChordProSong`)**:
      - Transposição algorítmica de `−11` a `+11` semitons preservando extensões (`7`, `m7`, `7M`, `°`, `ø`, `sus4`, `add9`) e baixos invertidos (`/G#`, `/F#`), com seleção enarmônica automática ou manual (`♯` / `♭`), leitura de Capotraste (tom soando vs forma) e transposição permanente no editor.
      - Conversor automático de cifras tradicionais coladas (acordes em linha acima da letra) para colchetes `[Acorde]` inline e pré-visualização ao vivo sincronizada.
    - **Diagramas SVG Sincronizados Canhoto/Destro & Áudio Web Audio (`resolveStageChordVoicings`, `renderMiniChordDiagramSVG`, `ensureSongbookAudioGraph`, `playSongbookChordAudio`, `startSongbookPulse`)**:
      - Resolução de shapes para **Viola Cebolão em Mi**, **Viola Cebolão em Ré** (mapeamento intervalar exato `+2 st`), **Violão 6 cordas** e demais afinações históricas da plataforma (com priorização de baixos invertidos `/3`, `/5`).
      - Mini-diagramas SVG horizontais espelhados nativamente para **Canhoto** (pestana à direita) e **Destro** (pestana à esquerda), respeitando perspectiva *Diagrama* / *Músico*, com projeção sincronizada no braço principal SVG (`displayMode: 'SONG_BOOK'`), alternância de voicings ao clicar repetidamente no acorde e dedilhado Web Audio API protegido por limiter (`−4 dB`).
      - Pulso de metrônomo Lookahead sincronizado ao BPM e compasso da música (`2/4`, `3/4`, `4/4`, `6/8`) com indicador visual em ambos os modos (embutido e fullscreen).
    - **Teleprompter de Palco Sem Rolagem Externa (`toggleSongbookScroll`, `songbookScrollTick`, `navigateSongbookSetlist`)**:
      - Modo embutido com altura travada (`overflow-y-auto`) e **Tela Cheia Palco** (`fixed inset-0`, zero rolagem externa), tema alto contraste **OLED** (`#000000`, cifras em âmbar e letras em branco), opção **2 Colunas**, barra de progresso clicável, ajuste fino de fonte (`14–40 px`) e velocidade (`0.40×–2.50×`).
      - Rolagem `requestAnimationFrame` com acumulador fracionário calibrada pelo BPM/compasso e atalhos completos de pedal/teclado: `[Espaço]` (Play/Pausa), `[←]`/`[→]` (Setlist), `[↑]`/`[↓]` (velocidade ou passo), `[+]`/`[−]` (fonte), `[T]`/`[G]` (tom), `[M]` (pulso), `[C]` (OLED), `[R]` (topo), `[F]`/`[Esc]` (Tela Palco).
    - **Integração na Plataforma Independente (`/viola/index.html`)**:
      - Registrada como recurso #29 (`caderno-cifras`) na Estação 2 (*Repertório & Tablaturas*) com `defaultShowFretboard: true`, botão de acesso rápido na Visão Geral (`Caderno & Teleprompter`), contadores atualizados (`28` → `29`), persistência sanitizada (`loadViolaState`/`saveViolaState`) e parada limpa em `stopAllAudio()`, mantendo `nexus-vault/index.html` intacto.

- **20/12/2026 — Sessão 26** (Fase 26 Concluída):
  - **Laboratório de Leitura Rítmica, Partitura ↔ Tablatura & Compassos Compostos (`/viola/index.html` + `nexus-vault/js/tab-viola.js`)**:
    - **Renderizador Vetorial SVG Sincronizado (`renderRhythmScoreSVG`, `rhythmClefSvg`, `rhythmRestSvg`, `midiToWrittenStaffNote`)**:
      - Pauta tradicional de 5 linhas em **Clave de Sol Oitavada (`8` subscrito)** com armadura de clave dinâmica (sustenidos/bemóis em `E`, `A`, `D`, `G`, `C`, `F`, `Em`, `Bm`), acidentes ocorrentes rastreados por compasso (`♯`, `♭`, `♮`), linhas suplementares inferiores/superiores, cabeças vazias/preenchidas com ponto de aumento, hastes e bandeiras, barras de ligação (*beams*) inteligentes agrupadas por pulso, **colchetes de tercina (`3`)**, **ligaduras de prolongamento (*tie slurs*)** e pausas vetoriais (semibreve/mínima/semínima/colcheia/semicolcheia).
      - Tablatura numérica (5 pares de viola / 6 cordas de violão respeitando a perspectiva `diagram`/`player`) alinhada exatamente no mesmo eixo X de cada evento, contagem silábica/métrica abaixo da TAB e cursor **Playhead a 60 FPS** sincronizado a `audioCtx.currentTime`.
    - **Compassos Simples, Compostos & Hemiolas Caipiras (`RHYTHM_TIME_SIGNATURES`, `RHYTHM_PRESETS_CATALOG`, `generateProceduralRhythmData`)**:
      - Base racional exata em **`24` ticks por semínima** (sem deriva de ponto flutuante para semicolcheia `6`, tercina `8`, colcheia `12`, colcheia pontuada `18`, semínima `24`, semínima pontuada `36`, mínima `48`, semibreve `96`).
      - Suporte nativo a **`2/4`, `3/4`, `4/4`** (simples, pulso `♩=`) e **`6/8`, `9/8`, `12/8`** (compostos, pulso `♩.=`) com alternância real de **Hemiola Caipira** (`6/8 ↔ 3/4`, `9/8` cruzado e `12/8` `4×3 ↔ 3×4`), alterando beaming, guias verticais e acentuação do clique Lookahead.
      - Catálogo de **7 estudos canônicos** (*Cururu*, *Pagode com Síncopes & Ligadura*, *Guarânia com Tercinas*, *Ponteio/Choro 4/4*, *Toada/Chamamé 6/8 Hemiola*, *Folia Devocional 9/8* e *Balada Sertaneja 12/8*) + **Gerador Procedural Determinístico (1ª Vista)** por semente (`rhythmMulberry32`) com 3 níveis, 1/2/4 compassos, armadura selecionável e duetos opcionais em 3ªs/6ªs.
      - Modos de leitura **Ambas**, **Só Pauta** (mascara dígitos da TAB com `?`) e **Só TAB** (oculta alturas da pauta).
    - **Metrônomo Lookahead Web Audio & Ditado Rítmico Interativo (`ensureRhythmAudioGraph`, `scheduleRhythmLoopTick`, `startRhythmMicCapture`, `registerRhythmTapHit`, `evaluateRhythmDictation`)**:
      - Grafo Web Audio com barramentos separados protegidos por `DynamicsCompressorNode` (limiter em −4 dB), Count-In de 1 compasso, Loop, velocidades didáticas (`50%`, `75%`, `100%`, `120%`) e camada opcional de tampo (`playWoodTap`).
      - Modo **Ditado Rítmico** com ocultação opcional da partitura, escuta + captura automática por **Pad de Toque** (`pointerdown`), **Teclado (`T`, `K` e `Espaço`)** e **Microfone RMS** (`AnalyserNode`, passa-altas 85 Hz, limiar ajustável `-50..-10 dB`, janela refratária 90 ms).
      - Avaliação temporal 1-para-1 ignorando notas ligadas de continuação: pontuação `%`, desvio médio `±ms`, tendência (*Adiantado* / *Equilibrado* / *Atrasado*), extras/faltantes e histórico persistido (`attempts`, `avgScore`, `bestScore`, `streak`).
    - **Conversão Bidirecional Partitura ↔ Editor de Tablaturas & Braço SVG (`exportRhythmToTabEditor`, `importTabEditorToRhythmLab`, `displayMode: 'RHYTHM'`)**:
      - Exportação para o **Editor de Tablaturas (Fase 7)** preservando compasso (`9/8` e `12/8` adicionados ao `<select id="viola-tab-sig-select">`), pausas e ligaduras (`playPonteioEvent` atualizado).
      - Importação direta da Tablatura (**`← Importar da Tab`** e botão **`→ Partitura`** no Editor de Tablaturas) quantizando durações para ticks musicais e dividindo automaticamente notas que cruzam barra de compasso via ligadura.
      - Projeção sincronizada no braço SVG (Canhoto/Destro) com destaque da nota ativa (`LIG` em azul para ligaduras) e prévia da próxima (`PRÓX`).
    - **Integração em `/viola/index.html` e Persistência (`loadViolaState`/`saveViolaState`)**:
      - Registrada como recurso #28 (`leitura-ritmica`) na Estação 2 (*Repertório & Tablaturas*) com `defaultShowFretboard: true`, botão de acesso rápido na Visão Geral (`Leitura Rítmica & Partitura`), contadores atualizados (`27` → `28`) e parada limpa em `stopAllAudio()`, mantendo `nexus-vault/index.html` intacto.

- **17/12/2026 — Sessão 25** (Fase 25 Concluída):
  - **Estúdio de Arpejos, Dedilhados Clássicos (P-I-M-A) & Independência de Polegar (`/viola/index.html` + `nexus-vault/js/tab-viola.js`)**:
    - **Catálogo de Padrões & Mapeador Adaptativo de Cordas (`ARPEJO_FINGERS_META`, `ARPEJO_PATTERNS_CATALOG`, `ARPEJO_PROGRESSIONS_CATALOG`, `resolveArpeggioCourseSlots`, `getArpejoActiveBars`, `generateArpejoSequence`)**:
      - 6 padrões clássicos e caipiras completos: *Toada Arpejada Clássica (`6/8` `p-i-m-a-m-i`)*, *Guarânia P-I-M-A com Baixo Alternado (`3/4`)*, *Ponteio com Bordão Alternado / Travis Caipira (`4/4`)*, *Choro Arpejado & Baixo Caminhante (`2/4` semicolcheias)*, *Harpejo em Cebolão / Efeito Campanella (`4/4`)* e *Estudo Motor de Independência (`p` vs `i-m-a`)*.
      - Mapeador inteligente `resolveArpeggioCourseSlots()` que adapta dinamicamente `p₁`, `p₂`, `p₃`, `i`, `m`, `a` e pinças simultâneas (`p+a`, `p+m`, `p+i`, `m+a`) a qualquer acorde em todas as 8 afinações de Viola Caipira e no Violão Padrão 6 cordas, ignorando automaticamente cordas abafadas (`-1`) e priorizando fundamental e quinta nos bordões.
      - Três origens harmônicas integradas: *Progressões Caipiras Curadas (5 ciclos)*, *Acorde do Campo Harmônico* (21 tonalidades, Tríades e Tétrades, rotação de shapes) e *Qualquer Progressão & Tom* (conectado a `HARMONIC_PROGRESSIONS` com 1 ou 2 compassos por acorde).
      - Matriz visual separando a faixa de **Dedos (`i-m-a`)** e a faixa de **Polegar (`p`)** com editor de fórmula passo a passo, alternância de marcação de melodia oculta (`★`) e restauração do padrão original.
    - **Motor Web Audio com Independência Dinâmica, Melodia Oculta & Aceleração Progressiva (`ensureArpejoAudioGraph`, `syncArpejoAudioBuses`, `synthArpejoPluckWire`, `playArpejoStepAudio`, `arpejoSchedulerTick`, `arpejoRafLoop`)**:
      - Barramentos estéreo separados antes do limiter (`DynamicsCompressorNode` em −4 dB): **Polegar (`p`)** (`135 Hz` peaking warmth, pan `-0.14`) e **Dedos (`i-m-a`)** (`2650 Hz` presence, pan `+0.14`), com sliders contínuos `0%–140%` e controles independentes de **Mute (`M`)** e **Solo (`S`)** em tempo real.
      - **Realce de Nota Melódica Oculta (`computeStepIsHiddenMelody`)**: destaque *apoyando* (`+0%` a `+80%` de ganho e brilho superior) configurável para `Auto`, `p`, `i`, `m`, `a` ou `Off`.
      - Scheduler Lookahead de 25 ms (`scheduleAheadSec = 0.11`) com **Count-In**, **Clique Guia**, **Loop**, velocidades didáticas (`50%`, `75%`, `100%`, `120%`) e **Aceleração Progressiva Automática** (`+2`/`+4`/`+6`/`+8` BPM por ciclo até `100–180` BPM).
    - **Animação Sequencial no Braço SVG (`displayMode: 'ARPEJO'`, `updateArpejoSweepOnFretboard`)**:
      - Projeção das notas do acorde ativo, badges individuais de dedos (`p₁`, `p₂`, `i`, `m`, `a`) na borda da boca espelhados nativamente para **Canhoto** (margem esquerda) e **Destro** (margem direita), conector vertical de pinças simultâneas, arco direcional com cursor animado em 60 FPS (`data-arpejo-cursor`) e destaque dourado (`★`) na melodia oculta.
    - **Exportação para Tablaturas e Looper 4 Pistas (`exportArpejoToTabEditor`, `exportArpejoToLooper`, `playArpejoTabStep`)**:
      - Exportação para o **Editor de Tablaturas (Fase 7)** com suporte em `playPonteioEvent` preservando a articulação `p-i-m-a` e o realce da melodia oculta.
      - Exportação para o **Looper Polifônico de 4 Pistas (Fase 21)** com modo *Split* (`p` na Pista 3 + `i-m-a` na Pista 2) ou pista única e opção *Adaptar acordes à Base ativa do Looper*.
    - **Integração em `/viola/index.html` e Persistência (`loadViolaState`/`saveViolaState`)**:
      - Registrada como recurso #27 (`arpejos-pima`) na Estação 4 (*Ritmos, Modos & Improviso*) com `defaultShowFretboard: true`, botão de acesso rápido na Visão Geral (`Arpejos & P-I-M-A`), atalho `[Espaço]` para Play/Stop e parada limpa em `stopAllAudio()`, mantendo `nexus-vault/index.html` intacto.

- **16/12/2026 — Sessão 24** (Fase 24 Concluída):
  - **Estúdio de Baixarias, Caminhos de Baixo & Condução Contrapontística (`/viola/index.html` + `nexus-vault/js/tab-viola.js`)**:
    - **Motor de Geração Algorítmica & Catálogo de Baixarias (`BAIXARIA_STYLES_CATALOG`, `BAIXARIA_PRESETS_CATALOG`, `generateBaixariaArrangement`, `findBestBassPosition`)**:
      - Suporte a 5 escolas e estilos contrapontísticos: *Modão & Seresta Caipira*, *Choro & Aproximação Cromática*, *Bordão Solto em Pedal & Turina*, *Inversões & Movimento Contrário (`/3`, `/5`)* e *Pagode Sincopado & Repique*, com seletor de densidade (*Calmo*, *Padrão*, *Virtuoso*) e gerador de variações algorítmicas (`Variar Caminho`).
      - Três origens harmônicas integradas: *Catálogo Curado (6 estudos canônicos)*, *Qualquer Progressão & Tom* (conectado às 7 cadências de `HARMONIC_PROGRESSIONS` e aos 21 campos de `HARMONIC_KEYS`, incluindo dominante harmônica `V7` nas menores) e *Editor de Acordes Livre* (montagem de 4 compassos com graus, empréstimo modal, dominantes secundárias e inversões `/3`, `/5`, `/7`).
      - Mapeamento ergonômico automático entre bordões da Viola Caipira (5º e 4º pares, com 3º par opcional) e cordas graves do Violão 6 cordas (6ª, 5ª e 4ª cordas, com 3ª corda opcional) em todas as afinações da plataforma.
    - **Sequenciador Lookahead & Diferenciação Acústica Bordão Grave ↔ Cantadeira Oitavada (`ensureBaixariaAudioGraph`, `synthBaixariaWire`, `playBaixariaStepAudio`, `baixariaSchedulerTick`)**:
      - Grafo Web Audio protegido por `DynamicsCompressorNode` (limiter em −4 dB) com barramentos estéreo independentes para **Bordão Grave** (`120 Hz` peaking boost e corte morno de polpa), **Cantadeira Oitavada `+8ª`** (`2350 Hz` presence peaking e ataque cristalino de unha/dedeira) e **Acompanhamento Harmônico nos Agudos** opcional.
      - Controles de *Modo Acústico* (`Auto Par`, `Só Bordão`, `Cantadeira +8ª`), slider contínuo *Mix Bordão ↔ Cantadeira (0–100%)*, andamento (`48–165 BPM`), velocidade didática (`60%`, `80%`, `100%`), Count-In e Loop contínuo.
    - **Projeção Vetorial Animada no Braço SVG (`displayMode: 'BAIXARIA'`, `updateBaixariaSweepOnFretboard`)**:
      - Exibição completa do caminho do compasso atual, próxima nota alvo (`PRÓX`), acordes superiores opcionais (`Ac.`), curva vetorial direcional com cursor animado a 60 FPS, indicador acústico de camada na região da boca (`BORDÃO` / `CANT.+8ª` / `PAR 8ª`) adaptado nativamente a **Canhoto** e **Destro** (e perspectivas Diagrama/Músico), além de audição manual ao clicar em qualquer casa.
    - **Exportação Direta para Tablaturas e Pista 3 do Looper (`exportBaixariaToTabEditor`, `exportBaixariaToLooper`, `playBaixariaTabStep`)**:
      - Exportação em 1 clique para o **Editor de Tablaturas (Fase 7)** com suporte nativo em `playPonteioEvent` preservando a separação acústica `bordao`/`cantadeira` e inversões em cifra (`E/G#`, `D/F#`).
      - Exportação direta para a **Pista 3 (`Baixaria / Base`) do Looper Polifônico (Fase 21)**, com opção de preservar a progressão gerada ou *Adaptar à Base ativa do Looper*.
    - **Integração na Plataforma Independente (`/viola/index.html`)**:
      - Registrada como recurso #26 na Estação 1 (*Harmonia & Acordes*) com `defaultShowFretboard: true`, botão de acesso rápido na Visão Geral (`Baixarias & Baixo`), contagem atualizada para 26 ferramentas em `/viola/index.html`, atalho `[Espaço]` para Play/Stop, persistência sanitizada (`loadViolaState`/`saveViolaState`) e parada limpa em `stopAllAudio()`, mantendo `nexus-vault/index.html` intacto.

- **08/12/2026 — Sessão 23** (Fase 23 Concluída):
  - **Estúdio de Rasqueados, Repiques & Levadas Regionais (`/viola/index.html` + `nexus-vault/js/tab-viola.js`)**:
    - **Motor de Síntese Multi-Cordas Direcional (`computeRasqStepEvents`, `ensureRasqAudioGraph`, `synthRasqFingerPluck`, `synthRasqPercussion`)**:
      - Catálogo de 6 levadas regionais canônicas (`RASQUEADO_LEVADAS_CATALOG`): *Pagode de Viola* (`2/4`, 8 sub-pulsos em semicolcheias), *Cururu* (`2/4`, 8 sub-pulsos), *Cana-Verde* (`2/4`, 8 sub-pulsos), *Guarânia* (`3/4`, 12 sub-pulsos), *Chamamé* (`6/8 ↔ 3/4` hemiola, 12 sub-pulsos) e *Catira / Cateretê* (`2/4`, 8 sub-pulsos).
      - Catálogo de 9 gestos biomecânicos (`RASQUEADO_GESTURES`): *Leque descendente `a-m-i-p`* (`fan_down`), *Leque ascendente `i-m-a`* (`fan_up`), *Rasqueado firme* (`rasqueado_down`), *Polegar no bordão* (`thumb_down`), *Repique de bordão `p↓⇄p↑`* (`thumb_repique`), *Puxada de indicador `i↑`* (`index_up`), *Estalo de caixa `[TAP]`* (`wood_tap`), *Abafamento seco `[CHOCK]`* (`mute_chock`) e *Sustentação / Pausa* (`rest`).
      - Parâmetros contínuos em tempo real: **Micro-latência `p-i-m-a` (4–45 ms)** com curva *Linear* ou *Acelerada*, **Swing / Ginga Regional (0–30%)** preservando a duração exata do compasso, **Brilho Unha/Dedeira (50–150%)** e progressões harmônicas curadas (*Cebolão Mi*, *Moda em Lá*, *Guarânia Bm*, *Campeiro Sol*) ou sincronização direta ao Campo Harmônico ativo.
      - Grafo Web Audio protegido por `DynamicsCompressorNode` (limiter em −4 dB), com modelagem distinta entre polpa do polegar e ataque de unha/dedeira nos pares duplos da viola e cordas simples do violão.
    - **Sequenciador Visual Editável & Trajetória Vetorial 60 FPS no Braço SVG (`renderRasqueadoLabSection`, `renderFretboardSVG` modo `RASQUEADO`, `updateRasqSweepOnFretboard`)**:
      - Grade de 8 ou 12 sub-pulsos com nível de acentuação editável (*Fantasma*, *Normal*, *Forte >*), troca instantânea de gesto por célula e preview imediato ao clicar.
      - Sobreposição vetorial SVG adaptada nativamente para **Canhoto** (margem esquerda de boca/corpo) e **Destro** (margem direita), respeitando ainda as perspectivas *Diagrama* e *Músico*, com cursor animado em 60 FPS, anéis de cruzamento em cada corda e ícones de `TAP`/`CHOCK`/Repique.
    - **Analisador Acústico de Acentuação Rítmica por Envelope RMS (`startRasqMicCapture`, `sampleRasqRmsFrame`, `drawRasqRmsCanvas`)**:
      - Captura via microfone (`AnalyserNode` + filtro passa-altas 85 Hz + ganho ajustável e Noise Gate em dBFS), cálculo contínuo de envoltória RMS, detector de onsets com janela refratária de 85 ms, comparação contra a grade Lookahead (*Desvio Temporal ±ms* e *Aderência de Acento*) e osciloscópio Canvas 2D (`viola-rasq-rms-canvas`), além do botão **Simular** para testes sem microfone.
    - **Exportação Direta para Tablaturas e Looper 4 Pistas (`exportRasqueadoToTabEditor`, `exportRasqueadoToLooper`)**:
      - Exportação em 1 clique para o **Editor de Tablaturas (Fase 7)** com suporte nativo em `playPonteioEvent` e `[CHK]` na pauta digital preservando os micro-atrasos `p-i-m-a`.
      - Exportação direta para as pistas do **Looper Polifônico de 4 Pistas (Fase 21)** com escolha de pista única (`Pista 1..4`) ou divisão automática *Cordas na Pista 3 + Caixa/Chock na Pista 4*, adaptando automaticamente os acordes de cada compasso do Looper e serializando os micro-atrasos em ticks fracionários.
    - **Integração na Plataforma Independente (`/viola/index.html`)**:
      - Registrada como recurso #25 na Estação 4 (*Ritmos, Modos & Improviso*) com `defaultShowFretboard: true`, botão de acesso rápido na Visão Geral, contagem atualizada em `/viola/index.html`, atalho `[Espaço]` para Play/Stop, persistência sanitizada (`loadViolaState`/`saveViolaState`) e parada limpa em `stopAllAudio()`, sem alterações em `nexus-vault/index.html`.

- **20/11/2026 — Sessão 22** (Fase 22 Concluída):
  - **Laboratório de Técnicas Expressivas Caipiras & Biomecânica de Mão (`/viola/index.html` + `nexus-vault/js/tab-viola.js`)**:
    - **Motor de Síntese Física Web Audio API (`synthExpressiveCourse`, `ensureExpressiveAudioGraph`, `triggerExpressiveMechanicalNoise`)**:
      - Modelagem acústica fiel nos 5 pares da viola (tratamento de pares uníssonos 1–2 e oitavados 3–5) e nas 6 cordas do violão, protegida por `DynamicsCompressorNode` (limiter em −4 dB):
        - *Hammer-On (`hammer_on`)*: ataque inicial com transição contínua para a casa superior sem novo transiente de palheta, ajuste suave do filtro passa-baixas e micro-burst mecânico passa-banda em 1850 Hz simulando o impacto do dedo na madeira.
        - *Pull-Off (`pull_off`)*: salto para a casa inferior ou corda solta com micro-impulso dinâmico de tração lateral da polpa e abertura controlada de brilho.
        - *Slide Contínuo (`slide`)*: glissando real usando `osc.frequency.exponentialRampToValueAtTime`, rampa sincronizada de filtro passa-baixas e ruído friccional sutil para arrastes de 2+ casas (incluindo arrastes paralelos em terças e sextas).
        - *Trinado Caipira (`trill`)*: oscilações balísticas rápidas (4–7 alternâncias contínuas) estabilizando na nota principal.
        - *Harmônico Artificial de Oitava (`art_harmonic`)*: supressão da fundamental (~6%) e ressonância cristalina da 2ª parcial (`2·f₀`) e 4ª parcial (`4·f₀`) com filtro ressonante e longo decaimento vítreo.
        - *Abafado de Palma (`palm_mute`)*: filtro passa-baixas fechado em queda rápida (`860 Hz` → `1.12·f₀`), decaimento percussivo seco e pulso hipotenar em 210 Hz.
    - **Exercícios Progressivos Cronometrados com Metrônomo Lookahead (`EXPRESSIVE_EXERCISES_CATALOG`, `expressiveSchedulerTick`, `expressiveRafLoop`)**:
      - Catálogo de 8 estudos cobrindo Nível 1 (Fundamentos) até Nível 3 (Virtuosismo), incluindo *Escalada de Hammer-On em Terças & Bordão*, *Cascata de Pull-Offs para Cordas Soltas*, *Arrastes em Sextas do Estradão*, *Trinado Lírico de Folia & Turina*, *Campainhas de Harmônico Artificial (+12)*, *Baixaria Abafada (Palm Mute) & Repique*, *Fraseado Expressivo de Pagode (H/P + Slide)* e *Ponteio Pantaneiro Completo (6 Técnicas)*.
      - Scheduler Lookahead de 25 ms (`scheduleAheadSec = 0.11`) com **Count-In** configurável de 1 compasso, **Clique Guia**, seleção de velocidades didáticas (`50%`, `75%`, `100%`, `120%`), Loop contínuo e **Aceleração Progressiva Automática (+4 BPM por ciclo)**.
      - **Bancada Sandbox Interativa**: disparo imediato ao clicar em qualquer casa do braço SVG com escolha de técnica, alcance (`+1`, `+2`, `+3`, `−2`, `Para Solta`), modo *Dueto Paralelo* e gravação direta em *Minha Frase Sandbox*.
    - **Projeção Vetorial Animada & Biomecânica Canhoto/Destro (`renderFretboardSVG` modo `EXPRESSIVE`, `renderExpressiveBiomechSVG`)**:
      - Sobreposição vetorial SVG adaptada nativamente para **Canhoto** e **Destro** (e perspectivas Diagrama/Músico): arcos Bézier com setas para `H`/`P`, trilhas tracejadas de `Slide` com cursor dourado animado em 60 FPS (`data-exp-slide-cursor`), onda senoidal para `Trinado`, losango nodal `◇ +12` com linha `L/2` no Harmônico Artificial e faixa de contato `PALM MUTE (RASTILHO)` ancorada no limite do corpo.
      - Painel dedicado de **Biomecânica de Mão** atualizado dinamicamente a cada passo com diagrama vetorial de ângulos/vetores de força (*F*<sub>n</sub> / *F*<sub>t</sub>), medidor de carga tendínea e orientações específicas por mão conforme Canhoto ou Destro.
    - **Exportação para o Editor de Tablaturas (`exportExpressiveToTabEditor` + extensão em `playPonteioEvent`)**:
      - Exportação em 1 clique da frase do catálogo ou Sandbox para um novo projeto no Editor de Tablaturas (Fase 7), preservando metadados `expressive` para reprodução física autêntica dentro do próprio editor.
    - **Integração na Plataforma Independente (`/viola/index.html`)**:
      - Adicionada como recurso #24 na Estação 4 (*Ritmos, Modos & Improviso*) com `defaultShowFretboard: true`, botão de acesso rápido na Visão Geral, contagem atualizada em `/viola/index.html`, atalho `[Espaço]` para Play/Stop no Lab, persistência sanitizada (`loadViolaState`/`saveViolaState`) e parada limpa em `stopAllAudio()`, mantendo `nexus-vault/index.html` intacto.

- **19/11/2026 — Sessão 21** (Fase 21 Concluída):
  - **Estúdio de Improviso Modal, Backing Tracks Caipiras & Looper Polifônico de 4 Pistas (`/viola/index.html` + `nexus-vault/js/tab-viola.js`)**:
    - **Gerador de Bases Harmônicas Caipiras com Mix de 3 Stems (`IMPROVISO_BACKING_CATALOG`, `scheduleBackingBarTick`)**:
      - 5 bases canônicas completas em 8 compassos com síntese Web Audio API pura em stems independentes (**Violão Base** em Pan `-35%`, **Viola Base** com pares oitavados em Pan `+35%` e **Percussão de Caixa/Tampo** centralizada, cada qual com slider de volume e botão Mute):
        - *Cururu em Mi* (`cururu_em_mi`, 2/4, 94 BPM: `| E | E | B7 | B7 | A | B7 | E | B7 |`).
        - *Pagode em Lá* (`pagode_em_la`, 2/4 em semicolcheias com repique de caixa duplo, 100 BPM: `| A | A | E7 | E7 | D | E7 | A | E7 |`).
        - *Toada em Sol* (`toada_em_sol`, 6/8 seresteiro, 76 BPM: `| G | Em | C | D7 | G | D7 | G | D7 |`).
        - *Guarânia em Si Menor* (`guarania_em_si_menor`, 3/4 romântico, 78 BPM: `| Bm | Bm | Em | Em | A7 | D | F#7 | Bm |` incluindo modo *Frígio Dominante* sobre `F#7`).
        - *Folia Lídia em Ré* (`folia_lidia_em_re`, 3/4 devocional, 84 BPM: `| D | E | D | E | G | A7 | D | D |`).
    - **Looper Polifônico de 4 Pistas Sincronizado ao Lookahead (`improvSchedulerTick`, `ensureImprovAudioGraph`, `drawLooperTimelineCanvas`)**:
      - Scheduler Lookahead dedicado de 25 ms (`scheduleAheadSec = 0.10`) com Count-In opcional de 1 compasso, duração selecionável (`2`, `4` ou `8` compassos) e quantização em 4 grades (`1/4 Semínima`, `1/8 Colcheia`, `1/16 Semicolcheia` e `Livre 1/64`).
      - 4 pistas polifônicas com armamento quantizado na cabeça do ciclo (`armed` → `recording` → fechamento automático ou contínuo), **Overdubbing em camadas (`pendingOverdub` → `overdub`)**, **Undo seletivo** por camada de overdub, **Mute (`M`) / Solo (`S`)** arbitrados no grafo Web Audio API via `GainNode`, **Balanço Estéreo Pan (`L100` a `R100`)** via `StereoPannerNode`, 4 timbres selecionáveis (*Viola Brilhante*, *Viola Ponteio Doce*, *Violão Base / Baixaria*, *Percussão Caixa & Tampo*), Limiter mestre de proteção (`DynamicsCompressorNode` em −4 dB) e gerador instantâneo de jam/frases modais (`seedLooperTrack`, `loadFullJamDemo`).
      - Timeline gráfica em **Canvas 2D (`viola-looper-canvas`)** a 60 FPS exibindo as 4 pistas, régua de compassos/acordes, blocos de notas/duetos/percussão e playhead sincronizado.
      - Exportação em 1 clique para o **Editor de Tablaturas (Fase 7)** via `exportLooperToTabEditor()`.
    - **Guia Visual Instantâneo no Braço SVG & Pads de Improviso (`displayMode: 'IMPROVISO'`, `getImprovBarGuideSpec`)**:
      - Atualização em tempo real do braço SVG Canhoto/Destro a cada mudança de compasso da base, com 3 modos de projeção (`Modos`, `Duadas` em 3ªs/6ªs via `computeModalDuadStepsForConfig` e `Híbrido`), alternância entre *Auto por Acorde* ou trava manual modal, e captura direta ao clicar nas casas do braço SVG (com opção *Dueto Auto 3ª/6ª*), nos 8 Pads Modais + Pads Percussivos (`TAP`/`CHOCK`) ou pelos atalhos de teclado `[1–8]`, `[Q]`, `[W]` e `[Espaço]`.
    - **Integração na Plataforma Independente (`/viola/index.html`)**:
      - Adicionada como recurso #23 na Estação 4 (*Ritmos, Modos & Improviso*) com `defaultShowFretboard: true`, botão de acesso rápido na Visão Geral, contagem dinâmica automática no shell de `/viola/index.html`, persistência sanitizada no `LocalStorage` (`loadViolaState`/`saveViolaState`) e parada limpa em `stopAllAudio()`, sem modificações em `nexus-vault/index.html`.

- **18/11/2026 — Sessão 20** (Fase 20 Concluída):
  - **Simulador de Captação Acústica, Microfonia & Equalização Paramétrica de Palco (`StagePickupEQ`)**:
    - **Modelagem Física de Captação Dupla & Polaridade (`ensureStageAudioPipeline`, `computeStageResponseAtFreq`)**:
      - Ramo **Piezo de Rastilho**: filtro passa-altas mecânico em 75 Hz, pico característico de cristal piezo em 3.3 kHz (+4.5 dB, Q=2.4) e roll-off suave acima de 7.5 kHz, com alta imunidade à realimentação acústica.
      - Ramo **Condensador Interno de Boca**: ressonância de Helmholtz calibrada ao instrumento ativo (`112 Hz` na Viola Cebolão, `106 Hz` nas afinações regionais fundas, `96 Hz` no Violão 6 cordas), brilho arejado em 6.8 kHz (+3.0 dB) e atraso de propagação acústica real de `0.42 ms` (`DelayNode`).
      - **Blend Contínuo (0–100%) & Inversão de Fase (0° / 180°)**: soma vetorial complexa no domínio da frequência e no grafo Web Audio API revelando cancelamentos e somas de fase autênticos entre rastilho e boca.
    - **Motor Anti-Microfonia & Filtro Notch Cirúrgico (`computeStageFeedbackMetrics`, `autoKillStageFeedback`)**:
      - Cálculo dinâmico do **Índice de Risco de Microfonia (0–99%)** cruzando ganho de retorno de palco, proporção de condensador no blend, resposta líquida na ressonância Helmholtz (`f₁`) e 2º modo de tampo (`f₂`) e atenuação do Notch.
      - Filtro **Notch Paramétrico (60–250 Hz, −24 a 0 dB, Q 4.0–24.0)** com botão **Auto-Notch (Kill Feedback)** em 1 clique e modo didático seguro *Sim. Howl* (injeção limitada de ressonância controlada para demonstrar o corte instantâneo do Notch).
    - **Equalizador Paramétrico Interativo de 5 Bandas & Analisador FFT em Canvas 2D (`drawStageEqCanvas`, `viola-stage-eq-canvas`)**:
      - 5 bandas (`B1 Grave/Corpo lowshelf`, `B2 Médio-Grave peaking`, `B3 Médio/Turina peaking`, `B4 Presença/Piezo peaking`, `B5 Agudo/Ar highshelf`) implementadas com `BiquadFilterNode` reais e matemática complexa exata do *Audio EQ Cookbook*.
      - Gráfico logarítmico (20 Hz–20 kHz) com nós arrastáveis diretamente no Canvas (Bandas 1–5 e Notch `N`), sobreposição da curva bruta de captação (âmbar tracejada), curva total resultante (ciano/esmeralda), zona de perigo de feedback e analisador de espectro FFT em tempo real.
    - **Presets de Palco/Estúdio, Integridade de Áudio & Comparador A/B (`STAGE_PICKUP_PRESETS`)**:
      - 6 presets prontos: *Trio Sertanejo Ao Vivo*, *Gravação em Condenser Stereo*, *Ponteio Solista em Auditório*, *Retorno Crítico (Fase 180° + Notch)*, *Violão Acústico / Seresta de Palco* e *Direct Box Neutro (Flat / Bypass)*.
      - Comparador A/B sem cliques (`btn-stage-ab-bypass`), proteção por **Safety Limiter** (`DynamicsCompressorNode` brickwall em −6 dB, razão 20:1), 4 fontes de audição (*Arpejo Solto*, *Ponteio 6ªs*, *Rasqueado* e *Mic / Linha Ao Vivo* com proteção contra realimentação em alto-falantes) e cópia de **Rider Técnico de Mesa** para a área de transferência.
    - **Integração Nativa Canhoto/Destro & Braço SVG (`renderStagePickupSchematicSVG`, `displayMode: 'STAGE_EQ'`)**:
      - Diagrama esquemático espelhado entre **Canhoto** (corpo à esquerda, braço à direita) e **Destro** (braço à esquerda, corpo à direita).
      - Novo modo `🎚 Captação & Palco` no braço SVG interativo destacando notas sujeitas à ressonância de caixa / status do Notch (`NOTCH`) e roteando o áudio de cada casa clicada diretamente pela cadeia Piezo/Mic + Notch + EQ 5 Bandas + Limiter.

- **17/11/2026 — Sessão 19** (Fase 19 Concluída):
  - **Afinador Estroboscópico de Alta Precisão com Análise de Harmônicos Superiores (`StrobeTuner`)**:
    - **Visualizador Circular Estroboscópico em Canvas 2D (`drawStrobeCanvas`, `viola-strobe-canvas`)**:
      - Disco de laboratório com 4 anéis estroboscópicos concêntricos giratórios (`STROBE_RING_SPECS`: `1x` Fundamental / 8 segs, `2x` Oitava / 16 segs, `4x` Dupla Oitava / 32 segs e `8x` Milicêntrico / 64 segs) com rotação em 60 FPS proporcional ao desvio em cents (sentido horário quando agudo, anti-horário quando grave, travamento esmeralda dentro de `±0.5¢`).
      - Calibração de diapasão Lá (`referenceA4`: 430.0 a 446.0 Hz), seleção de amortecimento (`fast`, `medium`, `precision`) e modo alvo (`Automático Cromático` ou trava manual em qualquer par/corda, inclusive seleção individual entre *Bordão Grave* e *Cantadeira +8ª* nos pares oitavados 3, 4 e 5).
      - Suporte a 3 temperamentos (`STROBE_TEMPERAMENTS`): *Temperamento Igual (12-TET)*, *Cebolão Doce Caipira* (3ª maior pura −13.7¢ e 5ª justa +2.0¢ para ressonância sem batimentos no acorde aberto) e *Justa Pura (Ptolomeu 5-Limit)*.
    - **Motor DSP Sub-Cent & Analisador Espectral de 8 Harmônicos (`detectSubCentPitch`, `analyzeEightHarmonics`)**:
      - Detecção fundamental via YIN combinada com refinamento por autocorrelação multiperíodo sub-amostra (passo de 0.05 amostra com ajuste parabólico) atingindo resolução de `0.1¢`.
      - Varredura FFT em `AnalyserNode` de 8192 bins com interpolação parabólica em dB nos primeiros 8 harmônicos (`H1`–`H8`), regressão ponderada do coeficiente de inarmonicidade *B* de Fletcher ($f_n = n f_1 \sqrt{1 + B n^2}$), cálculo de estiramento na 8ª parcial (`H8`), razão ímpar/par e índice de pureza timbrística.
      - Gráfico espectral dedicado em Canvas 2D (`viola-strobe-harmonics-canvas`) sobrepondo barras dB de `H1`–`H8` e a curva teórica de inarmonicidade, além de tabela numérica completa em tempo real.
      - **Simulador Acústico Integrado de Corda Rígida**: síntese aditiva Web Audio com 8 osciladores harmônicos reais injetados no mesmo `AnalyserNode` (com sliders ao vivo de desafinação `±25.0¢` em passos de `0.1¢` e inarmonicidade *B*, além de toggle audível), funcionando em paralelo ao modo **Microfone Real**.
    - **Módulo de Entonação & Compensação Milimétrica de Rastilho e Pestana (`computeCourseIntonation`, `renderIntonationBlueprintSVG`)**:
      - Cálculo analítico exato do recuo de rastilho $C_s = L(r - 1)/(2 - r)$ (com $r = 2^{\Delta c_{12}/1200}$) para a 12ª casa, verificação residual na 19ª casa, ajuste de compensação de pestana e captura direta em 1 clique da leitura estroboscópica ao vivo.
      - Planta SVG interativa da escala compensada (`viola-intonation-svg-wrap`) espelhável nativamente entre **Modo Canhoto** (pestana à direita, rastilho à esquerda) e **Modo Destro** (pestana à esquerda, rastilho à direita), mais projeção dedicada no braço virtual (`displayMode: 'STROBE'`) e exportação de laudo técnico.
    - **Saneamento Estrutural do `tab-viola.js`**:
      - Corrigidos bugs legados de blocos mal aninhados no modo `PAGODE` dentro de `renderFretboardSVG()`, no manipulador de clique do braço, em `loadViolaState()` / `saveViolaState()`, e declarada `chladniRafId` para eliminar `ReferenceError` em modo estrito (`'use strict'`).

- **16/11/2026 — Sessão 18** (Fase 18 Concluída):
  - **Gerador de Introduções Clássicas em Pagode de Viola (Tião Carreiro & Masters Pagode Intro Studio)**:
    - **Catálogo Canônico de 8 Introduções Históricas (`PAGODE_INTRO_CATALOG`)**:
      - *Pagode em Brasília (1960 — Tião Carreiro & Pardinho)*: A matriz do pagode de viola em Cebolão em Mi; ataque incisivo no 1º e 2º pares, rasqueado sincopado e repiques estalados no tampo.
      - *A Vaca Já Foi pro Brejo (1983 — Tião Carreiro & Pardinho)*: Ponteio ágil em terças cromáticas e resposta sincopada no bordão.
      - *Chora Viola (1966 — Tião Carreiro & Pardinho)*: Duetos de décimas e oitavas agudas intercaladas com repiques rápidos de polegar.
      - *Carreiro Marvado (1968 — Tião Carreiro & Pardinho)*: Passagem cromática preparando a dominante Si com Sétima (B7) para resolver no acorde Mi Maior.
      - *Cabelo Loiro (1961 — Tião Carreiro & Pardinho)*: Introdução melódica de grande clareza e ritmo marcante na subdominante Lá Maior (A), ideal para quem inicia no pagode.
      - *Pretinho Aleijado (1964 — Tião Carreiro & Pardinho)*: Introdução em staccato enérgico com ponteio entre o 1º e 3º pares, transmitindo pungência dramática.
      - *Amargurado (1973 — Tião Carreiro & Dino Franco)*: Introdução cadenciada de pagode lento/toada com arpejos aveludados e fraseado lírico.
      - *Oi Paixão (1970 — Tião Carreiro & Pardinho)*: Ponteio vertiginoso com palhetada/unhada dupla e síncopes explosivas no 1º par e no tampo.
    - **Motor Algorítmico e Sintetizador Procedural (`generateProceduralPagodeIntro`)**:
      - 5 estilos e escolas de geração em tempo real: *Tradicional (Tião Carreiro)*, *Moderno / Universitário*, *Serrano / Cururu*, *Vertiginoso (Ataque Triplo)* e *Lírico / Sentimental*.
      - Suporte de transposição tonal paramétrica imediata (Mi Padrão, Lá Subdominante, Si com Sétima Dominante B7).
    - **Treinador de Velocidade Progressiva (Speed Ladder Trainer)**:
      - Engine de automação de BPM progressivo: configuração de BPM inicial (50-180), BPM alvo (60-220), incremento por passo e repetições por passo.
      - Aceleração gradual automatizada a cada ciclo executado, promovendo ganho neurocognitivo e memória motora precisa da mão direita e esquerda.
    - **Síntese Web Audio Multi-Timbral**:
      - Modelagem física de cordas duplas de aço encordoadas com micro-detuning de coro brilhante e resposta percussiva de batida e estalo no tampo de madeira ressonante com biquad filters.
    - **Linha do Tempo Visual e Interativa (`viola-pagode-timeline`)**:
      - Visualização passo a passo das 16 subdivisões do compasso canônico com badges táteis de técnica (*Puxado*, *Dedilhado*, *Ligado*, *Dueto*, *Rasqueado*, *Abafado*, *Repique no Tampo*).
      - Escuta e pré-visualização individual de qualquer nota ao clicar em sua célula.
    - **Integração Bidirecional com o Braço SVG Virtual (Canhoto & Destro)**:
      - Modo `🪕 Pagode de Viola` (`displayMode: 'PAGODE'`): projeção em tempo real de todas as posições da digitação no braço da viola, destacando a nota em execução com pulso luminoso âmbar/dourado (`#fbbf24`).
      - Suporte total aos modos Canhoto e Destro com cálculo trigonométrico exato de coordenadas de escala.
      - Escuta interativa: clique nas casas do braço virtual para soar a nota da viola no modo Pagode.
    - **Exportação Multiformato em 1 Clique**:
      - *Exportar p/ Tab*: clona a introdução inteira para o Editor de Tablaturas da Aba 3 para edição, modificação ou impressão.
      - *Copiar ASCII*: gera tablatura em texto formatado com afinação, notas e orientações pedagógicas para a área de transferência.
      - *Copiar Análise*: relatório musicológico completo pronto para estudo.
    - **Persistência de Estado & Sincronização LocalStorage**:
      - Integração nativa com `loadViolaState()` e `saveViolaState()` via `VaultCore`.


- **15/11/2026 — Sessão 17** (Fase 17 Concluída):
  - **Treinador de Solfejo & Ditado Melódico Caipira (Caipira Solfège, Ear Training & Melodic Dictation Studio)**:
    - **Catálogo Sistemático de 12 Intervalos Caipiras Canônicos (`CAIPIRA_INTERVALS_CATALOG`)**:
      - Modelagem etnomusicológica de todos os intervalos da música sertaneja tradicional: *Uníssono Puro (1ª Justa)* (ressonância dos pares 1 e 2 no Cebolão em Mi), *2ª Menor de Apojatura (2m)* (tensão de apojaturas caipiras e lamentos cromáticos), *2ª Maior de Ligadura (2M)* (passo melódico dos ligados e floreios rápidos), *3ª Menor da Saudade (3m)* (nostalgia das modas em tom menor como Moda da Mula Preta), *3ª Maior Caipira (3M)* (a alma dos duetos em terças caboclas), *4ª Justa da Folia (4J)* (solenidade dos hinos rurais de Folia de Reis), *Trítono Caipira / 4ª Aumentada (4A/5d)* (a 4ª lídea característica do sertão e tensão do acorde dominante B7), *5ª Justa do Bordão (5J)* (consonância aberta e sustentação dos bordões soltos), *6ª Menor de Toada (6m)* (salto expressivo e dramático antes do repouso na quinta), *6ª Maior do Estradão (6M)* (o brilho luminoso dos ponteios em sextas de Tião Carreiro), *7ª Menor de Pagode (7m)* (tensão azulada da dominante com sétima propulsora do pagode e cururu), *7ª Maior Romântica (7M)* (a sensível lírica das guarânias e canções modernas de viola) e *8ª Justa Pura (8J)* (a assinatura cósmica dos pares oitavados 3, 4 e 5).
      - Quatro níveis de dificuldade progressiva: *Iniciante da Roça* (1ª, 2M, 3M, 5J, 8J), *Boiadeiro Violeiro* (+ 3m, 4J, 6M), *Cantador do Estradão* (+ 4A/Trítono, 6m, 7m) e *Mestre Tião Carreiro* (todos os 12 intervalos).
    - **Síntese Vocal Acústica de Solfejo por Formantes (`singSolfègeVowel`)**:
      - Modelagem física do trato vocal humano com síntese subtrativa via cascata de filtros passa-faixa ressonantes (`BiquadFilterNode`, Q = 6.0 a 8.0) calibrados nas frequências dos formantes F1 e F2 de cada vogal do português brasileiro (Dó, Dó♯, Ré, Ré♯, Mi, Fá, Fá♯, Sol, Sol♯, Lá, Lá♯, Si).
      - LFO de vibrato laríngeo caipira operando a 5.3 Hz com profundidade de 5.5 cents e curva de início suave após 160ms.
      - Osciladores duplos (dente de serra para riqueza de pregas vocais e triangular para corpo) e envoltória com ataque humano de 60ms.
      - 3 modos de escuta comutáveis: *Viola + Canto (Dueto Acústico)*, *Somente Viola Caipira* (plucked string metálico com tampo de madeira) e *Somente Canto Solfejado*.
      - 3 modos de reprodução intervalar: *Harmônico (Simultâneo)*, *Melódico Ascendente* e *Melódico Descendente*.
    - **Estúdio de Ditado Melódico Caipira & 10 Solos Históricos (`CAIPIRA_DICTATION_PHRASES`)**:
      - Banco de dados curado com temas fundamentais da viola: *Chico Mineiro (Toada de Tonico & Tinoco)*, *O Menino da Porteira (Cururu de Teddy Vieira)*, *Pagode em Brasília (Pagode Virtuoso de Tião Carreiro)*, *Folia de Reis (Melodia Lídea Sagrada)*, *Tristeza do Jeca (Valsa de Angelino de Oliveira)*, *O Rei do Gado (Rasqueado do Sertão)*, *Cururu do Tietê (Ponteio Ribeirinho)*, *Ferrugem (Ponteio Moderno de Almir Sater)*, *Luar do Sertão (Canção Caipira Tradicional)* e *Duelo Canavieiro (Desafio Virtuoso em Pagode)*.
      - *Gerador Procedural Caipira (`generateProceduralDictation`)*: composição algorítmica em tempo real de motivos melódicos inéditos de 5 a 8 notas respeitando os passos conjuntos, saltos típicos e resoluções cadenciais na tônica Mi do Cebolão.
      - Reprodutor dinâmico com controle de velocidade didática (0.75x, 1.0x, 1.25x), realce de notas em sincronismo com o áudio e repetição de notas.
    - **Entrada Dupla Interativa e Braço SVG Virtual (Canhoto & Destro)**:
      - Teclado tártil de 12 notas de solfejo na interface com audição instantânea de sílabas cantadas.
      - Integração direta com o Braço SVG: ao ativar o modo `🎙️ Solfejo & Ditado` (`displayMode: 'SOLFEGE'`), o violeiro pode clicar diretamente nas casas e trastes do braço da viola (espelhado para canhoto ou destro) para transcrever auditivamente as notas do ditado!
      - Marcação visual no braço destacando a tônica em esmeralda, o intervalo em âmbar e as notas ativas da melodia durante a reprodução.
    - **Gamificação de Maestria de Ouvido & Persistência LocalStorage**:
      - Sistema de progressão com 4 patentes: *Iniciante da Roça* (🌱), *Boiadeiro Violeiro* (🐎), *Cantador do Estradão* (🪕) e *Mestre Tião Carreiro* (👑).
      - Recompensas de XP por acertos, contadores de sequência em chamas (streak com multiplicador), total de testes e taxa de precisão percentual.
      - Avaliação analítica passo a passo do ditado com feedback comparativo entre notas esperadas e notas digitadas pelo violeiro.
      - Persistência total e restauração de estado no cofre via `loadViolaState()` e `saveViolaState()`.

- **14/11/2026 — Sessão 16** (Fase 16 Concluída):
  - **Simulador Acústico de Madeiras & Ressonâncias Lutherísticas de Chladni (Acoustic Tonewood & Chladni Resonance Simulator)**:
    - **Modelagem Física e Físico-Química de Madeiras Tradicionais da Lutheria de Violas e Violões**:
      - Catálogo paramétrico de tampos: *Pinho Abeto Europeu / Sitka Spruce* (densidade ρ = 430 kg/m³, velocidade do som c = 5200 m/s, módulo de Young E = 12.0 GPa, rigidez flexural D = 28.1 N·m), *Cedro Vermelho Canadense* (ρ = 370, c = 4700, E = 10.2, D = 23.9), *Pinho Araucária / Pinho Brasileiro* (ρ = 510, c = 4900, E = 11.5, D = 26.9) e *Abeto Engelmann* (ρ = 390, c = 5050, E = 11.0, D = 25.8).
      - Catálogo paramétrico de fundos e laterais: *Jacarandá da Bahia* (ρ = 860, c = 4100, E = 12.8, damping η = 0.0055, ressonância cristalina nobre), *Caviúna Paulista* (ρ = 820, c = 4250, E = 13.2, damping η = 0.0058, estalo metálico percussivo), *Mogno Brasileiro* (ρ = 540, c = 4400, E = 10.5, damping η = 0.0080, médios quentes terrosos), *Imbuia Nobre* (ρ = 670, c = 4150, E = 11.2, damping η = 0.0072, grave aveludado profundo) e *Maple Rajado* (ρ = 640, c = 4600, E = 12.2, damping η = 0.0062, definição cirúrgica de requinta).
      - Configuração detalhada de espessura de tampo (2.2 mm refinada de concerto até 3.2 mm robusta de estradão) e sistemas de leque harmônico interno (Leque Tradicional Espanhol, Barragem Radial em X, Leque Caipira Reforçado e Barragem Lattice Reticulada moderna).
      - 5 presets de lutheria consagrados: *Viola Clássica Caipira de Concerto*, *Viola Romântica Canção de Toada*, *Viola Caipira Tradicional do Estradão*, *Viola Sertaneja Moderna de Requinta* e *Violão Clássico de Acompanhamento*.
    - **Simulador Gráfico Interativo de Padrões Nodais de Chladni em Canvas 2D (`viola-chladni-canvas`)**:
      - Simulação física em tempo real de 1.400 partículas de areia fina / sílica livre sobre o tampo da viola com contorno de silhueta de bojo clássico, cintura delgada, roseta decorada e cavalete em jacarandá.
      - Campo de gradiente de força nodal bidimensional F(x,y) = -∇|Ψ(x,y)| que empurra suavemente as partículas para longe das áreas de máxima amplitude vibratória (ventres) em direção às linhas e nós de calmaria vibratória (nós de Chladni).
      - Suporte aos 5 modos canônicos de ressonância modal: *(0,0) Respiratório de Helmholtz / Abertura de Bojo* (~196 Hz), *(1,0) Longitudinal Principal / Balanceio de Tampo* (~293 Hz), *(0,1) Transversal / Flexão de Ombros* (~392 Hz), *(1,1) Anelar de Cavalete / Nó de Cintura* (~523 Hz), *(2,0) Superior de Requinta / Modo de Brilho* (~659 Hz) e modo de *Varredura Livre* (80 Hz a 1000 Hz) ajustável por slider milimétrico.
      - Ativação de excitação vibratória, controle de perturbação estocástica / dispersão de partículas e renderização a 60 FPS com coloração dinâmica por gradiente nodal.
    - **Síntese Acústica Convolutiva & Modelagem Tonal Web Audio API**:
      - Sintetizador com modelagem física de resposta em frequência via cascata de biquad filters: passa-baixas modulado por rigidez flexural (fc em [3400, 6800] Hz), passa-altas de acoplamento de caixa acústica (fc em [70, 105] Hz), pico de ressonância de tampo e pico de corte dos médios de fundo/laterais.
      - 4 modos de audição analítica:
        - *Tap Tone do Tampo*: simulação de pancada percussiva no nó nodal do cavalete para aferição da frequência fundamental f0 de afinação do tampo solto.
        - *Arpejo Caipira Cebolão*: arpejo dedilhado em Mi maior aberto com 5 notas soando a riqueza espectral da madeira selecionada.
        - *Rasqueado Aberto de Viola*: batida rítmica completa em leque caipira com decaimento harmônico dependente do fator Q e sustain da combinação.
        - *Comparador A/B de Madeiras*: alternância instantânea entre duas combinações distintas para percepção fina de ataque, brilho e calor harmônico.
    - **Laudo Lutherístico Analítico & Medidores de Performance Acústica**:
      - 4 medidores visuais com preenchimento em gradiente: Velocidade de Resposta a Transientes (%), Sustentação Harmônica / Sustain (%), Projeção e Ganho Acústico no Estradão (%) e Equilíbrio Tonal Espectral (Graves / Médios / Agudos).
      - Tabela de especificações físicas quantitativas (f0 fundamental do tampo, rigidez flexural D, velocidade do som c, densidade média e amortecimento interno η).
      - Parecer do Mestre Luthier com recomendações estilísticas (adequado para pagode, toada, ponteio solo ou serenata) e botão de cópia do relatório técnico formatado para a área de transferência.
    - **Integração Plena com o Braço SVG Virtual (Modo Canhoto & Destro)**:
      - Novo modo de projeção: `🪵 Ressonância Lutherística` (`displayMode: 'TONEWOOD'`).
      - Visualização luminosa dos nós harmônicos naturais da escala acústica nos trastes 12 (1/2 da corda - Harmônico 1 / Oitava, âmbar dourado), 7 (1/3 da corda - Harmônico 2 / Quinta, ciano), 5 (1/4 da corda - Harmônico 3 / Dupla Oitava, esmeralda), 4 e 9 (1/5 da corda - Harmônico 4 / Terça Maior, rosa magenta).
      - Clique interativo nos nós harmônicos reproduzindo o harmônico cristalino natural com filtragem tonal da madeira ativa.
      - Compatibilidade nativa completa com o modo Canhoto espelhado (`isLeftHanded`) e modo Destro.

- **13/11/2026 — Sessão 15** (Fase 15 Concluída):
  - **Gerador de Arranjos Polifônicos & Contraponto Caipira a Duas Violas (Polyphonic Duet & Caipira Counterpoint Studio)**:
    - **Motor de Contraponto Estrito Adaptado à Música Caipira Tradicional**:
      - Modelagem minuciosa dos 4 estilos canônicos de condução de vozes da viola de arame e música caipira de raiz:
        - *Movimento Contrário Estrito (Leque Sonoro)*: enquanto a 1ª Viola sobe em terças melódicas pelas primas e segundinhas, a 2ª Viola desce pelos bordões em baixaria majestosa (ou vice-versa), expandindo o espectro harmônico sem choques de digitação.
        - *Movimento Oblíquo com Pedais Abertos*: sustentação contínua de cordas soltas da afinação Cebolão em Mi (pedal fundamental Mi no 4º par ou pedal dominante Si no 5º par) na 2ª Viola enquanto a 1ª Viola dedilha sextas caipiras lentas.
        - *Diálogo Antifônico (Duelo Fluvial de Violas)*: alternância rápida de pergunta e resposta em semínimas e colcheias com batidas percussivas no tampo [TAP] e abafamentos secos [CHOCK].
        - *Terças & Sextas Diatônicas Conduzidas*: paralelismo vocal canônico caipira em terças nos pares 1 e 2 ou sextas nos pares 1 e 3 com cadência final apoteótica em acorde aberto pleno.
    - **Algoritmo Inteligente Anti-Choque de Cordas Oitavadas (`checkOctaveClash`)**:
      - Mapeamento lutherístico específico para as ordens da viola caipira: os pares 3 (Turina), 4 (Toeira) e 5 (Canotilho) contêm uma corda grave e uma cantadeira fina afinada 12 semitones acima.
      - O motor calcula em tempo real os pitch classes e frequências de ambas as cordas de cada par e previne colisões de semitom (segunda menor dissonante ou atrito acústico áspero) entre a cantadeira aguda do bordão de V2 e as notas dedilhadas por V1 nas primas e segundinhas.
    - **Catálogo Canônico de 6 Duetos Caipiras Curados (`POLYPHONIC_ARRANGEMENTS_CATALOG`)**:
      - `dueto_cururu_rio_tiete`: *Duelo Fluvial no Rio Tietê* (Cururu Antifônico, 2/4 sincopado, 96 BPM) — Perguntas cortantes de V1 respondidas por baixaria de V2 nos bordões e batidas de tampo [TAP].
      - `dueto_moda_sete_quedas`: *Contraponto das Sete Quedas* (Moda Monumental em Movimento Contrário, 2/4 cadenciado, 84 BPM) — Condução severa em leque sonoro abrindo da 2ª até a 9ª casa com clímax em intervalo de 17ª composta.
      - `dueto_pagode_tiao_lourival`: *Pagode Contrapontístico* (Pagode Caipira Virtuoso, 2/4 rápido, 104 BPM) — Repiques em cascata na requinta acompanhados de contratempos sincopados, abafamentos [CHOCK] e [TAP] duplo.
      - `dueto_toada_estrelas_pantanal`: *Toada das Estrelas do Pantanal* (Toada / Querência em 3/4 lírico, 76 BPM) — Movimento oblíquo seresteiro com pedais abertos no Cebolão e sextas dolentes.
      - `dueto_folia_liturgica`: *Devoção dos Três Reis Santos* (Toque de Folia em Modo Lídio, 3/4 solene, 80 BPM) — Contraponto modal canônico com a 4ª aumentada (Lá♯) e imitação canônica entre Mestre e Contra-Mestre.
      - `dueto_choro_cerrado`: *Chorinho do Cerrado* (Choro Caipira, 2/4 sincopado, 92 BPM) — Baixaria contrapontística móvel com cromatismos descendentes em V2 dialogando com arpejos ágeis em V1.
    - **Estúdio do Gerador Algorítmico Procedural de Contraponto (`generateCaipiraCounterpoint`)**:
      - Geração dinâmica de arranjos sob demanda a partir da seleção de parâmetros: Tonalidade (Mi, Lá, Si, Ré, Sol), Condução de Vozes (Contrário, Oblíquo, Antifônico, Terças/Sextas), Métrica (2/4 ou 3/4), Extensão (4 ou 8 compassos) e Nível de Requinta (Padrão ou Virtuoso dobrado).
      - Mapeamento físico automático nos 5 pares da viola na afinação ativa, cálculo analítico de intervalos verticais a cada tempo e inserção instantânea no catálogo com audição imediata.
    - **Sequenciador de Áudio Estéreo Binaural Web Audio API (`pluckMidiNoteSpatial`)**:
      - Palco sonoro imersivo 3D com posicionamento estéreo real via `StereoPannerNode`:
        - 1ª Viola (Requinteira): Palco Esquerdo (Pan = -50%), ataque veloz, ressonância aguda cortante.
        - 2ª Viola (Contra-Mestre): Palco Direito (Pan = +50%), timbre aveludado, encorpado e rico em frequências graves.
      - Mesa de mixagem independente com sliders de volume de 0 a 100% por viola e seletor de modo de escuta comutável: *Dueto Completo (1ª + 2ª Viola)*, *Solo 1ª Viola (Mute V2)* para o usuário treinar a base no instrumento real, e *Solo 2ª Viola (Mute V1)* para o usuário praticar o ponteio solista.
      - Controles didáticos: Play/Pause, Passo a Passo (Anterior/Próximo) com audição isolada do dueto, seletor de velocidade (0.5x, 0.75x, 1.0x, 1.25x) e repetição contínua (Loop).
    - **Régua Interativa de Partitura & Linha do Tempo (`viola-polyphony-strip`)**:
      - Grade com scroll horizontal fluido exibindo cada tempo/compasso com sub-painéis coloridos para V1 (esmeralda/dourado) e V2 (ciano/azul), badges do tipo de movimento, intervalo harmônico resultante e técnicas de mão direita (`p`, `i`, `p+i`, `tap`, `chock`).
      - Cursor neon com animação suave e auto-scroll que acompanha a reprodução de áudio, além de clique em qualquer card para audição instantânea em estéreo.
    - **Integração Plena com o Braço SVG Virtual (Modo Canhoto & Destro)**:
      - Novo modo de projeção: `🎻 Contraponto a Duas Violas` (`displayMode: 'POLYPHONIC'`).
      - Marcações em camada fantasma de todas as posições da peça ao longo das 14 casas com diferenciação cromática entre V1 (`#10b981`) e V2 (`#06b6d4`).
      - Destaque vibrante em tempo real no momento exato em que as notas soam: anel branco e badge `1ª Viola` para a requinta e anel roxo com badge `2ª Viola` para a resposta.
      - Compatibilidade nativa e validada com o Modo Canhoto (`isLeftHanded`) e Destro.
    - **Exportação Multimodal para o Editor de Tablaturas (Fase 7)**:
      - Botão de exportação em 1 clique permitindo escolher entre 3 perspectivas de estudo: *Dueto Mesclado (Ambas as Violas)*, *1ª Viola Solo (Requinta)* ou *2ª Viola Solo (Base/Baixaria)*.
      - Criação automática de novo projeto no Editor de Tablaturas pronto para estudo no metrônomo, edição de novos compassos e download em Canvas HD PNG, PDF ou ASCII.
      - Botão "Copiar Análise" gerando relatório musicológico e contrapontístico completo formatado na área de transferência.

- **12/11/2026 — Sessão 14** (Fase 14 Concluída):
  - **Reconhecedor Auditivo Polifônico de Acordes por Microfone (Live Audio & Polyphonic Chord Pitch Recognizer)**:
    - **Processamento de Sinal de Áudio em Tempo Real (DSP Web Audio API)**:
      - Captura de áudio do microfone em baixa latência (`<20ms`), pré-filtragem passa-altas de 55 Hz (`BiquadFilterNode`, Q=0.7) para corte de ruído mecânico e sub-graves espúrios, controle digital de ganho (`GainNode` com sensibilidade de 50% a 250%) e análise de sinal com buffer de 4096 bins (`AnalyserNode`, smoothing time constant de 0.55).
      - Roteamento passivo de escuta analítica sem envio para `destination`, prevenindo microfonias ou realimentação acústica nos alto-falantes.
    - **Algoritmo Híbrido YIN de Autocorrelação & Peneira Harmônica FFT**:
      - *YIN Temporal de Alta Precisão*: cálculo analítico da função de diferença cumulativa normalizada $d'(\tau)$ com limiar absoluto $\tau = 0.16$ e interpolação parabólica sub-amostra para identificação contínua da frequência fundamental $f_0$, pitch class (0..11) e microdesvio em cents ($\pm 50$ cents).
      - *Peneira Harmônica Espectral (Harmonic Sieve)*: varredura harmônica com ponderação decrescente de energia ($f, 2f, 3f, 4f$) acumulada em vetor cromático normalizado ($\vec{C}[0..11]$), isolando múltiplos harmônicos e identificando notas simultâneas dos 5 pares da viola e 6 cordas do violão.
    - **Motor de Dedução Harmônica & Identificação de Inversões**:
      - Avaliação contínua de matriz de acordes (Tríades Maiores, Menores, Tétrades Dominantes com 7ª, 7M, m7, Extensões add9, sus4 e Diminutos) com cálculo de escore probabilístico e penalização de ruído exterior.
      - Detecção do baixo acústico real para identificação imediata de inversões (Estado Fundamental, 1ª Inversão, 2ª Inversão, 3ª Inversão) e cálculo de percentual de confiança analítica.
    - **Mapeamento Físico de Ordens e Parecer do Mestre Violeiro**:
      - Tradução automática do acorde detectado para a digitação física no instrumento atualmente selecionado (Viola Cebolão em Mi, Ré, Rio Abaixo, Violão, etc.).
      - Avaliação de consonância par a par com classificação cromática em tempo real: Consonância Perfeita (0 a $\pm 5$ cents em esmeralda), Ligeiramente Alta/Baixa ($\pm 6$ a $\pm 20$ cents em âmbar), Desafinada ($> \pm 20$ cents em rosa) ou Abafada/Sem Ataque.
      - Diagnóstico postural e ergonômico em tempo real com dicas sobre pressão de dedos, posicionamento de polegar e compensação de cravelhas.
    - **Canvas Osciloscópico e Medidor Analógico de Cents**:
      - Renderização responsiva a 60 FPS com forma de onda temporal em verde neon, espectro FFT em barras graduadas ciano, pinos luminosos dourados com badges das notas fundamentais identificadas e linha de limiar de ruído (Gate).
      - Medidor analógico com agulha indicadora e display digital em tempo real.
    - **Simulador Acústico Integrado (Acesso Completo Sem Microfone)**:
      - Sintetizador com 8 presets canônicos de viola e violão (E cebolão aberto, B7 tradicional, A caipira, C♯m lamento, F♯m, G♯m, Aadd9 pantaneiro, D folia), simulação de micro-delay de rasqueado e slider de desafinação proposital para testes didáticos e validação sem microfone físico.
    - **Integração Total com o Braço SVG Virtual (Modo Canhoto & Destro)**:
      - Novo modo de projeção no topo do braço: `🎙️ Reconhecedor Polifônico` (`displayMode: 'MIC'`).
      - Visualização imediata das digitações reconhecidas ao vivo com código cromático de intervalos (Tônica esmeralda, Terça ciano, Quinta âmbar, Sétima roxo, Desafinação rosa) e desvio em cents exibido diretamente em cada marcador.
      - Compatibilidade total com Modo Canhoto (`isLeftHanded`) e Destro.
    - **Histórico de Sessão e Clonagem para Tablatura (Fase 7)**:
      - Registro cronológico dos acordes captados na sessão com timestamps e botão "Exportar p/ Tablatura" gerando novo projeto no Editor da Fase 7 em 1 clique, além de exportação de relatório lutherístico para a área de transferência.

- **11/11/2026 — Sessão 13** (Fase 13 Concluída):
  - **Simulador de Capotraste & Transposição Inteligente para Duplas**:
    - **Matriz de Tessitura Vocal e Perfis Tradicionais de Duplas Sertanejas (`VOCAL_DUO_PROFILES`)**:
      - Modelagem minuciosa de 5 perfis canônicos: *Dupla Tradicional Caipira (Tenor Agudo & Barítono Canto Firme — Tião Carreiro & Pardinho, Tonico & Tinoco)*, *Dupla Sertaneja Clássica / Romântica (Tenor Dramático & Tenor Lírico — Milionário & José Rico, Chitãozinho & Xororó)*, *Dupla Caipira Feminina (Soprano & Contralto — Irmãs Galvão, Cascatinha & Inhana)*, *Dupla Mista Seresteira (Voz Feminina & Voz Masculina)* e *Violeiro Solista / Solo Instrumental*.
      - Cálculo algorítmico de extensão em Hz e notas MIDI para 1ª e 2ª voz, zonas de conforto laríngeo, pontos de passaggio críticos e diagnósticos fisiológico-musicais automáticos (Zona Áurea, Extremo Agudo, Extremo Grave, Transição Tensa) com recomendações de ajuste de tonalidade e colocação de capotraste.
    - **Braçadeira Física Móvel no Braço SVG Espelhado (Modo Canhoto & Destro)**:
      - Renderização realista de capotraste da 1ª à 9ª casa com barra de alumínio escovado (`#violaCapoGrad`), borracha protetora, parafuso/rebite recartilhado em latão âmbar (`#d97706`), badge luminoso `CAPO {k}ª` e camada hachurada de bloqueio sonoro na zona inativa atrás da braçadeira (`#deadZonePattern`).
      - Compatibilidade geométrica total com modo Canhoto nativo (pestana à direita, dead-zone à direita, clamp à esquerda do traste) e modo Destro (pestana à esquerda, dead-zone à esquerda, clamp à direita do traste).
    - **Projeção de Acordes Relativos e Equivalência Harmônica Caipira (`displayMode: 'CAPO'`)**:
      - Seleção paramétrica de shapes de mão da Viola (Shapes de E, A, D) e do Violão (Shapes de E, D, A, C, G) com dedução matemática em tempo real dos acordes reais gerados pelo Capo (I, IV, V7, vi, ii, iii).
      - Identificação visual das cordas soltas no Capo (`0c (Capo)`) em âmbar luminoso, notas digitas presas em esmeralda vibrante e camada fantasma com os outros graus da progressão.
    - **Matriz de Transposição Viola (Cebolão) ⟷ Violão de Acompanhamento**:
      - Recomendações instantâneas em 1 clique ("Usar Capo 2 na Viola e Capo 2 no Violão", "Tocar Solto na Viola e Capo 4 no Violão"), resolvendo o eterno desafio de duplas de violeiro e violonista tocarem no mesmo tom sem choques de digitação ou cordas emboladas.
    - **Sintetizador Polifônico Multitrack Web Audio API com Formantes Vocais**:
      - Síntese acústica demonstrativa combinando arpejo da Viola Caipira com síntese de formantes para 1ª Voz (formante agudo e ressonância de máscara) e 2ª Voz (formante encorpado de peito).
      - Filtro de escuta seletiva: *Dueto Completo (1ª + 2ª + Viola)*, *Só 1ª Voz*, *Só 2ª Voz*, *Só Viola*, além de controle de velocidade e repetição em loop contínuo.
    - **Exportação Direta para o Editor de Tablaturas (Fase 7)**:
      - Botão "Exportar para Editor de Tablaturas", gerando compassos editáveis com voicings relativos e notas reais mapeadas para estudo, reprodução no metrônomo e impressão/exportação em alta definição.
    - **Desacoplamento Arquitetural de Controle**:
      - Eliminação de listeners redundantes em `syncControlValues()`, criando a função canônica `bindEvents()` invocada uma única vez em `mountShell()` e centralização do silenciamento sonoro na rotina `stopAllAudio()` para todos os 11 subsistemas sonoros da Aba 3.

- **10/11/2026 — Sessão 12** (Fase 12 Concluída):
  - **Dicionário de Licks & Frases de Resposta de Folia de Reis**:
    - **Catálogo Canônico de 8 Licks e Toques Tradicionais de Folia (`FOLIA_LICKS_CATALOG`)**:
      - `folia_chegada_porteira`: *Chegada na Porteira & Pedido de Licença* (Cebolão em Mi) — Entrada solene no terreiro com o Mestre subindo até a 11ª casa nas primas (sensível de Dó♯/Ré♯) e Contra-Mestre respondendo com batida de tampo [TAP] e bordão em Si/Mi.
      - `folia_marcha_estradao`: *Marcha do Estradão dos Três Santos Reis* (Cebolão em Mi) — Trote cadenciado da romaria noturna alternando rasqueado aberto e choques percussivos abafados [CHOCK].
      - `folia_saudacao_presepio`: *Louvação Solene ao Presépio e Menino Deus* (Cebolão em Mi) — Toque lírico em compasso 3/4 com o Mestre culminando na 12ª casa (oitava pura) e o Contra-Mestre descendo em sextas sacras de adoração.
      - `folia_dialogo_mestre_resposta`: *Chamada do Mestre & Resposta do Contra-Mestre* (Cebolão em Mi) — Antifonia caipira clássica onde a 1ª viola interroga nos pares agudos e a 2ª viola responde com firmeza nos médios e graves.
      - `folia_pedal_sao_lourenco`: *Toque Devocional em São Lourenço* (Afinação São Lourenço) — Toque cerimonial sustentado sobre o bordão pedal ultragrave em Ré (D2 / 73.4 Hz) no 5º par, ressoando como sino sagrado de madrugada.
      - `folia_contracanto_turina`: *Contracanto Polifônico de Turina & Prima* (Cebolão em Mi) — Polifonia sertaneja independente com a prima (1º par) em melodia ascendente e a turina (3º par) em movimento contrário descendente.
      - `folia_toque_palhaco`: *Dança do Bastião & Batida de Bastões* (Cebolão em Mi) — Síncopes aceleradas em 104 BPM com estalos percussivos no tampo [TAP] e batidas simuladas de cajado dos palhaços da folia.
      - `folia_despedida_abencoada`: *Despedida da Folia & Bênção aos Moradores* (Cebolão em Mi) — Dueto fraterno em terças e sextas descendentes comovidas, agradecendo a acolhida com bênção final em acorde aberto pleno.
    - **Síntese Acústica Realista Web Audio API**:
      - Modelagem de técnicas físicas caipiras: batida percussiva no tampo superior (`playWoodTap`), abafamento seco de palma (`playMuteChock`), rasqueado tradicional (`playRasqueado`), microafinação de pares oitavados (cents) e timbragem distinta para a chamada cortante do Mestre e o aconchego do Contra-Mestre.
    - **Sequenciador Auditivo com Filtro de Papel & Velocidade Didática**:
      - Filtro de Voz comutável em tempo real: *Dueto Completo (Mestre & Contra)*, *Apenas Mestre (1ª Viola)* ou *Apenas Contra-Mestre (2ª Viola)*, permitindo ao estudante praticar o papel oposto ao vivo.
      - Ajustes de velocidade didática (0.5x, 0.75x, 1.0x, 1.25x), botão de repetição contínua (Loop) e navegação passo a passo (Passo Anterior / Próximo).
    - **Régua Visual Interativa de Passos (`viola-folia-steps-strip`)**:
      - Visualização de cada passo com indicação de compasso, tempo, badge colorido de papel (Mestre em âmbar, Contra em ciano, Tutti em esmeralda), digitação nas cordas (Pares e Casas), técnica de mão direita e anotação litúrgica.
      - Cursor luminoso em tempo real acompanhando o áudio e clique individual em qualquer card para audição isolada imediata.
    - **Integração Total com o Braço SVG Virtual (Modo Canhoto & Destro)**:
      - Novo modo de projeção: `👑 Folia de Reis` (`displayMode: 'FOLIA'`).
      - Projeção em camada fantasma de todas as notas da frase ao longo do braço com diferenciação de vozes e destaque vibrante em branco e neon do passo atualmente em execução.
    - **Clonagem em 1 Clique para o Editor de Tablatura (`cloneFoliaToTabEditor`)**:
      - Transposição instantânea da frase litúrgica para um novo projeto no Editor de Tablaturas da Fase 7, pronto para customização, adição de novos compassos, reprodução no metrônomo e exportação em alta definição.
    - **Persistência de Estado e Silenciamento Cruzado**:
      - Salvamento automático de preferências via `loadViolaState`/`saveViolaState` e integração com os mecanismos de parada de áudio mútuo entre todos os módulos da Aba 3.

- **09/11/2026 — Sessão 11** (Fase 11 Concluída):
  - **Gerador de Modulações & Preparação Harmônica Caipira**:
    - **Catálogo Canônico de 15 Fórmulas Modulatórias Caipiras (`CAIPIRA_MODULATIONS_CATALOG`)**:
      - *Dominantes Secundárias Caipiras (V7/X)*:
        - `v7_iv`: *Abrir pro Quarto (I ➔ V7/IV ➔ IV ➔ I)* — A clássica preparação caipira onde a 7ª menor ferida no 1º par (3ª casa) faz a 2ª voz explodir no quarto grau (estilo Tonico & Tinoco e Tião Carreiro).
        - `v7_v`: *Tensão Pré-Refrão (I ➔ V7/V ➔ V7 ➔ I)* — A dominante da dominante (II7) que gera o clímax dramático antes do refrão de cururus e modas de viola.
        - `v7_vi`: *Lamento da Roça (I ➔ V7/vi ➔ vi ➔ V7 ➔ I)* — Preparação lírica para o relativo menor (C♯m no tom de Mi), evocando toadas de saudade (Almir Sater, Pena Branca & Xavantinho, Cascatinha & Inhana).
        - `v7_ii`: *Descida pro Segundo (I ➔ V7/ii ➔ ii ➔ V7 ➔ I)* — Cadência circular seresteira sofisticada (I ➔ VI7 ➔ ii ➔ V7) imortalizada pelo Trio Parada Dura e Milionário & José Rico.
        - `v7_iii`: *Ponteio da Madrugada (I ➔ V7/iii ➔ iii ➔ vi ➔ V7 ➔ I)* — Preparação contemplativa do terceiro grau em toadas pantaneiras introspectivas.
      - *Diminutos de Passagem & Cromatismos Sertanejos (X°)*:
        - `dim_sharp_iv`: *O Rei do Sertão (IV ➔ ♯IV° ➔ I/V ➔ V7 ➔ I)* — O mais icônico e emocionante movimento harmônico de toda a história sertaneja! Linha de baixo cromática ascendente (Lá ➔ Lá♯ ➔ Si) consagrada em *Ainda Ontem Chorei de Saudade*, *Saudade da Minha Terra* e *O Doutor e o Caipira*.
        - `dim_sharp_i`: *Escalada Cromática da Terra (I ➔ ♯I° ➔ ii ➔ V7 ➔ I)* — Conexão tensa do primeiro ao segundo grau com o baixo subindo por semitom (Mi ➔ Fá/E♯ ➔ Fá♯).
        - `dim_sharp_ii`: *Ponteio do Cariri (ii ➔ ♯II° ➔ iii ➔ V7 ➔ I)* — Amarra cromática ascendente conectando segundo e terceiro grau para licks rápidos em terças.
        - `dim_flat_iii`: *Lágrima Descendente (iii ➔ ♭III° ➔ ii ➔ V7 ➔ I)* — Condução cromática descendente das vozes (Sol♯ ➔ Sol ➔ Fá♯) em toadas de despedida.
      - *Empréstimo Modal do Homônimo Menor (AEC)*:
        - `aec_flat_vi`: *Grandiosidade do Estradão (I ➔ ♭VI ➔ ♭VII ➔ I)* — A entrada épica e triunfal do acorde de Dó Maior em tom de Mi Maior, abrindo horizontes cinematográficos no estradão.
        - `aec_flat_vii`: *Folia dos Três Reis (I ➔ ♭VII ➔ IV ➔ I)* — A cadência modal subtonal pura das folias de reis de Minas e Goiás (Ré Maior antecedendo Lá e Mi).
        - `aec_minor_iv`: *Subdominante Menor Romântica (I ➔ IV ➔ iv ➔ I)* — O lirismo comovente da terça do quarto grau descendo meio tom (Lá Menor seresteiro).
      - *Modulações Diretas / Subidas de Tom ("Truck Driver's Key Change")*:
        - `mod_half_step_up`: *Clímax de Festival (+1 Semitom: Mi ➔ Fá)* — Subida de meio-tom para a apoteose vocal do último refrão (estilo Zezé Di Camargo & Luciano e Chitãozinho & Xororó).
        - `mod_whole_step_up`: *Duelo das Vozes (+2 Semitons: Mi ➔ Fá♯)* — Elevação heroica de um tom inteiro exigindo máxima tessitura vocal da dupla sertaneja.
        - `mod_to_relative_minor`: *Conto da Noite Escura (Modulação para vi)* — Mudança formal para o relativo menor via segundo cadencial meio-diminuto (iiø - V7 - i).
    - **Simulador Interativo de Pestanas Móveis do Estradão**:
      - Exploração didática das propriedades do braço aberto do Cebolão em Mi: cada traste é uma pestana reta direta produzindo acordes maiores, menores, com sétima ou diminutos sem alterar a forma de mão esquerda.
      - Régua de casas de 0 a 12 com seleção de shape (Maior, Dominante com 7ª, Menor, Diminuto), cálculo de digitação exata nas cordas e botão para dedilhar a pestana móvel imediatamente com síntese Web Audio.
    - **Calculadora de Pontes Harmônicas Caipiras (Transição Livre entre Qualquer Tom)**:
      - Seletores de Tonalidade de Partida e Chegada gerando instantaneamente 3 rotas harmônicas:
        1. *Rota 1: Dominante Direta (V7 ➔ I)*
        2. *Rota 2: Segundo Cadencial Caipira (ii ➔ V7 ➔ I)*
        3. *Rota 3: Ponte Diminuta Cromática Sensível (VII° ➔ I)*
      - Botão de audição imediata sequencial de cada rota com dedilhado harmônico.
    - **Sequenciador Auditivo Web Audio API**:
      - Execução rítmica sincronizada com andamento ajustável (BPM), alternador de estilo (*Rasqueado Caipira* com batida percussiva no tampo vs *Dedilhado Lírico*), modo Loop e auto-scroll do cursor de passos.
      - Régua interativa de compassos com cards detalhados por tempo/acorde (cifra, grau romano, função analítica, baixo sugerido e miniatura de digitação) clicáveis para audição individual.
    - **Integração Plena com o Braço SVG (Modo Canhoto & Destro)**:
      - Novo modo de projeção no topo do braço: `🔀 Modulações Caipiras` (`displayMode: 'MODULATION'`).
      - Destaque em tempo real do acorde ativo no momento exato em que soa: verde esmeralda (`#10b981`) para a tônica, rosa choque vibrante (`#ec4899`) para preparações/diminutos com borda dourada no baixo e ciano (`#06b6d4`) para acordes de resolução.
      - Projeção em camada fantasma translúcida das notas dos próximos acordes da cadeia para treino de antecipação de digitação da mão esquerda.
      - Compatibilidade nativa e testada com o Modo Canhoto (`isLeftHanded`) e Destro.
    - **Persistência de Estado no LocalStorage**:
      - Sincronização automática das preferências (`activeModulationId`, `fromKeyId`, `playStyle`, `isLooping`, `barreFret`, `barreType`, etc.) via `VaultCore`.

---

## 📝 Histórico de Implementações Diárias

- **17/11/2026 — Sessão 19** (Fase 19 Concluída):
  - **Afinador Estroboscópico de Alta Precisão com Análise de Harmônicos Superiores (`StrobeTuner`)**:
    - **Visualizador Circular Estroboscópico em Canvas 2D (`drawStrobeCanvas`, `viola-strobe-canvas`)**:
      - Disco de laboratório com 4 anéis estroboscópicos concêntricos giratórios (`STROBE_RING_SPECS`: `1x` Fundamental / 8 segs, `2x` Oitava / 16 segs, `4x` Dupla Oitava / 32 segs e `8x` Milicêntrico / 64 segs) com rotação em 60 FPS proporcional ao desvio em cents (sentido horário quando agudo, anti-horário quando grave, travamento esmeralda dentro de `±0.5¢`).
      - Calibração de diapasão Lá (`referenceA4`: 430.0 a 446.0 Hz), seleção de amortecimento (`fast`, `medium`, `precision`) e modo alvo (`Automático Cromático` ou trava manual em qualquer par/corda, inclusive seleção individual entre *Bordão Grave* e *Cantadeira +8ª* nos pares oitavados 3, 4 e 5).
      - Suporte a 3 temperamentos (`STROBE_TEMPERAMENTS`): *Temperamento Igual (12-TET)*, *Cebolão Doce Caipira* (3ª maior pura −13.7¢ e 5ª justa +2.0¢ para ressonância sem batimentos no acorde aberto) e *Justa Pura (Ptolomeu 5-Limit)*.
    - **Motor DSP Sub-Cent & Analisador Espectral de 8 Harmônicos (`detectSubCentPitch`, `analyzeEightHarmonics`)**:
      - Detecção fundamental via YIN combinada com refinamento por autocorrelação multiperíodo sub-amostra (passo de 0.05 amostra com ajuste parabólico) atingindo resolução de `0.1¢`.
      - Varredura FFT em `AnalyserNode` de 8192 bins com interpolação parabólica em dB nos primeiros 8 harmônicos (`H1`–`H8`), regressão ponderada do coeficiente de inarmonicidade *B* de Fletcher ($f_n = n f_1 \sqrt{1 + B n^2}$), cálculo de estiramento na 8ª parcial (`H8`), razão ímpar/par e índice de pureza timbrística.
      - Gráfico espectral dedicado em Canvas 2D (`viola-strobe-harmonics-canvas`) sobrepondo barras dB de `H1`–`H8` e a curva teórica de inarmonicidade, além de tabela numérica completa em tempo real.
      - **Simulador Acústico Integrado de Corda Rígida**: síntese aditiva Web Audio com 8 osciladores harmônicos reais injetados no mesmo `AnalyserNode` (com sliders ao vivo de desafinação `±25.0¢` em passos de `0.1¢` e inarmonicidade *B*, além de toggle audível), funcionando em paralelo ao modo **Microfone Real**.
    - **Módulo de Entonação & Compensação Milimétrica de Rastilho e Pestana (`computeCourseIntonation`, `renderIntonationBlueprintSVG`)**:
      - Cálculo analítico exato do recuo de rastilho $C_s = L(r - 1)/(2 - r)$ (com $r = 2^{\Delta c_{12}/1200}$) para a 12ª casa, verificação residual na 19ª casa, ajuste de compensação de pestana e captura direta em 1 clique da leitura estroboscópica ao vivo.
      - Planta SVG interativa da escala compensada (`viola-intonation-svg-wrap`) espelhável nativamente entre **Modo Canhoto** (pestana à direita, rastilho à esquerda) e **Modo Destro** (pestana à esquerda, rastilho à direita), mais projeção dedicada no braço virtual (`displayMode: 'STROBE'`) e exportação de laudo técnico.
    - **Saneamento Estrutural do `tab-viola.js`**:
      - Corrigidos bugs legados de blocos mal aninhados no modo `PAGODE` dentro de `renderFretboardSVG()`, no manipulador de clique do braço, em `loadViolaState()` / `saveViolaState()`, e declarada `chladniRafId` para eliminar `ReferenceError` em modo estrito (`'use strict'`).

- **08/11/2026 — Sessão 10** (Fase 10 Concluída):
  - **Módulo de Afinações Históricas & Regionais Raras (Meia-Guitarra, Rio Acima, São Lourenço e Cana-Verde)**:
    - **Expansão Lutherística & Musicológica do Núcleo do Instrumento**:
      - Adicionadas 4 novas afinações históricas raras à matriz de afinações do estúdio (`INSTRUMENTS`), permitindo uso global em todo o Nexus Vault (braço SVG, afinador acústico, gerador harmônico e calculador de tensão):
        - *Rio Acima em Dó (E4 - C4 - G3/G4 - E3/E4 - C3/C4)*: A mística afinação do diabo do Vale do Jequitinhonha e cerrado mineiro, que soa um acorde puro de Dó Maior nas cordas soltas com uma das sonoridades mais ricas do folclore brasileiro.
        - *Meia-Guitarra (E4 - B3 - G3/G4 - D3/D4 - A2/A3)*: Elo histórico secular entre a guitarra barroca e a viola de arame portuguesa nos sertões de Minas Gerais e Bahia (E-B-G-D-A), afinação em quartas e terças herdada dos séculos XVII e XVIII.
        - *São Lourenço (D4 - B3 - F#3/F#4 - D3/D4 - D2/D3)*: Afinação cerimonial de Folias de Reis e terços cantados com bordão pedal hipnótico em Ré ultragrave (D2 / 73.4 Hz) no 5º par, soando um acorde aberto de Sol ou Ré com baixo pedal contínuo.
        - *Cana-Verde em Si Menor (D4 - B3 - F#3/F#4 - D3/D4 - B2/B3)*: Rara afinação nativamente menor do sertão paulista e goiano (Bm), consagrada na dança tradicional da cana-verde e toadas trágicas de boiadeiro.
    - **Presets de Tensão Mecânica Lutherística Dedicados (`TENSION_PRESETS`)**:
      - Mapeados 4 novos perfis de encordoamento com calibres de fábrica (.009 a .030) e tensões ideais calculadas (50 a 54 kgf), prevenindo estiramento perigoso de bordões ou empenamento de tampos históricos.
      - Sincronização automática entre a troca de instrumento no topo e a calculadora de tensão.
    - **Compêndio Etnomusicológico & Cultural (`HISTORICAL_TUNINGS_CATALOG`)**:
      - Informações completas de contextualização histórica, mitologia cabocla (pactos e causos), geografia cultural, afinação par a par (com oitavas e frequências em Hz), acorde aberto resultante, precauções lutherísticas para transição a partir do Cebolão em Mi e frases tradicionais de demonstração.
    - **Síntese Sonora Web Audio & Reprodutor de Licks Folclóricos**:
      - *Acorde Aberto da Afinação*: sintetiza dedilhado arpejado dos bordões às primas seguido de rasqueado aberto com as cordas soltas puras de cada afinação rara.
      - *Frase / Lick Tradicional Típico*: reprodução melódica passo a passo em tempo real de solos folclóricos clássicos de cada região (Ponteio das Lavadeiras do Jequitinhonha, Toada Antiga da Guitarra Portuguesa, Toque Solene da Folia de Reis, Dança Tradicional da Cana-Verde).
      - Cursor luminoso em tempo real no visualizador de notas do lick e destaque sincronizado no braço SVG virtual.
    - **Assistente Interativo de Reafinação Guiada (Pitch Reference & Guided Re-Tuning)**:
      - Tabela interativa par a par detalhando a nota de destino, intervalo, frequência em Hz e a recomendação prática de manuseio da cravelha (ex: "Aliviar −2 semitons", "Subir +1 semitom", "Cuidado: Tensão Alta").
      - Botões individuais de diapasão para cada par soando a frequência pura como referência auditiva.
      - *Modo Reafinação Guiada Contínua*: dispara uma sequência automatizada dos bordões até as primas com intervalo de 3.2s por par, permitindo ao violeiro manter as mãos no instrumento e nas cravelhas enquanto afina corda por corda guiado pelo estúdio.
    - **Integração com o Braço SVG Virtual (Modo Canhoto & Destro)**:
      - Novo botão de projeção no topo do braço: `🏛️ Afinações Raras` (`displayMode: 'HISTORICAL'`).
      - Identificação cromática de Tônica, Terça e Quinta do acorde aberto nas cordas soltas (pestana traste 0) e marcação em camada fantasma de todas as notas do lick tradicional ao longo do braço.
      - Iluminação neon dourada e esmeralda nas notas do solo em execução em tempo real.
      - Suporte pleno e nativo ao Modo Canhoto (`isLeftHanded`) e Destro.
    - **Persistência de Estado & Sincronização Global**:
      - Integração com `loadViolaState` e `saveViolaState` no LocalStorage via `VaultCore`.

---

## 📝 Histórico de Implementações Diárias

- **17/11/2026 — Sessão 19** (Fase 19 Concluída):
  - **Afinador Estroboscópico de Alta Precisão com Análise de Harmônicos Superiores (`StrobeTuner`)**:
    - **Visualizador Circular Estroboscópico em Canvas 2D (`drawStrobeCanvas`, `viola-strobe-canvas`)**:
      - Disco de laboratório com 4 anéis estroboscópicos concêntricos giratórios (`STROBE_RING_SPECS`: `1x` Fundamental / 8 segs, `2x` Oitava / 16 segs, `4x` Dupla Oitava / 32 segs e `8x` Milicêntrico / 64 segs) com rotação em 60 FPS proporcional ao desvio em cents (sentido horário quando agudo, anti-horário quando grave, travamento esmeralda dentro de `±0.5¢`).
      - Calibração de diapasão Lá (`referenceA4`: 430.0 a 446.0 Hz), seleção de amortecimento (`fast`, `medium`, `precision`) e modo alvo (`Automático Cromático` ou trava manual em qualquer par/corda, inclusive seleção individual entre *Bordão Grave* e *Cantadeira +8ª* nos pares oitavados 3, 4 e 5).
      - Suporte a 3 temperamentos (`STROBE_TEMPERAMENTS`): *Temperamento Igual (12-TET)*, *Cebolão Doce Caipira* (3ª maior pura −13.7¢ e 5ª justa +2.0¢ para ressonância sem batimentos no acorde aberto) e *Justa Pura (Ptolomeu 5-Limit)*.
    - **Motor DSP Sub-Cent & Analisador Espectral de 8 Harmônicos (`detectSubCentPitch`, `analyzeEightHarmonics`)**:
      - Detecção fundamental via YIN combinada com refinamento por autocorrelação multiperíodo sub-amostra (passo de 0.05 amostra com ajuste parabólico) atingindo resolução de `0.1¢`.
      - Varredura FFT em `AnalyserNode` de 8192 bins com interpolação parabólica em dB nos primeiros 8 harmônicos (`H1`–`H8`), regressão ponderada do coeficiente de inarmonicidade *B* de Fletcher ($f_n = n f_1 \sqrt{1 + B n^2}$), cálculo de estiramento na 8ª parcial (`H8`), razão ímpar/par e índice de pureza timbrística.
      - Gráfico espectral dedicado em Canvas 2D (`viola-strobe-harmonics-canvas`) sobrepondo barras dB de `H1`–`H8` e a curva teórica de inarmonicidade, além de tabela numérica completa em tempo real.
      - **Simulador Acústico Integrado de Corda Rígida**: síntese aditiva Web Audio com 8 osciladores harmônicos reais injetados no mesmo `AnalyserNode` (com sliders ao vivo de desafinação `±25.0¢` em passos de `0.1¢` e inarmonicidade *B*, além de toggle audível), funcionando em paralelo ao modo **Microfone Real**.
    - **Módulo de Entonação & Compensação Milimétrica de Rastilho e Pestana (`computeCourseIntonation`, `renderIntonationBlueprintSVG`)**:
      - Cálculo analítico exato do recuo de rastilho $C_s = L(r - 1)/(2 - r)$ (com $r = 2^{\Delta c_{12}/1200}$) para a 12ª casa, verificação residual na 19ª casa, ajuste de compensação de pestana e captura direta em 1 clique da leitura estroboscópica ao vivo.
      - Planta SVG interativa da escala compensada (`viola-intonation-svg-wrap`) espelhável nativamente entre **Modo Canhoto** (pestana à direita, rastilho à esquerda) e **Modo Destro** (pestana à esquerda, rastilho à direita), mais projeção dedicada no braço virtual (`displayMode: 'STROBE'`) e exportação de laudo técnico.
    - **Saneamento Estrutural do `tab-viola.js`**:
      - Corrigidos bugs legados de blocos mal aninhados no modo `PAGODE` dentro de `renderFretboardSVG()`, no manipulador de clique do braço, em `loadViolaState()` / `saveViolaState()`, e declarada `chladniRafId` para eliminar `ReferenceError` em modo estrito (`'use strict'`).

- **08/11/2026 — Sessão 9** (Fase 9 Concluída):
  - **Analisador de Tensão Mecânica e Calibre de Cordas (String Tension & Action Calculator)**:
    - **Física Acústica de Cordas por Mersenne (<em>T</em> = 4 · μ · <em>L</em>² · <em>f</em>²)**:
      - Cálculo analítico exato de tensão mecânica em Newtons (N), quilogramas-força (kgf) e libras (lbs) para cada corda individual e para cada par somado.
      - Tabela calibrada de densidade linear de massa (μ) para Plain Steel, Wound Steel (núcleo hexagonal de aço com bronze 85/15, fósforo bronze ou níquel), Plain Nylon e Wound Nylon.
      - 12 Presets Canônicos de fábrica: Viola Cebolão em Mi (Leve .009, Média .010 e Pesada .011), Cebolão em Ré (Média e Pesada), Rio Abaixo em Sol, Boiadeira, Viola Nylon Especial, Violão Clássico Nylon (EJ45 e EJ46 Alta Tensão), Violão Aço Folk (Extra-Light .010 e Light .012).
      - Ajuste fino individual de calibres com botões `−.001″` e `+.001″`, comprimento de escala vibrante (500 a 700 mm com presets 570, 580, 590, 600, 640, 650, 660 mm) e transposição tonal de afinação (`♭ -2`, `♭ -1`, `Nominal 0`, `♯ +1`) com exibição dinâmica do delta de alívio ou sobrecarga mecânica.
    - **Diagnóstico Lutherístico Estrutural & Saúde do Tampo Harmônico**:
      - Medidor visual tipo gauge com segmentação por faixas de projeto: Zona Segura (≤ 66 kgf Viola / ≤ 44 kgf Violão Nylon / ≤ 75 kgf Violão Aço), Zona de Alerta Moderado e Zona Crítica de Sobretensão.
      - Cálculo de esforço axial de compressão no braço (kgf) com parecer técnico sobre tensor metálico e braços de cedro tradicionais com longarina de jacarandá.
      - Torque e momento fletor no cavalete (<em>M</em> = <em>T</em> · <em>h</em><sub>cavalete</sub> em N·m) e tração tangencial na lâmina de cola do bloco de jacarandá.
      - Pressão descendente no tampo via ângulo de quebra (break angle de 30°) sobre o rastilho de osso.
      - Alertas lutherísticos preventivos contra abaulamento ("belly bulge"), afundamento de boca e colapso de travessas do leque harmônico.
    - **Simulador de Ação de Cordas (Nut & Saddle Setup Calculator)**:
      - 3 Perfis de regulagem alvo: *Solo & Ponteio Ágil (Baixa)*, *Padrão Caipira Versátil (Média / Recomendada)* e *Batida Forte, Pagode & Rasqueado (Alta)*.
      - Sliders interativos para medição da altura real no 1º traste (Pestana) e 12º traste (Rastilho) com diagnóstico de conforto e trastejamento.
      - Teorema geométrico de luthier: cálculo exato de desbaste na base do rastilho em osso (Δ = 2 · |<em>h</em><sub>12</sub> − <em>h</em><sub>alvo</sub>|) com instruções passo a passo para oficina de lutheria (lixamento em superfície plana de vidro com lixa 400).
      - Diagnóstico de aprofundamento ou calçamento de ranhuras da pestana com limas calibradas.
      - **Compensação Especial Canhoto vs Destro**: orientação técnica sobre a inversão do ângulo de oitava do rastilho no modo Canhoto (+1.5 mm a +2.5 mm de recuo na 5ª corda), prevenindo desafinações oitavadas nas casas 7 a 12.
    - **Áudio Interativo Web Audio API**:
      - Botões de audição imediata de cada par com síntese de corda dedilhada e micro-delay de consonância.
      - Botão *Arpejar Instrumento Completo* executando cascata arpejada dos bordões às primas seguida de rasqueado aberto de sustentação harmônica.
    - **Exportador de Relatório Lutherístico**:
      - Botão *Copiar Ficha de Lutheria* gerando relatório técnico completo em texto formatado para arquivamento ou envio ao luthier.
    - **Persistência de Estado & Sincronização Inteligente**:
      - Persistência das medições e preferências em LocalStorage via `VaultCore`.
      - Sincronização automática entre o seletor principal de instrumentos e os presets de tensão.

- **07/11/2026 — Sessão 8** (Fase 8 Concluída):
  - **Treinador de Escalas Modais Caipiras (Modo Lídio, Mixolídio, Dórico, Nordestino, Jônio e Eólio)**:
    - **Mapeamento Teórico e Musicológico Completo dos Modos do Sertão**:
      - *Modo Lídio (1, 2, 3, ♯4, 5, 6, 7)*:
        - Nota característica: **4ª Aumentada (♯4 / trítono lídio)**.
        - Contextualização: A mística das Folias de Reis de Minas e Goiás e introduções atmosféricas de Almir Sater. Sonoridade celestial e aberta que ressoa em harmonia pura sobre o acorde aberto do Cebolão em Mi.
        - Harmonia geradora: Tríades I (`E`), II (`F#`) e vii menor (`D#m`).
      - *Modo Mixolídio (1, 2, 3, 4, 5, 6, ♭7)*:
        - Nota característica: **7ª Menor (♭7)**.
        - Contextualização: A alma rítmica do Cururu, Pagode de Viola de Tião Carreiro, Cateretê paulista e repente nordestino, retirando a sensível clássica europeia e imprimindo o suingue sincopado do cerrado.
        - Harmonia geradora: Tríades I (`E`), ♭VII (`D`) e v menor (`Bm`).
      - *Modo Dórico (1, 2, ♭3, 4, 5, 6, ♭7)*:
        - Notas características: **3ª Menor (♭3) e 6ª Maior (6M)**.
        - Contextualização: O lamento sertanejo do Cariri (*Vaca Estrela e Boi Fubá*), melancolia lírica sem desespero onde a 6ª maior ilumina a dor sertaneja com esperança e dignidade existencial.
        - Harmonia geradora: Tríades i menor (`Em`), IV maior (`A`) e ii menor (`F#m`).
      - *Modo Nordestino / Escala Acústica (1, 2, 3, ♯4, 5, 6, ♭7)*:
        - Notas características: **4ª Aumentada (♯4) e 7ª Menor (♭7)**.
        - Contextualização: Fusão suprema entre o Lídio e o Mixolídio; ponteio veloz de forró pé-de-serra, aboio e literatura de cordel.
        - Harmonia geradora: Acordes I7 (`E7`), II (`F#`) e ♭VII (`D`).
      - *Modo Jônio (1, 2, 3, 4, 5, 6, 7)*: Referência do Cebolão aberto natural e modas festivas.
      - *Modo Eólio (1, 2, ♭3, 4, 5, ♭6, ♭7)*: Toadas de saudade e causos noturnos no estradão.
    - **Integração com o Braço SVG Virtual (Modo Canhoto & Destro)**:
      - Novo botão de projeção direta no topo do braço: `🌟 Modos Caipiras` (`displayMode: 'MODAL'`).
      - Código cromático enriquecido:
        - Tônica (1 / T): Destaque verde esmeralda (`#10b981`) com anel dourado (`#f59e0b`).
        - Nota Característica: Destaque neon rosa vibrante (`#ec4899`) com estrela `★` e anel branco `#ffffff`.
        - 3ª do Modo: Ciano (`#06b6d4`).
        - 5ª Justa: Âmbar (`#f59e0b`).
        - Demais graus modais (2ª, 4ª, 6ª, 7ª): Roxo/Índigo (`#818cf8`).
      - **Filtro de Regiões / Shapes do Braço**:
        - *Braço Completo* (Casas 0 a 14)
        - *Posição Aberta* (Casas 0 a 4)
        - *Meio do Braço* (Casas 4 a 9)
        - *Ponteios Agudos* (Casas 9 a 14)
        - *Apenas Notas Características & Tríades*
    - **Sequenciador & Reprodutor de Exercícios Web Audio API**:
      - 5 categorias de exercícios dinâmicos calculados algorítmicamente para qualquer afinação:
        1. *Subida & Descida Linear*: Fixação de dedilhado e digitação através dos pares.
        2. *Foco na Nota Característica*: Frase caipira cadenciada ressaltando a cor modal.
        3. *Arpejo da Tríade + Nota Modal*: Conexão entre o acorde de base e a melodia.
        4. *Dueto em Terças / Sextas*: Ponteio canônico em dueto nos pares agudos.
        5. *Fraseado Tradicional do Sertão*: Síncopes e repiques rítmicos da folia/baião/lamento.
      - Controles didáticos: Play/Pause, Resetar, Passo a Passo (`◀ Anterior` / `Próxima ▶`), Loop contínuo e 4 velocidades (50%, 75%, 100%, 120%).
      - Régua visual horizontal interativa com scroll suave e iluminação sincronizada das notas em tempo real no braço SVG.
      - Clique em qualquer nota da régua para soar imediatamente e destacar no braço.
      - Botão de audição imediata da escala completa e botões para dedilhar os acordes geradores de cada modo.
    - **Conclusão da Interface do Editor de Tablaturas (Fase 7)**:
      - Implementado renderizador completo de `renderTabEditorSection()` integrando grade de pauta, seletor de composições, técnicas caipiras em 1 clique e exportações.
    - **Persistência Global no LocalStorage**:
      - Sincronização automática do modo ativo, tônica, filtro de região e preferências via `VaultCore`.

- **06/11/2026 — Sessão 7** (Fase 7 Concluída):
  - **Gerador, Editor e Exportador de Tablaturas e Diagramas de Cifras Caipiras**:
    - **Motor de Composição & Edição Completo (5 Pares da Viola & 6 Cordas do Violão)**:
      - Arquitetura de projetos múltiplos armazenados de forma persistente no LocalStorage via `VaultCore`: gerenciador com criação de nova composição, seletor de projetos, edição de título e autor em tempo real, andamento BPM e fórmula de compasso (2/4, 3/4, 4/4, 6/8).
      - Quatro presets canônicos de composições para estudo e base criativa:
        - *Minha Primeira Moda Caipira* (introdução clássica em terças com cascatas, batida no tampo e rasqueado pleno de Mi Maior).
        - *Ponteio em Sextas do Estradão* (modelo canônico de sextas nos pares 1 e 3, estilo Menino da Porteira).
        - *Cururu do Rio Tietê* (síncopes velozes em semicolcheias com repiques e quedas em bordão grave).
        - *Guarânia Pantaneira* (compasso ternário lírico 3/4 com arpejos abertos e ressonância seresteira).
        - *Composição em Branco* (tablatura limpa gerada automaticamente pronta para criação livre).
    - **Integração Bidirecional com o Braço SVG (Modo Canhoto & Destro)**:
      - Novo modo de projeção no topo do braço: `📝 Editor de Tablatura` (`displayMode: 'TAB_EDITOR'`).
      - Marcação em camada fantasma (índigo translúcido) de todas as notas da composição ao longo das 14 casas para visualização global da digitação.
      - Marcadores vibrantes neon violeta e rosa com anel branco no passo ativo em tempo real.
      - **Edição Direta pelo Braço**: clicar em qualquer casa e corda do braço virtual projeta e insere a nota diretamente na coluna ativa da tablatura, emitindo o som acústico imediato!
    - **Grade Interativa de Tablatura (Scroll Horizontal Responsivo)**:
      - Notação de 5 linhas (Viola Caipira) ou 6 linhas (Violão) respeitando tanto a perspectiva 'diagram' (1º agudo no topo) quanto 'player' (grave no topo) e modo Canhoto/Destro.
      - Células de entrada numérica rápida em cada corda (0 a 14) com reprodução sonora imediata na alteração.
      - Identificação e dedução algorítmica automática de acordes a partir das digitações simultâneas via motor harmônico reverso.
      - Barra de ferramentas do passo ativo com técnicas caipiras em 1 clique:
        - `Batida no Tampo [TAP]` (dispara síntese física percussiva `playWoodTap` e limpa notas do passo).
        - `Rasqueado [RASQ]` (aplica rasqueado em leque em todas as cordas com `playRasqueado`).
        - `Terça Caipira [3ª]` (calcula e insere automaticamente dueto em terças diatônicas nos pares 1 e 2).
        - `Sexta Caipira [6ª]` (calcula e insere dueto em sextas nos pares 1 e 3).
        - Controles estruturais: `+ Tempo`, `Duplicar Tempo`, `+ Compasso`, `Limpar Passo` e `Excluir Tempo`.
    - **Importador de Solos Canônicos da Biblioteca (Fase 6 ➔ Editor Fase 7)**:
      - Modal interativo permitindo clonar qualquer um dos 10 solos canônicos da Fase 6 (Pagode em Brasília, Chico Mineiro, Menino da Porteira, O Rei do Gado, Ferrugem, Tristeza do Jeca, etc.) diretamente para o Editor de Tablatura, habilitando o violeiro a customizar e criar suas próprias variações!
    - **Motor de Exportação Multiformato de Alto Padrão**:
      - **1. Exportador em Texto ASCII (.tab / .txt)**:
        - Gera partitura textual universal perfeitamente alinhada em sistemas de 2 compassos, com cifras superiores, técnica de mão direita (RH), régua de tempos e cabeçalho completo (título, autor, afinação, BPM, métrica, orientação canhota/destra).
        - Modal de exportação com visualizador com rolagem, botão de cópia de um clique com feedback visual e download imediato do arquivo `.tab`.
      - **2. Exportador Gráfico de Diagrama / Partitura em Canvas HD (PNG)**:
        - Renderizador vetorial em Canvas 2D em 2x escala (Retina / Alta Resolução): moldura estúdio dark nobre, cabeçalho dourado, pauta detalhada com barras duplas, números de casa em badges contrastantes, acordes destacados e selo Nexus Vault.
        - Download de imagem HD em PNG de 1 clique para redes sociais ou impressão.
      - **3. Sistema de Impressão e PDF**:
        - Janela de impressão dedicada com folha formatada limpa em preto e branco otimizada para folhas A4 sem cortes de margem.
    - **Reprodutor Web Audio API Integrado**:
      - Sequenciador rítmico sincronizado ao BPM da composição com auto-scroll suave do cursor luminoso na tablatura e iluminação sincronizada no braço virtual.
      - Controles de andamento em 4 velocidades didáticas (50%, 75%, 100%, 125%), modo Loop e navegação passo a passo manual.

- **05/11/2026 — Sessão 6** (Fase 6 Concluída):
  - **Biblioteca Expandida de Ponteios & Solos Canônicos de Viola Caipira**:
    - **Repertório Canônico de 10 Clássicos Mapeados**:
      - *Pagode em Brasília* (Tião Carreiro & Lourival dos Santos) — A gênese do Pagode Caipira com repiques em cascata e batida percussiva de tampo.
      - *Chico Mineiro* (Tonico & Francisco Ribeiro) — O lirismo puro do dueto em terças no 1º e 2º par da afinação Cebolão em Mi.
      - *O Menino da Porteira* (Teddy Vieira & Luizinho) — O padrão canônico das sextas caipiras nos pares 1 e 3.
      - *O Rei do Gado* (Teddy Vieira / Tião Carreiro) — A introdução monumental de moda de viola com batida de tampo, terças cortantes partindo da 7ª casa e arremates em bordões graves.
      - *A Vaca Já Foi Pro Brejo* (Tião Carreiro & Lourival dos Santos) — Síncopes aceleradas em semicolcheias com repiques cortados e abafamento seco.
      - *Ferrugem* (Almir Sater) — Estética pantaneira contemporânea com cordas soltas como pedais contínuos e harmonia aberta lírica.
      - *Tristeza do Jeca* (Angelino de Oliveira) — A toada matriz da música caipira paulista com fraseado nostálgico em terças.
      - *Vaca Estrela e Boi Fubá* (Patativa do Assaré) — Lamento sertanejo profundo explorando o lado modal com terceira menor.
      - *Canoeiro* (Almirante / Zé Carreiro & Carreirinho) — O cururu veloz de duelo fluvial com alternância ágil de terças.
      - *Luar do Sertão* (Catulo da Paixão Cearense & João Pernambuco) — Valsa seresteira solene com melodia cantada sobre bordões pontuados.
    - **Reprodutor Interativo com Web Audio API**:
      - Síntese precisa de notas simples, duetos simultâneos (terças/sextas), batidas no tampo da viola (`playWoodTap`) e rasqueados abertos (`playRasqueado`).
      - Controle de andamento didático em 4 velocidades: 50% (Estudo Lento / Digitação), 75% (Moderado), 100% (Andamento Real) e 120% (Virtuosismo Caipira).
      - Modo Loop contínuo para repetição ininterrupta do trecho em treino.
      - Modo Passo a Passo (`[ ◀ Anterior ]` e `[ Próxima ▶ ]`) permitindo ao estudante avançar nota a nota no seu próprio ritmo, ouvindo o som de cada digitação instantaneamente.
    - **Tablatura Digital Caipira Interativa (5 Pares da Viola)**:
      - Renderização responsiva com scroll horizontal fluido e régua de compassos numerados.
      - Notação técnica de mão direita (`p` polegar, `i` indicador, `p+i` dueto pinçado, `rasq` rasqueado, `tap` batida no tampo) e dedilhado sugerido da mão esquerda (`lh`).
      - Cursor neon âmbar ativo que acompanha a execução sonora em tempo real com auto-scroll suave.
      - Interatividade total: clique em qualquer coluna/tempo da tablatura para soar o áudio imediatamente, posicionar o cursor e iluminar no braço virtual.
    - **Integração com Braço SVG (Modo Canhoto & Destro)**:
      - Novo modo de projeção no braço virtual: `🎼 Tablatura & Ponteios` (`displayMode: 'PONTEIO'`).
      - Visualização em camada fantasma (cinza translúcido) de todas as notas do ponteio ao longo do braço, permitindo antecipar os saltos de posição.
      - Destaque vibrante neon dourado e esmeralda nas notas do passo ativo no momento exato em que soam.
      - Compatibilidade nativa com modo Canhoto (pestana à direita) e Destro, e perspectivas "Diagrama" e "Músico".
    - **Ficha Técnica & Dicas do Mestre Violeiro**:
      - Contextualização histórica, tonalidade, afinação recomendada, métrica e dicas ergonômicas de execução prática.
      - Galeria em grid responsiva de 10 obras com seletor rápido sincronizado.
      - Persistência de preferências de estudo no LocalStorage via `VaultCore`.

- **05/11/2026 — Sessão 5** (Fase 5 Concluída):
  - **Treinador Auditivo de Afinação & Pares Oitavados (Acoustic Beats Ear Trainer)**:
    - **Síntese Web Audio de Batimentos Acústicos**:
      - Modelagem física da interferência ondulatória entre cordas de referência e cordas com desafinação controlada em cents (microtons).
      - Tratamento acústico específico para pares uníssonos (1º Prima e 2º Segundinha) e pares oitavados (3º Turina, 4º Toeira e 5º Canotilho: bordão grave fundamental com reforço no 2º harmônico gerando interferência audível com a cantadeira fina aguda).
      - Dois modos de emissão sonora: *Dedilhado Caipira Periódico (Pluck)* com ataque rápido e decaimento natural a cada 2.2s, e *Ressonância Contínua (Drone)* para escuta analítica ininterrupta.
    - **Dois Modos Didáticos de Treino**:
      - *Modo 1: Desafio Auditivo Cego (Ear Training)*: teste cego com 4 patentes de dificuldade (Iniciante da Roça: ±25 a ±45 cents, Boiadeiro Afinador: ±12 a ±25 cents, Mestre Violeiro: ±5 a ±12 cents, Tião Carreiro Lendário: ±1.5 a ±5 cents). O usuário avalia se a corda está Abaixo (Flat), em Consonância Pura (0 cents) ou Acima (Sharp), com feedback técnico imediato, cálculo da frequência de batimento ($f_{\text{beat}} = |f_1 - f_2|$) e 4 botões de escuta comparativa (par desafinado, só bordão puro, só cantadeira, par em consonância pura).
      - *Modo 2: Simulador de Cravelha Manual*: afinação tátil em tempo real com slider contínuo de -60 a +60 cents e botões de micro-ajuste (±1, ±5 cents), permitindo ouvir o batimento desacelerar até zerar em tempo real e validando a afinação com cálculo de erro residual em cents e medalhas de mérito.
    - **Visualizador Osciloscópico de Batimentos em Canvas**:
      - Canvas animado em tempo real com `requestAnimationFrame` renderizando a onda composta resultante e a envoltória de modulação de amplitude.
      - Cortina de radar sensorial às cegas durante os testes não revelados e iluminação verde neon na consonância pura.
    - **Sistema de Maestria, Ranks e Gamificação Caipira**:
      - Patentes: *Iniciante da Roça*, *Peão Violeiro*, *Boiadeiro Afinador*, *Mestre Violeiro de Folia* e *Tião Carreiro Lendário*.
      - Pontuação progressiva, bônus multiplicador por sequências de acertos (Streak), taxa de precisão percentual e persistência em LocalStorage via `VaultCore`.
      - Orientações ergonômicas integradas para tocadores Canhotos (Pestana à direita) e Destros.

- **03/11/2026 — Sessão 4** (Fase 4 Concluída):
  - **Dicionário e Buscador Reverso de Acordes (Canhoto & Destro)**:
    - **Motor Algorítmico de Análise Harmônica Reversa (`analyzeReverseChord`)**:
      - Base exaustiva de fórmulas harmônicas (`REVERSE_CHORD_FORMULAS`): Tríades (Maior, Menor, Diminuto, Aumentado, Sus2, Sus4, Power Chord 5), Tétrades (7M, 7, m7, m(7M), m7(♭5), dim7, 6, m6, 7sus4, 7(♯5), 7(♭5)) e Extensões Caipiras (add9, m(add9), 9, 7M(9), m9, 6/9, 7(♭9), 7(♯9), m7(11), 7(13), 7(♭13)).
      - Suporte a omissões de 5ª típicas da viola caipira e deduções de sonoridades abertas / clusters.
      - Identificação algorítmica da nota do baixo e de inversões clássicas (Estado Fundamental, 1ª Inversão - baixo na 3ª, 2ª Inversão - baixo na 5ª, 3ª Inversão - baixo na 7ª, baixo na 9ª).
      - Análise contextual automática de funções harmônicas nas três tonalidades basilares da viola caipira: Mi Maior (nativa Cebolão), Lá Maior (subdominante) e Si Maior (dominante).
    - **Interface Integrada e Interativa**:
      - Seletores por corda/par com botões rápidos `[X]` (mudo) e casas `0` a `12`, informando em tempo real a nota gerada.
      - Presets de digitações consagradas de viola caipira (E solto, B7 tradicional, A caipira, E7M, F#m, C#m, G#m/B, E7, Aadd9, B7(9) Tião Carreiro, D folia, etc.) e violão.
      - Controles rápidos: "Dedilhar Acorde" (com pares oitavados e delay progressivo), transpositor cromático (`♭ -1` e `♯ +1`), "Todas Soltas (0)" e "Abafar (X)".
    - **Integração com o Braço SVG (Modo Canhoto & Destro)**:
      - Chaveador de modo no topo do braço: `🎵 Campo Harmônico`, `🪕 Escalas Duadas` e `🔍 Buscador Reverso`.
      - Projeção imediata no braço com marcadores cromáticos de intervalos (Tônica verde, Terça ciano, Quinta âmbar, Sétima/Sexta roxo, Extensões rosa) e anel dourado no baixo.
      - Clicar nas casas do braço SVG edita a digitação na hora, reproduz a nota acústica e atualiza a análise em tempo real.

- **02/11/2026 — Sessão 3** (Fase 3 Concluída):
  - **Módulo de Ritmos Tradicionais Caipiras & Padrões de Palhetada no Metrônomo**:
    - **Biblioteca Autêntica de Ritmos Caipiras**:
      - *Cururu Tradicional* (`2/4` cadenciado com batida no tampo)
      - *Pagode de Viola de Tião Carreiro* (`2/4` sincopado com repique de dedos no tampo em semicolcheias)
      - *Cateretê / Catira* (`2/4` com corte abafado seco de palma)
      - *Guarânia Romântica* (`3/4` ternário lento com ressonância profunda)
      - *Toada Caipira* (`6/8` com alternância de bordão, tampo e pares agudos)
      - *Querência / Valsa Caipira* (`3/4` tradicional com baixo no 1º tempo e acordes no 2º e 3º)
    - **Síntese Web Audio Percussiva Realista**:
      - `playWoodTap`: modelagem física do tampo oco de pinho/jacarandá (oscilador triangle 148Hz→45Hz com envelope percussivo rápido + gerador de ruído com filtro passa-banda em 260Hz com Q=3.2).
      - `playThumbBass`: bordão de ataque grave, opcionalmente sincronizado com as notas do acorde ativo no Campo Harmônico (`rhythmChordSync`).
      - `playRasqueado`: dedilhado em leque em todas as cordas com delay escalonado de 8ms entre pares.
      - `playIndexUp`: puxada rápida ascendente nos pares 1º e 2º (prima e segundinha).
      - `playMuteChock`: corte percussivo abafado com ruído passa-banda em 840Hz simulando a mão abafando as cordas de aço.
    - **Régua Interativa de Palhetadas com Guia Visual e Feedback Neon**:
      - Cards dinâmicos exibindo número do pulso (`1`, `1 e`, `2`, `2 e`...), seta direcional (`↓`, `↑`, `✕`, `■`, `·`), técnica e detalhe acústico.
      - Iluminação neon sincronizada em tempo real via `requestAnimationFrame` e fila do lookahead scheduler.
      - Alternância de modo entre **Ritmo Caipira** e **Metrônomo Analítico**, com mixagem de volume da caixa/tampo e clique guia simultâneo opcional.
      - Orientação ergonômica adaptada nativamente para mãos Canhotas e Destras.

- **02/11/2026 — Sessão 2** (Fase 2 Concluída):
  - **Módulo de Estudos de Progressão Harmônica & Cadências Caipiras**:
    - Implementada biblioteca canônica de progressões harmônicas:
      - *Moda & Cururu Tradicional* (`I – IV – V7 – I`)
      - *Toada Sentimental* (`I – V7 – IV – I`)
      - *Turnaround / Lamento Caipira* (`I – vi – ii – V7`)
      - *Moda em Tom Menor* (`i – iv – V7 – i`)
      - *Quatro Acordes Mágicos / Pop Sertanejo* (`I – V – vi – IV`)
      - *Cadência II – V – I com Tétrades* (`ii7 – V7 – I7M`)
      - *Ponteio Diatônico Ascendente* (`I – ii – iii – IV – V`)
    - **Régua Interativa de Compassos**: cards detalhados por compasso com número do compasso, grau romano, nome do acorde, notas formadoras, função harmônica e casas no braço.
    - **Player Sequenciador de Áudio Web Audio**: reprodução contínua da progressão em tempo real sincronizada ao BPM, com dedilhado acústico e atualização dinâmica do braço SVG canhoto/destro.
    - **Controles de Estudo**: seletor de compasso/tempos por acorde (2, 4 ou 8 tempos), alternador de Loop contínuo para treino ininterrupto e clique individual nos cards para estudo ponto a ponto.

- **02/11/2026 — Sessão 1** (Fase 1 Concluída):
  - **Expansão Completa do Campo Harmônico & Shapes**:
    - Mapeadas todas as 12 tonalidades maiores (Mi, Lá, Si, Ré, Sol, Dó, Fá, Si♭, Mi♭, Lá♭, Ré♭, Fá#) e tonalidades menores clássicas.
    - Suporte a alternância dinâmica entre **Tríades** e **Tétrades com 7ª** (`7M`, `m7`, `7`, `m7(♭5)`), com exibição de graus romanos estilizados (`I7M`, `ii7`, `iii7`, `IV7M`, `V7`, `vi7`, `viiø`).
    - Inclusão de biblioteca curada de múltiplos shapes por acorde tanto para Viola Caipira (Cebolão em Mi) quanto para Violão Padrão (6 cordas), com alternador visual de variações de shape ao longo do braço.
    - Atualização do renderizador SVG do braço canhoto/destro com novo código cromático de intervalos (verde para Tônica, ciano para Terça, âmbar para Quinta e roxo para Sétima).
  - Inicialização do sidecar diário do Engenheiro Autônomo e calibração das permissões.
