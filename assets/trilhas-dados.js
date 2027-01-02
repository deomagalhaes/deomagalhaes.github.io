/**
 * Manifesto Editorial Inteligente — Trilhas de Leitura Guiadas & Destaques
 * Autor: Deo Magalhães - Neuropsicólogo e Neurocientista (CRP 04/42784)
 */
(function () {
    const STORAGE_KEY = 'deo_trilhas_progresso_v1';

    const TRILHAS_LEITURA = [
        {
            id: 'foco-execucao-tdah',
            areaBadge: 'Funções Executivas & TDAH',
            categorySlug: 'tdah-tea',
            title: 'Atenção, Bloqueio Executivo & TDAH no Adulto',
            shortDesc: 'Da neuroquímica da dopamina à superação da paralisia de ação, sobrecarga mental e construção sustentável de rotinas.',
            subtitle: 'Uma jornada neuropsicológica para compreender por que procrastinar ou travar diante de tarefas importantes não é falha moral, mas um fenômeno dos circuitos fronto-estriatais.',
            coverImage: 'assets/imagens/hero-2.jpg',
            estimatedTime: '56 min de leitura total',
            clinicalRationale: 'Muitos adultos tentam corrigir a desorganização apenas com cobrança e força de vontade, agravando a exaustão pré-frontal. Esta trilha foi desenhada de baixo para cima: primeiro compreendemos o combustível neuroquímico da motivação (dopamina tônica e fásica), depois mapeamos a arquitetura executiva e o travamento do TDAH, investigamos como as trocas de tarefa, pendências abertas e o masking social drenam a energia cognitiva e, por fim, consolidamos hábitos nos gânglios da base para poupar esforço consciente.',
            steps: [
                {
                    role: 'Base Neuroquímica',
                    readTime: '8 min',
                    title: 'A Neurobiologia da Motivação: Dopamina Tônica, Fásica e o Mito da Falta de Vontade',
                    url: 'artigos/neurobiologia-motivacao-dopamina-tonica-fasica.html',
                    summary: 'Entenda como o cérebro calcula custo energético versus recompensa e por que oscilações dopaminérgicas alteram drasticamente a capacidade de iniciar tarefas.',
                    bridgeNote: 'Compreendido o papel da dopamina na iniciação, o próximo passo é observar como o córtex pré-frontal gerencia prioridades no TDAH adulto.'
                },
                {
                    role: 'Arquitetura Executiva',
                    readTime: '9 min',
                    title: 'Funções Executivas e TDAH no Adulto: Desconstruindo o Mito da Força de Vontade',
                    url: 'artigos/funcoes-executivas-tdah-adulto-mito-forca-vontade.html',
                    summary: 'Memória operacional, controle inibitório e flexibilidade cognitiva: o que realmente acontece quando o maestro cortical opera sob sobrecarga.',
                    bridgeNote: 'Quando essas funções entram em colapso diante de demandas complexas ou ambíguas, surge a paralisia executiva abordada a seguir.'
                },
                {
                    role: 'Mecanismo Clínico',
                    readTime: '8 min',
                    title: 'Bloqueio Executivo e Inércia no TDAH: Quando Querer Agir Não Basta',
                    url: 'artigos/bloqueio-executivo-tdah-inercia.html',
                    summary: 'A anatomia do travamento motor e decisório diante de tarefas urgentes e protocolos práticos de micro-ativação para destravar o início da ação.',
                    bridgeNote: 'Além do bloqueio interno, o ambiente contemporâneo fragmenta o foco a cada notificação — fenômeno explorado na etapa 4.'
                },
                {
                    role: 'Ecologia Atencional',
                    readTime: '7 min',
                    title: 'O Cérebro Fragmentado: Troca de Tarefas e o Custo Oculto do Resíduo de Atenção',
                    url: 'artigos/cerebro-fragmentado-troca-tarefas-residuo-atencao.html',
                    summary: 'Por que alternar rapidamente entre abas e mensagens reduz o QI funcional temporário e deixa rastros neurais que impedem o foco profundo.',
                    bridgeNote: 'Essas tarefas interrompidas permanecem ativas em segundo plano na mente, gerando o Efeito Zeigarnik analisado na próxima leitura.'
                },
                {
                    role: 'Carga Cognitiva',
                    readTime: '8 min',
                    title: 'A Neurobiologia do Efeito Zeigarnik e a Carga Cognitiva das Tarefas Inacabadas',
                    url: 'artigos/a-neurobiologia-do-efeito-zeigarnik-e-a-carga-cognitiva.html',
                    summary: 'Por que o cérebro mantém alarmes acesos para ciclos abertos mesmo na hora do descanso e como externalizar planos acalma a rede frontoparietal.',
                    bridgeNote: 'Somado à carga das tarefas abertas, muitos adultos neurodivergentes gastam reserva metabólica ocultando seus traços no convívio social.'
                },
                {
                    role: 'Custo Metabólico',
                    readTime: '8 min',
                    title: 'A Neurobiologia do Masking Social e do Burnout Neurodivergente: O Custo da Camuflagem no TEA e TDAH',
                    url: 'artigos/a-neurobiologia-do-masking-e-burnout-neurodivergente.html',
                    summary: 'Por que monitorar constantemente expressões, postura e fala para parecer típico sobrecarrega o córtex pré-frontal e precipita o colapso neurodivergente.',
                    bridgeNote: 'Para não depender da memória de trabalho e da hipervigilância social o dia inteiro, encerramos transferindo rotinas essenciais para os gânglios da base.'
                },
                {
                    role: 'Integração & Autonomia',
                    readTime: '8 min',
                    title: 'A Arquitetura dos Hábitos e os Gânglios da Base: Automatizando a Rotina sem Exaustão',
                    url: 'artigos/arquitetura-habitos-ganglios-da-base.html',
                    summary: 'Como pistas contextuais e repetição consistente constroem trilhas neurais estáveis, liberando o córtex pré-frontal para decisões criativas.',
                    bridgeNote: 'Jornada teórica concluída! Utilize abaixo a escala clínica e o laboratório prático para mapear seu próprio perfil executivo.'
                }
            ],
            ecosystem: [
                {
                    type: 'Escala Psicométrica',
                    title: 'Rastreio de Bloqueio Executivo & Inércia',
                    desc: 'Avalie indicadores de paralisia de iniciação, memória de trabalho e regulação da atenção.',
                    url: 'testes/teste-bloqueio-executivo-tdah.html',
                    cta: 'Realizar Autoavaliação →'
                },
                {
                    type: 'Treino Cognitivo',
                    title: 'Desafio Stroop Neuro: Controle Inibitório',
                    desc: 'Exercite o freio atencional e a resistência à interferência em tempo real.',
                    url: 'jogos/jogo-stroop-neuro.html',
                    cta: 'Iniciar Treino →'
                },
                {
                    type: 'Ferramenta Clínica',
                    title: 'Descompositor Neurocognitivo de Tarefas',
                    desc: 'Quebre projetos paralisantes em micro-etapas compatíveis com sua energia atual.',
                    url: 'recursos/descompositor-tarefas.html',
                    cta: 'Abrir Ferramenta →'
                }
            ]
        },
        {
            id: 'vinculos-apego-relacoes',
            areaBadge: 'Vínculos & Apego',
            categorySlug: 'orientacao-familiar',
            title: 'Neuroquímica do Amor, Apego & Relações Íntimas',
            shortDesc: 'Da base segura de Bowlby e da biologia da ocitocina aos padrões adultos de insegurança, conflito e elaboração do luto.',
            subtitle: 'Compreenda como os primeiros mapas relacionais moldam a regulação afetiva a dois, a busca por validação e a reconstrução após rupturas.',
            coverImage: 'assets/imagens/hero-7.jpg',
            estimatedTime: '93 min de leitura total',
            clinicalRationale: 'Relações adultas raramente entram em crise por falta de afeto racional; elas colidem quando sistemas arcaicos de ameaça e apego assumem o volante. Esta sequência parte da fundação evolutiva da Base Segura, mergulha na neuroquímica que diferencia paixão efêmera de vínculo duradouro, examina como estilos inseguros buscam dopamina na aprovação alheia, investiga o ciúme hipervigilante, a rejeição ao afeto e dinâmicas de culpa, e culmina na neurociência da reconstrução diante da perda.',
            steps: [
                {
                    role: 'Fundação Evolutiva',
                    readTime: '8 min',
                    title: 'A Base Segura de John Bowlby: Como o Vínculo Constrói a Coragem de Explorar o Mundo',
                    url: 'artigos/artigo-base-segura-bowlby.html',
                    summary: 'Por que a dependência saudável e a previsibilidade afetiva não geram fragilidade, mas constituem o alicerce biológico da autonomia humana.',
                    bridgeNote: 'Estabelecida a matriz do apego, avançamos para os neurotransmissores e neuropeptídeos que sustentam o laço amoroso.'
                },
                {
                    role: 'Neurobiologia Afetiva',
                    readTime: '8 min',
                    title: 'A Neuroquímica do Vínculo Amoroso: Ocitocina, Vasopressina e Cooperação Profunda',
                    url: 'artigos/neuroquimica-vinculo-amoroso-apego.html',
                    summary: 'A transição da tempestade dopaminérgica da paixão para a segurança calmante dos circuitos oxitocinérgicos de longo prazo.',
                    bridgeNote: 'Quando essa segurança primária falha, formam-se estratégias defensivas que reaparecem nos relacionamentos adultos.'
                },
                {
                    role: 'Clínica dos Padrões',
                    readTime: '9 min',
                    title: 'Teoria do Apego na Vida Adulta: Padrões Afetivos de Ansiedade, Esquiva e Segurança',
                    url: 'artigos/teoria-do-apego-na-vida-adulta-padroes-afetivos.html',
                    summary: 'Identifique a dança entre hiperativação ansiosa e desativação evitativa nos conflitos conjugais e como cultivar segurança adquirida.',
                    bridgeNote: 'Nos padrões inseguros, a autoestima passa a depender excessivamente do olhar externo — tema aprofundado na etapa 4.'
                },
                {
                    role: 'Regulação Social',
                    readTime: '8 min',
                    title: 'Insegurança de Apego, Validação Externa e o Circuito da Dopamina Social',
                    url: 'artigos/inseguranca-apego-validacao-externa-dopamina-social.html',
                    summary: 'Como o medo sutil de rejeição sequestra o sistema de recompensa e transforma aprovação alheia em necessidade compulsiva.',
                    bridgeNote: 'Quando o pavor da perda sequestra a imaginação, o cérebro entra em vigilância afetiva contínua — fenômeno do ciúme obsessivo.'
                },
                {
                    role: 'Hipervigilância Afetiva',
                    readTime: '8 min',
                    title: 'A Neurobiologia do Ciúme Obsessivo e da Hipervigilância Afetiva: Quando o Medo da Perda Corrói a Intimidade',
                    url: 'artigos/a-neurobiologia-do-ciume-obsessivo-e-hipervigilancia-afetiva.html',
                    summary: 'Como o sistema de ameaça transforma sinais ambíguos em certeza de traição e por que o controle compulsivo destrói a confiança que tenta proteger.',
                    bridgeNote: 'No extremo oposto da busca ansiosa, quem aprendeu que intimidade machuca pode reagir com desconforto até diante do carinho genuíno.'
                },
                {
                    role: 'Defesa Contra o Cuidado',
                    readTime: '8 min',
                    title: 'A Neurobiologia da Rejeição ao Afeto e do Medo da Compaixão: Por Que Receber Cuidado Desperta Desconforto',
                    url: 'artigos/a-neurobiologia-da-rejeicao-ao-afeto-e-medo-da-compaixao.html',
                    summary: 'Entenda por que elogios, ternura e acolhimento podem acionar alarmes de desconfiança na amígdala quando a história vincular associou cuidado a vulnerabilidade.',
                    bridgeNote: 'Em relações marcadas por feridas narcísicas ou hipersensibilidade, essas defesas podem assumir formas crônicas de culpa e vitimização.'
                },
                {
                    role: 'Dinâmicas Complexas',
                    readTime: '9 min',
                    title: 'Narcisismo Vulnerável, Vitimização e Culpa nas Relações Íntimas',
                    url: 'artigos/narcisismo-vulneravel-vitimizacao-culpa-relacoes.html',
                    summary: 'Diferencie fragilidade genuína de estratégias inconscientes de controle emocional e aprenda a sustentar limites com lucidez clínica.',
                    bridgeNote: 'Mesmo fora de jogos manipulativos, muitas crises conjugais nascem quando esperamos que o outro adivinhe nossas dores sem que tenhamos coragem de nomeá-las.'
                },
                {
                    role: 'Comunicação Tácita',
                    readTime: '9 min',
                    title: 'A Neurobiologia da Ilusão de Transparência e da Expectativa de Leitura Mental',
                    url: 'artigos/a-neurobiologia-da-ilusao-de-transparencia-e-leitura-mental.html',
                    summary: 'Por que superestimamos o quanto nossa dor é visível por fora (rTPJ), transformamos silêncios em testes de amor e como passar do ressentimento mudo ao pedido claro.',
                    bridgeNote: 'E se por um lado esperamos leitura mental benigna, pelo outro o cérebro sob alerta faz a leitura inversa diante de silêncios e mensagens curtas: presume hostilidade.'
                },
                {
                    role: 'Leitura Defensiva',
                    readTime: '9 min',
                    title: 'A Neurobiologia do Viés de Atribuição Hostil e da Leitura Defensiva de Sinais Ambíguos',
                    url: 'artigos/a-neurobiologia-do-vies-de-atribuicao-hostil-e-leitura-defensiva.html',
                    summary: 'Como a amígdala sob incerteza (Whalen), a queda da mentalização (Fonagy) e o viés de correspondência (Gilbert) transformam mensagens secas ou silêncios em certeza de rejeição e ataque.',
                    bridgeNote: 'Quando a suspeita ou o conflito desembocam em exclusão explícita, o cérebro experimenta a ferida biológica do ostracismo e da dor social.'
                },
                {
                    role: 'Dor da Exclusão',
                    readTime: '9 min',
                    title: 'A Neurobiologia da Dor Social e do Ostracismo: Por Que Ser Excluído Ativa os Mesmos Circuitos da Dor Física',
                    url: 'artigos/a-neurobiologia-da-dor-social-e-do-ostracismo.html',
                    summary: 'Como o paradigma Cyberball e a sobreposição entre dor física e rejeição no dACC, ínsula e SII explicam o impacto visceral da exclusão — e como reconstruir pertencimento digno.',
                    bridgeNote: 'Por fim, quando um vínculo significativo precisa ser encerrado ou é perdido, o cérebro atravessa a neurobiologia do luto.'
                },
                {
                    role: 'Ruptura & Travessia',
                    readTime: '8 min',
                    title: 'A Neurociência do Luto e do Vínculo Rompido: Como o Cérebro Reaprende a Habitar a Ausência',
                    url: 'artigos/a-neurociencia-do-luto-e-do-vinculo-rompido.html',
                    summary: 'Por que a perda aciona redes de dor física e abstinência no núcleo accumbens e como a neuroplasticidade reintegra a biografia afetiva.',
                    bridgeNote: 'Concluída a leitura, explore seu estilo predominante de vinculação nos instrumentos práticos abaixo.'
                }
            ],
            ecosystem: [
                {
                    type: 'Escala Psicométrica',
                    title: 'Inventário de Estilo de Apego Adulto',
                    desc: 'Mapeie suas dimensões de segurança, ansiedade relacional e evitação de intimidade.',
                    url: 'testes/teste-apego.html',
                    cta: 'Descobrir Perfil de Apego →'
                },
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Ilusão de Transparência e Leitura Mental (EMIT-LM / T-75)',
                    desc: 'Avalie ancoragem egocêntrica, testes silenciosos de vínculo, ressentimento tácito e inibição do pedido claro.',
                    url: 'testes/teste-ilusao-transparencia-leitura-mental.html',
                    cta: 'Realizar Escala →'
                },
                {
                    type: 'Treino Neurocognitivo',
                    title: 'Matriz de Clareza Dialógica e Desarme da Ilusão de Transparência (Dia 74)',
                    desc: 'Pratique o teste da opacidade, formule pedidos explícitos e desarme a expectativa de leitura mental.',
                    url: 'jogos/jogo-clareza-dialogica-ilusao-transparencia.html',
                    cta: 'Iniciar Prática →'
                },
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Viés de Atribuição Hostil e Leitura Defensiva (EMVAH-LD / T-85)',
                    desc: 'Avalie salto interpretativo hostil (Dodge), alarme amigdalar na ambiguidade (Whalen), colapso da mentalização (Fonagy) e profecias autorrealizáveis.',
                    url: 'testes/teste-vies-atribuicao-hostil-leitura-defensiva.html',
                    cta: 'Realizar Escala →'
                },
                {
                    type: 'Treino Neurocognitivo',
                    title: 'Matriz de Calibração Intencional e Desarme da Atribuição Hostil (Dia 84)',
                    desc: 'Separe fato sensorial de intenção inferida, gere hipóteses contextuais e alcance a clareza dialógica.',
                    url: 'jogos/jogo-calibracao-intencional-atribuicao-hostil.html',
                    cta: 'Iniciar Prática →'
                },
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Dor Social, Ostracismo e Reconstrução do Pertencimento (EMDSO-PF / T-91)',
                    desc: 'Avalie alarme somático no dACC/SII (Eisenberger; Kross), ameaça às necessidades básicas (Williams), fusão identitária (Young; ACT) e resignação relacional.',
                    url: 'testes/teste-dor-social-ostracismo.html',
                    cta: 'Realizar Escala →'
                },
                {
                    type: 'Treino Neurocognitivo',
                    title: 'Matriz de Enraizamento Social e Desarme do Ostracismo (Dia 90)',
                    desc: 'Ative o freio ventrolateral (rVLPFC), recuse iscas de mendicância por aceitação e alcance vínculos recíprocos dignos.',
                    url: 'jogos/jogo-enraizamento-vagal-desarme-ostracismo.html',
                    cta: 'Iniciar Prática →'
                },
                {
                    type: 'Simulador Relacional',
                    title: 'Matriz de Conflitos & Cooperação',
                    desc: 'Experimente dilemas de confiança, reciprocidade e comunicação sob pressão.',
                    url: 'jogos/jogo-matriz-conflitos.html',
                    cta: 'Jogar Simulador →'
                }
            ]
        },
        {
            id: 'corpo-interocepcao-afetos',
            areaBadge: 'Neurociência dos Afetos',
            categorySlug: 'saude-mental',
            title: 'Corpo, Interocepção, Alexitimia & Regulação Emocional',
            shortDesc: 'Como o cérebro lê sinais viscerais, por que somatizamos quando faltam palavras e a ciência da regulação autonômica.',
            subtitle: 'Uma travessia pela ínsula anterior, marcadores somáticos de Damasio e nervos vagais para reconectar sensação física, palavra e equilíbrio afetivo.',
            coverImage: 'assets/imagens/hero-16.jpg',
            estimatedTime: '68 min de leitura total',
            clinicalRationale: 'Toda emoção começa como uma alteração fisiológica no corpo antes de se tornar um sentimento consciente. Quando bloqueamos a escuta visceral ou não possuímos vocabulário afetivo (alexitimia), o sofrimento não desaparece: ele transborda em tensão muscular, dor crônica e exaustão autonômica. Esta trilha guia você desde a percepção interoceptiva até a nomeação refinada das emoções e a ativação da segurança vagal.',
            steps: [
                {
                    role: 'Escuta Visceral',
                    readTime: '8 min',
                    title: 'A Neurobiologia da Intuição e dos Marcadores Somáticos: Como o Corpo Decide Antes da Razão',
                    url: 'artigos/a-neurobiologia-da-intuicao-e-dos-marcadores-somaticos.html',
                    summary: 'A hipótese de Antonio Damasio sobre como a ínsula anterior e o córtex pré-frontal ventromedial integram sinais viscerais na sabedoria prática.',
                    bridgeNote: 'Mas o que ocorre quando a ponte entre esses sinais viscerais e as áreas da linguagem está desconectada? Entramos no campo da alexitimia.'
                },
                {
                    role: 'Granularidade Afetiva',
                    readTime: '9 min',
                    title: 'A Neurobiologia da Alexitimia e a Desconexão Ínsulo-Pré-Frontal: Quando o Corpo Fala',
                    url: 'artigos/a-neurobiologia-da-alexitimia-e-a-desconexao-insulo-pre-frontal.html',
                    summary: 'Por que a baixa granularidade emocional amplifica a reatividade da amígdala e como dar nome preciso ao afeto reduz a descarga fisiológica.',
                    bridgeNote: 'Muitas vezes, mesmo sentindo a emoção, aprendemos culturalmente a engoli-la — confundindo regulação saudável com supressão.'
                },
                {
                    role: 'Manejo Emocional',
                    readTime: '8 min',
                    title: 'Regulação Emocional vs. Supressão: O Custo Neurofisiológico de Engolir o Choro',
                    url: 'artigos/regulacao-emocional-vs-supressao-engolir-choro.html',
                    summary: 'A diferença clínica entre reavaliação cognitiva (que acalma a amígdala) e supressão expressiva (que eleva a pressão simpática e o cortisol).',
                    bridgeNote: 'Um dos exemplos mais frequentes e silenciosos dessa supressão ocorre com a raiva: quando reprimida, ela vaza pelo corpo e pela agressividade passiva.'
                },
                {
                    role: 'Urgência & Impulso',
                    readTime: '9 min',
                    title: 'A Neurobiologia da Urgência Negativa e da Impulsividade Emocional: Por Que a Dor Psíquica Precipita Atos Que Sabotam o Próprio Futuro',
                    url: 'artigos/a-neurobiologia-da-urgencia-negativa-e-impulsividade-emocional.html',
                    summary: 'Entenda a urgência negativa (Whiteside & Lynam; Cyders & Smith), a queda do freio no rIFG e dlPFC sob estresse (Aron; Arnsten; Bechara), a clínica DBT/Urge Surfing/ACT e Sêneca, Aristóteles e Epicteto.',
                    bridgeNote: 'No polo oposto à descarga impulsiva está a repressão crônica dos afetos: engolir a raiva e os limites até que vazem pelo corpo.'
                },
                {
                    role: 'Bloqueio da Assertividade',
                    readTime: '8 min',
                    title: 'A Neurobiologia da Raiva Reprimida e da Agressividade Passiva: Como o Silêncio Sequestra o Sistema Autonômico',
                    url: 'artigos/a-neurobiologia-da-raiva-reprimida-e-agressividade-passiva.html',
                    summary: 'Por que engolir limites gera ressentimento crônico, sobrecarga cardiovascular e hostilidade indireta nos vínculos mais próximos.',
                    bridgeNote: 'A supressão crônica e as expectativas de ameaça também modulam diretamente os circuitos cerebrais da dor física.'
                },
                {
                    role: 'Psicossomática Clínica',
                    readTime: '8 min',
                    title: 'Efeito Nocebo, Dor Psicogênica e as Vias Descendentes de Modulação da Dor',
                    url: 'artigos/efeito-nocebo-dor-psicogenica-vias-descendentes.html',
                    summary: 'Como estados emocionais, hipervigilância e crenças de vulnerabilidade alteram neurotransmissores reais na medula espinhal.',
                    bridgeNote: 'Quando essa amplificação se volta para sensações físicas benignas sob medo de doença, instala-se o ciclo da cibercondria.'
                },
                {
                    role: 'Cibercondria & Alarme',
                    readTime: '9 min',
                    title: 'A Neurobiologia da Hipervigilância Corporal e da Ansiedade pela Saúde',
                    url: 'artigos/a-neurobiologia-da-hipervigilancia-corporal-e-ansiedade-pela-saude.html',
                    summary: 'Como a amplificação somatossensorial (Barsky), a ínsula preditiva (Craig; Barrett) e a checagem compulsiva (Salkovskis; Starcevic) transformam ruído fisiológico em alarme.',
                    bridgeNote: 'Para desarmar o alarme somático de forma duradoura, encerramos cultivando o circuito mamífero de cuidado e autocompaixão.'
                },
                {
                    role: 'Segurança Autonômica',
                    readTime: '9 min',
                    title: 'Neurobiologia da Autocompaixão: Como a Gentileza Interna Modula a Amígdala',
                    url: 'artigos/neurobiologia-autocompaixao-gentileza-amigdala.html',
                    summary: 'Longe da autoindulgência, entenda como trocar o autoataque pela postura compassiva estimula o freio vagal e restaura a resiliência.',
                    bridgeNote: 'Experimente agora avaliar sua precisão interoceptiva e treinar sua diferenciação afetiva nas ferramentas abaixo.'
                }
            ],
            ecosystem: [
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Granularidade Emocional & Alexitimia',
                    desc: 'Avalie como você identifica, diferencia e traduz estados corporais em palavras.',
                    url: 'testes/teste-granularidade-emocional-alexitimia.html',
                    cta: 'Fazer Teste Clínico →'
                },
                {
                    type: 'Laboratório Afetivo',
                    title: 'Jogo da Granularidade Emocional',
                    desc: 'Treine o vocabulário emocional preciso diante de cenários complexos e sutis.',
                    url: 'jogos/jogo-granularidade-emocional.html',
                    cta: 'Praticar Agora →'
                },
                {
                    type: 'Biofeedback Guiado',
                    title: 'Pacer de Coerência Cardíaca & Tonus Vagal',
                    desc: 'Regule o sistema nervoso autônomo em 3 minutos com cadência respiratória guiada.',
                    url: 'recursos/coerencia-cardiaca-vagal.html',
                    cta: 'Iniciar Respiração →'
                },
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Ansiedade pela Saúde e Amplificação Somática (EMASC / T-80)',
                    desc: 'Avalie amplificação somatossensorial (Barsky), cibercondria (Starcevic), checagem corporal (Salkovskis) e tolerância ao ruído basal.',
                    url: 'testes/teste-hipervigilancia-corporal-ansiedade-saude.html',
                    cta: 'Realizar Escala →'
                },
                {
                    type: 'Treino Neurocognitivo',
                    title: 'Matriz de Discriminação Interoceptiva e Desarme da Cibercondria (Dia 79)',
                    desc: 'Treine a distinção entre ruído fisiológico normal e sinal objetivo, desarmando a checagem compulsiva.',
                    url: 'jogos/jogo-discriminacao-interoceptiva-cibercondria.html',
                    cta: 'Iniciar Prática →'
                },
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Urgência Negativa e Controle Inibitório (EMUN-CI / T-92)',
                    desc: 'Avalie urgência afetiva, colapso do freio no rIFG/dlPFC, miopia de consequências e déficit de tolerância ao mal-estar.',
                    url: 'testes/teste-urgencia-negativa-impulsividade-emocional.html',
                    cta: 'Realizar Escala →'
                },
                {
                    type: 'Treino Neurocognitivo',
                    title: 'Matriz de Freio Inibitório e Travessia da Urgência Negativa (Dia 91)',
                    desc: 'Treine a demora fisiológica STOP, pratique Urge Surfing e proteja o intervalo antes da ação impulsiva.',
                    url: 'jogos/jogo-freio-inibitorio-urgencia-negativa.html',
                    cta: 'Iniciar Prática →'
                }
            ]
        },
        {
            id: 'trauma-estresse-resiliencia',
            areaBadge: 'Trauma & Resiliência',
            categorySlug: 'saude-mental',
            title: 'Trauma Complexo, Burnout & Arquitetura da Resiliência',
            shortDesc: 'Do neurodesenvolvimento sob estresse precoce e colapso alostático à reativação da agência e neuroplasticidade.',
            subtitle: 'Entenda como adversidades prolongadas esculpem o eixo HPA, por que surgem a dissociação e a anedonia, e os caminhos científicos de reconstrução.',
            coverImage: 'assets/imagens/hero-12.jpg',
            estimatedTime: '68 min de leitura total',
            clinicalRationale: 'Quando um organismo atravessa estresse inescapável, respostas que hoje parecem sintomas — hipervigilância, anestesia afetiva, exaustão profunda — foram originalmente adaptações vitais de sobrevivência. Esta trilha percorre a linha do tempo neurobiológica do estresse crônico: das marcas precoces e do Trauma Complexo (CPTSD) ao desgaste do Burnout, passando pelo freio do desamparo e da habênula lateral, até alcançar os mecanismos ativos da resiliência psíquica.',
            steps: [
                {
                    role: 'Raízes do Alarme',
                    readTime: '9 min',
                    title: 'A Mente Hiperalerta: Trauma Precoce, Eixo HPA e Neurodesenvolvimento',
                    url: 'artigos/mente-hiperalerta-trauma-precoce-neurodesenvolvimento.html',
                    summary: 'Como ambientes imprevisíveis na infância calibram a amígdala para detectar perigo constante mesmo décadas depois.',
                    bridgeNote: 'Quando a exposição traumática é repetida e relacional, configura-se o quadro clínico específico do Trauma Complexo.'
                },
                {
                    role: 'Fragmentação & Defesa',
                    readTime: '9 min',
                    title: 'Neurobiologia do Trauma Complexo (CPTSD) e os Mecanismos da Dissociação',
                    url: 'artigos/neurobiologia-trauma-complexo-cptsd-dissociacao.html',
                    summary: 'Flashbacks emocionais sem imagem, desconexão corporal e o caminho clínico em fases para reintegrar segurança e identidade.',
                    bridgeNote: 'Na vida adulta, a hiperadaptação constante às demandas externas cobra um preço biológico cumulativo: a carga alostática.'
                },
                {
                    role: 'Colapso Energético',
                    readTime: '9 min',
                    title: 'Carga Alostática, Burnout e a Erosão da Plasticidade Sináptica',
                    url: 'artigos/carga-alostatica-burnout-plasticidade-sinaptica.html',
                    summary: 'Por que o esgotamento ocupacional e existencial não se cura em um fim de semana e como o estresse crônico retrai dendritos pré-frontais.',
                    bridgeNote: 'Em cuidadores, profissionais da saúde e pessoas hiperempáticas, essa sobrecarga ganha uma assinatura específica: a fadiga por compaixão.'
                },
                {
                    role: 'Desgaste do Cuidador',
                    readTime: '8 min',
                    title: 'A Neurobiologia da Fadiga Empática e do Desgaste por Compaixão: Por Que Cuidar Pode Esgotar Seu Cérebro',
                    url: 'artigos/a-neurobiologia-da-fadiga-empatica-e-desgaste-por-compaixao.html',
                    summary: 'A diferença neural entre contágio emocional (que ativa redes de dor própria) e compaixão regulada (que sustenta presença sem colapso).',
                    bridgeNote: 'Para tentar impedir que o caos ou a dor se repitam, o cérebro traumatizado frequentemente recorre à hiper-responsabilidade e ao controle rígido.'
                },
                {
                    role: 'Armadura do Controle',
                    readTime: '8 min',
                    title: 'A Neurobiologia da Compulsão por Controle e da Hiper-Responsabilidade: Prever Tudo Para Não Sentir Impotência',
                    url: 'artigos/a-neurobiologia-da-compulsao-por-controle-e-hiper-responsabilidade.html',
                    summary: 'Por que assumir o peso do mundo inteiro funciona como estratégia ansiolítica de curto prazo que acelera o esgotamento do eixo HPA.',
                    bridgeNote: 'Sob estresse incontrolável prolongado, o cérebro ativa um mecanismo evolutivo de conservação passiva: o desamparo aprendido.'
                },
                {
                    role: 'Freio da Agência',
                    readTime: '8 min',
                    title: 'A Arquitetura Neural do Desamparo Aprendido e a Reativação Dopaminérgica',
                    url: 'artigos/a-arquitetura-neural-do-desamparo-aprendido.html',
                    summary: 'A descoberta de Maier e Seligman sobre o núcleo dorsal da rafe e como experiências reais de controle religam o córtex pré-frontal ventromedial.',
                    bridgeNote: 'Junto à perda de agência, frustrações sucessivas podem silenciar os circuitos do prazer por meio da habênula lateral.'
                },
                {
                    role: 'Silêncio da Recompensa',
                    readTime: '8 min',
                    title: 'A Neurobiologia da Anedonia e o Circuito Habenular: Quando a Frustração Desliga o Prazer',
                    url: 'artigos/a-neurobiologia-da-anedonia-e-o-circuito-habenular.html',
                    summary: 'Entenda o centro antirrecompensa do cérebro e por que a ativação comportamental gradual precede o retorno da motivação sentida.',
                    bridgeNote: 'Compreendidas todas as camadas da ferida e da exaustão, encerramos com a ciência ativa da reconstrução e da resiliência.'
                },
                {
                    role: 'Reconstrução Neural',
                    readTime: '9 min',
                    title: 'A Arquitetura Neurobiológica da Resiliência Psíquica: Plasticidade, Sentido e Regulação',
                    url: 'artigos/a-arquitetura-neurobiologica-da-resiliencia-psiquica.html',
                    summary: 'Resiliência não é invulnerabilidade estóica, mas flexibilidade regulatória, suporte vincular e neurogênese mediada por BDNF.',
                    bridgeNote: 'Utilize os recursos abaixo para avaliar indicadores de sobrecarga traumática e exercitar calibração de esforço.'
                }
            ],
            ecosystem: [
                {
                    type: 'Escala Psicométrica',
                    title: 'Rastreio Dimensional de Trauma Complexo (CPTSD)',
                    desc: 'Avalie indicadores de desregulação afetiva, auto-organização e hipervigilância.',
                    url: 'testes/teste-trauma-complexo-cptsd.html',
                    cta: 'Acessar Escala →'
                },
                {
                    type: 'Paradigma Experimental',
                    title: 'Equilíbrio de Esforço & Recompensa',
                    desc: 'Explore na prática como o cérebro pondera custo energético e recuperação.',
                    url: 'jogos/jogo-esforco-custo-beneficio.html',
                    cta: 'Experimentar Jogo →'
                }
            ]
        },
        {
            id: 'ruminacao-sono-restauracao',
            areaBadge: 'Saúde Mental & Sono',
            categorySlug: 'reabilitacao-cognitiva',
            title: 'Pensamentos Intrusivos, Rede DMN & Restauração no Sono',
            shortDesc: 'Por que a mente entra em loop ruminativo à noite e como o sono REM e o sistema glinfático limpam e reorganizam o cérebro.',
            subtitle: 'Conecte o funcionamento da Rede de Modo Padrão (Default Mode Network), o controle da ansiedade crônica e a neurobiologia profunda do descanso.',
            coverImage: 'assets/imagens/hero-5.jpg',
            estimatedTime: '58 min de leitura total',
            clinicalRationale: 'Ansiedade diurna e insônia noturna formam uma via de mão dupla: uma mente hiperconectada à Rede de Modo Padrão rumina o passado e antecipa catástrofes, impedindo a descida para as ondas lentas do sono; sem sono profundo e sono REM, a amígdala amanhece até 60% mais reativa no dia seguinte. Esta jornada ensina a desengajar o loop ruminativo e restaurar a higiene neurobiológica noturna.',
            steps: [
                {
                    role: 'Mente Errante',
                    readTime: '8 min',
                    title: 'Rede de Modo Padrão (DMN) e Pensamentos Intrusivos: Por Que a Mente Cria Tempestades no Silêncio',
                    url: 'artigos/rede-modo-padrao-dmn-pensamentos-intrusivos.html',
                    summary: 'O que acontece no córtex cingulado posterior quando não estamos focados em tarefas externas e como diferenciar pensamento intrusivo de intenção.',
                    bridgeNote: 'Quando essa rede opera acoplada aos circuitos de ameaça, instala-se o estado de alerta ansioso contínuo.'
                },
                {
                    role: 'Espiral Ansiosa',
                    readTime: '8 min',
                    title: 'Cérebro em Sobrecarga: Ruminação, Preocupação Antecipatória e Ansiedade Crônica',
                    url: 'artigos/cerebro-em-sobrecarga-ruminacao-ansiedade-cronica.html',
                    summary: 'Por que tentar resolver todos os cenários futuros mentalmente funciona como uma falsa segurança que perpetua a ansiedade.',
                    bridgeNote: 'Além da sobrecarga antecipatória contínua, a mente ansiosa desenvolve uma crença silenciosa: a de que sofrer por antecedência funciona como escudo contra o choque do imprevisto.'
                },
                {
                    role: 'Proteção Antecipatória',
                    readTime: '9 min',
                    title: 'A Neurobiologia da Preocupação Crônica e da Ilusão de Proteção Antecipatória',
                    url: 'artigos/a-neurobiologia-da-preocupacao-cronica-e-ilusao-de-protecao-antecipatoria.html',
                    summary: 'Como a preocupação verbal suprime imagens emocionais (Borkovec), cria crenças metacognitivas protetoras (Wells) e consome a energia executiva (Sêneca; Kierkegaard).',
                    bridgeNote: 'Na vertente depressiva, esse mesmo circuito volta-se repetitivamente para perdas, autocrítica e arrependimentos.'
                },
                {
                    role: 'Desengajamento Cognitivo',
                    readTime: '8 min',
                    title: 'Ruminação Depressiva, Hiperconectividade da DMN e o Papel do Controle Pré-Frontal',
                    url: 'artigos/ruminacao-depressiva-dmn-controle-pre-frontal.html',
                    summary: 'Estratégias neurocognitivas e comportamentais para alternar da ruminação abstrata para a atenção presente e concreta.',
                    bridgeNote: 'Acalmado o ruído vigíl, descobrimos o trabalho extraordinário que o cérebro realiza durante os sonhos no sono REM.'
                },
                {
                    role: 'Alquimia Noturna',
                    readTime: '8 min',
                    title: 'Neurobiologia do Sono REM: Onde as Memórias Dolorosas Perdem o Gume Emocional',
                    url: 'artigos/neurobiologia-sono-rem-memorias-traumas.html',
                    summary: 'O único estado cerebral livre de noradrenalina capaz de consolidar aprendizados enquanto dissolve a carga visceral dos eventos difíceis.',
                    bridgeNote: 'Além da terapia afetiva do REM, o sono profundo de ondas lentas executa uma limpeza metabólica literal no tecido neural.'
                },
                {
                    role: 'Restauração Celular',
                    readTime: '9 min',
                    title: 'Sistema Glinfático e Sono Profundo: A Limpeza Metabólica Essencial do Cérebro',
                    url: 'artigos/sistema-glinfatico-sono-profundo-limpeza-cerebral.html',
                    summary: 'Como a glia e o líquido cefalorraquidiano removem subprodutos neurotóxicos durante a noite, protegendo a memória e a longevidade cognitiva.',
                    bridgeNote: 'Mesmo sabendo o valor do descanso, por que tantos adultos sabotam deliberadamente a hora de dormir? Exploramos esse paradoxo na etapa final.'
                },
                {
                    role: 'Rebelião Circadiana',
                    readTime: '8 min',
                    title: 'A Neurobiologia da Procrastinação Noturna do Sono e da Recusa ao Descanso',
                    url: 'artigos/a-neurobiologia-da-procrastinacao-noturna-do-sono.html',
                    summary: 'Entenda a procrastinação de vingança na hora de dormir: por que o cérebro esgotado rouba horas da madrugada para recuperar sensação de autonomia.',
                    bridgeNote: 'Aplique o aprendizado mapeando sua tendência ruminativa, sua qualidade de sono e o registro estruturado de pensamentos.'
                }
            ],
            ecosystem: [
                {
                    type: 'Escala Psicométrica',
                    title: 'Inventário de Ruminação & Pensamento Repetitivo',
                    desc: 'Diferencie reflexão construtiva de ciclos ruminativos desgastantes.',
                    url: 'testes/teste-ruminacao.html',
                    cta: 'Avaliar Ruminação →'
                },
                {
                    type: 'Escala Clínica',
                    title: 'Índice de Qualidade Restauradora do Sono',
                    desc: 'Verifique latência, fragmentação noturna e recuperação cognitiva matinal.',
                    url: 'testes/teste-sono.html',
                    cta: 'Avaliar Meu Sono →'
                },
                {
                    type: 'Ferramenta TCC',
                    title: 'RPD Digital — Reestruturação de Pensamentos',
                    desc: 'Examine evidências e desacelere interpretações catastróficas passo a passo.',
                    url: 'recursos/rpd-digital.html',
                    cta: 'Abrir Diário Clínico →'
                },
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Preocupação Crônica e Proteção Antecipatória (EMPC-PA / T-79)',
                    desc: 'Avalie evitação cognitiva verbal (Borkovec), crenças metacognitivas protetoras (Wells), intolerância à calmaria e bracing.',
                    url: 'testes/teste-preocupacao-cronica-protecao-antecipatoria.html',
                    cta: 'Realizar Escala →'
                },
                {
                    type: 'Treino Neurocognitivo',
                    title: 'Matriz de Desarme da Preocupação e Exposição à Incerteza (Dia 78)',
                    desc: 'Exercite o adiamento estruturado (Worry Time), desarme falsos escudos antecipatórios e alcance a liberdade na incerteza.',
                    url: 'jogos/jogo-desarme-preocupacao-exposicao-incerteza.html',
                    cta: 'Iniciar Prática →'
                }
            ]
        },
        {
            id: 'logica-pensamento-critico',
            areaBadge: 'Filosofia & Lógica',
            categorySlug: 'filosofia',
            title: 'Lógica Formal, Viés de Confirmação & Rigor Epistêmico',
            shortDesc: 'Dos operadores clássicos e teoremas de Gödel à defesa contra falácias, vieses cognitivos e polarização tribal.',
            subtitle: 'Uma formação intelectual concisa para afiar a clareza argumentativa, reconhecer limites da linguagem e cultivar humildade científica.',
            coverImage: 'assets/imagens/hero-10.jpg',
            estimatedTime: '64 min de leitura total',
            clinicalRationale: 'Pensar bem é também um ato de higiene mental. Tanto nas distorções cognitivas da clínica quanto no debate público inflamado pelas redes digitais, sofremos quando tomamos inferências apressadas por certezas absolutas. Esta trilha constrói o alicerce da lógica proposicional, explora os limites filosóficos da linguagem formal, disseca os atalhos evolutivos do viés de confirmação e da defensividade do ego e culmina na ética do pensamento complexo.',
            steps: [
                {
                    role: 'Estrutura Formal',
                    readTime: '10 min',
                    title: 'Fundamentos da Lógica Clássica: Proposições, Operadores e Validade Dedutiva',
                    url: 'artigos/fundamentos-logica-classica-proposicoes-operadores.html',
                    summary: 'Identidade, não-contradição, terceiro excluído, condicionais (P → Q) e como distinguir forma lógica válida de retórica persuasiva.',
                    bridgeNote: 'Dominadas as regras clássicas de inferência, avançamos para os paradoxos e fronteiras descobertos no século XX.'
                },
                {
                    role: 'Filosofia da Linguagem',
                    readTime: '10 min',
                    title: 'Lógica Avançada e Filosofia da Linguagem: Gödel, Paradoxos e os Limites dos Sistemas',
                    url: 'artigos/logica-avancada-filosofia-linguagem-godel-paradoxos.html',
                    summary: 'Autorreferência, incompletude e por que nenhum sistema fechado consegue esgotar toda a riqueza da verdade e do sentido humano.',
                    bridgeNote: 'Fora dos sistemas ideais, o cérebro humano real opera sob pressão de tempo usando heurísticas sujeitas a vieses sistemáticos.'
                },
                {
                    role: 'Psicologia do Julgamento',
                    readTime: '9 min',
                    title: 'A Arquitetura do Pensamento Crítico e a Armadilha Neural do Viés de Confirmação',
                    url: 'artigos/arquitetura-pensamento-critico-vies-confirmacao.html',
                    summary: 'Por que nosso cérebro poupa glicose buscando apenas provas que confirmem crenças prévias — e como treinar o falseamento deliberado.',
                    bridgeNote: 'Quando o viés de confirmação se funde à necessidade grupal de pertencimento, emerge a neurobiologia da polarização.'
                },
                {
                    role: 'Cognição Social',
                    readTime: '8 min',
                    title: 'Polarização Política, Identidade Grupal e Neurociência do Comportamento',
                    url: 'artigos/polarizacao-politica-neurociencia-comportamento.html',
                    summary: 'Por que argumentos contrários à nossa tribo ativam o córtex insular como se fossem ameaças físicas e como restaurar o diálogo racional.',
                    bridgeNote: 'Além da hostilidade entre tribos opostas, existe uma força silenciosa dentro do próprio grupo: a pressão da unanimidade que distorce até a percepção individual.'
                },
                {
                    role: 'Pressão Consensual',
                    readTime: '9 min',
                    title: 'A Neurobiologia da Conformidade Social e da Pressão de Grupo: Por Que o Cérebro Distorce a Própria Percepção Para Não Divergir',
                    url: 'artigos/a-neurobiologia-da-conformidade-social-e-pressao-de-grupo.html',
                    summary: 'Do experimento de Solomon Asch e Groupthink (Janis) ao sinal de erro no pMFC/dACC (Klucharev et al.), modulação perceptiva/vmPFC (Berns et al.; Zaki et al.), Fromm, Young, ACT, Mill, Kierkegaard, Arendt e Marco Aurélio.',
                    bridgeNote: 'Do confronto com o consenso coletivo ao choque íntimo nas conversas cotidianas, o mesmo alarme neural dispara quando uma ideia nossa é questionada.'
                },
                {
                    role: 'Escuta & Desacoplamento',
                    readTime: '9 min',
                    title: 'A Neurobiologia da Defensividade do Ego e da Intolerância à Crítica: Por Que Ser Contrariado Dispara Alarme de Ameaça no Cérebro',
                    url: 'artigos/a-neurobiologia-da-defensividade-do-ego-e-intolerancia-a-critica.html',
                    summary: 'Como a fusão entre ideia e identidade ativa a DMN, a amígdala e o dACC diante de críticas e como o desacoplamento metacognitivo restaura o diálogo lúcido.',
                    bridgeNote: 'Aprender a suportar a refutação sem colapso defensivo prepara a mente para o pensamento complexo proposto por Edgar Morin.'
                },
                {
                    role: 'Síntese Epistêmica',
                    readTime: '9 min',
                    title: 'Filosofia da Educação e Pensamento Complexo em Edgar Morin',
                    url: 'artigos/filosofia-educacao-morin.html',
                    summary: 'Religar saberes fragmentados, tolerar a incerteza e educar uma inteligência capaz de contextualizar o humano em sua inteireza.',
                    bridgeNote: 'Coloque seu raciocínio dedutivo e sua flexibilidade epistêmica à prova no teste e no laboratório lógico abaixo.'
                }
            ],
            ecosystem: [
                {
                    type: 'Escala Cognitiva',
                    title: 'Avaliação de Rigor & Flexibilidade Epistêmica',
                    desc: 'Meça sua disposição para revisar crenças diante de novas evidências e evitar falácias.',
                    url: 'testes/teste-rigor-epistemico-avancado.html',
                    cta: 'Testar Rigor Epistêmico →'
                },
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Defensividade do Ego e Reatividade à Crítica (EMDE-RC / T-74)',
                    desc: 'Avalie alarme corticolímbico, raciocínio motivado, colapso da mentalização e fusão identitária diante de críticas.',
                    url: 'testes/teste-defensividade-ego-intolerancia-critica.html',
                    cta: 'Realizar Escala →'
                },
                {
                    type: 'Treino Neurocognitivo',
                    title: 'Matriz de Regulação Dialógica e Desarme da Defensividade (Dia 73)',
                    desc: 'Pratique pausas de mentalização, escutas metacognitivas e desvio de contra-ataques erísticos rumo ao diálogo lúcido.',
                    url: 'jogos/jogo-defensividade-ego-regulacao-dialogica.html',
                    cta: 'Iniciar Prática →'
                },
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Conformidade Social e Coragem Epistêmica (EMCS-PG / T-90)',
                    desc: 'Avalie sinal de erro normativo no pMFC/dACC, modulação perceptiva/vmPFC pelo consenso, alarme da dissidência e complacência social.',
                    url: 'testes/teste-conformidade-social-pressao-grupo.html',
                    cta: 'Realizar Escala →'
                },
                {
                    type: 'Treino Neurocognitivo',
                    title: 'Matriz de Soberania Epistêmica e Desarme da Conformidade (Dia 89)',
                    desc: 'Treine o registro independente dos fatos, desarme iscas de consenso automático e sustente juízo próprio diante da maioria.',
                    url: 'jogos/jogo-soberania-epistemica-desarme-conformidade.html',
                    cta: 'Iniciar Prática →'
                },
                {
                    type: 'Arena Dedutiva',
                    title: 'Desafio dos Silogismos & Inferência',
                    desc: 'Valide conclusões lógicas e identifique armadilhas formais contra o relógio.',
                    url: 'jogos/jogo-silogismos.html',
                    cta: 'Jogar Desafio Lógico →'
                }
            ]
        },
        {
            id: 'sentido-sociedade-existencia',
            areaBadge: 'Existencialismo & Cultura',
            categorySlug: 'desenvolvimento-pessoal',
            title: 'Sociedade do Cansaço, Modernidade Líquida & Sentido Vital',
            shortDesc: 'Um diálogo entre Bauman, Byung-Chul Han, psicologia existencial e Viktor Frankl para atravessar o vazio contemporâneo.',
            subtitle: 'Quando o mal-estar não é apenas um desequilíbrio individual, mas o sintoma de uma cultura hiperprodutiva carente de significado.',
            coverImage: 'assets/imagens/hero-14.jpg',
            estimatedTime: '96 min de leitura total',
            clinicalRationale: 'Nem toda angústia deve ser medicalizada ou tratada como defeito cognitivo: muitas vezes ela é a resposta lúcida de uma consciência diante da aceleração vazia. Esta trilha articula o diagnóstico sociológico contemporâneo (a liquidez dos vínculos em Bauman, a autoexploração em Byung-Chul Han, a indústria da insatisfação e a sociedade paliativa) com a resposta clínica da Psicologia Existencial e da Logoterapia de Viktor Frankl.',
            steps: [
                {
                    role: 'Diagnóstico Cultural I',
                    readTime: '8 min',
                    title: 'Modernidade Líquida em Zygmunt Bauman: Incerteza, Efemeridade e Fragilidade Humana',
                    url: 'artigos/modernidade-liquida-bauman.html',
                    summary: 'Como a dissolução das instituições sólidas transferiu para os ombros do indivíduo solitário o peso de reinventar-se sem descanso.',
                    bridgeNote: 'Nesse cenário fluido, a coerção externa deu lugar a um imperativo ainda mais exaustivo: a cobrança interna de performance.'
                },
                {
                    role: 'Diagnóstico Cultural II',
                    readTime: '9 min',
                    title: 'A Sociedade do Cansaço e a Tirania da Autoexploração Positiva',
                    url: 'artigos/sociedade-do-cansaso-tirania-autoexploracao.html',
                    summary: 'A análise de Byung-Chul Han sobre como o sujeito do desempenho torna-se simultaneamente senhor e escravo de si mesmo.',
                    bridgeNote: 'Quando essa autoexploração se consolida nos circuitos de recompensa e ameaça do cérebro, o próprio repouso passa a disparar culpa.'
                },
                {
                    role: 'Culpa do Repouso',
                    readTime: '9 min',
                    title: 'A Neurobiologia da Culpa do Descanso e da Produtividade Compulsiva: Por Que Parar de Produzir Dispara Alarme de Inutilidade no Cérebro',
                    url: 'artigos/a-neurobiologia-da-culpa-do-descanso-e-produtividade-compulsiva.html',
                    summary: 'Entenda o modelo de workaholism (Clark), falha de desapego psicológico (Sonnentag), lazer como desperdício (Tonietto), DMN construtiva (Immordino-Yang) e Aristóteles, Russell e Pieper.',
                    bridgeNote: 'Ao lado da hiperprodutividade e da culpa do ócio, o mercado captura o desejo prometendo plenitude em metas móveis que nunca saciam.'
                },
                {
                    role: 'Crítica do Desejo',
                    readTime: '8 min',
                    title: 'A Fábrica de Insatisfeitos: Consumo, Comparação e a Erosão do Contentamento',
                    url: 'artigos/fabrica-insatisfeitos.html',
                    summary: 'Por que a adaptação hedônica e a vitrine digital perpetuam a sensação crônica de estar sempre atrasado em relação à própria vida.',
                    bridgeNote: 'Para além do consumo externo, a própria neuroquímica da dopamina e do erro de predição explica por que metas conquistadas perdem o brilho tão depressa.'
                },
                {
                    role: 'Esteira Hedônica',
                    readTime: '9 min',
                    title: 'A Neurobiologia da Adaptação Hedônica e da Falácia da Chegada: Por Que Conquistar o Que Você Tanto Queria Perde o Brilho Tão Rápido',
                    url: 'artigos/a-neurobiologia-da-adaptacao-hedonica-e-falacia-da-chegada.html',
                    summary: 'A dissociação wanting vs. liking (Berridge & Robinson), o erro de predição (Schultz), a alostase oponente (Lembke) e a transição de metas futuras para valores presentes.',
                    bridgeNote: 'A essa corrida sem descanso soma-se uma regra silenciosa da cultura contemporânea: esconder o cansaço sob um sorriso obrigatório — a sociedade paliativa.'
                },
                {
                    role: 'Sociedade Paliativa',
                    readTime: '9 min',
                    title: 'A Neurobiologia da Positividade Compulsiva e da Fobia à Dor: Por Que a Obrigação de Estar Sempre Bem Produz Adoecimento Silencioso',
                    url: 'artigos/a-neurobiologia-da-positividade-compulsiva-e-fobia-a-dor.html',
                    summary: 'Como a busca compulsiva por euforia ativa o paradoxo hedônico, eleva a carga simpática e silencia o freio da rotulação afetiva no rVLPFC.',
                    bridgeNote: 'Desfeitas as ilusões de controle absoluto, consumo redentor e felicidade obrigatória, ficamos frente a frente com as condições reais da existência.'
                },
                {
                    role: 'Clínica Existencial',
                    readTime: '10 min',
                    title: 'Psicologia Existencial e os Dados da Existência: Liberdade, Finitude, Isolamento e Sentido',
                    url: 'artigos/psicologia-existencial-dados-da-existencia.html',
                    summary: 'Como encarar com coragem os quatro pilares inevitáveis da condição humana transforma angústia difusa em presença autêntica.',
                    bridgeNote: 'Entre esses quatro pilares, a consciência da própria mortalidade aciona mecanismos neurais profundos de defesa simbólica investigados pela Neurociência Existencial.'
                },
                {
                    role: 'Neurociência da Finitude',
                    readTime: '9 min',
                    title: 'A Neurobiologia da Ansiedade da Finitude e da Gestão do Terror Existencial',
                    url: 'artigos/a-neurobiologia-da-ansiedade-da-finitude-e-gestao-do-terror.html',
                    summary: 'Como a saliência da mortalidade ativa a amígdala, a ínsula e o dACC (Quirin et al.), ergue projetos de imortalidade simbólica (Becker; TMT) e encontra saída lúcida em Yalom, Epicuro, Sêneca, Montaigne e Heidegger.',
                    bridgeNote: 'Quando esse chamado existencial encontra barreiras invisíveis de pertencimento familiar, prosperar pode paradoxalmente gerar culpa.'
                },
                {
                    role: 'Lealdades Invisíveis',
                    readTime: '8 min',
                    title: 'A Neurobiologia da Culpa do Sobrevivente e das Lealdades Invisíveis: Por Que Prosperar Pode Doer',
                    url: 'artigos/a-neurobiologia-da-culpa-do-sobrevivente-e-lealdades-invisiveis.html',
                    summary: 'Como o cérebro social processa o sucesso individual como ameaça de rompimento com o clã de origem e como diferenciar-se sem perder raízes.',
                    bridgeNote: 'Diante da perda de horizontes simbólicos, emerge o vazio existencial que examinamos à luz da neurociência e da logoterapia.'
                },
                {
                    role: 'Crise de Propósito',
                    readTime: '8 min',
                    title: 'A Neurobiologia do Vazio Existencial e da Busca de Sentido: Como a Falta de Propósito Afeta o Cérebro',
                    url: 'artigos/a-neurobiologia-do-vazio-existencial-e-busca-de-sentido.html',
                    summary: 'Da rede de saliência ao córtex pré-frontal: por que a ausência de significado desregula motivação e humor e como reconstruir direção vital.',
                    bridgeNote: 'Para ancorar essa liberdade no cotidiano concreto, encerramos com a obra clínica e filosófica de Viktor Frankl.'
                },
                {
                    role: 'Bússola de Sentido',
                    readTime: '9 min',
                    title: 'Viktor Frankl e a Logoterapia: A Vontade de Sentido Diante do Sofrimento Inevitável',
                    url: 'artigos/artigo-viktor-frankl.html',
                    summary: 'Autotranscendência, valores de criação, vivência e atitude: por que quem encontra um porquê atravessa quase qualquer como.',
                    bridgeNote: 'Prossiga para a clarificação prática de valores existenciais e avaliação de esgotamento abaixo.'
                }
            ],
            ecosystem: [
                {
                    type: 'Ferramenta Reflexiva',
                    title: 'Bússola de Clarificação Existencial & Valores',
                    desc: 'Mapeie o alinhamento entre suas prioridades reais e a forma como você investe seu tempo.',
                    url: 'recursos/clarificacao-existencial.html',
                    cta: 'Iniciar Clarificação →'
                },
                {
                    type: 'Escala Clínica',
                    title: 'Inventário de Esgotamento & Burnout',
                    desc: 'Avalie exaustão emocional, distanciamento cínico e realização pessoal.',
                    url: 'testes/teste-burnout.html',
                    cta: 'Avaliar Nível de Desgaste →'
                },
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Positividade Compulsiva & Algofobia (EMPC-AE / T-69)',
                    desc: 'Mapeie o paradoxo da felicidade, supressão expressiva e déficit de otimismo trágico.',
                    url: 'testes/teste-positividade-compulsiva-algofobia.html',
                    cta: 'Realizar Escala →'
                },
                {
                    type: 'Treino Neurocognitivo',
                    title: 'Matriz de Rotulação Afetiva e Desarme da Positividade (Dia 68)',
                    desc: 'Exercite a nomeação emocional precisa no rVLPFC para modular a amígdala sem máscaras paliativas.',
                    url: 'jogos/jogo-rotulacao-afetiva-desarme-positividade.html',
                    cta: 'Iniciar Prática →'
                },
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Adaptação Hedônica e Falácia da Chegada (EMAH-FC / T-76)',
                    desc: 'Avalie dissociação wanting–liking, alostase oponente, desvalorização pós-conquista e presença eudaimônica.',
                    url: 'testes/teste-adaptacao-hedonica-falacia-chegada.html',
                    cta: 'Realizar Escala →'
                },
                {
                    type: 'Treino Neurocognitivo',
                    title: 'Matriz de Calibração Hedônica e Valores Presentes (Dia 75)',
                    desc: 'Desacople wanting de liking, evite picos efêmeros e ancore valores presentes sem cair na falácia da chegada.',
                    url: 'jogos/jogo-calibracao-hedonica-valores-presentes.html',
                    cta: 'Iniciar Prática →'
                },
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Culpa do Descanso e Produtividade Compulsiva (EMCD-PC / T-84)',
                    desc: 'Avalie compulsão na inatividade (Clark), falha de desapego psicológico (Sonnentag), lazer como desperdício (Tonietto) e fusão com a utilidade.',
                    url: 'testes/teste-culpa-descanso-produtividade-compulsiva.html',
                    cta: 'Realizar Escala →'
                },
                {
                    type: 'Treino Neurocognitivo',
                    title: 'Matriz de Soberania do Repouso e Desarme da Produtividade Compulsiva (Dia 83)',
                    desc: 'Proteja pausas legítimas, pratique o desapego psicológico do trabalho e alcance a scholé sem culpa produtiva.',
                    url: 'jogos/jogo-soberania-repouso-produtividade-compulsiva.html',
                    cta: 'Iniciar Prática →'
                },
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Ansiedade da Finitude e Gestão do Terror (EMAF-GT / T-89)',
                    desc: 'Avalie saliência da mortalidade, blindagem cultural, projetos de imortalidade simbólica e fuga da autenticidade finita.',
                    url: 'testes/teste-ansiedade-finitude-gestao-terror.html',
                    cta: 'Realizar Escala →'
                },
                {
                    type: 'Treino Neurocognitivo',
                    title: 'Matriz de Lúcida Finitude e Desarme do Terror Existencial (Dia 88)',
                    desc: 'Consolide clareza de valores (Ser-para-a-Morte), evite iscas de imortalidade simbólica e alcance a vida autêntica.',
                    url: 'jogos/jogo-lucida-finitude-desarme-terror.html',
                    cta: 'Iniciar Prática →'
                }
            ]
        },
        {
            id: 'infancia-parentalidade-telas',
            areaBadge: 'Infância & Família',
            categorySlug: 'desenvolvimento-infantil',
            title: 'Neurodesenvolvimento Infantil, Parentalidade & Era Digital',
            shortDesc: 'Marcos maturacionais, sono, ansiedade infantil, educação com vínculo firme e proteção do cérebro em formação diante das telas.',
            subtitle: 'Um guia integrado para mães, pais, educadores e clínicos acompanharem o amadurecimento cortical da infância com ciência e afeto.',
            coverImage: 'assets/imagens/hero-3.jpg',
            estimatedTime: '47 min de leitura total',
            clinicalRationale: 'O cérebro infantil não é um cérebro adulto em miniatura: seu córtex pré-frontal levará mais de duas décadas para completar a mielinização, dependendo diretamente do empréstimo regulatório dos adultos cuidadores. Esta trilha organiza o olhar familiar desde os marcos esperados do neurodesenvolvimento e a base biológica do sono até o manejo da ansiedade, o treino lúdico das funções executivas, os limites construtivos e o equilíbrio saudável com o mundo digital.',
            steps: [
                {
                    role: 'Mapa Maturacional',
                    readTime: '9 min',
                    title: 'Guia de Desenvolvimento Infantil: Janelas Neuroplásticas e Sinais de Alerta Precoce',
                    url: 'artigos/guia-desenvolvimento-infantil-marcos-alerta.html',
                    summary: 'Linguagem, motricidade, reciprocidade social e quando uma variação individual merece avaliação neuropsicológica especializada.',
                    bridgeNote: 'Para que cada janela de aprendizagem se consolide em memória estável, um pilar fisiológico é inegociável: o sono infantil.'
                },
                {
                    role: 'Consolidação Neural',
                    readTime: '7 min',
                    title: 'Neurociência do Sono e da Memória Infantil: Onde o Cérebro da Criança Cresce',
                    url: 'artigos/neurociencia-sono-memoria-infantil.html',
                    summary: 'Como rotinas noturnas previsíveis protegem a maturação sináptica, o humor diurno e o rendimento escolar.',
                    bridgeNote: 'Compreendida a base fisiológica, olhamos para os medos e sintomas ansiosos que frequentemente desafiam a família.'
                },
                {
                    role: 'Co-regulação Afetiva',
                    readTime: '8 min',
                    title: 'Ansiedade Infantil sob a Lente da Neurociência: Acolher sem Superproteger',
                    url: 'artigos/ansiedade-infantil-neurociencia.html',
                    summary: 'Como validar o medo real da criança enquanto construímos gradualmente sua coragem de enfrentamento e autoeficácia.',
                    bridgeNote: 'No dia a dia, além da regulação emocional, a criança precisa exercitar ativamente o planejamento, a espera e a atenção.'
                },
                {
                    role: 'Estímulo Cotidiano',
                    readTime: '8 min',
                    title: 'Funções Executivas na Prática: Estimulando Foco, Flexibilidade e Autocontrole na Infância',
                    url: 'artigos/funcoes-executivas-na-pratica.html',
                    summary: 'Brincadeiras, combinados visuais e mediações simples que fortalecem a memória operacional e o controle de impulsos.',
                    bridgeNote: 'Quando surgem frustrações e comportamentos desafiadores, como educar sem recorrer nem ao grito punitivo nem à permissividade?'
                },
                {
                    role: 'Parentalidade Consciente',
                    readTime: '8 min',
                    title: 'Disciplina Positiva e Neurociência: Conexão Antes da Correção',
                    url: 'artigos/disciplina-positiva-neurociencia.html',
                    summary: 'Por que um cérebro infantil em tempestade límbica não aprende sob ameaça e como sustentar limites claros com dignidade.',
                    bridgeNote: 'Por fim, aplicamos todos esses princípios de vínculo e autorregulação ao maior desafio contemporâneo das famílias: as telas.'
                },
                {
                    role: 'Higiene Digital',
                    readTime: '7 min',
                    title: 'Equilíbrio Digital Infantil: Dopamina Rápida, Telas e Proteção do Brincar Real',
                    url: 'artigos/equilibrio-digital-infantil.html',
                    summary: 'Critérios práticos por faixa etária para preservar a atenção sustentada, a criatividade presencial e a convivência familiar.',
                    bridgeNote: 'Explore com as crianças os contos terapêuticos ilustrados e os jogos socioemocionais do nosso ecossistema.'
                }
            ],
            ecosystem: [
                {
                    type: 'Biblioteca Ilustrada',
                    title: 'Leitor Interativo de Storybooks Terapêuticos',
                    desc: 'Histórias ilustradas para trabalhar frustração, medo do escuro e regulação emocional em família.',
                    url: 'recursos/leitor-storybooks.html',
                    cta: 'Ler Histórias →'
                },
                {
                    type: 'Jogo Socioemocional',
                    title: 'O Jardim das Emoções',
                    desc: 'Atividade lúdica interativa para crianças reconhecerem e nomearem estados afetivos.',
                    url: 'jogos/jogo-jardim-das-emocoes.html',
                    cta: 'Brincar Agora →'
                }
            ]
        },
        {
            id: 'defesas-cognitivas-decisao',
            areaBadge: 'Metacognição & Decisão',
            categorySlug: 'reabilitacao-cognitiva',
            title: 'Defesas Cognitivas, Paralisia Decisória & Desfusão Mental',
            shortDesc: 'Do viés de negatividade, catastrofização e pensamento dicotômico à autoilusão, hiper-racionalização e liberdade metacognitiva.',
            subtitle: 'Entenda como a mente cria armadilhas sofisticadas para evitar erro e incerteza — e como observar seus pensamentos sem ficar aprisionado por eles.',
            coverImage: 'assets/imagens/hero-8.jpg',
            estimatedTime: '103 min de leitura total',
            clinicalRationale: 'Quanto maior a inteligência analítica, mais convincentes tendem a ser as armadilhas cognitivas que usamos para escapar da vulnerabilidade. Esta trilha mapeia mecanismos profundos de aprisionamento mental: parte do viés evolutivo de negatividade e da simulação catastrófica de ameaças, expõe a rigidez binária do pensamento tudo-ou-nada sob estresse, revela o tunelamento executivo gerado pela mentalidade de escassez, avança para a paralisia decisória movida pelo arrependimento antecipado, revela como a dissonância cognitiva e a crença rígida no mundo justo mascaram a vulnerabilidade através da autoilusão ou autoculpabilização, analisa a hiper-racionalização e a autópsia social e culmina na desfusão cognitiva e na metacognição.',
            steps: [
                {
                    role: 'Assimetria da Ameaça',
                    readTime: '9 min',
                    title: 'A Neurobiologia do Viés de Negatividade e da Assimilação Assimétrica da Ameaça',
                    url: 'artigos/a-neurobiologia-do-vies-de-negatividade-e-assimilacao-assimetrica-da-ameaca.html',
                    summary: 'Por que críticas e riscos pesam muito mais que elogios (Cacioppo; Baumeister; Hanson) e como recalibrar o filtro atencional (Beck; Marco Aurélio; Espinosa).',
                    bridgeNote: 'Quando esse alarme evolutivo passa a projetar cenários futuros extremos como se fossem inevitáveis, instala-se a catastrofização.'
                },
                {
                    role: 'Simulação de Ameaça',
                    readTime: '8 min',
                    title: 'A Neurobiologia da Catastrofização e da Simulação Aversiva: Quando Hipóteses Viram Certezas',
                    url: 'artigos/a-neurobiologia-da-catastrofizacao-e-simulacao-aversiva.html',
                    summary: 'Por que o cérebro preditivo trata cenários imaginários extremos como fatos iminentes e como calibrar probabilidades reais.',
                    bridgeNote: 'Quando o estresse reduz a largura de banda do dlPFC, essa mesma busca por simplicidade defensiva colapsa espectros contínuos em polos extremos de tudo ou nada.'
                },
                {
                    role: 'Rigidez Binária',
                    readTime: '9 min',
                    title: 'A Neurobiologia do Pensamento Dicotômico e da Rigidez Binária: Por Que o Cérebro Enxerga Tudo Como 8 ou 80',
                    url: 'artigos/a-neurobiologia-do-pensamento-dicotomico-e-rigidez-binaria.html',
                    summary: 'Como o estresse desconecta o julgamento graduado do dlPFC (Arnsten), dispara invalidação global no dACC (Beck) e como a síntese dialética (Linehan; Aristóteles; Beauvoir) restaura os tons de cinza.',
                    bridgeNote: 'Quando essa rigidez se combina ao medo crônico da falta de tempo, recursos ou afeto, o sistema nervoso entra em tunelamento por escassez.'
                },
                {
                    role: 'Imposto de Largura de Banda',
                    readTime: '9 min',
                    title: 'A Neurobiologia da Mentalidade de Escassez e do Tunelamento Cognitivo',
                    url: 'artigos/a-neurobiologia-da-mentalidade-de-escassez-e-tunelamento-cognitivo.html',
                    summary: 'Como o medo crônico da falta consome a largura de banda do dlPFC, induz desconto hiperbólico e estreita o horizonte decisório.',
                    bridgeNote: 'Com a largura de banda estreitada pelo tunelamento e pelo pavor da perda, qualquer escolha parece carregar o risco de uma renúncia irreversível — instalando a paralisia decisória.'
                },
                {
                    role: 'Bloqueio de Escolha',
                    readTime: '8 min',
                    title: 'A Neurobiologia da Paralisia Decisória e do Arrependimento Antecipado',
                    url: 'artigos/a-neurobiologia-da-paralisia-decisoria-e-arrependimento-antecipado.html',
                    summary: 'Como o córtex orbitofrontal amplifica a dor da renúncia e por que buscar a opção perfeita impede a ação concreta.',
                    bridgeNote: 'Depois que uma escolha contraria nossa autoimagem ou valores, o cérebro aciona justificativas automáticas para reduzir o desconforto.'
                },
                {
                    role: 'Autoilusão Defensiva',
                    readTime: '8 min',
                    title: 'A Neurobiologia da Dissonância Cognitiva e da Autoilusão Defensiva',
                    url: 'artigos/a-neurobiologia-da-dissonancia-cognitiva-e-autoilusao-defensiva.html',
                    summary: 'Por que o córtex cingulado anterior reescreve fatos e cria narrativas convenientes para proteger a coerência da identidade.',
                    bridgeNote: 'Da mesma forma que reescrevemos escolhas para proteger a coerência interna, diante de perdas aleatórias ou injustiças o cérebro pode sacrificar a própria inocência para salvar a ilusão de um mundo previsível.'
                },
                {
                    role: 'Mundo Justo & Autoculpa',
                    readTime: '9 min',
                    title: 'A Neurobiologia da Crença no Mundo Justo e da Autoculpabilização Pelo Infortúnio',
                    url: 'artigos/a-neurobiologia-da-crenca-no-mundo-justo-e-autoculpabilizacao.html',
                    summary: 'Como o pacto do mundo justo (Lerner), o estriado em busca de controle ilusório (Leotti & Delgado; Friston) e a culpa caractereológica (Janoff-Bulman; Neiman; Camus) fabricam autoacusação diante do acaso.',
                    bridgeNote: 'Em perfis altamente analíticos, essas defesas contra a impotência frequentemente assumem a forma de explicar perfeitamente a própria dor sem jamais senti-la.'
                },
                {
                    role: 'Escudo Intelectual',
                    readTime: '9 min',
                    title: 'A Neurobiologia da Hiper-Racionalização e da Intelectualização Defensiva',
                    url: 'artigos/a-neurobiologia-da-hiper-racionalizacao-e-intelectualizacao-defensiva.html',
                    summary: 'Por que compreender teoricamente cada trauma não dissolve o estado fisiológico de alerta enquanto a experiência somática segue evitada.',
                    bridgeNote: 'Na esfera interpessoal, esse excesso de análise se manifesta como o replay exaustivo de cada frase dita em interações sociais.'
                },
                {
                    role: 'Autópsia Social',
                    readTime: '8 min',
                    title: 'A Neurobiologia da Ruminação Pós-Evento e da Autópsia Social',
                    url: 'artigos/a-neurobiologia-da-ruminacao-pos-evento-e-autopsia-social.html',
                    summary: 'Por que o cérebro reencena conversas e pequenos deslizes em loop buscando falhas imaginárias e como encerrar o tribunal interno.',
                    bridgeNote: 'Quando esses pensamentos intrusivos passam a ser combatidos à força ou confundidos com risco moral real, dispara-se o controle mental irônico.'
                },
                {
                    role: 'Controle Irônico & TAF',
                    readTime: '9 min',
                    title: 'A Neurobiologia da Fusão Pensamento-Ação e do Controle Mental Irônico',
                    url: 'artigos/a-neurobiologia-da-fusao-pensamento-acao-e-controle-mental-ironico.html',
                    summary: 'Por que tentar suprimir pensamentos intrusivos ativa o rebote no dACC (Wegner), a fusão pensamento-ação (Shafran & Rachman), o circuito CSTC (Saxena & Rauch; Foa) e Epicteto, Nietzsche e Espinosa.',
                    bridgeNote: 'Quando a dúvida gerada por esses pensamentos ou pelo medo do erro busca alívio imediato fora de si, instala-se o ciclo compulsivo do reasseguramento.'
                },
                {
                    role: 'Dependência de Certeza',
                    readTime: '9 min',
                    title: 'A Neurobiologia da Busca Compulsiva por Reasseguramento e da Dependência de Certeza Externa',
                    url: 'artigos/a-neurobiologia-da-busca-compulsiva-por-reasseguramento.html',
                    summary: 'Por que pedir confirmação alivia por segundos (Salkovskis; Skinner), corrói a metaconfiança mnêmica (van den Hout & Kindt; Rachman), desgasta vínculos (Joiner) e o diálogo com Wittgenstein, Kierkegaard e Epicteto.',
                    bridgeNote: 'A saída definitiva tanto dos loops ruminais quanto da dependência de garantias externas é mudar a relação com a incerteza por meio da desfusão.'
                },
                {
                    role: 'Liberdade Metacognitiva',
                    readTime: '8 min',
                    title: 'A Neurobiologia da Desfusão Cognitiva e da Metacognição',
                    url: 'artigos/a-neurobiologia-da-desfusao-cognitiva-e-metacognicao.html',
                    summary: 'Como ativar o observador pré-frontal para diferenciar um evento mental passageiro da realidade objetiva e retomar a flexibilidade.',
                    bridgeNote: 'Avalie seu grau de desfusão, busca por reasseguramento e paralisia decisória e treine a calibração metacognitiva nos instrumentos abaixo.'
                }
            ],
            ecosystem: [
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Consciência Metacognitiva e Desfusão (ECM-DC)',
                    desc: 'Mapeie seu nível de fusão com pensamentos automáticos e flexibilidade cognitiva.',
                    url: 'testes/teste-desfusao-metacognicao.html',
                    cta: 'Realizar Escala →'
                },
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Paralisia Decisória e Arrependimento (EMPD-AM)',
                    desc: 'Avalie maximização, medo da renúncia e travamento diante de escolhas.',
                    url: 'testes/teste-paralisia-decisoria-arrependimento-antecipado.html',
                    cta: 'Avaliar Perfil Decisório →'
                },
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Mentalidade de Escassez & Tunelamento (EMME-TC / T-70)',
                    desc: 'Mapeie o imposto de largura de banda, tunelamento atencional e desconto hiperbólico.',
                    url: 'testes/teste-mentalidade-escassez-tunelamento.html',
                    cta: 'Realizar Escala →'
                },
                {
                    type: 'Treino Cognitivo',
                    title: 'Matriz de Desfusão Metacognitiva',
                    desc: 'Exercite o distanciamento consciente e a calibração de certeza em cenários práticos.',
                    url: 'jogos/jogo-desfusao-metacognitiva.html',
                    cta: 'Iniciar Treino →'
                },
                {
                    type: 'Treino Neurocognitivo',
                    title: 'Matriz de Largura de Banda e Desarme do Tunelamento (Dia 69)',
                    desc: 'Consolide âncoras de suficiência e proteja a reserva do dlPFC contra armadilhas de urgência míope.',
                    url: 'jogos/jogo-largura-banda-desarme-tunelamento.html',
                    cta: 'Iniciar Prática →'
                },
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Pensamento Dicotômico e Rigidez Binária (EMPD-RB / T-77)',
                    desc: 'Avalie colapso tudo-ou-nada no dlPFC, invalidação global no dACC, fobia à ambivalência e déficit de síntese dialética.',
                    url: 'testes/teste-pensamento-dicotomico-rigidez-binaria.html',
                    cta: 'Realizar Escala →'
                },
                {
                    type: 'Treino Neurocognitivo',
                    title: 'Matriz de Pensamento Dialético e Tons de Cinza (Dia 76)',
                    desc: 'Exercite a integração dialética (ambos/e), evite extremos tudo-ou-nada e calibre o justo meio pré-frontal.',
                    url: 'jogos/jogo-pensamento-dialetico-tons-de-cinza.html',
                    cta: 'Iniciar Prática →'
                },
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Viés de Negatividade e Assimetria da Ameaça (EMVN-AA / T-78)',
                    desc: 'Avalie dominância negativa, efeito Velcro/Teflon na memória, aversão à perda e absorção nutritiva.',
                    url: 'testes/teste-vies-negatividade-assimetria-ameaca.html',
                    cta: 'Realizar Escala →'
                },
                {
                    type: 'Treino Neurocognitivo',
                    title: 'Matriz de Calibração Atencional e Viés de Negatividade (Dia 77)',
                    desc: 'Treine ancoragens positivas de 15 segundos, evite iscas da crítica isolada e alcance a proporção cortical.',
                    url: 'jogos/jogo-calibracao-atencional-vies-negatividade.html',
                    cta: 'Iniciar Prática →'
                },
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Fusão Pensamento-Ação e Supressão Irônica (EMFPA-SI / T-81)',
                    desc: 'Avalie TAF moral e probabilística (Shafran & Rachman), supressão irônica (Wegner), responsabilidade inflada (OCCWG) e neutralização CSTC.',
                    url: 'testes/teste-fusao-pensamento-acao-controle-ironico.html',
                    cta: 'Realizar Escala →'
                },
                {
                    type: 'Treino Neurocognitivo',
                    title: 'Matriz de Desarme Irônico e Desfusão Pensamento-Ação (Dia 80)',
                    desc: 'Treine a distinção entre impressão involuntária e escolha moral, suspenda a neutralização e recupere a reserva pré-frontal.',
                    url: 'jogos/jogo-neutralizacao-ironica-fusao-pensamento.html',
                    cta: 'Iniciar Prática →'
                },
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Busca por Reasseguramento e Dependência de Certeza (EMBC-RE / T-83)',
                    desc: 'Avalie alívio negativo (Salkovskis), erosão da metaconfiança (van den Hout & Kindt), desgaste vincular (Joiner) e terceirização epistêmica.',
                    url: 'testes/teste-busca-compulsiva-reasseguramento.html',
                    cta: 'Realizar Escala →'
                },
                {
                    type: 'Treino Neurocognitivo',
                    title: 'Matriz de Autonomia Epistêmica e Desarme do Reasseguramento (Dia 82)',
                    desc: 'Treine o atraso deliberado diante da dúvida, proteja a metaconfiança mnêmica e alcance a soberania na incerteza.',
                    url: 'jogos/jogo-autonomia-epistemica-reasseguramento.html',
                    cta: 'Iniciar Prática →'
                },
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Crença no Mundo Justo e Autoculpabilização (EMCMJ-AI / T-88)',
                    desc: 'Avalie pacto do mundo justo (Lerner), autoculpa como controle ilusório (Leotti & Delgado), culpa caractereológica (Janoff-Bulman; Young) e intolerância ao acaso.',
                    url: 'testes/teste-crenca-mundo-justo-autoculpabilizacao.html',
                    cta: 'Realizar Escala →'
                },
                {
                    type: 'Treino Neurocognitivo',
                    title: 'Matriz de Discriminação Causal e Desarme da Autoculpa (Dia 87)',
                    desc: 'Separe alcance técnico real, ação de terceiros e contingência sem recorrer ao tribunal interno do mundo justo.',
                    url: 'jogos/jogo-discriminacao-causal-desarme-autoculpa.html',
                    cta: 'Iniciar Prática →'
                }
            ]
        },
        {
            id: 'apego-defensivo-vinculos-complexos',
            areaBadge: 'Relações & Limites',
            categorySlug: 'orientacao-familiar',
            title: 'Vínculo Traumático, Limerência & Armadilhas Relacionais',
            shortDesc: 'Do reforço intermitente e obsessão romântica ao gaslighting, apaziguamento compulsivo (fawning), codependência, ambivalência afetiva e hiperindependência.',
            subtitle: 'Um mapa neuropsicológico das dinâmicas de poder, dependência afetiva e autoproteção extrema que se formam em relações marcadas por imprevisibilidade.',
            coverImage: 'assets/imagens/hero-11.jpg',
            estimatedTime: '58 min de leitura total',
            clinicalRationale: 'Por que pessoas lúcidas permanecem presas a relações que drenam sua saúde psíquica — ou, no extremo oposto, erguem muralhas impenetráveis contra qualquer dependência saudável? Esta trilha examina a neurobiologia do aprisionamento e da defesa relacional: do reforço intermitente e da limerência à corrosão da confiança perceptiva no gaslighting, passando pelas respostas de sobrevivência do fawning e do papel de salvador até o fechamento blindado da hiperindependência.',
            steps: [
                {
                    role: 'Reforço Intermitente',
                    readTime: '9 min',
                    title: 'A Neurobiologia do Vínculo Traumático e do Reforço Intermitente',
                    url: 'artigos/a-neurobiologia-do-vinculo-traumatico-reforco-intermitente.html',
                    summary: 'Como a alternância imprevisível entre migalhas de afeto e frieza sequestra o circuito dopaminérgico de recompensa de forma semelhante a uma adicção.',
                    bridgeNote: 'Quando essa incerteza alimenta fantasia incessante por vínculos ambíguos ou indisponíveis, surge o fenômeno da limerência.'
                },
                {
                    role: 'Obsessão Afetiva',
                    readTime: '8 min',
                    title: 'A Neurobiologia da Limerência e da Idealização Romântica Compulsiva',
                    url: 'artigos/a-neurobiologia-da-limerencia-e-idealizacao-compulsiva.html',
                    summary: 'Diferencie amor maduro de fixação cognitiva involuntária e entenda por que a ambiguidade do outro amplifica o desejo obsessivo.',
                    bridgeNote: 'Em relações abusivas ou cronicamente invalidantes, a própria confiança na percepção da realidade passa a ser corroída.'
                },
                {
                    role: 'Invalidação Epistêmica',
                    readTime: '9 min',
                    title: 'A Neurobiologia do Gaslighting Epistêmico e da Invalidação Emocional',
                    url: 'artigos/a-neurobiologia-do-gaslighting-epistemico-e-invalidacao-emocional.html',
                    summary: 'Como a distorção sistemática dos fatos enfraquece a agência metacognitiva e gera autodúvida crônica sobre memória e sentimentos.',
                    bridgeNote: 'Diante da ameaça constante de conflito ou rejeição, o sistema nervoso aprende uma quarta resposta de trauma: agradar compulsivamente.'
                },
                {
                    role: 'Resposta de Fawning',
                    readTime: '8 min',
                    title: 'A Neurobiologia da Resposta de Fawning e o Apaziguamento Social Compulsivo',
                    url: 'artigos/a-neurobiologia-do-fawning-e-apaziguamento-social.html',
                    summary: 'Como a hiper-agradabilidade e a anulação dos próprios limites surgem como estratégia inteligente de sobrevivência diante de ambientes hostis.',
                    bridgeNote: 'Quando esse apaziguamento se cristaliza em identidade, assume a forma clínica da codependência e da compulsão por resgatar o outro.'
                },
                {
                    role: 'Papel de Salvador',
                    readTime: '8 min',
                    title: 'A Neurobiologia da Codependência e do Papel de Salvador',
                    url: 'artigos/a-neurobiologia-da-codependencia-e-papel-de-salvador.html',
                    summary: 'Por que tentar consertar a vida alheia mascara o pavor do abandono, perpetua o desgaste e desconecta o sujeito das próprias necessidades.',
                    bridgeNote: 'Em outros casos, a dor relacional não gera apenas entrega submissa, mas um pêndulo exaustivo entre desejar vínculo e fugir quando a intimidade fica real.'
                },
                {
                    role: 'Pêndulo Aproximação–Fuga',
                    readTime: '8 min',
                    title: 'A Neurobiologia da Ambivalência Afetiva e do Medo da Intimidade',
                    url: 'artigos/a-neurobiologia-da-ambivalencia-afetiva-e-medo-da-intimidade.html',
                    summary: 'Como o apego desorganizado (Main & Hesse) e o conflito aproximação–evitação (Estriado, BNST e BIS) transformam proximidade em impulso de fuga.',
                    bridgeNote: 'No pêndulo oposto, após sucessivas decepções, o cérebro pode declarar que depender de alguém nunca mais é seguro.'
                },
                {
                    role: 'Solidão Defensiva',
                    readTime: '8 min',
                    title: 'A Neurobiologia da Autossuficiência Compulsiva e da Hiperindependência',
                    url: 'artigos/a-neurobiologia-da-autossuficiencia-compulsiva-e-hiperindependencia.html',
                    summary: 'Entenda a desativação defensiva do apego: por que recusar toda ajuda parece força, mas aprisiona o sistema nervoso em sobrecarga solitária.',
                    bridgeNote: 'Explore as escalas psicométricas e o laboratório de assertividade e limites abaixo para transformar compreensão em autonomia.'
                }
            ],
            ecosystem: [
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Vínculo Traumático e Reforço Intermitente (EVT-DRI)',
                    desc: 'Avalie ciclos de dependência afetiva, abstinência relacional e clareza de limites.',
                    url: 'testes/teste-vinculo-traumatico-dependencia-afetiva.html',
                    cta: 'Realizar Autoavaliação →'
                },
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Fawning e Apaziguamento Social (EFASA)',
                    desc: 'Identifique padrões de supressão da autenticidade e hiper-adaptação ao outro.',
                    url: 'testes/teste-fawning-apaziguamento-social.html',
                    cta: 'Avaliar Padrão Relacional →'
                },
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Ambivalência Afetiva e Medo da Intimidade (EMAA-MI / T-72)',
                    desc: 'Avalie conflito aproximação–evitação (BIS/BNST), desativação por hipercrítica e bloqueio da reciprocidade.',
                    url: 'testes/teste-ambivalencia-afetiva-medo-intimidade.html',
                    cta: 'Realizar Escala →'
                },
                {
                    type: 'Treino Relacional',
                    title: 'Matriz de Navegação Relacional e Desarme da Ambivalência (Dia 71)',
                    desc: 'Pratique micro-aproximações honestas e regulação da vulnerabilidade sem recuo defensivo.',
                    url: 'jogos/jogo-navegacao-intimidade-desarme-ambivalencia.html',
                    cta: 'Iniciar Prática →'
                },
                {
                    type: 'Treino Relacional',
                    title: 'Matriz de Assertividade e Calibração de Limites',
                    desc: 'Pratique respostas firmes e respeitosas diante de pressões e invasões de fronteira.',
                    url: 'jogos/jogo-calibracao-limites-assertividade.html',
                    cta: 'Praticar Limites →'
                }
            ]
        },
        {
            id: 'sistema-nervoso-alerta-exaustao',
            areaBadge: 'Regulação Autonômica',
            categorySlug: 'saude-mental',
            title: 'Hipervigilância, Congelamento Funcional & Medo da Calmaria',
            shortDesc: 'Da janela de tolerância e sensibilização central à adicção à adrenalina, congelamento mascarado, anestesia afetiva e auto-sabotagem.',
            subtitle: 'Uma cartografia do sistema nervoso autônomo quando o organismo esquece como sair do modo de guerra e passa a estranhar a própria paz.',
            coverImage: 'assets/imagens/hero-6.jpg',
            estimatedTime: '84 min de leitura total',
            clinicalRationale: 'Muitas pessoas oscilam entre viver aceleradas em estado de emergência e colapsar em apatia silenciosa — sem perceber que ambos os polos pertencem à mesma desregulação autonômica. Esta trilha começa apresentando o mapa da Janela de Tolerância, investiga a falha do filtro talâmico na hipervigilância e a dependência de adrenalina, revela o congelamento funcional por trás da alta produtividade, analisa a anestesia afetiva e encerra explicando por que o cérebro traumatizado teme a serenidade.',
            steps: [
                {
                    role: 'Mapa Autonômico',
                    readTime: '9 min',
                    title: 'A Neurobiologia da Janela de Tolerância e da Regulação Autonômica',
                    url: 'artigos/a-neurobiologia-da-janela-de-tolerancia-e-regulacao-autonomica.html',
                    summary: 'Compreenda as três zonas do sistema nervoso — segurança ventral, hiperativação simpática e colapso dorsal — e como ampliar sua margem regulatória.',
                    bridgeNote: 'Quando o organismo permanece tempo demais acima da janela, o filtro sensorial perde precisão e tudo passa a soar como perigo.'
                },
                {
                    role: 'Sensibilização Central',
                    readTime: '8 min',
                    title: 'A Neurobiologia da Hipervigilância Crônica e a Falha do Filtro Talâmico',
                    url: 'artigos/a-neurobiologia-da-hipervigilancia-cronica-sensibilizacao-central.html',
                    summary: 'Por que sons, expressões faciais e imprevistos triviais disparam descargas de alarme contínuas e exaurem a reserva atencional.',
                    bridgeNote: 'Com o tempo, essa descarga catecolaminérgica vira o único combustível conhecido para produzir, gerando a urgência crônica.'
                },
                {
                    role: 'Modo de Emergência',
                    readTime: '8 min',
                    title: 'A Neurobiologia da Urgência Crônica e da Adicção à Adrenalina',
                    url: 'artigos/a-neurobiologia-da-urgencia-cronica-e-adiccao-a-adrenalina.html',
                    summary: 'Por que o cérebro acostumado à pressão só consegue agir na véspera do prazo e sente desconforto quando a agenda desacelera.',
                    bridgeNote: 'Quando o motor simpático e o freio dorsal ficam pressionados ao mesmo tempo, nasce o congelamento funcional.'
                },
                {
                    role: 'Exaustão Mascarada',
                    readTime: '8 min',
                    title: 'A Neurobiologia do Congelamento Funcional e da Exaustão Mascarada',
                    url: 'artigos/a-neurobiologia-do-congelamento-funcional-e-exaustao-mascarada.html',
                    summary: 'Como é possível continuar cumprindo metas profissionais no piloto automático enquanto a vitalidade, o desejo e a presença paralisam por dentro.',
                    bridgeNote: 'Para suportar esse descompasso, a mente tenta silenciar o desconforto emocional por meio da esquiva e do entorpecimento.'
                },
                {
                    role: 'Anestesia Afetiva',
                    readTime: '8 min',
                    title: 'A Neurobiologia da Esquiva Experiencial e da Anestesia Afetiva',
                    url: 'artigos/a-neurobiologia-da-esquiva-experiencial-e-anestesia-afetiva.html',
                    summary: 'Por que lutar contra emoções desagradáveis amplifica o sofrimento crônico e embota também a capacidade de sentir alegria.',
                    bridgeNote: 'Sob pânico intenso ou exaustão sem escapatória, essa anestesia pode se aprofundar em um disjuntor corticolímbico completo: a despersonalização e desrealização.'
                },
                {
                    role: 'Disjuntor Corticolímbico',
                    readTime: '9 min',
                    title: 'A Neurobiologia da Despersonalização e Desrealização Defensiva',
                    url: 'artigos/a-neurobiologia-da-despersonalizacao-e-desrealizacao-defensiva.html',
                    summary: 'Como o freio do vlPFC sobre amígdala e ínsula (Sierra & Berrios) amortece a sensação de realidade sem perder a lucidez e como o aterramento dissolve o ciclo.',
                    bridgeNote: 'Mesmo quando a sobrecarga diminui e a vida finalmente se estabiliza, o cérebro moldado no alerta pode ainda estranhar e sabotar a própria paz.'
                },
                {
                    role: 'Reeducação da Segurança',
                    readTime: '8 min',
                    title: 'A Neurobiologia da Auto-Sabotagem e do Medo da Serenidade',
                    url: 'artigos/a-neurobiologia-da-auto-sabotagem-e-medo-da-serenidade.html',
                    summary: 'Por que a calmaria soa suspeita para um sistema nervoso moldado no caos e como treinar gradualmente a tolerância ao bem-estar.',
                    bridgeNote: 'Mesmo quando enxerga portas abertas para mudar de cenário, esse sistema em busca de previsibilidade pode agarrar-se ao sofrimento familiar.'
                },
                {
                    role: 'Travessia Executiva',
                    readTime: '8 min',
                    title: 'A Neurobiologia do Apego ao Conhecido e da Resistência à Mudança',
                    url: 'artigos/a-neurobiologia-do-apego-ao-conhecido-e-resistencia-a-mudanca.html',
                    summary: 'Por que o cérebro preditivo prefere uma dor mapeada ao custo metabólico da incerteza e como desarmar a inércia do status quo com micro-desvios.',
                    bridgeNote: 'Mapeie sua janela autonômica e seu índice de apego ao conhecido nas ferramentas interativas abaixo.'
                }
            ],
            ecosystem: [
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala da Janela de Tolerância e Regulação Autonômica (EJTRA)',
                    desc: 'Avalie padrões de hiperativação, colapso dorsal e flexibilidade vagal no cotidiano.',
                    url: 'testes/teste-janela-tolerancia-regulacao-autonomica.html',
                    cta: 'Avaliar Regulação →'
                },
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Congelamento Funcional e Exaustão Mascarada (EMCF-EM)',
                    desc: 'Identifique sinais de alta performance externa combinada a paralisia interna.',
                    url: 'testes/teste-congelamento-funcional-exaustao-mascarada.html',
                    cta: 'Fazer Rastreio →'
                },
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Apego ao Conhecido e Status Quo (EMAC-SQ / T-73)',
                    desc: 'Avalie homeostase preditiva (Friston/Barrett), custos irrecuperáveis e vertigem da liberdade diante da mudança.',
                    url: 'testes/teste-apego-conhecido-resistencia-mudanca.html',
                    cta: 'Realizar Escala →'
                },
                {
                    type: 'Treino Neurocognitivo',
                    title: 'Matriz de Travessia Executiva e Desarme da Inércia (Dia 72)',
                    desc: 'Pratique micro-desvios graduais, desarme a falácia dos custos irrecuperáveis e alcance o solo inédito.',
                    url: 'jogos/jogo-travessia-executiva-desarme-inercia.html',
                    cta: 'Iniciar Prática →'
                },
                {
                    type: 'Treino Autonômico',
                    title: 'Matriz de Regulação Autonômica e Equilíbrio Homeostático',
                    desc: 'Exercite decisões de autorregulação em cenários de sobrecarga simpática e dorsal.',
                    url: 'jogos/jogo-regulacao-autonomica.html',
                    cta: 'Iniciar Treino →'
                },
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Despersonalização, Desrealização e Monitoramento (EMDD-MM / T-82)',
                    desc: 'Avalie estranhamento corporal (Sierra & Berrios), desrealização (Seth), embotamento corticolímbico e checagem catastrófica (Hunter & David).',
                    url: 'testes/teste-despersonalizacao-desrealizacao-defensiva.html',
                    cta: 'Realizar Escala →'
                },
                {
                    type: 'Treino Neurocognitivo',
                    title: 'Matriz de Aterramento Sensorial e Desarme da Despersonalização (Dia 81)',
                    desc: 'Treine a saída do véu dissociativo, aposente checagens introspectivas e reative a presença exteroceptiva concreta.',
                    url: 'jogos/jogo-aterramento-sensorial-despersonalizacao.html',
                    cta: 'Iniciar Prática →'
                }
            ]
        },
        {
            id: 'identidade-presenca-tempo-interior',
            areaBadge: 'Self & Presença',
            categorySlug: 'desenvolvimento-pessoal',
            title: 'Identidade, Comparação Social, Silêncio & Presença no Real',
            shortDesc: 'Da dor do status relativo e fenômeno do impostor ao cinismo defensivo, devaneio compensatório, nostalgia e tolerância ao silêncio.',
            subtitle: 'Uma investigação sobre como o cérebro fabrica ilusões de insuficiência ou fugas temporais — e como reconquistar enraizamento no presente.',
            coverImage: 'assets/imagens/hero-9.jpg',
            estimatedTime: '84 min de leitura total',
            clinicalRationale: 'Quando o valor próprio depende de rankings externos e o presente parece árido ou ameaçador, o cérebro recorre a defesas identitárias e temporais: compara-se compulsivamente, desconfia das próprias conquistas, blinda-se no cinismo ou refugia-se na fantasia e no passado idealizado. Esta trilha desmonta cada uma dessas fugas até devolver ao leitor a capacidade contemplativa de habitar o silêncio e a realidade imperfeita.',
            steps: [
                {
                    role: 'Status Relativo',
                    readTime: '8 min',
                    title: 'A Neurobiologia da Comparação Social Compulsiva e da Dor do Status Relativo',
                    url: 'artigos/a-neurobiologia-da-comparacao-social-e-status-relativo.html',
                    summary: 'Como o estriado ventral mede valor próprio por contraste hierárquico e por que a comparação incessante descalibra a autoestima.',
                    bridgeNote: 'Mesmo diante de conquistas objetivas, essa régua distorcida frequentemente impede o cérebro de internalizar a própria competência.'
                },
                {
                    role: 'Calibração Atribucional',
                    readTime: '8 min',
                    title: 'A Neurobiologia do Fenômeno do Impostor e a Descalibração Atribucional',
                    url: 'artigos/a-neurobiologia-do-fenomeno-do-impostor.html',
                    summary: 'Por que o cérebro atribui sucessos à sorte e falhas à identidade — e como recalibrar o reconhecimento realista das próprias habilidades.',
                    bridgeNote: 'Quando a identidade se organiza exclusivamente ao redor do olhar externo e de papéis de aprovação, até o próprio querer desaparece por trás do falso self.'
                },
                {
                    role: 'Falso Self & Papel Social',
                    readTime: '9 min',
                    title: 'A Neurobiologia do Falso Self e da Alienação do Desejo Próprio',
                    url: 'artigos/a-neurobiologia-do-falso-self-e-alienacao-do-desejo.html',
                    summary: 'Como a hipermentalização normativa (dmPFC/TPJ) e a subjugação precoce (Winnicott; Young) silenciam a ínsula e o vmPFC, apagando o gesto espontâneo.',
                    bridgeNote: 'Sustentar uma imagem editada para o olhar externo nasce muitas vezes de uma ilusão perceptiva precisa: o efeito holofote.'
                },
                {
                    role: 'Vigilância Social',
                    readTime: '9 min',
                    title: 'A Neurobiologia do Efeito Holofote e da Vigilância do Olhar Alheio',
                    url: 'artigos/a-neurobiologia-do-efeito-holofote-e-vigilancia-social.html',
                    summary: 'Como a ancoragem egocêntrica (Gilovich), o mPFC sob observação (Somerville) e a atenção autofocada (Clark & Wells) ampliam o julgamento percebido e travam a espontaneidade.',
                    bridgeNote: 'Para não sofrer mais com frustrações e expectativas frustradas após tanta adaptação externa, muitos adotam uma couraça de descrença antecipada.'
                },
                {
                    role: 'Couraça da Descrença',
                    readTime: '8 min',
                    title: 'A Neurobiologia do Cinismo Defensivo e da Esperança Bloqueada',
                    url: 'artigos/a-neurobiologia-do-cinismo-defensivo-e-esperanca-bloqueada.html',
                    summary: 'Como a previsão afetiva negativa tenta amortecer decepções futuras, mas acaba bloqueando a abertura para experiências transformadoras.',
                    bridgeNote: 'Quando a realidade parece hostil ou insuficiente, a imaginação pode deixar de ser criativa para virar rota de fuga compulsiva.'
                },
                {
                    role: 'Fuga Imaginativa',
                    readTime: '8 min',
                    title: 'A Neurobiologia do Devaneio Excessivo e da Fantasia Compensatória',
                    url: 'artigos/a-neurobiologia-do-devaneio-excessivo-e-fantasia-compensatoria.html',
                    summary: 'Entenda os circuitos da rede de modo padrão na absorção imaginativa e por que roteiros mentais perfeitos roubam energia da vida real.',
                    bridgeNote: 'Outra forma sutil de escapar do risco do agora é congelar o afeto na idealização seletiva de tempos que já se foram.'
                },
                {
                    role: 'Fixação no Passado',
                    readTime: '8 min',
                    title: 'A Neurobiologia da Nostalgia Melancólica e da Fixação no Passado',
                    url: 'artigos/a-neurobiologia-da-nostalgia-melancolica-e-fixacao-no-passado.html',
                    summary: 'Como a memória episódica edita lembranças antigas para produzir conforto regressivo e como transformar saudade em impulso para o presente.',
                    bridgeNote: 'Se na nostalgia o cérebro idealiza o passado para fugir do risco presente, na desconexão temporal ele trata o próprio Eu Futuro como um estranho.'
                },
                {
                    role: 'Continuidade Temporal',
                    readTime: '9 min',
                    title: 'A Neurobiologia da Desconexão com o Eu Futuro e do Desconto Temporal',
                    url: 'artigos/a-neurobiologia-da-desconexao-com-o-eu-futuro.html',
                    summary: 'Como o mPFC rostral (Hershfield) desacopla do porvir, o circuito beta vence a rede delta (McClure; Ainslie) e a procrastinação terceiriza ônus afetivos ao amanhã.',
                    bridgeNote: 'Reconciliados passado e futuro em uma mesma história de cuidado, encerramos enfrentando o teste mais honesto da presença: sustentar o tédio e o silêncio interior sem anestesia digital.'
                },
                {
                    role: 'Tolerância ao Silêncio',
                    readTime: '8 min',
                    title: 'A Neurobiologia do Tédio Crônico e da Intolerância ao Silêncio Interior',
                    url: 'artigos/a-neurobiologia-do-tedio-cronico-e-intolerancia-ao-silencio.html',
                    summary: 'Por que ficar a sós consigo mesmo dispara inquietação dopaminérgica e como o silêncio contemplativo restaura a criatividade e a integração do self.',
                    bridgeNote: 'Avalie seus padrões de impostor e intolerância ao tédio e exercite a atenção contemplativa nos recursos abaixo.'
                }
            ],
            ecosystem: [
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Fenômeno do Impostor e Calibração Atribucional (EFICA)',
                    desc: 'Mapeie distorções na atribuição de mérito, medo de exposição e perfeccionismo.',
                    url: 'testes/teste-fenomeno-impostor-calibracao.html',
                    cta: 'Realizar Escala →'
                },
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Intolerância ao Tédio e Fome de Estímulos (EMIT-FE)',
                    desc: 'Avalie dependência de hiperestimulação e capacidade de sustentar pausas contemplativas.',
                    url: 'testes/teste-tedio-cronico-fome-estimulos.html',
                    cta: 'Avaliar Relação com o Silêncio →'
                },
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Falso Self e Desconexão do Desejo (EMFS-DD / T-71)',
                    desc: 'Avalie atuação normativa, subjugação, silenciamento da ínsula/vmPFC e alienação no Das Man.',
                    url: 'testes/teste-falso-self-alienacao-desejo.html',
                    cta: 'Realizar Escala →'
                },
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Efeito Holofote e Vigilância Social (EMEH-VS / T-86)',
                    desc: 'Mapeie ancoragem egocêntrica (Gilovich), alarme do sociômetro (Somerville; Leary), atenção autofocada (Clark & Wells) e captura pelo olhar.',
                    url: 'testes/teste-efeito-holofote-vigilancia-social.html',
                    cta: 'Realizar Escala →'
                },
                {
                    type: 'Treino Neurocognitivo',
                    title: 'Matriz de Desarme do Holofote e Soberania Presencial (Dia 85)',
                    desc: 'Exercite o giro da atenção para o ambiente vivo, descentralização egocêntrica e espontaneidade diante do olhar alheio.',
                    url: 'jogos/jogo-calibracao-atencional-efeito-holofote.html',
                    cta: 'Iniciar Prática →'
                },
                {
                    type: 'Escala Psicométrica',
                    title: 'Escala de Desconexão com o Eu Futuro e Desconto Temporal (EDEF-DT / T-87)',
                    desc: 'Mapeie desacoplamento do mPFC (Hershfield), captura pelo circuito beta (McClure; Ainslie), terceirização afetiva (Sirois) e cuidado temporal (Parfit; Heidegger).',
                    url: 'testes/teste-desconexao-eu-futuro-desconto-temporal.html',
                    cta: 'Realizar Escala →'
                },
                {
                    type: 'Treino Neurocognitivo',
                    title: 'Matriz de Ponte Temporal e Aliança com o Eu Futuro (Dia 86)',
                    desc: 'Treine pré-compromissos da Rede Delta, neutralize iscas imediatas do Circuito Beta e fortaleça a unidade biográfica com seu Eu Futuro.',
                    url: 'jogos/jogo-ponte-temporal-eu-futuro.html',
                    cta: 'Iniciar Prática →'
                },
                {
                    type: 'Treino Neurocognitivo',
                    title: 'Matriz de Soberania do Desejo e Desarme do Falso Self (Dia 70)',
                    desc: 'Consolide gestos espontâneos e reative a escuta interoceptiva longe das máscaras de má-fé.',
                    url: 'jogos/jogo-soberania-desejo-falso-self.html',
                    cta: 'Iniciar Prática →'
                },
                {
                    type: 'Treino Contemplativo',
                    title: 'Matriz de Tolerância ao Silêncio e Atenção Contemplativa',
                    desc: 'Treine desaceleração atencional e presença sem recorrer a estímulos compensatórios.',
                    url: 'jogos/jogo-tolerancia-silencio-atencao-contemplativa.html',
                    cta: 'Iniciar Prática →'
                }
            ]
        }
    ];

    const DESTAQUES_EDITORIAIS = [
        {
            badge: 'Neurociência dos Afetos • Leitura Essencial',
            title: 'A Neurobiologia da Alexitimia e a Desconexão Ínsulo-Pré-Frontal',
            thesis: '“Quando faltam palavras precisas para diferenciar o que sentimos, a amígdala permanece sem freio simbólico e o corpo assume a narrativa por meio da somatização e da fadiga autonômica.”',
            summary: 'Um mergulho clínico na comunicação entre a ínsula anterior e o córtex pré-frontal, explicando a teoria da granularidade emocional e como reconstruir a alfabetização afetiva na vida adulta.',
            url: 'artigos/a-neurobiologia-da-alexitimia-e-a-desconexao-insulo-pre-frontal.html',
            trackId: 'corpo-interocepcao-afetos',
            trackLabel: 'Trilha: Corpo & Regulação Afetiva',
            coverImage: 'assets/imagens/hero-16.jpg',
            tags: ['Alexitimia', 'Ínsula Anterior', 'Psicossomática']
        },
        {
            badge: 'Regulação Autonômica • Novo Destaque',
            title: 'A Neurobiologia da Janela de Tolerância e da Regulação Autonômica',
            thesis: '“Oscilar entre a hiperativação ansiosa e o congelamento silencioso não é fraqueza de caráter: é o sistema nervoso tentando sobreviver fora da sua zona de segurança fisiológica.”',
            summary: 'Um mapa clínico claro das três zonas autonômicas — segurança ventral, luta/fuga simpática e colapso dorsal — com caminhos práticos para ampliar a resiliência do sistema nervoso.',
            url: 'artigos/a-neurobiologia-da-janela-de-tolerancia-e-regulacao-autonomica.html',
            trackId: 'sistema-nervoso-alerta-exaustao',
            trackLabel: 'Trilha: Hipervigilância & Congelamento',
            coverImage: 'assets/imagens/hero-6.jpg',
            tags: ['Janela de Tolerância', 'Sistema Nervoso', 'Teoria Polivagal']
        },
        {
            badge: 'Metacognição • Destaque Clínico',
            title: 'A Neurobiologia da Desfusão Cognitiva e da Metacognição',
            thesis: '“A liberdade psíquica não começa quando você consegue silenciar todos os pensamentos difíceis, mas no instante em que deixa de confundir um evento mental com uma sentença da realidade.”',
            summary: 'Como o córtex pré-frontal atua como observador metacognitivo para quebrar loops de catastrofização, hiper-racionalização e ruminação pós-evento.',
            url: 'artigos/a-neurobiologia-da-desfusao-cognitiva-e-metacognicao.html',
            trackId: 'defesas-cognitivas-decisao',
            trackLabel: 'Trilha: Defesas Cognitivas & Decisão',
            coverImage: 'assets/imagens/hero-8.jpg',
            tags: ['Desfusão Cognitiva', 'Metacognição', 'Flexibilidade']
        },
        {
            badge: 'Filosofia & Cultura • Reflexão Crítica',
            title: 'A Sociedade do Cansaço e a Tirania Silenciosa da Autoexploração',
            thesis: '“O sujeito contemporâneo já não precisa de um vigia externo para exaurir suas forças: convencido de que é um projeto ilimitado de performance, ele cobra a si mesmo até o colapso.”',
            summary: 'Uma articulação entre a filosofia social de Byung-Chul Han, a neurobiologia do esgotamento pré-frontal e o resgate existencial do ócio contemplativo e dos limites humanos.',
            url: 'artigos/sociedade-do-cansaso-tirania-autoexploracao.html',
            trackId: 'sentido-sociedade-existencia',
            trackLabel: 'Trilha: Sociedade & Sentido Vital',
            coverImage: 'assets/imagens/hero-14.jpg',
            tags: ['Byung-Chul Han', 'Burnout', 'Existencialismo']
        }
    ];

    function getAllProgress() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : {};
        } catch (e) {
            return {};
        }
    }

    function getTrackProgress(trackId) {
        const all = getAllProgress();
        const arr = all[trackId];
        return Array.isArray(arr) ? arr : [];
    }

    function toggleStepProgress(trackId, stepIndex) {
        const all = getAllProgress();
        const current = Array.isArray(all[trackId]) ? all[trackId] : [];
        const pos = current.indexOf(stepIndex);
        if (pos === -1) {
            current.push(stepIndex);
        } else {
            current.splice(pos, 1);
        }
        all[trackId] = current;
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
        } catch (e) {
            // Ignora falha de armazenamento privado
        }
        return current;
    }

    function markStepCompleted(trackId, stepIndex) {
        const all = getAllProgress();
        const current = Array.isArray(all[trackId]) ? all[trackId] : [];
        if (current.indexOf(stepIndex) === -1) {
            current.push(stepIndex);
            all[trackId] = current;
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
            } catch (e) {}
        }
        return current;
    }

    function resetTrackProgress(trackId) {
        const all = getAllProgress();
        delete all[trackId];
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
        } catch (e) {}
    }

    function normalizeArticleKey(urlOrPath) {
        if (!urlOrPath) return '';
        const clean = String(urlOrPath).split('?')[0].split('#')[0].replace(/\\/g, '/');
        const idx = clean.indexOf('artigos/');
        if (idx !== -1) return clean.slice(idx);
        const parts = clean.split('/');
        return 'artigos/' + parts[parts.length - 1];
    }

    function findTrackByArticleUrl(urlOrPath, preferredTrackId) {
        const key = normalizeArticleKey(urlOrPath);
        if (!key) return null;

        if (preferredTrackId) {
            const pref = TRILHAS_LEITURA.find(function (t) { return t.id === preferredTrackId; });
            if (pref) {
                const prefIdx = pref.steps.findIndex(function (s) { return normalizeArticleKey(s.url) === key; });
                if (prefIdx !== -1) {
                    return { track: pref, stepIndex: prefIdx };
                }
            }
        }

        for (let i = 0; i < TRILHAS_LEITURA.length; i++) {
            const t = TRILHAS_LEITURA[i];
            const idx = t.steps.findIndex(function (s) { return normalizeArticleKey(s.url) === key; });
            if (idx !== -1) {
                return { track: t, stepIndex: idx };
            }
        }
        return null;
    }

    window.DeoTrilhas = {
        tracks: TRILHAS_LEITURA,
        highlights: DESTAQUES_EDITORIAIS,
        getTrackById: function (id) {
            return TRILHAS_LEITURA.find(function (t) { return t.id === id; }) || null;
        },
        findTrackByArticleUrl: findTrackByArticleUrl,
        getTrackProgress: getTrackProgress,
        toggleStepProgress: toggleStepProgress,
        markStepCompleted: markStepCompleted,
        resetTrackProgress: resetTrackProgress
    };
})();
