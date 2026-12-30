/**
 * Catálogo Modular de Escalas e Testes Complementares (Esteira Integrada)
 * Plataforma Clínica Segura — Deo Magalhães (CRP 04/42784)
 *
 * GOVERNANÇA DE INTEGRAÇÃO AUTOMÁTICA (Pilar 3.2 em .agents/rules/regras-esteira.md):
 * Sempre que a esteira publicar um novo teste em `testes/teste-slug.html`,
 * adicione o objeto estruturado correspondente no TOPO deste array `window.SESSAO_CATALOGO_EXTRA`.
 *
 * O motor de `sessao/index.html` consome este catálogo automaticamente para:
 *  - Gerar o card no seletor (com busca e filtro por aba)
 *  - Executar a sessão trancada cronometrada
 *  - Codificar e enviar o protocolo via WhatsApp (sem exibir o laudo ao paciente)
 *  - Destrancar via senha exclusiva do neuropsicólogo e emitir o Laudo A4 timbrado
 *
 * PROIBIÇÕES ESTRITAS:
 *  - Zero notação LaTeX bruta nos textos. Use apenas Unicode nativo e HTML semântico.
 *  - Autor canônico obrigatório: Deo Magalhães (CRP 04/42784), sem títulos médicos abreviados.
 *  - IDs únicos em MAIÚSCULAS com sublinhado (ex: "EMUC_DA", "ECSCM", "EFICA").
 */

window.SESSAO_CATALOGO_EXTRA = [
    {
        id: "EMEH_VS",
        code: "T-86",
        shortTitle: "EMEH-VS (Efeito Holofote & Vigilância Social)",
        fullTitle: "Escala Multidimensional de Efeito Holofote, Hiperconsciência Social e Vigilância do Olhar Alheio (EMEH-VS / T-86)",
        cardDescription: "20 itens (4 dimensões). Ancoragem egocêntrica e superestimação de visibilidade (Gilovich; Epley), alarme do sociômetro e ativação mPFC (Somerville; Leary), atenção autofocada e auto-objetificação (Clark & Wells; Fredrickson) e captura pelo olhar (Sartre; Marco Aurélio; Epicteto).",
        category: "Ansiedade & Cognição Social",
        icon: "sun",
        accentColor: "amber",
        protocolPrefix: "DM-EHVS-",
        instruction: "Leia cada afirmação abaixo e assinale o quanto ela reflete sua experiência recente diante de <strong>situações de exposição social, pequenas falhas em público ou sensação de estar sendo observado(a)</strong>.",
        options: [
            { value: 1, label: "Discordo Totalmente", desc: "Não reflete" },
            { value: 2, label: "Discordo Parcialmente", desc: "Pouco frequente" },
            { value: 3, label: "Concordo Parcialmente", desc: "Frequente" },
            { value: 4, label: "Concordo Totalmente", desc: "Reflete muito" }
        ],
        subscales: [
            {
                id: "ancoragem_egocentrica_visibilidade",
                label: "Ancoragem Egocêntrica e Superestimação da Visibilidade (Gilovich / Epley et al.)",
                desc: "Tendência a supor que pequenos deslizes, detalhes visuais ou hesitações são notados e lembrados pela maioria das pessoas ao redor.",
                color: "bg-amber-600"
            },
            {
                id: "alarme_sociometro_observacao",
                label: "Alarme do Sociômetro e Ativação Corticolímbica Sob Observação (Somerville / Leary)",
                desc: "Reatividade autonômica e recrutamento do mPFC–dACC diante da simples percepção de estar sendo olhado, mesmo sem crítica explícita.",
                color: "bg-sky-600"
            },
            {
                id: "atencao_autofocada_autoobjetificacao",
                label: "Atenção Autofocada e Auto-Objetificação (Clark & Wells / Fredrickson & Roberts)",
                desc: "Deslocamento do foco para o monitoramento contínuo da própria voz, rosto e postura, consumindo memória de trabalho do dlPFC.",
                color: "bg-indigo-600"
            },
            {
                id: "inibicao_captura_olhar",
                label: "Inibição da Espontaneidade e Captura Pelo Olhar (Savitsky / Sartre / Marco Aurélio)",
                desc: "Paralisia da ação autêntica, evitação de oportunidades e submissão da paz mental à impressão presumida de uma plateia externa.",
                color: "bg-rose-600"
            }
        ],
        items: [
            { id: 1, text: "Quando cometo um pequeno deslize em público (tropeçar, gaguejar uma palavra ou derrubar algo), sinto que quase todos no ambiente perceberam e comentaram mentalmente.", domain: "ancoragem_egocentrica_visibilidade", domainLabel: "Ancoragem Egocêntrica", reverse: false },
            { id: 2, text: "Se estou com uma espinha, mancha discreta na roupa ou cabelo diferente, passo horas convencido(a) de que esse detalhe é o ponto mais visível para quem conversa comigo.", domain: "ancoragem_egocentrica_visibilidade", domainLabel: "Ancoragem Egocêntrica", reverse: false },
            { id: 3, text: "Ao chegar um pouco atrasado(a) ou entrar sozinho(a) em uma sala já cheia, sinto um desconforto intenso como se um holofote estivesse aceso diretamente sobre mim.", domain: "ancoragem_egocentrica_visibilidade", domainLabel: "Ancoragem Egocêntrica", reverse: false },
            { id: 4, text: "Acredito que as pessoas guardam na memória minhas falhas de fala ou momentos constrangedores por muito mais tempo do que eu mesmo(a) guardo os dos outros.", domain: "ancoragem_egocentrica_visibilidade", domainLabel: "Ancoragem Egocêntrica", reverse: false },
            { id: 5, text: "Tenho dificuldade em acreditar genuinamente que a maioria dos colegas ou desconhecidos está distraída com os próprios problemas e mal repara no que faço.", domain: "ancoragem_egocentrica_visibilidade", domainLabel: "Ancoragem Egocêntrica", reverse: false },

            { id: 6, text: "Apenas saber que alguém está me observando executar uma tarefa simples (assinar um papel, digitar, caminhar ou comer) já altera minha coordenação e acelera meu corpo.", domain: "alarme_sociometro_observacao", domainLabel: "Alarme Sociômetro", reverse: false },
            { id: 7, text: "Quando noto olhares em minha direção em um ambiente social, sinto instantaneamente calor no rosto, aperto no peito ou tensão nos ombros antes mesmo de saber o motivo.", domain: "alarme_sociometro_observacao", domainLabel: "Alarme Sociômetro", reverse: false },
            { id: 8, text: "Meu senso de valor pessoal cai rapidamente se percebo que não causei uma impressão impecável ou se noto indiferença em um grupo.", domain: "alarme_sociometro_observacao", domainLabel: "Alarme Sociômetro", reverse: false },
            { id: 9, text: "Em reuniões, aulas ou chamadas de vídeo, a sensação de estar exposto(a) me gera mais cansaço mental do que o esforço técnico do próprio trabalho.", domain: "alarme_sociometro_observacao", domainLabel: "Alarme Sociômetro", reverse: false },
            { id: 10, text: "Mesmo quando ninguém emite qualquer crítica, minha mente interpreta a presença silenciosa de observadores como julgamento severo em potencial.", domain: "alarme_sociometro_observacao", domainLabel: "Alarme Sociômetro", reverse: false },

            { id: 11, text: "Durante conversas ou apresentações, fico me observando 'de fora', monitorando o som da minha voz, a posição das mãos ou minha expressão facial.", domain: "atencao_autofocada_autoobjetificacao", domainLabel: "Atenção Autofocada", reverse: false },
            { id: 12, text: "Muitas vezes perco o fio da conversa ou esqueço o que ia dizer porque metade da minha mente estava ocupada checando como eu estava parecendo para os outros.", domain: "atencao_autofocada_autoobjetificacao", domainLabel: "Atenção Autofocada", reverse: false },
            { id: 13, text: "Ensaio mentalmente frases inteiras antes de falar em grupo por medo de soar confuso(a), inadequado(a) ou pouco inteligente.", domain: "atencao_autofocada_autoobjetificacao", domainLabel: "Atenção Autofocada", reverse: false },
            { id: 14, text: "Uso estratégias discretas de camuflagem (cruzar os braços, segurar um copo, olhar o celular ou falar baixo) para tentar 'sumir' do radar alheio.", domain: "atencao_autofocada_autoobjetificacao", domainLabel: "Atenção Autofocada", reverse: false },
            { id: 15, text: "Quando sinto ansiedade física por dentro (coração rápido ou rubor), presumo que isso está escancaradamente visível no meu rosto para todo mundo.", domain: "atencao_autofocada_autoobjetificacao", domainLabel: "Atenção Autofocada", reverse: false },

            { id: 16, text: "Deixo de fazer perguntas, defender minhas ideias ou participar de atividades que gostaria apenas para não correr o risco de parecer ridículo(a) ou errar em público.", domain: "inibicao_captura_olhar", domainLabel: "Captura Pelo Olhar", reverse: false },
            { id: 17, text: "Sinto que o julgamento presumido de estranhos ou conhecidos tem mais poder sobre minha paz mental do que minha própria avaliação honesta sobre minhas intenções.", domain: "inibicao_captura_olhar", domainLabel: "Captura Pelo Olhar", reverse: false },
            { id: 18, text: "Mesmo quando estou sozinho(a) ou fazendo algo livre, às vezes me pego ajustando meu comportamento como se houvesse uma câmera ou plateia invisível avaliando.", domain: "inibicao_captura_olhar", domainLabel: "Captura Pelo Olhar", reverse: false },
            { id: 19, text: "O medo de exposição e de ser observado(a) errando já me levou a evitar oportunidades importantes de trabalho, estudo, lazer ou convivência social.", domain: "inibicao_captura_olhar", domainLabel: "Captura Pelo Olhar", reverse: false, critical: true },
            { id: 20, text: "Quando cometo uma pequena imperfeição diante de alguém, sinto necessidade urgente de me justificar em excesso para 'limpar' minha imagem na mente do outro.", domain: "inibicao_captura_olhar", domainLabel: "Captura Pelo Olhar", reverse: false }
        ],
        cutoffs: [
            {
                max: 35,
                label: "Presença Espontânea e Calibração Social Lúcida",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                summary: "Bom ajuste da âncora egocêntrica, baixo consumo de memória de trabalho em automonitoramento e liberdade de ação diante do olhar alheio."
            },
            {
                max: 52,
                label: "Efeito Holofote Situacional Sob Exposição ou Pressão",
                badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-300",
                summary: "Em apresentações ou após pequenos deslizes, a mente tende a superestimar a visibilidade percebida, beneficiando-se do giro de atenção externa."
            },
            {
                max: 68,
                label: "Ciclo Ativo de Hiperconsciência Social e Auto-Objetificação",
                badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
                summary: "Forte recrutamento de mPFC–dACC sob observação, atenção autofocada frequente e comportamentos discretos de camuflagem que reduzem a fluência."
            },
            {
                max: 80,
                label: "Efeito Holofote Severo e Paralisia Pelo Olhar do Outro",
                badgeClass: "bg-red-100 text-red-800 border-red-300",
                summary: "Vigilância social intensa, exaustão executiva por automonitoramento e evitação de oportunidades importantes. Recomenda-se psicoterapia (TCC de Clark & Wells / Existencial)."
            }
        ],
        references: [
            "Clark, D. M., &amp; Wells, A. (1995). A cognitive model of social phobia. In R. G. Heimberg et al. (Eds.), <em>Social Phobia: Diagnosis, Assessment, and Treatment</em> (pp. 69-93). Guilford Press.",
            "Epicteto. (2012). <em>O Encheirídion (Manual de Epicteto)</em>. Editora UFS.",
            "Epley, N., Keysar, B., Van Boven, L., &amp; Gilovich, T. (2004). Perspective taking as egocentric anchoring and adjustment. <em>Journal of Personality and Social Psychology</em>, 87(3), 327-339.",
            "Fredrickson, B. L., &amp; Roberts, T.-A. (1997). Objectification theory: toward understanding women's lived experiences and mental health risks. <em>Psychology of Women Quarterly</em>, 21(2), 173-206.",
            "Gilovich, T., Medvec, V. H., &amp; Savitsky, K. (2000). The spotlight effect in social judgment: an egocentric bias in estimates of the salience of one's own actions and appearance. <em>Journal of Personality and Social Psychology</em>, 78(2), 211-222.",
            "Leary, M. R., Tambor, E. S., Terdal, S. K., &amp; Downs, D. L. (1995). Self-esteem as an interpersonal monitor: the sociometer hypothesis. <em>Journal of Personality and Social Psychology</em>, 68(3), 518-530.",
            "Marco Aurélio. (2019). <em>Meditações</em>. Edipro.",
            "Moradi, B., &amp; Huang, Y.-P. (2008). Objectification theory and psychology of women: a decade of advances and future directions. <em>Psychology of Women Quarterly</em>, 32(4), 377-398.",
            "Sartre, J.-P. (2015). <em>O Ser e o Nada</em>. Vozes.",
            "Savitsky, K., Epley, N., &amp; Gilovich, T. (2001). Do others judge us as harshly as we think? <em>Journal of Personality and Social Psychology</em>, 81(1), 44-56.",
            "Somerville, L. H., Jones, R. M., Ruberry, E. J., Dyke, J. P., Glover, G., &amp; Casey, B. J. (2013). The medial prefrontal cortex and the emergence of self-conscious emotion in adolescence. <em>Psychological Science</em>, 24(8), 1554-1562."
        ]
    },
    {
        id: "EMVAH_LD",
        code: "T-85",
        shortTitle: "EMVAH-LD (Atribuição Hostil & Sinais Ambíguos)",
        fullTitle: "Escala Multidimensional de Viés de Atribuição Hostil, Leitura Defensiva e Mentalização Sob Ambiguidade (EMVAH-LD / T-85)",
        cardDescription: "20 itens (4 dimensões). Atribuição automática de intenção hostil (Dodge; Beck & Haigh), alarme amigdalar na ambiguidade (Whalen; Kim et al.), colapso da mentalização e viés de correspondência (Gilbert & Malone; Fonagy) e reatividade defensiva autorrealizável (Downey & Feldman; Young; Epicteto).",
        category: "Vínculos & Relações",
        icon: "eye",
        accentColor: "teal",
        protocolPrefix: "DM-VAH-",
        instruction: "Leia cada afirmação abaixo e assinale o quanto ela reflete sua experiência recente diante de <strong>mensagens curtas, silêncios, expressões neutras ou situações interpessoais ambíguas</strong>.",
        options: [
            { value: 1, label: "Discordo Totalmente", desc: "Não reflete" },
            { value: 2, label: "Discordo Parcialmente", desc: "Pouco frequente" },
            { value: 3, label: "Concordo Parcialmente", desc: "Frequente" },
            { value: 4, label: "Concordo Totalmente", desc: "Reflete muito" }
        ],
        subscales: [
            {
                id: "atribuicao_hostil_automatica",
                label: "Atribuição Automática de Intenção Hostil (Dodge / Beck & Haigh)",
                desc: "Salto interpretativo que lê falhas neutras, atrasos ou mensagens breves como provocação, descaso ou ataque deliberado.",
                color: "bg-indigo-600"
            },
            {
                id: "alarme_amigdalar_ambiguidade",
                label: "Alarme Amigdalar Diante da Ambiguidade e Silêncio (Whalen / Kim et al.)",
                desc: "Ativação visceral imediata diante de expressões neutras ou lacunas sem explicação, com baixa modulação do vmPFC.",
                color: "bg-sky-600"
            },
            {
                id: "colapso_mentalizacao_correspondencia",
                label: "Colapso da Mentalização e Viés de Correspondência (Gilbert & Malone / Fonagy)",
                desc: "Perda da correção situacional sob estresse, tomando hipóteses de ofensa como certeza objetiva sobre a mente alheia.",
                color: "bg-amber-600"
            },
            {
                id: "reatividade_profecia_autorrealizavel",
                label: "Reatividade Defensiva e Profecia Autorrealizável (Downey & Feldman / Young / Epicteto)",
                desc: "Retirada fria, ironia ou resposta impulsiva que acabam gerando no vínculo o distanciamento inicialmente temido.",
                color: "bg-rose-600"
            }
        ],
        items: [
            { id: 1, text: "Quando alguém responde a uma mensagem minha de forma muito curta (ex.: 'Ok.' ou 'Certo'), meu primeiro pensamento é que a pessoa está irritada comigo ou sendo fria de propósito.", domain: "atribuicao_hostil_automatica", domainLabel: "Atribuição Hostil", reverse: false },
            { id: 2, text: "Se um amigo, colega ou familiar esquece de me responder ou deixa de me convidar para algo, presumo rapidamente que foi descaso intencional, e não distração.", domain: "atribuicao_hostil_automatica", domainLabel: "Atribuição Hostil", reverse: false },
            { id: 3, text: "Costumo sentir que, se a atitude de alguém me causou desconforto, é porque havia uma intenção subjacente de me atingir ou testar meus limites.", domain: "atribuicao_hostil_automatica", domainLabel: "Atribuição Hostil", reverse: false },
            { id: 4, text: "Em discussões ou feedbacks no trabalho e em casa, tendo a escutar correções neutras como ataques pessoais ou tentativas de desvalorização.", domain: "atribuicao_hostil_automatica", domainLabel: "Atribuição Hostil", reverse: false },
            { id: 5, text: "Quando alguém faz uma brincadeira ambígua ou comentário vago perto de mim, fico convencido(a) de que havia uma indireta oculta dirigida a mim.", domain: "atribuicao_hostil_automatica", domainLabel: "Atribuição Hostil", reverse: false },

            { id: 6, text: "Uma expressão facial neutra, séria ou fechada de quem convive comigo dispara rapidamente tensão física ou alerta de que 'algo está errado comigo'.", domain: "alarme_amigdalar_ambiguidade", domainLabel: "Alarme Ambiguidade", reverse: false },
            { id: 7, text: "O silêncio de alguém em um ambiente ou a demora inesperada para responder uma mensagem me gera mais ansiedade do que uma discordância aberta.", domain: "alarme_amigdalar_ambiguidade", domainLabel: "Alarme Ambiguidade", reverse: false },
            { id: 8, text: "Quando não sei o que o outro está pensando a meu respeito, minha mente preenche automaticamente a lacuna com o pior cenário relacional possível.", domain: "alarme_amigdalar_ambiguidade", domainLabel: "Alarme Ambiguidade", reverse: false },
            { id: 9, text: "Fico em estado de vigilância examinando micro-mudanças no tom de voz, pontuações em mensagens ou olhares para detectar sinais precoces de hostilidade.", domain: "alarme_amigdalar_ambiguidade", domainLabel: "Alarme Ambiguidade", reverse: false },
            { id: 10, text: "Mesmo quando a outra pessoa explica que estava apenas cansada ou ocupada, meu corpo demora muito tempo para baixar o alerta defensivo.", domain: "alarme_amigdalar_ambiguidade", domainLabel: "Alarme Ambiguidade", reverse: false },

            { id: 11, text: "Quando me sinto ferido(a) por um sinal vago, tenho grande dificuldade em considerar que o outro possa estar simplesmente cansado, sobrecarregado ou distraído com problemas próprios.", domain: "colapso_mentalizacao_correspondencia", domainLabel: "Colapso Mentalização", reverse: false },
            { id: 12, text: "Nos momentos de tensão, minhas suspeitas sobre a intenção do outro parecem tão reais que sinto não precisar investigar mais nada para ter certeza.", domain: "colapso_mentalizacao_correspondencia", domainLabel: "Colapso Mentalização", reverse: false },
            { id: 13, text: "Costumo atribuir comportamentos ambíguos de outras pessoas ao caráter delas ('é egoísta', 'é falso'), ignorando o contexto do dia delas.", domain: "colapso_mentalizacao_correspondencia", domainLabel: "Colapso Mentalização", reverse: false },
            { id: 14, text: "Sob estresse ou cansaço, raramente paro para formular duas ou três explicações benignas alternativas antes de concluir que fui desrespeitado(a).", domain: "colapso_mentalizacao_correspondencia", domainLabel: "Colapso Mentalização", reverse: false },
            { id: 15, text: "Só depois que a emoção passa é que percebo que construí uma história inteira de rejeição ou ataque baseada em quase nenhuma evidência concreta.", domain: "colapso_mentalizacao_correspondencia", domainLabel: "Colapso Mentalização", reverse: false },

            { id: 16, text: "Quando suspeito que alguém está sendo frio comigo, devolvo na mesma moeda (respondo seco, me afasto ou fico irônico(a)) para não sair por baixo.", domain: "reatividade_profecia_autorrealizavel", domainLabel: "Reatividade Defensiva", reverse: false },
            { id: 17, text: "Prefiro me fechar em silêncio ou cortar a proximidade de uma vez do que fazer uma pergunta aberta para esclarecer um possível mal-entendido.", domain: "reatividade_profecia_autorrealizavel", domainLabel: "Reatividade Defensiva", reverse: false },
            { id: 18, text: "No fundo, carrego a crença de que, se eu baixar a guarda e der o benefício da dúvida às pessoas, acabarei sendo enganado(a) ou feito(a) de bobo(a).", domain: "reatividade_profecia_autorrealizavel", domainLabel: "Reatividade Defensiva", reverse: false },
            { id: 19, text: "Meus relacionamentos afetivos, familiares ou profissionais já sofreram brigas severas ou rupturas causadas por interpretações precipitadas de intenção hostil.", domain: "reatividade_profecia_autorrealizavel", domainLabel: "Reatividade Defensiva", reverse: false, critical: true },
            { id: 20, text: "Quando uma mensagem ou atitude me desconcerta, respondo no calor do impulso em vez de aguardar alguns minutos para checar os fatos com calma.", domain: "reatividade_profecia_autorrealizavel", domainLabel: "Reatividade Defensiva", reverse: false }
        ],
        cutoffs: [
            {
                max: 35,
                label: "Mentalização Preservada e Leitura Social Calibrada",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                summary: "Capacidade preservada de separar fatos observáveis de intenções inferidas, tolerando silêncios e sinais ambíguos com boa modulação do vmPFC."
            },
            {
                max: 52,
                label: "Viés Interpretativo Situacional Sob Fadiga ou Tensão",
                badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-300",
                summary: "Sob estresse ou cansaço, sinais ambíguos tendem a disparar leituras pontuais de descaso ou rejeição, beneficiando-se da regra das três hipóteses."
            },
            {
                max: 68,
                label: "Ciclo Ativo de Atribuição Hostil e Leitura Defensiva",
                badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
                summary: "A ambiguidade relacional ativa alerta amigdalar frequente e queda de mentalização, alimentando respostas defensivas e distanciamento mútuo."
            },
            {
                max: 80,
                label: "Viés Severo de Atribuição Hostil e Colapso da Mentalização",
                badgeClass: "bg-red-100 text-red-800 border-red-300",
                summary: "Hipervigilância interpessoal intensa, leitura sistemática de neutralidade como ataque e rupturas recorrentes. Recomenda-se psicoterapia (TCC/Mentalização/Esquemas)."
            }
        ],
        references: [
            "Beck, A. T., &amp; Haigh, E. A. P. (2014). Advances in cognitive theory and therapy: the generic cognitive model. <em>Annual Review of Clinical Psychology</em>, 10, 1-24.",
            "Dodge, K. A. (1980). Social cognition and children's aggressive behavior. <em>Child Development</em>, 51(1), 162-170.",
            "Dodge, K. A. (2006). Translational science in action: hostile attributional style and the development of aggressive behavior problems. <em>Development and Psychopathology</em>, 18(3), 791-814.",
            "Downey, G., &amp; Feldman, S. I. (1996). Implications of rejection sensitivity for intimate relationships. <em>Journal of Personality and Social Psychology</em>, 70(6), 1327-1343.",
            "Epicteto. (2012). <em>O Encheirídion (Manual de Epicteto)</em>. Editora UFS.",
            "Espinosa, B. de. (2009). <em>Ética</em>. Autêntica.",
            "Fonagy, P., &amp; Bateman, A. W. (2016). Adversity, attachment, and mentalizing. <em>Comprehensive Psychiatry</em>, 64, 59-66.",
            "Gilbert, D. T., &amp; Malone, P. S. (1995). The correspondence bias. <em>Psychological Bulletin</em>, 117(1), 21-38.",
            "Kim, H., Somerville, L. H., Johnstone, T., Alexander, A. L., &amp; Whalen, P. J. (2003). Inverse amygdala and medial prefrontal cortex responses to surprised faces. <em>NeuroReport</em>, 14(18), 2317-2322.",
            "Sêneca, L. A. (2014). <em>Sobre a Ira; Sobre a Tranquilidade da Alma</em>. Companhia das Letras.",
            "Whalen, P. J. (1998). Fear, vigilance, and ambiguity: initial neuroimaging studies of the human amygdala. <em>Current Directions in Psychological Science</em>, 7(6), 177-188.",
            "Whalen, P. J. (2007). The uncertainty of it all. <em>Trends in Cognitive Sciences</em>, 11(12), 499-500.",
            "Young, J. E., Klosko, J. S., &amp; Weishaar, M. E. (2008). <em>Terapia do Esquema</em>. Artmed."
        ]
    },
    {
        id: "EMCD_PC",
        code: "T-84",
        shortTitle: "EMCD-PC (Culpa do Descanso & Workaholism)",
        fullTitle: "Escala Multidimensional de Culpa do Descanso, Produtividade Compulsiva e Desapego Psicológico (EMCD-PC / T-84)",
        cardDescription: "20 itens (4 dimensões). Compulsão interna e abstinência dopaminérgica na inatividade (Clark et al.; Schultz), falha de desapego psicológico e eixo HPA (Sonnentag & Fritz), lazer como desperdício (Tonietto et al.) e fusão identitária com utilidade (Immordino-Yang; Aristóteles; Pieper).",
        category: "Regulação & Estresse",
        icon: "moon",
        accentColor: "teal",
        protocolPrefix: "DM-CDC-",
        instruction: "Leia cada afirmação abaixo e assinale o quanto ela reflete sua experiência recente diante de <strong>momentos de pausa, fins de semana, férias e situações sem tarefas produtivas</strong>.",
        options: [
            { value: 1, label: "Discordo Totalmente", desc: "Não reflete" },
            { value: 2, label: "Discordo Parcialmente", desc: "Pouco frequente" },
            { value: 3, label: "Concordo Parcialmente", desc: "Frequente" },
            { value: 4, label: "Concordo Totalmente", desc: "Reflete muito" }
        ],
        subscales: [
            {
                id: "compulsao_inatividade",
                label: "Compulsão Interna e Ansiedade da Inatividade (Clark et al. / Schultz)",
                desc: "Inquietação física e culpa imediata quando o fluxo de tarefas cessa, levando à busca de micro-demandas para restaurar dopamina de utilidade.",
                color: "bg-indigo-600"
            },
            {
                id: "falha_desapego_psicologico",
                label: "Falha de Desapego Psicológico e Alarme Residual (Sonnentag & Fritz / Tononi & Cirelli)",
                desc: "Incapacidade de desligar cognitivamente de obrigações fora do turno, mantendo o eixo HPA ativado e bloqueando a homeostase sináptica.",
                color: "bg-sky-600"
            },
            {
                id: "desqualificacao_lazer",
                label: "Desqualificação do Lazer Como Desperdício (Tonietto, Malkoc et al.)",
                desc: "Avaliação do tempo livre como perda de eficiência ou tentativa de transformar hobbies e descanso em metas de performance.",
                color: "bg-amber-600"
            },
            {
                id: "fusao_utilidade_identidade",
                label: "Fusão Identitária com a Utilidade e Bloqueio Contemplativo (Immordino-Yang / Aristóteles / Pieper)",
                desc: "Vínculo rígido entre valor humano e produção contínua, com medo de irrelevância e bloqueio da Rede de Modo Padrão construtiva.",
                color: "bg-rose-600"
            }
        ],
        items: [
            { id: 1, text: "Quando termino minhas obrigações e me sento para descansar sem fazer nada 'útil', sinto uma inquietação ou culpa incômoda no peito.", domain: "compulsao_inatividade", domainLabel: "Compulsão na Inatividade", reverse: false },
            { id: 2, text: "Mesmo nos fins de semana ou feriados, acabo inventando tarefas (organizar pastas, estudar algo atrasado, adiantar trabalho) só para não me sentir ocioso(a).", domain: "compulsao_inatividade", domainLabel: "Compulsão na Inatividade", reverse: false },
            { id: 3, text: "Sinto uma pressão interna contínua para trabalhar ou produzir mesmo quando ninguém está me cobrando resultados naquele momento.", domain: "compulsao_inatividade", domainLabel: "Compulsão na Inatividade", reverse: false },
            { id: 4, text: "Só consigo me autorizar a parar quando estou no limite da exaustão física ou mental; caso contrário, parece que estou sendo preguiçoso(a).", domain: "compulsao_inatividade", domainLabel: "Compulsão na Inatividade", reverse: false },
            { id: 5, text: "Riscar pendências da minha lista traz alívio rápido, mas bastam poucas horas de calma para surgir um vazio ansioso pedindo nova entrega.", domain: "compulsao_inatividade", domainLabel: "Compulsão na Inatividade", reverse: false },

            { id: 6, text: "Mesmo quando fecho o computador ou saio do trabalho, minha mente continua ensaiando respostas, prazos e problemas que precisam ser resolvidos.", domain: "falha_desapego_psicologico", domainLabel: "Falha de Desapego", reverse: false },
            { id: 7, text: "Tenho o hábito de checar mensagens profissionais, e-mails ou aplicativos de tarefa fora do horário, durante refeições ou antes de dormir.", domain: "falha_desapego_psicologico", domainLabel: "Falha de Desapego", reverse: false },
            { id: 8, text: "Acordo ou deito com uma sensação de atraso constante ('ainda falta muita coisa'), o que impede o meu corpo de relaxar profundamente.", domain: "falha_desapego_psicologico", domainLabel: "Falha de Desapego", reverse: false },
            { id: 9, text: "Mesmo quando estou com familiares ou amigos, parte da minha atenção fica presa em obrigações futuras ou cálculos de eficiência.", domain: "falha_desapego_psicologico", domainLabel: "Falha de Desapego", reverse: false },
            { id: 10, text: "Sinto que os meus fins de semana ou férias terminam sem que eu tenha experimentado uma restauração genuína da energia mental.", domain: "falha_desapego_psicologico", domainLabel: "Falha de Desapego", reverse: false },

            { id: 11, text: "Durante atividades de lazer (assistir a algo, caminhar, conversar sem objetivo), surge o pensamento incômodo de que eu deveria estar aproveitando o tempo de forma mais produtiva.", domain: "desqualificacao_lazer", domainLabel: "Lazer Como Desperdício", reverse: false },
            { id: 12, text: "Costumo transformar hobbies ou descanso em metas mensuráveis (acelerar podcasts em 2x, ler só o que 'agrega à carreira', bater recordes pessoais).", domain: "desqualificacao_lazer", domainLabel: "Lazer Como Desperdício", reverse: false },
            { id: 13, text: "Sinto desconforto ou vergonha ao admitir para os outros que passei uma tarde inteira sem produzir nada nem resolver pendências.", domain: "desqualificacao_lazer", domainLabel: "Lazer Como Desperdício", reverse: false },
            { id: 14, text: "Quando me permito descansar, muitas vezes sinto necessidade de 'compensar' trabalhando em dobro no dia seguinte ou acordando mais cedo.", domain: "desqualificacao_lazer", domainLabel: "Lazer Como Desperdício", reverse: false },
            { id: 15, text: "Atividades puramente contemplativas ou lúdicas sem resultado concreto me parecem um luxo que não deveria ocupar meu tempo hoje.", domain: "desqualificacao_lazer", domainLabel: "Lazer Como Desperdício", reverse: false },

            { id: 16, text: "No fundo, sinto que o meu valor como pessoa depende diretamente do quanto sou útil, produtivo(a) ou indispensável aos outros.", domain: "fusao_utilidade_identidade", domainLabel: "Fusão com a Utilidade", reverse: false },
            { id: 17, text: "Tenho medo de que, se eu desacelerar o ritmo, perderei relevância, oportunidades ou o respeito das pessoas ao meu redor.", domain: "fusao_utilidade_identidade", domainLabel: "Fusão com a Utilidade", reverse: false },
            { id: 18, text: "Quase nunca me permito momentos de devaneio tranquilo, silêncio ou contemplação sem celular e sem agenda definida.", domain: "fusao_utilidade_identidade", domainLabel: "Fusão com a Utilidade", reverse: false },
            { id: 19, text: "A dificuldade de descansar sem culpa já tem gerado exaustão crônica, irritabilidade, sintomas físicos ou prejuízo nos meus vínculos afetivos.", domain: "fusao_utilidade_identidade", domainLabel: "Fusão com a Utilidade", reverse: false, critical: true },
            { id: 20, text: "Sinto dificuldade em responder quem eu sou e o que me traz alegria genuína quando não estou cumprindo papéis de desempenho.", domain: "fusao_utilidade_identidade", domainLabel: "Fusão com a Utilidade", reverse: false }
        ],
        cutoffs: [
            {
                max: 35,
                label: "Soberania do Repouso e Desapego Psicológico Preservado",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                summary: "Alternância equilibrada entre dedicação produtiva e descanso gratuito, sem culpa da inatividade ou necessidade de otimizar o lazer."
            },
            {
                max: 52,
                label: "Culpa Situacional do Descanso e Oscilação de Desapego",
                badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-300",
                summary: "Tendência a experimentar inquietação sutil diante de períodos livres ou buscar micro-tarefas e lazer instrumental sob demandas elevadas."
            },
            {
                max: 68,
                label: "Ciclo Ativo de Produtividade Compulsiva e Erosão do Repouso",
                badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
                summary: "O descanso tornou-se gatilho frequente de culpa e alerta de inutilidade; a falha de desapego psicológico mantém o eixo HPA ativado."
            },
            {
                max: 80,
                label: "Culpa Severa da Inatividade e Fusão Identitária com a Utilidade",
                badgeClass: "bg-red-100 text-red-800 border-red-300",
                summary: "Padrão intenso de workaholism compulsivo, desqualificação do lazer e exaustão acumulada. Recomenda-se TCC para desapego psicológico e avaliação clínica."
            }
        ],
        references: [
            "Aristóteles. (2009). <em>Ética a Nicômaco</em>. Edipro.",
            "Clark, M. A., Michel, J. S., Zhdanova, L., Pui, S. Y., &amp; Baltes, B. B. (2016). All work and no play? A meta-analytic examination of the correlates and outcomes of workaholism. <em>Journal of Management</em>, 42(7), 1836-1873.",
            "Han, B.-C. (2015). <em>Sociedade do Cansaço</em>. Vozes.",
            "Immordino-Yang, M. H., Christodoulou, J. A., &amp; Singh, V. (2012). Rest is not idleness: implications of the brain's default mode for human development and education. <em>Perspectives on Psychological Science</em>, 7(4), 352-364.",
            "Pieper, J. (2007). <em>Ócio, a Base da Cultura</em>. Mandruvá.",
            "Russell, B. (2002). <em>O Elogio ao Ócio</em>. Sextante.",
            "Schultz, W. (2016). Dopamine reward prediction error coding. <em>Dialogues in Clinical Neuroscience</em>, 18(1), 23-32.",
            "Sonnentag, S., &amp; Fritz, C. (2007). The Recovery Experience Questionnaire: development and validation of a measure for assessing recuperation and unwinding from work. <em>Journal of Occupational Health Psychology</em>, 12(3), 204-221.",
            "Sonnentag, S., &amp; Fritz, C. (2015). Recovery from job stress: the stressor-detachment model as an integrative framework. <em>Journal of Organizational Behavior</em>, 36(S1), S72-S103.",
            "Tonietto, G. N., Malkoc, S. A., Reczek, R. W., &amp; Norton, M. I. (2021). Viewing leisure as wasteful undermines enjoyment. <em>Journal of Experimental Social Psychology</em>, 97, 104198.",
            "Tononi, G., &amp; Cirelli, C. (2014). Sleep and the price of plasticity: from synaptic and cellular homeostasis to memory consolidation and integration. <em>Neuron</em>, 81(1), 12-34."
        ]
    },
    {
        id: "EMBC_RE",
        code: "T-83",
        shortTitle: "EMBC-RE (Reasseguramento & Certeza)",
        fullTitle: "Escala Multidimensional de Busca por Reasseguramento, Desconfiança Metacognitiva e Dependência de Certeza (EMBC-RE / T-83)",
        cardDescription: "20 itens (4 dimensões). Urgência de alívio negativo e BNST/ínsula (Salkovskis; Grupe & Nitschke), erosão da metaconfiança por checagem (van den Hout & Kindt; Rachman), desgaste relacional (Joiner) e terceirização epistêmica (Parrish & Radomsky; Wittgenstein).",
        category: "Regulação & Estresse",
        icon: "shield-check",
        accentColor: "teal",
        protocolPrefix: "DM-REA-",
        instruction: "Leia cada afirmação abaixo e assinale o quanto ela reflete seu comportamento recente diante de <strong>dúvidas angustiantes, pedidos repetidos de confirmação e necessidade de garantias externas</strong>.",
        options: [
            { value: 1, label: "Discordo Totalmente", desc: "Não reflete" },
            { value: 2, label: "Discordo Parcialmente", desc: "Pouco frequente" },
            { value: 3, label: "Concordo Parcialmente", desc: "Frequente" },
            { value: 4, label: "Concordo Totalmente", desc: "Reflete muito" }
        ],
        subscales: [
            {
                id: "alivio_negativo_urgencia",
                label: "Urgência de Alívio Negativo e Intolerância à Dúvida (Salkovskis / Grupe & Nitschke)",
                desc: "Impulso imediato de desligar o desconforto da incerteza via confirmações rápidas, consolidado por reforço negativo.",
                color: "bg-indigo-600"
            },
            {
                id: "erosao_metaconfianca",
                label: "Erosão da Autoconfiança Mnêmica e Verificação Repetitiva (van den Hout & Kindt / Rachman)",
                desc: "Esvaziamento perceptivo e perda de confiança na própria memória provocados pela repetição da mesma pergunta ou checagem.",
                color: "bg-sky-600"
            },
            {
                id: "reasseguramento_relacional",
                label: "Reasseguramento Interpessoal e Desgaste Vincular (Joiner et al. / Kobori & Salkovskis)",
                desc: "Uso reiterado de perguntas afetivas ('você ainda gosta de mim?') que gera desqualificação da resposta e exaustão do outro.",
                color: "bg-amber-600"
            },
            {
                id: "dependencia_garantia_externa",
                label: "Terceirização da Agência Epistêmica e Fuga da Incerteza (Parrish & Radomsky / Wittgenstein / Kierkegaard)",
                desc: "Evitação de decidir sozinho(a) sem aval múltiplo e crença de que é preciso obter garantia absoluta antes de agir.",
                color: "bg-rose-600"
            }
        ],
        items: [
            { id: 1, text: "Quando uma dúvida angustiante surge, sinto uma urgência quase física de perguntar a alguém ou checar algo imediatamente para aliviar a tensão no peito.", domain: "alivio_negativo_urgencia", domainLabel: "Alívio Negativo", reverse: false },
            { id: 2, text: "Mesmo quando recebo uma resposta tranquilizadora, o alívio dura poucos minutos ou horas e logo a mesma dúvida volta pedindo nova confirmação.", domain: "alivio_negativo_urgencia", domainLabel: "Alívio Negativo", reverse: false },
            { id: 3, text: "Não consigo descansar ou voltar a me concentrar enquanto alguém não me disser explicitamente 'está tudo bem' ou 'não há motivo para se preocupar'.", domain: "alivio_negativo_urgencia", domainLabel: "Alívio Negativo", reverse: false },
            { id: 4, text: "Quando tento resistir ao impulso de pedir confirmação, meu nível de irritabilidade ou ansiedade sobe tanto que acabo cedendo só para 'desligar' o desconforto.", domain: "alivio_negativo_urgencia", domainLabel: "Alívio Negativo", reverse: false },
            { id: 5, text: "Tenho o hábito de pesquisar na internet, reler mensagens antigas ou consultar várias pessoas sobre a mesma questão até encontrar uma frase que me acalme momentaneamente.", domain: "alivio_negativo_urgencia", domainLabel: "Alívio Negativo", reverse: false },

            { id: 6, text: "Depois de conferir ou perguntar várias vezes a mesma coisa, sinto que as palavras perdem o peso e fico ainda mais inseguro(a) do que na primeira vez.", domain: "erosao_metaconfianca", domainLabel: "Erosão Metaconfiança", reverse: false },
            { id: 7, text: "Costumo reformular a mesma pergunta de jeitos ligeiramente diferentes ('mas você tem certeza absoluta?', 'não falou isso só para me acalmar?') porque a resposta anterior parece insuficiente.", domain: "erosao_metaconfianca", domainLabel: "Erosão Metaconfiança", reverse: false },
            { id: 8, text: "Desconfio da minha própria memória ou observação ('será que eu vi direito mesmo?', 'será que interpretei o tom errado?') e peço que outra pessoa ateste o que acabei de presenciar.", domain: "erosao_metaconfianca", domainLabel: "Erosão Metaconfiança", reverse: false },
            { id: 9, text: "Mesmo quando já recebi um 'sim' ou uma explicação lógica, fico procurando pequenas contradições na resposta do outro e acabo pedindo esclarecimentos extras.", domain: "erosao_metaconfianca", domainLabel: "Erosão Metaconfiança", reverse: false },
            { id: 10, text: "Tenho a sensação frustrante de que, se não obtiver uma garantia 100% blindada, minha mente não consegue arquivar o assunto como resolvido.", domain: "erosao_metaconfianca", domainLabel: "Erosão Metaconfiança", reverse: false },

            { id: 11, text: "Pergunto com frequência ao(à) parceiro(a), familiares ou amigos se estão chateados comigo, se fiz algo errado ou se ainda gostam de mim, mesmo sem motivo objetivo.", domain: "reasseguramento_relacional", domainLabel: "Desgaste Relacional", reverse: false },
            { id: 12, text: "Quando alguém me tranquiliza sobre nosso vínculo, costumo duvidar da sinceridade ('só falou isso por educação ou para evitar briga') e volto a testar o afeto pouco depois.", domain: "reasseguramento_relacional", domainLabel: "Desgaste Relacional", reverse: false },
            { id: 13, text: "Noto que pessoas queridas às vezes ficam impacientes, cansadas ou irritadas por eu pedir tantas confirmações repetidas sobre o mesmo tema.", domain: "reasseguramento_relacional", domainLabel: "Desgaste Relacional", reverse: false },
            { id: 14, text: "Se percebo qualquer tom mais seco na voz do outro ou demora na resposta de uma mensagem, sinto impulso imediato de pedir explicação para assegurar que não fui rejeitado(a).", domain: "reasseguramento_relacional", domainLabel: "Desgaste Relacional", reverse: false },
            { id: 15, text: "Quando alguém se recusa a repetir uma garantia pela enésima vez, interpreto isso como sinal de que a catástrofe ou o abandono é real.", domain: "reasseguramento_relacional", domainLabel: "Desgaste Relacional", reverse: false },

            { id: 16, text: "Evito tomar decisões simples do dia a dia (trabalho, compras, conversas difíceis) antes de ouvir duas ou três pessoas confirmarem que minha escolha não vai gerar problema.", domain: "dependencia_garantia_externa", domainLabel: "Dependência Externa", reverse: false },
            { id: 17, text: "Sinto que, se eu perguntar a alguém antes de agir, divido a responsabilidade caso algo dê errado — e isso me faz temer decidir sozinho(a).", domain: "dependencia_garantia_externa", domainLabel: "Dependência Externa", reverse: false },
            { id: 18, text: "Acredito no fundo que existe uma maneira de obter garantia total antes de agir, e fico paralisado(a) quando percebo que terei de assumir o risco da incerteza.", domain: "dependencia_garantia_externa", domainLabel: "Dependência Externa", reverse: false },
            { id: 19, text: "A necessidade incessante de pedir confirmação ou aprovação externa tem gerado exaustão emocional severa em mim ou conflitos frequentes nos meus relacionamentos.", domain: "dependencia_garantia_externa", domainLabel: "Dependência Externa", reverse: false, critical: true },
            { id: 20, text: "Tenho dificuldade de encerrar uma dúvida mesmo diante de evidências suficientes, porque sempre imagino uma pergunta adicional que ainda não fiz.", domain: "dependencia_garantia_externa", domainLabel: "Dependência Externa", reverse: false }
        ],
        cutoffs: [
            {
                max: 35,
                label: "Autonomia Epistêmica Preservada e Tolerância Funcional à Dúvida",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                summary: "Uso equilibrado de informações externas sem dependência de reasseguramento repetido ou erosão da confiança na própria memória."
            },
            {
                max: 52,
                label: "Busca Situacional de Confirmação e Oscilação de Certeza",
                badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-300",
                summary: "Sob pressão afetiva ou decisões ambíguas, ocorre tendência a buscar uma segunda ou terceira confirmação para alívio rápido da dúvida."
            },
            {
                max: 68,
                label: "Ciclo Ativo de Reasseguramento Compulsivo e Erosão da Autoconfiança",
                badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
                summary: "O pedido repetido de garantia tornou-se regulador central da ansiedade (reforço negativo), desgastando a metaconfiança e tensionando vínculos."
            },
            {
                max: 80,
                label: "Dependência Severa de Certeza Externa e Exaustão Relacional",
                badgeClass: "bg-red-100 text-red-800 border-red-300",
                summary: "Padrão intenso de busca por confirmação, desconfiança mnêmica e desgaste interpessoal. Recomenda-se TCC com prevenção de respostas de segurança (EPR) e avaliação clínica."
            }
        ],
        references: [
            "Epicteto. (2021). <em>O Manual de Epicteto (Enchiridion)</em>. Edipro.",
            "Grupe, D. W., &amp; Nitschke, J. B. (2013). Uncertainty and anticipation in anxiety: an integrated neurobiological and psychological perspective. <em>Nature Reviews Neuroscience</em>, 14(7), 488-501.",
            "Joiner, T. E. Jr., Metalsky, G. I., Katz, J., &amp; Beach, S. R. H. (1999). Depression and excessive reassurance-seeking. <em>Psychological Inquiry</em>, 10(4), 269-278.",
            "Kierkegaard, S. (2010). <em>O Conceito de Angústia</em>. Vozes.",
            "Kobori, O., &amp; Salkovskis, P. M. (2013). Patterns of reassurance seeking and reassurance-related behaviours in OCD and anxiety disorders. <em>Behavioural and Cognitive Psychotherapy</em>, 41(1), 1-23.",
            "Parrish, C. L., &amp; Radomsky, A. S. (2010). Why do people seek reassurance and check repeatedly? <em>Journal of Anxiety Disorders</em>, 24(2), 211-222.",
            "Rachman, S. (2002). A cognitive theory of compulsive checking. <em>Behaviour Research and Therapy</em>, 40(6), 625-639.",
            "Salkovskis, P. M. (1985). Obsessional-compulsive problems: a cognitive-behavioural analysis. <em>Behaviour Research and Therapy</em>, 23(5), 571-583.",
            "van den Hout, M., &amp; Kindt, M. (2003). Repeated checking causes memory distrust. <em>Behaviour Research and Therapy</em>, 41(3), 301-316.",
            "Wittgenstein, L. (2012). <em>Da Certeza</em>. Edições 70."
        ]
    },
    {
        id: "EMDD_MM",
        code: "T-82",
        shortTitle: "EMDD-MM (Despersonalização & DPDR)",
        fullTitle: "Escala Multidimensional de Despersonalização, Desrealização e Monitoramento Metacognitivo (EMDD-MM / T-82)",
        cardDescription: "20 itens (4 dimensões). Desconexão corticolímbica vlPFC–ínsula (Sierra & Berrios; Medford), desrealização e interocepção preditiva (Simeon & Abugel; Seth), embotamento afetivo (Damasio) e checagem catastrófica (Hunter & David).",
        category: "Regulação & Estresse",
        icon: "layers",
        accentColor: "teal",
        protocolPrefix: "DM-DPD-",
        instruction: "Leia cada afirmação abaixo e assinale o quanto ela reflete sua experiência recente diante de <strong>sensações de estranhamento corporal, irrealidade ambiental, embotamento afetivo e automonitoramento</strong>.",
        options: [
            { value: 1, label: "Discordo Totalmente", desc: "Não reflete" },
            { value: 2, label: "Discordo Parcialmente", desc: "Pouco frequente" },
            { value: 3, label: "Concordo Parcialmente", desc: "Frequente" },
            { value: 4, label: "Concordo Totalmente", desc: "Reflete muito" }
        ],
        subscales: [
            {
                id: "estranhamento_corporal",
                label: "Estranhamento Corporal e Automatismo do Self (Sierra & Berrios / Merleau-Ponty)",
                desc: "Impressão de observar o próprio corpo à distância ou de operar no piloto automático, com juízo de realidade preservado.",
                color: "bg-indigo-600"
            },
            {
                id: "desrealizacao_perceptiva",
                label: "Desrealização e Véu Perceptivo Ambiental (Simeon & Abugel / Anil Seth)",
                desc: "Sensação de parede de vidro, cenário bidimensional ou perda da familiaridade afetiva diante de lugares e pessoas conhecidas.",
                color: "bg-sky-600"
            },
            {
                id: "embotamento_insulo_limbico",
                label: "Embotamento Afetivo Corticolímbico (vlPFC–Ínsula Anterior / Damasio)",
                desc: "Hiper-inibição pré-frontal sobre amígdala e ínsula que amortece tanto o pânico quanto a ressonância de alegria e afeto.",
                color: "bg-amber-600"
            },
            {
                id: "monitoramento_catastrofico",
                label: "Interpretação Catastrófica e Automonitoramento Hipervigilante (Hunter, Phillips & David)",
                desc: "Medo de perda da sanidade ou dano permanente somado à checagem incessante ('ainda estou estranho?') que trava o disjuntor.",
                color: "bg-rose-600"
            }
        ],
        items: [
            { id: 1, text: "Tenho a impressão estranha de estar me observando de fora do próprio corpo ou de assistir às minhas próprias ações como um espectador distante.", domain: "estranhamento_corporal", domainLabel: "Estranhamento Corporal", reverse: false },
            { id: 2, text: "Quando olho minhas mãos ou meu rosto no espelho, sei perfeitamente que são meus, mas sinto uma estranheza desconectada, como se pertencessem a um estranho.", domain: "estranhamento_corporal", domainLabel: "Estranhamento Corporal", reverse: false },
            { id: 3, text: "Ao falar ou caminhar, às vezes parece que minha voz sai sozinha ou que meu corpo se move como um robô no piloto automático, sem minha presença viva dentro dele.", domain: "estranhamento_corporal", domainLabel: "Estranhamento Corporal", reverse: false },
            { id: 4, text: "Sinto partes do meu corpo como se estivessem sem peso, dormentes, 'de algodão' ou sem densidade física real quando estou muito tenso(a) ou exausto(a).", domain: "estranhamento_corporal", domainLabel: "Estranhamento Corporal", reverse: false },
            { id: 5, text: "Minhas lembranças recentes parecem distantes ou como cenas que aconteceram com outra pessoa, e não exatamente comigo.", domain: "estranhamento_corporal", domainLabel: "Estranhamento Corporal", reverse: false },

            { id: 6, text: "Tenho a sensação de estar separado(a) do ambiente por uma parede de vidro invisível, uma névoa ou um véu que amortece a nitidez viva do mundo.", domain: "desrealizacao_perceptiva", domainLabel: "Desrealização Ambiental", reverse: false },
            { id: 7, text: "Lugares muito familiares (minha casa, a rua do trabalho) às vezes parecem estranhos, artificiais ou como um cenário de filme bidimensional, embora eu os reconheça perfeitamente.", domain: "desrealizacao_perceptiva", domainLabel: "Desrealização Ambiental", reverse: false },
            { id: 8, text: "Sob iluminação artificial forte (supermercados, shoppings, telas) ou ruído excessivo, sinto o ambiente ficar 'onírico' ou irreal como se eu estivesse em um sonho acordado.", domain: "desrealizacao_perceptiva", domainLabel: "Desrealização Ambiental", reverse: false },
            { id: 9, text: "Pessoas próximas que eu amo e conheço há anos podem me parecer momentaneamente distantes ou 'estranhas', como se faltasse a sensação afetiva de familiaridade.", domain: "desrealizacao_perceptiva", domainLabel: "Desrealização Ambiental", reverse: false },
            { id: 10, text: "A passagem do tempo parece distorcida ou desconectada — horas passam como se eu não tivesse estado plenamente presente nelas.", domain: "desrealizacao_perceptiva", domainLabel: "Desrealização Ambiental", reverse: false },

            { id: 11, text: "Mesmo diante de momentos muito bons ou de pessoas queridas, sinto dificuldade de experimentar alegria, carinho ou entusiasmo no corpo de forma plena.", domain: "embotamento_insulo_limbico", domainLabel: "Embotamento Límbico", reverse: false },
            { id: 12, text: "Em situações que deveriam gerar emoção forte ou lágrimas, sinto um bloqueio interno automático, como se um disjuntor tivesse desligado minha reação afetiva.", domain: "embotamento_insulo_limbico", domainLabel: "Embotamento Límbico", reverse: false },
            { id: 13, text: "Sinto minha cabeça 'cheia de algodão', pesada ou anestesiada emocionalmente depois de períodos de estresse intenso, pânico ou insônia.", domain: "embotamento_insulo_limbico", domainLabel: "Embotamento Límbico", reverse: false },
            { id: 14, text: "Sei racionalmente o que deveria estar sentindo em uma conversa ou conquista, mas por dentro parece haver um silêncio frio ou vazio sensorial.", domain: "embotamento_insulo_limbico", domainLabel: "Embotamento Límbico", reverse: false },
            { id: 15, text: "Tenho dificuldade de perceber sinais internos sutis do corpo (fome, sede, relaxamento ou alívio) até que estejam extremos.", domain: "embotamento_insulo_limbico", domainLabel: "Embotamento Límbico", reverse: false },

            { id: 16, text: "Quando sinto esse estranhamento, entro em pânico temendo estar perdendo a sanidade, tendo um dano neurológico grave ou nunca mais voltar ao normal.", domain: "monitoramento_catastrofico", domainLabel: "Monitoramento Catastrófico", reverse: false, critical: true },
            { id: 17, text: "Fico testando a minha própria percepção a todo instante ('ainda estou estranho?', 'as coisas já parecem reais agora?', 'minha voz soou normal?').", domain: "monitoramento_catastrofico", domainLabel: "Monitoramento Catastrófico", reverse: false },
            { id: 18, text: "Evito lugares movimentados, luzes fortes, conversas longas ou ficar sozinho(a) com medo de disparar ou perceber a sensação de irrealidade.", domain: "monitoramento_catastrofico", domainLabel: "Monitoramento Catastrófico", reverse: false },
            { id: 19, text: "Costumo me beliscar, olhar fixamente no espelho ou pesquisar sintomas obsessivamente na internet para tentar 'provar' que ainda estou aqui ou encontrar uma saída rápida.", domain: "monitoramento_catastrofico", domainLabel: "Monitoramento Catastrófico", reverse: false },
            { id: 20, text: "Sinto que tentar analisar 'como funciona minha consciência' me deixa preso(a) em um labirinto mental exaustivo que piora a sensação de desconexão.", domain: "monitoramento_catastrofico", domainLabel: "Monitoramento Catastrófico", reverse: false }
        ],
        cutoffs: [
            {
                max: 35,
                label: "Presença Encarnada Preservada e Baixa Desconexão Corticolímbica",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                summary: "Integração preservada entre interocepção na ínsula anterior e percepção do ambiente, sem episódios significativos de estranhamento ou checagem."
            },
            {
                max: 52,
                label: "Episódios Transitórios de Desconexão e Vigilância Situacional",
                badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-300",
                summary: "Sob estresse agudo ou fadiga, o vlPFC aciona brevemente o freio corticolímbico gerando estranhamento leve ou checagens ocasionais."
            },
            {
                max: 68,
                label: "Ciclo Ativo de Despersonalização/Desrealização e Automonitoramento",
                badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
                summary: "Disjuntor corticolímbico frequentemente ativo e sustentado por interpretação assustada do sintoma e vigilância introspectiva contínua."
            },
            {
                max: 80,
                label: "Desconexão Corticolímbica Persistente e Hipervigilância Metacognitiva Severa",
                badgeClass: "bg-red-100 text-red-800 border-red-300",
                summary: "Quadro intenso de estranhamento corporal, desrealização e embotamento afetivo mantido por alarme catastrófico. Recomenda-se TCC para DPDR, aterramento e avaliação clínica."
            }
        ],
        references: [
            "Critchley, H. D., &amp; Garfinkel, S. N. (2017). Interoception and emotion. <em>Current Opinion in Psychology</em>, 17, 7-14.",
            "Damasio, A. (2012). <em>O Erro de Descartes: Emoção, Razão e o Cérebro Humano</em>. Companhia das Letras.",
            "Espinosa, B. de. (2009). <em>Ética</em>. Autêntica.",
            "Hunter, E. C. M., Phillips, M. L., Chalder, T., Sierra, M., &amp; David, A. S. (2003). Depersonalisation disorder: a cognitive-behavioural conceptualisation. <em>Behaviour Research and Therapy</em>, 41(12), 1451-1467.",
            "Hunter, E. C. M., Salkovskis, P. M., &amp; David, A. S. (2014). Attributions, appraisals and attention for symptoms in depersonalisation disorder. <em>Behaviour Research and Therapy</em>, 53, 20-29.",
            "Merleau-Ponty, M. (2018). <em>Fenomenologia da Percepção</em>. Martins Fontes.",
            "Sartre, J.-P. (1997). <em>O Ser e o Nada</em>. Vozes.",
            "Seth, A. K. (2013). Interoceptive inference, emotion, and the embodied self. <em>Trends in Cognitive Sciences</em>, 17(11), 565-573.",
            "Sierra, M., &amp; Berrios, G. E. (1998). Depersonalization: neurobiological perspectives. <em>Biological Psychiatry</em>, 44(9), 898-908.",
            "Simeon, D., &amp; Abugel, J. (2006). <em>Feeling Unreal: Depersonalization Disorder and the Loss of the Self</em>. Oxford University Press."
        ]
    },
    {
        id: "EMFPA_SI",
        code: "T-81",
        shortTitle: "EMFPA-SI (Fusão Pensamento-Ação)",
        fullTitle: "Escala Multidimensional de Fusão Pensamento-Ação, Supressão Irônica e Neutralização Mental (EMFPA-SI / T-81)",
        cardDescription: "20 itens (4 dimensões). Fusão Pensamento-Ação moral e probabilística (Shafran & Rachman), processos irônicos e efeito rebote (Wegner), responsabilidade inflada (Salkovskis; OCCWG) e neutralização no circuito CSTC (Saxena & Rauch; Foa; Epicteto).",
        category: "Regulação & Estresse",
        icon: "brain-circuit",
        accentColor: "indigo",
        protocolPrefix: "DM-FPA-",
        instruction: "Leia cada afirmação abaixo e assinale o quanto ela reflete sua reação diante de <strong>pensamentos intrusivos indesejados, tentativas de supressão mental e impulsos de neutralização</strong>.",
        options: [
            { value: 1, label: "Discordo Totalmente", desc: "Não reflete" },
            { value: 2, label: "Discordo Parcialmente", desc: "Pouco frequente" },
            { value: 3, label: "Concordo Parcialmente", desc: "Frequente" },
            { value: 4, label: "Concordo Totalmente", desc: "Reflete muito" }
        ],
        subscales: [
            {
                id: "taf_moral",
                label: "Fusão Pensamento-Ação Moral (Shafran & Rachman)",
                desc: "Equivalência ética ilusória entre o surgimento involuntário de uma ideia inaceitável e a prática ou desejo real do ato.",
                color: "bg-indigo-600"
            },
            {
                id: "taf_probabilistica",
                label: "Fusão Pensamento-Ação Probabilística e Responsabilidade Inflada (Rachman / Salkovskis / OCCWG)",
                desc: "Crença de que imaginar uma tragédia aumenta sua chance objetiva e impõe obrigação de prevenir mentalmente o evento.",
                color: "bg-rose-600"
            },
            {
                id: "supressao_ironica",
                label: "Supressão Irônica e Efeito Rebote (Daniel Wegner / dlPFC–dACC)",
                desc: "Esforço ativo de censura interna que mantém o monitor do dACC rastreando o pensamento proibido e amplifica seu retorno.",
                color: "bg-amber-600"
            },
            {
                id: "neutralizacao_cstc",
                label: "Neutralização Compulsiva e Luta Contra Impressões (CSTC / Foa / Epicteto)",
                desc: "Rituais mentais de cancelamento e checagem de caráter que geram alívio efêmero por reforço negativo e travam a habituação.",
                color: "bg-teal-600"
            }
        ],
        items: [
            { id: 1, text: "Quando me passa pela cabeça um pensamento inaceitável, agressivo ou imoral, sinto culpa quase tão pesada quanto se eu tivesse feito algo errado na vida real.", domain: "taf_moral", domainLabel: "TAF Moral", reverse: false },
            { id: 2, text: "Acredito que uma pessoa verdadeiramente boa ou íntegra não deveria ter imagens mentais chocantes, blasfemas ou hostis passando pela mente.", domain: "taf_moral", domainLabel: "TAF Moral", reverse: false },
            { id: 3, text: "Se surge na minha cabeça um impulso absurdo envolvendo alguém que eu amo, começo a duvidar do meu próprio caráter e temer que isso revele um desejo oculto.", domain: "taf_moral", domainLabel: "TAF Moral", reverse: false },
            { id: 4, text: "Ter um pensamento ofensivo ou cruel em silêncio me parece moralmente parecido com pronunciar ou executar aquela ofensa.", domain: "taf_moral", domainLabel: "TAF Moral", reverse: false },
            { id: 5, text: "Sinto necessidade de analisar e julgar meus próprios pensamentos automáticos como se minha consciência estivesse diante de um tribunal moral permanente.", domain: "taf_moral", domainLabel: "TAF Moral", reverse: false },

            { id: 6, text: "Se me pego imaginando um acidente, doença ou perda envolvendo quem eu amo, sinto medo de que o próprio pensamento aumente a chance de aquilo acontecer.", domain: "taf_probabilistica", domainLabel: "TAF Probabilística", reverse: false },
            { id: 7, text: "Tenho a sensação de que, se algo ruim acontecer depois de eu ter pensado nisso sem 'corrigir' o pensamento, terei parte da responsabilidade pelo ocorrido.", domain: "taf_probabilistica", domainLabel: "TAF Probabilística", reverse: false },
            { id: 8, text: "Quando uma imagem catastrófica surge sem motivo, interpreto isso como um possível presságio ou aviso intuitivo que não posso simplesmente ignorar.", domain: "taf_probabilistica", domainLabel: "TAF Probabilística", reverse: false },
            { id: 9, text: "Sinto que preciso manter controle estrito sobre o que passa pela minha cabeça para proteger a mim mesmo(a) e às pessoas próximas de infortúnios.", domain: "taf_probabilistica", domainLabel: "TAF Probabilística", reverse: false },
            { id: 10, text: "Evito dizer certas palavras em voz alta, passar por determinados lugares ou tocar objetos ligados a uma imagem temida com receio de 'atrair' o evento.", domain: "taf_probabilistica", domainLabel: "TAF Probabilística", reverse: false },

            { id: 11, text: "Quando aparece um pensamento incômodo, tento imediatamente empurrá-lo para fora da mente ou me distrair à força para não pensar mais nele.", domain: "supressao_ironica", domainLabel: "Supressão Irônica", reverse: false },
            { id: 12, text: "Percebo claramente que, quanto mais esforço faço para proibir um pensamento específico, mais rápido e persistente ele volta à consciência.", domain: "supressao_ironica", domainLabel: "Supressão Irônica", reverse: false },
            { id: 13, text: "Em dias de cansaço, insônia ou sobrecarga no trabalho, os pensamentos que eu tento manter trancados retornam com força muito maior.", domain: "supressao_ironica", domainLabel: "Supressão Irônica", reverse: false },
            { id: 14, text: "Costumo testar a mim mesmo(a) verificando mentalmente se aquele pensamento ainda está lá ou se já 'sumiu de vez' — e essa checagem o traz de volta.", domain: "supressao_ironica", domainLabel: "Supressão Irônica", reverse: false },
            { id: 15, text: "Sinto exaustão mental depois de passar horas tentando manter a cabeça 'limpa' e livre de qualquer imagem ou dúvida perturbadora.", domain: "supressao_ironica", domainLabel: "Supressão Irônica", reverse: false },

            { id: 16, text: "Após um pensamento ruim, sinto forte urgência de substituí-lo por um pensamento 'bom', repetir uma frase mental protetora ou bater na madeira para cancelar o efeito.", domain: "neutralizacao_cstc", domainLabel: "Neutralização CSTC", reverse: false },
            { id: 17, text: "Fico revisando mentalmente lembranças ou intenções para me provar com 100% de certeza de que não desejei nem causei mal a ninguém.", domain: "neutralizacao_cstc", domainLabel: "Neutralização CSTC", reverse: false },
            { id: 18, text: "Se eu não fizer algum gesto mental ou físico de reparação logo após a ideia intrusiva, minha ansiedade continua subindo até parecer insuportável.", domain: "neutralizacao_cstc", domainLabel: "Neutralização CSTC", reverse: false },
            { id: 19, text: "Tenho dificuldade de simplesmente deixar um pensamento estranho passar pela consciência como um ruído neutro sem responder, debater ou pedir desculpas internas por ele.", domain: "neutralizacao_cstc", domainLabel: "Neutralização CSTC", reverse: false },
            { id: 20, text: "Já interrompi conversas, tarefas ou momentos de lazer porque um pensamento intrusivo exigiu que eu parasse tudo para 'resolver' ou neutralizar a angústia na hora.", domain: "neutralizacao_cstc", domainLabel: "Neutralização CSTC", reverse: false }
        ],
        cutoffs: [
            {
                max: 35,
                label: "Discriminação Cognitiva Preservada e Baixa Fusão Pensamento-Ação",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                summary: "Diferenciação preservada entre impressões mentais automáticas e escolhas morais ou probabilidades reais, sem ciclos de supressão."
            },
            {
                max: 52,
                label: "Fusão Pensamento-Ação Moderada e Supressão Situacional",
                badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-300",
                summary: "Sob cansaço ou estresse, pensamentos absurdos disparam culpa ou esforço de afastamento, gerando leve efeito rebote no dACC."
            },
            {
                max: 68,
                label: "Efeito Rebote Ativo, Hiper-Responsabilidade Mental e Neutralização Frequente",
                badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
                summary: "Luta interna ativa contra intrusões, com rituais de cancelamento e checagem que reforçam o falso alarme no circuito CSTC."
            },
            {
                max: 80,
                label: "Aprisionamento por Fusão Pensamento-Ação e Controle Irônico Severo",
                badgeClass: "bg-red-100 text-red-800 border-red-300",
                summary: "Vigilância moral incessante e neutralização exaustiva drenando o dlPFC. Recomenda-se TCC com Exposição e Prevenção de Resposta (ERP) e ACT."
            }
        ],
        references: [
            "Epicteto. (2012). <em>O Encheirídion de Epicteto</em>. Editora UFS.",
            "Espinosa, B. de. (2009). <em>Ética</em>. Autêntica.",
            "Foa, E. B., &amp; Kozak, M. J. (1986). Emotional processing of fear: exposure to corrective information. <em>Psychological Bulletin</em>, 99(1), 20-35.",
            "Maia, T. V., Cooney, R. E., &amp; Peterson, B. S. (2008). The neural bases of obsessive-compulsive disorder. <em>Development and Psychopathology</em>, 20(4), 1251-1283.",
            "Nietzsche, F. (2004). <em>Aurora</em>. Companhia das Letras.",
            "Salkovskis, P. M. (1985). Obsessional-compulsive problems: a cognitive-behavioural analysis. <em>Behaviour Research and Therapy</em>, 23(5), 571-583.",
            "Saxena, S., &amp; Rauch, S. L. (2000). Functional neuroimaging and the neuroanatomy of obsessive-compulsive disorder. <em>Psychiatric Clinics of North America</em>, 23(3), 563-586.",
            "Shafran, R., Thordarson, D. S., &amp; Rachman, S. (1996). Thought-action fusion in obsessive compulsive disorder. <em>Journal of Anxiety Disorders</em>, 10(5), 379-391.",
            "Wegner, D. M. (1994). Ironic processes of mental control. <em>Psychological Review</em>, 101(1), 34-52."
        ]
    },
    {
        id: "EMASC",
        code: "T-80",
        shortTitle: "EMASC (Ansiedade pela Saúde)",
        fullTitle: "Escala Multidimensional de Ansiedade pela Saúde, Amplificação Somática e Cibercondria (EMASC / T-80)",
        cardDescription: "20 itens (4 dimensões). Amplificação somatossensorial (Barsky; Craig; Barrett), cibercondria digital (Starcevic & Berle), checagem corporal e reasseguramento (Salkovskis & Warwick) e normatividade vital (Canguilhem; Merleau-Ponty).",
        category: "Regulação & Estresse",
        icon: "eye",
        accentColor: "teal",
        protocolPrefix: "DM-ASC-",
        instruction: "Leia cada afirmação abaixo e assinale o quanto ela reflete seu padrão diante de <strong>sensações corporais novas, buscas médicas na internet e preocupação com a saúde</strong>.",
        options: [
            { value: 1, label: "Discordo Totalmente", desc: "Não reflete" },
            { value: 2, label: "Discordo Parcialmente", desc: "Pouco frequente" },
            { value: 3, label: "Concordo Parcialmente", desc: "Frequente" },
            { value: 4, label: "Concordo Totalmente", desc: "Reflete muito" }
        ],
        subscales: [
            {
                id: "amplificacao_somatica",
                label: "Amplificação Somatossensorial e Hiperatenção Corporal (Barsky / Ínsula Anterior)",
                desc: "Ganho atencional elevado sobre oscilações viscerais benignas e interpretação imediata como ameaça orgânica grave.",
                color: "bg-indigo-600"
            },
            {
                id: "cibercondria_certeza",
                label: "Cibercondria e Busca Compulsiva por Certeza (Starcevic & Berle)",
                desc: "Escalada de ansiedade durante pesquisas médicas digitais movida pelo viés de disponibilidade algorítmica e intolerância à incerteza.",
                color: "bg-rose-600"
            },
            {
                id: "checagem_reasseguramento",
                label: "Checagem Corporal e Dependência de Reasseguramento (Salkovskis & Warwick)",
                desc: "Comportamentos de segurança repetitivos (medir pulso, palpar, pedir garantias) que geram alívio efêmero e mantêm o alarme.",
                color: "bg-amber-600"
            },
            {
                id: "intolerancia_ruido_basal",
                label: "Intolerância ao Ruído Fisiológico e Perda do Corpo Vivido (Canguilhem / Merleau-Ponty)",
                desc: "Exigência de silêncio orgânico absoluto e redução do corpo vivido a objeto sob suspeita clínica permanente.",
                color: "bg-teal-600"
            }
        ],
        items: [
            { id: 1, text: "Percebo com muita facilidade pequenas oscilações no meu corpo (batimentos mais fortes, fisgadas leves, espasmos musculares ou tonturas breves) que outras pessoas parecem ignorar.", domain: "amplificacao_somatica", domainLabel: "Amplificação Somática", reverse: false },
            { id: 2, text: "Quando noto uma sensação física diferente no corpo, meu primeiro pensamento costuma saltar rapidamente para a hipótese de uma doença grave.", domain: "amplificacao_somatica", domainLabel: "Amplificação Somática", reverse: false },
            { id: 3, text: "Quanto mais foco minha atenção em uma parte do corpo para ver se está tudo bem, mais intensa ou desconfortável a sensação parece ficar.", domain: "amplificacao_somatica", domainLabel: "Amplificação Somática", reverse: false },
            { id: 4, text: "O susto inicial com um sintoma acelera meu coração ou altera minha respiração, o que acaba reforçando ainda mais o medo de que algo grave esteja acontecendo.", domain: "amplificacao_somatica", domainLabel: "Amplificação Somática", reverse: false },
            { id: 5, text: "Tenho dificuldade de confiar que uma dor passageira ou formigamento leve seja apenas cansaço, postura ou variação fisiológica benigna.", domain: "amplificacao_somatica", domainLabel: "Amplificação Somática", reverse: false },

            { id: 6, text: "Ao notar qualquer sintoma físico novo, sinto um impulso quase imediato de pesquisar o que pode ser em buscadores ou inteligências artificiais.", domain: "cibercondria_certeza", domainLabel: "Cibercondria", reverse: false },
            { id: 7, text: "Costumo começar procurando uma explicação simples na internet e termino lendo artigos ou relatos sobre doenças graves e raras.", domain: "cibercondria_certeza", domainLabel: "Cibercondria", reverse: false },
            { id: 8, text: "Na maioria das vezes, pesquisar sintomas na internet me deixa mais tenso(a) e confuso(a) do que eu estava antes de começar a busca.", domain: "cibercondria_certeza", domainLabel: "Cibercondria", reverse: false },
            { id: 9, text: "Mesmo depois de ler cinco fontes tranquilizadoras, basta uma frase ambígua ou um caso extremo em um fórum para reativar todo o meu alarme.", domain: "cibercondria_certeza", domainLabel: "Cibercondria", reverse: false },
            { id: 10, text: "Já perdi horas de trabalho, estudo ou sono tentando fechar uma resposta definitiva online sobre uma sensação física benigna.", domain: "cibercondria_certeza", domainLabel: "Cibercondria", reverse: false },

            { id: 11, text: "Costumo verificar repetidamente o corpo (medir pulso ou pressão, olhar pintas no espelho, palpar o pescoço ou testar força) para confirmar que estou bem.", domain: "checagem_reasseguramento", domainLabel: "Checagem Corporal", reverse: false },
            { id: 12, text: "Quando um exame médico vem normal ou o médico me tranquiliza, sinto alívio por pouco tempo — logo começo a duvidar se algo passou despercebido.", domain: "checagem_reasseguramento", domainLabel: "Checagem Corporal", reverse: false },
            { id: 13, text: "Peço com frequência a familiares ou parceiros(as) que olhem um sinal no meu corpo ou confirmem que aquela sensação não parece grave.", domain: "checagem_reasseguramento", domainLabel: "Checagem Corporal", reverse: false },
            { id: 14, text: "Às vezes evito exercícios físicos, viagens ou ficar sozinho(a) com medo de passar mal sem socorro imediato — ou, inversamente, marco exames repetidos sem nova indicação clínica.", domain: "checagem_reasseguramento", domainLabel: "Checagem Corporal", reverse: false },
            { id: 15, text: "Se tento ficar um dia inteiro sem checar um sintoma nem pedir garantias a ninguém, minha inquietação sobe rapidamente.", domain: "checagem_reasseguramento", domainLabel: "Checagem Corporal", reverse: false },

            { id: 16, text: "Sinto que só consigo relaxar de verdade se o meu corpo estiver em silêncio absoluto, sem nenhuma dorzinha, cansaço ou oscilação perceptível.", domain: "intolerancia_ruido_basal", domainLabel: "Intolerância ao Ruído", reverse: false },
            { id: 17, text: "Quando a ansiedade pela saúde aperta, deixo de viver o momento presente e passo a me enxergar apenas como um organismo frágil prestes a falhar.", domain: "intolerancia_ruido_basal", domainLabel: "Intolerância ao Ruído", reverse: false },
            { id: 18, text: "Acredito que, se eu não vigiar de perto cada sinal físico, posso deixar passar uma doença grave até ser tarde demais.", domain: "intolerancia_ruido_basal", domainLabel: "Intolerância ao Ruído", reverse: false },
            { id: 19, text: "Ouvir notícias sobre doenças ou descobrir que um conhecido adoeceu costuma fazer meu próprio corpo 'produzir' ou notar sensações parecidas logo depois.", domain: "intolerancia_ruido_basal", domainLabel: "Intolerância ao Ruído", reverse: false },
            { id: 20, text: "Tenho dificuldade de conviver em paz com a incerteza natural do futuro biológico, mesmo cuidando da prevenção médica de rotina.", domain: "intolerancia_ruido_basal", domainLabel: "Intolerância ao Ruído", reverse: false }
        ],
        cutoffs: [
            {
                max: 35,
                label: "Normatividade Corporal Preservada e Baixa Cibercondria",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                summary: "Discriminação preservada entre oscilações fisiológicas benignas e sinais médicos objetivos, sem buscas digitais compulsivas."
            },
            {
                max: 52,
                label: "Vigilância Somática Moderada e Cibercondria Situacional",
                badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-300",
                summary: "Sob estresse ou sensações inéditas, há tendência ao foco interoceptivo elevado e buscas rápidas por garantias online."
            },
            {
                max: 68,
                label: "Hipervigilância Corporal Elevada e Ciclo Ativo de Checagem",
                badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
                summary: "Amplificação somatossensorial ativa na ínsula e dACC, com alívio efêmero pós-exame e reforço negativo por checagem."
            },
            {
                max: 80,
                label: "Aprisionamento por Amplificação Somática e Cibercondria Severa",
                badgeClass: "bg-red-100 text-red-800 border-red-300",
                summary: "Varredura corporal contínua e busca por certeza biológica absoluta drenando o dlPFC. Recomenda-se TCC (Salkovskis & Warwick), Terapia Metacognitiva e ACT."
            }
        ],
        references: [
            "Barrett, L. F. (2017). The theory of constructed emotion: an active inference account of interoception. <em>Social Cognitive and Affective Neuroscience</em>, 12(1), 1-23.",
            "Barsky, A. J., Goodson, J. D., Lane, R. S., &amp; Cleary, P. D. (1988). The amplification of somatic symptoms. <em>Psychosomatic Medicine</em>, 50(5), 510-519.",
            "Canguilhem, G. (2009). <em>O Normal e o Patológico</em>. 6. ed. Forense Universitária.",
            "Craig, A. D. (2009). How do you feel — now? The anterior insula and human awareness. <em>Nature Reviews Neuroscience</em>, 10(1), 59-70.",
            "Merleau-Ponty, M. (2011). <em>Fenomenologia da Percepção</em>. 4. ed. WMF Martins Fontes.",
            "Nietzsche, F. (2012). <em>A Gaia Ciência</em>. Companhia das Letras.",
            "Salkovskis, P. M., &amp; Warwick, H. M. C. (2001). Making sense of hypochondriasis: a cognitive theory of health anxiety. Wiley.",
            "Starcevic, V., &amp; Berle, D. (2013). Cyberchondria: towards a better understanding of excessive health-related Internet use. <em>Expert Review of Neurotherapeutics</em>, 13(2), 205-213."
        ]
    },
    {
        id: "EMPC_PA",
        code: "T-79",
        shortTitle: "EMPC-PA (Preocupação Crônica)",
        fullTitle: "Escala Multidimensional de Preocupação Crônica, Crenças Metacognitivas e Proteção Antecipatória (EMPC-PA / T-79)",
        cardDescription: "20 itens (4 dimensões). Crenças metacognitivas protetoras (Wells), evitação cognitiva verbal (Borkovec/BNST), bracing e evitação de contraste (Sweeney & Shepperd; Newman & Llera) e superstição ansiosa (Risen; Sêneca; Kierkegaard).",
        category: "Regulação & Estresse",
        icon: "shield-alert",
        accentColor: "amber",
        protocolPrefix: "DM-PCP-",
        instruction: "Leia cada afirmação abaixo e assinale o quanto ela reflete seu padrão diante da <strong>preocupação antecipatória, da incerteza futura e da sensação de que sofrer antes protege</strong>.",
        options: [
            { value: 1, label: "Discordo Totalmente", desc: "Não reflete" },
            { value: 2, label: "Discordo Parcialmente", desc: "Pouco frequente" },
            { value: 3, label: "Concordo Parcialmente", desc: "Frequente" },
            { value: 4, label: "Concordo Totalmente", desc: "Reflete muito" }
        ],
        subscales: [
            {
                id: "crencas_protetoras",
                label: "Crenças Metacognitivas Protetoras (Adrian Wells / Thomas Borkovec)",
                desc: "Premissa implícita de que preocupar-se mantém preparado, protege contra surpresas e demonstra cuidado ou responsabilidade.",
                color: "bg-indigo-600"
            },
            {
                id: "evitacao_verbal",
                label: "Evitação Cognitiva Verbal e Alerta do BNST (Borkovec / Grupe & Nitschke)",
                desc: "Fluxo verbal-abstrato ('e se...?') que suprime imagens emocionais vívidas enquanto mantém a vigília autonômica contínua.",
                color: "bg-rose-600"
            },
            {
                id: "bracing_contraste",
                label: "Bracing Emocional e Evitação de Contraste (Sweeney & Shepperd / Newman & Llera)",
                desc: "Antecipação defensiva do fracasso para amortecer decepções e desconforto diante de estados prolongados de calmaria.",
                color: "bg-amber-600"
            },
            {
                id: "supersticao_descontrole",
                label: "Superstição Ansiosa e Insegurança Metacognitiva (Risen / Wells Tipo II / Sêneca)",
                desc: "Condicionamento estriatal que atribui segurança à apreensão prévia somado à angústia de sentir a mente fora de controle.",
                color: "bg-teal-600"
            }
        ],
        items: [
            { id: 1, text: "Sinto que, se eu pensar exaustivamente em tudo que pode dar errado, estarei mais protegido(a) caso algo ruim aconteça.", domain: "crencas_protetoras", domainLabel: "Crenças Protetoras", reverse: false },
            { id: 2, text: "Quando tento soltar uma preocupação sem resolvê-la na hora, sinto culpa ou a impressão de que estou sendo negligente.", domain: "crencas_protetoras", domainLabel: "Crenças Protetoras", reverse: false },
            { id: 3, text: "Acredito que quem não se preocupa com antecedência acaba sendo pego(a) desprevenido(a) pelas crises da vida.", domain: "crencas_protetoras", domainLabel: "Crenças Protetoras", reverse: false },
            { id: 4, text: "Preocupar-me com quem eu amo parece uma forma de cuidar deles, mesmo quando não há nada concreto que eu possa fazer no momento.", domain: "crencas_protetoras", domainLabel: "Crenças Protetoras", reverse: false },
            { id: 5, text: "Costumo confundir repassar cenários ansiosos ('e se...?') com planejamento estratégico produtivo.", domain: "crencas_protetoras", domainLabel: "Crenças Protetoras", reverse: false },

            { id: 6, text: "Minha mente salta rapidamente de um problema hipotético para outro em forma de frases intermináveis ('e se A... então B...').", domain: "evitacao_verbal", domainLabel: "Evitação Verbal", reverse: false },
            { id: 7, text: "Analisar racionalmente hipóteses ruins parece mais tolerável do que parar e sentir o medo ou a tristeza diretamente no corpo.", domain: "evitacao_verbal", domainLabel: "Evitação Verbal", reverse: false },
            { id: 8, text: "Mesmo sabendo que não há ação imediata possível à noite ou no fim de semana, não consigo encerrar o ciclo de perguntas ansiosas.", domain: "evitacao_verbal", domainLabel: "Evitação Verbal", reverse: false },
            { id: 9, text: "Quando resolvo ou descarto uma preocupação antiga, meu cérebro logo elege outra ameaça futura para ocupar o espaço vazio.", domain: "evitacao_verbal", domainLabel: "Evitação Verbal", reverse: false },
            { id: 10, text: "Esse hábito contínuo de antecipar problemas consome minha energia pré-frontal e me deixa exausto(a) para executar tarefas simples.", domain: "evitacao_verbal", domainLabel: "Evitação Verbal", reverse: false },

            { id: 11, text: "Antes de um resultado importante, prefiro imaginar que vai dar errado para 'amortecer o impacto' se a notícia for ruim.", domain: "bracing_contraste", domainLabel: "Bracing & Contraste", reverse: false },
            { id: 12, text: "Ficar realmente tranquilo(a) ou esperançoso(a) me deixa desconfortável, pois temo que a queda seja mais dolorosa se algo falhar.", domain: "bracing_contraste", domainLabel: "Bracing & Contraste", reverse: false },
            { id: 13, text: "Sinto meu corpo mais familiarizado com uma tensão constante em segundo plano do que com estados prolongados de relaxamento.", domain: "bracing_contraste", domainLabel: "Bracing & Contraste", reverse: false },
            { id: 14, text: "Mesmo quando alguém próximo me garante que está tudo bem, evito celebrar cedo demais por receio de 'estragar' ou atrair decepção.", domain: "bracing_contraste", domainLabel: "Bracing & Contraste", reverse: false },
            { id: 15, text: "Olhando para trás, percebo que sofri intensamente por antecipação por problemas que acabaram nunca acontecendo.", domain: "bracing_contraste", domainLabel: "Bracing & Contraste", reverse: false },

            { id: 16, text: "Quando algo temido não acontece, uma parte de mim sente que isso só deu certo porque fiquei vigilante e preocupado(a) antes.", domain: "supersticao_descontrole", domainLabel: "Superstição Ansiosa", reverse: false },
            { id: 17, text: "Sinto medo ou exaustão ao perceber que minha mente não consegue desligar a preocupação mesmo quando decido parar.", domain: "supersticao_descontrole", domainLabel: "Superstição Ansiosa", reverse: false },
            { id: 18, text: "Evito ou adio conversas, exames ou decisões concretas enquanto fico apenas remoendo hipóteses na cabeça.", domain: "supersticao_descontrole", domainLabel: "Superstição Ansiosa", reverse: false },
            { id: 19, text: "Acredito que, se eu baixar a guarda e viver o presente sem calcular riscos futuros, algo ruim pode acontecer justamente por descuido meu.", domain: "supersticao_descontrole", domainLabel: "Superstição Ansiosa", reverse: false },
            { id: 20, text: "Tenho dificuldade de confiar na minha capacidade de lidar com um imprevisto real apenas no momento em que ele surgir.", domain: "supersticao_descontrole", domainLabel: "Superstição Ansiosa", reverse: false }
        ],
        cutoffs: [
            {
                max: 35,
                label: "Planejamento Executivo Preservado e Baixa Superstição Ansiosa",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                summary: "Discriminação preservada entre ações operacionais concretas e cenários hipotéticos, com boa tolerância à calmaria e à incerteza."
            },
            {
                max: 52,
                label: "Preocupação Antecipatória Moderada e Proteção Situacional",
                badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-300",
                summary: "Sob incerteza elevada, há tendência ao bracing defensivo e ensaio verbal contínuo como tentativa de amortecer decepções."
            },
            {
                max: 68,
                label: "Preocupação Crônica Elevada e Crenças Protetoras Ativas",
                badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
                summary: "Ilusão de proteção antecipatória ativa: relaxar desperta culpa ou medo de contraste e o BNST permanece em vigília verbal constante."
            },
            {
                max: 80,
                label: "Aprisionamento por Superstição Ansiosa e Exaustão Pré-Frontal Severa",
                badgeClass: "bg-red-100 text-red-800 border-red-300",
                summary: "Vigília contínua tratada como único escudo contra tragédias, drenando o dlPFC. Recomenda-se Terapia Metacognitiva (Wells), TCC, ACT e Terapia do Esquema."
            }
        ],
        references: [
            "Borkovec, T. D., Alcaine, O. M., &amp; Behar, E. (2004). Avoidance theory of worry and generalized anxiety disorder. Guilford Press.",
            "Grupe, D. W., &amp; Nitschke, J. B. (2013). Uncertainty and anticipation in anxiety. <em>Nature Reviews Neuroscience</em>, 14(7), 488-501.",
            "Kierkegaard, S. (2010). <em>O Conceito de Angústia</em>. Vozes.",
            "Montaigne, M. de. (2010). <em>Os Ensaios</em>. Martins Fontes.",
            "Newman, M. G., &amp; Llera, S. J. (2011). A contrast avoidance model of worry. <em>Clinical Psychology Review</em>, 31(3), 371-382.",
            "Risen, J. L. (2016). Acquiescence to superstitious beliefs. <em>Psychological Review</em>, 123(2), 182-207.",
            "Sêneca, L. A. (2018). <em>Cartas a Lucílio</em>. Fundação Calouste Gulbenkian.",
            "Sweeney, K., &amp; Shepperd, J. A. (2010). The costs of optimism and the benefits of pessimism. <em>Emotion</em>, 10(5), 750-753.",
            "Wells, A. (2009). <em>Metacognitive Therapy for Anxiety and Depression</em>. Guilford Press.",
            "Young, J. E., Klosko, J. S., &amp; Weishaar, M. E. (2008). <em>Terapia do Esquema</em>. Artmed."
        ]
    },
    {
        id: "EMVN_AA",
        code: "T-78",
        shortTitle: "EMVN-AA (Viés de Negatividade)",
        fullTitle: "Escala Multidimensional de Viés de Negatividade, Filtro Mental e Assimilação Assimétrica da Ameaça (EMVN-AA / T-78)",
        cardDescription: "20 itens (4 dimensões). Dominância negativa (Cacioppo/Baumeister/Rozin & Royzman), efeito Velcro/Teflon (Hanson/LeDoux), aversão à perda e razão 5:1 (Kahneman/Gottman) e absorção nutritiva (Beck/Espinosa/Marco Aurélio).",
        category: "Cognição & Executivas",
        icon: "eye",
        accentColor: "amber",
        protocolPrefix: "DM-VNA-",
        instruction: "Leia cada afirmação abaixo e assinale o quanto ela reflete seu padrão ao <strong>receber críticas, lembrar eventos e equilibrar ameaças e experiências positivas</strong>.",
        options: [
            { value: 1, label: "Discordo Totalmente", desc: "Não reflete" },
            { value: 2, label: "Discordo Parcialmente", desc: "Pouco frequente" },
            { value: 3, label: "Concordo Parcialmente", desc: "Frequente" },
            { value: 4, label: "Concordo Totalmente", desc: "Reflete muito" }
        ],
        subscales: [
            {
                id: "dominancia_negativa",
                label: "Dominância Negativa e Captura de Ameaça (Cacioppo / Baumeister / Rozin & Royzman)",
                desc: "Amplitude cortical elevada diante de críticas e riscos, fazendo o evento negativo contaminar o conjunto do dia.",
                color: "bg-indigo-600"
            },
            {
                id: "velcro_teflon",
                label: "Filtro Mental e Memória Velcro vs. Teflon (Beck / Hanson / LeDoux)",
                desc: "Consolidação imediata de erros na amígdala enquanto reconhecimentos e sucessos escorregam sem retenção sináptica.",
                color: "bg-rose-600"
            },
            {
                id: "aversao_perda_relacional",
                label: "Aversão à Perda e Desproporção Relacional 5:1 (Kahneman & Tversky / Gottman / Young)",
                desc: "Peso dobrado para perdas, leitura ameaçadora de silêncios neutros e dificuldade de compensar atritos nos vínculos.",
                color: "bg-amber-600"
            },
            {
                id: "deficit_absorcao",
                label: "Déficit de Absorção Nutritiva e Discriminação Proporcional (Bryant & Veroff / Marco Aurélio / Espinosa)",
                desc: "Dificuldade em saborear experiências seguras, separar dado útil de ataque pessoal e manter proporção lúcida.",
                color: "bg-teal-600"
            }
        ],
        items: [
            { id: 1, text: "Quando recebo vários retornos positivos e apenas uma crítica pontual, minha mente fica presa na crítica e quase esquece os elogios.", domain: "dominancia_negativa", domainLabel: "Dominância Negativa", reverse: false },
            { id: 2, text: "Um único contratempo desagradável no meio do dia costuma contaminar o clima emocional de todas as horas seguintes.", domain: "dominancia_negativa", domainLabel: "Dominância Negativa", reverse: false },
            { id: 3, text: "Meu radar atencional detecta muito mais depressa o que está faltando ou errado em um ambiente do que o que está funcionando bem.", domain: "dominancia_negativa", domainLabel: "Dominância Negativa", reverse: false },
            { id: 4, text: "Ao pensar no meu passado recente, as lembranças de constrangimentos, rejeições ou erros vêm com nitidez muito maior que as vitórias.", domain: "dominancia_negativa", domainLabel: "Dominância Negativa", reverse: false },
            { id: 5, text: "Mesmo em situações majoritariamente seguras, basta um pequeno sinal de risco ou incerteza para o meu corpo entrar em alerta alto.", domain: "dominancia_negativa", domainLabel: "Dominância Negativa", reverse: false },

            { id: 6, text: "Quando algo positivo acontece comigo, passo rápido para a próxima obrigação sem parar alguns segundos para realmente sentir e assimilar a conquista.", domain: "velcro_teflon", domainLabel: "Velcro / Teflon", reverse: false },
            { id: 7, text: "Costumo desqualificar meus acertos com pensamentos como 'foi sorte', 'não foi mais que minha obrigação' ou 'qualquer pessoa faria'.", domain: "velcro_teflon", domainLabel: "Velcro / Teflon", reverse: false },
            { id: 8, text: "Frases ásperas ou olhares de desaprovação parecem 'colar' na minha memória por semanas, enquanto elogios somem no mesmo dia.", domain: "velcro_teflon", domainLabel: "Velcro / Teflon", reverse: false },
            { id: 9, text: "Ao avaliar o próprio desempenho ao final da semana, lembro com facilidade das tarefas pendentes ou imperfeitas e esqueço o que concluí.", domain: "velcro_teflon", domainLabel: "Velcro / Teflon", reverse: false },
            { id: 10, text: "Sinto dificuldade física ou estranheza ao tentar permanecer 15 ou 20 segundos apenas saboreando um momento bom sem procurar o próximo problema.", domain: "velcro_teflon", domainLabel: "Velcro / Teflon", reverse: false },

            { id: 11, text: "A dor de perder uma oportunidade, quantia ou aprovação me afeta muito mais intensamente do que a alegria de conquistar algo equivalente.", domain: "aversao_perda_relacional", domainLabel: "Aversão à Perda", reverse: false },
            { id: 12, text: "Em relações próximas, um desentendimento isolado faz parecer que o vínculo inteiro está ameaçado, mesmo após dias tranquilos.", domain: "aversao_perda_relacional", domainLabel: "Aversão à Perda", reverse: false },
            { id: 13, text: "Evito iniciativas importantes quando há chance de pequena rejeição ou crítica, mesmo sabendo que os benefícios potenciais são muito maiores.", domain: "aversao_perda_relacional", domainLabel: "Aversão à Perda", reverse: false },
            { id: 14, text: "Quando alguém próximo tem uma expressão neutra ou silenciosa, minha mente tende a interpretar isso primeiro como irritação ou desagrado comigo.", domain: "aversao_perda_relacional", domainLabel: "Aversão à Perda", reverse: false },
            { id: 15, text: "Mesmo quando coisas boas estão acontecendo, fico esperando 'a conta chegar' ou o momento em que algo vai dar errado.", domain: "aversao_perda_relacional", domainLabel: "Aversão à Perda", reverse: false },

            { id: 16, text: "Tenho dificuldade de extrair apenas a informação prática de uma crítica sem me sentir diminuído(a) ou atacado(a) como pessoa.", domain: "deficit_absorcao", domainLabel: "Déficit de Absorção", reverse: false },
            { id: 17, text: "Raramente paro para registrar conscientemente as coisas silenciosas que funcionaram bem no meu corpo, no meu dia ou nas minhas relações.", domain: "deficit_absorcao", domainLabel: "Déficit de Absorção", reverse: false },
            { id: 18, text: "Quando um problema me incomoda, reajo internamente como se fosse uma emergência grave, mesmo sabendo racionalmente que é um desconforto contornável.", domain: "deficit_absorcao", domainLabel: "Déficit de Absorção", reverse: false },
            { id: 19, text: "Repassar notícias ruins, falhas alheias ou cenários frustrantes consome muito mais do meu tempo mental do que atividades que nutrem minha vitalidade.", domain: "deficit_absorcao", domainLabel: "Déficit de Absorção", reverse: false },
            { id: 20, text: "Sinto que, se eu baixar a guarda para reconhecer o que já vai bem, ficarei ingênuo(a) ou despreparado(a) para os problemas que podem surgir.", domain: "deficit_absorcao", domainLabel: "Déficit de Absorção", reverse: false }
        ],
        cutoffs: [
            {
                max: 35,
                label: "Calibração Atencional Equilibrada e Boa Retenção Nutritiva",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                summary: "Discriminação preservada entre desconfortos pontuais e ameaças reais, mantendo boa absorção de reconhecimentos e segurança cotidiana."
            },
            {
                max: 52,
                label: "Viés de Negatividade Moderado e Assimetria Situacional",
                badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-300",
                summary: "Sob pressão, críticas e atrasos ganham peso desproporcional na memória enquanto conquistas passam rápido sem consolidação."
            },
            {
                max: 68,
                label: "Viés de Negatividade Elevado e Filtro Mental Ativo",
                badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
                summary: "Dominância negativa ativa: efeito Velcro/Teflon na memória implícita, desqualificação do positivo (Beck/Young) e aversão à perda elevada."
            },
            {
                max: 80,
                label: "Hiper-Assimilação da Ameaça e Dominância Negativa Severa",
                badgeClass: "bg-red-100 text-red-800 border-red-300",
                summary: "Alerta contínuo que amplifica riscos, reencena críticas e drena a potência de agir. Recomenda-se psicoterapia estruturada (TCC, ACT, Savouring clínico e Terapia do Esquema)."
            }
        ],
        references: [
            "Baumeister, R. F. et al. (2001). Bad is stronger than good. <em>Review of General Psychology</em>, 5(4), 323-370.",
            "Beck, J. S. (2013). <em>Terapia Cognitivo-Comportamental: Teoria e Prática</em> (2ª ed.). Artmed.",
            "Bryant, F. B., &amp; Veroff, J. (2007). <em>Savoring: A New Model of Positive Experience</em>. Lawrence Erlbaum.",
            "Espinosa, B. de. (2009). <em>Ética</em>. Autêntica.",
            "Gottman, J. M. (1994). <em>What Predicts Divorce?</em> Lawrence Erlbaum.",
            "Hanson, R. (2013). <em>Hardwiring Happiness</em>. Harmony Books.",
            "Hayes, S. C., Strosahl, K. D., &amp; Wilson, K. G. (2021). <em>Terapia de Aceitação e Compromisso</em> (2ª ed.). Artmed.",
            "Ito, T. A. et al. (1998). Negative information weighs more heavily on the brain. <em>Journal of Personality and Social Psychology</em>, 75(4), 887-900.",
            "Kahneman, D., &amp; Tversky, A. (1979). Prospect theory. <em>Econometrica</em>, 47(2), 263-291.",
            "LeDoux, J. E. (1996). <em>The Emotional Brain</em>. Simon &amp; Schuster.",
            "Marco Aurélio. (2019). <em>Meditações</em>. Edipro.",
            "Rozin, P., &amp; Royzman, E. B. (2001). Negativity bias, negativity dominance, and contagion. <em>Personality and Social Psychology Review</em>, 5(4), 296-320.",
            "Schopenhauer, A. (2005). <em>O Mundo como Vontade e Representação</em>. Editora Unesp.",
            "Young, J. E., Klosko, J. S., &amp; Weishaar, M. E. (2008). <em>Terapia do Esquema</em>. Artmed."
        ]
    },
    {
        id: "EMPD_RB",
        code: "T-77",
        shortTitle: "EMPD-RB (Pensamento Dicotômico)",
        fullTitle: "Escala Multidimensional de Pensamento Dicotômico e Rigidez Binária (EMPD-RB / T-77)",
        cardDescription: "20 itens (4 dimensões). Colapso tudo-ou-nada no dlPFC (Arnsten/Miller & Cohen), invalidação global no dACC (Beck/Polivy & Herman), polarização afetiva (Linehan/DBT/Beauvoir) e déficit dialético (Aristóteles/Nietzsche/ACT).",
        category: "Cognição & Executivas",
        icon: "scale",
        accentColor: "indigo",
        protocolPrefix: "DM-PDR-",
        instruction: "Leia cada afirmação abaixo e assinale o quanto ela reflete seu padrão ao <strong>avaliar resultados, lidar com falhas parciais e julgar situações sob pressão</strong>.",
        options: [
            { value: 1, label: "Discordo Totalmente", desc: "Não reflete" },
            { value: 2, label: "Discordo Parcialmente", desc: "Pouco frequente" },
            { value: 3, label: "Concordo Parcialmente", desc: "Frequente" },
            { value: 4, label: "Concordo Totalmente", desc: "Reflete muito" }
        ],
        subscales: [
            {
                id: "colapso_tudo_nada",
                label: "Colapso Categorial Tudo-ou-Nada Sob Estresse (Arnsten / Miller & Cohen / dlPFC)",
                desc: "Perda da avaliação gradual sob pressão ou fadiga, reduzindo cenários complexos a categorias binárias absolutas.",
                color: "bg-indigo-600"
            },
            {
                id: "invalidacao_global",
                label: "Invalidação Global por Falha Parcial (Beck / dACC / Polivy & Herman / Young)",
                desc: "Contaminação de um trabalho inteiro ou da autoestima a partir de um erro localizado ('já que falhei, estraguei tudo').",
                color: "bg-rose-600"
            },
            {
                id: "polarizacao_afetiva",
                label: "Polarização Afetiva e Fobia à Ambivalência (Linehan / DBT / Friston / Beauvoir)",
                desc: "Desconforto com sentimentos mistos nos vínculos, alternando entre idealização total e decepção absoluta.",
                color: "bg-amber-600"
            },
            {
                id: "deficit_dialetico",
                label: "Déficit de Síntese Dialética e Justo Meio (Aristóteles / Nietzsche / ACT)",
                desc: "Dificuldade de integrar polos opostos ('ambos/e'), calibrar a medida prudente (mesótes) e diferenciar dados parciais da identidade.",
                color: "bg-teal-600"
            }
        ],
        items: [
            { id: 1, text: "Quando estou cansado(a) ou sob pressão, minha mente tende a enxergar situações e pessoas em termos absolutos: ou está excelente, ou está péssimo.", domain: "colapso_tudo_nada", domainLabel: "Colapso Tudo-ou-Nada", reverse: false },
            { id: 2, text: "Tenho dificuldade de atribuir notas intermediárias (como 65% ou 80%) a um resultado meu; se não ficou impecável, classifico logo como ruim.", domain: "colapso_tudo_nada", domainLabel: "Colapso Tudo-ou-Nada", reverse: false },
            { id: 3, text: "Em discussões ou momentos de frustração, uso com frequência palavras absolutistas como 'sempre', 'nunca', 'todo mundo' ou 'ninguém'.", domain: "colapso_tudo_nada", domainLabel: "Colapso Tudo-ou-Nada", reverse: false },
            { id: 4, text: "Costumo oscilar entre entregar-me com intensidade total a um projeto ou abandoná-lo por completo quando o ritmo ideal se perde.", domain: "colapso_tudo_nada", domainLabel: "Colapso Tudo-ou-Nada", reverse: false },
            { id: 5, text: "Sinto que respostas parciais, processos em andamento ou soluções 'suficientemente boas' têm pouco valor se não resolverem o problema de uma vez.", domain: "colapso_tudo_nada", domainLabel: "Colapso Tudo-ou-Nada", reverse: false },

            { id: 6, text: "Se cometo um deslize pontual em um hábito saudável (dieta, estudo, treino ou sono), penso 'já estraguei tudo mesmo' e chuto o balde no resto do dia.", domain: "invalidacao_global", domainLabel: "Invalidação Global", reverse: false },
            { id: 7, text: "Quando recebo dez elogios e uma única crítica específica, minha atenção fica travada na crítica e todo o restante perde o valor.", domain: "invalidacao_global", domainLabel: "Invalidação Global", reverse: false },
            { id: 8, text: "Um único erro em uma tarefa importante faz com que eu me enxergue globalmente como incompetente ou uma fraude, apagando acertos anteriores.", domain: "invalidacao_global", domainLabel: "Invalidação Global", reverse: false },
            { id: 9, text: "Se o meu dia começa com um imprevisto ou atraso na primeira hora, sinto que o dia inteiro já foi desperdiçado.", domain: "invalidacao_global", domainLabel: "Invalidação Global", reverse: false },
            { id: 10, text: "Tenho a sensação de que, se eu não for impecável em uma responsabilidade, serei julgado(a) como totalmente incapaz.", domain: "invalidacao_global", domainLabel: "Invalidação Global", reverse: false },

            { id: 11, text: "Quando alguém próximo me decepciona em um ponto específico, passo rapidamente a enxergar essa pessoa como inteiramente fria, egoísta ou indigna de confiança.", domain: "polarizacao_afetiva", domainLabel: "Polarização Afetiva", reverse: false },
            { id: 12, text: "Fico muito desconfortável quando preciso sustentar opiniões ou sentimentos mistos sobre uma situação — preciso decidir logo se ela é boa ou ruim.", domain: "polarizacao_afetiva", domainLabel: "Polarização Afetiva", reverse: false },
            { id: 13, text: "Em um conflito relacional, tendo a acreditar que apenas um dos lados tem toda a razão enquanto o outro está completamente errado.", domain: "polarizacao_afetiva", domainLabel: "Polarização Afetiva", reverse: false },
            { id: 14, text: "Se alguém discorda de um ponto importante para mim, sinto rapidamente que essa pessoa está 'contra mim' ou não me apoia de verdade.", domain: "polarizacao_afetiva", domainLabel: "Polarização Afetiva", reverse: false },
            { id: 15, text: "Quando uma relação entra em fase morna ou enfrenta impasses comuns, questiono se o vínculo inteiro sempre foi uma farsa.", domain: "polarizacao_afetiva", domainLabel: "Polarização Afetiva", reverse: false },

            { id: 16, text: "Acho difícil aceitar simultaneamente que posso estar me esforçando bastante e ainda precisar melhorar em algum aspecto.", domain: "deficit_dialetico", domainLabel: "Déficit Dialético", reverse: false },
            { id: 17, text: "Para mim, estabelecer limites firmes parece significar ser frio(a) ou egoísta, enquanto ser acolhedor(a) parece exigir aceitar tudo sem reclamar.", domain: "deficit_dialetico", domainLabel: "Déficit Dialético", reverse: false },
            { id: 18, text: "Quando uma meta ou regra precisa ser flexibilizada por causa da realidade, sinto que estou traindo meus princípios ou desistindo por completo.", domain: "deficit_dialetico", domainLabel: "Déficit Dialético", reverse: false },
            { id: 19, text: "Tenho a tendência de ver as pessoas e as situações da vida em rótulos fechados ('confiável vs. falso', 'sucesso vs. fracasso') em vez de graus de desenvolvimento.", domain: "deficit_dialetico", domainLabel: "Déficit Dialético", reverse: false },
            { id: 20, text: "Quando estou emocionalmente ativado(a), tomo decisões radicais e definitivas antes mesmo de esperar a tempestade passar e reavaliar as nuances.", domain: "deficit_dialetico", domainLabel: "Déficit Dialético", reverse: false }
        ],
        cutoffs: [
            {
                max: 35,
                label: "Flexibilidade Dialética Preservada e Boa Leitura de Nuances",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                summary: "Sustentação preservada do dlPFC para avaliações graduais, distinguindo desvios pontuais do valor global de projetos, vínculos e identidade."
            },
            {
                max: 52,
                label: "Oscilação Binária Situacional Sob Estresse ou Fadiga",
                badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-300",
                summary: "Em sobrecarga, há tendência a comprimir espectros em '8 ou 80' e desvalorizar processos inteiros após falhas parciais."
            },
            {
                max: 68,
                label: "Rigidez Dicotômica Elevada e Invalidação Global Frequente",
                badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
                summary: "Polarização cognitiva ativa: desvios pequenos contaminam o valor no dACC/OFC, dificultam a ambivalência afetiva e geram abandono prematuro."
            },
            {
                max: 80,
                label: "Polarização Binária Severa e Colapso dos Tons de Cinza",
                badgeClass: "bg-red-100 text-red-800 border-red-300",
                summary: "Funcionamento intensamente dicotômico entre perfeição e fracasso ou idealização e descarte. Recomenda-se psicoterapia estruturada (DBT, TCC, ACT e Terapia do Esquema)."
            }
        ],
        references: [
            "Aristóteles. (2001). <em>Ética a Nicômaco</em> (4ª ed.). Editora UnB.",
            "Arnsten, A. F. T. (2009). Stress signalling pathways that impair prefrontal cortex structure and function. <em>Nature Reviews Neuroscience</em>, 10(6), 410-422.",
            "Arnsten, A. F. T. (2015). Stress weakens prefrontal networks. <em>Nature Neuroscience</em>, 18(10), 1376-1385.",
            "Barrett, L. F. (2017). The theory of constructed emotion. <em>Social Cognitive and Affective Neuroscience</em>, 12(1), 1-23.",
            "Beauvoir, S. de. (2005). <em>Por uma Moral da Ambiguidade</em>. Nova Fronteira.",
            "Beck, A. T. et al. (1997). <em>Terapia Cognitiva da Depressão</em>. Artmed.",
            "Beck, J. S. (2013). <em>Terapia Cognitivo-Comportamental: Teoria e Prática</em> (2ª ed.). Artmed.",
            "Botvinick, M. M., Cohen, J. D., &amp; Carter, C. S. (2004). Conflict monitoring and anterior cingulate cortex. <em>Trends in Cognitive Sciences</em>, 8(12), 539-546.",
            "Friston, K. (2010). The free-energy principle: a unified brain theory? <em>Nature Reviews Neuroscience</em>, 11(2), 127-138.",
            "Hayes, S. C., Strosahl, K. D., &amp; Wilson, K. G. (2021). <em>Terapia de Aceitação e Compromisso</em> (2ª ed.). Artmed.",
            "Linehan, M. M. (2018). <em>Treinamento de Habilidades em DBT</em> (2ª ed.). Artmed.",
            "Miller, E. K., &amp; Cohen, J. D. (2001). An integrative theory of prefrontal cortex function. <em>Annual Review of Neuroscience</em>, 24, 167-202.",
            "Nietzsche, F. (2005). <em>Além do Bem e do Mal</em>. Companhia das Letras.",
            "Polivy, J., &amp; Herman, C. P. (1985). Dieting and binging: a causal analysis. <em>American Psychologist</em>, 40(2), 193-201.",
            "Young, J. E., Klosko, J. S., &amp; Weishaar, M. E. (2008). <em>Terapia do Esquema</em>. Artmed."
        ]
    },
    {
        id: "EMAH_FC",
        code: "T-76",
        shortTitle: "EMAH-FC (Adaptação Hedônica)",
        fullTitle: "Escala Multidimensional de Adaptação Hedônica, Insaciabilidade Dopaminérgica e Falácia da Chegada (EMAH-FC / T-76)",
        cardDescription: "20 itens (4 dimensões). Dissociação wanting–liking (Berridge/Schultz), falácia da chegada (Ben-Shahar/Gilbert), alostase oponente (Solomon & Corbit/Lembke) e presença eudaimônica (ACT/Frankl/Schopenhauer/Epicuro/Aristóteles).",
        category: "Regulação & Estresse",
        icon: "compass",
        accentColor: "teal",
        protocolPrefix: "DM-AHF-",
        instruction: "Leia cada afirmação abaixo e assinale o quanto ela reflete seu padrão ao <strong>perseguir metas, conquistar objetivos e vivenciar a satisfação após atingi-los</strong>.",
        options: [
            { value: 1, label: "Discordo Totalmente", desc: "Não reflete" },
            { value: 2, label: "Discordo Parcialmente", desc: "Pouco frequente" },
            { value: 3, label: "Concordo Parcialmente", desc: "Frequente" },
            { value: 4, label: "Concordo Totalmente", desc: "Reflete muito" }
        ],
        subscales: [
            {
                id: "wanting_vs_liking",
                label: "Dissociação Wanting–Liking e Escalada Dopaminérgica (Berridge / Schultz / NAcc)",
                desc: "Energia intensa na perseguição antecipatória da meta (VTA/NAcc) seguida de apagamento veloz da satisfação consumatória real.",
                color: "bg-teal-600"
            },
            {
                id: "falacia_chegada",
                label: "Falácia da Chegada e Desvalorização Pós-Conquista (Ben-Shahar / Gilbert & Wilson / OFC)",
                desc: "Crença de que uma linha de chegada futura trará paz definitiva, seguida de vazio pós-meta e rebaixamento do valor do já alcançado.",
                color: "bg-indigo-600"
            },
            {
                id: "alostase_oponente",
                label: "Alostase Oponente e Erosão do Contentamento Basal (Solomon & Corbit / Lembke / Brickman)",
                desc: "Tolerância crescente a conquistas e estímulos intensos, rebaixando a sensibilidade aos prazeres simples e cotidianos.",
                color: "bg-amber-600"
            },
            {
                id: "orientacao_valores",
                label: "Aprisionamento Instrumental e Déficit de Presença Eudaimônica (ACT / Frankl / Schopenhauer / Epicuro)",
                desc: "Subordinação do presente à utilidade futura, oscilação entre falta e tédio (Schopenhauer) e distanciamento de valores intrínsecos.",
                color: "bg-rose-600"
            }
        ],
        items: [
            { id: 1, text: "Sinto muito mais adrenalina e entusiasmo enquanto corro atrás de um objetivo do que depois de realmente conquistá-lo.", domain: "wanting_vs_liking", domainLabel: "Dissociação Wanting–Liking", reverse: false },
            { id: 2, text: "Mal concluo uma conquista difícil (um projeto, compra ou marco profissional), minha mente já começa a buscar o próximo alvo sem me deixar saborear o atual.", domain: "wanting_vs_liking", domainLabel: "Dissociação Wanting–Liking", reverse: false },
            { id: 3, text: "Coisas que eu desejava ardentemente há alguns meses ou anos hoje me parecem comuns, sem graça ou quase invisíveis no meu dia a dia.", domain: "wanting_vs_liking", domainLabel: "Dissociação Wanting–Liking", reverse: false },
            { id: 4, text: "Tenho dificuldade de sustentar prazer genuíno em rotinas estáveis; preciso de novidades frequentes ou metas mais altas para sentir que estou avançando.", domain: "wanting_vs_liking", domainLabel: "Dissociação Wanting–Liking", reverse: false },
            { id: 5, text: "Quando paro para celebrar um resultado importante, sinto um desconforto sutil ou uma pressa interna de voltar logo para a próxima pendência.", domain: "wanting_vs_liking", domainLabel: "Dissociação Wanting–Liking", reverse: false },

            { id: 6, text: "Costumo pensar com frequência: 'quando eu atingir tal patamar financeiro, título ou fase da vida, aí sim finalmente ficarei tranquilo(a) e feliz'.", domain: "falacia_chegada", domainLabel: "Falácia da Chegada", reverse: false },
            { id: 7, text: "Já vivi a sensação decepcionante de atingir algo pelo qual lutei durante anos e pensar logo em seguida: 'era só isso?'", domain: "falacia_chegada", domainLabel: "Falácia da Chegada", reverse: false },
            { id: 8, text: "Assim que cumpro uma exigência que antes parecia grandiosa, reclassifico mentalmente aquilo como 'nada demais' ou 'apenas o mínimo esperado'.", domain: "falacia_chegada", domainLabel: "Falácia da Chegada", reverse: false },
            { id: 9, text: "Adio constantemente meu descanso, lazer ou bem-estar atual sob a promessa de que 'depois que essa fase passar' eu vou aproveitar a vida.", domain: "falacia_chegada", domainLabel: "Falácia da Chegada", reverse: false },
            { id: 10, text: "Quando termino um grande ciclo sem ter outra meta engatilhada na sequência, sinto um vazio incômodo ou perda temporária de direção.", domain: "falacia_chegada", domainLabel: "Falácia da Chegada", reverse: false },

            { id: 11, text: "Percebo que preciso de conquistas, elogios ou estímulos cada vez mais fortes para experimentar o mesmo nível de satisfação que sentia antes com coisas simples.", domain: "alostase_oponente", domainLabel: "Alostase Oponente", reverse: false },
            { id: 12, text: "Depois de momentos de grande euforia, aplauso ou recompensa intensa, costumo experimentar nos dias seguintes uma queda de humor ou irritabilidade sem motivo aparente.", domain: "alostase_oponente", domainLabel: "Alostase Oponente", reverse: false },
            { id: 13, text: "Atividades cotidianas tranquilas (como uma conversa sem pressa, uma refeição calma ou uma caminhada) frequentemente me parecem monótonas ou insuficientes.", domain: "alostase_oponente", domainLabel: "Alostase Oponente", reverse: false },
            { id: 14, text: "Sempre que minha vida melhora em conforto ou condição material, em pouco tempo passo a enxergar apenas o que ainda falta no degrau seguinte.", domain: "alostase_oponente", domainLabel: "Alostase Oponente", reverse: false },
            { id: 15, text: "Mesmo tendo hoje condições que eu desejava intensamente no passado, raramente me sinto genuinamente saciado(a) ou em paz com o que já construí.", domain: "alostase_oponente", domainLabel: "Alostase Oponente", reverse: false },

            { id: 16, text: "Avalio quase todas as minhas atividades pela utilidade futura ou pelo retorno mensurável que trarão, tendo dificuldade de fazer algo apenas pelo valor de estar ali.", domain: "orientacao_valores", domainLabel: "Déficit Eudaimônico", reverse: false },
            { id: 17, text: "Minha rotina parece oscilar entre dois extremos cansativos: a ansiedade de querer muito algo que falta e o tédio rápido logo depois que consigo.", domain: "orientacao_valores", domainLabel: "Déficit Eudaimônico", reverse: false },
            { id: 18, text: "Escolho muitos dos meus projetos pelo prestígio, comparação ou aparência de sucesso, e não pelo significado profundo que têm para mim.", domain: "orientacao_valores", domainLabel: "Déficit Eudaimônico", reverse: false },
            { id: 19, text: "Se um projeto em que estou investindo não trouxesse nenhum prêmio externo visível, eu sentiria que todo o tempo dedicado ao caminho foi desperdiçado.", domain: "orientacao_valores", domainLabel: "Déficit Eudaimônico", reverse: false },
            { id: 20, text: "Tenho a sensação recorrente de estar apenas 'preparando o terreno' para começar a viver de verdade mais tarde, enquanto os meses passam depressa.", domain: "orientacao_valores", domainLabel: "Déficit Eudaimônico", reverse: false }
        ],
        cutoffs: [
            {
                max: 35,
                label: "Equilíbrio Eudaimônico e Boa Degustação Presente",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                summary: "Sintonia preservada entre querer e fruir: capacidade de perseguir objetivos relevantes saboreando etapas e prazeres cotidianos sem refém da chegada futura."
            },
            {
                max: 52,
                label: "Oscilação na Esteira Hedônica e Falácia da Chegada Moderada",
                badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-300",
                summary: "Sob pressão ou transição, há tendência a normalizar conquistas rapidamente no OFC e adiar calma para o próximo marco externo."
            },
            {
                max: 68,
                label: "Insaciabilidade Dopaminérgica Elevada e Desvalorização Pós-Conquista",
                badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
                summary: "Corrida hedônica ativa: o processo oponente rebaixa a linha de base de satisfação, exigindo metas maiores e reduzindo a fruição do presente."
            },
            {
                max: 80,
                label: "Aprisionamento Severo na Esteira Hedônica e Vazio Pós-Meta",
                badgeClass: "bg-red-100 text-red-800 border-red-300",
                summary: "Oscilação intensa no pêndulo entre carência e tédio pós-conquista. Recomenda-se psicoterapia estruturada (ACT, Logoterapia e Terapia do Esquema)."
            }
        ],
        references: [
            "Aristóteles. (2001). <em>Ética a Nicômaco</em> (4ª ed.). Editora UnB.",
            "Beck, J. S. (2013). <em>Terapia Cognitivo-Comportamental: Teoria e Prática</em> (2ª ed.). Artmed.",
            "Ben-Shahar, T. (2007). <em>Happier: Learn the Secrets to Daily Joy and Lasting Fulfillment</em>. McGraw-Hill.",
            "Berridge, K. C., &amp; Robinson, T. E. (2003). Parsing reward. <em>Trends in Neurosciences</em>, 26(9), 507-513.",
            "Berridge, K. C., &amp; Robinson, T. E. (2016). Liking, wanting, and the incentive-sensitization theory of addiction. <em>American Psychologist</em>, 71(8), 670-679.",
            "Brickman, P., &amp; Campbell, D. T. (1971). Hedonic relativism and planning the good society. In M. H. Appley (Ed.), <em>Adaptation-Level Theory</em> (pp. 287-302). Academic Press.",
            "Epicuro. (2002). <em>Carta sobre a Felicidade (a Meneceu)</em>. Editora UNESP.",
            "Frankl, V. E. (2008). <em>Em Busca de Sentido</em> (25ª ed.). Vozes / Sinodal.",
            "Gilbert, D. T., &amp; Wilson, T. D. (2007). Prospection: experiencing the future. <em>Science</em>, 317(5843), 1351-1354.",
            "Hayes, S. C., Strosahl, K. D., &amp; Wilson, K. G. (2021). <em>Terapia de Aceitação e Compromisso</em> (2ª ed.). Artmed.",
            "Lembke, A. (2022). <em>Nação Dopamina</em>. Vestígio.",
            "Lyubomirsky, S. (2011). Hedonic adaptation to positive and negative experiences. In S. Folkman (Ed.), <em>The Oxford Handbook of Stress, Health, and Coping</em> (pp. 200-224). Oxford University Press.",
            "Schopenhauer, A. (2005). <em>O Mundo Como Vontade e Como Representação</em>. Editora UNESP.",
            "Schultz, W., Dayan, P., &amp; Montague, P. R. (1997). A neural substrate of prediction and reward. <em>Science</em>, 275(5306), 1593-1599.",
            "Solomon, R. L., &amp; Corbit, J. D. (1974). An opponent-process theory of motivation. <em>Psychological Review</em>, 81(2), 119-145.",
            "Young, J. E., Klosko, J. S., &amp; Weishaar, M. E. (2008). <em>Terapia do Esquema</em>. Artmed."
        ]
    },
    {
        id: "EMIT_LM",
        code: "T-75",
        shortTitle: "EMIT-LM (Ilusão de Transparência)",
        fullTitle: "Escala Multidimensional de Ilusão de Transparência, Expectativa de Leitura Mental e Pedido Implícito (EMIT-LM / T-75)",
        cardDescription: "20 itens (4 dimensões). Ilusão de transparência e ancoragem egocêntrica (Gilovich/Epley/Keysar), expectativa de adivinhação (Gottman/Coan/Young), ressentimento tácito (Eisenberger/Beck) e inibição do pedido claro (Rosenberg/Wittgenstein/Gadamer/Buber).",
        category: "Apego & Vínculos",
        icon: "message-circle-question",
        accentColor: "teal",
        protocolPrefix: "DM-ITL-",
        instruction: "Leia cada afirmação abaixo e assinale o quanto ela reflete seu padrão ao esperar que <strong>parceiros, familiares ou colegas percebam o que você sente ou precisa</strong>.",
        options: [
            { value: 1, label: "Discordo Totalmente", desc: "Não reflete" },
            { value: 2, label: "Discordo Parcialmente", desc: "Pouco frequente" },
            { value: 3, label: "Concordo Parcialmente", desc: "Frequente" },
            { value: 4, label: "Concordo Totalmente", desc: "Reflete muito" }
        ],
        subscales: [
            {
                id: "ilusao_transparencia",
                label: "Ilusão de Transparência e Ancoragem Egocêntrica (Gilovich / Epley / Keysar)",
                desc: "Projeção da intensidade visceral interna (ínsula) para fora, presumindo que desconfortos e expectativas não ditos estão evidentes aos outros.",
                color: "bg-teal-600"
            },
            {
                id: "teste_amor_adivinhacao",
                label: "Expectativa de Adivinhação e Prova Silenciosa de Vínculo (Gottman / Coan / Young)",
                desc: "Crença romântica ou esquemática de que o afeto verdadeiro dispensa pedidos diretos e de que precisar explicar diminui o valor do cuidado.",
                color: "bg-indigo-600"
            },
            {
                id: "ressentimento_tacito",
                label: "Ressentimento Tácito e Dor Social da Invisibilidade (Eisenberger / Beck / dACC)",
                desc: "Interpretação da cegueira informacional do outro como rejeição deliberada, com acúmulo de mágoa silenciosa e cobrança tardia.",
                color: "bg-amber-600"
            },
            {
                id: "inibicao_pedido_claro",
                label: "Inibição do Pedido Explícito e Medo da Exposição Verbal (Rosenberg / Wittgenstein / Gadamer / Buber)",
                desc: "Evitação de formular necessidades em linguagem pública e objetiva por pavor de ouvir um 'não' direto ou parecer carente e vulnerável.",
                color: "bg-rose-600"
            }
        ],
        items: [
            { id: 1, text: "Quando estou magoado(a), irritado(a) ou exausto(a), presumo que isso esteja estampado no meu rosto ou no meu tom de voz a ponto de quem convive comigo perceber na hora.", domain: "ilusao_transparencia", domainLabel: "Ilusão de Transparência", reverse: false },
            { id: 2, text: "Costumo me surpreender quando alguém próximo diz que 'não fazia ideia' do quanto uma situação estava me incomodando, porque para mim parecia absolutamente óbvio.", domain: "ilusao_transparencia", domainLabel: "Ilusão de Transparência", reverse: false },
            { id: 3, text: "Ao falar por indiretas, silêncios curtos ou mensagens vagas, acredito que o interlocutor entendeu perfeitamente o recado nas entrelinhas.", domain: "ilusao_transparencia", domainLabel: "Ilusão de Transparência", reverse: false },
            { id: 4, text: "Quando alguém age sem considerar uma prioridade importante minha que eu nunca cheguei a combinar em voz alta, penso primeiro que a pessoa 'deveria ter percebido'.", domain: "ilusao_transparencia", domainLabel: "Ilusão de Transparência", reverse: false },
            { id: 5, text: "Tenho dificuldade de me colocar no lugar informacional do outro e lembrar que, sem pistas verbais explícitas, minha mente é praticamente opaca para quem está de fora.", domain: "ilusao_transparencia", domainLabel: "Ilusão de Transparência", reverse: false },

            { id: 6, text: "Penso com frequência que 'se eu precisar pedir ajuda, carinho ou atenção, já perdeu a graça ou deixou de ser espontâneo'.", domain: "teste_amor_adivinhacao", domainLabel: "Expectativa de Adivinhação", reverse: false },
            { id: 7, text: "Em vez de dizer o que espero em uma data, conflito ou dia difícil, fico em silêncio observando se o outro 'passa no teste' e se antecipa por conta própria.", domain: "teste_amor_adivinhacao", domainLabel: "Expectativa de Adivinhação", reverse: false },
            { id: 8, text: "Para mim, se uma pessoa realmente se importa com o vínculo, ela naturalmente nota pequenas mudanças no meu humor sem que eu precise traduzir.", domain: "teste_amor_adivinhacao", domainLabel: "Expectativa de Adivinhação", reverse: false },
            { id: 9, text: "Quando respondo 'está tudo bem' com o rosto fechado, espero secretamente que a pessoa insista e investigue o que está acontecendo.", domain: "teste_amor_adivinhacao", domainLabel: "Expectativa de Adivinhação", reverse: false },
            { id: 10, text: "Mesmo quando alguém atende a um pedido meu depois que eu falei, sinto certa decepção por achar que só aconteceu porque eu tive de 'ensinar o óbvio'.", domain: "teste_amor_adivinhacao", domainLabel: "Expectativa de Adivinhação", reverse: false },

            { id: 11, text: "Quando o outro não percebe sozinho que preciso de apoio, concluo rapidamente que não sou prioridade ou que meus sentimentos não importam para ele(a).", domain: "ressentimento_tacito", domainLabel: "Ressentimento Tácito", reverse: false },
            { id: 12, text: "Costumo acumular frustrações não ditas ao longo de dias ou semanas até explodir de repente ou me distanciar com frieza, deixando o outro sem entender a origem.", domain: "ressentimento_tacito", domainLabel: "Ressentimento Tácito", reverse: false },
            { id: 13, text: "Sinto uma dor emocional aguda de invisibilidade quando me esforço para atender às necessidades implícitas dos outros, mas ninguém lê as minhas sem que eu fale.", domain: "ressentimento_tacito", domainLabel: "Ressentimento Tácito", reverse: false },
            { id: 14, text: "Quando estou ressentido(a) por algo não explicitado, passo a tratar a outra pessoa de modo seco ou irônico para que ela 'sinta' que fez algo errado.", domain: "ressentimento_tacito", domainLabel: "Ressentimento Tácito", reverse: false },
            { id: 15, text: "Mesmo em conflitos de trabalho ou amizade, frequentemente espero que a outra parte 'reconheça por consciência' um erro que nunca foi conversado claramente entre nós.", domain: "ressentimento_tacito", domainLabel: "Ressentimento Tácito", reverse: false },

            { id: 16, text: "Sinto um aperto no estômago ou vergonha só de pensar em dizer com todas as letras: 'eu preciso da sua ajuda nisso' ou 'me senti ferido(a) com aquela fala'.", domain: "inibicao_pedido_claro", domainLabel: "Inibição do Pedido Claro", reverse: false },
            { id: 17, text: "Prefiro suportar um incômodo sozinho(a) e me ressentir depois do que correr o risco de fazer um pedido direto e ouvir um 'não'.", domain: "inibicao_pedido_claro", domainLabel: "Inibição do Pedido Claro", reverse: false },
            { id: 18, text: "Quando finalmente tento expressar o que me incomoda, costumo começar pela acusação ('você nunca...') em vez de nomear o fato e o meu pedido concreto.", domain: "inibicao_pedido_claro", domainLabel: "Inibição do Pedido Claro", reverse: false },
            { id: 19, text: "Tenho a sensação de que explicitar minhas necessidades e limites me torna 'carente', 'exigente' ou 'incômodo(a)' aos olhos dos outros.", domain: "inibicao_pedido_claro", domainLabel: "Inibição do Pedido Claro", reverse: false },
            { id: 20, text: "Muitas brigas ou afastamentos na minha vida acontecem porque demorei tempo demais acreditando que a outra pessoa acabaria entendendo meus sinais sem eu precisar falar.", domain: "inibicao_pedido_claro", domainLabel: "Inibição do Pedido Claro", reverse: false }
        ],
        cutoffs: [
            {
                max: 35,
                label: "Clareza Dialógica e Baixa Ilusão de Transparência",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                summary: "Ajuste preservado da rTPJ/vmPFC: boa compreensão da opacidade entre mentes e disposição para traduzir necessidades e limites em pedidos verbais claros."
            },
            {
                max: 52,
                label: "Oscilação Tácita / Expectativa Moderada de Leitura Mental",
                badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-300",
                summary: "Sob fadiga ou em vínculos íntimos, a ancoragem egocêntrica ganha força e gera expectativa de compreensão por pistas sutis antes da verbalização."
            },
            {
                max: 68,
                label: "Ressentimento Tácito Elevado e Ilusão de Transparência Ativa",
                badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
                summary: "Padrão frequente de testes silenciosos de vínculo e leitura da cegueira informacional do outro como rejeição no dACC, acumulando mágoa não verbalizada."
            },
            {
                max: 80,
                label: "Clausura Tácita Severa e Ciclo Crônico de Adivinhação Frustrada",
                badgeClass: "bg-red-100 text-red-800 border-red-300",
                summary: "Inibição acentuada do pedido direto com cobrança silenciosa crônica. Recomenda-se psicoterapia estruturada (Terapia do Esquema, TCC e Comunicação Não-Violenta)."
            }
        ],
        references: [
            "Beck, J. S. (2013). <em>Terapia Cognitivo-Comportamental: Teoria e Prática</em> (2ª ed.). Artmed.",
            "Buber, M. (2001). <em>Eu e Tu</em> (10ª ed.). Centauro.",
            "Coan, J. A. (2011). The social regulation of emotion. In J. Decety &amp; J. T. Cacioppo (Eds.), <em>The Oxford Handbook of Social Neuroscience</em> (pp. 614-623). Oxford University Press.",
            "Eisenberger, N. I., Lieberman, M. D., &amp; Williams, K. D. (2003). Does rejection hurt? An fMRI study of social exclusion. <em>Science</em>, 302(5643), 290-292.",
            "Epley, N., et al. (2004). Perspective taking as egocentric anchoring and adjustment. <em>Journal of Personality and Social Psychology</em>, 87(3), 327-339.",
            "Gadamer, H.-G. (1999). <em>Verdade e Método</em>. Vozes.",
            "Gilovich, T., Savitsky, K., &amp; Medvec, V. H. (1998). The illusion of transparency. <em>Journal of Personality and Social Psychology</em>, 75(2), 332-346.",
            "Gottman, J. M., &amp; Silver, N. (2015). <em>Sete Princípios para o Casamento Dar Certo</em>. Objetiva.",
            "Keysar, B., et al. (2000). Taking perspective in conversation. <em>Psychological Science</em>, 11(1), 32-38.",
            "Rosenberg, M. B. (2006). <em>Comunicação Não-Violenta</em>. Ágora.",
            "Wittgenstein, L. (1999). <em>Investigações Filosóficas</em>. Nova Cultural.",
            "Young, J. E., Klosko, J. S., &amp; Weishaar, M. E. (2008). <em>Terapia do Esquema</em>. Artmed."
        ]
    },
    {
        id: "EMDE_RC",
        code: "T-74",
        shortTitle: "EMDE-RC (Defensividade & Crítica)",
        fullTitle: "Escala Multidimensional de Defensividade do Ego, Reatividade à Crítica e Fusão Identitária (EMDE-RC / T-74)",
        cardDescription: "20 itens (4 dimensões). Alarme corticolímbico e dor social (Kaplan/Eisenberger/Arnsten), raciocínio motivado (Westen/Schopenhauer), colapso da mentalização (Bateman & Fonagy/Young) e fusão com o eu-conceito (Hayes/Sócrates/Epicteto/Nietzsche).",
        category: "Regulação & Estresse",
        icon: "shield-alert",
        accentColor: "teal",
        protocolPrefix: "DM-DER-",
        instruction: "Leia cada afirmação abaixo e assinale o quanto ela reflete seu padrão diante de <strong>críticas, apontamentos ou discordâncias</strong>.",
        options: [
            { value: 1, label: "Discordo Totalmente", desc: "Não reflete" },
            { value: 2, label: "Discordo Parcialmente", desc: "Pouco frequente" },
            { value: 3, label: "Concordo Parcialmente", desc: "Frequente" },
            { value: 4, label: "Concordo Totalmente", desc: "Reflete muito" }
        ],
        subscales: [
            {
                id: "alarme_dor_social",
                label: "Alarme Corticolímbico e Dor Social da Discordância (Kaplan / Eisenberger / Arnsten)",
                desc: "Ativação somática imediata, descarga de alarme na amígdala/dACC e desligamento temporário da escuta analítica (dlPFC) diante de contradições.",
                color: "bg-teal-600"
            },
            {
                id: "raciocinio_motivado",
                label: "Raciocínio Motivado e Blindagem do Amor-Próprio (Westen / Schopenhauer)",
                desc: "Busca imediata de justificativas que absolvam o ego, contra-ataque erístico e inversão de foco para vencer o debate em vez de apurar o fato.",
                color: "bg-indigo-600"
            },
            {
                id: "colapso_mentalizacao",
                label: "Colapso da Mentalização e Esquema de Defectividade (Bateman & Fonagy / Young)",
                desc: "Confusão entre crítica a um comportamento específico e condenação global da própria pessoa, com acionamento de vergonha ou retirada punitiva.",
                color: "bg-amber-600"
            },
            {
                id: "fusao_identitaria",
                label: "Fusão com o Eu-Conceito e Aversão à Refutação (Hayes / Platão / Epicteto / Nietzsche)",
                desc: "Identificação rígida com o papel de quem 'precisa estar certo' e recusa em tratar a refutação como libertação de um equívoco.",
                color: "bg-rose-600"
            }
        ],
        items: [
            { id: 1, text: "Quando alguém aponta uma falha em algo que fiz ou defendi, meu corpo reage em segundos com tensão no peito, calor no rosto ou aperto na mandíbula antes mesmo de eu terminar de ouvir.", domain: "alarme_dor_social", domainLabel: "Alarme Corticolímbico", reverse: false },
            { id: 2, text: "Diante de uma crítica inesperada, sinto minha mente acelerar ou embaralhar e perco temporariamente a clareza para avaliar se o argumento tem fundamento.", domain: "alarme_dor_social", domainLabel: "Alarme Corticolímbico", reverse: false },
            { id: 3, text: "Mesmo quando uma observação é feita em tom educado, experimento um desconforto físico parecido com o de estar sendo atacado(a) ou rebaixado(a).", domain: "alarme_dor_social", domainLabel: "Alarme Corticolímbico", reverse: false },
            { id: 4, text: "Sinto um impulso quase automático de interromper ou responder na hora para estancar a sensação incômoda de estar sendo contestado(a).", domain: "alarme_dor_social", domainLabel: "Alarme Corticolímbico", reverse: false },
            { id: 5, text: "Após uma conversa em que fui contrariado(a), levo horas com o corpo em estado de alerta repassando respostas que gostaria de ter dado.", domain: "alarme_dor_social", domainLabel: "Alarme Corticolímbico", reverse: false },

            { id: 6, text: "Quando alguém aponta um erro meu, minha primeira reação mental é procurar rapidamente uma justificativa externa ou um defeito semelhante na outra pessoa.", domain: "raciocinio_motivado", domainLabel: "Raciocínio Motivado", reverse: false },
            { id: 7, text: "Em uma discussão tensa, percebo que passo a defender minha posição muito mais para não sair por baixo do que por convicção de que ela esteja certa.", domain: "raciocinio_motivado", domainLabel: "Raciocínio Motivado", reverse: false },
            { id: 8, text: "Costumo desqualificar o tom, a intenção ou a autoridade de quem me critica para não ter de examinar o conteúdo do que foi dito.", domain: "raciocinio_motivado", domainLabel: "Raciocínio Motivado", reverse: false },
            { id: 9, text: "Tenho grande dificuldade de dizer simplesmente 'eu me enganei nisso' sem acrescentar um longo 'mas' para salvar minha imagem.", domain: "raciocinio_motivado", domainLabel: "Raciocínio Motivado", reverse: false },
            { id: 10, text: "Quando encontro um argumento que isenta minha responsabilidade em um conflito, sinto um alívio tão forte que paro de investigar minha própria parcela.", domain: "raciocinio_motivado", domainLabel: "Raciocínio Motivado", reverse: false },

            { id: 11, text: "Quando alguém critica uma atitude pontual minha, traduzo internamente como se a pessoa estivesse dizendo que sou falho(a), incompetente ou inadequado(a) como ser humano.", domain: "colapso_mentalizacao", domainLabel: "Colapso da Mentalização", reverse: false },
            { id: 12, text: "Sob feedback difícil, perco a capacidade de imaginar a perspectiva legítima do outro e passo a enxergá-lo apenas como alguém hostil que quer me diminuir.", domain: "colapso_mentalizacao", domainLabel: "Colapso da Mentalização", reverse: false },
            { id: 13, text: "Quando um erro meu fica exposto, sinto uma vergonha tão intensa que oscilo entre atacar para me proteger ou me fechar em silêncio frio e distante.", domain: "colapso_mentalizacao", domainLabel: "Colapso da Mentalização", reverse: false },
            { id: 14, text: "Pessoas próximas já me disseram que evitam trazer certos incômodos para mim porque têm medo da minha reação explosiva ou fechada.", domain: "colapso_mentalizacao", domainLabel: "Colapso da Mentalização", reverse: false },
            { id: 15, text: "Se recebo nove elogios e um único apontamento de melhoria, é o apontamento negativo que ocupa quase toda a minha mente e define meu valor no dia.", domain: "colapso_mentalizacao", domainLabel: "Colapso da Mentalização", reverse: false },

            { id: 16, text: "Sinto que minhas opiniões, acertos e certezas fazem parte de quem eu sou, de modo que abandoná-los parece uma perda de autoridade ou identidade.", domain: "fusao_identitaria", domainLabel: "Fusão Identitária", reverse: false },
            { id: 17, text: "Prefiro cercar-me de pessoas que confirmem minhas leituras e escolhas do que conviver de perto com interlocutores que me confrontem com franqueza.", domain: "fusao_identitaria", domainLabel: "Fusão Identitária", reverse: false },
            { id: 18, text: "Raras vezes faço perguntas genuínas de esclarecimento quando discordo de alguém; em geral, já começo a montar meu contra-argumento enquanto o outro fala.", domain: "fusao_identitaria", domainLabel: "Fusão Identitária", reverse: false },
            { id: 19, text: "Tenho dificuldade de agradecer ou reconhecer sinceramente quando alguém me corrige de uma ideia equivocada que eu sustentava com força.", domain: "fusao_identitaria", domainLabel: "Fusão Identitária", reverse: false },
            { id: 20, text: "Sinto que a opinião crítica de terceiros tem poder imediato para roubar minha paz interior por vários dias, mesmo quando sei racionalmente que não define meu valor.", domain: "fusao_identitaria", domainLabel: "Fusão Identitária", reverse: false }
        ],
        cutoffs: [
            {
                max: 35,
                label: "Soberania Dialógica e Abertura Lúcida ao Feedback",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                summary: "Capacidade preservada de separar ideias ou condutas pontuais do valor pessoal global, mantendo mentalização e controle do dlPFC sob discordância."
            },
            {
                max: 52,
                label: "Defensividade Moderada / Alerta Seletivo Diante da Crítica",
                badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-300",
                summary: "Ativação pontual de dor social no dACC e busca de justificativas rápidas em temas sensíveis ou sob fadiga, passível de regulação com pausa breve."
            },
            {
                max: 68,
                label: "Reatividade Elevada à Crítica e Raciocínio Motivado Defensivo",
                badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
                summary: "Padrão consistente de sequestro corticolímbico: apontamentos pontuais disparam sensação de ataque pessoal, colapso da mentalização e necessidade de vencer o debate."
            },
            {
                max: 80,
                label: "Blindagem Severa do Ego e Colapso Dialógico Sob Contradição",
                badgeClass: "bg-red-100 text-red-800 border-red-300",
                summary: "Ciclo intenso de fusão identitária e equivalência psíquica sob crítica. Recomenda-se psicoterapia estruturada (MBT/Mentalização, Terapia do Esquema e ACT)."
            }
        ],
        references: [
            "Arnsten, A. F. T. (2009). Stress signalling pathways that impair prefrontal cortex structure and function. <em>Nature Reviews Neuroscience</em>, 10(6), 410-422.",
            "Bateman, A., & Fonagy, P. (2016). <em>Mentalization-Based Treatment for Personality Disorders: A Practical Guide</em>. Oxford University Press.",
            "Eisenberger, N. I., Lieberman, M. D., & Williams, K. D. (2003). Does rejection hurt? An fMRI study of social exclusion. <em>Science</em>, 302(5643), 290-292.",
            "Epicteto. (2012). <em>O Manual de Epicteto (Encheirídion)</em>. Editora UFS.",
            "Hayes, S. C., Strosahl, K. D., & Wilson, K. G. (2012). <em>Acceptance and Commitment Therapy</em> (2nd ed.). Guilford Press.",
            "Kaplan, J. T., Gimbel, S. I., & Harris, S. (2016). Neural correlates of maintaining one's political beliefs in the face of counterevidence. <em>Scientific Reports</em>, 6, 39589.",
            "Nietzsche, F. (2008). <em>Ecce Homo: Como Alguém Se Torna O Que É</em>. Companhia das Letras.",
            "Platão. (2006). <em>Górgias</em>. Edições 70.",
            "Schopenhauer, A. (1997). <em>Como Vencer Um Debate Sem Precisar Ter Razão</em>. Topbooks.",
            "Westen, D., et al. (2006). Neural bases of motivated reasoning. <em>Journal of Cognitive Neuroscience</em>, 18(11), 1947-1958.",
            "Young, J. E., Klosko, J. S., & Weishaar, M. E. (2008). <em>Terapia do Esquema</em>. Artmed."
        ]
    },
    {
        id: "EMAC_SQ",
        code: "T-73",
        shortTitle: "EMAC-SQ (Apego ao Conhecido)",
        fullTitle: "Escala Multidimensional de Apego ao Conhecido, Viés do Status Quo e Inércia de Mudança (EMAC-SQ / T-73)",
        cardDescription: "20 itens (4 dimensões). Homeostase preditiva (Friston/Barrett), inércia estriatal e custos irrecuperáveis (Graybiel/Kahneman), homeostase sistêmica e esquemas (Bowen/Young) e vertigem da liberdade (Kierkegaard/Nietzsche/Sartre).",
        category: "Regulação & Estresse",
        icon: "compass",
        accentColor: "teal",
        protocolPrefix: "DM-ACS-",
        instruction: "Leia cada afirmação abaixo e assinale o quanto ela reflete seu padrão diante de <strong>mudanças importantes e encerramento de ciclos</strong>.",
        options: [
            { value: 1, label: "Discordo Totalmente", desc: "Não reflete" },
            { value: 2, label: "Discordo Parcialmente", desc: "Pouco frequente" },
            { value: 3, label: "Concordo Parcialmente", desc: "Frequente" },
            { value: 4, label: "Concordo Totalmente", desc: "Reflete muito" }
        ],
        subscales: [
            {
                id: "homeostase_preditiva",
                label: "Homeostase Preditiva e Alarme de Erro de Predição (Friston / Barrett / Ínsula–dACC)",
                desc: "Preferência por cenários desgastantes, porém mapeados, para evitar o custo metabólico e a incerteza da mudança.",
                color: "bg-teal-600"
            },
            {
                id: "inercia_estriatal_perda",
                label: "Inércia Estriatal, Aversão à Perda e Custos Irrecuperáveis (Graybiel / Kahneman & Tversky)",
                desc: "Automação comportamental nos gânglios da base e peso desproporcional das perdas e do tempo já investido.",
                color: "bg-indigo-600"
            },
            {
                id: "esquemas_permanencia",
                label: "Homeostase Sistêmica e Esquemas de Permanência (Bowen / Young / Hayes)",
                desc: "Fidelidade a papéis antigos, esquemas de negativismo ou vulnerabilidade ao dano e intolerância ao desconforto da travessia.",
                color: "bg-amber-600"
            },
            {
                id: "vertigem_liberdade",
                label: "Vertigem da Liberdade e Refúgio na Repetição (Kierkegaard / Nietzsche / Sartre)",
                desc: "Angústia diante da abertura das possibilidades e proteção defensiva na inércia do 'sempre foi assim'.",
                color: "bg-rose-600"
            }
        ],
        items: [
            { id: 1, text: "Mesmo sabendo que uma situação atual me desgasta profundamente, sinto certo alívio estranho porque já sei exatamente como ela funciona e o que esperar amanhã.", domain: "homeostase_preditiva", domainLabel: "Homeostase Preditiva", reverse: false },
            { id: 2, text: "Quando imagino começar algo totalmente novo sem garantias prévias, meu corpo reage com cansaço antecipado ou aperto no peito antes mesmo de eu tentar.", domain: "homeostase_preditiva", domainLabel: "Homeostase Preditiva", reverse: false },
            { id: 3, text: "Costumo permanecer mais tempo do que gostaria em ambientes ou rotinas insuficientes simplesmente porque 'já aprendi a lidar com o incômodo daqui'.", domain: "homeostase_preditiva", domainLabel: "Homeostase Preditiva", reverse: false },
            { id: 4, text: "A falta de um roteiro previsível para os próximos meses me assusta mais do que a certeza de continuar enfrentando problemas já conhecidos.", domain: "homeostase_preditiva", domainLabel: "Homeostase Preditiva", reverse: false },
            { id: 5, text: "Quando uma mudança positiva começa a exigir que eu abandone velhos hábitos e improvise respostas inéditas, sinto um impulso forte de recuar para o padrão antigo.", domain: "homeostase_preditiva", domainLabel: "Homeostase Preditiva", reverse: false },

            { id: 6, text: "Penso com frequência 'já investi tempo, energia ou anos demais nisso para simplesmente encerrar e recomeçar do zero'.", domain: "inercia_estriatal_perda", domainLabel: "Inércia Estriatal & Perda", reverse: false },
            { id: 7, text: "Na hora de decidir uma transição importante, foco muito mais no que posso perder imediatamente do que no desgaste contínuo de ficar onde estou.", domain: "inercia_estriatal_perda", domainLabel: "Inércia Estriatal & Perda", reverse: false },
            { id: 8, text: "Percebo que sigo repetindo rotinas, respostas automáticas ou compromissos quase sem pensar, mesmo depois de concluir que eles já não fazem sentido para mim.", domain: "inercia_estriatal_perda", domainLabel: "Inércia Estriatal & Perda", reverse: false },
            { id: 9, text: "Costumo adiar decisões de ruptura esperando um 'momento perfeito e sem perdas', enquanto os meses passam sem alteração prática.", domain: "inercia_estriatal_perda", domainLabel: "Inércia Estriatal & Perda", reverse: false },
            { id: 10, text: "Mesmo diante de uma porta de saída concreta e viável, sinto que a minha rotina atual exerce uma gravidade silenciosa que me puxa de volta.", domain: "inercia_estriatal_perda", domainLabel: "Inércia Estriatal & Perda", reverse: false },

            { id: 11, text: "Quando penso em mudar radicalmente de rumo, surge uma voz interna dizendo que 'quem tenta mudar demais acaba perdendo o pouco que tem'.", domain: "esquemas_permanencia", domainLabel: "Homeostase & Esquemas", reverse: false },
            { id: 12, text: "Sinto receio de que, se eu romper com o papel que sempre ocupei nas minhas relações ou no trabalho, as pessoas ao redor se sintam traídas ou me rejeitem.", domain: "esquemas_permanencia", domainLabel: "Homeostase & Esquemas", reverse: false },
            { id: 13, text: "Duvido silenciosamente da minha própria capacidade de me virar e me reerguer caso uma mudança importante dê errado no meio do caminho.", domain: "esquemas_permanencia", domainLabel: "Homeostase & Esquemas", reverse: false },
            { id: 14, text: "Quando sinto a ansiedade e a confusão típicas do começo de uma mudança, interpreto esse desconforto como um aviso de que devo voltar atrás.", domain: "esquemas_permanencia", domainLabel: "Homeostase & Esquemas", reverse: false },
            { id: 15, text: "Prefiro me adaptar e encolher minhas expectativas dentro de uma estrutura conhecida do que atravessar um período de conflito ou instabilidade externa.", domain: "esquemas_permanencia", domainLabel: "Homeostase & Esquemas", reverse: false },

            { id: 16, text: "Quando me vejo inteiramente livre para escolher um novo rumo de vida, sinto mais vertigem e paralisia do que entusiasmo.", domain: "vertigem_liberdade", domainLabel: "Vertigem da Liberdade", reverse: false },
            { id: 17, text: "Digo a mim mesmo(a) que 'não tenho escolha' ou que 'as circunstâncias não deixam' para não ter de encarar o peso da responsabilidade de mudar.", domain: "vertigem_liberdade", domainLabel: "Vertigem da Liberdade", reverse: false },
            { id: 18, text: "Tenho medo de perder quem eu penso que sou caso abandone papéis, histórias ou dores antigas que sempre definiram minha identidade.", domain: "vertigem_liberdade", domainLabel: "Vertigem da Liberdade", reverse: false },
            { id: 19, text: "Acabo me queixando com frequência do mesmo cenário ano após ano, mas raramente executo uma ruptura prática que altere a estrutura do problema.", domain: "vertigem_liberdade", domainLabel: "Vertigem da Liberdade", reverse: false },
            { id: 20, text: "Sinto que construí uma espécie de abrigo dentro de um desconforto antigo — sei que não é bom para mim, mas parece o único território onde sei caminhar no escuro.", domain: "vertigem_liberdade", domainLabel: "Vertigem da Liberdade", reverse: false }
        ],
        cutoffs: [
            {
                max: 35,
                label: "Flexibilidade Executiva e Abertura Sustentável à Transformação",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                summary: "Boa tolerância ao erro de predição inicial e capacidade de encerrar ciclos esgotados sem aprisionamento severo pelo viés do status quo ou custos irrecuperáveis."
            },
            {
                max: 52,
                label: "Apego Moderado ao Conhecido / Tensão Entre Segurança e Mudança",
                badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-300",
                summary: "Oscilação entre o desgaste da permanência e o receio metabólico da transição, com ativação pontual da falácia dos custos irrecuperáveis."
            },
            {
                max: 68,
                label: "Inércia Elevada por Status Quo e Homeostase Defensiva",
                badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
                summary: "Padrão consistente de permanência em cenários desgastantes: a aversão à perda e o piloto automático estriatal superam a evidência de esgotamento."
            },
            {
                max: 80,
                label: "Aprisionamento Severo ao Sofrimento Familiar e Paralisia de Travessia",
                badgeClass: "bg-red-100 text-red-800 border-red-300",
                summary: "Ciclo intenso de inércia preditiva e vertigem da liberdade. Recomenda-se psicoterapia estruturada (ACT, Terapia do Esquema e Reabilitação Executiva)."
            }
        ],
        references: [
            "Barrett, L. F. (2017). <em>How Emotions Are Made</em>. Houghton Mifflin Harcourt.",
            "Bowen, M. (1978). <em>Family Therapy in Clinical Practice</em>. Jason Aronson.",
            "Friston, K. (2010). The free-energy principle: a unified brain theory? <em>Nature Reviews Neuroscience</em>, 11(2), 127-138.",
            "Graybiel, A. M. (2008). Habits, rituals, and the evaluative brain. <em>Annual Review of Neuroscience</em>, 31, 359-387.",
            "Hayes, S. C., Strosahl, K. D., & Wilson, K. G. (2012). <em>Acceptance and Commitment Therapy</em> (2nd ed.). Guilford Press.",
            "Kahneman, D., & Tversky, A. (1979). Prospect theory: an analysis of decision under risk. <em>Econometrica</em>, 47(2), 263-291.",
            "Kierkegaard, S. (2010). <em>O Conceito de Angústia</em>. Vozes.",
            "Nietzsche, F. (2011). <em>Assim Falou Zaratustra</em>. Companhia das Letras.",
            "Samuelson, W., & Zeckhauser, R. (1988). Status quo bias in decision making. <em>Journal of Risk and Uncertainty</em>, 1(1), 7-59.",
            "Sartre, J.-P. (2015). <em>O Ser e o Nada</em> (24ª ed.). Vozes.",
            "Yin, H. H., & Knowlton, B. J. (2006). The role of the basal ganglia in habit formation. <em>Nature Reviews Neuroscience</em>, 7(6), 464-476.",
            "Young, J. E., Klosko, J. S., & Weishaar, M. E. (2008). <em>Terapia do Esquema</em>. Artmed."
        ]
    },
    {
        id: "EMAA_MI",
        code: "T-72",
        shortTitle: "EMAA-MI (Ambivalência & Intimidade)",
        fullTitle: "Escala Multidimensional de Ambivalência Afetiva, Conflito Aproximação–Evitação e Medo da Intimidade (EMAA-MI / T-72)",
        cardDescription: "20 itens (4 dimensões). Oscilação aproximação–recuo (Main & Hesse; Estriado–BNST), desativação e hipercrítica (Mikulincer & Shaver; BIS/dACC), alarme à vulnerabilidade (Young; Schore) e blindagem Eu-Isso (Buber; Schopenhauer; Beauvoir).",
        category: "Apego & Vínculos",
        icon: "git-branch",
        accentColor: "teal",
        protocolPrefix: "DM-AAI-",
        instruction: "Leia cada afirmação abaixo e assinale o quanto ela reflete seu padrão nos <strong>vínculos afetivos e relacionamentos próximos</strong>.",
        options: [
            { value: 1, label: "Discordo Totalmente", desc: "Não reflete" },
            { value: 2, label: "Discordo Parcialmente", desc: "Pouco frequente" },
            { value: 3, label: "Concordo Parcialmente", desc: "Frequente" },
            { value: 4, label: "Concordo Totalmente", desc: "Reflete muito" }
        ],
        subscales: [
            {
                id: "oscilacao_puxa_empurra",
                label: "Oscilação Aproximação–Recuo e Pavor da Entrega (Main & Hesse / Estriado–BNST)",
                desc: "Alternância entre anseio de conexão na distância e impulso súbito de fuga quando a intimidade se concretiza.",
                color: "bg-teal-600"
            },
            {
                id: "desativacao_sabotagem",
                label: "Estratégias de Desativação e Sabotagem por Hipercrítica (Mikulincer & Shaver / BIS)",
                desc: "Ampliação de falhas menores do outro, racionalização do afastamento e dúvida ruminativa no Sistema BIS/dACC.",
                color: "bg-indigo-600"
            },
            {
                id: "alarme_vulnerabilidade",
                label: "Alarme à Vulnerabilidade e Esquema de Desconfiança (Young / Amígdala–Ínsula)",
                desc: "Associação implícita entre exposição afetiva e risco de invasão, traição ou abandono catastrófico.",
                color: "bg-amber-600"
            },
            {
                id: "recusa_reciprocidade",
                label: "Blindagem Eu-Isso e Medo da Ambiguidade Relacional (Buber / Schopenhauer / Beauvoir)",
                desc: "Manutenção de controle unilateral à distância, desaparecimento silencioso e recusa do risco do encontro Eu-Tu.",
                color: "bg-rose-600"
            }
        ],
        items: [
            { id: 1, text: "Desejo profundamente viver uma conexão afetiva próxima, mas, quando alguém disponível começa a se aproximar de verdade, sinto uma vontade súbita de recuar.", domain: "oscilacao_puxa_empurra", domainLabel: "Oscilação Aproximação–Recuo", reverse: false },
            { id: 2, text: "Logo após momentos de grande sintonia, conversa íntima ou carinho genuíno, costumo sentir uma necessidade inexplicável de me fechar ou criar distância emocional.", domain: "oscilacao_puxa_empurra", domainLabel: "Oscilação Aproximação–Recuo", reverse: false },
            { id: 3, text: "Sinto-me paradoxalmente mais seguro(a) desejando quem está distante ou emocionalmente indisponível do que sustentando uma relação estável no dia a dia.", domain: "oscilacao_puxa_empurra", domainLabel: "Oscilação Aproximação–Recuo", reverse: false },
            { id: 4, text: "Oscilo rapidamente entre sentir medo de perder a pessoa importante e sentir uma sensação física de sufocamento quando ela demonstra querer ficar por perto.", domain: "oscilacao_puxa_empurra", domainLabel: "Oscilação Aproximação–Recuo", reverse: false },
            { id: 5, text: "Quando percebo que um vínculo está ficando sério ou previsível demais, uma inquietação silenciosa me faz cogitar terminar antes que algo dê errado.", domain: "oscilacao_puxa_empurra", domainLabel: "Oscilação Aproximação–Recuo", reverse: false },

            { id: 6, text: "Quando alguém passa a gostar genuinamente de mim, começo a notar com lupa pequenos defeitos físicos, hábitos ou falas dessa pessoa que antes não me incomodavam.", domain: "desativacao_sabotagem", domainLabel: "Desativação & Hipercrítica", reverse: false },
            { id: 7, text: "Costumo construir argumentos racionais impecáveis para me convencer de que 'não vai dar certo' sempre que começo a me envolver emocionalmente demais.", domain: "desativacao_sabotagem", domainLabel: "Desativação & Hipercrítica", reverse: false },
            { id: 8, text: "Fico preso(a) em dúvidas intermináveis sobre os sentimentos reais da relação — analisando se devo ficar ou ir embora — até esgotar minha própria energia.", domain: "desativacao_sabotagem", domainLabel: "Desativação & Hipercrítica", reverse: false },
            { id: 9, text: "Em momentos de aproximação, posso reagir com frieza, ironia ou silêncio abrupto para 'testar' ou restabelecer imediatamente uma margem de segurança.", domain: "desativacao_sabotagem", domainLabel: "Desativação & Hipercrítica", reverse: false },
            { id: 10, text: "Quando sinto que comecei a precisar emocionalmente de alguém, tendo a minimizar a importância daquela pessoa dentro da minha própria cabeça para recuperar o controle.", domain: "desativacao_sabotagem", domainLabel: "Desativação & Hipercrítica", reverse: false },

            { id: 11, text: "Para mim, mostrar fragilidade ou admitir que sinto falta de alguém desperta uma sensação visceral de estar desarmado(a) e em risco.", domain: "alarme_vulnerabilidade", domainLabel: "Alarme à Vulnerabilidade", reverse: false },
            { id: 12, text: "Carrego uma desconfiança automática de que, se alguém conhecer minhas partes mais vulneráveis sem filtros, acabará usando isso contra mim ou perdendo o interesse.", domain: "alarme_vulnerabilidade", domainLabel: "Alarme à Vulnerabilidade", reverse: false },
            { id: 13, text: "Sinto medo real de que me entregar a um vínculo faça com que eu perca minha autonomia, minha rotina ou a capacidade de me proteger sozinho(a).", domain: "alarme_vulnerabilidade", domainLabel: "Alarme à Vulnerabilidade", reverse: false },
            { id: 14, text: "No fundo, parto da expectativa silenciosa de que vínculos profundos sempre terminam em decepção, abandono ou sofrimento desproporcional.", domain: "alarme_vulnerabilidade", domainLabel: "Alarme à Vulnerabilidade", reverse: false },
            { id: 15, text: "Mesmo quando a outra pessoa demonstra consistência, respeito e paciência, meu corpo continua em alerta esperando o momento em que ela vai mudar ou ir embora.", domain: "alarme_vulnerabilidade", domainLabel: "Alarme à Vulnerabilidade", reverse: false },

            { id: 16, text: "Prefiro manter a maioria dos meus vínculos em um nível cordial, leve ou previsível (Eu-Isso) para não correr o risco de uma intimidade sem garantias.", domain: "recusa_reciprocidade", domainLabel: "Blindagem Eu-Isso", reverse: false },
            { id: 17, text: "A ideia de depender afetivamente da liberdade de outra pessoa — sabendo que não posso controlar o que ela sente ou escolhe — me parece quase insuportável.", domain: "recusa_reciprocidade", domainLabel: "Blindagem Eu-Isso", reverse: false },
            { id: 18, text: "Quando preciso de espaço para me regular, tendo a sumir ou esfriar em silêncio em vez de explicar claramente à outra pessoa que continuo no vínculo.", domain: "recusa_reciprocidade", domainLabel: "Blindagem Eu-Isso", reverse: false },
            { id: 19, text: "Sinto que construí uma armadura tão eficiente contra frustrações que acabo bloqueando também o calor e o cuidado genuíno que poderiam entrar.", domain: "recusa_reciprocidade", domainLabel: "Blindagem Eu-Isso", reverse: false },
            { id: 20, text: "Vivo frequentemente dividido(a) entre o frio de me manter completamente blindado(a) e o medo de me aproximar e sair ferido(a) pelos 'espinhos' da relação.", domain: "recusa_reciprocidade", domainLabel: "Blindagem Eu-Isso", reverse: false }
        ],
        cutoffs: [
            {
                max: 35,
                label: "Segurança Relacional e Capacidade de Entrega Sustentável",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                summary: "Integra desejo de proximidade com autonomia emocional estável, tolerando a vulnerabilidade do encontro Eu-Tu sem estratégias severas de fuga ou hipercrítica."
            },
            {
                max: 52,
                label: "Ambivalência Afetiva Moderada / Tensão Entre Desejo e Proteção",
                badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-300",
                summary: "Em vínculos que ganham intensidade ou previsibilidade, apresenta oscilações pontuais entre anseio de contato e impulsos defensivos de recolhimento ou hiperanálise."
            },
            {
                max: 68,
                label: "Conflito Aproximação–Evitação Elevado e Desativação Ativa",
                badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
                summary: "Padrão consistente de pêndulo afetivo no Sistema BIS/BNST: a proximidade concreta dispara hipercrítica defensiva, sufocamento ou necessidade abrupta de recuo."
            },
            {
                max: 80,
                label: "Ambivalência Severa / Pêndulo de Medo da Intimidade e Fuga",
                badgeClass: "bg-red-100 text-red-800 border-red-300",
                summary: "Ciclo intenso de colisão entre fome de vínculo e pânico de exposição com blindagem Eu-Isso. Recomenda-se Terapia do Esquema, Psicoterapia Focada no Apego e ACT."
            }
        ],
        references: [
            "Beauvoir, S. de (2005). <em>Por uma Moral da Ambiguidade</em>. Nova Fronteira.",
            "Bowlby, J. (1989). <em>Uma Base Segura: Aplicações Clínicas da Teoria do Apego</em>. Artmed.",
            "Buber, M. (2001). <em>Eu e Tu</em> (10ª ed.). Centauro.",
            "Gray, J. A., & McNaughton, N. (2000). <em>The Neuropsychology of Anxiety</em> (2nd ed.). Oxford University Press.",
            "Main, M., & Hesse, E. (1990). Parents' unresolved traumatic experiences are related to infant disorganized attachment status. In <em>Attachment in the Preschool Years</em>. University of Chicago Press.",
            "Mikulincer, M., & Shaver, P. R. (2016). <em>Attachment in Adulthood</em> (2nd ed.). Guilford Press.",
            "Schopenhauer, A. (2015). <em>Parerga e Paralipomena</em>. Martins Fontes.",
            "Schore, A. N. (2003). <em>Affect Dysregulation and Disorders of the Self</em>. W. W. Norton.",
            "Young, J. E., Klosko, J. S., & Weishaar, M. E. (2008). <em>Terapia do Esquema</em>. Artmed."
        ]
    },
    {
        id: "EMFS_DD",
        code: "T-71",
        shortTitle: "EMFS-DD (Falso Self & Desejo)",
        fullTitle: "Escala Multidimensional de Falso Self, Subjugação Normativa e Desconexão do Desejo Próprio (EMFS-DD / T-71)",
        cardDescription: "20 itens (4 dimensões). Atuação normativa (dmPFC/TPJ; Lieberman), falso self submisso (Winnicott/Young), embotamento do valor intrínseco e SEEKING (Ínsula/vmPFC; Craig/Panksepp) e alienação no Das Man (Sartre/Heidegger/Kierkegaard).",
        category: "Regulação & Estresse",
        icon: "user-check",
        accentColor: "teal",
        protocolPrefix: "DM-FSS-",
        instruction: "Leia cada afirmação abaixo e assinale o quanto ela reflete seu funcionamento nas <strong>últimas semanas</strong>.",
        options: [
            { value: 1, label: "Discordo Totalmente", desc: "Não reflete" },
            { value: 2, label: "Discordo Parcialmente", desc: "Pouco frequente" },
            { value: 3, label: "Concordo Parcialmente", desc: "Frequente" },
            { value: 4, label: "Concordo Totalmente", desc: "Reflete muito" }
        ],
        subscales: [
            {
                id: "atuacao_normativa",
                label: "Atuação Normativa e Hipermentalização do Olhar Alheio (dmPFC / TPJ / Lieberman)",
                desc: "Monitoramento contínuo da plateia interna, cálculo automático de imagem e adaptação camaleônica ao grupo.",
                color: "bg-teal-600"
            },
            {
                id: "falso_self_subjugacao",
                label: "Falso Self Submisso e Esquema de Subjugação (Winnicott / Young)",
                desc: "Supressão do gesto espontâneo por medo de perder vínculo, rendição às expectativas externas e culpa ao discordar.",
                color: "bg-indigo-600"
            },
            {
                id: "embotamento_intrinseco",
                label: "Embotamento do Valor Intrínseco e Sistema SEEKING (Ínsula / vmPFC / Craig / Panksepp)",
                desc: "Branco decisório sobre preferências pessoais, atenuação interoceptiva e queda de vitalidade sem cobrança externa.",
                color: "bg-amber-600"
            },
            {
                id: "alienacao_das_man",
                label: "Alienação no Das Man e Déficit de Autenticidade (Heidegger / Sartre / Kierkegaard / ACT)",
                desc: "Fusão com metas convencionais, refúgio na má-fé do papel pronto e angústia diante de escolhas sem aplauso.",
                color: "bg-rose-600"
            }
        ],
        items: [
            { id: 1, text: "Antes mesmo de sentir o que acho de uma situação, minha mente já calculou automaticamente o que os outros esperam que eu diga, sinta ou faça.", domain: "atuacao_normativa", domainLabel: "Atuação Normativa", reverse: false },
            { id: 2, text: "Sinto que interpreto um personagem competente e agradável na maior parte do dia, monitorando tom de voz, postura e reações alheias com esforço exaustivo.", domain: "atuacao_normativa", domainLabel: "Atuação Normativa", reverse: false },
            { id: 3, text: "Quando recebo um elogio ou admiração por algo que fiz, sinto um estranhamento íntimo, pois sei que aplaudiram a minha fachada e não quem realmente sou.", domain: "atuacao_normativa", domainLabel: "Atuação Normativa", reverse: false },
            { id: 4, text: "Mudo sutilmente de opinião, humor ou estilo conforme o grupo ou a pessoa com quem estou conversando para evitar qualquer atrito ou desaprovação.", domain: "atuacao_normativa", domainLabel: "Atuação Normativa", reverse: false },
            { id: 5, text: "Tenho dificuldade em relaxar em ambientes sociais porque uma parte da minha atenção nunca sai do papel de 'fiscalizar a impressão que estou causando'.", domain: "atuacao_normativa", domainLabel: "Atuação Normativa", reverse: false },

            { id: 6, text: "Tenho a sensação interna de que, se eu expressar minhas reais necessidades ou limites sem filtros, as pessoas importantes vão se afastar ou ficar magoadas comigo.", domain: "falso_self_subjugacao", domainLabel: "Falso Self & Subjugação", reverse: false },
            { id: 7, text: "Costumo dizer 'sim' na hora para pedidos ou convites que não me fazem bem e só percebo horas depois o quanto meu corpo ficou pesado ou ressentido.", domain: "falso_self_subjugacao", domainLabel: "Falso Self & Subjugação", reverse: false },
            { id: 8, text: "Na minha história, aprendi que o caminho mais seguro para manter a paz era ser 'fácil de lidar', prestativo(a) ou previsível, escondendo minhas próprias frustrações.", domain: "falso_self_subjugacao", domainLabel: "Falso Self & Subjugação", reverse: false },
            { id: 9, text: "Quando discordo de alguém querido, sinto uma culpa quase imediata e tendo a recuar rapidamente para restaurar a harmonia, mesmo às minhas custas.", domain: "falso_self_subjugacao", domainLabel: "Falso Self & Subjugação", reverse: false },
            { id: 10, text: "Sinto que minhas decisões carregam sempre uma obrigação invisível de honrar o roteiro que familiares, chefes ou parceiros esperam do meu personagem.", domain: "falso_self_subjugacao", domainLabel: "Falso Self & Subjugação", reverse: false },

            { id: 11, text: "Quando alguém me pergunta genuinamente 'o que você quer fazer agora?' ou 'do que você gosta?', sinto um vazio desconcertante ou respondo 'tanto faz'.", domain: "embotamento_intrinseco", domainLabel: "Embotamento Ínsula/vmPFC", reverse: false },
            { id: 12, text: "Em dias livres em que ninguém está me cobrando ou observando, minha energia cai drasticamente e não sinto impulso espontâneo para atividades só minhas.", domain: "embotamento_intrinseco", domainLabel: "Embotamento Ínsula/vmPFC", reverse: false },
            { id: 13, text: "Tenho dificuldade em perceber no próprio corpo sinais simples de prazer, incômodo ou cansaço até que o limite já tenha sido ultrapassado.", domain: "embotamento_intrinseco", domainLabel: "Embotamento Ínsula/vmPFC", reverse: false },
            { id: 14, text: "Muitas vezes só descubro que algo era realmente importante para mim ou que me incomodava muito tempo depois de já ter aceitado a situação.", domain: "embotamento_intrinseco", domainLabel: "Embotamento Ínsula/vmPFC", reverse: false },
            { id: 15, text: "Mesmo cumprindo minhas tarefas com eficiência, carrego uma sensação difusa de viver no piloto automático, sem entusiasmo visceral pelos meus próprios passos.", domain: "embotamento_intrinseco", domainLabel: "Embotamento Ínsula/vmPFC", reverse: false },

            { id: 16, text: "Boa parte dos meus objetivos atuais (trabalho, aparência, rotina ou consumo) foi adotada porque 'é o que todo mundo valoriza', e não por convicção minha.", domain: "alienacao_das_man", domainLabel: "Alienação no Das Man", reverse: false },
            { id: 17, text: "Quando imagino seguir um caminho que ninguém aplaudiria ou compreenderia facilmente, sinto uma paralisia ou angústia intensa.", domain: "alienacao_das_man", domainLabel: "Alienação no Das Man", reverse: false },
            { id: 18, text: "Escondo-me atrás dos deveres do meu cargo ou função ('não tive escolha, faz parte do meu papel') para não assumir o risco de decidir por conta própria.", domain: "alienacao_das_man", domainLabel: "Alienação no Das Man", reverse: false },
            { id: 19, text: "Sinto que o medo de parecer estranho(a), egoísta ou inadequado(a) me impede de cultivar interesses e projetos que realmente me fazem sentido.", domain: "alienacao_das_man", domainLabel: "Alienação no Das Man", reverse: false },
            { id: 20, text: "Tenho a impressão incômoda de estar cumprindo muito bem uma biografia que parece ter sido escrita por outras pessoas para mim.", domain: "alienacao_das_man", domainLabel: "Alienação no Das Man", reverse: false }
        ],
        cutoffs: [
            {
                max: 35,
                label: "Soberania do Verdadeiro Self e Clareza de Desejo",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                summary: "Preserva acesso vivo à sinalização interoceptiva da ínsula e à valoração intrínseca do vmPFC, dialogando com papéis sociais sem perder a voz própria."
            },
            {
                max: 52,
                label: "Adaptação Normativa Moderada / Tensão Entre Papel e Desejo",
                badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-300",
                summary: "Em contextos de cobrança profissional ou vínculos sensíveis, tende a silenciar preferências próprias para preservar harmonia ou imagem."
            },
            {
                max: 68,
                label: "Falso Self Elevado e Subjugação Normativa Ativa",
                badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
                summary: "Padrão consistente de hipermentalização do olhar alheio e apagamento do querer intrínseco: eficiência externa acompanhada de vazio e desconexão."
            },
            {
                max: 80,
                label: "Alienação Severa do Desejo Próprio / Clausura do Falso Self",
                badgeClass: "bg-red-100 text-red-800 border-red-300",
                summary: "Ciclo intenso de atuação performativa e desconexão ínsulo-pré-frontal no Das Man. Recomenda-se Terapia do Esquema, ACT e Psicoterapia Existencial."
            }
        ],
        references: [
            "Craig, A. D. (2009). How do you feel — now? The anterior insula and human awareness. <em>Nature Reviews Neuroscience</em>, 10(1), 59-70.",
            "Hayes, S. C., Strosahl, K. D., & Wilson, K. G. (2012). <em>Acceptance and Commitment Therapy</em> (2nd ed.). Guilford Press.",
            "Heidegger, M. (2005). <em>Ser e Tempo</em> (15ª ed.). Vozes.",
            "Kierkegaard, S. (2010). <em>O Desespero Humano</em>. Editora UNESP.",
            "Lieberman, M. D. (2013). <em>Social: Why Our Brains Are Wired to Connect</em>. Crown Publishers.",
            "Panksepp, J. (1998). <em>Affective Neuroscience</em>. Oxford University Press.",
            "Rangel, A., Camerer, C., & Montague, P. R. (2008). A neuroeconomic model of decision making. <em>Nature Reviews Neuroscience</em>, 9(7), 545-556.",
            "Sartre, J.-P. (2007). <em>O Ser e o Nada</em> (15ª ed.). Vozes.",
            "Winnicott, D. W. (1983). Distorção do ego em termos de falso e verdadeiro self. In <em>O Ambiente e os Processos de Maturação</em> (pp. 128-139). Artmed.",
            "Young, J. E., Klosko, J. S., & Weishaar, M. E. (2008). <em>Terapia do Esquema</em>. Artmed."
        ]
    },
    {
        id: "EMME_TC",
        code: "T-70",
        shortTitle: "EMME-TC (Escassez & Tunelamento)",
        fullTitle: "Escala Multidimensional de Mentalidade de Escassez, Tunelamento Cognitivo e Desconto Temporal (EMME-TC / T-70)",
        cardDescription: "20 itens (4 dimensões). Imposto de largura de banda (Mullainathan/Mani/Arnsten), tunelamento atencional (Shafir/Kahneman), desconto hiperbólico e eixo HPA (Haushofer & Fehr) e privação antecipatória (Young/Epicuro/Sêneca).",
        category: "Funções Executivas",
        icon: "compass",
        accentColor: "teal",
        protocolPrefix: "DM-MET-",
        instruction: "Leia cada afirmação abaixo e assinale o quanto ela reflete seu funcionamento nas <strong>últimas semanas</strong>.",
        options: [
            { value: 1, label: "Discordo Totalmente", desc: "Não reflete" },
            { value: 2, label: "Discordo Parcialmente", desc: "Pouco frequente" },
            { value: 3, label: "Concordo Parcialmente", desc: "Frequente" },
            { value: 4, label: "Concordo Totalmente", desc: "Reflete muito" }
        ],
        subscales: [
            {
                id: "imposto_banda",
                label: "Imposto de Largura de Banda e Exaustão Pré-Frontal (Mullainathan / Mani / Arnsten)",
                desc: "Ocupação da memória operacional por preocupações de falta com perda de clareza, esquecimento e fadiga do dlPFC.",
                color: "bg-teal-600"
            },
            {
                id: "tunelamento_atencional",
                label: "Tunelamento Atencional e Urgência Míope (Shafir / Kahneman)",
                desc: "Estreitamento do campo atencional sobre crises imediatas com negligência de prevenção, saúde, vínculos e longo prazo.",
                color: "bg-indigo-600"
            },
            {
                id: "desconto_hiperbolico",
                label: "Desconto Hiperbólico e Alarme do Eixo HPA (Haushofer & Fehr)",
                desc: "Preferência por alívio imediato diante do estresse fisiológico, aversão ao risco estratégico e impulsividade compensatória.",
                color: "bg-amber-600"
            },
            {
                id: "privacao_suficiencia",
                label: "Privação Antecipatória e Déficit de Suficiência (Young / Epicuro / Sêneca)",
                desc: "Esquemas de vulnerabilidade e privação emocional com incapacidade de registrar o suficiente presente (autarkeia).",
                color: "bg-rose-600"
            }
        ],
        items: [
            { id: 1, text: "Sinto que a preocupação com o que está faltando (tempo, dinheiro, descanso ou segurança) ocupa tanto espaço na minha cabeça que fica difícil raciocinar com clareza em outras tarefas.", domain: "imposto_banda", domainLabel: "Imposto de Largura de Banda", reverse: false },
            { id: 2, text: "Em fases de aperto ou correria extrema, passo a cometer esquecimentos bobos, perder prazos importantes ou errar coisas simples que normalmente domino bem.", domain: "imposto_banda", domainLabel: "Imposto de Largura de Banda", reverse: false },
            { id: 3, text: "Ao final do dia, sinto minha energia mental tão drenada por apagar incêndios que não sobra paciência nem autocontrole para decisões ou conversas calmas.", domain: "imposto_banda", domainLabel: "Imposto de Largura de Banda", reverse: false },
            { id: 4, text: "Mesmo quando tento descansar ou ler algo profundo, um alarme de fundo continua fazendo contas sobre o que falta resolver ou pagar.", domain: "imposto_banda", domainLabel: "Imposto de Largura de Banda", reverse: false },
            { id: 5, text: "Tenho a sensação recorrente de operar no limite máximo da minha capacidade, sem nenhuma margem de folga para absorver um único imprevisto.", domain: "imposto_banda", domainLabel: "Imposto de Largura de Banda", reverse: false },

            { id: 6, text: "Quando surge uma urgência imediata, minha mente entra em um 'túnel' tão estreito que deixo de enxergar o impacto da minha escolha nos próximos meses.", domain: "tunelamento_atencional", domainLabel: "Tunelamento Atencional", reverse: false },
            { id: 7, text: "Costumo adiar justamente cuidados preventivos (consultas médicas, sono, organização estratégica ou conversas importantes) porque 'agora estou sobrevivendo ao hoje'.", domain: "tunelamento_atencional", domainLabel: "Tunelamento Atencional", reverse: false },
            { id: 8, text: "Tenho dificuldade em dizer não a demandas extras, oportunidades ruins ou compromissos excessivos por medo de perder uma chance escassa.", domain: "tunelamento_atencional", domainLabel: "Tunelamento Atencional", reverse: false },
            { id: 9, text: "Resolvo problemas de hoje pegando 'empréstimo' do meu amanhã (cortando horas de sono, assumindo parcelas pesadas ou acumulando tarefas futuras).", domain: "tunelamento_atencional", domainLabel: "Tunelamento Atencional", reverse: false },
            { id: 10, text: "Quando olho para trás em algumas semanas difíceis, percebo que gastei mais energia correndo atrás de remendos do que teria gasto com prevenção.", domain: "tunelamento_atencional", domainLabel: "Tunelamento Atencional", reverse: false },

            { id: 11, text: "Sob estresse ou sensação de falta, sinto uma urgência física intensa de aliviar o desconforto na hora (compras, doces, telas ou decisões apressadas), mesmo sabendo que piora o futuro.", domain: "desconto_hiperbolico", domainLabel: "Desconto Hiperbólico", reverse: false },
            { id: 12, text: "Esperar por recompensas de médio ou longo prazo parece emocionalmente arriscado ou quase insuportável quando me sinto ameaçado(a) pela instabilidade.", domain: "desconto_hiperbolico", domainLabel: "Desconto Hiperbólico", reverse: false },
            { id: 13, text: "Sinto reações corporais claras de sobressalto (coração acelerado, tensão nos ombros, aperto no estômago) sempre que penso em contas, prazos ou possibilidade de perda.", domain: "desconto_hiperbolico", domainLabel: "Desconto Hiperbólico", reverse: false },
            { id: 14, text: "Por medo de perder o pouco que tenho estável, evito mudanças ou investimentos estratégicos saudáveis que exigiriam atravessar alguma incerteza temporária.", domain: "desconto_hiperbolico", domainLabel: "Desconto Hiperbólico", reverse: false },
            { id: 15, text: "Mesmo em pequenas escolhas cotidianas, o medo de errar ou ficar sem recursos dispara mais ansiedade do que a situação objetivamente justificaria.", domain: "desconto_hiperbolico", domainLabel: "Desconto Hiperbólico", reverse: false },

            { id: 16, text: "Mesmo quando os dados objetivos mostram que estou seguro(a) hoje, uma voz interna sussurra que 'a qualquer momento tudo pode acabar ou faltar'.", domain: "privacao_suficiencia", domainLabel: "Privação & Suficiência", reverse: false },
            { id: 17, text: "Tenho grande dificuldade em sentir que 'já é suficiente' — assim que alcanço uma meta ou reserva, o ponto de chegada se desloca para mais longe.", domain: "privacao_suficiencia", domainLabel: "Privação & Suficiência", reverse: false },
            { id: 18, text: "Sinto culpa ou desconforto ao usufruir de descanso, prazer simples ou recursos disponíveis hoje, como se relaxar fosse abrir brecha para uma crise.", domain: "privacao_suficiencia", domainLabel: "Privação & Suficiência", reverse: false },
            { id: 19, text: "Nos meus relacionamentos, carrego um temor silencioso de que o afeto, a atenção ou o apoio dos outros sejam escassos e possam secar de repente.", domain: "privacao_suficiencia", domainLabel: "Privação & Suficiência", reverse: false },
            { id: 20, text: "Percebo que passo mais tempo me defendendo de faltas imaginadas no futuro do que habitando com presença e clareza aquilo que já possuo hoje.", domain: "privacao_suficiencia", domainLabel: "Privação & Suficiência", reverse: false }
        ],
        cutoffs: [
            {
                max: 35,
                label: "Suficiência Lúcida e Largura de Banda Preservada",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                summary: "Mantém amplitude executiva e margem psicológica mesmo diante de demandas reais, evitando o tunelamento atencional e o pavor antecipatório da falta."
            },
            {
                max: 52,
                label: "Tunelamento Moderado / Estreitamento Sob Pressão",
                badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-300",
                summary: "Em semanas de aperto financeiro, prazos curtos ou sobrecarga, a escassez cobra imposto sobre a memória operacional e favorece decisões imediatistas pontuais."
            },
            {
                max: 68,
                label: "Mentalidade de Escassez Elevada / Imposto Pré-Frontal Ativo",
                badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
                summary: "Padrão consistente de tunelamento cognitivo e desconto hiperbólico: a preocupação com a falta ocupa a memória de trabalho e sacrifica a prevenção em nome de urgências."
            },
            {
                max: 80,
                label: "Escassez Crônica Severa / Sequestro de Banda e Desconto Hiperbólico",
                badgeClass: "bg-red-100 text-red-800 border-red-300",
                summary: "Ciclo intenso de sobrevivência perpétua com ativação do eixo HPA e esquemas de privação. Recomenda-se TCC, Terapia do Esquema e ACT."
            }
        ],
        references: [
            "Arnsten, A. F. T. (2009). Stress signalling pathways that impair prefrontal cortex structure and function. <em>Nature Reviews Neuroscience</em>, 10(6), 410-422.",
            "Epicuro. (2002). <em>Carta sobre a Felicidade (a Meneceu)</em>. Editora UNESP.",
            "Han, B.-C. (2017). <em>Sociedade do Cansaço</em> (2ª ed.). Vozes.",
            "Haushofer, J., & Fehr, E. (2014). On the psychology of poverty. <em>Science</em>, 344(6186), 862-867.",
            "Hayes, S. C., Strosahl, K. D., & Wilson, K. G. (2012). <em>Acceptance and Commitment Therapy</em> (2nd ed.). Guilford Press.",
            "Kahneman, D. (2011). <em>Rápido e Devagar: Duas Formas de Pensar</em>. Objetiva.",
            "Mani, A., et al. (2013). Poverty impedes cognitive function. <em>Science</em>, 341(6149), 976-980.",
            "Mullainathan, S., & Shafir, E. (2013). <em>Escassez: Uma Nova Forma de Pensar a Falta de Recursos</em>. Best Business.",
            "Sêneca, L. A. (2006). <em>Sobre a Brevidade da Vida</em>. L&amp;PM.",
            "Sêneca, L. A. (2018). <em>Cartas a Lucílio</em>. Fundação Calouste Gulbenkian.",
            "Young, J. E., Klosko, J. S., & Weishaar, M. E. (2008). <em>Terapia do Esquema</em>. Artmed."
        ]
    },
    {
        id: "EMPC_AE",
        code: "T-69",
        shortTitle: "EMPC-AE (Positividade Compulsiva)",
        fullTitle: "Escala Multidimensional de Positividade Compulsiva, Algofobia Emocional e Otimismo Trágico (EMPC-AE / T-69)",
        cardDescription: "20 itens (4 dimensões). Monitoramento hedônico (Mauss/Gruber), algofobia emocional (Han/Ford/Young), máscara performática e supressão expressiva (Gross/Lieberman) e déficit de otimismo trágico (Frankl/Nietzsche).",
        category: "Regulação & Estresse",
        icon: "sun",
        accentColor: "teal",
        protocolPrefix: "DM-PCA-",
        instruction: "Leia cada afirmação abaixo e assinale o quanto ela reflete seu funcionamento nas <strong>últimas semanas</strong>.",
        options: [
            { value: 1, label: "Discordo Totalmente", desc: "Não reflete" },
            { value: 2, label: "Discordo Parcialmente", desc: "Pouco frequente" },
            { value: 3, label: "Concordo Parcialmente", desc: "Frequente" },
            { value: 4, label: "Concordo Totalmente", desc: "Reflete muito" }
        ],
        subscales: [
            {
                id: "monitoramento_hedonico",
                label: "Monitoramento Hedônico e Paradoxo da Felicidade (Mauss / Gruber)",
                desc: "Vigilância constante sobre o próprio estado de humor com erro de predição negativo no dACC diante de dias neutros ou difíceis.",
                color: "bg-teal-600"
            },
            {
                id: "algofobia_emocional",
                label: "Algofobia Emocional e Rejeição da Dor Normal (Han / Ford / Young)",
                desc: "Julgamento moral do sofrimento legítimo como defeito técnico e produção de culpa secundária ('dor suja') por estar mal.",
                color: "bg-indigo-600"
            },
            {
                id: "mascara_supressao",
                label: "Máscara Performática e Supressão Expressiva (Gross / Lieberman)",
                desc: "Ocultamento social do mal-estar com ativação simpática silenciosa e ausência de rotulação afetiva honesta no rVLPFC.",
                color: "bg-amber-600"
            },
            {
                id: "deficit_otimismo_tragico",
                label: "Déficit de Otimismo Trágico e Negação da Finitude (Frankl / Nietzsche / Hayes)",
                desc: "Dificuldade em integrar limites, perdas e frustrações com sentido real sem apelar para ilusões anestésicas.",
                color: "bg-rose-600"
            }
        ],
        items: [
            { id: 1, text: "Sinto uma cobrança interna quase constante de que eu deveria estar me sentindo mais feliz, leve ou entusiasmado(a) do que realmente estou.", domain: "monitoramento_hedonico", domainLabel: "Monitoramento Hedônico", reverse: false },
            { id: 2, text: "Fico avaliando o tempo todo se um passeio, conquista ou fim de semana está sendo 'incrível o suficiente', o que paradoxalmente estraga a experiência.", domain: "monitoramento_hedonico", domainLabel: "Monitoramento Hedônico", reverse: false },
            { id: 3, text: "Quando atravesso um dia comum, cinzento ou sem grandes emoções positivas, interpreto rapidamente que há algo de errado comigo.", domain: "monitoramento_hedonico", domainLabel: "Monitoramento Hedônico", reverse: false },
            { id: 4, text: "Quanto mais me esforço para me animar à força durante uma fase difícil, mais frustrado(a) e esgotado(a) acabo me sentindo depois.", domain: "monitoramento_hedonico", domainLabel: "Monitoramento Hedônico", reverse: false },
            { id: 5, text: "Tenho dificuldade em aceitar que a serenidade cotidiana inclui tédio, cansaço e oscilações normais de humor sem precisar de euforia.", domain: "monitoramento_hedonico", domainLabel: "Monitoramento Hedônico", reverse: false },

            { id: 6, text: "Quando sinto tristeza, raiva ou desânimo por algo real, logo me condeno por 'não estar sendo grato(a)' pelo que tenho.", domain: "algofobia_emocional", domainLabel: "Algofobia Emocional", reverse: false },
            { id: 7, text: "Acredito, mesmo sem perceber, que pessoas emocionalmente maduras e competentes não deveriam desabar ou sentir insegurança prolongada.", domain: "algofobia_emocional", domainLabel: "Algofobia Emocional", reverse: false },
            { id: 8, text: "Sinto urgência em 'encontrar o lado bom' ou uma lição edificante logo no primeiro dia de uma perda ou injustiça, antes mesmo de digerir o impacto.", domain: "algofobia_emocional", domainLabel: "Algofobia Emocional", reverse: false },
            { id: 9, text: "O simples surgimento de uma emoção desconfortável me deixa ansioso(a) e em estado de alerta para eliminá-la o mais rápido possível.", domain: "algofobia_emocional", domainLabel: "Algofobia Emocional", reverse: false },
            { id: 10, text: "Sinto vergonha de admitir que estou atravessando uma fase pesada, como se sofrer fosse sinônimo de fraqueza de mentalidade.", domain: "algofobia_emocional", domainLabel: "Algofobia Emocional", reverse: false },

            { id: 11, text: "Mesmo quando estou exausto(a) ou ferido(a) por dentro, visto automaticamente um sorriso e respondo 'está tudo ótimo' para não pesar o ambiente.", domain: "mascara_supressao", domainLabel: "Máscara & Supressão", reverse: false },
            { id: 12, text: "Em vez de nomear com clareza o que me machucou ('senti decepção e impotência'), costumo engolir com clichês como 'deixa pra lá, faz parte'.", domain: "mascara_supressao", domainLabel: "Máscara & Supressão", reverse: false },
            { id: 13, text: "As pessoas ao meu redor frequentemente me veem como alguém sempre forte, resolvido(a) e positivo(a), sem fazer ideia do peso que carrego em silêncio.", domain: "mascara_supressao", domainLabel: "Máscara & Supressão", reverse: false },
            { id: 14, text: "Após passar horas sustentando uma postura calma e agradável enquanto me sentia mal por dentro, sinto tensão muscular, dor de cabeça ou exaustão física.", domain: "mascara_supressao", domainLabel: "Máscara & Supressão", reverse: false },
            { id: 15, text: "Evito pedir apoio ou mostrar vulnerabilidade com medo de parecer negativo(a), dramático(a) ou um fardo para quem convive comigo.", domain: "mascara_supressao", domainLabel: "Máscara & Supressão", reverse: false },

            { id: 16, text: "Quando algo foge ao meu controle ou dá errado, oscilo entre fingir que 'foi ótimo assim' ou sentir que nada faz sentido — com dificuldade de sustentar um meio-termo lúcido.", domain: "deficit_otimismo_tragico", domainLabel: "Déficit Otimismo Trágico", reverse: false },
            { id: 17, text: "Costumo adiar conversas difíceis ou mudanças necessárias repetindo discursos otimistas de que 'vai se resolver sozinho com pensamento positivo'.", domain: "deficit_otimismo_tragico", domainLabel: "Déficit Otimismo Trágico", reverse: false },
            { id: 18, text: "Sinto-me profundamente solitário(a) mesmo cercado(a) de pessoas porque quase ninguém conhece o que realmente me dói ou me assusta.", domain: "deficit_otimismo_tragico", domainLabel: "Déficit Otimismo Trágico", reverse: false },
            { id: 19, text: "Tenho dificuldade em dar espaço ao luto por planos perdidos, tentando pular direto para a 'superação' sem atravessar a tristeza.", domain: "deficit_otimismo_tragico", domainLabel: "Déficit Otimismo Trágico", reverse: false },
            { id: 20, text: "Percebo que preciso me dar mais permissão para nomear emoções difíceis com verdade, em vez de me anestesiar atrás de frases prontas.", domain: "deficit_otimismo_tragico", domainLabel: "Déficit Otimismo Trágico", reverse: false }
        ],
        cutoffs: [
            {
                max: 35,
                label: "Agilidade Emocional Integrada / Otimismo Trágico Saudável",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                summary: "Acolhe emoções desconfortáveis como informação legítima sem mascará-las atrás de positividade forçada, mantendo equilíbrio entre realismo e sentido vital."
            },
            {
                max: 52,
                label: "Positividade Compulsiva Moderada / Esforço de Ocultamento Pontual",
                badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-300",
                summary: "Em fases de maior exigência social ou desgaste, tende a vigiar o próprio humor e sustentar calma externa para não pesar no ambiente, gerando fadiga silenciosa."
            },
            {
                max: 68,
                label: "Algofobia Emocional Elevada / Tirania do Bem-Estar Obrigatório",
                badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
                summary: "Padrão consistente de rejeição ao mal-estar e máscara otimista: o paradoxo hedônico (Mauss) e a supressão expressiva (Gross) amplificam tensão simpática e exaustão."
            },
            {
                max: 80,
                label: "Positividade Compulsiva Severa / Supressão Crônica e Solidão Somática",
                badgeClass: "bg-red-100 text-red-800 border-red-300",
                summary: "Ciclo intenso de Sociedade Paliativa internalizada com hiperativação simpática oculta e isolamento afetivo. Recomenda-se ACT, Terapia do Esquema e Logoterapia."
            }
        ],
        references: [
            "David, S. (2018). <em>Agilidade Emocional</em>. Cultrix.",
            "Ford, B. Q., et al. (2018). The psychological health benefits of accepting negative emotions and thoughts. <em>Journal of Personality and Social Psychology</em>, 115(6), 1075-1092.",
            "Frankl, V. E. (2008). <em>Em Busca de Sentido</em>. Vozes / Sinodal.",
            "Gross, J. J. (2002). Emotion regulation: affective, cognitive, and social consequences. <em>Psychophysiology</em>, 39(3), 281-291.",
            "Gruber, J., Mauss, I. B., & Tamir, M. (2011). A dark side of happiness? <em>Perspectives on Psychological Science</em>, 6(3), 222-233.",
            "Han, B.-C. (2021). <em>Sociedade Paliativa: A Dor Hoje</em>. Vozes.",
            "Hayes, S. C., Strosahl, K. D., & Wilson, K. G. (2012). <em>Acceptance and Commitment Therapy</em> (2nd ed.). Guilford Press.",
            "Lieberman, M. D., et al. (2007). Putting feelings into words: affect labeling disrupts amygdala activity. <em>Psychological Science</em>, 18(5), 421-428.",
            "Mauss, I. B., et al. (2011). Can seeking happiness make people unhappy? <em>Emotion</em>, 11(4), 807-815.",
            "Nietzsche, F. (2007). <em>A Gaia Ciência</em>. Companhia das Letras.",
            "Young, J. E., Klosko, J. S., & Weishaar, M. E. (2008). <em>Terapia do Esquema</em>. Artmed."
        ]
    },
    {
        id: "EMNM_FP",
        code: "T-68",
        shortTitle: "EMNM-FP (Nostalgia Melancólica)",
        fullTitle: "Escala Multidimensional de Nostalgia Melancólica, Idealização do Passado e Fuga do Presente (EMNM-FP / T-68)",
        cardDescription: "20 itens (4 dimensões). Edulcoração mnêmica e Fading Affect Bias (Schacter/Walker), nostalgia restaurativa (Boym/Bauman), esquiva do risco presente (Hayes/Young) e paralisia do devir (Kierkegaard/Nietzsche/Bergson).",
        category: "Regulação & Estresse",
        icon: "history",
        accentColor: "teal",
        protocolPrefix: "DM-NMF-",
        instruction: "Leia cada afirmação abaixo e assinale o quanto ela reflete seu funcionamento nas <strong>últimas semanas</strong>.",
        options: [
            { value: 1, label: "Discordo Totalmente", desc: "Não reflete" },
            { value: 2, label: "Discordo Parcialmente", desc: "Pouco frequente" },
            { value: 3, label: "Concordo Parcialmente", desc: "Frequente" },
            { value: 4, label: "Concordo Totalmente", desc: "Reflete muito" }
        ],
        subscales: [
            {
                id: "edulcoracao_mnemica",
                label: "Edulcoração Mnêmica e Viés do Afeto Esmaecido (Schacter / Walker et al.)",
                desc: "Edição seletiva de lembranças antigas na Rede de Modo Padrão (DMN) com apagamento das dores e atritos reais daquela época.",
                color: "bg-teal-600"
            },
            {
                id: "nostalgia_restaurativa",
                label: "Nostalgia Restaurativa e Retrotopia (Boym / Bauman / Sedikides)",
                desc: "Comparação constante das experiências atuais com um mito retrospectivo inalcançável, desvalorizando vínculos e chances do agora.",
                color: "bg-indigo-600"
            },
            {
                id: "esquiva_presente",
                label: "Esquiva do Risco Presente e Refúgio no Já-Terminado (Oba et al. / Hayes / Young)",
                desc: "Uso da memória fechada como recompensa vicária segura para evitar incerteza, rejeição ou exposição real no agora.",
                color: "bg-amber-600"
            },
            {
                id: "paralisia_devir",
                label: "Paralisia do Devir e Captura na Recordação (Kierkegaard / Bergson / Nietzsche)",
                desc: "Substituição da repetição criativa e da ação presente pela contemplação imóvel do passado, com perda de força plástica.",
                color: "bg-rose-600"
            }
        ],
        items: [
            { id: 1, text: "Quando penso em determinadas fases do meu passado, tenho a impressão de que quase tudo era mais luminoso, puro e fácil do que hoje.", domain: "edulcoracao_mnemica", domainLabel: "Edulcoração Mnêmica", reverse: false },
            { id: 2, text: "Percebo que minha memória tende a apagar o tédio, as dúvidas e os conflitos que eu também vivia naquela época antiga, preservando só uma aura dourada.", domain: "edulcoracao_mnemica", domainLabel: "Edulcoração Mnêmica", reverse: false },
            { id: 3, text: "Costumo sentir que 'o melhor capítulo da minha vida já aconteceu' e que o restante tende a ser uma versão menos vibrante dele.", domain: "edulcoracao_mnemica", domainLabel: "Edulcoração Mnêmica", reverse: false },
            { id: 4, text: "Músicas, fotos ou lugares antigos despertam em mim uma dor doce tão intensa que chego a sentir estranheza diante da minha rotina atual.", domain: "edulcoracao_mnemica", domainLabel: "Edulcoração Mnêmica", reverse: false },
            { id: 5, text: "Quanto mais cansado(a) ou frustrado(a) estou hoje, mais perfeito e sem falhas um período antigo parece na minha mente.", domain: "edulcoracao_mnemica", domainLabel: "Edulcoração Mnêmica", reverse: false },

            { id: 6, text: "Tenho dificuldade em aceitar que uma etapa querida acabou de vez, mantendo o desejo secreto de recriar tudo exatamente como era antes.", domain: "nostalgia_restaurativa", domainLabel: "Nostalgia Restaurativa", reverse: false },
            { id: 7, text: "Comparo novas pessoas, amizades ou ambientes de hoje com versões idealizadas do passado — e o presente quase sempre sai perdendo.", domain: "nostalgia_restaurativa", domainLabel: "Nostalgia Restaurativa", reverse: false },
            { id: 8, text: "Sinto uma espécie de revolta silenciosa com a passagem do tempo e com o fato de as pessoas e os cenários mudarem.", domain: "nostalgia_restaurativa", domainLabel: "Nostalgia Restaurativa", reverse: false },
            { id: 9, text: "Em vez de a lembrança afetiva me aquecer e me impulsionar para o dia de hoje, ela me deixa melancólico(a) e distante de quem está ao meu lado.", domain: "nostalgia_restaurativa", domainLabel: "Nostalgia Restaurativa", reverse: false },
            { id: 10, text: "Quando penso no futuro próximo, sinto menos entusiasmo e mais saudade de épocas em que eu sentia saber exatamente quem era.", domain: "nostalgia_restaurativa", domainLabel: "Nostalgia Restaurativa", reverse: false },

            { id: 11, text: "Sinto que revisitar histórias, mensagens ou memórias antigas traz um alívio confortável porque lá nada mais pode dar errado ou me rejeitar.", domain: "esquiva_presente", domainLabel: "Esquiva do Presente", reverse: false },
            { id: 12, text: "Sempre que o presente exige de mim uma mudança arriscada ou me coloca como iniciante, minha mente escapa para lembranças de quando eu me sentia seguro(a).", domain: "esquiva_presente", domainLabel: "Esquiva do Presente", reverse: false },
            { id: 13, text: "Evito me abrir plenamente para novos vínculos ou projetos atuais por medo de me decepcionar — e acabo me consolando com o que já vivi.", domain: "esquiva_presente", domainLabel: "Esquiva do Presente", reverse: false },
            { id: 14, text: "Guardo objetos, arquivos ou rituais ligados a um tempo encerrado como forma de manter uma porta entreaberta para não encarar o luto daquela fase.", domain: "esquiva_presente", domainLabel: "Esquiva do Presente", reverse: false },
            { id: 15, text: "Percebo que passo tempo considerável consumindo conteúdos, fotos ou narrativas do passado quando deveria estar tomando decisões concretas hoje.", domain: "esquiva_presente", domainLabel: "Esquiva do Presente", reverse: false },

            { id: 16, text: "Tenho dificuldade em traduzir o que me fazia vibrar no passado (valores como espontaneidade, criação ou afeto) para formas novas no presente.", domain: "paralisia_devir", domainLabel: "Paralisia do Devir", reverse: false },
            { id: 17, text: "Sinto que minha atenção fica dividida entre o corpo no agora e a cabeça presa em cenários de anos atrás, reduzindo minha presença real.", domain: "paralisia_devir", domainLabel: "Paralisia do Devir", reverse: false },
            { id: 18, text: "Acredito que deixar para trás certas lembranças ou identidades antigas seria como 'trair' quem eu já fui.", domain: "paralisia_devir", domainLabel: "Paralisia do Devir", reverse: false },
            { id: 19, text: "Mesmo quando o presente me oferece oportunidades reais de crescimento, sinto uma preguiça existencial de começar do zero.", domain: "paralisia_devir", domainLabel: "Paralisia do Devir", reverse: false },
            { id: 20, text: "Percebo que preciso honrar minha história como raiz e me arriscar mais no chão imperfeito do hoje.", domain: "paralisia_devir", domainLabel: "Paralisia do Devir", reverse: false }
        ],
        cutoffs: [
            {
                max: 35,
                label: "Nostalgia Reflexiva Integrada / Presença Temporal Saudável",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                summary: "Preserva a memória afetiva como raiz simbólica e fonte de continuidade do Self, mantendo investimento ativo no risco, nos vínculos e na criação do presente."
            },
            {
                max: 52,
                label: "Nostalgia Moderada / Refúgio Pontual Diante da Incerteza",
                badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-300",
                summary: "Em períodos de transição ou desgaste, a Rede de Modo Padrão tende a edulcorar o passado como porto emocional temporário, exigindo auditoria de realidade."
            },
            {
                max: 68,
                label: "Nostalgia Restaurativa Elevada / Desinvestimento do Presente",
                badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
                summary: "Fixação retrospectiva consistente: a memória editada funciona como abrigo dopaminérgico seguro (Oba et al.), gerando comparação injusta e esquiva do agora."
            },
            {
                max: 80,
                label: "Fixação Melancólica Severa / Paralisia do Devir e Retrotopia",
                badgeClass: "bg-red-100 text-red-800 border-red-300",
                summary: "Captura intensa pela recordação com estranhamento diante do presente. Recomenda-se ACT, Terapia do Esquema e elaboração clínica do luto de transições."
            }
        ],
        references: [
            "Bauman, Z. (2017). <em>Retrotopia</em>. Zahar.",
            "Bergson, H. (1999). <em>Matéria e Memória</em>. Martins Fontes.",
            "Boym, S. (2001). <em>The Future of Nostalgia</em>. Basic Books.",
            "Hayes, S. C., Strosahl, K. D., & Wilson, K. G. (2012). <em>Acceptance and Commitment Therapy</em> (2nd ed.). Guilford Press.",
            "Kierkegaard, S. (2010). <em>A Repetição</em>. Relógio D'Água.",
            "Nietzsche, F. (2003). <em>Segunda Consideração Intempestiva</em>. Relume Dumará.",
            "Oba, K., et al. (2016). Memory and reward systems coproduce 'nostalgic' experiences in the brain. <em>Social Cognitive and Affective Neuroscience</em>, 11(7), 1069-1077.",
            "Schacter, D. L., & Addis, D. R. (2007). The cognitive neuroscience of constructive memory. <em>Philosophical Transactions of the Royal Society B</em>, 362(1481), 773-786.",
            "Sedikides, C., et al. (2015). To nostalgize: mixing memory with affect and desire. <em>Advances in Experimental Social Psychology</em>, 51, 189-273.",
            "Walker, W. R., Skowronski, J. J., & Thompson, C. P. (2003). Life is pleasant—and memory helps to keep it that way! <em>Review of General Psychology</em>, 7(2), 203-210."
        ]
    },
    {
        id: "EMPN_RD",
        code: "T-67",
        shortTitle: "EMPN-RD (Procrastinação do Sono)",
        fullTitle: "Escala Multidimensional de Procrastinação Noturna do Sono, Rebelião Autonômica e Recusa ao Descanso (EMPN-RD / T-67)",
        cardDescription: "20 itens (4 dimensões). Rebelião noturna por autonomia (Kroese/Young), fadiga inibitória do dlPFC (Baumeister/Arnsten), desacoplamento de adenosina (Borbély/Walker) e alienação temporal (Han/Rosa/Sêneca).",
        category: "Regulação & Estresse",
        icon: "moon",
        accentColor: "teal",
        protocolPrefix: "DM-PNS-",
        instruction: "Leia cada afirmação abaixo e assinale o quanto ela reflete seu funcionamento nas <strong>últimas semanas</strong>.",
        options: [
            { value: 1, label: "Discordo Totalmente", desc: "Não reflete" },
            { value: 2, label: "Discordo Parcialmente", desc: "Pouco frequente" },
            { value: 3, label: "Concordo Parcialmente", desc: "Frequente" },
            { value: 4, label: "Concordo Totalmente", desc: "Reflete muito" }
        ],
        subscales: [
            {
                id: "rebeliao_autonomia",
                label: "Rebelião Noturna por Autonomia e Subjugação Diurna (Kroese / Young)",
                desc: "Uso da madrugada como único território livre de demandas alheias e tentativa de reparar a falta de controle sobre o dia.",
                color: "bg-teal-600"
            },
            {
                id: "captura_dopaminergica",
                label: "Captura Dopaminérgica Noturna e Falha Inibitória do dlPFC (Baumeister / Arnsten)",
                desc: "Esgotamento do freio executivo pré-frontal ao fim da jornada e rendição a estímulos digitais de baixo atrito.",
                color: "bg-indigo-600"
            },
            {
                id: "desacoplamento_adenosina",
                label: "Desacoplamento Interoceptivo de Adenosina e Pressão do Sono (Borbély / Walker)",
                desc: "Atropelamento dos sinais corporais de sonolência pela luz azul e ativação simpática tardia.",
                color: "bg-amber-600"
            },
            {
                id: "alienacao_descanso",
                label: "Alienação Temporal e Culpa no Ócio (Han / Rosa / Sêneca)",
                desc: "Incapacidade de legitimar pausas livres durante o dia e tentativa tardia de ressonância existencial às custas do repouso.",
                color: "bg-rose-600"
            }
        ],
        items: [
            { id: 1, text: "Sinto que a madrugada é o único momento em que ninguém pode me cobrar nada, por isso atraso a hora de dormir para ter um tempo 'só meu'.", domain: "rebeliao_autonomia", domainLabel: "Rebelião Autonomia", reverse: false },
            { id: 2, text: "Quanto mais o meu dia foi ocupado por obrigações, favores ou metas impostas pelos outros, maior é a minha teimosia em ficar acordado(a) até tarde.", domain: "rebeliao_autonomia", domainLabel: "Rebelião Autonomia", reverse: false },
            { id: 3, text: "Costumo sentir uma resistência emocional a ir para a cama porque dormir significa 'acelerar' a chegada de mais um dia cheio de responsabilidades.", domain: "rebeliao_autonomia", domainLabel: "Rebelião Autonomia", reverse: false },
            { id: 4, text: "Mesmo quando não há nenhuma tarefa externa me impedindo de dormir, continuo adiando o momento de apagar a luz.", domain: "rebeliao_autonomia", domainLabel: "Rebelião Autonomia", reverse: false },
            { id: 5, text: "Tenho a sensação de que ir dormir no horário certo seria 'entregar o meu último pedaço de liberdade' do dia.", domain: "rebeliao_autonomia", domainLabel: "Rebelião Autonomia", reverse: false },

            { id: 6, text: "Durante o dia decido dormir cedo, mas depois das 23h minha capacidade de fechar o celular, a série ou o computador simplesmente desaba.", domain: "captura_dopaminergica", domainLabel: "Captura dlPFC", reverse: false },
            { id: 7, text: "Acabo trocando o sono por consumo passivo e fragmentado (vídeos curtos, redes sociais, abas sem fim), mesmo sem estar me divertindo de verdade.", domain: "captura_dopaminergica", domainLabel: "Captura dlPFC", reverse: false },
            { id: 8, text: "Digo repetidamente 'só mais cinco minutos' ou 'só mais um vídeo', mas quando olho o relógio já se passou mais de uma hora.", domain: "captura_dopaminergica", domainLabel: "Captura dlPFC", reverse: false },
            { id: 9, text: "À noite sinto-me cansado(a) demais para fazer hobbies ativos (ler, escrever, conversar), então fico preso(a) a telas fáceis que não exigem esforço.", domain: "captura_dopaminergica", domainLabel: "Captura dlPFC", reverse: false },
            { id: 10, text: "Mesmo sabendo com total clareza que vou sofrer com irritação e cansaço amanhã, não consigo interromper o fluxo de estímulos noturnos.", domain: "captura_dopaminergica", domainLabel: "Captura dlPFC", reverse: false },

            { id: 11, text: "Ignoro sinais claros de sono do meu corpo — como bocejos, olhos pesados e queda de atenção — até passar do 'ponto do sono' e ganhar uma falsa segunda onda de energia.", domain: "desacoplamento_adenosina", domainLabel: "Desacopl. Adenosina", reverse: false },
            { id: 12, text: "Mantenho telas brilhantes muito próximas do rosto na cama, no escuro, empurrando para mais tarde a sensação natural de sonolência.", domain: "desacoplamento_adenosina", domainLabel: "Desacopl. Adenosina", reverse: false },
            { id: 13, text: "Não pratico nenhum ritual de desaceleração antes de deitar (baixar luzes, soltar telas ou encerrar pendências), tentando dormir de forma abrupta.", domain: "desacoplamento_adenosina", domainLabel: "Desacopl. Adenosina", reverse: false },
            { id: 14, text: "Acordo com a sensação de névoa mental, dívida de sono e menor paciência emocional por ter dormido menos horas do que meu corpo precisa.", domain: "desacoplamento_adenosina", domainLabel: "Desacopl. Adenosina", reverse: false },
            { id: 15, text: "Nos fins de semana ou folgas, tento compensar o déficit acumulado dormindo muito além do habitual, desregulando ainda mais meu relógio biológico.", domain: "desacoplamento_adenosina", domainLabel: "Desacopl. Adenosina", reverse: false },

            { id: 16, text: "Sinto culpa quando tiro 20 ou 30 minutos para simplesmente não fazer nada útil durante o dia ou no início da noite.", domain: "alienacao_descanso", domainLabel: "Alienação Temporal", reverse: false },
            { id: 17, text: "Só me sinto autorizado(a) a relaxar depois que todo o resto do mundo já foi dormir e não há mais nenhuma expectativa sobre mim.", domain: "alienacao_descanso", domainLabel: "Alienação Temporal", reverse: false },
            { id: 18, text: "Termino o dia com a sensação de que estive ocupado(a) o tempo todo, mas não vivi nenhum momento que realmente parecesse meu.", domain: "alienacao_descanso", domainLabel: "Alienação Temporal", reverse: false },
            { id: 19, text: "Quando finalmente desligo a luz muito tarde, sinto uma mistura de remorso pelo horário e vazio por não ter aproveitado aquelas horas extras como gostaria.", domain: "alienacao_descanso", domainLabel: "Alienação Temporal", reverse: false },
            { id: 20, text: "Percebo que preciso aprender a proteger espaços de autonomia e descanso durante o dia para parar de roubar horas do meu sono à noite.", domain: "alienacao_descanso", domainLabel: "Alienação Temporal", reverse: false }
        ],
        cutoffs: [
            {
                max: 35,
                label: "Soberania Circadiana Preservada / Fronteiras Diurnas Saudáveis",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                summary: "Sustenta fronteiras claras entre obrigações diurnas, lazer consciente e repouso noturno, acolhendo a pressão fisiológica da adenosina sem roubar horas do sono."
            },
            {
                max: 52,
                label: "Procrastinação Noturna Moderada / Compensação Pontual de Autonomia",
                badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-300",
                summary: "Em dias de maior sobrecarga ou subjugação emocional, atrasa a hora de dormir em busca de alívio imediato e sensação de posse sobre a própria noite."
            },
            {
                max: 68,
                label: "Procrastinação do Sono Elevada / Rebelião Noturna Estruturada",
                badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
                summary: "Esgotamento pré-frontal (Baumeister/Arnsten) combinado à culpa no ócio diurno (Han/Rosa) transforma a madrugada em consumo passivo gerador de dívida de sono."
            },
            {
                max: 80,
                label: "Recusa Crônica ao Descanso / Exaustão Circadiana e Alienação Temporal",
                badgeClass: "bg-red-100 text-red-800 border-red-300",
                summary: "Ciclo severo de privação voluntária de sono com atropelamento interoceptivo e déficit executivo diurno. Recomenda-se TCC-I, Terapia do Esquema e reestruturação de limites."
            }
        ],
        references: [
            "Arnsten, A. F. T. (2009). Stress signalling pathways that impair prefrontal cortex structure and function. <em>Nature Reviews Neuroscience</em>, 10(6), 410-422.",
            "Baumeister, R. F., & Vohs, K. D. (2007). Self-regulation, ego depletion, and motivation. <em>Social and Personality Psychology Compass</em>, 1(1), 115-128.",
            "Borbély, A. A. (1982). A two process model of sleep regulation. <em>Human Neurobiology</em>, 1(3), 195-204.",
            "Han, B.-C. (2015). <em>Sociedade do Cansaço</em>. Vozes.",
            "Han, B.-C. (2021). <em>O Desaparecimento dos Rituais</em>. Vozes.",
            "Kroese, F. M. et al. (2014). Bedtime procrastination: introducing a new area of procrastination. <em>Frontiers in Psychology</em>, 5, 611.",
            "Kroese, F. M. et al. (2016). Bedtime procrastination: a self-regulation perspective. <em>Journal of Health Psychology</em>, 21(5), 853-862.",
            "Rosa, H. (2019). <em>Aceleração: A Transformação das Estruturas Temporais na Modernidade</em>. Editora UNESP.",
            "Sêneca, L. A. (2006). <em>Sobre a Brevidade da Vida</em>. L&amp;PM.",
            "Sirois, F. M., & Pychyl, T. A. (2013). Procrastination and short-term mood regulation. <em>Social and Personality Psychology Compass</em>, 7(2), 115-127.",
            "Walker, M. (2018). <em>Por Que Nós Dormimos</em>. Intrínseca.",
            "Young, J. E., Klosko, J. S., & Weishaar, M. E. (2008). <em>Terapia do Esquema</em>. Artmed."
        ]
    },
    {
        id: "EMDE_FC",
        code: "T-66",
        shortTitle: "EMDE-FC (Devaneio Excessivo)",
        fullTitle: "Escala Multidimensional de Devaneio Excessivo, Absorção Imaginativa e Fuga Compensatória (EMDE-FC / T-66)",
        cardDescription: "20 itens (4 dimensões). Absorção imersiva na DMN (Somer), recompensa vicária estriatal (Soffer-Dudek/Young), fuga somática (Schimmenti/Hayes) e erosão da agência concreta.",
        category: "Regulação & Estresse",
        icon: "sparkles",
        accentColor: "teal",
        protocolPrefix: "DM-DEF-",
        instruction: "Leia cada afirmação abaixo e assinale o quanto ela reflete seu funcionamento nas <strong>últimas semanas</strong>.",
        options: [
            { value: 1, label: "Discordo Totalmente", desc: "Não reflete" },
            { value: 2, label: "Discordo Parcialmente", desc: "Pouco frequente" },
            { value: 3, label: "Concordo Parcialmente", desc: "Frequente" },
            { value: 4, label: "Concordo Totalmente", desc: "Reflete muito" }
        ],
        subscales: [
            {
                id: "absorcao_dmn",
                label: "Absorção Imaginativa Imersiva e Hiperconectividade da DMN (Somer / Andrews-Hanna)",
                desc: "Fantasias seriadas de alta nitidez, gatilhos musicais/cinestésicos e dificuldade de comutação atencional para a tarefa real.",
                color: "bg-teal-600"
            },
            {
                id: "fantasia_compensatoria",
                label: "Fantasia Compensatória e Recompensa Vicária Estriatal (Soffer-Dudek / Young)",
                desc: "Uso de cenários idealizados de controle, admiração ou vínculo seguro para obter dopamina simbólica sem risco real.",
                color: "bg-indigo-600"
            },
            {
                id: "fuga_somatica",
                label: "Fuga Experiencial e Desacoplamento Somático-Sensorial (Schimmenti / Hayes)",
                desc: "Uso da imersão mental como analgesia contra tédio, solidão ou tensão corporal, com perda da presença no corpo.",
                color: "bg-amber-600"
            },
            {
                id: "erosao_agencia",
                label: "Erosão da Agência Concreta e Desespero da Possibilidade (Kierkegaard / Sartre / Bachelard)",
                desc: "Procrastinação da vida prática pela substituição imaginária e dificuldade de sustentar esforços reais imperfeitos.",
                color: "bg-rose-600"
            }
        ],
        items: [
            { id: 1, text: "Costumo mergulhar em histórias ou cenários mentais tão vívidos e detalhados que perco completamente a noção do tempo ao meu redor.", domain: "absorcao_dmn", domainLabel: "Absorção DMN", reverse: false },
            { id: 2, text: "Ouvir determinadas músicas, andar pelo ambiente ou realizar movimentos repetitivos funciona como gatilho automático para eu 'entrar no meu filme mental'.", domain: "absorcao_dmn", domainLabel: "Absorção DMN", reverse: false },
            { id: 3, text: "Meus devaneios frequentemente seguem roteiros contínuos com personagens, diálogos ou situações que continuo desenvolvendo ao longo de dias ou semanas.", domain: "absorcao_dmn", domainLabel: "Absorção DMN", reverse: false },
            { id: 4, text: "Sinto irritação ou frustração imediata quando alguém ou alguma obrigação externa interrompe o fluxo de uma fantasia em que eu estava imerso(a).", domain: "absorcao_dmn", domainLabel: "Absorção DMN", reverse: false },
            { id: 5, text: "Mesmo tentando me concentrar em leituras, estudos ou conversas, minha mente escorrega repetidamente de volta para o enredo imaginado.", domain: "absorcao_dmn", domainLabel: "Absorção DMN", reverse: false },

            { id: 6, text: "Nos meus devaneios, costumo viver uma versão mais admirada, brilhante, acolhida ou no controle do que consigo sustentar na vida prática.", domain: "fantasia_compensatoria", domainLabel: "Fantasia Compensatória", reverse: false },
            { id: 7, text: "Após sofrer uma humilhação, rejeição ou crítica, passo longo tempo reencenando mentalmente respostas perfeitas ou cenas de reconhecimento compensatório.", domain: "fantasia_compensatoria", domainLabel: "Fantasia Compensatória", reverse: false },
            { id: 8, text: "Sinto um alívio ou euforia momentânea ao fantasiar conquistas ou amores intensos, como se já os tivesse experimentado de fato.", domain: "fantasia_compensatoria", domainLabel: "Fantasia Compensatória", reverse: false },
            { id: 9, text: "Muitas vezes prefiro a segurança previsível do afeto ou da vitória imaginada ao risco de me expor a pessoas reais imperfeitas.", domain: "fantasia_compensatoria", domainLabel: "Fantasia Compensatória", reverse: false },
            { id: 10, text: "Quando termino um episódio intenso de fantasia e olho para o meu cotidiano atual, sinto um choque de vazio, tristeza ou desânimo por contraste.", domain: "fantasia_compensatoria", domainLabel: "Fantasia Compensatória", reverse: false },

            { id: 11, text: "Quando sinto tédio, solidão ou desconforto emocional, recorro quase automaticamente ao devaneio para anestesiar o mal-estar.", domain: "fuga_somatica", domainLabel: "Fuga Somática", reverse: false },
            { id: 12, text: "Durante longos episódios de fantasia, desligo-me de sinais básicos do corpo — como fome, postura cansada ou hora de dormir.", domain: "fuga_somatica", domainLabel: "Fuga Somática", reverse: false },
            { id: 13, text: "Sinto uma urgência forte — parecida com fissura — de ficar sozinho(a) para poder retomar minhas cenas mentais em paz.", domain: "fuga_somatica", domainLabel: "Fuga Somática", reverse: false },
            { id: 14, text: "Escondo ou minimizo o quanto fantasio por vergonha de que outras pessoas considerem esse hábito estranho ou infantil.", domain: "fuga_somatica", domainLabel: "Fuga Somática", reverse: false },
            { id: 15, text: "Mesmo quando decido parar de fantasiar para dormir ou descansar, percebo que retomo o roteiro mental em questão de minutos sem notar.", domain: "fuga_somatica", domainLabel: "Fuga Somática", reverse: false },

            { id: 16, text: "Adio responsabilidades profissionais, acadêmicas ou domésticas importantes porque perco tempo demais imerso(a) nos meus devaneios.", domain: "erosao_agencia", domainLabel: "Erosão Agência", reverse: false },
            { id: 17, text: "Como na fantasia já 'vivi' o resultado pronto, falta-me energia e paciência para atravessar os passos lentos e imperfeitos da construção real.", domain: "erosao_agencia", domainLabel: "Erosão Agência", reverse: false },
            { id: 18, text: "Tenho a sensação recorrente de que estou apenas assistindo ao tempo passar enquanto minha 'vida verdadeira' acontece só dentro da minha cabeça.", domain: "erosao_agencia", domainLabel: "Erosão Agência", reverse: false },
            { id: 19, text: "Evito iniciar projetos criativos ou vínculos novos porque a realidade concreta nunca parece tão vibrante e segura quanto meus roteiros internos.", domain: "erosao_agencia", domainLabel: "Erosão Agência", reverse: false },
            { id: 20, text: "Sinto que preciso recuperar o controle sobre quanto tempo passo fantasiando para conseguir investir de verdade no presente concreto.", domain: "erosao_agencia", domainLabel: "Erosão Agência", reverse: false }
        ],
        cutoffs: [
            {
                max: 35,
                label: "Imaginação Generativa Integrada / Presença Encarnada Preservada",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                summary: "Utiliza a imaginação de forma criativa e pontual sem substituir a vida concreta nem perder a comutação entre a DMN e a ação executiva."
            },
            {
                max: 52,
                label: "Absorção Imaginativa Moderada / Refúgio Compensatório Pontual",
                badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-300",
                summary: "Em momentos de tédio, frustração ou tensão interpessoal, surge o impulso de recorrer a roteiros mentais compensatórios, mantendo acesso ao concreto."
            },
            {
                max: 68,
                label: "Devaneio Excessivo Elevado / Fuga Compensatória Estruturada",
                badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
                summary: "Padrão consistente de absorção na DMN e recompensa vicária estriatal: as fantasias competem com obrigações e amplificam o efeito contraste."
            },
            {
                max: 80,
                label: "Devaneio Excessivo Crônico / Captura Dissociativa e Substituição do Real",
                badgeClass: "bg-red-100 text-red-800 border-red-300",
                summary: "A fantasia assumiu função regulatória central com fissura de isolamento e erosão da agência concreta. Recomenda-se ACT, Terapia do Esquema e avaliação executiva."
            }
        ],
        references: [
            "Andrews-Hanna, J. R., Smallwood, J., & Spreng, R. N. (2014). The default network and self-generated thought. <em>Annals of the New York Academy of Sciences</em>, 1316(1), 29-52.",
            "Bachelard, G. (1988). <em>A Poética do Devaneio</em>. Martins Fontes.",
            "Hayes, S. C., Strosahl, K. D., & Wilson, K. G. (2021). <em>Terapia de Aceitação e Compromisso</em>. Artmed.",
            "Kierkegaard, S. (2010). <em>O Desespero Humano (A Doença para a Morte)</em>. Editora UNESP.",
            "Sartre, J.-P. (1996). <em>O Imaginário: Psicologia Fenomenológica da Imaginação</em>. Ática.",
            "Schimmenti, A., Caretti, V., & Somer, E. (2020). Maladaptive daydreaming: towards a trauma-informed and dissociative perspective. <em>Journal of Trauma &amp; Dissociation</em>, 21(1), 1-14.",
            "Soffer-Dudek, N., & Somer, E. (2018). Trapped in a daydream. <em>Frontiers in Psychiatry</em>, 9, 194.",
            "Somer, E. (2002). Maladaptive daydreaming: a qualitative inquiry. <em>Journal of Contemporary Psychotherapy</em>, 32(2-3), 197-212.",
            "Young, J. E., Klosko, J. S., & Weishaar, M. E. (2008). <em>Terapia do Esquema</em>. Artmed."
        ]
    },
    {
        id: "EMRA_MC",
        code: "T-65",
        shortTitle: "EMRA-MC (Medo da Compaixão)",
        fullTitle: "Escala Multidimensional de Rejeição ao Afeto, Medo da Compaixão e Aversão à Ternura (EMRA-MC / T-65)",
        cardDescription: "20 itens (4 dimensões). Alarme somático à ternura (Porges/Gilbert), deflexão de elogios e defectividade (Young), dívida afetiva (Schore) e fechamento ao encontro Eu-Tu.",
        category: "Regulação & Estresse",
        icon: "heart-handshake",
        accentColor: "teal",
        protocolPrefix: "DM-EMC-",
        instruction: "Leia cada afirmação abaixo e assinale o quanto ela reflete seu funcionamento nos <strong>últimos meses</strong>.",
        options: [
            { value: 1, label: "Discordo Totalmente", desc: "Não reflete" },
            { value: 2, label: "Discordo Parcialmente", desc: "Pouco frequente" },
            { value: 3, label: "Concordo Parcialmente", desc: "Frequente" },
            { value: 4, label: "Concordo Totalmente", desc: "Reflete muito" }
        ],
        subscales: [
            {
                id: "alarme_ternura",
                label: "Desconforto Somático com a Ternura e Alarme Neuroceptivo (Porges / Gilbert)",
                desc: "Ativação fisiológica de defesa, tensão corporal ou impulso de afastamento diante de gestos carinhosos e cuidado genuíno.",
                color: "bg-teal-600"
            },
            {
                id: "deflexao_defectividade",
                label: "Deflexão de Elogios e Esquema de Defectividade (Young / Neff)",
                desc: "Rejeição automática de reconhecimento, uso de humor autodepreciativo e crença de que o afeto alheio resulta de engano.",
                color: "bg-indigo-600"
            },
            {
                id: "divida_afetiva",
                label: "Contabilidade de Dívida Afetiva e Recusa da Gratuidade (Schore / Bowlby)",
                desc: "Incapacidade de acolher cuidado sem retorno imediato e leitura do afeto como obrigação futura ou moeda de troca.",
                color: "bg-amber-600"
            },
            {
                id: "bloqueio_encontro",
                label: "Fechamento ao Encontro Eu-Tu e Bloqueio da Receptividade (Buber / Levinas / bell hooks)",
                desc: "Blindagem existencial contra o toque relacional genuíno e manutenção de distância segura nas trocas humanas.",
                color: "bg-rose-600"
            }
        ],
        items: [
            { id: 1, text: "Quando alguém me olha com ternura, me oferece um abraço demorado ou fala comigo de forma muito acolhedora, meu corpo fica tenso em vez de relaxar.", domain: "alarme_ternura", domainLabel: "Alarme à Ternura", reverse: false },
            { id: 2, text: "Se alguém demonstra compaixão pela minha dor ou me consola quando estou fragilizado(a), sinto um incômodo imediato e vontade de encerrar o momento rapidamente.", domain: "alarme_ternura", domainLabel: "Alarme à Ternura", reverse: false },
            { id: 3, text: "Receber carinho sincero desperta em mim uma sensação estranha de vulnerabilidade perigosa, como se baixar a guarda fosse convidar uma futura ferida.", domain: "alarme_ternura", domainLabel: "Alarme à Ternura", reverse: false },
            { id: 4, text: "Sinto mais facilidade e tranquilidade cuidando dos problemas dos outros do que permitindo que alguém cuide de mim por alguns minutos.", domain: "alarme_ternura", domainLabel: "Alarme à Ternura", reverse: false },
            { id: 5, text: "Logo após um momento raro de intimidade afetiva ou acolhimento profundo, experimento uma 'ressaca emocional' ou impulso de me retrair.", domain: "alarme_ternura", domainLabel: "Alarme à Ternura", reverse: false },

            { id: 6, text: "Quando recebo um elogio sincero sobre meu trabalho, caráter ou aparência, meu reflexo imediato é minimizar ('não foi nada demais', 'foi sorte') ou apontar um defeito.", domain: "deflexao_defectividade", domainLabel: "Deflexão / Young", reverse: false },
            { id: 7, text: "Costumo fazer piadas autodepreciativas ou mudar de assunto sempre que alguém tenta expressar admiração ou gratidão profunda por mim.", domain: "deflexao_defectividade", domainLabel: "Deflexão / Young", reverse: false },
            { id: 8, text: "No fundo, desconfio de que as pessoas só gostam de mim ou me elogiam porque ainda não enxergaram minhas falhas reais.", domain: "deflexao_defectividade", domainLabel: "Deflexão / Young", reverse: false },
            { id: 9, text: "Tenho dificuldade em guardar elogios ou mensagens afetuosas na memória: críticas ficam ecoando por semanas, enquanto reconhecimentos evaporam em minutos.", domain: "deflexao_defectividade", domainLabel: "Deflexão / Young", reverse: false },
            { id: 10, text: "Sinto certo constrangimento ou vergonha ao aceitar palavras gentis sem rebater, como se concordar com um elogio fosse arrogância.", domain: "deflexao_defectividade", domainLabel: "Deflexão / Young", reverse: false },

            { id: 11, text: "Quando alguém faz um gesto gentil, me dá um presente ou me ajuda sem pedir nada em troca, sinto ansiedade até conseguir retribuir o equivalente ou mais.", domain: "divida_afetiva", domainLabel: "Dívida Afetiva", reverse: false },
            { id: 12, text: "Acredito implicitamente que todo afeto gratuito esconde alguma cobrança futura ou expectativa silenciosa que serei obrigado(a) a pagar.", domain: "divida_afetiva", domainLabel: "Dívida Afetiva", reverse: false },
            { id: 13, text: "Sinto que só mereço carinho, descanso ou atenção depois de provar meu valor por meio de esforço exaustivo ou utilidade prática para os outros.", domain: "divida_afetiva", domainLabel: "Dívida Afetiva", reverse: false },
            { id: 14, text: "Quando alguém me escuta pacientemente em um momento difícil, rapidamente desvio a conversa para perguntar como a outra pessoa está, para não 'dar trabalho'.", domain: "divida_afetiva", domainLabel: "Dívida Afetiva", reverse: false },
            { id: 15, text: "Evito aceitar ajuda mesmo estando sobrecarregado(a), pois depender de outro ser humano me faz sentir humilhado(a) ou sem controle.", domain: "divida_afetiva", domainLabel: "Dívida Afetiva", reverse: false },

            { id: 16, text: "Percebo que mantenho um 'vidro invisível' entre mim e quem me ama: eu sei racionalmente que se importam comigo, mas não consigo sentir o afeto entrar.", domain: "bloqueio_encontro", domainLabel: "Bloqueio Eu-Tu", reverse: false },
            { id: 17, text: "A ideia de ser amado(a) exatamente como sou — com minhas fragilidades visíveis — parece irreal ou ameaçadora demais para confiar nela.", domain: "bloqueio_encontro", domainLabel: "Bloqueio Eu-Tu", reverse: false },
            { id: 18, text: "Mesmo rodeado(a) de pessoas afetivas, sinto uma solidão persistente porque bloqueio na porta de entrada o cuidado que tentam me oferecer.", domain: "bloqueio_encontro", domainLabel: "Bloqueio Eu-Tu", reverse: false },
            { id: 19, text: "Tenho medo de que, se eu me acostumar a receber ternura e amparo de alguém, ficarei completamente destruído(a) caso esse vínculo falhe depois.", domain: "bloqueio_encontro", domainLabel: "Bloqueio Eu-Tu", reverse: false },
            { id: 20, text: "Sinto dificuldade até mesmo para ser gentil comigo mesmo(a) nos momentos de erro, pois a ternura interna me parece 'moleza' ou autoengano.", domain: "bloqueio_encontro", domainLabel: "Bloqueio Eu-Tu", reverse: false }
        ],
        cutoffs: [
            {
                max: 35,
                label: "Receptividade Afetiva Aberta / Segurança Vagal no Receber",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                summary: "Acolhe elogios, ternura e apoio legítimo com baixo alarme neuroceptivo, equilibrando discernimento relacional e abertura ao encontro Eu-Tu."
            },
            {
                max: 52,
                label: "Deflexão Pontual de Elogios e Ternura / Cautela Relacional",
                badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-300",
                summary: "Acolhe afeto em contextos previsíveis, mas diante de elogios profundos ou cuidado gratuito surge impulso de minimizar o gesto ou retribuir imediatamente."
            },
            {
                max: 68,
                label: "Medo Elevado da Compaixão Recebida e Esquema de Privação Emocional",
                badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
                summary: "A ternura alheia dispara neurocepção de perigo (Porges/Gilbert), elogios colidem com filtros de defectividade (Young) e a gratuidade gera ansiedade de dívida."
            },
            {
                max: 80,
                label: "Bloqueio Crônico ao Receber Afeto / Alarme Neuroceptivo Diante do Cuidado",
                badgeClass: "bg-red-100 text-red-800 border-red-300",
                summary: "O acolhimento aciona defesa autonômica persistente e retração pós-intimidade. Recomenda-se Terapia Focada na Compaixão (CFT), Terapia do Esquema e regulação polivagal."
            }
        ],
        references: [
            "Bowlby, J. (1989). <em>Uma Base Segura: Aplicações Clínicas da Teoria do Apego</em>. Artes Médicas.",
            "Buber, M. (2001). <em>Eu e Tu</em>. Centauro.",
            "Eisenberger, N. I. (2012). The pain of social disconnection. <em>Nature Reviews Neuroscience</em>, 13(6), 421-434.",
            "Gilbert, P. et al. (2011). Fears of compassion: development of three self-report measures. <em>Psychology and Psychotherapy</em>, 84(3), 239-255.",
            "hooks, b. (2021). <em>Tudo Sobre o Amor: Novas Perspectivas</em>. Elefante.",
            "Levinas, E. (2004). <em>Entre Nós: Ensaios Sobre a Alteridade</em>. Vozes.",
            "Panksepp, J. (2011). The basic emotional circuits of mammalian brains. <em>Neuroscience &amp; Biobehavioral Reviews</em>, 35(9), 1791-1804.",
            "Porges, S. W. (2012). <em>Teoria Polivagal</em>. Senses.",
            "Schore, A. N. (2003). <em>Affect Regulation and the Repair of the Self</em>. W. W. Norton.",
            "Young, J. E., Klosko, J. S., & Weishaar, M. E. (2008). <em>Terapia do Esquema</em>. Artmed."
        ]
    },
    {
        id: "EMCD_EB",
        code: "T-64",
        shortTitle: "EMCD-EB (Cinismo Defensivo)",
        fullTitle: "Escala Multidimensional de Cinismo Defensivo, Previsão Afetiva Negativa e Esperança Bloqueada (EMCD-EB / T-64)",
        cardDescription: "20 itens (4 dimensões). Desvalorização antecipatória (Habênula Lateral/Schultz), armadura de desconfiança (Young), previsão afetiva negativa (Gilbert & Wilson) e bloqueio da esperança lúcida.",
        category: "Regulação & Estresse",
        icon: "shield-alert",
        accentColor: "teal",
        protocolPrefix: "DM-CDE-",
        instruction: "Leia cada afirmação abaixo e assinale o quanto ela reflete seu funcionamento nos <strong>últimos meses</strong>.",
        options: [
            { value: 1, label: "Discordo Totalmente", desc: "Não reflete" },
            { value: 2, label: "Discordo Parcialmente", desc: "Pouco frequente" },
            { value: 3, label: "Concordo Parcialmente", desc: "Frequente" },
            { value: 4, label: "Concordo Totalmente", desc: "Reflete muito" }
        ],
        subscales: [
            {
                id: "desvalorizacao_antecipatoria",
                label: "Desvalorização Antecipatória e Supressão Dopaminérgica (Habênula Lateral / VTA)",
                desc: "Rebaixamento preventivo de expectativas e apagamento do entusiasmo antes de investir para evitar o erro negativo.",
                color: "bg-teal-600"
            },
            {
                id: "armadura_desconfianca",
                label: "Armadura de Desconfiança Relacional e Vigilância à Traição (Ínsula / Young)",
                desc: "Atribuição automática de intenções ocultas, medo de vulnerabilidade afetiva e fechamento preventivo nos vínculos.",
                color: "bg-indigo-600"
            },
            {
                id: "ceticismo_reativo",
                label: "Cinismo Verbal, Sarcasmo Defensivo e Previsão Afetiva Negativa (OFC / Gilbert & Wilson)",
                desc: "Uso da ironia como vidro blindado e superestimação do impacto doloroso de frustrações futuras.",
                color: "bg-amber-600"
            },
            {
                id: "esperanca_bloqueada",
                label: "Fechamento Ontológico e Bloqueio da Esperança Lúcida (Marcel / Bloch / Snyder)",
                desc: "Erosão da capacidade de imaginar rotas alternativas, perda de disponibilidade existencial e estagnação protetora.",
                color: "bg-rose-600"
            }
        ],
        items: [
            { id: 1, text: "Quando surge um projeto, convite ou oportunidade promissora, meu primeiro reflexo é diminuir meu próprio entusiasmo para não me machucar caso dê errado.", domain: "desvalorizacao_antecipatoria", domainLabel: "Desvalorização / LHb", reverse: false },
            { id: 2, text: "Repito para mim mesmo(a) que 'quem não espera nada nunca se decepciona', usando essa regra para evitar me animar com qualquer novidade.", domain: "desvalorizacao_antecipatoria", domainLabel: "Desvalorização / LHb", reverse: false },
            { id: 3, text: "Mesmo antes de tentar algo importante, meu cérebro já encontra defeitos no resultado futuro para justificar por que não vale a pena me dedicar de verdade.", domain: "desvalorizacao_antecipatoria", domainLabel: "Desvalorização / LHb", reverse: false },
            { id: 4, text: "Sinto certo constrangimento ou vergonha ao me ver empolgado(a) com alguma possibilidade boa, como se estar animado(a) fosse sinal de ingenuidade.", domain: "desvalorizacao_antecipatoria", domainLabel: "Desvalorização / LHb", reverse: false },
            { id: 5, text: "Tenho dificuldade de celebrar pequenas vitórias porque uma voz interna insiste que 'logo algo ruim virá equilibrar a conta'.", domain: "desvalorizacao_antecipatoria", domainLabel: "Desvalorização / LHb", reverse: false },

            { id: 6, text: "Quando alguém se mostra genuinamente gentil ou disponível comigo, desconfio automaticamente de que há um interesse escondido por trás.", domain: "armadura_desconfianca", domainLabel: "Desconfiança / Young", reverse: false },
            { id: 7, text: "Mantenho distância emocional calculada mesmo em relações próximas porque acredito que, cedo ou tarde, as pessoas decepcionam ou traem a confiança.", domain: "armadura_desconfianca", domainLabel: "Desconfiança / Young", reverse: false },
            { id: 8, text: "Evito pedir ajuda ou demonstrar que algo realmente me importa, pois sinto que mostrar necessidade entrega armas ao outro.", domain: "armadura_desconfianca", domainLabel: "Desconfiança / Young", reverse: false },
            { id: 9, text: "Quando alguém erra comigo e tenta reparar o vínculo, custa-me acreditar que a mudança seja sincera — interpreto quase tudo como teatro temporário.", domain: "armadura_desconfianca", domainLabel: "Desconfiança / Young", reverse: false },
            { id: 10, text: "Percebo que minha frieza ou ceticismo precoce acaba afastando pessoas bem-intencionadas, o que depois reforça minha crença de que 'no fim estamos sempre sós'.", domain: "armadura_desconfianca", domainLabel: "Desconfiança / Young", reverse: false },

            { id: 11, text: "Uso humor ácido, sarcasmo ou comentários desencantados em conversas sérias para evitar revelar o que realmente sinto ou desejo.", domain: "ceticismo_reativo", domainLabel: "Sarcasmo / Previsão", reverse: false },
            { id: 12, text: "Ao imaginar uma possível tentativa que dê errado, sinto que a vergonha e a dor da decepção seriam quase insuportáveis — por isso prefiro nem tentar.", domain: "ceticismo_reativo", domainLabel: "Sarcasmo / Previsão", reverse: false },
            { id: 13, text: "Sinto uma irritação sutil diante de pessoas entusiasmadas ou idealistas, com vontade de 'trazê-las para a realidade dura' antes que se frustrem.", domain: "ceticismo_reativo", domainLabel: "Sarcasmo / Previsão", reverse: false },
            { id: 14, text: "Frequentemente confundo amargura ou pessimismo crônico com 'lucidez realista', sentindo que acreditar no melhor seria burrice.", domain: "ceticismo_reativo", domainLabel: "Sarcasmo / Previsão", reverse: false },
            { id: 15, text: "Prefiro antecipar que tudo vai falhar para ter o conforto estranho de pensar 'eu já sabia', em vez de lidar com a vulnerabilidade da dúvida.", domain: "ceticismo_reativo", domainLabel: "Sarcasmo / Previsão", reverse: false },

            { id: 16, text: "Sinto que já me decepcionei tantas vezes no passado que perdi a capacidade genuína de acreditar que meu futuro possa ser diferente do meu histórico.", domain: "esperanca_bloqueada", domainLabel: "Esperança Bloqueada", reverse: false },
            { id: 17, text: "Quando um plano encontra obstáculos, concluo rapidamente que 'nada funciona mesmo' em vez de buscar rotas alternativas possíveis.", domain: "esperanca_bloqueada", domainLabel: "Esperança Bloqueada", reverse: false },
            { id: 18, text: "Olho para metas pessoais ou sonhos antigos como se pertencessem a outra pessoa mais ingênua que deixei para trás para sobreviver.", domain: "esperanca_bloqueada", domainLabel: "Esperança Bloqueada", reverse: false },
            { id: 19, text: "Sinto que minha armadura me protegeu de novas feridas, mas deixou minha vida cinzenta, previsível e sem encantamento real.", domain: "esperanca_bloqueada", domainLabel: "Esperança Bloqueada", reverse: false },
            { id: 20, text: "Tenho dificuldade de sustentar esforço em direção ao que valorizo sem exigir antes uma garantia absoluta de que não vou me frustrar.", domain: "esperanca_bloqueada", domainLabel: "Esperança Bloqueada", reverse: false }
        ],
        cutoffs: [
            {
                max: 35,
                label: "Discernimento Aberto / Esperança Lúcida Preservada",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                summary: "Equilibra senso crítico e disponibilidade afetiva sem recorrer à blindagem do cinismo defensivo nem apagar a motivação antecipatória."
            },
            {
                max: 52,
                label: "Blindagem Cínica Inicial / Desvalorização Antecipatória Pontual",
                badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-300",
                summary: "Diante de metas incertas ou situações vulneráveis, surge o impulso de rebaixar expectativas e usar ironia protetora, mantendo acesso à esperança lúcida."
            },
            {
                max: 68,
                label: "Cinismo Defensivo Elevado / Armadura de Desencanto e Desconfiança",
                badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
                summary: "A Habênula Lateral freia o entusiasmo antecipatório, o Esquema de Desconfiança filtra vínculos com suspeita e o sarcasmo substitui a exposição afetiva."
            },
            {
                max: 80,
                label: "Cinismo Defensivo Crônico / Fechamento Ontológico e Bloqueio da Esperança",
                badgeClass: "bg-red-100 text-red-800 border-red-300",
                summary: "A armadura contra decepções tornou-se basal: há supressão severa do prazer antecipatório e superestimação da dor futura. Recomenda-se Terapia do Esquema e ACT."
            }
        ],
        references: [
            "Bloch, E. (2005). <em>O Princípio Esperança</em> (v. 1). Contraponto / EdUERJ.",
            "Gilbert, D. T., & Wilson, T. D. (2007). Prospection: experiencing the future. <em>Science</em>, 317(5843), 1351-1354.",
            "Marcel, G. (1944). <em>Homo Viator: Prolégomènes à une métaphysique de l'espérance</em>. Aubier.",
            "Matsumoto, M., & Hikosaka, O. (2007). Lateral habenula as a source of negative reward signals in dopamine neurons. <em>Nature</em>, 447, 1111-1115.",
            "Schultz, W. (2016). Dopamine reward prediction error coding. <em>Dialogues in Clinical Neuroscience</em>, 18(1), 23-32.",
            "Snyder, C. R. (2002). Hope theory: rainbows in the mind. <em>Psychological Inquiry</em>, 13(4), 249-275.",
            "Young, J. E., Klosko, J. S., & Weishaar, M. E. (2008). <em>Terapia do Esquema: Guia de Técnicas Cognitivo-Comportamentais Inovadoras</em>. Artmed."
        ]
    },
    {
        id: "EMCF_EM",
        code: "T-63",
        shortTitle: "EMCF-EM (Congelamento Funcional)",
        fullTitle: "Escala Multidimensional de Congelamento Funcional e Exaustão Mascarada (EMCF-EM / T-63)",
        cardDescription: "20 itens (4 dimensões). Co-ativação polivagal (Porges), piloto automático no estriado (Yin & Knowlton), anestesia interoceptiva (vlPAG/Ínsula) e clausura silenciosa.",
        category: "Regulação & Estresse",
        icon: "snowflake",
        accentColor: "teal",
        protocolPrefix: "DM-FFZ-",
        instruction: "Leia cada afirmação abaixo e assinale o quanto ela reflete seu funcionamento nos <strong>últimos meses</strong>.",
        options: [
            { value: 1, label: "Discordo Totalmente", desc: "Não reflete" },
            { value: 2, label: "Discordo Parcialmente", desc: "Pouco frequente" },
            { value: 3, label: "Concordo Parcialmente", desc: "Frequente" },
            { value: 4, label: "Concordo Totalmente", desc: "Reflete muito" }
        ],
        subscales: [
            {
                id: "coativacao_polivagal",
                label: "Co-Ativação Autonômica (Acelerador Simpático + Freio Dorsal / Porges)",
                desc: "Sensação simultânea de urgência mental acelerada e imobilidade corporal diante do que exige início ou escolha.",
                color: "bg-teal-600"
            },
            {
                id: "piloto_automatico",
                label: "Piloto Automático Estriatal e Fachada Funcional (Yin & Knowlton)",
                desc: "Manutenção mecânica de obrigações externas e aparência de normalidade enquanto a iniciativa autoral trava.",
                color: "bg-indigo-600"
            },
            {
                id: "embotamento_insula",
                label: "Anestesia Interoceptiva e Desconexão Somática (vlPAG / Ínsula Anterior)",
                desc: "Sensação de estar atrás de um vidro, amortecimento de necessidades fisiológicas e fuga em estímulos passivos.",
                color: "bg-amber-600"
            },
            {
                id: "clausura_existencial",
                label: "Clausura Silenciosa e Bloqueio do Conatus (Kierkegaard / Levine)",
                desc: "Encerramento interior atrás da aparência normal, vida em modo de espera e bloqueio da potência vital.",
                color: "bg-rose-600"
            }
        ],
        items: [
            { id: 1, text: "Sinto meu corpo pesado e travado na cadeira ou no sofá, mesmo enquanto minha mente corre acelerada listando tudo o que eu deveria estar fazendo.", domain: "coativacao_polivagal", domainLabel: "Co-Ativação Polivagal", reverse: false },
            { id: 2, text: "É como se eu estivesse pisando no acelerador e no freio ao mesmo tempo: sinto tensão na mandíbula, ombros ou estômago, mas não consigo gerar impulso para agir.", domain: "coativacao_polivagal", domainLabel: "Co-Ativação Polivagal", reverse: false },
            { id: 3, text: "Quando tento me cobrar disciplina mais dura ou criar metas rígidas para sair da inércia, percebo que paraliso ainda mais em vez de ganhar energia.", domain: "coativacao_polivagal", domainLabel: "Co-Ativação Polivagal", reverse: false },
            { id: 4, text: "Mesmo após dormir oito ou mais horas, acordo com uma fadiga opaca e densa que não melhora com descanso comum nem com café.", domain: "coativacao_polivagal", domainLabel: "Co-Ativação Polivagal", reverse: false },
            { id: 5, text: "Pequenos imprevistos ou novas demandas simples despertam em mim uma vontade súbita de 'desligar' ou sumir por dentro para não ter que lidar com mais nada.", domain: "coativacao_polivagal", domainLabel: "Co-Ativação Polivagal", reverse: false },

            { id: 6, text: "Para quem olha de fora, minha vida parece organizada e produtiva, mas sinto que estou apenas cumprindo roteiros mínimos no piloto automático.", domain: "piloto_automatico", domainLabel: "Piloto Estriatal", reverse: false },
            { id: 7, text: "Consigo entregar o trabalho obrigatório por pressão externa ou hábito, mas travo completamente diante de projetos pessoais, decisões de carreira ou cuidados próprios.", domain: "piloto_automatico", domainLabel: "Piloto Estriatal", reverse: false },
            { id: 8, text: "Muitas vezes respondo mensagens profissionais rápido por reflexo, mas deixo mensagens de amigos ou familiares sem resposta por dias porque exigem presença emocional real.", domain: "piloto_automatico", domainLabel: "Piloto Estriatal", reverse: false },
            { id: 9, text: "Como ainda dou conta das contas e do emprego, sinto vergonha de admitir minha exaustão e acabo me chamando de preguiçoso(a) em silêncio.", domain: "piloto_automatico", domainLabel: "Piloto Estriatal", reverse: false },
            { id: 10, text: "Ao fim de semanas inteiras de 'alta funcionalidade', percebo que não me lembro de ter sentido entusiasmo genuíno ou presença viva em quase nenhum momento.", domain: "piloto_automatico", domainLabel: "Piloto Estriatal", reverse: false },

            { id: 11, text: "Tenho a impressão frequente de observar minha rotina por trás de uma placa de vidro, com certo entorpecimento entre o que acontece e o que eu sinto.", domain: "embotamento_insula", domainLabel: "Anestesia / vlPAG", reverse: false },
            { id: 12, text: "Passo horas ignorando sinais básicos do corpo (sede, fome, vontade de ir ao banheiro, dor postural) sem notar, até que fiquem extremos.", domain: "embotamento_insula", domainLabel: "Anestesia / vlPAG", reverse: false },
            { id: 13, text: "No tempo livre, fico preso(a) em rolagem passiva de vídeos curtos ou séries por horas — não por prazer real, mas como anestesia para não sentir o peso do dia.", domain: "embotamento_insula", domainLabel: "Anestesia / vlPAG", reverse: false },
            { id: 14, text: "Tanto eventos muito ruins quanto boas notícias parecem bater em uma camada de algodão dentro de mim, sem gerar grande alegria nem grande choro.", domain: "embotamento_insula", domainLabel: "Anestesia / vlPAG", reverse: false },
            { id: 15, text: "Sinto dificuldade física até para começar atividades simples de autocuidado que sei que me fariam bem (tomar banho, cozinhar, sair para caminhar).", domain: "embotamento_insula", domainLabel: "Anestesia / vlPAG", reverse: false },

            { id: 16, text: "Evito conversar abertamente com pessoas próximas sobre o quanto estou travado(a) por dentro, mantendo uma fachada serena e competente para não preocupar nem parecer frágil.", domain: "clausura_existencial", domainLabel: "Clausura / Conatus", reverse: false },
            { id: 17, text: "Sinto que minha vida está em 'modo de espera' ou sobrevivência provisória — apenas atravessando uma semana após a outra até que algo externo mude.", domain: "clausura_existencial", domainLabel: "Clausura / Conatus", reverse: false },
            { id: 18, text: "O pensamento de começar algo novo, espontâneo ou criativo me provoca menos curiosidade e mais sensação imediata de peso intransponível.", domain: "clausura_existencial", domainLabel: "Clausura / Conatus", reverse: false },
            { id: 19, text: "Mesmo quando tenho um dia totalmente livre sem cobranças, não consigo relaxar de fato nem usar o tempo para algo que me faça sentir vivo(a).", domain: "clausura_existencial", domainLabel: "Clausura / Conatus", reverse: false },
            { id: 20, text: "Tenho a sensação de que gastei tanta energia sustentando minha funcionalidade aparente que não sobrou quase nada para habitar minha própria existência.", domain: "clausura_existencial", domainLabel: "Clausura / Conatus", reverse: false }
        ],
        cutoffs: [
            {
                max: 35,
                label: "Regulação Autonômica Fluida / Conatus Preservado",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                summary: "Alterna entre mobilização executiva e repouso reparador sem recorrer ao congelamento funcional nem à anestesia interoceptiva crônica."
            },
            {
                max: 52,
                label: "Desgaste Mascarado Inicial / Sinais de Co-Ativação Pontual",
                badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-300",
                summary: "Sob períodos de alta demanda, o organismo combina urgência simpática com micro-freios dorsais, mantendo entregas mínimas à custa de cansaço opaco."
            },
            {
                max: 68,
                label: "Congelamento Funcional Elevado / Piloto Automático Estriatal",
                badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
                summary: "O Estriado Dorsolateral sustenta obrigações mínimas no automático enquanto a vlPAG e o complexo vagal dorsal amortecem a interocepção, bloqueando a iniciativa pré-frontal."
            },
            {
                max: 80,
                label: "Congelamento Funcional Crônico / Clausura Autonômica e Bloqueio do Conatus",
                badgeClass: "bg-red-100 text-red-800 border-red-300",
                summary: "A co-ativação entre alerta simpático e imobilização dorsal tornou-se basal: há desconexão somática severa e aprisionamento da potência de agir. Recomenda-se abordagem somática, polivagal e ACT."
            }
        ],
        references: [
            "Dana, D. (2020). <em>A Teoria Polivagal na Terapia: Envolvendo o Ritmo da Regulação</em>. nVersos.",
            "Kozlowska, K., Walker, P., McLean, L., & Carrive, P. (2015). Fear and the defense cascade: clinical implications and management. <em>Harvard Review of Psychiatry</em>, 23(4), 263-287.",
            "Levine, P. A. (2012). <em>Uma Voz Sem Palavras: Como o Corpo Libera o Trauma e Restaura o Bem-Estar</em>. Summus.",
            "Porges, S. W. (2012). <em>Teoria Polivagal: Fundamentos Neurofisiológicos das Emoções, Apego, Comunicação e Autorregulação</em>. Senses.",
            "Yin, H. H., & Knowlton, B. J. (2006). The role of the basal ganglia in habit formation. <em>Nature Reviews Neuroscience</em>, 7(6), 464-476."
        ]
    },
    {
        id: "EMRP_AS",
        code: "T-62",
        shortTitle: "EMRP-AS (Ruminação Pós-Evento)",
        fullTitle: "Escala Multidimensional de Ruminação Pós-Evento e Autópsia Social (EMRP-AS / T-62)",
        cardDescription: "20 itens (4 dimensões). Reencenação episódica na DMN, perspectiva do observador (Clark & Wells), autópsia contrafactual (OFC) e bloqueio do esquecimento ativo.",
        category: "Regulação & Estresse",
        icon: "rotate-ccw",
        accentColor: "teal",
        protocolPrefix: "DM-PEP-",
        instruction: "Leia cada afirmação abaixo e assinale o quanto ela reflete seu funcionamento habitual após interações sociais nos <strong>últimos meses</strong>.",
        options: [
            { value: 1, label: "Discordo Totalmente", desc: "Não reflete" },
            { value: 2, label: "Discordo Parcialmente", desc: "Pouco frequente" },
            { value: 3, label: "Concordo Parcialmente", desc: "Frequente" },
            { value: 4, label: "Concordo Totalmente", desc: "Reflete muito" }
        ],
        subscales: [
            {
                id: "reencenacao_dmn",
                label: "Reencenação Episódica Compulsiva (DMN / Hipocampo)",
                desc: "Repetição involuntária de diálogos, entonações e gestos horas ou dias após o encerramento de uma interação social.",
                color: "bg-teal-600"
            },
            {
                id: "leitura_mental_vergonha",
                label: "Viés de Leitura Mental e Vergonha Retrospectiva (Clark & Wells / dACC)",
                desc: "Interpretação punitiva de sinais sociais neutros e reconstrução da cena sob a perspectiva distorcida do observador.",
                color: "bg-indigo-600"
            },
            {
                id: "autopsia_contrafactual",
                label: "Autópsia Contrafactual e Desejo de Reescrever (OFC / \"E se...\")",
                desc: "Simulação obsessiva de respostas ideais não dadas e tentativa estéril de editar mentalmente um passado já consumado.",
                color: "bg-amber-600"
            },
            {
                id: "bloqueio_esquecimento",
                label: "Bloqueio do Esquecimento Ativo e Hiperalerta Noturno (Nietzsche / Reconsolidação)",
                desc: "Dificuldade em encerrar psiquicamente o episódio, impacto no sono e regravação punitiva da memória.",
                color: "bg-rose-600"
            }
        ],
        items: [
            { id: 1, text: "Após uma conversa importante, reunião ou encontro social, minha mente volta a repassar repetidamente o que eu disse e fiz, como um filme que não desliga.", domain: "reencenacao_dmn", domainLabel: "Reencenação Episódica", reverse: false },
            { id: 2, text: "Costumo reler várias vezes mensagens ou e-mails que já enviei para verificar se o tom pareceu seco, estranho ou inadequado.", domain: "reencenacao_dmn", domainLabel: "Reencenação Episódica", reverse: false },
            { id: 3, text: "Mesmo quando tento me distrair com trabalho ou lazer, trechos de um diálogo encerrado invadem minha atenção de forma automática.", domain: "reencenacao_dmn", domainLabel: "Reencenação Episódica", reverse: false },
            { id: 4, text: "Ao me lembrar de uma interação, foco quase exclusivamente em um pequeno tropeço ou silêncio constrangedor e apago os momentos em que tudo fluiu bem.", domain: "reencenacao_dmn", domainLabel: "Reencenação Episódica", reverse: false },
            { id: 5, text: "Sinto que preciso 'analisar tudo até o fim' depois de sair de um ambiente social para tentar entender se me comportei de maneira aceitável.", domain: "reencenacao_dmn", domainLabel: "Reencenação Episódica", reverse: false },

            { id: 6, text: "Quando relembro um encontro, imagino a cena vista de fora e tenho a sensação nítida de que pareci tolo(a), ansioso(a) ou desajeitado(a) aos olhos dos outros.", domain: "leitura_mental_vergonha", domainLabel: "Vergonha / dACC", reverse: false },
            { id: 7, text: "Se alguém demora a responder uma mensagem ou exibe um rosto sério durante uma conversa, concluo rapidamente que disse algo errado ou desagradável.", domain: "leitura_mental_vergonha", domainLabel: "Vergonha / dACC", reverse: false },
            { id: 8, text: "Muitas vezes sinto uma onda súbita de vergonha física (calor no rosto, aperto no peito) ao recordar uma fala antiga que ninguém mais parece lembrar.", domain: "leitura_mental_vergonha", domainLabel: "Vergonha / dACC", reverse: false },
            { id: 9, text: "Costumo assumir que comentários neutros ou olhares breves das pessoas depois que eu falo significam reprovação silenciosa ou tédio com a minha presença.", domain: "leitura_mental_vergonha", domainLabel: "Vergonha / dACC", reverse: false },
            { id: 10, text: "Mesmo quando recebo um retorno positivo após uma exposição ou conversa, desconfio que foi apenas educação e continuo procurando onde falhei.", domain: "leitura_mental_vergonha", domainLabel: "Vergonha / dACC", reverse: false },

            { id: 11, text: "Passo longos minutos ensaiando mentalmente respostas mais inteligentes, firmes ou elegantes que eu 'deveria ter dado' na hora da conversa.", domain: "autopsia_contrafactual", domainLabel: "Autópsia Contrafactual", reverse: false },
            { id: 12, text: "Fico preso(a) em pensamentos do tipo 'se eu não tivesse falado aquilo, tudo teria sido diferente', mesmo quando não há nada para corrigir.", domain: "autopsia_contrafactual", domainLabel: "Autópsia Contrafactual", reverse: false },
            { id: 13, text: "Sinto forte impulso de mandar uma mensagem extra horas depois para me justificar ou esclarecer algo que provavelmente ninguém interpretou mal.", domain: "autopsia_contrafactual", domainLabel: "Autópsia Contrafactual", reverse: false },
            { id: 14, text: "Acredito que, se eu ficar remoendo meus erros sociais com rigor suficiente, conseguirei evitar passar vergonha novamente no futuro.", domain: "autopsia_contrafactual", domainLabel: "Autópsia Contrafactual", reverse: false },
            { id: 15, text: "Quanto mais analiso o que deveria ter feito em uma situação passada, mais incompetente ou ansioso(a) me sinto para o próximo encontro.", domain: "autopsia_contrafactual", domainLabel: "Autópsia Contrafactual", reverse: false },

            { id: 16, text: "Ao deitar para dormir depois de um dia cheio de interações, meu cérebro liga um tribunal retrospectivo que atrasa o sono ou me acorda de madrugada.", domain: "bloqueio_esquecimento", domainLabel: "Bloqueio Noturno", reverse: false },
            { id: 17, text: "Tenho grande dificuldade de 'virar a página' após uma gafe leve ou mal-entendido social, carregando o mal-estar por dias inteiros.", domain: "bloqueio_esquecimento", domainLabel: "Bloqueio Noturno", reverse: false },
            { id: 18, text: "Lembro com detalhes dolorosos de constrangimentos sociais ocorridos há anos, e quando eles surgem ainda me sinto tão mal quanto na época.", domain: "bloqueio_esquecimento", domainLabel: "Bloqueio Noturno", reverse: false },
            { id: 19, text: "Acabo evitando novos convites, falas em grupo ou encontros espontâneos para não ter de enfrentar o desgaste mental de ficar me julgando depois.", domain: "bloqueio_esquecimento", domainLabel: "Bloqueio Noturno", reverse: false },
            { id: 20, text: "Sinto que o peso das conversas antigas que não consigo soltar rouba a espontaneidade e a alegria de estar presente com as pessoas hoje.", domain: "bloqueio_esquecimento", domainLabel: "Bloqueio Noturno", reverse: false }
        ],
        cutoffs: [
            {
                max: 35,
                label: "Encerramento Saudável / Esquecimento Ativo Preservado",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                summary: "Processa interações sociais e eventuais gafes sem ficar preso ao tribunal retrospectivo, preservando a força plástica do esquecimento ativo (Nietzsche) e o repouso noturno."
            },
            {
                max: 52,
                label: "Autópsia Social Pontual / Revisão Pós-Evento Moderada",
                badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-300",
                summary: "Após situações de maior exposição, a DMN tende a revisar falas e buscar sinais de aprovação, mas ainda consegue encerrar o episódio após algum tempo."
            },
            {
                max: 68,
                label: "Ruminação Pós-Evento Elevada / Loop de Autópsia Social",
                badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
                summary: "Padrão consistente do ciclo de Clark & Wells: a perspectiva do observador e a simulação contrafactual no OFC reabrem conversas encerradas, gerando vergonha somática e desgaste noturno."
            },
            {
                max: 80,
                label: "Autópsia Social Crônica / Sequestro da DMN e Bloqueio do Presente",
                badgeClass: "bg-red-100 text-red-800 border-red-300",
                summary: "A memória episódica e o alarme de dor social (dACC/Ínsula) mantêm encontros passados abertos indefinidamente, prejudicando o sono e levando à evitação social. Recomenda-se TCC para ansiedade social / ACT."
            }
        ],
        references: [
            "Abbott, M. J., & Rapee, R. M. (2004). Post-event rumination and negative self-appraisal in social phobia before and after treatment. <em>Journal of Abnormal Psychology</em>, 113(1), 136-144.",
            "Brozovich, F., & Heimberg, R. G. (2008). An analysis of post-event processing in social anxiety disorder. <em>Clinical Psychology Review</em>, 28(6), 891-903.",
            "Clark, D. M., & Wells, A. (1995). A cognitive model of social phobia. In R. G. Heimberg et al. (Eds.), <em>Social Phobia: Diagnosis, Assessment, and Treatment</em> (pp. 69-93). Guilford Press.",
            "Nader, K., Schafe, G. E., & Le Doux, J. E. (2000). Fear memories require protein synthesis in the amygdala for reconsolidation after retrieval. <em>Nature</em>, 406, 722-726."
        ]
    },
    {
        id: "EMIT_FE",
        code: "T-61",
        shortTitle: "EMIT-FE (Intolerância ao Tédio)",
        fullTitle: "Escala de Intolerância ao Tédio, Fome de Estímulos e Desconexão Contemplativa (EMIT-FE / T-61)",
        cardDescription: "20 itens (4 dimensões). Fome dopaminérgica de estímulos, aversão ao silêncio interior (Wilson), falha atencional (Ínsula–CEN) e erosão contemplativa.",
        category: "Funções Executivas",
        icon: "sparkles",
        accentColor: "teal",
        protocolPrefix: "DM-TED-",
        instruction: "Leia cada afirmação abaixo e assinale o quanto ela reflete seu funcionamento habitual diante de pausas e silêncio nos <strong>últimos meses</strong>.",
        options: [
            { value: 1, label: "Discordo Totalmente", desc: "Não reflete" },
            { value: 2, label: "Discordo Parcialmente", desc: "Pouco frequente" },
            { value: 3, label: "Concordo Parcialmente", desc: "Frequente" },
            { value: 4, label: "Concordo Totalmente", desc: "Reflete muito" }
        ],
        subscales: [
            {
                id: "fome_estimulos",
                label: "Fome de Estímulos e Busca Dopaminérgica (Estriado / Hipernovidade)",
                desc: "Reflexo automático de checar telas em micro-pausas, necessidade de ruído de fundo contínuo e dependência de novidade fásica.",
                color: "bg-teal-600"
            },
            {
                id: "aversao_silencio",
                label: "Aversão ao Silêncio Interior e Fuga do Pensamento (Wilson / DMN)",
                desc: "Desconforto agudo ao ficar a sós com a própria consciência sem distrações e uso de estímulos externos para silenciar emoções internas.",
                color: "bg-indigo-600"
            },
            {
                id: "falha_atencional",
                label: "Falha de Engajamento Atencional (Eastwood / Ínsula–CEN)",
                desc: "Incapacidade de sustentar interesse em atividades de cadência lenta, bloqueio executivo no arranque e sensação de tempo arrastado.",
                color: "bg-amber-600"
            },
            {
                id: "erosao_contemplativa",
                label: "Erosão Contemplativa e Inquietação Somática (Pascal / Han)",
                desc: "Perda da capacidade de descanso reparador no ócio, sensação de culpa ao desacelerar e desaparecimento da incubação criativa.",
                color: "bg-rose-600"
            }
        ],
        items: [
            { id: 1, text: "Basta esperar trinta segundos em uma fila, semáforo ou carregamento de página para minha mão buscar automaticamente o celular.", domain: "fome_estimulos", domainLabel: "Fome de Estímulos", reverse: false },
            { id: 2, text: "Preciso manter algum som de fundo (vídeos, podcasts, música ou televisão) ligado durante tarefas simples ou até para dormir, pois o silêncio me incomoda.", domain: "fome_estimulos", domainLabel: "Fome de Estímulos", reverse: false },
            { id: 3, text: "Costumo alternar rapidamente entre várias abas, aplicativos ou vídeos curtos quando um conteúdo leva mais de alguns segundos para me prender.", domain: "fome_estimulos", domainLabel: "Fome de Estímulos", reverse: false },
            { id: 4, text: "Ao assistir a um filme ou ouvir uma aula, sinto forte impulso de checar mensagens ou rolar outro feed ao mesmo tempo para 'preencher' o ritmo.", domain: "fome_estimulos", domainLabel: "Fome de Estímulos", reverse: false },
            { id: 5, text: "Quando fico sem acesso à internet ou a distrações imediatas, sinto uma espécie de 'coceira mental' em busca de qualquer estímulo novo.", domain: "fome_estimulos", domainLabel: "Fome de Estímulos", reverse: false },

            { id: 6, text: "Ficar dez ou quinze minutos sentado(a) em silêncio absoluto, apenas com os próprios pensamentos e sem nada para fazer, parece-me penoso ou angustiante.", domain: "aversao_silencio", domainLabel: "Aversão ao Silêncio", reverse: false },
            { id: 7, text: "Quando o ambiente fica quieto demais, minha mente imediatamente traz preocupações, lembranças incômodas ou autocríticas que me fazem buscar uma distração.", domain: "aversao_silencio", domainLabel: "Aversão ao Silêncio", reverse: false },
            { id: 8, text: "Percebo que preencho minha agenda ou consumo conteúdo compulsivamente principalmente para não entrar em contato com o que estou sentindo por dentro.", domain: "aversao_silencio", domainLabel: "Aversão ao Silêncio", reverse: false },
            { id: 9, text: "Prefiro realizar uma tarefa irritante, cansativa ou até causar um pequeno conflito ao meu redor do que permanecer em ociosidade silenciosa.", domain: "aversao_silencio", domainLabel: "Aversão ao Silêncio", reverse: false },
            { id: 10, text: "Ao final de um dia exaustivo, mesmo sem energia, continuo consumindo estímulos até tarde porque desligar tudo me deixa desconfortável comigo mesmo(a).", domain: "aversao_silencio", domainLabel: "Aversão ao Silêncio", reverse: false },

            { id: 11, text: "Tenho grande dificuldade em ler um livro denso ou estudar por mais de dez minutos seguidos sem que o cérebro comece a 'implorar' por uma pausa estimulante.", domain: "falha_atencional", domainLabel: "Falha Atencional", reverse: false },
            { id: 12, text: "Muitas vezes sinto tédio profundo mesmo estando cercado(a) de opções de lazer, cursos ou entretenimento, sem conseguir me conectar com nenhuma delas.", domain: "falha_atencional", domainLabel: "Falha Atencional", reverse: false },
            { id: 13, text: "Atividades cotidianas de ritmo natural (cozinhar em silêncio, caminhar sem fones, conversar sem checar o telefone) parecem-me lentas demais e quase irritantes.", domain: "falha_atencional", domainLabel: "Falha Atencional", reverse: false },
            { id: 14, text: "Costumo acelerar áudios e vídeos para 1.5x ou 2x porque a cadência normal da fala humana me provoca impaciência atencional.", domain: "falha_atencional", domainLabel: "Falha Atencional", reverse: false },
            { id: 15, text: "Quando tento focar em uma tarefa importante que exige paciência inicial, sinto um peso físico na cabeça e desisto nos primeiros minutos por tédio.", domain: "falha_atencional", domainLabel: "Falha Atencional", reverse: false },

            { id: 16, text: "Mesmo em momentos legítimos de descanso ou fim de semana, sinto inquietação no corpo e culpa por 'não estar produzindo ou consumindo algo útil'.", domain: "erosao_contemplativa", domainLabel: "Erosão Contemplativa", reverse: false },
            { id: 17, text: "Quase nunca me permito contemplar uma paisagem, o céu ou uma obra de arte sem tentar fotografar, postar ou passar rapidamente para a próxima coisa.", domain: "erosao_contemplativa", domainLabel: "Erosão Contemplativa", reverse: false },
            { id: 18, text: "Percebo que minha capacidade de ter ideias originais, devanear livremente ou refletir com profundidade sobre a própria vida diminuiu nos últimos anos.", domain: "erosao_contemplativa", domainLabel: "Erosão Contemplativa", reverse: false },
            { id: 19, text: "Quando passo horas preenchendo o tédio com estímulos digitais, termino mais drenado(a), irritado(a) e vazio(a) do que quando comecei.", domain: "erosao_contemplativa", domainLabel: "Erosão Contemplativa", reverse: false },
            { id: 20, text: "Sinto que perdi o prazer simples de 'apenas estar presente' em um lugar tranquilo sem precisar fazer nada para justificar aquele momento.", domain: "erosao_contemplativa", domainLabel: "Erosão Contemplativa", reverse: false }
        ],
        cutoffs: [
            {
                max: 35,
                label: "Presença Contemplativa Preservada / Baixa Intolerância ao Tédio",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                summary: "Tolera com serenidade o silêncio interior e os intervalos sem estímulos digitais, preservando a alternância saudável entre Rede Executiva (CEN) e Rede de Modo Padrão (DMN)."
            },
            {
                max: 52,
                label: "Inquietação Atencional Moderada / Fome Pontual de Estímulos",
                badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-300",
                summary: "Sustenta atividades estruturadas, mas já manifesta reflexo condicionado de preencher lacunas de espera com telas ou áudios acelerados, reduzindo momentos de incubação contemplativa."
            },
            {
                max: 68,
                label: "Intolerância Elevada ao Tédio / Dependência de Hiperestimulação",
                badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
                summary: "Padrão consistente de desregulação fásica no Estriado Ventral e conflito DMN–CEN na Ínsula Anterior: a ausência de estímulo externo gera agitação visceral imediata e reduz restauração no ócio."
            },
            {
                max: 80,
                label: "Intolerância Severa ao Silêncio Interior / Desacoplamento Contemplativo",
                badgeClass: "bg-red-100 text-red-800 border-red-300",
                summary: "A quietude e a falta de novidade disparam forte sofrimento aversivo (padrão Wilson et al.), levando à saturação dopaminérgica, exaustão pré-frontal e fuga experiencial. Recomenda-se protocolo ACT/TCC e higiene atencional."
            }
        ],
        references: [
            "Danckert, J., & Merrifield, C. (2018). Boredom, sustained attention and the default mode network. <em>Experimental Brain Research</em>, 236(9), 2507-2518.",
            "Eastwood, J. D., et al. (2012). The unengaged mind: defining boredom in terms of attention. <em>Perspectives on Psychological Science</em>, 7(5), 482-495.",
            "Han, B.-C. (2023). <em>Vita Contemplativa: Ou Sobre a Inatividade</em>. Petrópolis: Vozes.",
            "Wilson, T. D., et al. (2014). Just think: the challenges of the disengaged mind. <em>Science</em>, 345(6192), 75-77."
        ]
    },
    {
        id: "EMPD_AM",
        code: "T-60",
        shortTitle: "EMPD-AM (Paralisia Decisória)",
        fullTitle: "Escala de Paralisia Decisória, Arrependimento Antecipado e Maximização (EMPD-AM / T-60)",
        cardDescription: "20 itens (4 dimensões). Hiperbusca maximizadora, simulação contrafactual (OFC), evitação da renúncia e FOMO pós-escolha.",
        category: "Funções Executivas",
        icon: "git-branch",
        accentColor: "teal",
        protocolPrefix: "DM-DEC-",
        instruction: "Leia cada afirmação abaixo e assinale o quanto ela reflete seu funcionamento habitual diante de decisões nos <strong>últimos meses</strong>.",
        options: [
            { value: 1, label: "Discordo Totalmente", desc: "Não reflete" },
            { value: 2, label: "Discordo Parcialmente", desc: "Pouco frequente" },
            { value: 3, label: "Concordo Parcialmente", desc: "Frequente" },
            { value: 4, label: "Concordo Totalmente", desc: "Reflete muito" }
        ],
        subscales: [
            {
                id: "maximizacao",
                label: "Hiperbusca Maximizadora e Sobrecarga de Opções (dACC / Schwartz)",
                desc: "Coleta exaustiva de alternativas, dificuldade de adotar critérios suficientes (satisficing) e conflito diante de escolhas equivalentes.",
                color: "bg-teal-600"
            },
            {
                id: "contrafactual",
                label: "Simulação Contrafactual e Arrependimento Antecipado (OFC / Coricelli)",
                desc: "Projeção de dor futura pelo caminho descartado, cálculo obsessivo de 'e se?' e medo paralisante de errar irreversivelmente.",
                color: "bg-indigo-600"
            },
            {
                id: "evitacao",
                label: "Evitação Decisória e Adiamento da Renúncia (Aversão à Perda)",
                desc: "Manutenção de portas entreabertas, procrastinação de compromissos e delegação passiva da escolha ao tempo ou a terceiros.",
                color: "bg-amber-600"
            },
            {
                id: "fomo",
                label: "Custo Emocional, FOMO Existencial e Erosão Pós-Escolha (DMN / Sartre)",
                desc: "Insatisfação após decidir, comparação contínua com vidas não vividas, exaustão mental e perda de presença no caminho escolhido.",
                color: "bg-rose-600"
            }
        ],
        items: [
            { id: 1, text: "Antes de tomar uma decisão importante (ou até cotidiana), pesquiso exaustivamente dezenas de alternativas com medo de deixar passar uma opção melhor.", domain: "maximizacao", domainLabel: "Hiperbusca Maximizadora", reverse: false },
            { id: 2, text: "Mesmo quando encontro uma alternativa que atende bem ao que preciso, continuo procurando para ter certeza de que é a melhor possível.", domain: "maximizacao", domainLabel: "Hiperbusca Maximizadora", reverse: false },
            { id: 3, text: "Quanto mais opções tenho à minha frente, mais minha mente trava e mais difícil fica concluir uma escolha simples.", domain: "maximizacao", domainLabel: "Hiperbusca Maximizadora", reverse: false },
            { id: 4, text: "Costumo pedir opiniões a várias pessoas diferentes sobre uma mesma escolha e acabo ainda mais confuso(a) com os argumentos contrários.", domain: "maximizacao", domainLabel: "Hiperbusca Maximizadora", reverse: false },
            { id: 5, text: "Tenho dificuldade em aceitar uma solução 'boa o suficiente', pois sinto que se não for a ideal terei fracassado na escolha.", domain: "maximizacao", domainLabel: "Hiperbusca Maximizadora", reverse: false },

            { id: 6, text: "Antes mesmo de decidir, já imagino com riqueza de detalhes o quanto vou me arrepender se a opção escolhida apresentar algum defeito depois.", domain: "contrafactual", domainLabel: "Simulação Contrafactual", reverse: false },
            { id: 7, text: "Quando preciso escolher um caminho, meu foco recai muito mais sobre tudo o que estou perdendo ao descartar os outros do que sobre o que estou ganhando.", domain: "contrafactual", domainLabel: "Simulação Contrafactual", reverse: false },
            { id: 8, text: "Sinto um aperto físico ou vertigem quando uma decisão fecha definitivamente outras possibilidades de carreira, vínculo ou estilo de vida.", domain: "contrafactual", domainLabel: "Simulação Contrafactual", reverse: false },
            { id: 9, text: "Repasso mentalmente cenários hipotéticos de 'e se eu tivesse escolhido diferente?' mesmo diante de decisões reversíveis ou pequenas.", domain: "contrafactual", domainLabel: "Simulação Contrafactual", reverse: false },
            { id: 10, text: "Trato escolhas comuns como se fossem sentenças definitivas e irremediáveis, exigindo garantia absoluta de que não haverá frustração futura.", domain: "contrafactual", domainLabel: "Simulação Contrafactual", reverse: false },

            { id: 11, text: "Adio decisões importantes por semanas ou meses porque mantê-las em aberto me dá a sensação provisória de que ainda não perdi nenhuma opção.", domain: "evitacao", domainLabel: "Evitação da Renúncia", reverse: false },
            { id: 12, text: "Muitas vezes espero que o prazo expire ou que outra pessoa decida por mim para não carregar o peso de ter escolhido errado.", domain: "evitacao", domainLabel: "Evitação da Renúncia", reverse: false },
            { id: 13, text: "Já perdi oportunidades concretas (vagas, projetos, experiências ou vínculos) porque demorei demais tentando ter certeza absoluta antes de agir.", domain: "evitacao", domainLabel: "Evitação da Renúncia", reverse: false },
            { id: 14, text: "Tenho dificuldade em assumir compromissos firmes de longo prazo porque a ideia de renunciar às demais possibilidades me sufoca.", domain: "evitacao", domainLabel: "Evitação da Renúncia", reverse: false },
            { id: 15, text: "Prefiro manter planos vagos ou 'planos B' permanentes do que me dedicar integralmente a uma única direção.", domain: "evitacao", domainLabel: "Evitação da Renúncia", reverse: false },

            { id: 16, text: "Mesmo depois de fazer uma boa escolha, continuo olhando para o lado e me perguntando se as alternativas descartadas não teriam me feito mais feliz.", domain: "fomo", domainLabel: "FOMO & Custo Pós-Escolha", reverse: false },
            { id: 17, text: "Sinto esgotamento mental ao final de processos simples de decisão, como se tivesse corrido uma maratona cognitiva.", domain: "fomo", domainLabel: "FOMO & Custo Pós-Escolha", reverse: false },
            { id: 18, text: "Quando algo dá errado após uma decisão minha, culpo-me severamente por não ter previsto aquela falha durante a análise.", domain: "fomo", domainLabel: "FOMO & Custo Pós-Escolha", reverse: false },
            { id: 19, text: "Percebo que a comparação constante com caminhos alternativos me impede de aproveitar e construir valor real na escolha que já fiz.", domain: "fomo", domainLabel: "FOMO & Custo Pós-Escolha", reverse: false },
            { id: 20, text: "Tenho a sensação de que minha vida está parada em uma sala de espera porque não consigo encerrar dúvidas e seguir em uma direção clara.", domain: "fomo", domainLabel: "FOMO & Custo Pós-Escolha", reverse: false }
        ],
        cutoffs: [
            {
                max: 35,
                label: "Perfil Satisficer Preservado / Baixa Paralisia Decisória",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                summary: "Utiliza critérios claros de suficiência alinhados a valores pessoais, tolera bem a renúncia inerente à escolha e investe energia pós-decisão sem ruminação contrafactual excessiva."
            },
            {
                max: 52,
                label: "Maximização Moderada / Atrito Contrafactual Pontual",
                badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-300",
                summary: "Avança na maior parte das decisões cotidianas, mas tende a pesquisar além do necessário e calcular o custo das portas fechadas no OFC diante de opções equivalentes."
            },
            {
                max: 68,
                label: "Paralisia Decisória Elevada / Hipercomputação de Arrependimento",
                badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
                summary: "Padrão consistente de sobrecarga no dACC, simulação contrafactual intensa no OFC e adiamento protetivo para evitar o luto simbólico das opções descartadas, gerando fadiga executiva e FOMO."
            },
            {
                max: 80,
                label: "Paralisia Decisória Severa / Vertigem da Liberdade e Esquiva Experiencial",
                badgeClass: "bg-red-100 text-red-800 border-red-300",
                summary: "Medo de escolher errado e arrependimento antecipado sequestram a tomada de decisão, mantendo o sujeito paralisado em análises infinitas ou delegação passiva. Recomenda-se protocolo ACT/TCC de compromisso e avaliação executiva."
            }
        ],
        references: [
            "Camille, N., et al. (2004). The involvement of the orbitofrontal cortex in the experience of regret. <em>Science</em>, 304(5674), 1167-1170.",
            "Coricelli, G., et al. (2005). Regret and its avoidance: a neuroimaging study of choice behavior. <em>Nature Neuroscience</em>, 8(9), 1255-1262.",
            "Kahneman, D. (2012). <em>Rápido e Devagar: Duas Formas de Pensar</em>. Rio de Janeiro: Objetiva.",
            "Schwartz, B. (2007). <em>O Paradoxo da Escolha: Por Que Mais É Menos</em>. São Paulo: A Girafa."
        ]
    },

    {
        id: "EMCH_SR",
        code: "T-59",
        shortTitle: "EMCH-SR (Ciúme & Vigilância)",
        fullTitle: "Escala de Ciúme Cognitivo, Hipervigilância Afetiva e Segurança Relacional (EMCH-SR / T-59)",
        cardDescription: "20 itens (4 dimensões). Checagem compulsiva, intrusão na DMN, busca de reasseguramento e custo somático.",
        category: "Apego & Vínculos",
        icon: "eye",
        accentColor: "amber",
        protocolPrefix: "DM-CIU-",
        instruction: "Leia cada afirmação abaixo e assinale o quanto ela reflete seu funcionamento habitual em relações afetivas nos <strong>últimos meses</strong>.",
        options: [
            { value: 1, label: "Discordo Totalmente", desc: "Não reflete" },
            { value: 2, label: "Discordo Parcialmente", desc: "Pouco frequente" },
            { value: 3, label: "Concordo Parcialmente", desc: "Frequente" },
            { value: 4, label: "Concordo Totalmente", desc: "Reflete muito" }
        ],
        subscales: [
            {
                id: "vigilancia",
                label: "Vigilância e Checagem Compulsiva (dACC / Estriado)",
                desc: "Monitoramento contínuo de sinais digitais, horários, microexpressões e rastros na tentativa de detectar ameaças precoces.",
                color: "bg-amber-600"
            },
            {
                id: "intrusao",
                label: "Intrusão Imaginativa e Simulação (DMN / Amígdala)",
                desc: "Produção involuntária de cenas de traição, leitura hiperativa de silêncios neutros (STS) e angústia diante de hipóteses mentais.",
                color: "bg-indigo-600"
            },
            {
                id: "controle",
                label: "Reasseguramento e Controle Relacional (Leahy)",
                desc: "Interrogatórios repetitivos, testes velados de lealdade e exigência de certeza absoluta como comportamento de segurança.",
                color: "bg-rose-600"
            },
            {
                id: "custo",
                label: "Custo Emocional e Erosão da Confiança (Ínsula)",
                desc: "Repercussão autonômica visceral (circuito PANIC/GRIEF), intolerância à incerteza afetiva e desgaste progressivo do vínculo.",
                color: "bg-orange-600"
            }
        ],
        items: [
            { id: 1, text: "Quando meu(minha) parceiro(a) demora a responder uma mensagem, checo repetidamente se esteve online ou interagindo em redes sociais.", domain: "vigilancia", domainLabel: "Vigilância e Checagem", reverse: false },
            { id: 2, text: "Sinto um impulso intenso de olhar o celular, histórico ou conversas do(a) parceiro(a) para ter certeza de que nada está sendo escondido.", domain: "vigilancia", domainLabel: "Vigilância e Checagem", reverse: false },
            { id: 3, text: "Presto atenção excessiva a olhares, curtidas, comentários ou interações do(a) parceiro(a) com terceiros em busca de sinais suspeitos.", domain: "vigilancia", domainLabel: "Vigilância e Checagem", reverse: false },
            { id: 4, text: "Costumo cruzar horários, histórias ou detalhes do que a outra pessoa me contou para verificar se há contradições ocultas.", domain: "vigilancia", domainLabel: "Vigilância e Checagem", reverse: false },
            { id: 5, text: "Mesmo quando não encontro nenhum indício concreto de traição, sinto que preciso continuar alerta para não ser pego(a) desprevenido(a).", domain: "vigilancia", domainLabel: "Vigilância e Checagem", reverse: false },

            { id: 6, text: "Minha mente cria imagens mentais vívidas e perturbadoras do(a) meu(minha) parceiro(a) demonstrando interesse ou intimidade com outra pessoa.", domain: "intrusao", domainLabel: "Intrusão Imaginativa", reverse: false },
            { id: 7, text: "Quando há uma lacuna de informação ou mudança súbita de humor no outro, imagino imediatamente o pior cenário de infidelidade ou abandono.", domain: "intrusao", domainLabel: "Intrusão Imaginativa", reverse: false },
            { id: 8, text: "Mesmo sabendo racionalmente que não há provas, uma cena imaginada de traição provoca em mim angústia intensa como se já tivesse acontecido.", domain: "intrusao", domainLabel: "Intrusão Imaginativa", reverse: false },
            { id: 9, text: "Passo longos períodos ruminando conversas passadas ou suposições sobre possíveis rivais afetivos.", domain: "intrusao", domainLabel: "Intrusão Imaginativa", reverse: false },
            { id: 10, text: "Interpreto silêncios neutros, cansaço ou distração do(a) parceiro(a) como sinais de desinteresse ou envolvimento com outrem.", domain: "intrusao", domainLabel: "Intrusão Imaginativa", reverse: false },

            { id: 11, text: "Faço perguntas repetitivas para confirmar se o(a) parceiro(a) ainda me ama, me acha atraente ou se sentiu atração por alguém.", domain: "controle", domainLabel: "Reasseguramento e Controle", reverse: false },
            { id: 12, text: "Sinto necessidade de saber com exatidão onde o(a) parceiro(a) está, com quem conversa e o que está fazendo para conseguir relaxar.", domain: "controle", domainLabel: "Reasseguramento e Controle", reverse: false },
            { id: 13, text: "Quando a ansiedade aperta, faço testes sutis ou provocações indiretas para medir a reação e a lealdade do outro.", domain: "controle", domainLabel: "Reasseguramento e Controle", reverse: false },
            { id: 14, text: "Sinto desconforto acentuado quando o(a) parceiro(a) sai sozinho(a) ou mantém amizades e espaços individuais sem a minha presença.", domain: "controle", domainLabel: "Reasseguramento e Controle", reverse: false },
            { id: 15, text: "Peço garantias de exclusividade e transparência que só me acalmam por alguns minutos antes que a dúvida retorne.", domain: "controle", domainLabel: "Reasseguramento e Controle", reverse: false },

            { id: 16, text: "Quando o ciúme dispara, sinto taquicardia, aperto no peito, nó no estômago ou dificuldade de concentração em outras tarefas.", domain: "custo", domainLabel: "Custo Emocional", reverse: false },
            { id: 17, text: "Minhas desconfianças e questionamentos frequentes já geraram desgaste, afastamento ou brigas recorrentes no relacionamento.", domain: "custo", domainLabel: "Custo Emocional", reverse: false },
            { id: 18, text: "Tenho dificuldade em tolerar qualquer grau de incerteza sobre o futuro do vínculo sem tentar controlar o comportamento do outro.", domain: "custo", domainLabel: "Custo Emocional", reverse: false },
            { id: 19, text: "Sinto que, no fundo, temo não ser suficiente e que qualquer pessoa mais interessante poderia me substituir facilmente.", domain: "custo", domainLabel: "Custo Emocional", reverse: false },
            { id: 20, text: "Percebo que a tentativa constante de evitar ser traído(a) está me impedindo de viver o afeto com leveza e tranquilidade.", domain: "custo", domainLabel: "Custo Emocional", reverse: false }
        ],
        cutoffs: [
            {
                max: 35,
                label: "Segurança Relacional Preservada / Baixa Hipervigilância",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                summary: "Boa tolerância às ambiguidades cotidianas da vida a dois, preservando a autonomia do parceiro e distinguindo intuições proporcionais de simulações catastróficas sem checagens compulsivas."
            },
            {
                max: 52,
                label: "Vigilância Moderada / Intolerância Pontual à Incerteza",
                badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-300",
                summary: "Confiança preservada na maior parte do tempo, porém com checagens digitais pontuais, ruminação breve e busca de confirmação afetiva em momentos de lacuna comunicacional."
            },
            {
                max: 68,
                label: "Ciúme Obsessivo Elevado / Hipervigilância Afetiva Ativa",
                badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
                summary: "Padrão consistente de monitoramento estriatal, criação de cenas aversivas na DMN e busca recorrente de reasseguramento (Leahy), gerando dor social no dACC/ínsula e desgaste da intimidade."
            },
            {
                max: 80,
                label: "Hipervigilância Severa / Sequestro Imaginativo e Risco de Erosão do Vínculo",
                badgeClass: "bg-red-100 text-red-800 border-red-300",
                summary: "Medo de perda em alarme contínuo, transformando ambiguidades neutras em certezas de traição com alto custo somático. Recomenda-se avaliação de esquemas de Abandono/Desconfiança e protocolo cognitivo-comportamental (EPR e regulação emocional)."
            }
        ],
        references: [
            "Buss, D. M. (2000). <em>The Dangerous Passion: Why Jealousy Is as Necessary as Love and Sex</em>. New York: Free Press.",
            "Leahy, R. L. (2018). <em>The Jealousy Cure: Learn to Trust, Overcome Possessiveness, and Save Your Relationship</em>. Oakland: New Harbinger.",
            "Panksepp, J., &amp; Biven, L. (2012). <em>The Archaeology of Mind: Neuroevolutionary Origins of Human Emotions</em>. New York: W. W. Norton.",
            "Takahashi, H., et al. (2006). Men and women show distinct brain activations during imagery of sexual and emotional infidelity. <em>NeuroImage</em>, 32(3), 1299-1307."
        ]
    },
    {
        id: "EMRR_HP",
        code: "T-58",
        shortTitle: "EMRR-HP (Raiva Reprimida)",
        fullTitle: "Escala de Raiva Reprimida, Ressentimento e Hostilidade Passiva (EMRR-HP / T-58)",
        cardDescription: "20 itens (4 dimensões). Supressão expressiva, ressentimento ruminal, hostilidade passiva e custo somático.",
        category: "Regulação & Estresse",
        icon: "shield-alert",
        accentColor: "rose",
        protocolPrefix: "DM-RAI-",
        instruction: "Leia cada afirmação abaixo e assinale o quanto ela reflete seu comportamento habitual em situações de conflito ou violação de limites nos <strong>últimos meses</strong>.",
        options: [
            { value: 1, label: "Discordo Totalmente", desc: "Não reflete" },
            { value: 2, label: "Discordo Parcialmente", desc: "Pouco frequente" },
            { value: 3, label: "Concordo Parcialmente", desc: "Frequente" },
            { value: 4, label: "Concordo Totalmente", desc: "Reflete muito" }
        ],
        subscales: [
            {
                id: "supressao",
                label: "Supressão Inibitória da Raiva (dlPFC)",
                desc: "Censura imediata da indignação no momento do conflito por medo de rejeição, perda de afeto ou julgamento moral.",
                color: "bg-rose-600"
            },
            {
                id: "ressentimento",
                label: "Ressentimento Ruminal Silencioso (dACC)",
                desc: "Reencenação mental de ofensas, manutenção de placares internos de injustiça e amargura não verbalizada.",
                color: "bg-amber-600"
            },
            {
                id: "passivo",
                label: "Hostilidade Passiva (Stonewalling)",
                desc: "Uso de silêncio punitivo, ironia disfarçada, atrasos sutis ou retirada de calor afetivo como protesto oculto.",
                color: "bg-indigo-600"
            },
            {
                id: "somatico",
                label: "Custo Somático e Carga Autonômica (Ínsula)",
                desc: "Repercussão física da supressão expressiva: bruxismo, rigidez cervical, aperto gástrico e exaustão pós-conflito.",
                color: "bg-orange-600"
            }
        ],
        items: [
            { id: 1, text: "Quando alguém ultrapassa um limite meu ou quebra um combinado importante, sorrio e digo que 'não foi nada', mesmo sentindo incômodo por dentro.", domain: "supressao", domainLabel: "Supressão Inibitória", reverse: false },
            { id: 2, text: "Acredito intimamente que demonstrar irritação ou desagrado faz com que eu pareça uma pessoa agressiva, difícil ou ingrata.", domain: "supressao", domainLabel: "Supressão Inibitória", reverse: false },
            { id: 3, text: "Faço grande esforço para manter o rosto neutro e a voz calma mesmo quando estou fervendo de indignação diante de uma injustiça.", domain: "supressao", domainLabel: "Supressão Inibitória", reverse: false },
            { id: 4, text: "Prefiro engolir minha frustração no trabalho ou na família a correr o risco de gerar um clima tenso ou desagradar pessoas próximas.", domain: "supressao", domainLabel: "Supressão Inibitória", reverse: false },
            { id: 5, text: "Muitas vezes só percebo que fiquei com muita raiva horas ou dias depois, quando a conversa já terminou há muito tempo.", domain: "supressao", domainLabel: "Supressão Inibitória", reverse: false },

            { id: 6, text: "Depois de engolir um desaforo, passo dias ensaiando mentalmente no banho ou no trânsito tudo o que gostaria de ter respondido na cara da pessoa.", domain: "ressentimento", domainLabel: "Ressentimento Ruminal", reverse: false },
            { id: 7, text: "Costumo guardar uma espécie de 'placar silencioso' das vezes em que cedi, ajudei ou fui injustiçado(a) sem reconhecimento.", domain: "ressentimento", domainLabel: "Ressentimento Ruminal", reverse: false },
            { id: 8, text: "Mesmo quando digo que perdoei ou superei um episódio, continuo revivendo internamente a mágoa sempre que encontro a pessoa.", domain: "ressentimento", domainLabel: "Ressentimento Ruminal", reverse: false },
            { id: 9, text: "Sinto que acumulo pequenas frustrações cotidianas até que um detalhe mínimo desencadeia uma explosão ou um rompimento definitivo.", domain: "ressentimento", domainLabel: "Ressentimento Ruminal", reverse: false },
            { id: 10, text: "Quando me sinto desrespeitado(a), espero secretamente que o outro 'adivinhe' por que estou magoado(a) sem que eu precise falar abertamente.", domain: "ressentimento", domainLabel: "Ressentimento Ruminal", reverse: false },

            { id: 11, text: "Quando estou chateado(a) com alguém, tendo a responder com mensagens monossilábicas ('ok', 'tanto faz', 'deixa pra lá') em vez de expor o problema.", domain: "passivo", domainLabel: "Hostilidade Passiva", reverse: false },
            { id: 12, text: "Às vezes faço piadas ácidas ou comentários irônicos bem-educados para alfinetar quem me feriu sem assumir confronto direto.", domain: "passivo", domainLabel: "Hostilidade Passiva", reverse: false },
            { id: 13, text: "Durante ou após desentendimentos, fecho-me em um silêncio frio (dando 'gelo') para fazer o outro sentir o peso do erro que cometeu.", domain: "passivo", domainLabel: "Hostilidade Passiva", reverse: false },
            { id: 14, text: "Quando concordo em fazer algo contrariado(a), acabo procrastinando, atrasando ou executando sem cuidado como forma inconsciente de protesto.", domain: "passivo", domainLabel: "Hostilidade Passiva", reverse: false },
            { id: 15, text: "Se o outro insiste em saber o que houve, nego que esteja com raiva mesmo estando claramente distante ou irritado(a).", domain: "passivo", domainLabel: "Hostilidade Passiva", reverse: false },

            { id: 16, text: "Após situações em que engoli minha irritação para evitar briga, sinto forte tensão na mandíbula (ranger dentes), pescoço ou ombros.", domain: "somatico", domainLabel: "Custo Somático", reverse: false },
            { id: 17, text: "Sinto nó na garganta, aperto no estômago ou dor de cabeça tensional quando preciso me mostrar simpático(a) com quem me desagradou.", domain: "somatico", domainLabel: "Custo Somático", reverse: false },
            { id: 18, text: "Percebo meu coração disparar ou um calor súbito no peito durante atritos relacionais, travando minha capacidade de articular argumentos claros.", domain: "somatico", domainLabel: "Custo Somático", reverse: false },
            { id: 19, text: "Sinto exaustão física profunda no fim do dia por sustentar uma fachada de paciência e cordialidade diante de demandas injustas.", domain: "somatico", domainLabel: "Custo Somático", reverse: false },
            { id: 20, text: "Tenho consciência de que não conseguir dizer 'não' com clareza na hora certa está desgastando minha saúde e esfriando meus vínculos.", domain: "somatico", domainLabel: "Custo Somático", reverse: false }
        ],
        cutoffs: [
            {
                max: 35,
                label: "Baixa Repressão / Expressão Assertiva Preservada",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                summary: "Reconhecimento funcional da raiva como sinal legítimo de fronteira (Harmon-Jones), com boa capacidade de verbalizar limites de modo direto e respeitoso sem acúmulo crônico de ressentimento ou protesto passivo."
            },
            {
                max: 52,
                label: "Supressão Moderada / Tendência Pontual ao Protesto Indireto",
                badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-300",
                summary: "Embora haja manejo adequado na maioria das interações, observam-se episódios pontuais de silenciamento em relações de maior apego ou hierarquia, seguidos por ruminação moderada ou distanciamento sutil."
            },
            {
                max: 68,
                label: "Raiva Reprimida Elevada / Ressentimento e Hostilidade Passiva Ativos",
                badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
                summary: "Padrão consistente de supressão expressiva (dlPFC) com manutenção da reatividade simpática e amigdalar (Gross & Levenson), alimentando ruminação hostil (dACC/DMN), stonewalling (Gottman) e repercussão somática."
            },
            {
                max: 80,
                label: "Supressão Crônica Severa / Sobrecarga Somática e Ressentimento Arraigado",
                badgeClass: "bg-red-100 text-red-800 border-red-300",
                summary: "Censura rígida das próprias fronteiras associada a alto custo autonômico (tensão mandibular/cervical, fadiga relacional) e ciclos intensos de mágoa silenciosa. Recomenda-se investigação de esquemas de Subjugação e Inibição Emocional e treino clínico de assertividade."
            }
        ],
        references: [
            "Beck, A. T. (1999). <em>Prisoners of Hate: The Cognitive Basis of Anger, Hostility, and Violence</em>. New York: HarperCollins.",
            "Gottman, J. M., &amp; Silver, N. (2016). <em>Sete Princípios para o Casamento Dar Certo</em>. Rio de Janeiro: Objetiva.",
            "Gross, J. J., &amp; Levenson, R. W. (1997). Hiding feelings: the acute effects of inhibiting negative and positive emotion. <em>Journal of Abnormal Psychology</em>, 106(1), 95-103.",
            "Harmon-Jones, E., &amp; Allen, J. J. B. (1998). Anger and frontal brain activity: EEG asymmetry consistent with approach motivation despite negative affective valence. <em>Journal of Personality and Social Psychology</em>, 74(5), 1310-1316."
        ]
    },
    {
        id: "EMUC_DA",
        code: "T-57",
        shortTitle: "EMUC-DA (Urgência Crônica)",
        fullTitle: "Escala de Urgência Crônica e Dependência de Adrenalina (EMUC-DA / T-57)",
        cardDescription: "20 itens (4 dimensões). Dependência de pressão, intolerância à quietude e custo autonômico.",
        category: "Regulação & Estresse",
        icon: "flame",
        accentColor: "amber",
        protocolPrefix: "DM-EST-",
        instruction: "Leia cada afirmação abaixo e assinale o quanto ela reflete seu funcionamento habitual nos <strong>últimos meses</strong>.",
        options: [
            { value: 1, label: "Discordo Totalmente", desc: "Não reflete" },
            { value: 2, label: "Discordo Parcialmente", desc: "Pouco frequente" },
            { value: 3, label: "Concordo Parcialmente", desc: "Frequente" },
            { value: 4, label: "Concordo Totalmente", desc: "Reflete muito" }
        ],
        subscales: [
            {
                id: "pressao",
                label: "Ativação por Pressão (LC-NE)",
                desc: "Dependência do pânico de prazo para vencer a inércia executiva e experimentar foco.",
                color: "bg-amber-600"
            },
            {
                id: "quietude",
                label: "Intolerância à Quietude (Alostase)",
                desc: "Rebaixamento motivacional no repouso, tédio inquieto em períodos calmos e fuga do silêncio.",
                color: "bg-indigo-600"
            },
            {
                id: "crises",
                label: "Fabricação de Crises",
                desc: "Acúmulo de compromissos no limite, adiamento estratégico e confusão entre correria e relevância.",
                color: "bg-orange-600"
            },
            {
                id: "autonomico",
                label: "Custo Autonômico (dlPFC / Vagal)",
                desc: "Visão em túnel sob pressão, ressaca pós-entrega e desgaste físico acumulado pela carga simpática.",
                color: "bg-rose-600"
            }
        ],
        items: [
            { id: 1, text: "Sinto que só consigo engatar de verdade e produzir em alta velocidade quando o prazo está quase estourando.", domain: "pressao", domainLabel: "Ativação por Pressão", reverse: false },
            { id: 2, text: "Tarefas importantes com prazo confortável me deixam apático(a) ou travado(a) até que se tornem emergências urgentes.", domain: "pressao", domainLabel: "Ativação por Pressão", reverse: false },
            { id: 3, text: "Costumo dizer (ou acreditar intimamente) que 'trabalho muito melhor sob pressão extrema'.", domain: "pressao", domainLabel: "Ativação por Pressão", reverse: false },
            { id: 4, text: "Experimento uma sensação quase eufórica de clareza e energia quando preciso resolver um grande problema de última hora.", domain: "pressao", domainLabel: "Ativação por Pressão", reverse: false },
            { id: 5, text: "Sem a sensação física de urgência (coração acelerado, risco de atraso), tenho grande dificuldade para manter o ritmo em projetos contínuos.", domain: "pressao", domainLabel: "Ativação por Pressão", reverse: false },

            { id: 6, text: "Em fins de semana calmos ou férias sem cronograma, sinto uma inquietação física incômoda, como se estivesse perdendo algo importante.", domain: "quietude", domainLabel: "Intolerância à Quietude", reverse: false },
            { id: 7, text: "Atividades cotidianas tranquilas (ler devagar, caminhar sem pressa, esperar em uma fila) me parecem insuportavelmente lentas e irritantes.", domain: "quietude", domainLabel: "Intolerância à Quietude", reverse: false },
            { id: 8, text: "Quando não há nenhuma pendência urgente na agenda, sinto um vazio cinzento ou uma vontade súbita de procurar estímulos intensos.", domain: "quietude", domainLabel: "Intolerância à Quietude", reverse: false },
            { id: 9, text: "Tenho dificuldade para permanecer em silêncio sem checar mensagens, acelerar áudios ou preencher cada minuto com alguma tarefa.", domain: "quietude", domainLabel: "Intolerância à Quietude", reverse: false },
            { id: 10, text: "Estar completamente 'em dia' e sem pressão parece estranho, quase como se eu tivesse perdido parte da minha identidade ativa.", domain: "quietude", domainLabel: "Intolerância à Quietude", reverse: false },

            { id: 11, text: "Frequentemente assumo mais compromissos do que o tempo razoável comporta, sabendo que terei de correr para dar conta.", domain: "crises", domainLabel: "Fabricação de Crises", reverse: false },
            { id: 12, text: "Costumo sair atrasado(a) ou deixar deslocamentos e preparativos no limite exato dos minutos para sentir 'emoção' ou agilidade.", domain: "crises", domainLabel: "Fabricação de Crises", reverse: false },
            { id: 13, text: "Mesmo quando prometo a mim mesmo(a) começar com antecedência, acabo adiando até que o problema vire uma pequena crise.", domain: "crises", domainLabel: "Fabricação de Crises", reverse: false },
            { id: 14, text: "No trabalho ou em casa, tendo a priorizar o que grita mais alto no momento, negligenciando o que é importante mas não é urgente.", domain: "crises", domainLabel: "Fabricação de Crises", reverse: false },
            { id: 15, text: "Percebo que, quando minha vida entra nos eixos por algumas semanas, acabo criando algum desafio ou conflito desnecessário para agitar as coisas.", domain: "crises", domainLabel: "Fabricação de Crises", reverse: false },

            { id: 16, text: "Logo após terminar uma maratona de entrega sob pressão, sinto uma 'ressaca' física intensa (exaustão, dor de cabeça, irritabilidade ou apagão).", domain: "autonomico", domainLabel: "Custo Autonômico", reverse: false },
            { id: 17, text: "Sob urgência intensa, sinto que perco visão estratégica de conjunto e passo a reagir no impulso apenas ao que está na minha frente.", domain: "autonomico", domainLabel: "Custo Autonômico", reverse: false },
            { id: 18, text: "Meu sono costuma ficar picado ou superficial porque a mente continua acelerada repassando pendências e prazos noturnos.", domain: "autonomico", domainLabel: "Custo Autonômico", reverse: false },
            { id: 19, text: "Sinto tensão recorrente na mandíbula, ombros ou estômago mesmo quando o dia nem apresentou uma ameaça real grave.", domain: "autonomico", domainLabel: "Custo Autonômico", reverse: false },
            { id: 20, text: "Tenho consciência de que viver correndo para 'apagar incêndios' está drenando minha saúde e minha capacidade de desfrutar do presente.", domain: "autonomico", domainLabel: "Custo Autonômico", reverse: false }
        ],
        cutoffs: [
            {
                max: 35,
                label: "Baixa Dependência de Urgência / Cadência Executiva Preservada",
                badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
                summary: "O sistema Locus Coeruleus–Noradrenalina demonstra alternância fluida entre foco engajado e repouso genuíno, sem dependência crônica de crises ou picos simpáticos artificiais para iniciar tarefas importantes."
            },
            {
                max: 52,
                label: "Dependência Moderada de Pressão / Oscilação Inércia-Correria",
                badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-300",
                summary: "Embora haja desempenho funcional aparente, observam-se sinais de utilização recorrente da adrenalina de última hora como mecanismo compensatório para vencer o adiamento em tarefas menos estimulantes, com desgaste moderado no pós-entrega."
            },
            {
                max: 68,
                label: "Urgência Crônica Elevada / Desregulação Alostática do Ritmo",
                badgeClass: "bg-orange-100 text-orange-800 border-orange-300",
                summary: "O organismo apresenta habituação a um ponto de ajuste elevado de pressão: sem ameaça imediata ou prazo estourando, o sistema perde tração executiva e a quietude desperta inquietação, comprometendo a clareza estratégica do córtex pré-frontal (Arnsten) e gerando sobrecarga autonômica."
            },
            {
                max: 80,
                label: "Adicção Severa à Urgência / Exaustão Noradrenérgica",
                badgeClass: "bg-red-100 text-red-800 border-red-300",
                summary: "Padrão crônico de operação em modo de emergência, alternando entre apagamento de incêndios em alta rotação e colapsos físicos após entregas. Recomenda-se investigação diferencial para TDAH, burnout e esquemas de padrões inflexíveis, além de intervenções de regulação vagal e recalibração alostática."
            }
        ],
        references: [
            "Aston-Jones, G., &amp; Cohen, J. D. (2005). <em>An integrative theory of locus coeruleus-norepinephrine function: adaptive gain and optimal performance</em>. Annual Review of Neuroscience, 28, 403-450.",
            "Arnsten, A. F. T. (2009). <em>Stress signalling pathways that impair prefrontal cortex structure and function</em>. Nature Reviews Neuroscience, 10(6), 410-422.",
            "Koob, G. F., &amp; Le Moal, M. (2001). <em>Drug addiction, dysregulation of reward, and allostasis</em>. Neuropsychopharmacology, 24(2), 97-129.",
            "Steel, P. (2007). <em>The nature of procrastination: a meta-analytic and theoretical review of quintessential self-regulatory failure</em>. Psychological Bulletin, 133(1), 65-94."
        ]
    },
    {
        "id":  "EMCC_HR",
        "code":  "T-56",
        "shortTitle":  "EMCC-HR (Compulsão por Controle e H...)",
        "fullTitle":  "Escala de Compulsão por Controle e Hiper-Responsabilidade (EMCC-HR / T-56)",
        "cardDescription":  "20 itens (4 dim.). Microgerenciamento e Ilusão de Controle (dlPFC / CSTC), Hiper-Responsabilidade Inflada e Cul....",
        "category":  "Regulação Emocional",
        "icon":  "compass",
        "accentColor":  "teal",
        "protocolPrefix":  "DM-REG-",
        "instruction":  "Instruções e Fundamentação Clínica: A EMCC-HR (T-56) avalia os quatro vetores neuropsicológicos do controle defensivo e da hiper-responsabilidade propostos por Paul Salkovskis, Ellen Langer, Dan Grupe e Stephen Porges: (1) Microgerenciamento e Ilusão de Controle (dlPFC / CSTC)...",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Discordo Totalmente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Discordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Concordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Concordo Totalmente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "dim1",
                              "label":  "Microgerenciamento e Ilusão de Controle (dlPFC / CSTC)",
                              "desc":  "Avalia a necessidade compulsiva de revisar detalhes, ensaiar cenários e regular variáveis fora do alcance direto.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "dim2",
                              "label":  "Hiper-Responsabilidade Inflada e Culpa Antecipatória (dACC)",
                              "desc":  "Avalia a crença de que prevenir danos ou frustrações alheias é obrigação moral pessoal absoluta.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "dim3",
                              "label":  "Aversão à Delegação e Medo da Contingência (BNST)",
                              "desc":  "Avalia o alarme antecipatório diante da perda de domínio direto, do tempo alheio e do imprevisto.",
                              "color":  "bg-amber-600"
                          },
                          {
                              "id":  "dim4",
                              "label":  "Custo Autonômico e Exaustão Executiva (Tônus Vagal)",
                              "desc":  "Avalia a sobrecarga somática, a rigidez corporal e o esgotamento produzidos pela vigilância contínua.",
                              "color":  "bg-rose-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Reviso repetidamente mensagens, planilhas ou compromissos já conferidos, porque sinto que um descuido mínimo meu pode desencadear um problema grave.",
                          "domain":  "dim1",
                          "domainLabel":  "Microgerenciamento e Ilusão de Controle (dlPFC / CSTC)",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Antes de qualquer conversa ou evento importante, minha mente cria dezenas de roteiros de contingência (\"Plano A, B, C e D\") para não ser pego de surpresa.",
                          "domain":  "dim1",
                          "domainLabel":  "Microgerenciamento e Ilusão de Controle (dlPFC / CSTC)",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Sinto uma urgência interna de organizar e ajustar o ambiente ou a agenda das pessoas próximas para evitar atritos ou imprevistos.",
                          "domain":  "dim1",
                          "domainLabel":  "Microgerenciamento e Ilusão de Controle (dlPFC / CSTC)",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Quando algo dá certo após eu ter me desgastado checando tudo, concluo que só funcionou por causa da minha vigilância constante.",
                          "domain":  "dim1",
                          "domainLabel":  "Microgerenciamento e Ilusão de Controle (dlPFC / CSTC)",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Tenho grande dificuldade de improvisar ou mudar de rota de última hora sem experimentar irritação intensa ou sensação de perda de chão.",
                          "domain":  "dim1",
                          "domainLabel":  "Microgerenciamento e Ilusão de Controle (dlPFC / CSTC)",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Quando algo sai errado em um projeto coletivo ou na dinâmica familiar, minha primeira reação automática é buscar onde eu falhei ou o que deixei de prever.",
                          "domain":  "dim2",
                          "domainLabel":  "Hiper-Responsabilidade Inflada e Culpa Antecipatória (dACC)",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Sinto que se eu não me antecipar aos riscos por todo mundo à minha volta, alguém acabará se prejudicando por minha omissão.",
                          "domain":  "dim2",
                          "domainLabel":  "Hiper-Responsabilidade Inflada e Culpa Antecipatória (dACC)",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Carrego uma culpa desproporcional quando preciso descansar, dizer \"não\" ou deixar uma pendência para o dia seguinte.",
                          "domain":  "dim2",
                          "domainLabel":  "Hiper-Responsabilidade Inflada e Culpa Antecipatória (dACC)",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Mesmo sabendo que não posso controlar o humor ou as escolhas dos outros, sinto-me responsável por manter a harmonia e o bem-estar do ambiente.",
                          "domain":  "dim2",
                          "domainLabel":  "Hiper-Responsabilidade Inflada e Culpa Antecipatória (dACC)",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Acredito internamente que \"baixar a guarda\" ou relaxar demais é irresponsabilidade que atrai problemas inesperados.",
                          "domain":  "dim2",
                          "domainLabel":  "Hiper-Responsabilidade Inflada e Culpa Antecipatória (dACC)",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Prefiro fazer uma tarefa cansativa sozinho a delegá-la, porque não confio que o outro seguirá o padrão de qualidade ou o prazo que julgo seguro.",
                          "domain":  "dim3",
                          "domainLabel":  "Aversão à Delegação e Medo da Contingência (BNST)",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Quando delego algo importante, continuo monitorando passo a passo ou acabo refazendo parte do trabalho em segredo para ficar tranquilo.",
                          "domain":  "dim3",
                          "domainLabel":  "Aversão à Delegação e Medo da Contingência (BNST)",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Situações em que preciso apenas esperar uma resposta, exame, decisão ou movimento de terceiros disparam forte angústia de impotência em mim.",
                          "domain":  "dim3",
                          "domainLabel":  "Aversão à Delegação e Medo da Contingência (BNST)",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "No fundo, sinto que depender de outras pessoas ou das circunstâncias me deixa indefeso diante de decepções ou abandonos.",
                          "domain":  "dim3",
                          "domainLabel":  "Aversão à Delegação e Medo da Contingência (BNST)",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Mesmo em momentos de lazer, férias ou celebrações, fico mentalmente gerenciando horários, logística e possíveis falhas dos outros.",
                          "domain":  "dim3",
                          "domainLabel":  "Aversão à Delegação e Medo da Contingência (BNST)",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Percebo meu corpo frequentemente tenso (ombros elevados, mandíbula travada, respiração curta ou desconforto gástrico) como se estivesse sempre de plantão.",
                          "domain":  "dim4",
                          "domainLabel":  "Custo Autonômico e Exaustão Executiva (Tônus Vagal)",
                          "reverse":  false
                      },
                      {
                          "id":  17,
                          "text":  "À noite, minha mente continua revisando o que precisa ser resolvido ou prevenido no dia seguinte, dificultando o relaxamento e o sono profundo.",
                          "domain":  "dim4",
                          "domainLabel":  "Custo Autonômico e Exaustão Executiva (Tônus Vagal)",
                          "reverse":  false
                      },
                      {
                          "id":  18,
                          "text":  "Pessoas que convivem comigo frequentemente comentam que pareço rígido, impaciente ou incapaz de simplesmente deixar as coisas fluírem.",
                          "domain":  "dim4",
                          "domainLabel":  "Custo Autonômico e Exaustão Executiva (Tônus Vagal)",
                          "reverse":  false
                      },
                      {
                          "id":  19,
                          "text":  "Sinto uma exaustão mental crônica por carregar sozinho decisões, prazos e preocupações que não deveriam depender apenas de mim.",
                          "domain":  "dim4",
                          "domainLabel":  "Custo Autonômico e Exaustão Executiva (Tônus Vagal)",
                          "reverse":  false
                      },
                      {
                          "id":  20,
                          "text":  "Percebo que tentar controlar cada detalhe me dá apenas um alívio momentâneo, seguido por uma sensação ainda maior de cansaço e aprisionamento.",
                          "domain":  "dim4",
                          "domainLabel":  "Custo Autonômico e Exaustão Executiva (Tônus Vagal)",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  37,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  53,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  67,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  80,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "EMLO_IC",
        "code":  "T-55",
        "shortTitle":  "EMLO-IC (Limerência e Idealização R...)",
        "fullTitle":  "Escala de Limerência e Idealização Romântica Compulsiva (EMLO-IC / T-55)",
        "cardDescription":  "20 itens (4 dim.). Intrusão Cognitiva e Loop Obsessivo (Circuito CSTC), Vigilância de Micro-Sinais e Busca Dopa....",
        "category":  "Relacionamentos \u0026 Apego",
        "icon":  "users",
        "accentColor":  "rose",
        "protocolPrefix":  "DM-REL-",
        "instruction":  "Instruções e Fundamentação Clínica: A EMLO-IC (T-55) avalia os quatro vetores neuropsicológicos da limerência descritos por Dorothy Tennov, Helen Fisher e Donatella Marazziti: (1) Intrusão Cognitiva e Loop Obsessivo (CSTC) , (2) Vigilância de Micro-Sinais e Busca Dopaminérgica...",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Discordo Totalmente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Discordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Concordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Concordo Totalmente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "dim1",
                              "label":  "Intrusão Cognitiva e Loop Obsessivo (Circuito CSTC)",
                              "desc":  "Avalia a perda de controle executivo voluntário diante de pensamentos involuntários e ensaios mentais repetitivos sobre a pessoa-alvo.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "dim2",
                              "label":  "Vigilância de Micro-Sinais e Busca Dopaminérgica (VTA / RPE)",
                              "desc":  "Avalia a compulsão por monitorar disponibilidade e a dependência de migalhas de reciprocidade sob reforço intermitente.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "dim3",
                              "label":  "Cristalização Idealizada e Apagamento da Alteridade Real",
                              "desc":  "Avalia a distorção perceptual que magnifica qualidades projetadas e minimiza evidências objetivas de incompatibilidade.",
                              "color":  "bg-amber-600"
                          },
                          {
                              "id":  "dim4",
                              "label":  "Desregulação Autonômica e Impacto na Vida Prática",
                              "desc":  "Avalia a reatividade física (peito, sono, apetite) diante do distanciamento e o prejuízo sobre a autonomia cotidiana.",
                              "color":  "bg-rose-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Pensamentos sobre essa pessoa invadem minha mente involuntariamente durante o trabalho, estudos ou descanso, mesmo quando tento me concentrar em outra tarefa.",
                          "domain":  "dim1",
                          "domainLabel":  "Intrusão Cognitiva e Loop Obsessivo (Circuito CSTC)",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Passo longos períodos ensaiando diálogos imaginários, cenários futuros ou respostas perfeitas que eu gostaria de viver com essa pessoa.",
                          "domain":  "dim1",
                          "domainLabel":  "Intrusão Cognitiva e Loop Obsessivo (Circuito CSTC)",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Quando acordo ou antes de dormir, essa pessoa costuma ser o primeiro e o último pensamento automático do meu dia.",
                          "domain":  "dim1",
                          "domainLabel":  "Intrusão Cognitiva e Loop Obsessivo (Circuito CSTC)",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Mesmo reconhecendo racionalmente que pensar tanto nela me prejudica, sinto que não consigo \"desligar\" o circuito mental à vontade.",
                          "domain":  "dim1",
                          "domainLabel":  "Intrusão Cognitiva e Loop Obsessivo (Circuito CSTC)",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Releio mensagens antigas, áudios ou recordações de encontros passados repetidamente para extrair sinais de interesse oculto.",
                          "domain":  "dim1",
                          "domainLabel":  "Intrusão Cognitiva e Loop Obsessivo (Circuito CSTC)",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Sinto um impulso recorrente de checar se a pessoa está online, visualizou meu status ou interagiu em redes sociais.",
                          "domain":  "dim2",
                          "domainLabel":  "Vigilância de Micro-Sinais e Busca Dopaminérgica (VTA / RPE)",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Uma única resposta calorosa ou um elogio breve após dias de silêncio me causam uma euforia desproporcional que apaga toda a frustração anterior.",
                          "domain":  "dim2",
                          "domainLabel":  "Vigilância de Micro-Sinais e Busca Dopaminérgica (VTA / RPE)",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Analiso o tempo de resposta, a escolha de emojis ou o tom exato de cada frase tentando decifrar se ela gosta de mim na mesma intensidade.",
                          "domain":  "dim2",
                          "domainLabel":  "Vigilância de Micro-Sinais e Busca Dopaminérgica (VTA / RPE)",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Percebo que meu interesse e minha fixação aumentam justamente quando a pessoa se torna mais distante, ocupada ou ambígua.",
                          "domain":  "dim2",
                          "domainLabel":  "Vigilância de Micro-Sinais e Busca Dopaminérgica (VTA / RPE)",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Pessoas totalmente disponíveis, previsíveis e claras quanto ao interesse por mim costumam parecer \"sem graça\" perto da adrenalina da incerteza.",
                          "domain":  "dim2",
                          "domainLabel":  "Vigilância de Micro-Sinais e Busca Dopaminérgica (VTA / RPE)",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Tenho tendência a justificar ou reinterpretar comportamentos frios, incoerentes ou desatenciosos dessa pessoa como \"medo de se envolver\" ou \"excesso de trabalho\".",
                          "domain":  "dim3",
                          "domainLabel":  "Cristalização Idealizada e Apagamento da Alteridade Real",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Sinto que essa pessoa é única e insubstituível, e que ninguém mais no mundo poderia me proporcionar o mesmo encaixe ou brilho existencial.",
                          "domain":  "dim3",
                          "domainLabel":  "Cristalização Idealizada e Apagamento da Alteridade Real",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Evito conversar diretamente para esclarecer o que somos ou receber um \"não\" definitivo, porque prefiro manter a porta entreaberta da esperança.",
                          "domain":  "dim3",
                          "domainLabel":  "Cristalização Idealizada e Apagamento da Alteridade Real",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "No fundo, sinto que se essa pessoa finalmente me escolhesse por inteiro, minha insegurança e sensação de insuficiência seriam curadas.",
                          "domain":  "dim3",
                          "domainLabel":  "Cristalização Idealizada e Apagamento da Alteridade Real",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Mesmo conhecendo pouco a rotina real e os defeitos concretos dessa pessoa, sinto uma intimidade profunda e quase \"destinada\" com ela.",
                          "domain":  "dim3",
                          "domainLabel":  "Cristalização Idealizada e Apagamento da Alteridade Real",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Quando percebo frieza, demora incomum ou risco de rejeição, sinto sintomas físicos intensos (aperto no peito, nó no estômago, taquicardia ou tremor).",
                          "domain":  "dim4",
                          "domainLabel":  "Desregulação Autonômica e Impacto na Vida Prática",
                          "reverse":  false
                      },
                      {
                          "id":  17,
                          "text":  "Meu humor do dia inteiro depende diretamente de como foi minha última interação (ou falta de interação) com essa pessoa.",
                          "domain":  "dim4",
                          "domainLabel":  "Desregulação Autonômica e Impacto na Vida Prática",
                          "reverse":  false
                      },
                      {
                          "id":  18,
                          "text":  "Deixo de aproveitar compromissos, amizades ou projetos pessoais importantes porque fico aguardando ou orbitando a disponibilidade dela.",
                          "domain":  "dim4",
                          "domainLabel":  "Desregulação Autonômica e Impacto na Vida Prática",
                          "reverse":  false
                      },
                      {
                          "id":  19,
                          "text":  "Sinto uma sensação semelhante à abstinência física quando tento ficar alguns dias sem nenhum contato ou notícia dessa pessoa.",
                          "domain":  "dim4",
                          "domainLabel":  "Desregulação Autonômica e Impacto na Vida Prática",
                          "reverse":  false
                      },
                      {
                          "id":  20,
                          "text":  "Olhando com honestidade, percebo que passo mais tempo sofrendo pela ansiedade dessa conexão do que experimentando paz e bem-estar reais.",
                          "domain":  "dim4",
                          "domainLabel":  "Desregulação Autonômica e Impacto na Vida Prática",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  37,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  53,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  67,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  80,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "EMHI_D",
        "code":  "T-54",
        "shortTitle":  "EMHI-D (Hiper-Racionalização e Int...)",
        "fullTitle":  "Escala Multidimensional de Hiper-Racionalização e Intelectualização Defensiva (EMHI-D / T-54)",
        "cardDescription":  "20 itens (4 dim.). Analitismo Defensivo e Abstração do Afeto (dlPFC como Escudo), Desacoplamento Somático-Inter....",
        "category":  "Metacognição \u0026 Lógica",
        "icon":  "brain",
        "accentColor":  "blue",
        "protocolPrefix":  "DM-MET-",
        "instruction":  "Aviso Científico e Psicoeducativo: Esta escala dimensional foi estruturada com base na literatura clínica sobre mecanismos de defesa cognitivos (Anna Freud; Defense Style Questionnaire - DSQ-40), nos modelos de Felt Sense e Focusing (Eugene Gendlin), na neurobiologia da recons...",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Discordo Totalmente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Discordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Concordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Concordo Totalmente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "dim1",
                              "label":  "Analitismo Defensivo e Abstração do Afeto (dlPFC como Escudo)",
                              "desc":  "Avalia a tendência automática de converter emoções ameaçadoras ou íntimas em teorias, discursos técnicos ou explicações abstratas.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "dim2",
                              "label":  "Desacoplamento Somático-Interoceptivo (Desconexão da Ínsula Anterior)",
                              "desc":  "Avalia a dificuldade de perceber os sinais viscerais do corpo no momento presente e o distanciamento do Felt Sense.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "dim3",
                              "label":  "Ilusão do Insight Suficiente (Hiato Entre Compreender e Elaborar)",
                              "desc":  "Avalia a crença de que entender cognitivamente a causa de um padrão equivale a superá-lo, gerando frustração pela persistência dos sintomas.",
                              "color":  "bg-amber-600"
                          },
                          {
                              "id":  "dim4",
                              "label":  "Análise-Paralisia e Controle Epistêmico (Sequestro pela DMN)",
                              "desc":  "Avalia a ruminação explicativa interminável que substitui a entrega, a espontaneidade e a ação encarnada nos vínculos.",
                              "color":  "bg-rose-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Quando alguém me pergunta como estou me sentindo em um momento difícil, costumo responder com uma explicação lógica do contexto em vez de expressar a emoção em si.",
                          "domain":  "dim1",
                          "domainLabel":  "Analitismo Defensivo e Abstração do Afeto (dlPFC como Escudo)",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Diante de conflitos afetivos, sinto alívio ao rotular o comportamento meu ou do outro com termos psicológicos, como se estivesse analisando um caso externo.",
                          "domain":  "dim1",
                          "domainLabel":  "Analitismo Defensivo e Abstração do Afeto (dlPFC como Escudo)",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Sinto desconforto ou vulnerabilidade excessiva se não conseguir encontrar uma justificativa racional imediata para minha tristeza, raiva ou angústia.",
                          "domain":  "dim1",
                          "domainLabel":  "Analitismo Defensivo e Abstração do Afeto (dlPFC como Escudo)",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Em discussões ou sessões terapêuticas, percebo que falo muito rápido e construo argumentos longos sempre que o assunto começa a tocar em feridas reais.",
                          "domain":  "dim1",
                          "domainLabel":  "Analitismo Defensivo e Abstração do Afeto (dlPFC como Escudo)",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Tenho o hábito de consumir artigos, vídeos ou livros sobre saúde mental para me sentir no controle, mas evito me expor às emoções que esses conteúdos descrevem.",
                          "domain":  "dim1",
                          "domainLabel":  "Analitismo Defensivo e Abstração do Afeto (dlPFC como Escudo)",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Tenho grande dificuldade de localizar fisicamente onde uma emoção está acontecendo no meu corpo (peito, garganta, estômago, ombros) no momento em que a vivo.",
                          "domain":  "dim2",
                          "domainLabel":  "Desacoplamento Somático-Interoceptivo (Desconexão da Ínsula Anterior)",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Muitas vezes só percebo que estou estressado ou sobrecarregado quando meu corpo adoece (dor de cabeça, gastrite, insônia ou trava muscular súbita).",
                          "domain":  "dim2",
                          "domainLabel":  "Desacoplamento Somático-Interoceptivo (Desconexão da Ínsula Anterior)",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Sinto que vivo quase inteiramente \"da cabeça para cima\", como se meu corpo fosse apenas um veículo que transporta meus pensamentos.",
                          "domain":  "dim2",
                          "domainLabel":  "Desacoplamento Somático-Interoceptivo (Desconexão da Ínsula Anterior)",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Exercícios de escaneamento corporal ou respiração silenciosa me deixam inquieto porque parece que estou \"perdendo tempo\" sem resolver nada objetivamente.",
                          "domain":  "dim2",
                          "domainLabel":  "Desacoplamento Somático-Interoceptivo (Desconexão da Ínsula Anterior)",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Quando sinto vontade de chorar ou um nó na garganta, minha mente imediatamente busca explicações racionais até que a sensação física se dissolva ou trave.",
                          "domain":  "dim2",
                          "domainLabel":  "Desacoplamento Somático-Interoceptivo (Desconexão da Ínsula Anterior)",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Sinto profunda frustração por entender exatamente a origem dos meus padrões emocionais, mas continuar reagindo da mesma maneira na prática.",
                          "domain":  "dim3",
                          "domainLabel":  "Ilusão do Insight Suficiente (Hiato Entre Compreender e Elaborar)",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Acredito que, se eu pensar com lógica suficiente sobre um problema emocional, eventualmente encontrarei a resposta definitiva que fará a angústia desaparecer.",
                          "domain":  "dim3",
                          "domainLabel":  "Ilusão do Insight Suficiente (Hiato Entre Compreender e Elaborar)",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Costumo sentir uma sensação de superioridade ou alívio enganoso por já ter \"decifrado\" meus traumas, mesmo quando minha vida relacional continua bloqueada.",
                          "domain":  "dim3",
                          "domainLabel":  "Ilusão do Insight Suficiente (Hiato Entre Compreender e Elaborar)",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Julgo que sentir medo ou tristeza por algo que \"não faz sentido lógico\" é um sinal de fraqueza cognitiva que devo corrigir com argumentos.",
                          "domain":  "dim3",
                          "domainLabel":  "Ilusão do Insight Suficiente (Hiato Entre Compreender e Elaborar)",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Quando recebo apoio puramente afetivo sem soluções práticas ou explicações lógicas, sinto que o acolhimento foi inútil ou insuficiente.",
                          "domain":  "dim3",
                          "domainLabel":  "Ilusão do Insight Suficiente (Hiato Entre Compreender e Elaborar)",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Passo horas repassando diálogos ou eventos afetivos na mente tentando encontrar a explicação \"exata\" do que o outro quis dizer, sem tomar uma atitude real.",
                          "domain":  "dim4",
                          "domainLabel":  "Análise-Paralisia e Controle Epistêmico (Sequestro pela DMN)",
                          "reverse":  false
                      },
                      {
                          "id":  17,
                          "text":  "Evito tomar decisões importantes na vida pessoal ou afetiva enquanto não tiver analisado todas as variáveis possíveis e neutralizado o risco de erro emocional.",
                          "domain":  "dim4",
                          "domainLabel":  "Análise-Paralisia e Controle Epistêmico (Sequestro pela DMN)",
                          "reverse":  false
                      },
                      {
                          "id":  18,
                          "text":  "Pessoas próximas já comentaram que pareço distante, excessivamente técnico ou \"frio\" justamente nos momentos em que o vínculo exigia presença emocional.",
                          "domain":  "dim4",
                          "domainLabel":  "Análise-Paralisia e Controle Epistêmico (Sequestro pela DMN)",
                          "reverse":  false
                      },
                      {
                          "id":  19,
                          "text":  "Tenho dificuldade de simplesmente me entregar a momentos de prazer, música ou intimidade sem que um \"narrador interno\" fique analisando e avaliando a experiência.",
                          "domain":  "dim4",
                          "domainLabel":  "Análise-Paralisia e Controle Epistêmico (Sequestro pela DMN)",
                          "reverse":  false
                      },
                      {
                          "id":  20,
                          "text":  "Sinto que minha mente está exausta de tanto pensar sobre mim mesmo, mas ainda assim não consigo desligar o fluxo de teorias e interpretações.",
                          "domain":  "dim4",
                          "domainLabel":  "Análise-Paralisia e Controle Epistêmico (Sequestro pela DMN)",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  37,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  53,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  67,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  80,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "EME_AA",
        "code":  "T-53",
        "shortTitle":  "EME-AA (Esquiva Experiencial, Anes...)",
        "fullTitle":  "Escala Multidimensional de Esquiva Experiencial, Anestesia Afetiva e Supressão Emocional (EME-AA / T-53)",
        "cardDescription":  "20 itens (4 dim.). Aversão ao Desconforto e Medo de Sentir (Intolerância Afetiva / dACC e Amígdala), Anestesia....",
        "category":  "Regulação Emocional",
        "icon":  "compass",
        "accentColor":  "teal",
        "protocolPrefix":  "DM-REG-",
        "instruction":  "Aviso Científico e Psicoeducativo: Esta escala dimensional foi estruturada com base nos modelos teóricos da Terapia de Aceitação e Compromisso (ACT - Hayes, Strosahl \u0026 Wilson) , no Acceptance and Action Questionnaire (AAQ-2) , no Brief Experiential Avoidance Questionnaire (BEA...",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Discordo Totalmente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Discordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Concordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Concordo Totalmente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "dim1",
                              "label":  "Aversão ao Desconforto e Medo de Sentir (Intolerância Afetiva / dACC e Amígdala)",
                              "desc":  "Avalia a intolerância a sensações viscerais incômodas e a crença de que emoções difíceis são ameaças destrutivas que precisam ser eliminadas.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "dim2",
                              "label":  "Anestesia Emocional e Supressão Somática (Emotional Numbing / Ínsula Anterior)",
                              "desc":  "Mede o grau de embotamento afetivo, a desconexão dos marcadores corporais e a sensação de viver como um observador distante de si mesmo.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "dim3",
                              "label":  "Fuga Comportamental e Distração Compulsiva (Vias Dopaminérgicas / Reforço Negativo)",
                              "desc":  "Identifica o uso compulsivo de distrações externas (telas, hiperocupação no trabalho, consumo e substâncias) para anestesiar tensões internas.",
                              "color":  "bg-amber-600"
                          },
                          {
                              "id":  "dim4",
                              "label":  "Perda de Flexibilidade Psicológica e Estreitamento Existencial (ACT / Rigidez Cognitiva)",
                              "desc":  "Mede o custo vital da esquiva: desistência de valores significativos, aprisionamento na rotina segura e empobrecimento da agência pessoal.",
                              "color":  "bg-rose-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Quando surge uma sensação de ansiedade, tristeza ou aperto no peito, meu impulso imediato é tentar fazê-la desaparecer a qualquer custo.",
                          "domain":  "dim1",
                          "domainLabel":  "Aversão ao Desconforto e Medo de Sentir (Intolerância Afetiva / dACC e Amígdala)",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Considero inaceitável ou perigoso experimentar tristeza profunda, medo ou vulnerabilidade diante dos outros.",
                          "domain":  "dim1",
                          "domainLabel":  "Aversão ao Desconforto e Medo de Sentir (Intolerância Afetiva / dACC e Amígdala)",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Tenho receio de que, se eu me permitir sentir certas emoções, perderei completamente o controle sobre meus pensamentos e comportamentos.",
                          "domain":  "dim1",
                          "domainLabel":  "Aversão ao Desconforto e Medo de Sentir (Intolerância Afetiva / dACC e Amígdala)",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Faço esforços conscientes constantes para evitar situações, pessoas, conversas ou memórias que possam despertar sensações incômodas.",
                          "domain":  "dim1",
                          "domainLabel":  "Aversão ao Desconforto e Medo de Sentir (Intolerância Afetiva / dACC e Amígdala)",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Acredito firmemente que, para construir uma vida saudável e produtiva, é obrigatório eliminar primeiro as sensações de medo e insegurança.",
                          "domain":  "dim1",
                          "domainLabel":  "Aversão ao Desconforto e Medo de Sentir (Intolerância Afetiva / dACC e Amígdala)",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Com frequência, sinto-me como se estivesse vivendo atrás de uma vidraça fumê, sem conseguir me comover ou me envolver genuinamente com a vida.",
                          "domain":  "dim2",
                          "domainLabel":  "Anestesia Emocional e Supressão Somática (Emotional Numbing / Ínsula Anterior)",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Percebo que não consigo mais sentir com clareza as emoções positivas (alegria espontânea, entusiasmo, ternura amorosa) como sentia no passado.",
                          "domain":  "dim2",
                          "domainLabel":  "Anestesia Emocional e Supressão Somática (Emotional Numbing / Ínsula Anterior)",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Diante de conflitos relacionais ou momentos dolorosos, meu corpo tende a \u0027desligar\u0027 ou ficar dormente, adotando uma postura fria ou impassível.",
                          "domain":  "dim2",
                          "domainLabel":  "Anestesia Emocional e Supressão Somática (Emotional Numbing / Ínsula Anterior)",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Pessoas próximas ou familiares já me disseram que pareço excessivamente intelectualizado, impenetrável ou distante do próprio afeto.",
                          "domain":  "dim2",
                          "domainLabel":  "Anestesia Emocional e Supressão Somática (Emotional Numbing / Ínsula Anterior)",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Tenho grande dificuldade para identificar com precisão o que está acontecendo no meu corpo (tensões, respiração, batimentos) em fases de estresse.",
                          "domain":  "dim2",
                          "domainLabel":  "Anestesia Emocional e Supressão Somática (Emotional Numbing / Ínsula Anterior)",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Sempre que fico sozinho em silêncio ou sinto um vazio incômodo, abro no mesmo instante o celular para navegar nas redes ou ver vídeos.",
                          "domain":  "dim3",
                          "domainLabel":  "Fuga Comportamental e Distração Compulsiva (Vias Dopaminérgicas / Reforço Negativo)",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Utilizo o excesso de trabalho, tarefas burocráticas ou rotinas hiperocupadas como uma blindagem para não pensar em dores pessoais não resolvidas.",
                          "domain":  "dim3",
                          "domainLabel":  "Fuga Comportamental e Distração Compulsiva (Vias Dopaminérgicas / Reforço Negativo)",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Costumo recorrer com frequência a alimentos específicos, compras por impulso, séries maratonadas ou álcool/medicamentos para calar angústias do dia.",
                          "domain":  "dim3",
                          "domainLabel":  "Fuga Comportamental e Distração Compulsiva (Vias Dopaminérgicas / Reforço Negativo)",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Experimento uma inquietação ou pavor visceral quando sou forçado a vivenciar momentos prolongados de inatividade sem estímulos externos.",
                          "domain":  "dim3",
                          "domainLabel":  "Fuga Comportamental e Distração Compulsiva (Vias Dopaminérgicas / Reforço Negativo)",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Quando uma conversa íntima ameaça tocar em feridas ou vulnerabilidades, mudo rapidamente de assunto, faço uma ironia ou encerro a interação.",
                          "domain":  "dim3",
                          "domainLabel":  "Fuga Comportamental e Distração Compulsiva (Vias Dopaminérgicas / Reforço Negativo)",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Já desisti de sonhos vocacionais, projetos audaciosos ou relacionamentos promissores pelo pavor do desconforto emocional que poderiam provocar.",
                          "domain":  "dim4",
                          "domainLabel":  "Perda de Flexibilidade Psicológica e Estreitamento Existencial (ACT / Rigidez Cognitiva)",
                          "reverse":  false
                      },
                      {
                          "id":  17,
                          "text":  "Minha vida cotidiana tornou-se estreita e previsível, desenhada quase exclusivamente para me proteger contra crises, críticas e imprevisibilidades.",
                          "domain":  "dim4",
                          "domainLabel":  "Perda de Flexibilidade Psicológica e Estreitamento Existencial (ACT / Rigidez Cognitiva)",
                          "reverse":  false
                      },
                      {
                          "id":  18,
                          "text":  "Diante de decisões que poderiam transformar minha história mas envolvem risco de rejeição, prefiro recuar e suportar a frustração já conhecida.",
                          "domain":  "dim4",
                          "domainLabel":  "Perda de Flexibilidade Psicológica e Estreitamento Existencial (ACT / Rigidez Cognitiva)",
                          "reverse":  false
                      },
                      {
                          "id":  19,
                          "text":  "Sinto que gasto uma quantidade enorme de energia vital tentando gerenciar meus humores e medos, sobrando pouco ânimo para viver de verdade.",
                          "domain":  "dim4",
                          "domainLabel":  "Perda de Flexibilidade Psicológica e Estreitamento Existencial (ACT / Rigidez Cognitiva)",
                          "reverse":  false
                      },
                      {
                          "id":  20,
                          "text":  "Se eu pudesse escolher entre uma vida rica em significado com dores inevitáveis e uma vida neutra sem nenhuma dor, frequentemente preferiria não sentir nada.",
                          "domain":  "dim4",
                          "domainLabel":  "Perda de Flexibilidade Psicológica e Estreitamento Existencial (ACT / Rigidez Cognitiva)",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  37,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  53,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  67,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  80,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "EMSV_VE",
        "code":  "T-52",
        "shortTitle":  "EMSV-VE (Sentido de Vida, Vazio Exi...)",
        "fullTitle":  "Escala Multidimensional de Sentido de Vida, Vazio Existencial e Vontade de Sentido (EMSV-VE / T-52)",
        "cardDescription":  "16 itens (4 dim.). Presença de Sentido e Propósito Eudaimônico (vmPFC / Coerência), Frustração Existencial e Se....",
        "category":  "Humor \u0026 Existencial",
        "icon":  "sun",
        "accentColor":  "emerald",
        "protocolPrefix":  "DM-HUM-",
        "instruction":  "Aviso Científico e Psicoeducativo: Esta escala foi estruturada com base nos postulados da Logoterapia e Análise Existencial de Viktor Frankl , no Purpose in Life Test (PIL - Crumbaugh \u0026 Maholick) e nas pesquisas contemporâneas em neurociência afetiva sobre bem-estar eudaimônic...",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Discordo Totalmente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Discordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Neutro / Às Vezes",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Concordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Concordo Totalmente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "dim1",
                              "label":  "Presença de Sentido e Propósito Eudaimônico (vmPFC / Coerência)",
                              "desc":  "Mede a clareza sobre seus objetivos vitais e a sensação de que seu cotidiano possui relevância e direção duradoura.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "dim2",
                              "label":  "Frustração Existencial e Sensação de Vazio (Vácuo Noogênico)",
                              "desc":  "Mede a intensidade de sensações de desvitalização, futilidade, cinismo defensivo e tédio crônico (itens invertidos no cálculo global).",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "dim3",
                              "label":  "Vontade de Sentido e Agência Autodirigida (dlPFC / Autonomia)",
                              "desc":  "Mede a determinação ativa em buscar significado, aprender com a vida e agir com responsabilidade pessoal.",
                              "color":  "bg-amber-600"
                          },
                          {
                              "id":  "dim4",
                              "label":  "Resiliência Axiológica e Valores de Atitude (Frankl / Soberania)",
                              "desc":  "Mede a capacidade de sustentar integridade moral, dignidade e propósito mesmo diante de perdas, crises e dores inevitáveis.",
                              "color":  "bg-rose-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Tenho uma compreensão clara daquilo que torna a minha vida significativa e digna de ser vivida.",
                          "domain":  "dim1",
                          "domainLabel":  "Presença de Sentido e Propósito Eudaimônico (vmPFC / Coerência)",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "As metas e projetos pelos quais trabalho refletem genuinamente meus valores mais profundos, e não apenas pressões sociais.",
                          "domain":  "dim1",
                          "domainLabel":  "Presença de Sentido e Propósito Eudaimônico (vmPFC / Coerência)",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Ao acordar pela manhã, sinto entusiasmo por saber que minhas ações do dia farão diferença para alguém ou para o mundo.",
                          "domain":  "dim1",
                          "domainLabel":  "Presença de Sentido e Propósito Eudaimônico (vmPFC / Coerência)",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Mesmo nos dias exaustivos, consigo reconhecer que meu cansaço foi investido em algo que realmente importa.",
                          "domain":  "dim1",
                          "domainLabel":  "Presença de Sentido e Propósito Eudaimônico (vmPFC / Coerência)",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Com frequência sou assaltado por uma sensação silenciosa de que minha rotina é um teatro sem sentido ou relevância real.",
                          "domain":  "dim2",
                          "domainLabel":  "Frustração Existencial e Sensação de Vazio (Vácuo Noogênico)",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Recorro com frequência a distrações digitais, compras ou comida para silenciar um sentimento incômodo de vazio interior.",
                          "domain":  "dim2",
                          "domainLabel":  "Frustração Existencial e Sensação de Vazio (Vácuo Noogênico)",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Sinto que conquistei estabilidade material ou profissional, mas essas conquistas não preencheram o descompasso que sinto por dentro.",
                          "domain":  "dim2",
                          "domainLabel":  "Frustração Existencial e Sensação de Vazio (Vácuo Noogênico)",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Pego-me frequentemente pensando com cinismo: \u0027Tanto faz o que eu faço, nada realmente importa no final das contas\u0027.",
                          "domain":  "dim2",
                          "domainLabel":  "Frustração Existencial e Sensação de Vazio (Vácuo Noogênico)",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Não espero passivamente que as circunstâncias me façam feliz; assumo a responsabilidade por construir meu próprio horizonte.",
                          "domain":  "dim3",
                          "domainLabel":  "Vontade de Sentido e Agência Autodirigida (dlPFC / Autonomia)",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Dedico tempo e esforço para projetos de aprendizado ou contribuição social que não visam apenas ganho financeiro imediato.",
                          "domain":  "dim3",
                          "domainLabel":  "Vontade de Sentido e Agência Autodirigida (dlPFC / Autonomia)",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Quando descubro que um caminho profissional ou pessoal perdeu a coerência ética, tenho coragem de recalcular a rota.",
                          "domain":  "dim3",
                          "domainLabel":  "Vontade de Sentido e Agência Autodirigida (dlPFC / Autonomia)",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Sinto que sou autor das minhas escolhas e recuso o papel de vítima indefesa das circunstâncias cotidianas.",
                          "domain":  "dim3",
                          "domainLabel":  "Vontade de Sentido e Agência Autodirigida (dlPFC / Autonomia)",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Quando enfrento um sofrimento que não posso mudar, busco transformar essa dor em amadurecimento moral e empatia com o outro.",
                          "domain":  "dim4",
                          "domainLabel":  "Resiliência Axiológica e Valores de Atitude (Frankl / Soberania)",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Encontro força interior para persistir em momentos difíceis lembrando das pessoas que amo ou das causas pelas quais luto.",
                          "domain":  "dim4",
                          "domainLabel":  "Resiliência Axiológica e Valores de Atitude (Frankl / Soberania)",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Acredito firmemente que mesmo as experiências mais duras e traumáticas do meu passado podem ser resignificadas para servir ao bem de outros.",
                          "domain":  "dim4",
                          "domainLabel":  "Resiliência Axiológica e Valores de Atitude (Frankl / Soberania)",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Sei que ninguém pode me tirar a liberdade de escolher qual atitude adotarei frente a qualquer situação adversa.",
                          "domain":  "dim4",
                          "domainLabel":  "Resiliência Axiológica e Valores de Atitude (Frankl / Soberania)",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  34,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  51,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  66,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  80,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "EMCS_PS",
        "code":  "",
        "shortTitle":  "EMCS-PS (Codependência, Papel de Sa...)",
        "fullTitle":  "Escala Multidimensional de Codependência, Papel de Salvador e Desconexão do Self (EMCS-PS)",
        "cardDescription":  "16 itens (4 dim.). Compulsão por Cuidado e Resgate do Outro, Medo Visceral do Abandono e da Rejeição, Supressão....",
        "category":  "Relacionamentos \u0026 Apego",
        "icon":  "users",
        "accentColor":  "rose",
        "protocolPrefix":  "DM-REL-",
        "instruction":  "Sobre a Escala: A EMCS-PS é um instrumento psicoeducativo baseado na literatura clínica de apego (Bowlby), esquemas desadaptativos de auto-sacrifício (Young), triangulação dramática (Karpman) e neurobiologia da dor social (Eisenberger \u0026 Lieberman). Avalia 16 indicadores clínic...",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Discordo Totalmente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Discordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Neutro / Às Vezes",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Concordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Concordo Totalmente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "dim1",
                              "label":  "Compulsão por Cuidado e Resgate do Outro",
                              "desc":  "Mede a tendência automática e involuntária de assumir a resolução dos problemas e crises alheias.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "dim2",
                              "label":  "Medo Visceral do Abandono e da Rejeição",
                              "desc":  "Avalia a hiper-reatividade da dor social no dACC diante da perspectiva de desagradar ou afastar vínculos.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "dim3",
                              "label":  "Supressão das Próprias Necessidades e Auto-Sacrifício",
                              "desc":  "Mede a desconexão interoceptiva e o hábito de anular as próprias vontades para priorizar o outro.",
                              "color":  "bg-amber-600"
                          },
                          {
                              "id":  "dim4",
                              "label":  "Dificuldade de Estabelecer Limites e Autonomia Relacional",
                              "desc":  "Mede a vulnerabilidade a invasões de fronteiras e o ressentimento gerado pela incapacidade de sustentar o \u0027não\u0027.",
                              "color":  "bg-rose-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Quando percebo alguém próximo passando por um dilema ou erro, sinto um impulso quase incontrolável de intervir imediatamente para resolver.",
                          "domain":  "dim1",
                          "domainLabel":  "Compulsão por Cuidado e Resgate do Outro",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Fico pensando obsessivamente em soluções para crises financeiras, profissionais ou afetivas de pessoas que nem sequer me pediram ajuda.",
                          "domain":  "dim1",
                          "domainLabel":  "Compulsão por Cuidado e Resgate do Outro",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Costumo atrair parceiros ou amigos emocionalmente imaturos, caóticos ou dependentes, sentindo que tenho a \u0027missão\u0027 de transformá-los.",
                          "domain":  "dim1",
                          "domainLabel":  "Compulsão por Cuidado e Resgate do Outro",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Sinto-me mais seguro e valorizado em uma relação quando o outro depende substancialmente de mim para funcionar no dia a dia.",
                          "domain":  "dim1",
                          "domainLabel":  "Compulsão por Cuidado e Resgate do Outro",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Se alguém que amo fica em silêncio ou demonstra descontentamento, sinto um aperto imediato no peito e assumo que a culpa é minha.",
                          "domain":  "dim2",
                          "domainLabel":  "Medo Visceral do Abandono e da Rejeição",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "A mera possibilidade de ser rejeitado ou abandonado me causa uma ansiedade física tão avassaladora que sou capaz de qualquer concessão para evitá-la.",
                          "domain":  "dim2",
                          "domainLabel":  "Medo Visceral do Abandono e da Rejeição",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "No fundo, tenho a crença inconsciente de que se eu não for extremamente prestativo e útil, as pessoas perderão o interesse em ficar comigo.",
                          "domain":  "dim2",
                          "domainLabel":  "Medo Visceral do Abandono e da Rejeição",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Sinto um pavor paralisante de conflitos ou discussões abertas, preferindo ceder e pedir desculpas mesmo quando sei que estou com a razão.",
                          "domain":  "dim2",
                          "domainLabel":  "Medo Visceral do Abandono e da Rejeição",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Quando me perguntam o que eu gostaria de comer, assistir ou fazer no fim de semana, com frequência percebo que não tenho a menor ideia.",
                          "domain":  "dim3",
                          "domainLabel":  "Supressão das Próprias Necessidades e Auto-Sacrifício",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Ignoro sinais claros de cansaço extremo, sono ou dor corporal para cumprir compromissos ou favores que prometi aos outros.",
                          "domain":  "dim3",
                          "domainLabel":  "Supressão das Próprias Necessidades e Auto-Sacrifício",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Cuidar de mim mesmo (comprar algo para mim, tirar um dia de folga ou descansar) desperta uma sensação corrosiva de culpa e egoísmo.",
                          "domain":  "dim3",
                          "domainLabel":  "Supressão das Próprias Necessidades e Auto-Sacrifício",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Sinto que minha identidade só existe quando estou desempenhando um papel útil na vida de alguém; sem isso, sinto um vazio insuportável.",
                          "domain":  "dim3",
                          "domainLabel":  "Supressão das Próprias Necessidades e Auto-Sacrifício",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Dizer \u0027não\u0027 a um pedido de ajuda de familiares, amigos ou colegas me custa tanta angústia mental que acabo dizendo \u0027sim\u0027 contra a minha vontade.",
                          "domain":  "dim4",
                          "domainLabel":  "Dificuldade de Estabelecer Limites e Autonomia Relacional",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Com frequência me pego tomado por um ressentimento amargo e silencioso contra as pessoas que ajudo, pensando: \u0027Depois de tudo o que eu fiz por elas!\u0027.",
                          "domain":  "dim4",
                          "domainLabel":  "Dificuldade de Estabelecer Limites e Autonomia Relacional",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Tenho extrema dificuldade em pedir ajuda quando estou sobrecarregado, acreditando que \u0027tenho que dar conta de tudo sozinho\u0027.",
                          "domain":  "dim4",
                          "domainLabel":  "Dificuldade de Estabelecer Limites e Autonomia Relacional",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Permito repetidamente que pessoas ultrapassem meus limites de privacidade, tempo ou dinheiro para evitar o desconforto de uma conversa difícil.",
                          "domain":  "dim4",
                          "domainLabel":  "Dificuldade de Estabelecer Limites e Autonomia Relacional",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  34,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  51,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  66,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  80,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "EMCS_LIDE",
        "code":  "",
        "shortTitle":  "EMCS-LIDE (Culpa do Sobrevivente, Lea...)",
        "fullTitle":  "Escala Multidimensional de Culpa do Sobrevivente, Lealdades Invisíveis e Dívida Existencial (EMCS-LIDE)",
        "cardDescription":  "20 itens (4 dim.). Culpa por Prosperidade e Dissenso de Destino, Lealdade pelo Sofrimento Compartilhado, Respon....",
        "category":  "Trauma \u0026 Esquemas",
        "icon":  "shield-alert",
        "accentColor":  "purple",
        "protocolPrefix":  "DM-TRM-",
        "instruction":  "Orientações para Preenchimento: Este instrumento clínico avalia como seu sistema nervoso e seus esquemas relacionais processam o sucesso, a estabilidade material e a felicidade pessoal em relação à sua família de origem e grupo de pertencimento. Responda a cada uma das 20 afir...",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Discordo Totalmente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Discordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Neutro / Às Vezes",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Concordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Concordo Totalmente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "dim1",
                              "label":  "Culpa por Prosperidade e Dissenso de Destino",
                              "desc":  "Mede a aflição e o constrangimento somático ao atingir patamares de vida superiores aos dos familiares de origem.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "dim2",
                              "label":  "Lealdade pelo Sofrimento Compartilhado",
                              "desc":  "Avalia a crença inconsciente de que o pertencimento à família exige carregar dores e limitações semelhantes.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "dim3",
                              "label":  "Responsabilidade Onipotente e Papel de Salvador",
                              "desc":  "Mede a compulsão de resgatar familiares adultos, assumindo o papel de sustentáculo e amortecedor de crises.",
                              "color":  "bg-amber-600"
                          },
                          {
                              "id":  "dim4",
                              "label":  "Auto-Repressão do Merecimento e Tributo Inconsciente",
                              "desc":  "Avalia atos de sabotagem orçamentária, somatizações ou boicote afetivo como compensação por estar bem.",
                              "color":  "bg-rose-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Quando as coisas dão muito certo para mim (dinheiro, carreira ou amor), sinto um incômodo inexplicável ou vergonha ao encontrar meus familiares.",
                          "domain":  "dim1",
                          "domainLabel":  "Culpa por Prosperidade e Dissenso de Destino",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Sinto-me desconfortável em falar sobre minhas conquistas ou meu conforto material para meus pais ou irmãos, temendo feri-los ou parecer arrogante.",
                          "domain":  "dim1",
                          "domainLabel":  "Culpa por Prosperidade e Dissenso de Destino",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Costumo esconder compras de itens de maior valor ou viagens para não parecer que estou \"abandonando\" a simplicidade da minha família de origem.",
                          "domain":  "dim1",
                          "domainLabel":  "Culpa por Prosperidade e Dissenso de Destino",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "A pergunta \"por que eu tive essas chances se meus pais sofreram tanto?\" ecoa por dentro com um sentimento corrosivo de injustiça e peso moral.",
                          "domain":  "dim1",
                          "domainLabel":  "Culpa por Prosperidade e Dissenso de Destino",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Ao receber elogios ou bônus relevantes, a primeira reação física é um aperto na garganta ou no peito, como se estivesse usurpando algo alheio.",
                          "domain":  "dim1",
                          "domainLabel":  "Culpa por Prosperidade e Dissenso de Destino",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "No fundo, sinto que ter uma vida leve e despreocupada seria uma traição invisível ao sacrifício e sofrimento dos meus antepassados.",
                          "domain":  "dim2",
                          "domainLabel":  "Lealdade pelo Sofrimento Compartilhado",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Sinto-me mais conectado e acolhido no meu clã quando também tenho problemas graves para lamentar em conjunto nas reuniões de família.",
                          "domain":  "dim2",
                          "domainLabel":  "Lealdade pelo Sofrimento Compartilhado",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Experimentar alegria plena sem ressalvas gera um receio imediato de que algo terrível vai acontecer para me castigar.",
                          "domain":  "dim2",
                          "domainLabel":  "Lealdade pelo Sofrimento Compartilhado",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Percebo que repito certos hábitos de escassez (guardar comida vencida, usar roupas gastas, recusar conforto) apenas para manter fidelidade às minhas origens.",
                          "domain":  "dim2",
                          "domainLabel":  "Lealdade pelo Sofrimento Compartilhado",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Quando penso em morar longe ou construir um estilo de vida diferente do padrão familiar, sinto um medo infantil de ser rejeitado ou excluído.",
                          "domain":  "dim2",
                          "domainLabel":  "Lealdade pelo Sofrimento Compartilhado",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Sinto que é minha obrigação moral e financeira resolver as crises de parentes adultos que tomam decisões imprudentes de forma crônica.",
                          "domain":  "dim3",
                          "domainLabel":  "Responsabilidade Onipotente e Papel de Salvador",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Dizer \"não\" a um pedido de ajuda financeira ou emocional da minha família me causa uma angústia somática tão insuportável que acabo cedendo.",
                          "domain":  "dim3",
                          "domainLabel":  "Responsabilidade Onipotente e Papel de Salvador",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Assumo com frequência o papel de terapeuta, advogado ou provedor de pais e irmãos, colocando meus próprios planos em segundo plano.",
                          "domain":  "dim3",
                          "domainLabel":  "Responsabilidade Onipotente e Papel de Salvador",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Se alguém da minha família sofre ou fracassa, sinto-me pessoalmente culpado, como se eu tivesse negligenciado minha responsabilidade de salvação.",
                          "domain":  "dim3",
                          "domainLabel":  "Responsabilidade Onipotente e Papel de Salvador",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Sinto que ganho meu direito de existir na família apenas quando estou sendo útil, socorrendo ou resolvendo emergências alheias.",
                          "domain":  "dim3",
                          "domainLabel":  "Responsabilidade Onipotente e Papel de Salvador",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Pouco tempo depois de alcançar uma conquista importante, cometo erros financeiros graves, desorganizo meu orçamento ou perco recursos.",
                          "domain":  "dim4",
                          "domainLabel":  "Auto-Repressão do Merecimento e Tributo Inconsciente",
                          "reverse":  false
                      },
                      {
                          "id":  17,
                          "text":  "Desenvolvo dores físicas inexplicáveis, enxaquecas ou fadiga incapacitante justamente quando a minha rotina profissional e pessoal está estável.",
                          "domain":  "dim4",
                          "domainLabel":  "Auto-Repressão do Merecimento e Tributo Inconsciente",
                          "reverse":  false
                      },
                      {
                          "id":  18,
                          "text":  "Costumo escolher relacionamentos afetivos caóticos, desgastantes ou financeiramente dependentes que reproduzem o sofrimento da minha infância.",
                          "domain":  "dim4",
                          "domainLabel":  "Auto-Repressão do Merecimento e Tributo Inconsciente",
                          "reverse":  false
                      },
                      {
                          "id":  19,
                          "text":  "Empresto dinheiro que me fará falta para pessoas que claramente não têm como pagar, apenas para me desvencilhar da culpa de ter acumulado reserva.",
                          "domain":  "dim4",
                          "domainLabel":  "Auto-Repressão do Merecimento e Tributo Inconsciente",
                          "reverse":  false
                      },
                      {
                          "id":  20,
                          "text":  "Sinto uma estranha sensação de alívio psíquico quando passo por uma crise ou prejuízo material, como se a dívida moral tivesse sido temporariamente paga.",
                          "domain":  "dim4",
                          "domainLabel":  "Auto-Repressão do Merecimento e Tributo Inconsciente",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  42,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  64,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  82,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  100,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "EMAS_AS",
        "code":  "",
        "shortTitle":  "EMAS-AS (Auto-Sabotagem, Aversão à...)",
        "fullTitle":  "Escala Multidimensional de Auto-Sabotagem, Aversão à Serenidade e Tolerância ao Bem-Estar (EMAS-AS)",
        "cardDescription":  "20 itens (4 dim.). Aversão à Calmaria e Ansiedade Antecipatória de Catástrofe (ACAC), Comportamentos Ativos de....",
        "category":  "Trauma \u0026 Esquemas",
        "icon":  "shield-alert",
        "accentColor":  "purple",
        "protocolPrefix":  "DM-TRM-",
        "instruction":  "Instruções e Fundamentação Científica: Este instrumento avalia como seu sistema nervoso lida com momentos de estabilidade, paz afetiva e conquistas positivas. Para cada afirmação a seguir, assinale a opção que melhor descreve sua experiência somática e seus comportamentos espo...",
        "options":  [
                        {
                            "value":  1,
                            "label":  "1 Nunca / Raramente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "2 Ocasionalmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "3 Frequentemente",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "4 Muito Frequentemente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "5 Quase Sempre",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "dim1",
                              "label":  "Aversão à Calmaria e Ansiedade Antecipatória de Catástrofe (ACAC)",
                              "desc":  "Mede a hipervigilância do BNST e a incapacidade fisiológica de confiar que a estabilidade é segura.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "dim2",
                              "label":  "Comportamentos Ativos de Auto-Sabotagem e Provocação de Crises (CAAS)",
                              "desc":  "Mede a ação motora compensatória para restaurar a profecia do desastre e restabelecer o controle preditivo.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "dim3",
                              "label":  "Desconfiança do Afeto, Intimidade e Valência Positiva (DAIV)",
                              "desc":  "Avalia a desativação do apego e a aversão ao acolhimento (Upper Limit Problem relacional).",
                              "color":  "bg-amber-600"
                          },
                          {
                              "id":  "dim4",
                              "label":  "Rigidez de Alerta e Incapacidade de Relaxamento Somático (RARS)",
                              "desc":  "Avalia a falha do freio vagal ventral e o rebote simpático corporal ao tentar repousar.",
                              "color":  "bg-rose-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Quando minha vida entra em um período pacífico e sem emergências, sinto um aperto no peito e a certeza de que algo terrível vai acontecer.",
                          "domain":  "dim1",
                          "domainLabel":  "Aversão à Calmaria e Ansiedade Antecipatória de Catástrofe (ACAC)",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Tenho a sensação de que relaxar de verdade é perigoso, como se eu estivesse \u0027baixando a guarda\u0027 para ser atacado de surpresa.",
                          "domain":  "dim1",
                          "domainLabel":  "Aversão à Calmaria e Ansiedade Antecipatória de Catástrofe (ACAC)",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Quando as coisas dão certo além das minhas expectativas, sou invadido por um medo quase supersticioso de que o destino vai me cobrar o preço.",
                          "domain":  "dim1",
                          "domainLabel":  "Aversão à Calmaria e Ansiedade Antecipatória de Catástrofe (ACAC)",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Acho o silêncio de um fim de semana sem compromissos inquietante e agoniante, sentindo urgência de inventar tarefas para me ocupar.",
                          "domain":  "dim1",
                          "domainLabel":  "Aversão à Calmaria e Ansiedade Antecipatória de Catástrofe (ACAC)",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Costumo antecipar mentalmente cenários de luto, demissão ou ruína financeira logo após vivenciar um momento de grande celebração.",
                          "domain":  "dim1",
                          "domainLabel":  "Aversão à Calmaria e Ansiedade Antecipatória de Catástrofe (ACAC)",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Pego-me puxando discussões ásperas ou desenterrando mágoas antigas com pessoas queridas exatamente quando estamos em perfeita harmonia.",
                          "domain":  "dim2",
                          "domainLabel":  "Comportamentos Ativos de Auto-Sabotagem e Provocação de Crises (CAAS)",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Costumo procrastinar gravemente tarefas decisivas ou cometer erros descuidados quando estou na reta final de uma conquista profissional importante.",
                          "domain":  "dim2",
                          "domainLabel":  "Comportamentos Ativos de Auto-Sabotagem e Provocação de Crises (CAAS)",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Quando consigo juntar uma boa reserva financeira, sinto um impulso quase incontrolável de fazer gastos impulsivos e desnecessários.",
                          "domain":  "dim2",
                          "domainLabel":  "Comportamentos Ativos de Auto-Sabotagem e Provocação de Crises (CAAS)",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Prefiro quebrar um acordo ou romper um projeto por conta própria antes que a outra parte possa eventualmente falhar comigo.",
                          "domain":  "dim2",
                          "domainLabel":  "Comportamentos Ativos de Auto-Sabotagem e Provocação de Crises (CAAS)",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Estranhamente, sinto uma onda de alívio e clareza mental quando uma crise de fato se instala, como se o mundo finalmente fizesse sentido.",
                          "domain":  "dim2",
                          "domainLabel":  "Comportamentos Ativos de Auto-Sabotagem e Provocação de Crises (CAAS)",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Quando alguém me elogia calorosamente ou demonstra afeto sincero, sinto vontade de me esquivar ou desqualificar o mérito.",
                          "domain":  "dim3",
                          "domainLabel":  "Desconfiança do Afeto, Intimidade e Valência Positiva (DAIV)",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Desconfio de relacionamentos que fluem sem dramas; acho que a falta de conflito é sinal de frieza ou falsidade.",
                          "domain":  "dim3",
                          "domainLabel":  "Desconfiança do Afeto, Intimidade e Valência Positiva (DAIV)",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Sinto uma voz interna sussurrando que se as pessoas conhecerem minhas fragilidades mais profundas, inevitavelmente me abandonarão.",
                          "domain":  "dim3",
                          "domainLabel":  "Desconfiança do Afeto, Intimidade e Valência Positiva (DAIV)",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Tenho tendência a me afastar emocionalmente de parceiros ou amigos logo após vivenciar um momento de grande proximidade e intimidade.",
                          "domain":  "dim3",
                          "domainLabel":  "Desconfiança do Afeto, Intimidade e Valência Positiva (DAIV)",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Sinto vergonha ou desconforto corporal quando sou o centro das atenções por motivos puramente positivos e festivos.",
                          "domain":  "dim3",
                          "domainLabel":  "Desconfiança do Afeto, Intimidade e Valência Positiva (DAIV)",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Meu corpo mantém músculos contraídos (ombros, mandíbula, abdômen) mesmo quando estou deitado em repouso absoluto.",
                          "domain":  "dim4",
                          "domainLabel":  "Rigidez de Alerta e Incapacidade de Relaxamento Somático (RARS)",
                          "reverse":  false
                      },
                      {
                          "id":  17,
                          "text":  "Sinto culpa intolerável quando passo algumas horas sem produzir nada útil ou sem resolver problemas.",
                          "domain":  "dim4",
                          "domainLabel":  "Rigidez de Alerta e Incapacidade de Relaxamento Somático (RARS)",
                          "reverse":  false
                      },
                      {
                          "id":  18,
                          "text":  "Práticas lentas de relaxamento (como meditação guiada ou respiração pausada) me deixam mais ansioso e agitado do que calmo.",
                          "domain":  "dim4",
                          "domainLabel":  "Rigidez de Alerta e Incapacidade de Relaxamento Somático (RARS)",
                          "reverse":  false
                      },
                      {
                          "id":  19,
                          "text":  "Preciso de estímulos de adrenalina (prazos no limite, sobrecarga de trabalho, discussões) para me sentir acordado e motivado.",
                          "domain":  "dim4",
                          "domainLabel":  "Rigidez de Alerta e Incapacidade de Relaxamento Somático (RARS)",
                          "reverse":  false
                      },
                      {
                          "id":  20,
                          "text":  "Considero a frase \u0027tudo vai ficar bem\u0027 uma ilusão ingênua; acredito que só quem espera o pior está verdadeiramente protegido.",
                          "domain":  "dim4",
                          "domainLabel":  "Rigidez de Alerta e Incapacidade de Relaxamento Somático (RARS)",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  42,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  64,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  82,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  100,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "EMCS_VSR",
        "code":  "T-48",
        "shortTitle":  "EMCS-VSR (Comparação Social e Vulner...)",
        "fullTitle":  "Escala Multidimensional de Comparação Social e Vulnerabilidade ao Status Relativo (EMCS-VSR / T-48)",
        "cardDescription":  "20 itens (4 dim.). Monitoramento Compulsivo do Outro e Comparação Ascendente (MCCA), Dor Social de Desvantagem....",
        "category":  "Relacionamentos \u0026 Apego",
        "icon":  "users",
        "accentColor":  "rose",
        "protocolPrefix":  "DM-REL-",
        "instruction":  "Objetivo Psicoeducativo: A comparação social compulsiva ocorre quando a percepção de valor pessoal deixa de ser ancorada em princípios intrínsecos e passa a depender do status relativo frente a terceiros. Este instrumento autoaplicável avalia o nível de vigilância comparativa,...",
        "options":  [
                        {
                            "value":  1,
                            "label":  "1 Nunca / Raramente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "2 Ocasionalmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "3 Frequentemente",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "4 Muito Frequentemente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "5 Quase Sempre",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "dim1",
                              "label":  "Monitoramento Compulsivo do Outro e Comparação Ascendente (MCCA)",
                              "desc":  "Avalia a frequência e intensidade com que você monitora o progresso, posses e estilo de vida alheios.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "dim2",
                              "label":  "Dor Social de Desvantagem e Alarme Cingulado (DSAC)",
                              "desc":  "Avalia a repercussão somática, o aperto visceral e a angústia ao constatar desvantagem relativa.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "dim3",
                              "label":  "Ressentimento Defensivo, Inveja Maligna e Schadenfreude (RDIM)",
                              "desc":  "Avalia a presença de hostilidade velada, desqualificação defensiva do outro e alívio com o tropeço alheio.",
                              "color":  "bg-amber-600"
                          },
                          {
                              "id":  "dim4",
                              "label":  "Autoestima Contingente e Flutuação de Valor (ACFV)",
                              "desc":  "Avalia a fragilidade do autoconceito e a dependência do reconhecimento comparativo externo para se sentir digno.",
                              "color":  "bg-rose-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Ao abrir redes sociais, pego-me checando involuntariamente o sucesso profissional, estilo de vida ou bens materiais de pessoas da minha idade.",
                          "domain":  "dim1",
                          "domainLabel":  "Monitoramento Compulsivo do Outro e Comparação Ascendente (MCCA)",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Costumo medir a qualidade das minhas conquistas comparando-as imediatamente com o que meus colegas ou amigos estão alcançando.",
                          "domain":  "dim1",
                          "domainLabel":  "Monitoramento Compulsivo do Outro e Comparação Ascendente (MCCA)",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Presto atenção minuciosa em detalhes como marcas de roupas, veículos, viagens e cargos das pessoas ao meu redor em eventos ou reuniões.",
                          "domain":  "dim1",
                          "domainLabel":  "Monitoramento Compulsivo do Outro e Comparação Ascendente (MCCA)",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Sinto um impulso persistente de descobrir quanto outras pessoas da minha área ganham ou quanto cobraram por determinados serviços.",
                          "domain":  "dim1",
                          "domainLabel":  "Monitoramento Compulsivo do Outro e Comparação Ascendente (MCCA)",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Mesmo quando algo vai bem na minha vida, minha mente busca alguém que tenha feito melhor ou de forma mais rápida.",
                          "domain":  "dim1",
                          "domainLabel":  "Monitoramento Compulsivo do Outro e Comparação Ascendente (MCCA)",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Saber do sucesso estrondoso de alguém próximo me gera uma sensação física de peso no peito, desânimo ou aperto no estômago.",
                          "domain":  "dim2",
                          "domainLabel":  "Dor Social de Desvantagem e Alarme Cingulado (DSAC)",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Sinto uma sensação dolorosa de estar \u0027ficando para trás\u0027 na vida enquanto todos ao meu redor parecem avançar a passos largos.",
                          "domain":  "dim2",
                          "domainLabel":  "Dor Social de Desvantagem e Alarme Cingulado (DSAC)",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "A notícia de uma grande conquista de terceiros já arruinou o meu bom humor ou a produtividade pelo restante do dia.",
                          "domain":  "dim2",
                          "domainLabel":  "Dor Social de Desvantagem e Alarme Cingulado (DSAC)",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Experimento um sentimento difuso de vergonha ou inadequação quando preciso relatar minha rotina simples perto de pessoas de alto prestígio.",
                          "domain":  "dim2",
                          "domainLabel":  "Dor Social de Desvantagem e Alarme Cingulado (DSAC)",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Tenho a sensação de que, não importa o quanto eu trabalhe, nunca será suficiente para me equiparar aos meus padrões de referência.",
                          "domain":  "dim2",
                          "domainLabel":  "Dor Social de Desvantagem e Alarme Cingulado (DSAC)",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Quando vejo alguém ser muito elogiado, minha mente tenta encontrar defeitos ocultos, privilégios familiares ou atalhos que essa pessoa usou.",
                          "domain":  "dim3",
                          "domainLabel":  "Ressentimento Defensivo, Inveja Maligna e Schadenfreude (RDIM)",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Já experimentei um alívio secreto ou discreta satisfação ao saber que uma pessoa de grande sucesso cometeu um erro grave ou passou por um revés.",
                          "domain":  "dim3",
                          "domainLabel":  "Ressentimento Defensivo, Inveja Maligna e Schadenfreude (RDIM)",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Custa-me parabenizar genuinamente e com entusiasmo sincero amigos que conseguiram vitórias que eu desejava para mim.",
                          "domain":  "dim3",
                          "domainLabel":  "Ressentimento Defensivo, Inveja Maligna e Schadenfreude (RDIM)",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Tendo a achar injusto que pessoas que considero intelectualmente ou tecnicamente inferiores a mim tenham mais visibilidade ou dinheiro.",
                          "domain":  "dim3",
                          "domainLabel":  "Ressentimento Defensivo, Inveja Maligna e Schadenfreude (RDIM)",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Sinto que o mundo distribui recompensas de forma totalmente arbitrária e isso me deixa amargurado ou com vontade de desistir.",
                          "domain":  "dim3",
                          "domainLabel":  "Ressentimento Defensivo, Inveja Maligna e Schadenfreude (RDIM)",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Minha sensação de valor pessoal oscila drasticamente dependendo de eu estar em vantagem ou em desvantagem no meu grupo social.",
                          "domain":  "dim4",
                          "domainLabel":  "Autoestima Contingente e Flutuação de Valor (ACFV)",
                          "reverse":  false
                      },
                      {
                          "id":  17,
                          "text":  "Tenho dificuldade de desfrutar de momentos simples se sinto que eles não são \u0027instagramáveis\u0027 ou impressionantes para os outros.",
                          "domain":  "dim4",
                          "domainLabel":  "Autoestima Contingente e Flutuação de Valor (ACFV)",
                          "reverse":  false
                      },
                      {
                          "id":  18,
                          "text":  "Se alguém do meu convívio adquire um bem superior ao meu (ex: celular, carro, viagem), sinto necessidade quase imediata de atualizar os meus.",
                          "domain":  "dim4",
                          "domainLabel":  "Autoestima Contingente e Flutuação de Valor (ACFV)",
                          "reverse":  false
                      },
                      {
                          "id":  19,
                          "text":  "Preciso que pessoas influentes ou admiradas validem explicitamente o meu trabalho para que eu acredite que ele realmente tem valor.",
                          "domain":  "dim4",
                          "domainLabel":  "Autoestima Contingente e Flutuação de Valor (ACFV)",
                          "reverse":  false
                      },
                      {
                          "id":  20,
                          "text":  "Sinto que minha identidade é frágil e que posso ser \u0027apagado\u0027 ou esquecido se parar de competir e exibir resultados públicos.",
                          "domain":  "dim4",
                          "domainLabel":  "Autoestima Contingente e Flutuação de Valor (ACFV)",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  42,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  64,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  82,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  100,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "EVGAE",
        "code":  "T-47",
        "shortTitle":  "EVGAE (Vulnerabilidade ao Gasligh...)",
        "fullTitle":  "Escala de Vulnerabilidade ao Gaslighting e Autodúvida Epistêmica (EVGAE / T-47)",
        "cardDescription":  "20 itens (4 dim.). Erosão da Confiança Perceptiva e Sensorial (ECPS), Terceirização do Critério de Realidade (T....",
        "category":  "Relacionamentos \u0026 Apego",
        "icon":  "users",
        "accentColor":  "rose",
        "protocolPrefix":  "DM-REL-",
        "instruction":  "Objetivo Psicoeducativo: O gaslighting epistêmico é uma forma de manipulação e invalidação na qual a vítima é levada a desacreditar de suas próprias percepções sensoriais, memórias e sentimentos legítimos. Este instrumento autoaplicável avalia o nível de erosão da certeza inte...",
        "options":  [
                        {
                            "value":  1,
                            "label":  "1 Nunca / Raramente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "2 Ocasionalmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "3 Frequentemente",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "4 Muito Frequentemente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "5 Quase Sempre",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "dim1",
                              "label":  "Erosão da Confiança Perceptiva e Sensorial (ECPS)",
                              "desc":  "Avalia a frequência com que você duvida do que viu, ouviu ou sentiu após ser contrariado.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "dim2",
                              "label":  "Terceirização do Critério de Realidade (TCRV)",
                              "desc":  "Mede a dependência da aprovação e versão do outro para validar a própria vida.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "dim3",
                              "label":  "Alarme Contínuo e Hipervigilância de Autoculpa (ACHA)",
                              "desc":  "Avalia o estado de alerta, desculpas compulsivas e resposta de fawning/apaziguamento.",
                              "color":  "bg-amber-600"
                          },
                          {
                              "id":  "dim4",
                              "label":  "Supressão da Agência Decisória e Paralisia Metacognitiva (SADPM)",
                              "desc":  "Avalia a inibição da autonomia de escolha e a perda da autoridade em primeira pessoa.",
                              "color":  "bg-rose-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Quando alguém nega com firmeza ter dito algo que me magoou, começo a achar que posso ter interpretado mal ou inventado a lembrança.",
                          "domain":  "dim1",
                          "domainLabel":  "Erosão da Confiança Perceptiva e Sensorial (ECPS)",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Sinto necessidade frequente de conferir mensagens antigas, fotos ou registros para provar a mim mesmo que determinados fatos realmente aconteceram.",
                          "domain":  "dim1",
                          "domainLabel":  "Erosão da Confiança Perceptiva e Sensorial (ECPS)",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Ao relatar um acontecimento importante, uso ressalvas constantes como \"posso estar enganado\" ou \"talvez seja só impressão minha\".",
                          "domain":  "dim1",
                          "domainLabel":  "Erosão da Confiança Perceptiva e Sensorial (ECPS)",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Se o outro afirma que minha reação emocional é \"exagerada\" ou \"loucura\", passo a me culpar e desconsidero o que meu corpo estava sentindo.",
                          "domain":  "dim1",
                          "domainLabel":  "Erosão da Confiança Perceptiva e Sensorial (ECPS)",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Tenho a sensação assustadora de que minha memória recente está falhando gravemente nas discussões do dia a dia.",
                          "domain":  "dim1",
                          "domainLabel":  "Erosão da Confiança Perceptiva e Sensorial (ECPS)",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Costumo perguntar a terceiros se determinada atitude ou sentimento meu foi normal ou se estou de fato \"fora da realidade\".",
                          "domain":  "dim2",
                          "domainLabel":  "Terceirização do Critério de Realidade (TCRV)",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Sinto que a versão que o outro apresenta sobre os conflitos soa sempre mais articulada, lógica e autorizada do que a minha.",
                          "domain":  "dim2",
                          "domainLabel":  "Terceirização do Critério de Realidade (TCRV)",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Adoto a opinião do outro mesmo quando minhas impressões mais íntimas apontavam para o sentido exatamente oposto.",
                          "domain":  "dim2",
                          "domainLabel":  "Terceirização do Critério de Realidade (TCRV)",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Evito expressar pontos de vista em público por medo de ser corrigido e exposto como alguém confuso ou desinformado.",
                          "domain":  "dim2",
                          "domainLabel":  "Terceirização do Critério de Realidade (TCRV)",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Tenho a sensação de que dependo do consentimento de outra pessoa para ter certeza de quem eu sou e do que estou fazendo.",
                          "domain":  "dim2",
                          "domainLabel":  "Terceirização do Critério de Realidade (TCRV)",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Peço desculpas repetidamente ao longo do dia, mesmo quando não sei claramente o que posso ter feito de errado.",
                          "domain":  "dim3",
                          "domainLabel":  "Alarme Contínuo e Hipervigilância de Autoculpa (ACHA)",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Vivo com a sensação constante de \"pisar em ovos\", calculando minuciosamente cada palavra para evitar reações de desdém ou raiva.",
                          "domain":  "dim3",
                          "domainLabel":  "Alarme Contínuo e Hipervigilância de Autoculpa (ACHA)",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Quando há qualquer tensão ou mau humor no ambiente, assumo imediatamente a hipótese de que a culpa é minha.",
                          "domain":  "dim3",
                          "domainLabel":  "Alarme Contínuo e Hipervigilância de Autoculpa (ACHA)",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Sinto um aperto visceral no peito ou estômago antes de conversar sobre qualquer assunto delicado ou discordância.",
                          "domain":  "dim3",
                          "domainLabel":  "Alarme Contínuo e Hipervigilância de Autoculpa (ACHA)",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Tento justificar e defender os comportamentos grosseiros de terceiros para amigos e familiares, escondendo o que realmente acontece.",
                          "domain":  "dim3",
                          "domainLabel":  "Alarme Contínuo e Hipervigilância de Autoculpa (ACHA)",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Sinto uma angústia desproporcional para tomar decisões simples (como escolher uma roupa, o que almoçar ou planejar o fim de semana).",
                          "domain":  "dim4",
                          "domainLabel":  "Supressão da Agência Decisória e Paralisia Metacognitiva (SADPM)",
                          "reverse":  false
                      },
                      {
                          "id":  17,
                          "text":  "Tenho a sensação de que antes eu era uma pessoa muito mais confiante, decidida e alegre, e que me transformei em alguém frágil e inseguro.",
                          "domain":  "dim4",
                          "domainLabel":  "Supressão da Agência Decisória e Paralisia Metacognitiva (SADPM)",
                          "reverse":  false
                      },
                      {
                          "id":  18,
                          "text":  "Fico paralisado diante de cobranças ou prazos no trabalho por medo extremo de que meu raciocínio esteja fundamentalmente errado.",
                          "domain":  "dim4",
                          "domainLabel":  "Supressão da Agência Decisória e Paralisia Metacognitiva (SADPM)",
                          "reverse":  false
                      },
                      {
                          "id":  19,
                          "text":  "Abandonei atividades, amizades ou interesses que eu gostava porque o outro criticava ou afirmava que eram fúteis.",
                          "domain":  "dim4",
                          "domainLabel":  "Supressão da Agência Decisória e Paralisia Metacognitiva (SADPM)",
                          "reverse":  false
                      },
                      {
                          "id":  20,
                          "text":  "Sinto que perdi o direito legítimo de dizer \"não\" ou de sustentar minha palavra quando alguém manifesta descontentamento.",
                          "domain":  "dim4",
                          "domainLabel":  "Supressão da Agência Decisória e Paralisia Metacognitiva (SADPM)",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  42,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  64,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  82,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  100,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "EDC_RD",
        "code":  "T-46",
        "shortTitle":  "EDC-RD (Dissonância Cognitiva e Ra...)",
        "fullTitle":  "Escala de Dissonância Cognitiva e Racionalização Defensiva (EDC-RD / T-46)",
        "cardDescription":  "20 itens (4 dim.). Tensão de Incoerência e Alarme Aversivo (TIAA), Racionalização Pós-Decisão e Supressão da Dú....",
        "category":  "Metacognição \u0026 Lógica",
        "icon":  "brain",
        "accentColor":  "blue",
        "protocolPrefix":  "DM-MET-",
        "instruction":  "Objetivo Psicoeducativo: A Escala de Dissonância Cognitiva e Racionalização Defensiva (EDC-RD) avalia como seu cérebro lida com contradições internas, erros de conduta e informações que ameaçam seu autoconceito. Quando nossas ações colidem com nossos valores, o córtex cingulad...",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Discordo Totalmente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Discordo",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Neutro / Às vezes",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Concordo",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Concordo Totalmente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "dim1",
                              "label":  "Tensão de Incoerência e Alarme Aversivo (TIAA)",
                              "desc":  "Monitora a reatividade afetiva e física imediata ao perceber incoerências entre ações e valores (eixo dACC-Ínsula).",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "dim2",
                              "label":  "Racionalização Pós-Decisão e Supressão da Dúvida (RPDD)",
                              "desc":  "Avalia a velocidade com que a mente recruta defesas verbais para justificar escolhas incoerentes (dlPFC defensivo).",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "dim3",
                              "label":  "Blindagem Identitária e Rejeição de Evidências (BIRE)",
                              "desc":  "Mede a relutância em admitir equívocos conceituais e a tendência a desqualificar fatos que contrariam crenças do Ego.",
                              "color":  "bg-amber-600"
                          },
                          {
                              "id":  "dim4",
                              "label":  "Distorção Retrospectiva da Memória e Autoengano (DRMA)",
                              "desc":  "Avalia a tendência a reescrever o passado para manter uma narrativa de coerência contínua (o \"Intérprete\" hipocampal).",
                              "color":  "bg-rose-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Quando ajo de forma contrária a um princípio meu, sinto um aperto físico imediato ou mal-estar visceral.",
                          "domain":  "dim1",
                          "domainLabel":  "Tensão de Incoerência e Alarme Aversivo (TIAA)",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Fico inquieto e agitado mentalmente quando percebo que quebrei uma promessa que fiz a mim mesmo.",
                          "domain":  "dim1",
                          "domainLabel":  "Tensão de Incoerência e Alarme Aversivo (TIAA)",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Saber que cometi um deslize ético ou moral consome minha atenção e dificulta meu foco em outras tarefas.",
                          "domain":  "dim1",
                          "domainLabel":  "Tensão de Incoerência e Alarme Aversivo (TIAA)",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Experimento uma urgência interna quase insuportável de resolver ou remediar qualquer contradição em minhas atitudes.",
                          "domain":  "dim1",
                          "domainLabel":  "Tensão de Incoerência e Alarme Aversivo (TIAA)",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "A percepção de que posso estar sendo hipócrita em alguma área da minha vida me provoca forte angústia existencial.",
                          "domain":  "dim1",
                          "domainLabel":  "Tensão de Incoerência e Alarme Aversivo (TIAA)",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Logo após fazer algo que não deveria, encontro rapidamente uma justificativa racional que me faz sentir em paz.",
                          "domain":  "dim2",
                          "domainLabel":  "Racionalização Pós-Decisão e Supressão da Dúvida (RPDD)",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Costumo usar frases como \"eu mereço isso hoje\" ou \"foi uma exceção necessária\" para atenuar a quebra de regras pessoais.",
                          "domain":  "dim2",
                          "domainLabel":  "Racionalização Pós-Decisão e Supressão da Dúvida (RPDD)",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Quando escolho um caminho e ele dá errado, convenço-me de que \"as circunstâncias externas tornavam qualquer outra opção impossível\".",
                          "domain":  "dim2",
                          "domainLabel":  "Racionalização Pós-Decisão e Supressão da Dúvida (RPDD)",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Após tomar uma decisão difícil, desvalorizo imediatamente todas as qualidades da alternativa que rejeitei.",
                          "domain":  "dim2",
                          "domainLabel":  "Racionalização Pós-Decisão e Supressão da Dúvida (RPDD)",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Tenho facilidade em argumentar logicamente para defender decisões que, no íntimo, sei que foram tomadas por pura impulsividade.",
                          "domain":  "dim2",
                          "domainLabel":  "Racionalização Pós-Decisão e Supressão da Dúvida (RPDD)",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Quando alguém aponta um erro objetivo em algo que afirmei, minha primeira reação espontânea é rebater ou desqualificar a pessoa.",
                          "domain":  "dim3",
                          "domainLabel":  "Blindagem Identitária e Rejeição de Evidências (BIRE)",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Admitir publicamente que mudei de opinião porque estava errado sobre um tema central parece uma derrota dolorosa.",
                          "domain":  "dim3",
                          "domainLabel":  "Blindagem Identitária e Rejeição de Evidências (BIRE)",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Tendo a ignorar ou desmerecer notícias e estudos científicos que contradigam meus posicionamentos prévios.",
                          "domain":  "dim3",
                          "domainLabel":  "Blindagem Identitária e Rejeição de Evidências (BIRE)",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Em discussões acaloradas, foco mais em encontrar falhas na fala do outro do que em verificar se meu próprio argumento se sustenta.",
                          "domain":  "dim3",
                          "domainLabel":  "Blindagem Identitária e Rejeição de Evidências (BIRE)",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "A ideia de que posso ter passado anos sustentando uma ilusão sobre alguém ou sobre mim mesmo me apavora a ponto de preferir não investigar.",
                          "domain":  "dim3",
                          "domainLabel":  "Blindagem Identitária e Rejeição de Evidências (BIRE)",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Percebo com frequência que minha memória de uma discussão suavizou minhas próprias falhas e amplificou os excessos do outro.",
                          "domain":  "dim4",
                          "domainLabel":  "Distorção Retrospectiva da Memória e Autoengano (DRMA)",
                          "reverse":  false
                      },
                      {
                          "id":  17,
                          "text":  "Quando um projeto dá certo, afirmo para mim mesmo que \"eu já sabia desde o começo\", mesmo que estivesse cheio de dúvidas.",
                          "domain":  "dim4",
                          "domainLabel":  "Distorção Retrospectiva da Memória e Autoengano (DRMA)",
                          "reverse":  false
                      },
                      {
                          "id":  18,
                          "text":  "Costumo reinterpretar minhas motivações antigas para que elas pareçam mais nobres e calculadas do que realmente foram na época.",
                          "domain":  "dim4",
                          "domainLabel":  "Distorção Retrospectiva da Memória e Autoengano (DRMA)",
                          "reverse":  false
                      },
                      {
                          "id":  19,
                          "text":  "Prefiro acreditar em uma versão romantizada do meu passado do que admitir períodos em que agi com covardia ou egoísmo.",
                          "domain":  "dim4",
                          "domainLabel":  "Distorção Retrospectiva da Memória e Autoengano (DRMA)",
                          "reverse":  false
                      },
                      {
                          "id":  20,
                          "text":  "Quando sou confrontado com gravações, mensagens antigas ou registros que desmentem minha versão, sinto uma desorientação profunda e tento achar brechas no registro.",
                          "domain":  "dim4",
                          "domainLabel":  "Distorção Retrospectiva da Memória e Autoengano (DRMA)",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  42,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  64,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  82,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  100,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "EHIS_DA",
        "code":  "T-45",
        "shortTitle":  "EHIS-DA (Hiperindependência Defensi...)",
        "fullTitle":  "Escala de Hiperindependência Defensiva e Desativação do Apego (EHIS-DA / T-45)",
        "cardDescription":  "16 itens (4 dim.). Supressão de Necessidades e Bloqueio de Vulnerabilidade (SNBV), Medo de Dependência e Descon....",
        "category":  "Relacionamentos \u0026 Apego",
        "icon":  "users",
        "accentColor":  "rose",
        "protocolPrefix":  "DM-REL-",
        "instruction":  "Fundamentação Psicométrica: Estruturada a partir da literatura clássica de Apego Adulto (Bowlby, 1982; Mikulincer \u0026 Shaver, 2016), da Terapia do Esquema (Young et al., 2008) e da Teoria da Linha de Base Social (Coan \u0026 Sbarra, 2015), esta escala quantifica os mecanismos de desa...",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Raramente / Nunca",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Ocasionalmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Moderadamente",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Frequentemente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Quase Sempre",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "dim1",
                              "label":  "Supressão de Necessidades e Bloqueio de Vulnerabilidade (SNBV)",
                              "desc":  "Tendência a esconder fragilidades pessoais, dor física ou cansaço para evitar parecer necessitado ou fraco.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "dim2",
                              "label":  "Medo de Dependência e Desconfiança da Ajuda Alheia (MDDA)",
                              "desc":  "Sensação de que depender de terceiros gera vulnerabilidade a abusos, cobranças ou perda da liberdade.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "dim3",
                              "label":  "Desativação Emocional e Intelectualização do Estresse (DEIE)",
                              "desc":  "Uso de racionalização lógica excessiva e distanciamento afetivo para bloquear sentimentos incômodos.",
                              "color":  "bg-amber-600"
                          },
                          {
                              "id":  "dim4",
                              "label":  "Custo Psicofisiológico e Tensão Somática da Solidão (CPTS)",
                              "desc":  "Manifestação corporal da sobrecarga alostática e exaustão gerada por carregar tudo sem suporte social.",
                              "color":  "bg-rose-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Mesmo quando estou física ou emocionalmente exausto, prefiro continuar sozinho a admitir para alguém que preciso de descanso ou apoio.",
                          "domain":  "dim1",
                          "domainLabel":  "Supressão de Necessidades e Bloqueio de Vulnerabilidade (SNBV)",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Sinto um desconforto agudo ou até vergonha quando alguém me vê chorando ou percebe que perdi o controle de uma situação.",
                          "domain":  "dim1",
                          "domainLabel":  "Supressão de Necessidades e Bloqueio de Vulnerabilidade (SNBV)",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Costumo me apresentar perante a família, amigos e colegas como a pessoa forte que resolve os problemas de todos, mas nunca compartilha os próprios.",
                          "domain":  "dim1",
                          "domainLabel":  "Supressão de Necessidades e Bloqueio de Vulnerabilidade (SNBV)",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Quando alguém me pergunta com sinceridade \"como você está?\", minha resposta automática é \"está tudo ótimo/sob controle\", mesmo que tudo esteja desmoronando por dentro.",
                          "domain":  "dim1",
                          "domainLabel":  "Supressão de Necessidades e Bloqueio de Vulnerabilidade (SNBV)",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Aceitar um favor ou presente significativo me causa ansiedade, pois sinto que fiquei devendo uma dívida moral eterna que não posso controlar.",
                          "domain":  "dim2",
                          "domainLabel":  "Medo de Dependência e Desconfiança da Ajuda Alheia (MDDA)",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Acredito profundamente que, se eu depender de outra pessoa para coisas essenciais, ela eventualmente me desapontará, me abandonará ou usará isso contra mim.",
                          "domain":  "dim2",
                          "domainLabel":  "Medo de Dependência e Desconfiança da Ajuda Alheia (MDDA)",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Tenho enorme dificuldade em delegar tarefas no trabalho ou em casa, pois acho que ninguém fará com o mesmo cuidado e acabo refazendo tudo sozinho.",
                          "domain":  "dim2",
                          "domainLabel":  "Medo de Dependência e Desconfiança da Ajuda Alheia (MDDA)",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "A ideia de precisar financeiramente, clinicamente ou operacionalmente de alguém no futuro me aterroriza mais do que quase qualquer outra coisa.",
                          "domain":  "dim2",
                          "domainLabel":  "Medo de Dependência e Desconfiança da Ajuda Alheia (MDDA)",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Diante de um conflito relacional ou rompimento afetivo, meu impulso imediato é buscar explicações lógicas e práticas em vez de me permitir sentir a tristeza.",
                          "domain":  "dim3",
                          "domainLabel":  "Desativação Emocional e Intelectualização do Estresse (DEIE)",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Quando alguém começa a demonstrar carinho ou intimidade emocional intensa comigo, sinto uma vontade instintiva de me afastar ou mudar de assunto.",
                          "domain":  "dim3",
                          "domainLabel":  "Desativação Emocional e Intelectualização do Estresse (DEIE)",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Tenho facilidade em \"desligar\" o que sinto como quem aperta um interruptor mental, focando 100% no trabalho ou em tarefas utilitárias.",
                          "domain":  "dim3",
                          "domainLabel":  "Desativação Emocional e Intelectualização do Estresse (DEIE)",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Costumo considerar demonstrações de carência emocional de outras pessoas como \"drama\", fraqueza ou imaturidade desnecessária.",
                          "domain":  "dim3",
                          "domainLabel":  "Desativação Emocional e Intelectualização do Estresse (DEIE)",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Sinto uma exaustão profunda e crônica no corpo, como se estivesse segurando um peso colossal sozinho sem direito a desarmar a guarda.",
                          "domain":  "dim4",
                          "domainLabel":  "Custo Psicofisiológico e Tensão Somática da Solidão (CPTS)",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Apresento tensões físicas persistentes (como mandíbula travada, bruxismo, dores cervicais ou aperto gástrico) que pioram quando estou cercado de demandas.",
                          "domain":  "dim4",
                          "domainLabel":  "Custo Psicofisiológico e Tensão Somática da Solidão (CPTS)",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Mesmo quando estou no meio de muitas pessoas queridas, experimento um sentimento silencioso e desolador de estar fundamentalmente sozinho no mundo.",
                          "domain":  "dim4",
                          "domainLabel":  "Custo Psicofisiológico e Tensão Somática da Solidão (CPTS)",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Meu sono costuma ser leve ou entrecortado, como se parte do meu cérebro precisasse continuar de sentinela para vigiar a própria segurança à noite.",
                          "domain":  "dim4",
                          "domainLabel":  "Custo Psicofisiológico e Tensão Somática da Solidão (CPTS)",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  34,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  51,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  66,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  80,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "ECC_SA",
        "code":  "T-44",
        "shortTitle":  "ECC-SA (Catastrofização Cognitiva...)",
        "fullTitle":  "Escala de Catastrofização Cognitiva e Simulação de Ameaça (ECC-SA / T-44)",
        "cardDescription":  "16 itens (4 dim.). Magnificação da Ameaça e Superestimação de Risco (MASR), Ruminação Antecipatória e Hiperfoco....",
        "category":  "Ansiedade \u0026 Estresse",
        "icon":  "activity",
        "accentColor":  "amber",
        "protocolPrefix":  "DM-EST-",
        "instruction":  "Fundamentação Psicométrica: Este instrumento foi estruturado a partir dos modelos clínicos da Pain Catastrophizing Scale (Sullivan et al., 1995) e da Terapia Cognitiva dos Transtornos de Ansiedade (Beck \u0026 Clark, 2012), adaptado para mapear a tendência do cérebro preditivo de t...",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Raramente / Nunca",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Ocasionalmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Moderadamente",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Frequentemente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Quase Sempre",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "dim1",
                              "label":  "Magnificação da Ameaça e Superestimação de Risco (MASR)",
                              "desc":  "Tendência a inflacionar a gravidade e a probabilidade de eventos desfavoráveis antes de averiguar os fatos.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "dim2",
                              "label":  "Ruminação Antecipatória e Hiperfoco no Perigo (RAHP)",
                              "desc":  "Incapacidade de interromper pensamentos intrusivos e simulações repetitivas de tragédia futura.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "dim3",
                              "label":  "Desamparo Preditivo e Sensação de Incompetência (DPSI)",
                              "desc":  "Crença de que, caso a adversidade ocorra, você não terá recursos psicológicos para suportar o impacto.",
                              "color":  "bg-amber-600"
                          },
                          {
                              "id":  "dim4",
                              "label":  "Reatividade Somática e Alarme Visceral (RSAV)",
                              "desc":  "Manifestação corporal imediata da amígdala (taquicardia, aperto gástrico, sufocamento) diante da imaginação.",
                              "color":  "bg-rose-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Quando recebo uma mensagem sucinta de trabalho (como \"precisamos conversar\"), meu cérebro assume imediatamente que serei demitido ou duramente punido.",
                          "domain":  "dim1",
                          "domainLabel":  "Magnificação da Ameaça e Superestimação de Risco (MASR)",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Ao notar um sintoma físico incomum (como uma pontada no peito ou dor de cabeça), imagino de pronto um quadro terminal ou irreversível.",
                          "domain":  "dim1",
                          "domainLabel":  "Magnificação da Ameaça e Superestimação de Risco (MASR)",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Tenho dificuldade em considerar desfechos intermediários ou neutros: para mim, as situações tendem a ser um sucesso absoluto ou uma ruína completa.",
                          "domain":  "dim1",
                          "domainLabel":  "Magnificação da Ameaça e Superestimação de Risco (MASR)",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Se algo dá errado em uma pequena etapa do dia, sinto que tudo o mais entrará em colapso como um efeito dominó inevitável.",
                          "domain":  "dim1",
                          "domainLabel":  "Magnificação da Ameaça e Superestimação de Risco (MASR)",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Fico repassando mentalmente o pior cenário possível dezenas de vezes antes de reuniões, viagens ou conversas delicadas.",
                          "domain":  "dim2",
                          "domainLabel":  "Ruminação Antecipatória e Hiperfoco no Perigo (RAHP)",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Mesmo quando recebo dados estatísticos ou garantias lógicas de que o risco é mínimo, minha mente insiste: \"mas e se desta vez acontecer?\".",
                          "domain":  "dim2",
                          "domainLabel":  "Ruminação Antecipatória e Hiperfoco no Perigo (RAHP)",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Perco o sono à noite imaginando desgraças futuras com meus familiares, finanças ou saúde.",
                          "domain":  "dim2",
                          "domainLabel":  "Ruminação Antecipatória e Hiperfoco no Perigo (RAHP)",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Sinto que, se eu relaxar e parar de prever o pior, serei pego desprevenido e o desastre inevitavelmente acontecerá.",
                          "domain":  "dim2",
                          "domainLabel":  "Ruminação Antecipatória e Hiperfoco no Perigo (RAHP)",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Acredito profundamente que, se eu enfrentar uma decepção grave ou rejeição, minha vida perderá o sentido e eu não aguentarei.",
                          "domain":  "dim3",
                          "domainLabel":  "Desamparo Preditivo e Sensação de Incompetência (DPSI)",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Em vez de pensar em soluções práticas diante de uma crise, sinto uma paralisia imediata e sensação de impotência total.",
                          "domain":  "dim3",
                          "domainLabel":  "Desamparo Preditivo e Sensação de Incompetência (DPSI)",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Subestimo sistematicamente minha capacidade de superação, esquecendo adversidades graves que já venci no passado.",
                          "domain":  "dim3",
                          "domainLabel":  "Desamparo Preditivo e Sensação de Incompetência (DPSI)",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Dependo da aprovação e tranquilização contínua de outras pessoas para não afundar no desespero diante de dúvidas.",
                          "domain":  "dim3",
                          "domainLabel":  "Desamparo Preditivo e Sensação de Incompetência (DPSI)",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Meu coração dispara e sinto um aperto no estômago apenas ao pensar em um problema que talvez aconteça semanas à frente.",
                          "domain":  "dim4",
                          "domainLabel":  "Reatividade Somática e Alarme Visceral (RSAV)",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Sinto tensão constante nos ombros, mandíbula travada ou dores musculares que aumentam quando fico prevendo crises.",
                          "domain":  "dim4",
                          "domainLabel":  "Reatividade Somática e Alarme Visceral (RSAV)",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Diante de incertezas, percebo episódios de respiração curta, mãos geladas ou sudorese fria repentina.",
                          "domain":  "dim4",
                          "domainLabel":  "Reatividade Somática e Alarme Visceral (RSAV)",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Fico tão fisicamente esgotado por sustos imaginados que termino o dia com a sensação de ter corrido uma maratona.",
                          "domain":  "dim4",
                          "domainLabel":  "Reatividade Somática e Alarme Visceral (RSAV)",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  34,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  51,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  66,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  80,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "EFE_CE",
        "code":  "T-43",
        "shortTitle":  "EFE-CE (Fadiga Empática e Contágio...)",
        "fullTitle":  "Escala de Fadiga Empática e Contágio Emocional (EFE-CE / T-43)",
        "cardDescription":  "16 itens (4 dim.). Contágio Afetivo \u0026 Dor Vicária (CADV), Esgotamento Relacional \u0026 Sobrecarga Alostática (ERSA)....",
        "category":  "Cognição \u0026 Funções Executivas",
        "icon":  "cpu",
        "accentColor":  "indigo",
        "protocolPrefix":  "DM-COG-",
        "instruction":  "Apresentação Clínica do Instrumento: A Escala EFE-CE (T-43) foi desenvolvida para mapear o impacto do estresse vicário no sistema nervoso de profissionais de cuidado, terapeutas, líderes e indivíduos hiper-empáticos. Fundamentada nas investigações de neuroimagem de Tania Singe...",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Raramente / Nunca",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Ocasionalmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Moderadamente",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Frequentemente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Quase Sempre",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "dim1",
                              "label":  "Contágio Afetivo \u0026 Dor Vicária (CADV)",
                              "desc":  "Tendência involuntária a absorver o sofrimento alheio como dor visceral e tensão corporal própria.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "dim2",
                              "label":  "Esgotamento Relacional \u0026 Sobrecarga Alostática (ERSA)",
                              "desc":  "Depleção bioenergética, cansaço físico residual e sensação de dreno após exercer suporte emocional.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "dim3",
                              "label":  "Entorpecimento Emocional Defensivo \u0026 Despersonalização (EEDD)",
                              "desc":  "Hipoativação protetora, perda de empatia espontânea e tendência ao cinismo defensivo diante da dor alheia.",
                              "color":  "bg-amber-600"
                          },
                          {
                              "id":  "dim4",
                              "label":  "Falha na Preservação de Limites \u0026 Compaixão Proativa (FPLC)",
                              "desc":  "Dificuldade em ancorar o Self, dizer não a sobrecargas alheias e converter a dor em ação lúcida sem autoflagelo.",
                              "color":  "bg-rose-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Quando vejo alguém que estimo sofrendo ou chorando, sinto um aperto físico no peito ou estômago, como se o problema estivesse acontecendo diretamente comigo.",
                          "domain":  "dim1",
                          "domainLabel":  "Contágio Afetivo \u0026 Dor Vicária (CADV)",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Fico revivendo mentalmente os relatos difíceis ou os problemas que ouvi de outras pessoas horas ou dias após a conversa ter acabado.",
                          "domain":  "dim1",
                          "domainLabel":  "Contágio Afetivo \u0026 Dor Vicária (CADV)",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Tenho dificuldade em diferenciar onde termina a minha angústia e onde começa o sofrimento da pessoa com quem convivo ou atendo.",
                          "domain":  "dim1",
                          "domainLabel":  "Contágio Afetivo \u0026 Dor Vicária (CADV)",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Notícias pesadas, tragédias coletivas ou histórias de violência afetam meu humor e minha disposição física por períodos prolongados.",
                          "domain":  "dim1",
                          "domainLabel":  "Contágio Afetivo \u0026 Dor Vicária (CADV)",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Ao final do dia, sinto que minha energia vital foi completamente drenada pelas demandas emocionais de outras pessoas.",
                          "domain":  "dim2",
                          "domainLabel":  "Esgotamento Relacional \u0026 Sobrecarga Alostática (ERSA)",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Mesmo após uma noite de sono, acordo sentindo um peso muscular ou esgotamento quando sei que terei que lidar com crises alheias.",
                          "domain":  "dim2",
                          "domainLabel":  "Esgotamento Relacional \u0026 Sobrecarga Alostática (ERSA)",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Sinto uma vontade compulsiva de me isolar em um quarto escuro e em silêncio absoluto para evitar qualquer contato interpessoal.",
                          "domain":  "dim2",
                          "domainLabel":  "Esgotamento Relacional \u0026 Sobrecarga Alostática (ERSA)",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Percebo sintomas físicos de estresse (tensão cervical, dor de cabeça, palpitações) diretamente associados ao papel de cuidador ou ouvinte.",
                          "domain":  "dim2",
                          "domainLabel":  "Esgotamento Relacional \u0026 Sobrecarga Alostática (ERSA)",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Percebo que me tornei mais \"anestesiado\" ou frio diante de pessoas desabafando comigo, como se eu não conseguisse mais me importar.",
                          "domain":  "dim3",
                          "domainLabel":  "Entorpecimento Emocional Defensivo \u0026 Despersonalização (EEDD)",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Sinto uma irritação ou impaciência interna involuntária quando alguém começa a relatar um drama pessoal ou uma dificuldade.",
                          "domain":  "dim3",
                          "domainLabel":  "Entorpecimento Emocional Defensivo \u0026 Despersonalização (EEDD)",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Flagro-me agindo de maneira mecânica e burocrática ao oferecer suporte, sem presença emocional genuína.",
                          "domain":  "dim3",
                          "domainLabel":  "Entorpecimento Emocional Defensivo \u0026 Despersonalização (EEDD)",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Sinto culpa retrospectiva ao perceber que perdi a capacidade de me comover como me comovia antes.",
                          "domain":  "dim3",
                          "domainLabel":  "Entorpecimento Emocional Defensivo \u0026 Despersonalização (EEDD)",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Sinto remorso ou ansiedade extrema quando recuso pedidos de ajuda, mesmo quando meu corpo está no limite da exaustão.",
                          "domain":  "dim4",
                          "domainLabel":  "Falha na Preservação de Limites \u0026 Compaixão Proativa (FPLC)",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Costumo colocar as urgências e crises emocionais de outras pessoas sistematicamente à frente do meu próprio sono, alimentação ou descanso.",
                          "domain":  "dim4",
                          "domainLabel":  "Falha na Preservação de Limites \u0026 Compaixão Proativa (FPLC)",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Em vez de pensar em formas objetivas de amparo, fico paralisado pelo sofrimento alheio, sentindo-me impotente e desamparado.",
                          "domain":  "dim4",
                          "domainLabel":  "Falha na Preservação de Limites \u0026 Compaixão Proativa (FPLC)",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Tenho grande dificuldade em praticar rituais de descompressão ou relaxar sem a sensação de estar abandonando quem precisa de mim.",
                          "domain":  "dim4",
                          "domainLabel":  "Falha na Preservação de Limites \u0026 Compaixão Proativa (FPLC)",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  34,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  51,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  66,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  80,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "EFICA",
        "code":  "T-42",
        "shortTitle":  "EFICA (Fenômeno do Impostor e Cal...)",
        "fullTitle":  "Escala de Fenômeno do Impostor e Calibração Atribucional (EFICA / T-42)",
        "cardDescription":  "20 itens (4 dim.). Desconto do Mérito \u0026 Atribuição Externa (DMAE), Pavor de Exposição \u0026 Medo da Fraude (PEMF),....",
        "category":  "Metacognição \u0026 Lógica",
        "icon":  "brain",
        "accentColor":  "blue",
        "protocolPrefix":  "DM-MET-",
        "instruction":  "Apresentação Clínica do Instrumento: A Escala EFICA (T-42) foi desenvolvida para mapear a discrepância entre conquistas objetivas e o sentimento subjetivo de fraude intelectual. Fundamentada nos modelos pioneiros de Pauline Clance (CIPS), na Teoria da Atribuição Causal de Bern...",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Discordo Totalmente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Discordo em Parte",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Neutro / Às Vezes",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Concordo em Parte",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Concordo Totalmente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "dim1",
                              "label":  "Desconto do Mérito \u0026 Atribuição Externa (DMAE)",
                              "desc":  "Tendência a atribuir vitórias à sorte, facilidade da tarefa ou bondade de terceiros, subtraindo a competência própria.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "dim2",
                              "label":  "Pavor de Exposição \u0026 Medo da Fraude (PEMF)",
                              "desc":  "Hipervigilância ao erro e ansiedade constante de que colegas e superiores descubram uma suposta incompetência.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "dim3",
                              "label":  "Ciclo Impostor: Hiperpreparação \u0026 Procrastinação (CIHP)",
                              "desc":  "Oscilação entre trabalho extenuante (overworking) para compensar a insegurança e adiamento de tarefas por medo de falhar.",
                              "color":  "bg-amber-600"
                          },
                          {
                              "id":  "dim4",
                              "label":  "Incapacidade de Internalização Dopaminérgica (IID)",
                              "desc":  "Dificuldade neuroafetiva em vivenciar satisfação duradoura pós-sucesso, transformando conquistas em ansiedade pelo próximo teste.",
                              "color":  "bg-rose-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Quando recebo um elogio por um bom trabalho, costumo achar que a pessoa está apenas sendo gentil ou que tem baixos padrões de exigência.",
                          "domain":  "dim1",
                          "domainLabel":  "Desconto do Mérito \u0026 Atribuição Externa (DMAE)",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Ao ser aprovado em um processo seletivo ou promoção, sinto que tive sorte ou que os outros candidatos não eram qualificados o bastante.",
                          "domain":  "dim1",
                          "domainLabel":  "Desconto do Mérito \u0026 Atribuição Externa (DMAE)",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Tenho grande dificuldade em reconhecer que minhas habilidades técnicas ou inteligência foram determinantes para o sucesso que alcancei.",
                          "domain":  "dim1",
                          "domainLabel":  "Desconto do Mérito \u0026 Atribuição Externa (DMAE)",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Quando realizo algo com facilidade, concluo que aquilo não tem valor real e que qualquer pessoa faria o mesmo.",
                          "domain":  "dim1",
                          "domainLabel":  "Desconto do Mérito \u0026 Atribuição Externa (DMAE)",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Costumo pensar: \"eu apenas estava no lugar certo na hora certa\", recusando a ideia de que me preparei deliberadamente para a oportunidade.",
                          "domain":  "dim1",
                          "domainLabel":  "Desconto do Mérito \u0026 Atribuição Externa (DMAE)",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Vivo com o medo íntimo de que, em algum momento, as pessoas descubram o quão pouco eu realmente sei.",
                          "domain":  "dim2",
                          "domainLabel":  "Pavor de Exposição \u0026 Medo da Fraude (PEMF)",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Evito aceitar novos desafios ou promoções por receio de não conseguir sustentar a expectativa alheia e ser desmascarado.",
                          "domain":  "dim2",
                          "domainLabel":  "Pavor de Exposição \u0026 Medo da Fraude (PEMF)",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Quando alguém pede minha opinião técnica, sinto uma pontada de ansiedade, temendo dizer uma bobagem evidente.",
                          "domain":  "dim2",
                          "domainLabel":  "Pavor de Exposição \u0026 Medo da Fraude (PEMF)",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Acredito que as pessoas ao meu redor têm uma imagem exageradamente positiva da minha inteligência e capacidade.",
                          "domain":  "dim2",
                          "domainLabel":  "Pavor de Exposição \u0026 Medo da Fraude (PEMF)",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Um erro pequeno em uma entrega profissional me faz sentir humilhado e convicto de que minha fraude foi comprovada.",
                          "domain":  "dim2",
                          "domainLabel":  "Pavor de Exposição \u0026 Medo da Fraude (PEMF)",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Trabalho muito mais horas do que meus colegas em tarefas equivalentes apenas para ter certeza absoluta de que não cometi falhas.",
                          "domain":  "dim3",
                          "domainLabel":  "Ciclo Impostor: Hiperpreparação \u0026 Procrastinação (CIHP)",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Costumo procrastinar o início de projetos importantes por sentir que não saberei por onde começar e que meu trabalho será medíocre.",
                          "domain":  "dim3",
                          "domainLabel":  "Ciclo Impostor: Hiperpreparação \u0026 Procrastinação (CIHP)",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Reviso documentos, e-mails ou relatórios dezenas de vezes antes de enviar, gastando tempo desproporcional com detalhes secundários.",
                          "domain":  "dim3",
                          "domainLabel":  "Ciclo Impostor: Hiperpreparação \u0026 Procrastinação (CIHP)",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Quando um projeto dá certo após noites em claro, penso: \"só deu certo porque me matei de trabalhar; meu talento por si só não bastaria\".",
                          "domain":  "dim3",
                          "domainLabel":  "Ciclo Impostor: Hiperpreparação \u0026 Procrastinação (CIHP)",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Se concluo uma tarefa no prazo sem sofrimento extenuante, sinto uma culpa incômoda de que ela não ficou boa o suficiente.",
                          "domain":  "dim3",
                          "domainLabel":  "Ciclo Impostor: Hiperpreparação \u0026 Procrastinação (CIHP)",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Quando atinjo uma meta relevante, sinto apenas um alívio fugaz de não ter fracassado, e não uma sensação sólida de orgulho.",
                          "domain":  "dim4",
                          "domainLabel":  "Incapacidade de Internalização Dopaminérgica (IID)",
                          "reverse":  false
                      },
                      {
                          "id":  17,
                          "text":  "Minutos após concluir uma conquista notável, minha mente já é invadida pela preocupação angustiante com o próximo obstáculo.",
                          "domain":  "dim4",
                          "domainLabel":  "Incapacidade de Internalização Dopaminérgica (IID)",
                          "reverse":  false
                      },
                      {
                          "id":  18,
                          "text":  "Raramente comemoro ou desfruto de minhas vitórias; sinto que comemorar é presunçoso ou atrai azar.",
                          "domain":  "dim4",
                          "domainLabel":  "Incapacidade de Internalização Dopaminérgica (IID)",
                          "reverse":  false
                      },
                      {
                          "id":  19,
                          "text":  "Mesmo tendo um histórico cumulativo de sucessos passados, começo cada novo projeto com a mesma sensação de que serei exposto.",
                          "domain":  "dim4",
                          "domainLabel":  "Incapacidade de Internalização Dopaminérgica (IID)",
                          "reverse":  false
                      },
                      {
                          "id":  20,
                          "text":  "Acho difícil incorporar meus diplomas, certificados e prêmios como partes genuínas do meu valor intrínseco.",
                          "domain":  "dim4",
                          "domainLabel":  "Incapacidade de Internalização Dopaminérgica (IID)",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  42,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  64,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  82,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  100,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "ECSCM",
        "code":  "T-41",
        "shortTitle":  "ECSCM (Camuflagem Social e Custo...)",
        "fullTitle":  "Escala de Camuflagem Social e Custo por Masking (ECSCM / T-41)",
        "cardDescription":  "18 itens (3 dim.). Compensação Ativa \u0026 Roteirização Social (dlPFC), Mascaramento e Supressão Comportamental (Co....",
        "category":  "Cognição \u0026 Funções Executivas",
        "icon":  "cpu",
        "accentColor":  "indigo",
        "protocolPrefix":  "DM-COG-",
        "instruction":  "Objetivo Psicoeducativo e Clínico: A Escala ECSCM foi desenvolvida com base nos instrumentos internacionais de referência para neurodivergência e cognição social — em especial o CAT-Q (Camouflaging Autistic Traits Questionnaire) de Laura Hull et al. (2020) e os estudos de Burn...",
        "options":  [
                        {
                            "value":  1,
                            "label":  "1 Discordo Fortemente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "2 Discordo",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "3 Neutro / Às vezes",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "4 Concordo",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "5 Concordo Fortemente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "dim1",
                              "label":  "Compensação Ativa \u0026 Roteirização Social (dlPFC)",
                              "desc":  "Avalia o esforço voluntário de calcular regras de interação, memorizar roteiros e monitorar o contato visual.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "dim2",
                              "label":  "Mascaramento e Supressão Comportamental (Controle Sensório-Motor)",
                              "desc":  "Mede a inibição forçada de movimentos regulatórios (stimming) e o silenciamento de sobrecargas sensoriais.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "dim3",
                              "label":  "Assimilação \u0026 Custo Alostático de Burnout",
                              "desc":  "Avalia a fragmentação da identidade própria, o esgotamento físico extremo e a perda temporária de habilidades.",
                              "color":  "bg-amber-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Em conversas cotidianas, preciso pensar conscientemente sobre o contato visual (ex.: calcular quantos segundos olhar e quando desviar o olhar para não parecer invasivo(a)).",
                          "domain":  "dim1",
                          "domainLabel":  "Compensação Ativa \u0026 Roteirização Social (dlPFC)",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Costumo ensaiar mentalmente falas, anedotas, perguntas ou respostas antes de entrar em situações sociais, reuniões ou telefonemas.",
                          "domain":  "dim1",
                          "domainLabel":  "Compensação Ativa \u0026 Roteirização Social (dlPFC)",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Monitoro deliberadamente minha postura física e expressões faciais enquanto falo para garantir que pareço receptivo(a) e engajado(a).",
                          "domain":  "dim1",
                          "domainLabel":  "Compensação Ativa \u0026 Roteirização Social (dlPFC)",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Aprendi a imitar a entonação, gestos, piadas ou o estilo de comunicação de pessoas populares ou carismáticas para me integrar melhor aos grupos.",
                          "domain":  "dim1",
                          "domainLabel":  "Compensação Ativa \u0026 Roteirização Social (dlPFC)",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Preciso fazer um esforço analítico para não monopolizar a conversa com meus hiperfocos e para fazer perguntas sobre o outro, mesmo achando os tópicos triviais entediantes.",
                          "domain":  "dim1",
                          "domainLabel":  "Compensação Ativa \u0026 Roteirização Social (dlPFC)",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Possuo um repertório pré-fabricado de frases-feitas e comentários genéricos sobre o clima ou o trânsito apenas para evitar o desconforto de silêncios sociais.",
                          "domain":  "dim1",
                          "domainLabel":  "Compensação Ativa \u0026 Roteirização Social (dlPFC)",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Reprimo deliberadamente a vontade de balançar o corpo, mexer as mãos, estalar dedos ou tocar objetos calmantes quando estou em público.",
                          "domain":  "dim2",
                          "domainLabel":  "Mascaramento e Supressão Comportamental (Controle Sensório-Motor)",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Suporto em silêncio luzes fluorescentes incômodas, zumbidos elétricos ou ruídos altos sem pedir para ajustá-los, para não parecer chato(a) ou exigente.",
                          "domain":  "dim2",
                          "domainLabel":  "Mascaramento e Supressão Comportamental (Controle Sensório-Motor)",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Quando começo a sentir sobrecarga sensorial ou irritabilidade, finjo calma e normalidade até encontrar uma desculpa para ir ao banheiro me isolar.",
                          "domain":  "dim2",
                          "domainLabel":  "Mascaramento e Supressão Comportamental (Controle Sensório-Motor)",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Forço sorrisos ou risadas automáticas quando outras pessoas riem de uma história, mesmo que eu não tenha compreendido o sentido ou a graça.",
                          "domain":  "dim2",
                          "domainLabel":  "Mascaramento e Supressão Comportamental (Controle Sensório-Motor)",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Evito expressar minhas paixões e interesses com espontaneidade pelo receio de que as pessoas me achem infantil, obsessivo(a) ou estranho(a).",
                          "domain":  "dim2",
                          "domainLabel":  "Mascaramento e Supressão Comportamental (Controle Sensório-Motor)",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Fico fisicamente tenso(a) e com a musculatura contraída para garantir que meu corpo pareça o mais imóvel e \"comportado\" possível.",
                          "domain":  "dim2",
                          "domainLabel":  "Mascaramento e Supressão Comportamental (Controle Sensório-Motor)",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Após um dia de trabalho presencial ou um evento social, chego em casa com uma exaustão tão profunda que não consigo falar ou levantar do sofá por horas.",
                          "domain":  "dim3",
                          "domainLabel":  "Assimilação \u0026 Custo Alostático de Burnout",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Sinto com frequência que criei um \"personagem\" tão adaptado para ser aceito(a) que já não tenho clareza de quem sou quando estou totalmente sozinho(a).",
                          "domain":  "dim3",
                          "domainLabel":  "Assimilação \u0026 Custo Alostático de Burnout",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Em períodos de estresse cumulativo, percebo que perco habilidades que antes executava bem (dificuldade súbita para falar, cozinhar, organizar documentos ou cuidar de mim).",
                          "domain":  "dim3",
                          "domainLabel":  "Assimilação \u0026 Custo Alostático de Burnout",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Tenho a sensação de que as pessoas ao redor admiram apenas a minha máscara e que, se vissem minhas reais dificuldades, me abandonariam ou desprezariam.",
                          "domain":  "dim3",
                          "domainLabel":  "Assimilação \u0026 Custo Alostático de Burnout",
                          "reverse":  false
                      },
                      {
                          "id":  17,
                          "text":  "Apresento sintomas físicos frequentes (enxaquecas, dores crônicas, crises gástricas ou tensão cervical) após semanas de intensa convivência forçada.",
                          "domain":  "dim3",
                          "domainLabel":  "Assimilação \u0026 Custo Alostático de Burnout",
                          "reverse":  false
                      },
                      {
                          "id":  18,
                          "text":  "Sinto que estou constantemente à beira de um esgotamento total, no limite máximo de suportar a exigência de agir como uma pessoa neurotípica.",
                          "domain":  "dim3",
                          "domainLabel":  "Assimilação \u0026 Custo Alostático de Burnout",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  38,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  58,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  74,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  90,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "EFASA",
        "code":  "T-40",
        "shortTitle":  "EFASA (Fawning, Apaziguamento Soc...)",
        "fullTitle":  "Escala de Fawning, Apaziguamento Social e Supressão da Autenticidade (EFASA / T-40)",
        "cardDescription":  "15 itens (3 dim.). Subjugação e Terror de Desaprovação, Hipervigilância Relacional e Leitura de Ameaça, Supress....",
        "category":  "Relacionamentos \u0026 Apego",
        "icon":  "users",
        "accentColor":  "rose",
        "protocolPrefix":  "DM-REL-",
        "instruction":  "Fundamentação Científica: A resposta de fawning (Pete Walker) é o quarto mecanismo primário de defesa do sistema nervoso mamífero, caracterizado pela submissão preventiva e pela anulação dos próprios limites para desarmar conflitos ou evitar rejeição social. Estudos de neuroim...",
        "options":  [
                        {
                            "value":  1,
                            "label":  "1 Nunca",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "2 Raramente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "3 Às vezes",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "4 Frequentemente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "5 Sempre",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "dim1",
                              "label":  "Subjugação e Terror de Desaprovação",
                              "desc":  "Mapeia a incapacidade de dizer \"não\", a anulação da própria voz e o medo visceral de desagradar.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "dim2",
                              "label":  "Hipervigilância Relacional e Leitura de Ameaça",
                              "desc":  "Mapeia o estado de sentinela pré-frontal, a leitura obsessiva de pistas sociais e a responsabilidade excessiva.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "dim3",
                              "label":  "Supressão Somática e Auto-Sacrifício Compulsivo",
                              "desc":  "Mapeia a desconexão da própria vontade, a repressão da raiva adaptativa e o custo fisiológico crônico.",
                              "color":  "bg-amber-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Sinto uma ansiedade intensa ou aperto no peito diante da possibilidade de que alguém fique chateado, decepcionado ou irritado comigo.",
                          "domain":  "dim1",
                          "domainLabel":  "Subjugação e Terror de Desaprovação",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Digo \"sim\" para favores, convites ou demandas adicionais mesmo quando já estou física ou emocionalmente esgotado(a).",
                          "domain":  "dim1",
                          "domainLabel":  "Subjugação e Terror de Desaprovação",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Concordo verbalmente com opiniões ou decisões de terceiros com as quais discordo internamente, apenas para evitar qualquer atrito no ambiente.",
                          "domain":  "dim1",
                          "domainLabel":  "Subjugação e Terror de Desaprovação",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Peço desculpas compulsivamente por tudo, inclusive quando não tive qualquer responsabilidade sobre o problema ocorrido.",
                          "domain":  "dim1",
                          "domainLabel":  "Subjugação e Terror de Desaprovação",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Sinto que expressar uma recusa ou um limite pessoal pode levar à perda definitiva do afeto, abandono ou agressão de quem amo.",
                          "domain":  "dim1",
                          "domainLabel":  "Subjugação e Terror de Desaprovação",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Analiso obsessivamente as microexpressões faciais, o tom de voz e o tempo de resposta em mensagens para saber se cometi algum erro.",
                          "domain":  "dim2",
                          "domainLabel":  "Hipervigilância Relacional e Leitura de Ameaça",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Sinto-me hiper-responsável pelo clima emocional do ambiente e pelo bem-estar dos outros, sentindo culpa se alguém parece tenso.",
                          "domain":  "dim2",
                          "domainLabel":  "Hipervigilância Relacional e Leitura de Ameaça",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Tento antecipar as necessidades e vontades dos outros antes que eles peçam, tentando me manter indispensável para ser seguro(a).",
                          "domain":  "dim2",
                          "domainLabel":  "Hipervigilância Relacional e Leitura de Ameaça",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Quando alguém parece distante ou responde de forma monossilábica, entro imediatamente em pânico procurando o que fiz para ofendê-lo.",
                          "domain":  "dim2",
                          "domainLabel":  "Hipervigilância Relacional e Leitura de Ameaça",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Moldo minha postura, minha forma de falar e até minhas opiniões aos gostos da pessoa com quem estou para evitar ser rejeitado(a).",
                          "domain":  "dim2",
                          "domainLabel":  "Hipervigilância Relacional e Leitura de Ameaça",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Tenho imensa dificuldade de saber o que eu realmente quero, prefiro ou sinto quando estou na presença de outras pessoas.",
                          "domain":  "dim3",
                          "domainLabel":  "Supressão Somática e Auto-Sacrifício Compulsivo",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Engulo sentimentos legítimos de raiva ou incômodo por medo de que me rotulem como alguém egoísta, ingrato(a) ou problemático(a).",
                          "domain":  "dim3",
                          "domainLabel":  "Supressão Somática e Auto-Sacrifício Compulsivo",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Experimento queimação gástrica, aperto na garganta ou dores de cabeça tensionais após me forçar a ser complacente em uma situação.",
                          "domain":  "dim3",
                          "domainLabel":  "Supressão Somática e Auto-Sacrifício Compulsivo",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Sinto um ressentimento silencioso e amargo por sentir que sempre dou muito mais do que recebo nas relações, mas não consigo romper o ciclo.",
                          "domain":  "dim3",
                          "domainLabel":  "Supressão Somática e Auto-Sacrifício Compulsivo",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Sinto uma culpa corrosiva quando digo \"não\" ou quando escolho descansar em vez de atender prontamente a pedidos de terceiros.",
                          "domain":  "dim3",
                          "domainLabel":  "Supressão Somática e Auto-Sacrifício Compulsivo",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  32,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  48,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  62,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  75,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "EJTRA",
        "code":  "T-39",
        "shortTitle":  "EJTRA (Janela de Tolerância e Reg...)",
        "fullTitle":  "Escala da Janela de Tolerância e Regulação Autonômica (EJTRA / T-39)",
        "cardDescription":  "15 itens (3 dim.). Hiperativação Simpática (Luta / Fuga / Sobrecarga), Hipoativação Vagal Dorsal (Colapso / Con....",
        "category":  "Regulação Emocional",
        "icon":  "compass",
        "accentColor":  "teal",
        "protocolPrefix":  "DM-REG-",
        "instruction":  "Esta escala autoaplicável avalia como o seu Sistema Nervoso Autônomo (SNA) reage diante de estressores cotidianos, mapeando sua Janela de Tolerância com base na Teoria Polivagal de Stephen Porges e nos modelos de regulação afetiva de Daniel Siegel. O teste avalia 3 dimensões f...",
        "options":  [
                        {
                            "value":  1,
                            "label":  "1: Quase nunca",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "2: Raramente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "3: Às vezes",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "4: Frequentemente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "5: Quase sempre",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "dim1",
                              "label":  "Hiperativação Simpática (Luta / Fuga / Sobrecarga)",
                              "desc":  "Avalia a frequência de taquicardia, irritabilidade reativa, agitação e perda de controle executivo sob pressão.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "dim2",
                              "label":  "Hipoativação Vagal Dorsal (Colapso / Congelamento / Dormência)",
                              "desc":  "Avalia a tendência a anestesiar emoções, paralisar iniciativas, dissociar ou sentir um vazio desvitalizado.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "dim3",
                              "label":  "Amplitude e Resiliência Ventrovagal (Engajamento Social / Equilíbrio)",
                              "desc":  "Avalia a capacidade de se autorregular, retornar à calma, comunicar-se com autenticidade e manter a lucidez sob pressão.",
                              "color":  "bg-amber-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Diante de imprevistos ou divergências, meu coração dispara e sinto uma vontade incontrolável de reagir agressivamente ou fugir imediatamente da situação.",
                          "domain":  "dim1",
                          "domainLabel":  "Hiperativação Simpática (Luta / Fuga / Sobrecarga)",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Sinto uma inquietação motora e tensão muscular contínua (mandíbula travada, ombros rígidos), como se estivesse sempre em alerta contra perigos invisíveis.",
                          "domain":  "dim1",
                          "domainLabel":  "Hiperativação Simpática (Luta / Fuga / Sobrecarga)",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Pequenos ruídos, notificações ou demandas banais me causam sobressalto desproporcional e irritação imediata.",
                          "domain":  "dim1",
                          "domainLabel":  "Hiperativação Simpática (Luta / Fuga / Sobrecarga)",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Quando fico contrariado ou sob estresse, perco a paciência com facilidade e digo coisas das quais me arrependo logo em seguida.",
                          "domain":  "dim1",
                          "domainLabel":  "Hiperativação Simpática (Luta / Fuga / Sobrecarga)",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Minha mente se acelera com pensamentos catastróficos em cascata, tornando extremamente difícil conseguir relaxar ou dormir à noite.",
                          "domain":  "dim1",
                          "domainLabel":  "Hiperativação Simpática (Luta / Fuga / Sobrecarga)",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Quando as exigências da vida se acumulam, sinto uma paralisia tão intensa que sou incapaz de começar até mesmo as tarefas mais simples.",
                          "domain":  "dim2",
                          "domainLabel":  "Hipoativação Vagal Dorsal (Colapso / Congelamento / Dormência)",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Experiencio momentos em que minhas emoções simplesmente \"desligam\", deixando-me em um estado de dormência afetiva e distanciamento do mundo.",
                          "domain":  "dim2",
                          "domainLabel":  "Hipoativação Vagal Dorsal (Colapso / Congelamento / Dormência)",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Sinto um cansaço físico e mental profundo (\"peso nos membros\") que não melhora mesmo após horas de descanso na cama.",
                          "domain":  "dim2",
                          "domainLabel":  "Hipoativação Vagal Dorsal (Colapso / Congelamento / Dormência)",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Durante conflitos sérios, sinto como se estivesse observando a situação de fora do meu corpo (névoa mental ou sensação de irrealidade).",
                          "domain":  "dim2",
                          "domainLabel":  "Hipoativação Vagal Dorsal (Colapso / Congelamento / Dormência)",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Tenho a sensação frequente de que nada vale a pena e de que não adianta me esforçar, caindo em um silêncio resignado e isolamento.",
                          "domain":  "dim2",
                          "domainLabel":  "Hipoativação Vagal Dorsal (Colapso / Congelamento / Dormência)",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Consigo acolher frustrações ou notícias difíceis sem entrar em pânico nem me fechar em um mutismo hostil.",
                          "domain":  "dim3",
                          "domainLabel":  "Amplitude e Resiliência Ventrovagal (Engajamento Social / Equilíbrio)",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Quando noto que meu corpo está tenso ou estressado, utilizo técnicas de respiração e ancoragem corporal para reestabelecer a calma.",
                          "domain":  "dim3",
                          "domainLabel":  "Amplitude e Resiliência Ventrovagal (Engajamento Social / Equilíbrio)",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Sinto-me genuinamente seguro(a) na presença de pessoas queridas, conseguindo compartilhar vulnerabilidades com abertura e espontaneidade.",
                          "domain":  "dim3",
                          "domainLabel":  "Amplitude e Resiliência Ventrovagal (Engajamento Social / Equilíbrio)",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Após um momento de crise ou discussão tensa, meu corpo recupera o ritmo cardíaco normal e a tranquilidade em um tempo razoável.",
                          "domain":  "dim3",
                          "domainLabel":  "Amplitude e Resiliência Ventrovagal (Engajamento Social / Equilíbrio)",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Consigo manter o foco nas minhas metas e agir de acordo com meus valores fundamentais mesmo sentindo algum desconforto emocional passageiro.",
                          "domain":  "dim3",
                          "domainLabel":  "Amplitude e Resiliência Ventrovagal (Engajamento Social / Equilíbrio)",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  32,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  48,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  62,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  75,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "ECM_DC",
        "code":  "T-38",
        "shortTitle":  "ECM-DC (Consciência Metacognitiva...)",
        "fullTitle":  "Escala de Consciência Metacognitiva e Desfusão Cognitiva (ECM-DC / T-38)",
        "cardDescription":  "16 itens (4 dim.). Fusão Conceitual e Literalidade do Pensamento, Reatividade Emocional e Luta Interna contra P....",
        "category":  "Metacognição \u0026 Lógica",
        "icon":  "brain",
        "accentColor":  "blue",
        "protocolPrefix":  "DM-MET-",
        "instruction":  "Objetivo Psicoeducativo e Clínico: Este instrumento avalia a sua capacidade de se relacionar com a sua própria mente. Ele investiga o grau de Fusão Cognitiva (a tendência a tomar pensamentos negativos e previsões catastróficas como fatos consumados ou ordens irrevogáveis) vers...",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Quase nunca",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Raramente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Às vezes",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Frequentemente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Quase sempre",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "dim1",
                              "label":  "Fusão Conceitual e Literalidade do Pensamento",
                              "desc":  "Avalia a tendência a confundir pensamentos com a realidade fática e acreditar piamente na veracidade absoluta das autocríticas.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "dim2",
                              "label":  "Reatividade Emocional e Luta Interna contra Pensamentos",
                              "desc":  "Mede o esforço exaustivo para debater, suprimir ou silenciar pensamentos intrusivos e o consequente efeito rebote.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "dim3",
                              "label":  "Dificuldade de Descentralização (Déficit de Decentering)",
                              "desc":  "Investiga a dificuldade em manter a perspectiva do observador consciente (Self-como-Contexto) diante de fluxos mentais intrusivos.",
                              "color":  "bg-amber-600"
                          },
                          {
                              "id":  "dim4",
                              "label":  "Aprisionamento da Ação e Bloqueio Orientado por Valores",
                              "desc":  "Mede a paralisia volitiva e o sacrifício de metas de longo prazo em troca do alívio imediato da esquiva experiencial.",
                              "color":  "bg-rose-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Quando um pensamento autocrítico surge (ex: \"sou incapaz\" ou \"vou estragar tudo\"), sinto como se ele fosse uma verdade incontestável e não apenas uma hipótese mental.",
                          "domain":  "dim1",
                          "domainLabel":  "Fusão Conceitual e Literalidade do Pensamento",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Tenho dificuldade em separar o que realmente está acontecendo no ambiente externo daquilo que minha mente está prevendo ou imaginando.",
                          "domain":  "dim1",
                          "domainLabel":  "Fusão Conceitual e Literalidade do Pensamento",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "As narrativas que minha mente constrói sobre meus erros passados determinam quase instantaneamente meu humor e a sensação de valor próprio.",
                          "domain":  "dim1",
                          "domainLabel":  "Fusão Conceitual e Literalidade do Pensamento",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Sinto que meus pensamentos têm o poder de me controlar ou me forçar a agir contra a minha vontade para aliviar o desconforto.",
                          "domain":  "dim1",
                          "domainLabel":  "Fusão Conceitual e Literalidade do Pensamento",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Gasto muita energia psíquica tentando debater, refutar ou expulsar pensamentos intrusivos e desconfortáveis.",
                          "domain":  "dim2",
                          "domainLabel":  "Reatividade Emocional e Luta Interna contra Pensamentos",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Fico extremamente angustiado ou culpado simplesmente por ter certos pensamentos considerados \"ruins\", \"fracos\" ou \"inadequados\".",
                          "domain":  "dim2",
                          "domainLabel":  "Reatividade Emocional e Luta Interna contra Pensamentos",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Tento desesperadamente me distrair a qualquer custo para não ter que entrar em contato com os diálogos internos que me incomodam.",
                          "domain":  "dim2",
                          "domainLabel":  "Reatividade Emocional e Luta Interna contra Pensamentos",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Quando tento suprimir voluntariamente um pensamento angustiante, percebo que ele retorna com mais força e intensidade (efeito rebote).",
                          "domain":  "dim2",
                          "domainLabel":  "Reatividade Emocional e Luta Interna contra Pensamentos",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "É difícil para mim dar um passo atrás e apenas observar um pensamento doloroso passar como se fosse uma nuvem no céu.",
                          "domain":  "dim3",
                          "domainLabel":  "Dificuldade de Descentralização (Déficit de Decentering)",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Costumo me identificar de tal forma com meus estados emocionais passageiros que me sinto totalmente engolido por eles.",
                          "domain":  "dim3",
                          "domainLabel":  "Dificuldade de Descentralização (Déficit de Decentering)",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Quando um pensamento de medo surge, eu me percebo como sendo o próprio medo, esquecendo que sou o ser consciente que o está testemunhando.",
                          "domain":  "dim3",
                          "domainLabel":  "Dificuldade de Descentralização (Déficit de Decentering)",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Tenho dificuldade em reconhecer mentalmente frases como \"estou tendo o pensamento de...\" e acabo assumindo que o pensamento sou eu.",
                          "domain":  "dim3",
                          "domainLabel":  "Dificuldade de Descentralização (Déficit de Decentering)",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Deixo de realizar atividades importantes para o meu futuro ou para meus relacionamentos se minha mente me alertar de que vou me sentir desconfortável.",
                          "domain":  "dim4",
                          "domainLabel":  "Aprisionamento da Ação e Bloqueio Orientado por Valores",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Minhas decisões diárias são mais pautadas em fugir de pensamentos desagradáveis do que em construir aquilo que realmente tem valor para mim.",
                          "domain":  "dim4",
                          "domainLabel":  "Aprisionamento da Ação e Bloqueio Orientado por Valores",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Fico paralisado diante de decisões necessárias porque me perco ruminando todos os cenários catastróficos que meu cérebro projeta.",
                          "domain":  "dim4",
                          "domainLabel":  "Aprisionamento da Ação e Bloqueio Orientado por Valores",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Mesmo sabendo racionalmente o que preciso fazer, a enxurrada de autocríticas internas costuma sabotar o meu arranque de ação.",
                          "domain":  "dim4",
                          "domainLabel":  "Aprisionamento da Ação e Bloqueio Orientado por Valores",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  34,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  51,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  66,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  80,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "EHNSC",
        "code":  "T-37",
        "shortTitle":  "EHNSC (Hipervigilância Neuroafeti...)",
        "fullTitle":  "Escala de Hipervigilância Neuroafetiva e Sensibilização Central (EHNSC / T-37)",
        "cardDescription":  "16 itens (4 dim.). Sobrecarga Sensorial e Falha de Filtragem Talâmica (Sensory Gating), Escaneamento Preditivo....",
        "category":  "Trauma \u0026 Esquemas",
        "icon":  "shield-alert",
        "accentColor":  "purple",
        "protocolPrefix":  "DM-TRM-",
        "instruction":  "A Hipervigilância Crônica é caracterizada pela falha do portão sensorial talâmico (sensory gating) e hiperatividade do eixo Locus Coeruleus-Amígdala, mantendo o organismo em alerta fisiológico permanente mesmo em ambientes seguros. Este instrumento investiga quatro dimensões n...",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Discordo Totalmente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Discordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Neutro / Às Vezes",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Concordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Concordo Totalmente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "dim1",
                              "label":  "Sobrecarga Sensorial e Falha de Filtragem Talâmica (Sensory Gating)",
                              "desc":  "Avalia a permeabilidade do Núcleo Reticular Talâmico a estímulos irrelevantes e ruído sensorial ambiente.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "dim2",
                              "label":  "Escaneamento Preditivo de Ameaça e Desconfiança Social",
                              "desc":  "Investiga a calibragem de predição de risco da amígdala e a antecipação crônica de perigo relacional.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "dim3",
                              "label":  "Tônus Simpático Sustentado e Tensão Somática Crônica",
                              "desc":  "Mapeia a hiper-reatividade adrenérgica corporal e sintomas de sensibilização central espinomedular.",
                              "color":  "bg-amber-600"
                          },
                          {
                              "id":  "dim4",
                              "label":  "Dificuldade de Desativação Noturna e Bloqueio da Presença",
                              "desc":  "Analisa a incapacidade parassimpática de desativação (freio vagal) e a aversão ao relaxamento.",
                              "color":  "bg-rose-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Sinto-me rapidamente sobrecarregado(a) ou irritado(a) por ruídos do ambiente que a maioria das pessoas parece ignorar com facilidade (conversas paralelas, barulhos contínuos, trânsito).",
                          "domain":  "dim1",
                          "domainLabel":  "Sobrecarga Sensorial e Falha de Filtragem Talâmica (Sensory Gating)",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Luzes fortes, locais visualmente poluídos ou multidões provocam em mim um esgotamento mental e físico desproporcional.",
                          "domain":  "dim1",
                          "domainLabel":  "Sobrecarga Sensorial e Falha de Filtragem Talâmica (Sensory Gating)",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Tenho um reflexo de sobressalto facilitado: assusto-me com facilidade extrema diante de ruídos repentinos, portas batendo ou pessoas se aproximando sem aviso.",
                          "domain":  "dim1",
                          "domainLabel":  "Sobrecarga Sensorial e Falha de Filtragem Talâmica (Sensory Gating)",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Tenho grande dificuldade em manter a atenção focada em uma conversa ou tarefa quando há qualquer movimento ou ruído ao redor.",
                          "domain":  "dim1",
                          "domainLabel":  "Sobrecarga Sensorial e Falha de Filtragem Talâmica (Sensory Gating)",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Quando entro em um ambiente novo, escaneio automaticamente as saídas, a disposição das pessoas e a atmosfera em busca de possíveis sinais de desconforto ou perigo.",
                          "domain":  "dim2",
                          "domainLabel":  "Escaneamento Preditivo de Ameaça e Desconfiança Social",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Costumo antecipar que as pessoas estão zangadas comigo ou me julgando negativamente com base em mudanças microscópicas no tom de voz ou expressões faciais.",
                          "domain":  "dim2",
                          "domainLabel":  "Escaneamento Preditivo de Ameaça e Desconfiança Social",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Mesmo em momentos em que tudo está correndo bem na minha vida, sinto uma inquietação interna de que \"algo terrível está prestes a acontecer\".",
                          "domain":  "dim2",
                          "domainLabel":  "Escaneamento Preditivo de Ameaça e Desconfiança Social",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Tenho enorme dificuldade em confiar plenamente em outras pessoas e relaxar a guarda, mantendo sempre uma reserva defensiva.",
                          "domain":  "dim2",
                          "domainLabel":  "Escaneamento Preditivo de Ameaça e Desconfiança Social",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Percebo com frequência que meus ombros, trapézios ou mandíbula estão travados e rígidos, mesmo quando estou supostamente descansando.",
                          "domain":  "dim3",
                          "domainLabel":  "Tônus Simpático Sustentado e Tensão Somática Crônica",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Costumo experimentar aceleração cardíaca, sensação de nó na garganta ou respiração curta e superficial sem uma causa física identificável.",
                          "domain":  "dim3",
                          "domainLabel":  "Tônus Simpático Sustentado e Tensão Somática Crônica",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Sofro de desconfortos físicos frequentes como cefaleias tensionais, bruxismo, queimação estomacal ou dores musculares difusas.",
                          "domain":  "dim3",
                          "domainLabel":  "Tônus Simpático Sustentado e Tensão Somática Crônica",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Minhas mãos ou pés tendem a ficar frios e úmidos durante o dia, refletindo um estado contínuo de ativação simpática vascular.",
                          "domain":  "dim3",
                          "domainLabel":  "Tônus Simpático Sustentado e Tensão Somática Crônica",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Ao me deitar para dormir, sinto que meu corpo permanece \"ligado na tomada\", impedindo que eu relaxe e adormeça com serenidade.",
                          "domain":  "dim4",
                          "domainLabel":  "Dificuldade de Desativação Noturna e Bloqueio da Presença",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Acordo com facilidade ao menor ruído durante a noite e desperto já em estado de prontidão e ansiedade matinal.",
                          "domain":  "dim4",
                          "domainLabel":  "Dificuldade de Desativação Noturna e Bloqueio da Presença",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Sinto uma aflição ou inquietação visceral quando tento fazer pausas ou simplesmente \"não fazer nada\", como se o descanso fosse uma vulnerabilidade perigosa.",
                          "domain":  "dim4",
                          "domainLabel":  "Dificuldade de Desativação Noturna e Bloqueio da Presença",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Sinto que estou sobrevivendo em regime de sentinela perpétua, privando-me de desfrutar a calma, a beleza e a presença real nos momentos cotidianos.",
                          "domain":  "dim4",
                          "domainLabel":  "Dificuldade de Desativação Noturna e Bloqueio da Presença",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  34,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  51,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  66,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  80,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "EVT_DRI",
        "code":  "T-36",
        "shortTitle":  "EVT-DRI (Vínculo Traumático e Depen...)",
        "fullTitle":  "Escala de Vínculo Traumático e Dependência de Reforço Intermitente (EVT-DRI / T-36)",
        "cardDescription":  "16 itens (4 dim.). Sensibilidade ao Reforço Intermitente e Fixação por Migalhas (VTA \u0026 Accumbens), Pânico de Ab....",
        "category":  "Relacionamentos \u0026 Apego",
        "icon":  "users",
        "accentColor":  "rose",
        "protocolPrefix":  "DM-REL-",
        "instruction":  "Fundamentação Neuroclínica: O Vínculo Traumático (Trauma Bonding) é uma neuroadaptação paradoxal e profunda observada em relacionamentos disfuncionais caracterizados por desequilíbrio de poder e abuso intermitente (Dutton \u0026 Painter, 1981; Carnes, 1997). Quando o afeto é imprev...",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Discordo Totalmente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Discordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Neutro / Às vezes",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Concordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Concordo Totalmente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "dim1",
                              "label":  "Sensibilidade ao Reforço Intermitente e Fixação por Migalhas (VTA \u0026 Accumbens)",
                              "desc":  "Avalia a resposta dopaminérgica à incerteza afetiva e a dependência de ciclos de imprevisibilidade.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "dim2",
                              "label":  "Pânico de Abandono e Resposta Fisiológica de Abstinência (Eixo HPA \u0026 Opioides)",
                              "desc":  "Mapeia sintomas corporais, hiperalerta autonômico e o desespero visceral diante da distância.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "dim3",
                              "label":  "Racionalização Defensiva e Autoengano Protetivo (Inibição Pré-Frontal)",
                              "desc":  "Identifica justificativas automáticas, autoimputação de culpa e amnésia seletiva pós-crise.",
                              "color":  "bg-amber-600"
                          },
                          {
                              "id":  "dim4",
                              "label":  "Hipervigilância Relacional e Supressão de Limites (Apego Desorganizado \u0026 Esquemas)",
                              "desc":  "Avalia o estado de alerta constante, a perda da própria individualidade e a paralisia do término.",
                              "color":  "bg-rose-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Quando a pessoa passa dias fria ou distante e subitamente me envia uma mensagem carinhosa, sinto uma euforia desproporcional que faz tudo parecer perfeito.",
                          "domain":  "dim1",
                          "domainLabel":  "Sensibilidade ao Reforço Intermitente e Fixação por Migalhas (VTA \u0026 Accumbens)",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Percebo que a instabilidade e o receio de perder o afeto me deixam muito mais obcecado(a) do que quando vivo um relacionamento calmo e seguro.",
                          "domain":  "dim1",
                          "domainLabel":  "Sensibilidade ao Reforço Intermitente e Fixação por Migalhas (VTA \u0026 Accumbens)",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Fico constantemente esperando pelo retorno daquela pessoa maravilhosa do início da relação ou daqueles momentos de intensa reconciliação.",
                          "domain":  "dim1",
                          "domainLabel":  "Sensibilidade ao Reforço Intermitente e Fixação por Migalhas (VTA \u0026 Accumbens)",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Sinto que preciso me desdobrar e me anular continuamente para conseguir arrancar pequenos momentos de carinho, aprovação e atenção.",
                          "domain":  "dim1",
                          "domainLabel":  "Sensibilidade ao Reforço Intermitente e Fixação por Migalhas (VTA \u0026 Accumbens)",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Quando nos desentendemos ou nos afastamos, sinto uma dor física no peito, enjoo, tremores ou um vazio angustiante que não consigo conter.",
                          "domain":  "dim2",
                          "domainLabel":  "Pânico de Abandono e Resposta Fisiológica de Abstinência (Eixo HPA \u0026 Opioides)",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "A simples perspectiva de que o relacionamento termine definitivamente desperta em mim uma sensação de desamparo e pânico absoluto.",
                          "domain":  "dim2",
                          "domainLabel":  "Pânico de Abandono e Resposta Fisiológica de Abstinência (Eixo HPA \u0026 Opioides)",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Quando tento me afastar, a angústia da ausência é tão insuportável que acabo quebrando o afastamento apenas para fazer a dor parar.",
                          "domain":  "dim2",
                          "domainLabel":  "Pânico de Abandono e Resposta Fisiológica de Abstinência (Eixo HPA \u0026 Opioides)",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Sinto que não consigo focar no trabalho ou relaxar enquanto não tiver a confirmação explícita de que está tudo em paz entre nós.",
                          "domain":  "dim2",
                          "domainLabel":  "Pânico de Abandono e Resposta Fisiológica de Abstinência (Eixo HPA \u0026 Opioides)",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Frequentemente culpo a mim mesmo(a) pela grosseria ou frieza da pessoa, pensando: \"se eu tivesse sido mais paciente, isso não aconteceria\".",
                          "domain":  "dim3",
                          "domainLabel":  "Racionalização Defensiva e Autoengano Protetivo (Inibição Pré-Frontal)",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Costumo desculpar atitudes inaceitáveis da pessoa atribuindo-as ao estresse no trabalho, trauma de infância ou fases difíceis.",
                          "domain":  "dim3",
                          "domainLabel":  "Racionalização Defensiva e Autoengano Protetivo (Inibição Pré-Frontal)",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Escondo de amigos ou familiares episódios graves de desrespeito ou humilhação vividos na relação por vergonha ou medo do julgamento deles.",
                          "domain":  "dim3",
                          "domainLabel":  "Racionalização Defensiva e Autoengano Protetivo (Inibição Pré-Frontal)",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Prefiro me apegar a promessas de mudanças futuras da pessoa do que encarar o padrão real e contínuo de atitudes no presente.",
                          "domain":  "dim3",
                          "domainLabel":  "Racionalização Defensiva e Autoengano Protetivo (Inibição Pré-Frontal)",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Vivo em constante estado de alerta (\"pisando em ovos\"), calculando cada palavra ou atitude para não despertar irritação ou rejeição.",
                          "domain":  "dim4",
                          "domainLabel":  "Hipervigilância Relacional e Supressão de Limites (Apego Desorganizado \u0026 Esquemas)",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Já tolerei violações de limites éticos e pessoais que no passado eu jurava que jamais aceitaria de ninguém.",
                          "domain":  "dim4",
                          "domainLabel":  "Hipervigilância Relacional e Supressão de Limites (Apego Desorganizado \u0026 Esquemas)",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Sinto que fui me desfazendo dos meus próprios gostos, objetivos e limites pessoais apenas para acomodar as exigências ou o humor do outro.",
                          "domain":  "dim4",
                          "domainLabel":  "Hipervigilância Relacional e Supressão de Limites (Apego Desorganizado \u0026 Esquemas)",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Mesmo exausto(a), triste e consciente do mal que a dinâmica me faz, sinto uma paralisia e incapacidade de dar um basta definitivo.",
                          "domain":  "dim4",
                          "domainLabel":  "Hipervigilância Relacional e Supressão de Limites (Apego Desorganizado \u0026 Esquemas)",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  34,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  51,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  66,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  80,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "EMPC_ME",
        "code":  "T-35",
        "shortTitle":  "EMPC-ME (Perfeccionismo Clínico e M...)",
        "fullTitle":  "Escala Multidimensional de Perfeccionismo Clínico e Monitoramento de Erros (EMPC-ME / T-35)",
        "cardDescription":  "16 itens (4 dim.). Hiper-reatividade ao Erro e Autocrítica (dACC / ERN), Padrões Pessoais Inflexíveis e Tirania....",
        "category":  "Metacognição \u0026 Lógica",
        "icon":  "brain",
        "accentColor":  "blue",
        "protocolPrefix":  "DM-MET-",
        "instruction":  "Fundamentação Científica: Este instrumento integra as dimensões clássicas da Frost Multidimensional Perfectionism Scale (FMPS) e da Hewitt \u0026 Flett MPS com descobertas recentes da neurociência afetiva e eletrofisiologia sobre o Potencial Evocado Relacionado a Erros (ERN / dACC)...",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Discordo Totalmente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Discordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Neutro / Às vezes",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Concordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Concordo Totalmente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "dim1",
                              "label":  "Hiper-reatividade ao Erro e Autocrítica (dACC / ERN)",
                              "desc":  "Mede a intensidade da resposta somática e o alarme biológico diante de pequenas falhas e desvios.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "dim2",
                              "label":  "Padrões Pessoais Inflexíveis e Tirania do \"Deveria\" (Horney \u0026 Young)",
                              "desc":  "Avalia a rigidez de cobrança interna, padrões absolutos e a dificuldade de aceitar o descanso.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "dim3",
                              "label":  "Perfeccionismo Socialmente Prescrito e Medo da Rejeição (Hewitt \u0026 Flett)",
                              "desc":  "Avalia a percepção de exigência externa, hipervigilância relacional e medo de vergonha.",
                              "color":  "bg-amber-600"
                          },
                          {
                              "id":  "dim4",
                              "label":  "Dúvida Compulsiva e Procrastinação Paralisante (Frost / dlPFC)",
                              "desc":  "Avalia a checagem repetitiva, resíduo cognitivo e adiamento de tarefas por receio de imperfeição.",
                              "color":  "bg-rose-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Quando percebo que cometi um pequeno erro em uma tarefa, sinto um aperto imediato no peito, no estômago ou uma intensa queimação interna.",
                          "domain":  "dim1",
                          "domainLabel":  "Hiper-reatividade ao Erro e Autocrítica (dACC / ERN)",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Mesmo um deslize mínimo estraga completamente a minha satisfação com um trabalho que, em geral, ficou excelente.",
                          "domain":  "dim1",
                          "domainLabel":  "Hiper-reatividade ao Erro e Autocrítica (dACC / ERN)",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Costumo me insultar mentalmente ou ruminar por horas/dias após cometer uma falha corriqueira que quase ninguém notou.",
                          "domain":  "dim1",
                          "domainLabel":  "Hiper-reatividade ao Erro e Autocrítica (dACC / ERN)",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Tenho a sensação visceral de que, se eu falhar em algo importante, minha dignidade e meu valor como pessoa são destruídos.",
                          "domain":  "dim1",
                          "domainLabel":  "Hiper-reatividade ao Erro e Autocrítica (dACC / ERN)",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Estabeleço metas para mim mesmo que são extremamente altas e quase impossíveis de atingir sem esgotamento.",
                          "domain":  "dim2",
                          "domainLabel":  "Padrões Pessoais Inflexíveis e Tirania do \"Deveria\" (Horney \u0026 Young)",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Tenho extrema dificuldade em descansar ou relaxar sem sentir que \u0027deveria\u0027 estar sendo produtivo e útil.",
                          "domain":  "dim2",
                          "domainLabel":  "Padrões Pessoais Inflexíveis e Tirania do \"Deveria\" (Horney \u0026 Young)",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Para mim, se algo não for feito da melhor maneira possível, é como se não tivesse nenhum valor (\u0027tudo ou nada\u0027).",
                          "domain":  "dim2",
                          "domainLabel":  "Padrões Pessoais Inflexíveis e Tirania do \"Deveria\" (Horney \u0026 Young)",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Raramente comemoro ou sinto orgulho das minhas conquistas; foco imediatamente no que faltou ou poderia ter sido melhor.",
                          "domain":  "dim2",
                          "domainLabel":  "Padrões Pessoais Inflexíveis e Tirania do \"Deveria\" (Horney \u0026 Young)",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Sinto que as pessoas importantes da minha vida esperam que eu seja impecável e nunca demonstre fraqueza.",
                          "domain":  "dim3",
                          "domainLabel":  "Perfeccionismo Socialmente Prescrito e Medo da Rejeição (Hewitt \u0026 Flett)",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Tenho pavor de parecer incompetente diante dos outros e de perder a admiração ou o respeito de quem convive comigo.",
                          "domain":  "dim3",
                          "domainLabel":  "Perfeccionismo Socialmente Prescrito e Medo da Rejeição (Hewitt \u0026 Flett)",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Acredito que, se eu errar em público ou expuser uma falha, as pessoas vão se decepcionar profundamente comigo.",
                          "domain":  "dim3",
                          "domainLabel":  "Perfeccionismo Socialmente Prescrito e Medo da Rejeição (Hewitt \u0026 Flett)",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Escondo minhas dúvidas, medos e erros sob uma fachada de controle para evitar ser julgado.",
                          "domain":  "dim3",
                          "domainLabel":  "Perfeccionismo Socialmente Prescrito e Medo da Rejeição (Hewitt \u0026 Flett)",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Reviso e checo repetidas vezes mensagens, e-mails ou relatórios antes de enviá-los, temendo que algo tenha saído errado.",
                          "domain":  "dim4",
                          "domainLabel":  "Dúvida Compulsiva e Procrastinação Paralisante (Frost / dlPFC)",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Costumo adiar o início de tarefas importantes porque sei que não terei tempo ou condições de fazê-las com a perfeição que desejo.",
                          "domain":  "dim4",
                          "domainLabel":  "Dúvida Compulsiva e Procrastinação Paralisante (Frost / dlPFC)",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Tenho grande dificuldade para considerar uma tarefa \u0027finalizada\u0027; sempre acho que mais uma revisão seria necessária.",
                          "domain":  "dim4",
                          "domainLabel":  "Dúvida Compulsiva e Procrastinação Paralisante (Frost / dlPFC)",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Fico tão paralisado pelo medo de fazer a escolha errada que acabo adiando decisões simples do cotidiano.",
                          "domain":  "dim4",
                          "domainLabel":  "Dúvida Compulsiva e Procrastinação Paralisante (Frost / dlPFC)",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  34,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  51,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  66,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  80,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "EIU_AP",
        "code":  "T-34",
        "shortTitle":  "EIU-AP (Intolerância à Incerteza e...)",
        "fullTitle":  "Escala de Intolerância à Incerteza e Ansiedade Preditiva (EIU-AP / T-34)",
        "cardDescription":  "16 itens (4 dim.). Incerteza Inibitória e Paralisia de Ação, Incerteza Prospectiva e Hiperplanejamento, Aversão....",
        "category":  "Ansiedade \u0026 Estresse",
        "icon":  "activity",
        "accentColor":  "amber",
        "protocolPrefix":  "DM-EST-",
        "instruction":  "Aviso de Rigor e Privacidade Científica: Este instrumento psicoeducativo baseia-se na formulação clínica da Intolerance of Uncertainty Scale (IUS-12, Carleton et al., 2007; Dugas et al., 2004) e nos modelos neurobiológicos de Processamento Preditivo (Friston, Clark). O teste a...",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Discordo Totalmente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Discordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Neutro / Às Vezes",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Concordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Concordo Totalmente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "dim1",
                              "label":  "Incerteza Inibitória e Paralisia de Ação",
                              "desc":  "Avalia o bloqueio executivo e a paralisia decisória diante de cenários abertos ou ambíguos.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "dim2",
                              "label":  "Incerteza Prospectiva e Hiperplanejamento",
                              "desc":  "Avalia a necessidade compulsiva de prever o futuro, fazer checagens repetitivas e criar planos redundantes.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "dim3",
                              "label":  "Aversão Afetiva e Catastrofização da Dúvida",
                              "desc":  "Avalia a tendência da amígdala a decodificar o desconhecido imediatamente como ameaça ou catástrofe.",
                              "color":  "bg-amber-600"
                          },
                          {
                              "id":  "dim4",
                              "label":  "Reatividade Interoceptiva e Sobrecarga Somática",
                              "desc":  "Avalia a resposta visceral da ínsula anterior (taquicardia, aperto gástrico, tensão muscular) disparada pela ambiguidade.",
                              "color":  "bg-rose-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "A dúvida ou a falta de garantia absoluta me paralisa na hora de tomar decisões simples do dia a dia.",
                          "domain":  "dim1",
                          "domainLabel":  "Incerteza Inibitória e Paralisia de Ação",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Quando não tenho total certeza sobre o resultado de uma tarefa, costumo adiar seu início indefinidamente (procrastinação).",
                          "domain":  "dim1",
                          "domainLabel":  "Incerteza Inibitória e Paralisia de Ação",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "A menor ambiguidade no trabalho ou nos relacionamentos me faz duvidar das minhas capacidades e hesitar em agir.",
                          "domain":  "dim1",
                          "domainLabel":  "Incerteza Inibitória e Paralisia de Ação",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Prefiro perder uma oportunidade boa a correr o risco de enfrentar um desfecho que não consigo antecipar com clareza.",
                          "domain":  "dim1",
                          "domainLabel":  "Incerteza Inibitória e Paralisia de Ação",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Sinto uma necessidade imperiosa de prever com antecedência exata cada passo do que vai acontecer no meu dia.",
                          "domain":  "dim2",
                          "domainLabel":  "Incerteza Prospectiva e Hiperplanejamento",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Gasto tempo excessivo checando informações, mensagens ou avaliações na internet antes de tomar decisões simples.",
                          "domain":  "dim2",
                          "domainLabel":  "Incerteza Prospectiva e Hiperplanejamento",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Costumo criar mentalmente dezenas de cenários de contingência para me prevenir contra qualquer imprevisto.",
                          "domain":  "dim2",
                          "domainLabel":  "Incerteza Prospectiva e Hiperplanejamento",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Busco com frequência a aprovação ou a confirmação de outras pessoas para me certificar de que estou no caminho certo.",
                          "domain":  "dim2",
                          "domainLabel":  "Incerteza Prospectiva e Hiperplanejamento",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Quando não sei o desfecho de algo, minha mente automaticamente presume o pior cenário possível.",
                          "domain":  "dim3",
                          "domainLabel":  "Aversão Afetiva e Catastrofização da Dúvida",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "A frase \u0027precisamos conversar amanhã\u0027 ou a espera por um exame me gera uma angústia psíquica insuportável.",
                          "domain":  "dim3",
                          "domainLabel":  "Aversão Afetiva e Catastrofização da Dúvida",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Acho injusto que a vida seja tão imprevisível; sinto que imprevistos destroem minha paz interior.",
                          "domain":  "dim3",
                          "domainLabel":  "Aversão Afetiva e Catastrofização da Dúvida",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Considero que não ter controle total sobre uma situação equivale a estar em perigo real.",
                          "domain":  "dim3",
                          "domainLabel":  "Aversão Afetiva e Catastrofização da Dúvida",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Sinto sintomas físicos intensos (nó no estômago, taquicardia ou aperto no peito) diante de pendências sem resposta imediata.",
                          "domain":  "dim4",
                          "domainLabel":  "Reatividade Interoceptiva e Sobrecarga Somática",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Perco o sono com facilidade quando há alguma decisão aberta ou questão não resolvida na minha vida.",
                          "domain":  "dim4",
                          "domainLabel":  "Reatividade Interoceptiva e Sobrecarga Somática",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Fico agitado(a) e com tensão muscular contínua no pescoço ou mandíbula quando espero por respostas de outras pessoas.",
                          "domain":  "dim4",
                          "domainLabel":  "Reatividade Interoceptiva e Sobrecarga Somática",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Sinto uma exaustão corporal profunda após períodos em que precisei lidar com imprevistos ou mudanças de planos.",
                          "domain":  "dim4",
                          "domainLabel":  "Reatividade Interoceptiva e Sobrecarga Somática",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  34,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  51,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  66,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  80,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "EGEAC",
        "code":  "T-33",
        "shortTitle":  "EGEAC (Granularidade Emocional e...)",
        "fullTitle":  "Escala de Granularidade Emocional e Alexitimia Clínica (EGEAC / T-33)",
        "cardDescription":  "16 itens (4 dim.). Identificação de Sentimentos e Diferenciação Somática (DIF), Dificuldade em Descrever e Nome....",
        "category":  "Regulação Emocional",
        "icon":  "compass",
        "accentColor":  "teal",
        "protocolPrefix":  "DM-REG-",
        "instruction":  "Este instrumento psicométrico avalia o perfil de leitura e diferenciação afetiva interna, a capacidade de identificar e nomear sentimentos (granularidade emocional), o grau de orientação pragmática externa (pensamento operatório) e a propensão à somatização somatossensorial, c...",
        "options":  [
                        {
                            "value":  0,
                            "label":  "Raramente / Discordo",
                            "desc":  ""
                        },
                        {
                            "value":  1,
                            "label":  "Às vezes",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Frequentemente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Quase sempre",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "dim1",
                              "label":  "Identificação de Sentimentos e Diferenciação Somática (DIF)",
                              "desc":  "Avalia a capacidade de distinguir sensações corporais fisiológicas de estados afetivos internos.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "dim2",
                              "label":  "Dificuldade em Descrever e Nomear Sentimentos (DDF)",
                              "desc":  "Avalia a facilidade de colocar os afetos em palavras e comunicá-los a outras pessoas.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "dim3",
                              "label":  "Pensamento Orientado Externamente e Cognição Operatória (POE)",
                              "desc":  "Avalia o foco excessivo no mundo factual e instrumental em detrimento da vida reflexiva interna.",
                              "color":  "bg-amber-600"
                          },
                          {
                              "id":  "dim4",
                              "label":  "Déficit de Granularidade e Diferenciação Afetiva (DGA)",
                              "desc":  "Avalia a carência de vocabulário e conceitos emocionais ricos para categorizar estados corporais complexos.",
                              "color":  "bg-rose-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "1 Quando sinto desconfortos físicos (como aperto no peito, nó na garganta ou queimação gástrica), fico em dúvida se é uma reação física ou uma emoção.",
                          "domain":  "dim1",
                          "domainLabel":  "Identificação de Sentimentos e Diferenciação Somática (DIF)",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "2 Frequentemente percebo agitação ou mal-estar no meu corpo, mas não consigo dizer qual emoção específica estou sentindo.",
                          "domain":  "dim1",
                          "domainLabel":  "Identificação de Sentimentos e Diferenciação Somática (DIF)",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "3 Tenho sintomas ou dores físicas que aparecem em momentos de estresse, mas que os exames médicos normais não explicam.",
                          "domain":  "dim1",
                          "domainLabel":  "Identificação de Sentimentos e Diferenciação Somática (DIF)",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "4 Quando me sinto angustiado ou incomodado, não sei discernir se é raiva, tristeza, medo ou cansaço: parece um bloco único e indistinto.",
                          "domain":  "dim1",
                          "domainLabel":  "Identificação de Sentimentos e Diferenciação Somática (DIF)",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "5 Acho extremamente desafiador encontrar as palavras exatas para descrever o que sinto a um amigo, parceiro(a) ou terapeuta.",
                          "domain":  "dim2",
                          "domainLabel":  "Dificuldade em Descrever e Nomear Sentimentos (DDF)",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "6 Pessoas próximas já me cobraram por não expressar verbalmente minhas emoções ou por parecer distante e inacessível.",
                          "domain":  "dim2",
                          "domainLabel":  "Dificuldade em Descrever e Nomear Sentimentos (DDF)",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "7 Quando me perguntam \u0027Como você está?\u0027, prefiro resumir dizendo \u0027bem\u0027 ou \u0027normal\u0027, porque detalhar o que sinto soa artificial ou confuso.",
                          "domain":  "dim2",
                          "domainLabel":  "Dificuldade em Descrever e Nomear Sentimentos (DDF)",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "8 Sinto que existe um muro invisível separando o que acontece dentro do meu organismo das palavras que saem pela minha voz.",
                          "domain":  "dim2",
                          "domainLabel":  "Dificuldade em Descrever e Nomear Sentimentos (DDF)",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "9 Prefiro me concentrar em resolver problemas práticos e executar tarefas do que gastar tempo analisando meus sentimentos.",
                          "domain":  "dim3",
                          "domainLabel":  "Pensamento Orientado Externamente e Cognição Operatória (POE)",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Tenho pouca paciência para filmes, livros ou conversas que giram em torno de dramas psicológicos ou dilemas sentimentais subjetivos.",
                          "domain":  "dim3",
                          "domainLabel":  "Pensamento Orientado Externamente e Cognição Operatória (POE)",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Raramente me pego devaneando, fantasiando ou imaginando cenários hipotéticos; meu pensamento costuma ser estritamente funcional e objetivo.",
                          "domain":  "dim3",
                          "domainLabel":  "Pensamento Orientado Externamente e Cognição Operatória (POE)",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Em situações de atrito relacional, busco focar nos fatos lógicos concretos e costumo achar que a reação emocional dos outros é exagerada ou irracional.",
                          "domain":  "dim3",
                          "domainLabel":  "Pensamento Orientado Externamente e Cognição Operatória (POE)",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Para mim, palavras como \u0027mágoa\u0027, \u0027ressentimento\u0027, \u0027desencanto\u0027 e \u0027frustração\u0027 parecem significar basicamente a mesma coisa sem grande diferença prática.",
                          "domain":  "dim4",
                          "domainLabel":  "Déficit de Granularidade e Diferenciação Afetiva (DGA)",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Acho difícil saber exatamente o que causou meu mal-estar; só percebo que meu corpo \u0027travou\u0027 ou começou a doer horas depois do acontecimento.",
                          "domain":  "dim4",
                          "domainLabel":  "Déficit de Granularidade e Diferenciação Afetiva (DGA)",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Sinto que meu repertório de emoções diárias é restrito a poucos estados básicos: cansado, estressado, calmo ou irritado.",
                          "domain":  "dim4",
                          "domainLabel":  "Déficit de Granularidade e Diferenciação Afetiva (DGA)",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Quando algo dá errado, demoro para identificar se estou triste ou magoado, percebendo a reação quase exclusivamente como tensão física nos ombros ou cabeça.",
                          "domain":  "dim4",
                          "domainLabel":  "Déficit de Granularidade e Diferenciação Afetiva (DGA)",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  13,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  26,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  37,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  48,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "ISMRA",
        "code":  "T-32",
        "shortTitle":  "ISMRA (Sobrecarga Mental e Resídu...)",
        "fullTitle":  "Inventário de Sobrecarga Mental e Resíduo Atencional (ISMRA / T-32)",
        "cardDescription":  "16 itens (4 dim.). Resíduo Atencional e Fragmentação de Foco, Tensão de Zeigarnik e Intrusão de Pendências, Esg....",
        "category":  "Cognição \u0026 Funções Executivas",
        "icon":  "cpu",
        "accentColor":  "indigo",
        "protocolPrefix":  "DM-COG-",
        "instruction":  "Fundamentação Neuropsicológica: Este instrumento avalia o grau de esgotamento da memória de trabalho decorrente de tarefas não finalizadas (o clássico Efeito Zeigarnik ) e o Resíduo de Atenção (Sophie Leroy, 2009) provocado pela troca frequente de tarefas no córtex pré-frontal...",
        "options":  [
                        {
                            "value":  0,
                            "label":  "Quase nunca",
                            "desc":  ""
                        },
                        {
                            "value":  1,
                            "label":  "Às vezes",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Frequentemente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Quase sempre",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "dim1",
                              "label":  "Resíduo Atencional e Fragmentação de Foco",
                              "desc":  "Mede o grau em que tarefas anteriores continuam consumindo recursos atencionais na atividade presente.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "dim2",
                              "label":  "Tensão de Zeigarnik e Intrusão de Pendências",
                              "desc":  "Avalia a frequência com que metas não finalizadas invadem a consciência em momentos inadequados.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "dim3",
                              "label":  "Esgotamento da Memória de Trabalho e Sobrecarga Cognitiva",
                              "desc":  "Mensura a saturação da capacidade de processamento mental de curto prazo e a fadiga pré-frontal.",
                              "color":  "bg-amber-600"
                          },
                          {
                              "id":  "dim4",
                              "label":  "Dificuldade de Desconexão e Fechamento Psíquico",
                              "desc":  "Avalia a capacidade de desengajar os circuitos executivos após o expediente e permitir a recuperação neural.",
                              "color":  "bg-rose-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Ao alternar entre duas atividades de trabalho, sinto que minha mente permanece presa nos detalhes da tarefa anterior.",
                          "domain":  "dim1",
                          "domainLabel":  "Resíduo Atencional e Fragmentação de Foco",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Tenho dificuldade para me aprofundar em um texto ou projeto porque pequenos lembretes de outras obrigações interrompem minha concentração.",
                          "domain":  "dim1",
                          "domainLabel":  "Resíduo Atencional e Fragmentação de Foco",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Sinto que passo o dia respondendo a notificações ou mensagens avulsas sem conseguir concluir um bloco ininterrupto de foco.",
                          "domain":  "dim1",
                          "domainLabel":  "Resíduo Atencional e Fragmentação de Foco",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "No final de uma jornada de trabalho, sinto um cansaço mental extremo mesmo sem ter realizado grandes esforços físicos.",
                          "domain":  "dim1",
                          "domainLabel":  "Resíduo Atencional e Fragmentação de Foco",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Tarefas que deixei inacabadas voltam repetidamente à minha mente de forma involuntária durante momentos de repouso ou lazer.",
                          "domain":  "dim2",
                          "domainLabel":  "Tensão de Zeigarnik e Intrusão de Pendências",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Sinto uma sensação incômoda de urgência ou inquietação interna quando sei que há listas de afazeres acumuladas.",
                          "domain":  "dim2",
                          "domainLabel":  "Tensão de Zeigarnik e Intrusão de Pendências",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Tenho a sensação de que meu cérebro trata qualquer pendência em aberto como uma crise que precisa de resolução imediata.",
                          "domain":  "dim2",
                          "domainLabel":  "Tensão de Zeigarnik e Intrusão de Pendências",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Quando sou interrompido abruptamente em uma tarefa, sinto forte irritabilidade ou extrema dificuldade para redirecionar minha atenção.",
                          "domain":  "dim2",
                          "domainLabel":  "Tensão de Zeigarnik e Intrusão de Pendências",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Esqueço com frequência informações que acabei de ler ou ouvir porque sinto que minha mente já está com a capacidade saturada.",
                          "domain":  "dim3",
                          "domainLabel":  "Esgotamento da Memória de Trabalho e Sobrecarga Cognitiva",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Tenho a impressão de que meu raciocínio está lento, como se houvesse \u0027processos demais rodando em segundo plano\u0027 na minha cabeça.",
                          "domain":  "dim3",
                          "domainLabel":  "Esgotamento da Memória de Trabalho e Sobrecarga Cognitiva",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Tomar decisões cotidianas simples (como escolher o que comer ou que roupa vestir) parece exigir uma energia desproporcional.",
                          "domain":  "dim3",
                          "domainLabel":  "Esgotamento da Memória de Trabalho e Sobrecarga Cognitiva",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Sinto que perco prazos ou esqueço compromissos a menos que anote tudo minuciosamente em lembretes externos.",
                          "domain":  "dim3",
                          "domainLabel":  "Esgotamento da Memória de Trabalho e Sobrecarga Cognitiva",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Ao me deitar para dormir, minha mente começa a repassar conversas, tarefas do dia seguinte e compromissos futuros, atrasando o sono.",
                          "domain":  "dim4",
                          "domainLabel":  "Dificuldade de Desconexão e Fechamento Psíquico",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Sinto culpa ou inquietação quando tento relaxar sem estar produzindo algo tangível.",
                          "domain":  "dim4",
                          "domainLabel":  "Dificuldade de Desconexão e Fechamento Psíquico",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Mesmo em finais de semana ou férias, continuo checando e-mails, grupos de trabalho ou listas de pendências por impulso.",
                          "domain":  "dim4",
                          "domainLabel":  "Dificuldade de Desconexão e Fechamento Psíquico",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Tenho dificuldade para encerrar mentalmente o expediente de trabalho, levando as preocupações profissionais para os momentos em família.",
                          "domain":  "dim4",
                          "domainLabel":  "Dificuldade de Desconexão e Fechamento Psíquico",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  13,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  26,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  37,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  48,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "EDARR",
        "code":  "T-31",
        "shortTitle":  "EDARR (Escala Dimensional de Aned...)",
        "fullTitle":  "Escala Dimensional de Anedonia e Responsividade a Recompensas (EDARR / T-31)",
        "cardDescription":  "16 itens (4 dim.). Anedonia Antecipatória e Avolia Motivacional (\u0027Wanting\u0027 / Striatum), Anedonia Consumatória e....",
        "category":  "Humor \u0026 Existencial",
        "icon":  "sun",
        "accentColor":  "emerald",
        "protocolPrefix":  "DM-HUM-",
        "instruction":  "Esta escala autoaplicável avalia o grau de embotamento hedônico, a sensibilidade da circuitaria de recompensa e o impacto de frustrações crônicas na motivação. O instrumento discrimina a perda de desejo antecipatório ( Wanting / Dopamina ) da perda de prazer no momento da expe...",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Discordo Totalmente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Discordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Concordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Concordo Totalmente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "dim1",
                              "label":  "Anedonia Antecipatória e Avolia Motivacional (\u0027Wanting\u0027 / Striatum)",
                              "desc":  "Avalia a capacidade de projetar prazer futuro, o entusiasmo antecipatório e a disposição energética para iniciar ações gratificantes.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "dim2",
                              "label":  "Anedonia Consumatória e Embotamento Hedônico (\u0027Liking\u0027 / Opioides)",
                              "desc":  "Avalia a capacidade de saborear o momento presente e registrar deleite sensorial ou afetivo durante a realização da atividade.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "dim3",
                              "label":  "Hipersensibilidade Habenular à Frustração (Epitálamo \u0026 LHb)",
                              "desc":  "Mapeia a hiper-reatividade do centro antirrecompensa do cérebro, a aversão ao esforço e a tendência ao desânimo imediato após pequenos imprevistos.",
                              "color":  "bg-amber-600"
                          },
                          {
                              "id":  "dim4",
                              "label":  "Responsividade Social e Conexão Afetiva (Ocitocina \u0026 Vínculo)",
                              "desc":  "Investiga o isolamento comportamental, o embotamento da empatia hedônica e a perda do prazer em trocas interpessoais.",
                              "color":  "bg-rose-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Item 01 Quando penso em planos futuros ou finais de semana, tenho dificuldade em sentir empolgação ou expectativa positiva.",
                          "domain":  "dim1",
                          "domainLabel":  "Anedonia Antecipatória e Avolia Motivacional (\u0027Wanting\u0027 / Striatum)",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Item 02 Mesmo sabendo que uma atividade me faria bem, sinto que não vale a pena o esforço físico ou mental de sair de casa para fazê-la.",
                          "domain":  "dim1",
                          "domainLabel":  "Anedonia Antecipatória e Avolia Motivacional (\u0027Wanting\u0027 / Striatum)",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Item 03 Perdi o hábito de criar metas ou projetos pessoais porque uma voz interna me diz antecipadamente: \u0027nada disso vai adiantar\u0027.",
                          "domain":  "dim1",
                          "domainLabel":  "Anedonia Antecipatória e Avolia Motivacional (\u0027Wanting\u0027 / Striatum)",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Item 04 Preciso de um esforço de vontade desmedido para iniciar tarefas recreativas que antes começavam de forma espontânea e natural.",
                          "domain":  "dim1",
                          "domainLabel":  "Anedonia Antecipatória e Avolia Motivacional (\u0027Wanting\u0027 / Striatum)",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Item 05 Ao comer uma refeição saborosa ou minha comida favorita, percebo que ela tem gosto neutro ou sem graça em comparação ao passado.",
                          "domain":  "dim2",
                          "domainLabel":  "Anedonia Consumatória e Embotamento Hedônico (\u0027Liking\u0027 / Opioides)",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Item 06 Quando escuto músicas que costumavam me emocionar profundamente, sinto-as apenas como um barulho distante e sem impacto emocional.",
                          "domain":  "dim2",
                          "domainLabel":  "Anedonia Consumatória e Embotamento Hedônico (\u0027Liking\u0027 / Opioides)",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Item 07 Raramente consigo me sentir relaxado(a) e pleno(a) desfrutando de momentos de lazer; é como se houvesse uma névoa anestesiante contínua.",
                          "domain":  "dim2",
                          "domainLabel":  "Anedonia Consumatória e Embotamento Hedônico (\u0027Liking\u0027 / Opioides)",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Item 08 Mesmo quando uma situação engraçada acontece ao meu redor, sinto que meu riso é mecânico e não vem de dentro.",
                          "domain":  "dim2",
                          "domainLabel":  "Anedonia Consumatória e Embotamento Hedônico (\u0027Liking\u0027 / Opioides)",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Item 09 Basta um pequeno imprevisto ou contratempo para que eu desista totalmente de um plano e queira me isolar no quarto.",
                          "domain":  "dim3",
                          "domainLabel":  "Hipersensibilidade Habenular à Frustração (Epitálamo \u0026 LHb)",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Item 10 A sensação de desapontamento quando algo sai errado me parece física e desproporcionalmente dolorosa, drenando minha energia por dias.",
                          "domain":  "dim3",
                          "domainLabel":  "Hipersensibilidade Habenular à Frustração (Epitálamo \u0026 LHb)",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Item 11 Costumo superdimensionar a dificuldade de qualquer ação produtiva, antecipando que o cansaço superará de longe o ganho obtido.",
                          "domain":  "dim3",
                          "domainLabel":  "Hipersensibilidade Habenular à Frustração (Epitálamo \u0026 LHb)",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Item 12 Sinto que acumulei tantas decepções nos últimos meses que meu cérebro simplesmente \u0027desistiu\u0027 de tentar novas iniciativas.",
                          "domain":  "dim3",
                          "domainLabel":  "Hipersensibilidade Habenular à Frustração (Epitálamo \u0026 LHb)",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Item 13 Conversar com amigos ou familiares parece um fardo exaustivo, e prefiro inventar desculpas para permanecer sozinho(a).",
                          "domain":  "dim4",
                          "domainLabel":  "Responsividade Social e Conexão Afetiva (Ocitocina \u0026 Vínculo)",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Item 14 Tenho dificuldade em me alegrar com as boas notícias e vitórias das pessoas queridas ao meu redor, experimentando um distanciamento frio.",
                          "domain":  "dim4",
                          "domainLabel":  "Responsividade Social e Conexão Afetiva (Ocitocina \u0026 Vínculo)",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Item 15 Demonstrações de afeto físico (abraços, carinhos) não produzem o conforto acolhedor que outrora proporcionavam.",
                          "domain":  "dim4",
                          "domainLabel":  "Responsividade Social e Conexão Afetiva (Ocitocina \u0026 Vínculo)",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Item 16 Sinto que estou me tornando gradativamente invisível e distante dos círculos sociais aos quais pertencia, sem motivação para reverter isso.",
                          "domain":  "dim4",
                          "domainLabel":  "Responsividade Social e Conexão Afetiva (Ocitocina \u0026 Vínculo)",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  29,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  42,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  53,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  64,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "EDA_AD",
        "code":  "T-30",
        "shortTitle":  "EDA-AD (Desamparo Aprendido e Agên...)",
        "fullTitle":  "Escala de Desamparo Aprendido e Agência Dopaminérgica (EDA-AD / T-30)",
        "cardDescription":  "16 itens. Escala clínica do acervo de testes espelhada para aplicação trancada.",
        "category":  "Humor \u0026 Existencial",
        "icon":  "sun",
        "accentColor":  "emerald",
        "protocolPrefix":  "DM-HUM-",
        "instruction":  "Fundamentação Teórica e Objetivo: Elaborada com base nas pesquisas sobre o desamparo aprendido (Maier \u0026 Seligman, 2016), no construto de Autoeficácia de Albert Bandura e nas neurociências da motivação dopaminérgica (Schultz; Panksepp), esta escala investiga a vulnerabilidade à...",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Discordo Totalmente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Discordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Concordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Concordo Totalmente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
    
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Item 01 Quando enfrento um revés difícil, sinto de imediato que qualquer iniciativa minha para consertar a situação será inútil.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Item 02 Tenho a sensação frequente de que os rumos da minha vida são determinados por forças externas e que não tenho voz ativa.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Item 03 Diante de problemas acumulados, minha reação primária é me paralisar e esperar que a tempestade passe sozinha, sem agir.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Item 04 Quando algo dá errado, penso imediatamente que a culpa é um defeito irreparável meu e que as coisas nunca vão mudar.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Item 05 Sinto extrema dificuldade para \u0027dar a partida\u0027 em tarefas importantes, como se faltasse combustível biológico para o primeiro passo.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Item 06 A perspectiva de alcançar metas futuras raramente me gera entusiasmo ou motivação no momento presente.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Item 07 Mesmo tarefas corriqueiras (organizar uma mesa, responder um recado) parecem exigir um esforço físico e mental exaustivo.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Item 08 Percebo que perdi o interesse e a curiosidade por atividades que antes me mobilizavam com entusiasmo natural.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Item 09 Acredito que o êxito das outras pessoas decorre de pura sorte, e que meu esforço pessoal pouco altera minha realidade.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Item 10 Quando consigo alcançar um bom resultado, acho que foi mero acaso e tenho extrema dificuldade em reconhecer meu mérito.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Item 11 Sinto-me desamparado(a) e à mercê do humor ou das decisões arbitrárias de figuras de autoridade ao meu redor.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Item 12 Costumo abandonar planos na primeira barreira ou negativa, convencido(a) de que insistir seria pura perda de tempo.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Item 13 Mesmo quando estou desanimado(a), consigo quebrar um problema grande em uma micro-tarefa de 2 minutos e iniciar por ela.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Item 14 Acredito que, mesmo sob adversidades severas, sempre conservo a liberdade de escolher a minha atitude interior e meu próximo passo.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Item 15 Após um fracasso pontual, consigo analisar o que esteve sob meu controle e recalibrar minha estratégia em vez de desistir de tudo.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Item 16 Ao concluir uma tarefa difícil, sinto orgulho e registro conscientemente a sensação de que minha ação fez diferença.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  29,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  42,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  53,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  64,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "ISIDI",
        "code":  "T-29",
        "shortTitle":  "ISIDI (Sensibilidade Interoceptiv...)",
        "fullTitle":  "Inventário de Sensibilidade Interoceptiva e Decisão Intuitiva (ISIDI / T-29)",
        "cardDescription":  "16 itens. Escala clínica do acervo de testes espelhada para aplicação trancada.",
        "category":  "Cognição \u0026 Funções Executivas",
        "icon":  "cpu",
        "accentColor":  "indigo",
        "protocolPrefix":  "DM-COG-",
        "instruction":  "Fundamentação Teórica e Objetivo: Desenvolvido com base na Hipótese dos Marcadores Somáticos de Antonio Damasio, no Multidimensional Assessment of Interoceptive Awareness (MAIA) e nas neurociências da ínsula anterior, este instrumento investiga a sua competência biológica para...",
        "options":  [
                        {
                            "value":  0,
                            "label":  "Quase nunca",
                            "desc":  ""
                        },
                        {
                            "value":  1,
                            "label":  "Raramente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Às vezes",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Frequentemente",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Quase sempre",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
    
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "1 Percebo com facilidade as variações sutis no meu ritmo cardíaco e na respiração quando vivencio situações novas ou desafiadoras.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "2 Noto tensões físicas, nós na garganta ou contrações no estômago antes mesmo de entender conscientemente o que me incomoda.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "3 Consigo identificar com clareza em qual região do meu corpo as diferentes emoções (alegria, raiva, desconfiança, tranquilidade) se manifestam.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "4 Durante o dia, costumo fazer breves pausas para checar como meu corpo se sente por dentro (nível de energia, tensão muscular, conforto visceral).",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "5 Sei diferenciar quando uma sensação física é um aviso sóbrio de prudência ou apenas o medo ansioso de errar.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "6 Reconheço que a minha intuição autêntica traz calma e clareza imediata, enquanto a ansiedade vem acompanhada de urgência e pensamentos catastróficos.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "7 Quando sinto um desconforto diante de uma pessoa ou proposta, consigo observar o sinal sem entrar em pânico ou criar teorias conspiratórias.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "8 Evito tomar decisões cruciais quando percebo que meu corpo está agitado ou sob exaustão, esperando a poeira somática assentar.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "9 Ao ponderar alternativas, presto atenção em qual delas gera sensação de expansão/alívio e qual gera aperto/náusea no peito ou abdômen.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Costumo confiar no meu \u0027frio na barriga\u0027 como um dado relevante da realidade, unindo essa pista aos dados objetivos conhecidos.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Em escolhas relacionais ou profissionais complexas, a presença de uma sensação de serenidade interior tem peso substancial no meu caminho final.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Quando todos os argumentos lógicos parecem convincentes mas sinto um incômodo visceral inexplicável, prefiro pausar e investigar antes de assinar ou concordar.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Sinto segurança em bancar minhas decisões intuitivas mesmo quando outras pessoas demoram a compreender os motivos do meu posicionamento.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Consigo evitar a paralisia por excesso de análise, agindo com prontidão quando sinto que a conjuntura está madura.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Ao revisitar minha trajetória, percebo que os passos mais assertivos da minha vida foram acompanhados por uma certeza corporal límpida.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Respeito os limites e avisos do meu organismo em vez de me violentar para cumprir metas apenas por orgulho ou pressão externa.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  18,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  35,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  50,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  64,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "ERN_RV",
        "code":  "T-28",
        "shortTitle":  "ERN-RV (Resiliência Neurobiológica...)",
        "fullTitle":  "Escala de Resiliência Neurobiológica e Regulação Vagal (ERN-RV / T-28)",
        "cardDescription":  "16 itens. Escala clínica do acervo de testes espelhada para aplicação trancada.",
        "category":  "Regulação Emocional",
        "icon":  "compass",
        "accentColor":  "teal",
        "protocolPrefix":  "DM-REG-",
        "instruction":  "Esta escala autoaplicável avalia o seu perfil de resiliência e adaptação fisiológica ao estresse, ancorando-se nos princípios da Teoria Polivagal (Stephen Porges), na regulação do Eixo HPA e no modelo de Carga Alostática (Bruce McEwen). Instruções: Avalie com que frequência ca...",
        "options":  [
                        {
                            "value":  0,
                            "label":  "Quase nunca",
                            "desc":  ""
                        },
                        {
                            "value":  1,
                            "label":  "Raramente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Às vezes",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Frequentemente",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Quase sempre",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
    
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "1 Quando passo por um susto ou situação estressante, sinto que minha respiração e batimentos cardíacos voltam ao normal em poucos minutos.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "2 Consigo relaxar a musculatura do corpo (como ombros e mandíbula) e adormecer com serenidade mesmo após dias desgastantes.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "3 Meu corpo mantém digestão estável e ausência de dores viscerais ou tremores mesmo diante de prazos e pressões.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "4 Práticas de respiração lenta ou pequenas pausas conscientes me acalmam prontamente e diminuem minha inquietude interna.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "5 Diante de imprevistos, consigo desacelerar e avaliar diferentes saídas em vez de agir por puro impulso ou irritação.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "6 Reconheço pensamentos negativos ou autocríticos como hipóteses mentais transitórias, sem tomá-los como verdades literais.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "7 Quando uma tentativa ou plano falha, consigo abandonar a abordagem anterior e criar novas soluções sem paralisar pela culpa.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "8 Mantenho a mente focada no essencial e tomo decisões ponderadas mesmo sob cobrança externa ou incerteza.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "9 Acredito firmemente na minha capacidade de aprender novas habilidades e superar obstáculos com dedicação orientada.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Em meio a crises, concentro minha energia exclusivamente naquilo que posso controlar diretamente em vez de me queixar do incontrolável.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Encontro propósito e significado para seguir em frente mesmo quando as circunstâncias externas parecem injustas ou difíceis.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Consigo sustentar metas de longo prazo com disciplina, aceitando os desconfortos inevitáveis da trajetória.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Em dias complicados, consigo expressar vulnerabilidade e pedir apoio a amigos ou familiares sem vergonha tóxica.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Sinto que a presença, o tom de voz e o acolhimento de pessoas queridas me trazem segurança corporal e tranquilidade rápida.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Consigo estabelecer limites firmes nas minhas relações interpessoais sem medo exagerado de desaprovação ou rejeição.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Mantenho empatia, respeito e curiosidade pelas pessoas ao meu redor mesmo quando me sinto sob estresse moderado.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  18,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  35,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  50,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  64,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "PG_13",
        "code":  "",
        "shortTitle":  "PG-13 (Luto Prolongado e Apego Ro...)",
        "fullTitle":  "Inventário de Luto Prolongado e Apego Rompido (PG-13)",
        "cardDescription":  "13 itens. Escala clínica do acervo de testes espelhada para aplicação trancada.",
        "category":  "Relacionamentos \u0026 Apego",
        "icon":  "users",
        "accentColor":  "rose",
        "protocolPrefix":  "DM-REL-",
        "instruction":  "Como responder: Pense na perda mais dolorosa ou vínculo rompido que marcou sua trajetória recente (morte de um ente querido, término de relacionamento longo ou separação afetiva profunda). Indique com que frequência você experimentou os seguintes sentimentos, pensamentos e rea...",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Quase nunca",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Raramente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Às vezes",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Frequentemente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Quase sempre",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
    
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Sinto uma saudade avassaladora e um anseio doloroso (fissura afetiva) pela presença física de quem partiu.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Pensamentos e imagens da pessoa invadem minha mente de forma involuntária, sequestrando meu foco cotidiano.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Pego-me esperando ouvir os passos, a voz ou a chegada da pessoa, como se a perda ainda não fosse real.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Sinto que uma parte vital da minha própria identidade e da minha alma foi arrancada junto com a perda.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Tenho grande dificuldade em aceitar a irreversibilidade da separação ou do rompimento do vínculo.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Experimento um vazio existencial profundo e a sensação de que a vida perdeu o sentido ou o brilho.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Sinto-me desorientado(a) quanto ao meu futuro ou sem clareza sobre quem eu sou sem aquela convivência.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Evito ativamente lugares, conversas, fotos, datas ou objetos que me façam lembrar da pessoa ou do ocorrido.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Sinto amargura, mágoa crônica ou uma revolta intensa contra a vida ou circunstâncias relacionadas à perda.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Ao lembrar da ausência, sinto sintomas corporais intensos (nó na garganta, opressão torácica, palpitações ou fadiga extrema).",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Sinto-me emocionalmente anestesiado(a) ou com grande dificuldade de experimentar alegria genuína com outras pessoas.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Tenho dificuldade para confiar plenamente ou me conectar afetivamente com amigos, familiares ou novos círculos.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "A saudade e o sofrimento da ausência prejudicam seriamente meu trabalho, meus cuidados pessoais e meu dia a dia.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  28,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  42,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  54,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  65,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "TRAUMA_COMPLEXO_CPTSD",
        "code":  "",
        "shortTitle":  "Escala de Sintomas de Trauma Complexo e Di...",
        "fullTitle":  "Escala de Sintomas de Trauma Complexo e Dissociação (CPTSD / ITQ)",
        "cardDescription":  "15 itens. Escala clínica do acervo de testes espelhada para aplicação trancada.",
        "category":  "Trauma \u0026 Esquemas",
        "icon":  "shield-alert",
        "accentColor":  "purple",
        "protocolPrefix":  "DM-TRM-",
        "instruction":  "Diretrizes de Preenchimento: Pense em como você tem se sentido e funcionado nas últimas semanas e meses, especialmente considerando situações de estresse, conflitos ou memórias difíceis de sua história. Avalie cada afirmação selecionando o grau de frequência de 0 a 4. Este ins...",
        "options":  [
                        {
                            "value":  0,
                            "label":  "Nunca",
                            "desc":  ""
                        },
                        {
                            "value":  1,
                            "label":  "Raro",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Às vezes",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Frequente",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Quase Sempre",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
    
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Memórias angustiantes, imagens mentais ou sensações físicas do passado invadem sua mente de forma repentina e incontrolável?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Você faz esforços intensos para evitar pensamentos, sentimentos, pessoas ou lugares que façam lembrar situações traumáticas ou dolorosas?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Você se sente constantemente em estado de alerta máximo ou com sobressaltos exagerados a ruídos e aproximações repentinas?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Quando sob pressão, você experimenta acessos de raiva repentinos ou, alternativamente, entra em paralisia e anestesia afetiva total?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Você tem dificuldade persistente em acalmar seu corpo e retornar ao equilíbrio fisiológico após sofrer uma chateação?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Carrega uma sensação profunda e crônica de ser uma pessoa \"defeituosa\", menor, fracassada ou indigna em comparação aos outros?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Sente vergonha tóxica e culpa difusa em relação a coisas que você não pôde controlar ou sobre a sua própria vulnerabilidade?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Tem extrema dificuldade em sentir proximidade emocional verdadeira ou confiar que as pessoas não irão trair ou machucar você?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Costuma se afastar ou cortar laços interpessoais preventivamente para evitar a dor de uma potencial rejeição futura?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Experimenta episódios de desconexão da realidade (desrealização) ou sente como se seu corpo e sua mente estivessem separados (despersonalização)?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Sente como se estivesse vivendo em \"piloto automático\", assistindo à própria vida de fora, especialmente sob conflitos?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Esses sintomas interferem significativamente na sua rotina de trabalho, nos estudos, na vida amorosa ou na capacidade de descansar?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Você tem a sensação de que perdeu o contato com quem você realmente é, como se sua identidade estivesse fragmentada em partes conflitantes?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Experimenta sintomas somáticos inexplicáveis quando sob tensão (dores corporais difusas, enxaquecas, distúrbios gástricos ou aperto torácico)?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Sente uma exaustão existencial crônica, como se a sua energia vital fosse drenada pelo simples ato de tentar manter o controle do dia a dia?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  17,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  33,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  47,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  60,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "RIGOR_EPISTE_AVANCA",
        "code":  "T-25",
        "shortTitle":  "Escala de Rigor Epistêmico e Dedução Avanç...",
        "fullTitle":  "Escala de Rigor Epistêmico e Dedução Avançada (EREDA — T-25)",
        "cardDescription":  "15 itens. Escala clínica do acervo de testes espelhada para aplicação trancada.",
        "category":  "Metacognição \u0026 Lógica",
        "icon":  "brain",
        "accentColor":  "blue",
        "protocolPrefix":  "DM-MET-",
        "instruction":  "Objetivo Clínico-Epistêmico: Esta escala autoaplicável avalia o seu grau de sofisticação lógica, controle inibitório e flexibilidade cognitiva diante de problemas formais complexos. O instrumento mensura três domínios avançados: (1) Domínio dos Quantificadores Universais e Exi...",
        "options":  [
                        {
                            "value":  0,
                            "label":  "Discordo Totalmente",
                            "desc":  ""
                        },
                        {
                            "value":  1,
                            "label":  "Discordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Neutro / Às vezes",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Concordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Concordo Totalmente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
    
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Quando uma experiência importante falha, consigo reconhecer que se trata de um evento existencial isolado (∃ x ), sem transformar isso em uma regra universal punitiva de que \"tudo sempre dará errado\" (∀ x ).",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Percebo de imediato que refutar a afirmação universal \"todos os membros de um grupo têm a mesma intenção\" requer encontrar apenas um único contraexemplo real, e não provar que nenhum deles tem tal intenção.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Ao debater assuntos controversos, distingo com precisão a diferença entre \"alguns dados indicam um padrão\" e \"o padrão se aplica universalmente a todos os casos observados\".",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Se uma pessoa expressa um descontentamento específico sobre uma atitude minha, consigo delimitar a crítica àquele predicado pontual sem concluir que a relação inteira foi condenada.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Tenho clareza lógica de que a negação de \"nenhuma pessoa me compreende\" (¬∀ x ¬ C ( x )) é simplesmente \"existe alguém que me compreende\" (∃ x C ( x )), desarmando sentimentos de solidão absoluta.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Mesmo quando um cenário negativo é teoricamente possível (◇ Risco ), consigo evitar o impulso ansioso de reagir emocionalmente como se ele fosse inevitável ou necessário (□ Risco ).",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Consigo conceber mentalmente realidades alternativas (mundos possíveis contrafactuais) para avaliar com lucidez se minhas escolhas passadas foram razoáveis com as informações que eu dispunha na época.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Diferencio claramente obrigações lógicas fundamentais (como o Princípio de Não-Contradição) de convenções sociais contingentes que poderiam ser diferentes em outras culturas ou contextos.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Em momentos de incerteza sobre o futuro, aceito com serenidade a presença de variáveis contingentes fora do meu controle, sem exigir que tudo seja matematicamente determinado a priori.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Identifico rapidamente quando um argumento retórico tenta me forçar a aceitar uma suposição arbitrária como se ela fosse uma verdade logicamente necessária e imutável.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Consigo subir para a metalinguagem (observar o fato de estar tendo um pensamento) em vez de me fundir imediatamente ao conteúdo do pensamento e tomá-lo como fato objetivo no mundo.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Percebo a armadilha de paradoxos autorreferenciais como \"eu não confio em ninguém, inclusive nesta própria afirmação\" e sei que tentar resolver isso no mesmo nível linguístico só gera obsessão mental.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Reconheço que a incompletude formal provada por Kurt Gödel se aplica à vida humana: nem todas as verdades sobre quem eu sou ou para onde devo ir podem ser provadas antecipadamente por fórmulas mentais fechadas.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Abandonei a ilusão de perfeccionismo absoluto: sei que exigir de mim mesmo respostas infalíveis para todos os imprevistos da existência é violar os limites matemáticos e biológicos da própria razão.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Diante de dilemas profundos e sem resposta pronta, consigo agir com base nos meus valores essenciais em vez de me paralisar em ruminações circulares em busca de uma certeza impossível.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  17,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  33,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  47,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  60,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "VALIDACAO_PROPOSICIONAL",
        "code":  "",
        "shortTitle":  "Inventário de Validação Proposicional e Ra...",
        "fullTitle":  "Inventário de Validação Proposicional e Raciocínio Lógico Básico",
        "cardDescription":  "15 itens. Escala clínica do acervo de testes espelhada para aplicação trancada.",
        "category":  "Relacionamentos \u0026 Apego",
        "icon":  "users",
        "accentColor":  "rose",
        "protocolPrefix":  "DM-REL-",
        "instruction":  "Orientações: Responda às 15 questões abaixo pensando em como você tipicamente analisa informações, argumentos e decisões na sua rotina pessoal e profissional. Este teste é 100% privado : os dados são processados localmente no seu navegador e não são transmitidos a servidores e...",
        "options":  [
                        {
                            "value":  0,
                            "label":  "Raras vezes",
                            "desc":  ""
                        },
                        {
                            "value":  1,
                            "label":  "Ocasionalmente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Às vezes",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Frequentemente",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Quase Sempre",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
    
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Quando debato ou analiso um tema, garanto que termos fundamentais mantenham o mesmo significado do início ao fim, evitando trocar de sentido no meio da conversa (Princípio de Identidade).",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Compreendo com facilidade a diferença entre uma conjunção (\"E\") e uma disjunção (\"OU\"): se um resultado exige duas condições simultâneas, sei que a falta de uma invalida o todo.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Consigo separar a intensidade emocional (medo, empolgação, raiva) da validade objetiva dos argumentos que estou avaliando.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Percebo rapidamente quando sustento duas convicções mutuamente contraditórias e busco solucionar a incoerência em vez de usar desculpas (Princípio de Não-Contradição).",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Em uma condicional \"Se A, então B\", compreendo que o fato de B acontecer não prova obrigatoriamente que A ocorreu (evito a falácia de afirmação do consequente).",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Evito o pensamento dicotômico de \"tudo ou nada\" (ex: \"se não for perfeito, é um desastre\"), reconhecendo que a maioria das situações humanas admite gradações.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Ao analisar sentenças factuais bem definidas, reconheço que uma proposição ou é verdadeira ou é falsa, sem criar subterfúgios para escapar da realidade (Princípio do Terceiro Excluído).",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Reconheço que \"Se chover, a rua molha\" não autoriza concluir que \"Se não chover, a rua estará seca\" (evito a falácia da negação do antecedente).",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Quando alguém ataca a pessoa ou o caráter de quem fala em vez de rebater o argumento (falácia ad hominem), percebo a fraqueza lógica da réplica.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Consigo identificar prontamente a falácia do \"espantalho\", quando alguém caricature ou exagera o que eu disse para tentar refutar uma ideia que não defendi.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Em acordos e tomadas de decisão, diferencio claramente uma disjunção exclusiva (\"ou você escolhe A ou B, nunca ambos\") de uma inclusiva (\"A ou B, podendo ser os dois\").",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Evito generalizações apressadas: não tomo um caso isolado ou uma experiência negativa específica como uma lei universal e imutável sobre um grupo ou situação.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Se evidências empíricas sólidas provam que uma premissa minha estava incorreta, reformulo ou abandono a conclusão sem teimosia desnecessária.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Em relacionamentos ou negociações, analiso a estrutura exata das promessas (\"Se você fizer X, farei Y\") antes de assumir culpas ou cobranças indevidas.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Reconheço que sucessão temporal não implica causa: o fato de um evento ocorrer após outro não significa necessariamente que o primeiro causou o segundo.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  17,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  33,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  47,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  60,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "T_23",
        "code":  "T-23",
        "shortTitle":  "T-23 (Dependência de Validação E...)",
        "fullTitle":  "Inventário de Dependência de Validação Externa e Esquema de Aprovação (T-23)",
        "cardDescription":  "15 itens. Escala clínica do acervo de testes espelhada para aplicação trancada.",
        "category":  "Relacionamentos \u0026 Apego",
        "icon":  "users",
        "accentColor":  "rose",
        "protocolPrefix":  "DM-REL-",
        "instruction":  "Leia cada afirmação com atenção e assinale a opção que melhor representa sua experiência habitual.",
        "options":  [
                        {
                            "value":  0,
                            "label":  "Quase Nunca",
                            "desc":  ""
                        },
                        {
                            "value":  1,
                            "label":  "Raramente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Às Vezes",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Frequentemente",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Quase Sempre",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
    
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Quando publico algo nas redes sociais ou envio uma mensagem importante, sinto uma inquietação interna imediata para checar curtidas, comentários ou confirmações de leitura.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Tenho imensa dificuldade em dizer \"não\" a pedidos alheios, mesmo quando estou física ou emocionalmente esgotado(a), temendo causar decepção ou atrito.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Diante de um olhar sério, tom de voz frio ou silêncio inesperado de alguém importante, sinto um aperto físico no peito/estômago e temo ter feito algo errado.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Preciso que figuras de autoridade, colegas ou parceiros verbalizem explicitamente que meu trabalho ou escolhas estão bons para que eu me sinta seguro(a).",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Muitas vezes adapto minhas opiniões, gostos ou postura ao que acredito que o grupo prefere, escondendo o que realmente penso para não ser excluído(a).",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Quando alguém discorda de mim com firmeza ou faz uma crítica pontual, sinto uma vergonha avassaladora, como se meu valor global tivesse sido invalidado.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Uma ausência prolongada de elogios, curtidas ou mensagens me faz presumir silenciosamente que caí em desgraça ou me tornei invisível.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Prefiro assumir tarefas que não são de minha responsabilidade ou tolerar desrespeito sutil a ter que confrontar e correr o risco de não ser querido(a).",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Fico ruminando por horas mensagens monossilábicas (\"ok\", \"tá\", visualizado sem resposta), imaginando se a pessoa está aborrecida comigo.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Minha autoconfiança é montanha-russa: um elogio me traz euforia profunda, mas uma desatenção alheia me afunda em desvalorização imediata.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Sinto que preciso estar constantemente performando utilidade, simpatia, perfeição ou entretenimento para justificar minha presença nos espaços.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Sinto uma culpa dilacerante quando priorizo minhas próprias necessidades ou estabeleço um limite claro com familiares, chefes ou amigos.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Reviso minuciosamente e-mails, conversas gravadas ou posts passados para conferir que imagem passei e me certificar de que soei agradável e admirável.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Escondo meus momentos de cansaço, fracasso ou tristeza profunda sob uma máscara de \"está tudo perfeito\" para que ninguém se afaste ou me ache fraco(a).",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Diante de uma desaprovação explícita, meu primeiro impulso instintivo é me desculpar excessivamente ou me submeter para reaver a afeição do outro a qualquer custo.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  17,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  33,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  47,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  60,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "RSD",
        "code":  "",
        "shortTitle":  "RSD (Disforia Sensível à Rejeiç...)",
        "fullTitle":  "Escala de Disforia Sensível à Rejeição (RSD) e Reatividade Afetiva",
        "cardDescription":  "15 itens. Escala clínica do acervo de testes espelhada para aplicação trancada.",
        "category":  "Relacionamentos \u0026 Apego",
        "icon":  "users",
        "accentColor":  "rose",
        "protocolPrefix":  "DM-REL-",
        "instruction":  "Leia cada afirmação com atenção e assinale a opção que melhor representa sua experiência habitual.",
        "options":  [
                        {
                            "value":  0,
                            "label":  "Nunca",
                            "desc":  ""
                        },
                        {
                            "value":  1,
                            "label":  "Raro",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Às vezes",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Frequente",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Quase Sempre",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
    
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Uma crítica construtiva ou um feedback neutro no trabalho/estudo causa uma sensação imediata de esmagamento ou vergonha profunda?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Quando percebe que alguém pode estar chateado ou distante com você, sente um aperto físico no peito, nó no estômago ou falta de ar?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Você se esforça excessivamente para agradar a todos (people-pleasing) para evitar qualquer risco mínimo de rejeição ou desagrado?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Mensagens de texto não respondidas ou respostas curtas fazem você entrar em espirais de ruminação acreditando que fez algo de errado?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "A intensidade da sua dor emocional diante de um desentendimento interpessoal é tão avassaladora que você a descreve quase como uma dor física insuportável?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Você já deixou de tentar novas oportunidades profissionais, hobbies ou relacionamentos pelo medo paralisante de falhar ou não ser aceito?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Você costuma reexaminar conversas passadas na cabeça, caçando pistas invisíveis de que a outra pessoa possa ter se decepcionado com você?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Momentos de rejeição percebida provocam quedas repentinas de energia, vontade súbita de chorar ou impulsos explosivos de autoagressão verbal?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Você estabelece padrões de perfeccionismo implacáveis para si mesmo para garantir que ninguém encontre falhas para criticar?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Tem dificuldade em diferenciar um desentendimento corriqueiro de uma ruptura definitiva do relacionamento ou amizade?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Diante de desaprovação social, seu humor pode cair instantaneamente de animado e motivado para profundo desespero em questão de segundos?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Você prefere se isolar socialmente quando se sente vulnerável, temendo que qualquer interação resulte em mais rejeição?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Você frequentemente assume que o silêncio, a seriedade ou o cansaço dos outros são causados por raiva ou insatisfação com você?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Sente uma raiva interna intensa ou vergonha tóxica dirigida a si mesmo quando não atinge um padrão de excelência social ou profissional?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Você evita expor suas verdadeiras opiniões, sentimentos ou projetos criativos por medo antecipatório de ser ridicularizado ou julgado?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  17,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  33,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  47,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  60,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "ESCSA",
        "code":  "T-18",
        "shortTitle":  "ESCSA (Satisfação Conjugal e Segu...)",
        "fullTitle":  "Escala de Satisfação Conjugal e Segurança Afetiva (ESCSA / T-18)",
        "cardDescription":  "15 itens (3 dim.). Acolhimento e Responsividade Afetiva, Segurança de Vínculo e Autonomia, Intimidade e Conexão....",
        "category":  "Relacionamentos \u0026 Apego",
        "icon":  "users",
        "accentColor":  "rose",
        "protocolPrefix":  "DM-REL-",
        "instruction":  "Leia cada afirmação com atenção e assinale a opção que melhor representa sua experiência habitual.",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Discordo Totalmente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Discordo",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Neutro / Às vezes",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Concordo",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Concordo Totalmente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "ara",
                              "label":  "Acolhimento e Responsividade Afetiva",
                              "desc":  "Dimensão Acolhimento e Responsividade Afetiva.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "sva",
                              "label":  "Segurança de Vínculo e Autonomia",
                              "desc":  "Dimensão Segurança de Vínculo e Autonomia.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "icb",
                              "label":  "Intimidade e Conexão Biológica",
                              "desc":  "Dimensão Intimidade e Conexão Biológica.",
                              "color":  "bg-amber-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Quando compartilho minhas preocupações ou vulnerabilidades, sinto que meu parceiro(a) realmente escuta e valida meus sentimentos.",
                          "domain":  "ara",
                          "domainLabel":  "Acolhimento e Responsividade Afetiva",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Sinto-me seguro(a) quanto à permanência da nossa relação, sem a necessidade constante de checar se ainda sou amado(a).",
                          "domain":  "sva",
                          "domainLabel":  "Segurança de Vínculo e Autonomia",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "O contato físico espontâneo (abraços, mãos dadas, carinho) é frequente e ajuda a acalmar meus dias estressantes.",
                          "domain":  "icb",
                          "domainLabel":  "Intimidade e Conexão Biológica",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Sei que posso contar com o apoio incondicional do meu parceiro(a) nos momentos de crise de saúde ou sofrimento emocional.",
                          "domain":  "ara",
                          "domainLabel":  "Acolhimento e Responsividade Afetiva",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Não sinto ansiedade desmedida quando meu parceiro(a) passa um tempo distante ou engajado em projetos individuais.",
                          "domain":  "sva",
                          "domainLabel":  "Segurança de Vínculo e Autonomia",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Quando temos desentendimentos ou discussões, conseguimos nos reconectar e conversar com serenidade pouco tempo depois.",
                          "domain":  "icb",
                          "domainLabel":  "Intimidade e Conexão Biológica",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Sinto que sou uma prioridade evidente na vida e na rotina do meu parceiro(a).",
                          "domain":  "ara",
                          "domainLabel":  "Acolhimento e Responsividade Afetiva",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Consigo expressar divergências de opinião com franqueza sem temer retaliação, frieza ou ameaça de término.",
                          "domain":  "sva",
                          "domainLabel":  "Segurança de Vínculo e Autonomia",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Reservamos momentos de qualidade e intimidade a sós na nossa rotina semanal, mantendo o ambiente livre de telas e distrações.",
                          "domain":  "icb",
                          "domainLabel":  "Intimidade e Conexão Biológica",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Sinto que meu parceiro(a) se alegra verdadeiramente com as minhas conquistas profissionais e pessoais.",
                          "domain":  "ara",
                          "domainLabel":  "Acolhimento e Responsividade Afetiva",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Acredito profundamente na lealdade e na integridade ética do compromisso assumido entre nós dois.",
                          "domain":  "sva",
                          "domainLabel":  "Segurança de Vínculo e Autonomia",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Estar na presença do meu parceiro(a) gera uma sensação corporal de repouso, aconchego e tranquilidade fisiológica.",
                          "domain":  "icb",
                          "domainLabel":  "Intimidade e Conexão Biológica",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Nas conversas difíceis, meu parceiro(a) busca entender meu ponto de vista em vez de assumir postura defensiva ou acusatória.",
                          "domain":  "ara",
                          "domainLabel":  "Acolhimento e Responsividade Afetiva",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Sinto que nossa convivência fortalece minha autonomia pessoal em vez de me aprisionar em dependência emocional.",
                          "domain":  "sva",
                          "domainLabel":  "Segurança de Vínculo e Autonomia",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Nosso relacionamento opera como um \u0027porto seguro\u0027 para o qual posso retornar para recarregar as energias da vida.",
                          "domain":  "icb",
                          "domainLabel":  "Intimidade e Conexão Biológica",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  32,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  48,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  62,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  75,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "EFDDE",
        "code":  "T-20",
        "shortTitle":  "EFDDE (Fadiga por Decisão e Deple...)",
        "fullTitle":  "Escala de Fadiga por Decisão e Depleção do Ego (EFDDE / T-20)",
        "cardDescription":  "15 itens (3 dim.). Efv, Icin, Psoe.",
        "category":  "Cognição \u0026 Funções Executivas",
        "icon":  "cpu",
        "accentColor":  "indigo",
        "protocolPrefix":  "DM-COG-",
        "instruction":  "Leia cada afirmação com atenção e assinale a opção que melhor representa sua experiência habitual.",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Nunca / Raro",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Ocasionalmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Frequentemente",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Muito Frequente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Quase Sempre",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "efv",
                              "label":  "Efv",
                              "desc":  "Dimensão Efv.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "icin",
                              "label":  "Icin",
                              "desc":  "Dimensão Icin.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "psoe",
                              "label":  "Psoe",
                              "desc":  "Dimensão Psoe.",
                              "color":  "bg-amber-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Sinto que minha capacidade de ter paciência e autocontrole diminui drasticamente do início da manhã para o fim da tarde.",
                          "domain":  "efv",
                          "domainLabel":  "Efv",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "À noite, cedo com muito mais facilidade a compras desnecessárias, doces calóricos ou pedidos por impulso em aplicativos.",
                          "domain":  "icin",
                          "domainLabel":  "Icin",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Fico irritado(a) ou paralisado(a) quando alguém me pergunta \u0027o que você quer jantar?\u0027 após um dia de trabalho intenso.",
                          "domain":  "psoe",
                          "domainLabel":  "Psoe",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Termino o dia com a mente tão esgotada que até responder mensagens simples de amigos se torna um fardo cognitivo.",
                          "domain":  "efv",
                          "domainLabel":  "Efv",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Costumo perder a calma e ter reações impensadas em conversas difíceis que ocorrem após as 18 horas.",
                          "domain":  "icin",
                          "domainLabel":  "Icin",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Passo muito tempo navegando em catálogos de streaming ou lojas virtuais sem conseguir escolher nada concreto.",
                          "domain":  "psoe",
                          "domainLabel":  "Psoe",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Percebo que decisões que parecem simples pela manhã exigem um esforço desmedido quando adiadas para a noite.",
                          "domain":  "efv",
                          "domainLabel":  "Efv",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Mesmo sabendo que preciso dormir cedo, fico rolando feeds de redes sociais passivamente sem conseguir desligar a tela.",
                          "domain":  "icin",
                          "domainLabel":  "Icin",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Adio decisões importantes de trabalho simplesmente porque me sinto soterrado(a) pela quantidade de caminhos possíveis.",
                          "domain":  "psoe",
                          "domainLabel":  "Psoe",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Ao longo do dia, sinto que minha \u0027força de vontade\u0027 vai se esvaziando como a bateria de um celular.",
                          "domain":  "efv",
                          "domainLabel":  "Efv",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Fico muito mais propenso(a) a quebrar promessas de autocuidado (ir à academia, estudar) no turno da noite.",
                          "domain":  "icin",
                          "domainLabel":  "Icin",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Prefiro que outras pessoas decidam por mim detalhes banais de rotina para que eu não precise pensar.",
                          "domain":  "psoe",
                          "domainLabel":  "Psoe",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Sinto uma fadiga mental profunda mesmo em dias em que não pratiquei nenhum esforço físico pesado.",
                          "domain":  "efv",
                          "domainLabel":  "Efv",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Tomo decisões por cansaço apenas para \u0027livrar-me do assunto\u0027, mesmo sabendo que não escolhi a melhor alternativa.",
                          "domain":  "icin",
                          "domainLabel":  "Icin",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Diante de um formulário ou menu com muitas opções detalhadas, sinto vontade de fechar e desistir.",
                          "domain":  "psoe",
                          "domainLabel":  "Psoe",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  32,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  48,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  62,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  75,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "ISDE_HPA",
        "code":  "T-21",
        "shortTitle":  "ISDE-HPA (Sintomas de Desregulação d...)",
        "fullTitle":  "Inventário de Sintomas de Desregulação do Eixo HPA e Estresse Crônico (ISDE-HPA / T-21)",
        "cardDescription":  "15 itens (3 dim.). Hcf, Hef, Rnc.",
        "category":  "Ansiedade \u0026 Estresse",
        "icon":  "activity",
        "accentColor":  "amber",
        "protocolPrefix":  "DM-EST-",
        "instruction":  "Leia cada afirmação com atenção e assinale a opção que melhor representa sua experiência habitual.",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Nunca / Raro",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Ocasionalmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Frequentemente",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Muito Frequente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Quase Sempre",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "hcf",
                              "label":  "Hcf",
                              "desc":  "Dimensão Hcf.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "hef",
                              "label":  "Hef",
                              "desc":  "Dimensão Hef.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "rnc",
                              "label":  "Rnc",
                              "desc":  "Dimensão Rnc.",
                              "color":  "bg-amber-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Mesmo sentindo cansaço físico intenso, ao me deitar meu cérebro acelera e não consigo \u0027desligar\u0027 o fluxo de pensamentos.",
                          "domain":  "hcf",
                          "domainLabel":  "Hcf",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Acordo pela manhã com a sensação de \u0027bateria zerada\u0027, sentindo que o sono não restaurou minha energia corporal.",
                          "domain":  "hef",
                          "domainLabel":  "Hef",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Experimento episódios de \u0027névoa mental\u0027 (brain fog), com dificuldade de concentração e esquecimento de termos simples durante momentos de pressão.",
                          "domain":  "rnc",
                          "domainLabel":  "Rnc",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Percebo taquicardia sutil, respiração curta ou aperto no peito mesmo em momentos de descanso ou repouso.",
                          "domain":  "hcf",
                          "domainLabel":  "Hcf",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Sinto uma queda drástica e incontrolável de energia no meio da tarde (entre 14h e 16h), precisando recorrer a açúcar ou café.",
                          "domain":  "hef",
                          "domainLabel":  "Hef",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Pequenos imprevistos ou barulhos repentinos no ambiente provocam uma reação de irritação ou sobressalto desproporcional.",
                          "domain":  "rnc",
                          "domainLabel":  "Rnc",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Acordo no meio da madrugada (frequentemente entre 2h e 4h) com o corpo em estado de prontidão e dificuldade para retornar ao sono.",
                          "domain":  "hcf",
                          "domainLabel":  "Hcf",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Sinto um peso físico nos membros e a sensação de que preciso de um esforço hercúleo para iniciar tarefas rotineiras do dia.",
                          "domain":  "hef",
                          "domainLabel":  "Hef",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Fico sobrecarregado(a) com facilidade em locais com muitos estímulos simultâneos (conversas paralelas, luzes fortes ou telas).",
                          "domain":  "rnc",
                          "domainLabel":  "Rnc",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Noto tensão muscular crônica involuntária, como mandíbula apertada (bruxismo/apertamento), ombros levantados ou mãos cerradas.",
                          "domain":  "hcf",
                          "domainLabel":  "Hcf",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Mesmo descansando nos finais de semana, a sensação de esgotamento e desânimo persiste logo no primeiro dia útil.",
                          "domain":  "hef",
                          "domainLabel":  "Hef",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Sinto que minha paciência relacional se esgotou e que minha capacidade de tolerar frustrações mínimas está muito rebaixada.",
                          "domain":  "rnc",
                          "domainLabel":  "Rnc",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Sinto uma urgência interna constante de estar sempre fazendo algo ou antecipando o próximo problema, com culpa ao tentar relaxar.",
                          "domain":  "hcf",
                          "domainLabel":  "Hcf",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Tenho episódios frequentes de tontura leve ao levantar rapidamente ou sensações súbitas de hipoglicemia/fraqueza física.",
                          "domain":  "hef",
                          "domainLabel":  "Hef",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Apresento desconfortos gástricos ou intestinais (cólicas, digestão lenta, refluxo) que se intensificam visivelmente sob estresse.",
                          "domain":  "rnc",
                          "domainLabel":  "Rnc",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  32,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  48,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  62,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  75,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "EIPBE",
        "code":  "T-19",
        "shortTitle":  "EIPBE (Inércia Psíquica e Bloquei...)",
        "fullTitle":  "Escala de Inércia Psíquica e Bloqueio Executivo (EIPBE / T-19)",
        "cardDescription":  "15 itens (3 dim.). Daim, Ctps, Cetr.",
        "category":  "Cognição \u0026 Funções Executivas",
        "icon":  "cpu",
        "accentColor":  "indigo",
        "protocolPrefix":  "DM-COG-",
        "instruction":  "Leia cada afirmação com atenção e assinale a opção que melhor representa sua experiência habitual.",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Nunca / Raro",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Ocasionalmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Frequentemente",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Muito Frequente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Quase Sempre",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "daim",
                              "label":  "Daim",
                              "desc":  "Dimensão Daim.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "ctps",
                              "label":  "Ctps",
                              "desc":  "Dimensão Ctps.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "cetr",
                              "label":  "Cetr",
                              "desc":  "Dimensão Cetr.",
                              "color":  "bg-amber-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Sinto uma barreira quase física para iniciar tarefas que considero monótonas ou burocráticas, mesmo sabendo de sua urgência.",
                          "domain":  "daim",
                          "domainLabel":  "Daim",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Tenho dificuldade para perceber a passagem do tempo, subestimando drasticamente o tempo necessário para concluir uma atividade.",
                          "domain":  "ctps",
                          "domainLabel":  "Ctps",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Alternar entre duas tarefas diferentes no mesmo dia consome tanta energia mental que me sinto exausto(a) rapidamente.",
                          "domain":  "cetr",
                          "domainLabel":  "Cetr",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Fico paralisado(a) diante de uma tela ou folha em branco querendo muito começar, mas sem conseguir dar o primeiro comando motor.",
                          "domain":  "daim",
                          "domainLabel":  "Daim",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Quando olho para uma lista de afazeres com muitos passos, sinto um colapso cognitivo e acabo não fazendo nenhum.",
                          "domain":  "ctps",
                          "domainLabel":  "Ctps",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Apenas consigo me mover e produzir sob a adrenalina intensa de um prazo final prestes a estourar.",
                          "domain":  "cetr",
                          "domainLabel":  "Cetr",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Passo horas em atividades automáticas (como rolar telas) em estado de ansiedade, querendo parar para trabalhar mas sem conseguir levantar.",
                          "domain":  "daim",
                          "domainLabel":  "Daim",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Tarefas que têm prazos para daqui a semanas parecem simplesmente não existir no meu cérebro até se tornarem emergências.",
                          "domain":  "ctps",
                          "domainLabel":  "Ctps",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Interrupções inesperadas no meio de uma tarefa me deixam profundamente desorientado(a) ou irritado(a) para retornar ao foco.",
                          "domain":  "cetr",
                          "domainLabel":  "Cetr",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Mesmo descansado(a) fisicamente, sinto que minha \u0027bateria de arranque\u0027 mental está descarregada para tarefas não estimulantes.",
                          "domain":  "daim",
                          "domainLabel":  "Daim",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Tenho a sensação crônica de que o dia passou num piscar de olhos sem que eu tenha conseguido realizar o que planejei.",
                          "domain":  "ctps",
                          "domainLabel":  "Ctps",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Recorro a estímulos intensos (cafeína em excesso, urgência artificial, música muito alta) para conseguir fazer meu cérebro engatar.",
                          "domain":  "cetr",
                          "domainLabel":  "Cetr",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Costumo me culpar profundamente por \u0027falta de vergonha\u0027 ou \u0027preguiça\u0027, embora sofra intensamente durante a inércia.",
                          "domain":  "daim",
                          "domainLabel":  "Daim",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Perco o fio da meada do meu planejamento se não tiver alarmes visuais ou lembretes táteis na minha frente o tempo todo.",
                          "domain":  "ctps",
                          "domainLabel":  "Ctps",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Iniciar uma tarefa é tão desgastante que, quando finalmente começo, prefiro trabalhar sem pausas por horas a fio com medo de travar de novo.",
                          "domain":  "cetr",
                          "domainLabel":  "Cetr",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  32,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  48,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  62,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  75,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "SONO",
        "code":  "",
        "shortTitle":  "Questionário de Higiene do Sono e Ritmo Ci...",
        "fullTitle":  "Questionário de Higiene do Sono e Ritmo Circadiano",
        "cardDescription":  "16 itens. Escala clínica do acervo de testes espelhada para aplicação trancada.",
        "category":  "Ansiedade \u0026 Estresse",
        "icon":  "activity",
        "accentColor":  "amber",
        "protocolPrefix":  "DM-EST-",
        "instruction":  "Como funciona: Responda às 16 afirmações abaixo considerando seus hábitos e sensações nas últimas 4 semanas . Seja sincero: não existem respostas certas ou erradas. O processamento é 100% anônimo e calculado diretamente no seu navegador.",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Discordo Totalmente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Discordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Neutro / Às Vezes",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Concordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Concordo Totalmente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
    
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Uso telas brilhantes (celular, tablet, notebook ou TV) na cama ou nos 45 minutos anteriores a deitar para dormir.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Consumo cafeína (café, energéticos, refrigerantes de cola ou chá preto/verde) após as 14h ou 15h da tarde.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Ingiro bebidas alcoólicas à noite como forma de \u0027relaxar\u0027 ou pegar no sono mais rápido.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Faço refeições pesadas, calóricas ou com excesso de açúcar muito perto da hora de ir para a cama.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Meu quarto tem entradas incômodas de luz (frestas na cortina, luzes de aparelhos em stand-by ou postes de rua).",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Sinto o ambiente do quarto quente, abafado ou com temperatura desconfortável para o sono.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "O quarto é barulhento ou exposto a ruídos intermitentes que me despertam durante a madrugada.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Meu colchão ou travesseiro causam desconforto físico, dores musculares ou sensação de rigidez ao acordar.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Meus horários de dormir e acordar oscilam bastante entre os dias úteis e os fins de semana (mais de 1h30 a 2h de diferença).",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Costumo tirar cochilos longos (mais de 30-40 minutos) no meio ou final da tarde.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Passo a maior parte da manhã e início da tarde em ambientes fechados com pouca exposição à luz solar natural.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Permaneço na cama por longos períodos acordado, rolando de um lado para o outro sem conseguir dormir.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Quando apago as luzes, minha mente é invadida por preocupações sobre o dia seguinte, pendências ou problemas.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Costumo responder e-mails de trabalho, planejar metas ou estudar deitado na própria cama.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Sinto palpitações, tensão muscular na mandíbula ou ombros, ou respiração curta ao me deitar para dormir.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Fico monitorando obsessivamente o relógio durante a madrugada, calculando quantas horas ainda tenho para dormir.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  34,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  51,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  66,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  80,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "ISHA",
        "code":  "",
        "shortTitle":  "ISHA (Sensibilidade Sensorial do...)",
        "fullTitle":  "Inventário de Sensibilidade Sensorial do Adulto (ISHA)",
        "cardDescription":  "15 itens. Escala clínica do acervo de testes espelhada para aplicação trancada.",
        "category":  "Regulação Emocional",
        "icon":  "compass",
        "accentColor":  "teal",
        "protocolPrefix":  "DM-REG-",
        "instruction":  "Para cada uma das 15 situações abaixo, assinale a frequência com que você vivencia essas reações no seu dia a dia. Seja sincero com suas sensações: este teste é 100% privado e calculado exclusivamente no seu navegador.",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Discordo Totalmente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Discordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Neutro / Às Vezes",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Concordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Concordo Totalmente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
    
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Sons repetitivos de fundo (mastigação, tique-taque de relógio, ar-condicionado barulhento ou conversas paralelas) me desconcentram a ponto de gerar irritação física.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Luzes brancas fortes, lâmpadas fluorescentes que piscam levemente ou o excesso de brilho de telas me causam dor de cabeça ou cansaço visual rápido.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Tenho dificuldade em entender o que uma pessoa está me dizendo se houver música tocando ou outras pessoas falando ao mesmo tempo no mesmo ambiente.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Sons agudos ou estridentes súbitos (sirenes, buzinas, portas batendo) provocam em mim um susto desproporcional ou dor física nos ouvidos.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Prefiro manter ambientes com iluminação suave, indireta ou penumbra para conseguir relaxar e trabalhar com foco.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Etiquetas de roupas, costuras grossas de meias ou tecidos sintéticos ásperos me incomodam a ponto de eu precisar cortá-los ou trocar de roupa.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Sinto repulsa ou grande desconforto com toques leves inesperados (como um roçar de pele ou um abraço surpresa de conhecidos).",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Sou extremamente sensível a odores fortes (perfumes intensos, produtos de limpeza, fumaça), sentindo náusea ou tontura facilmente.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Tenho intolerância acentuada a temperaturas extremas; calor excessivo ou frio moderado alteram meu humor e me deixam sem energia.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Determinadas texturas de alimentos (gosmentos, muito fibrosos ou secos) me provocam aflição sensorial na boca.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Após passar algumas horas em locais com muito estímulo (supermercados, shoppings, festas ou aeroportos), sinto uma exaustão desmedida.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Quando meu dia é repleto de barulho e demandas, sinto uma necessidade inegociável de me fechar em um quarto escuro e em silêncio absoluto para me recuperar.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Em ambientes muito movimentados, começo a me sentir confuso, com a mente lenta, como se meu cérebro estivesse sofrendo \u0027travamento de sistema\u0027.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Costumo usar fones com cancelamento de ruído, óculos escuros ou outros recursos de proteção para suportar o transporte ou a rua.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "As pessoas ao meu redor frequentemente comentam que sou \u0027exagerado\u0027, \u0027fresco\u0027 ou \u0027sensível demais\u0027 com coisas que parecem não incomodar ninguém.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  32,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  48,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  62,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  75,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "RUMINACAO",
        "code":  "",
        "shortTitle":  "Escala de Ruminação Mental e Pensamentos I...",
        "fullTitle":  "Escala de Ruminação Mental e Pensamentos Intrusivos",
        "cardDescription":  "16 itens. Escala clínica do acervo de testes espelhada para aplicação trancada.",
        "category":  "Humor \u0026 Existencial",
        "icon":  "sun",
        "accentColor":  "emerald",
        "protocolPrefix":  "DM-HUM-",
        "instruction":  "Indique com que frequência você se percebe reagindo aos seus pensamentos da forma descrita abaixo quando se sente triste, estressado ou sobrecarregado. Responda com base nas últimas semanas . Este instrumento é 100% confidencial e calculado localmente.",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Discordo Totalmente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Discordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Neutro / Às Vezes",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Concordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Concordo Totalmente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
    
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Fico pensando repetidamente no quanto estou desmotivado, sem energia ou sem forças para cumprir minhas tarefas.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Fico analisando minuciosamente o quanto me sinto triste ou vazio por dentro, esperando o sentimento passar para agir.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Isolo-me fisicamente e passo horas deitado ou sentado apenas repassando o meu estado de cansaço mental.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Penso com frequência: \u0027É impossível me concentrar quando me sinto tão sobrecarregado assim\u0027.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Pergunto-me obsessivamente: \u0027Por que isso sempre acontece comigo e não com as outras pessoas?\u0027",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Fico repassando na mente conversas ou erros de anos atrás, pensando no que eu \u0027deveria ter dito ou feito\u0027.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Busco incessantemente encontrar \u0027a causa exata\u0027 de uma decepção antes de conseguir seguir em frente.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Sinto revolta e fico repassando mentalmente injustiças que cometeram contra mim no passado.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Cenários de tragédias repentinas ou fracassos humilhantes invadem minha mente sem aviso prévio.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Tenho pensamentos bizarros ou perturbadores e fico assustado achando que eles dizem algo sobre quem eu realmente sou.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Quando tento relaxar ou deitar para dormir, sou bombardeado por imagens ou preocupações incontroláveis.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Tento expulsar à força um pensamento indesejado e noto que ele volta ainda mais forte e frequente.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Minha voz interior diz com frequência que não sou bom o bastante, competente o suficiente ou digno de respeito.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Adio decisões importantes porque fico preso antecipando todos os possíveis erros e julgamentos alheios.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Comparo minhas fraquezas ocultas com o sucesso aparente dos outros nas redes sociais, sentindo-me inferior.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Passo tanto tempo analisando os problemas na minha cabeça que não sobra energia executiva para resolvê-los na prática.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  34,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  51,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  66,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  80,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "IREP",
        "code":  "",
        "shortTitle":  "IREP (Rigidez Epistêmica e Pensa...)",
        "fullTitle":  "Inventário de Rigidez Epistêmica e Pensamento Crítico (IREP)",
        "cardDescription":  "15 itens. Escala clínica do acervo de testes espelhada para aplicação trancada.",
        "category":  "Metacognição \u0026 Lógica",
        "icon":  "brain",
        "accentColor":  "blue",
        "protocolPrefix":  "DM-MET-",
        "instruction":  "Orientações de Preenchimento: Responda a cada uma das 15 afirmações indicando o quanto ela representa seu padrão real de pensamento na maior parte das discussões e análises cotidianas. Seja sincero: o objetivo não é ter uma pontuação perfeita, mas identificar potenciais pontos...",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Discordo Totalmente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Discordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Neutro / Às Vezes",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Concordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Concordo Totalmente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
    
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Costumo buscar ativamente artigos ou especialistas que discordam da minha opinião antes de formar uma convicção sólida.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Quando encontro uma notícia ou dado que contradiz o que penso, minha primeira reação é desqualificar a fonte como tendenciosa.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  true
                      },
                      {
                          "id":  3,
                          "text":  "Gosto de me perguntar: \u0027Qual seria o argumento mais inteligente e justo que meus oponentes usariam contra mim?\u0027.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Em temas polêmicos, prefiro consumir apenas canais, jornais ou perfis que confirmem o que eu já acredito.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  true
                      },
                      {
                          "id":  5,
                          "text":  "Se alguém me apresenta uma evidência estatística ou científica rigorosa contrária à minha crença, sou capaz de mudar de posição prontamente.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Sinto uma pontada física de raiva ou desconforto quando alguém critica duramente uma ideia que defendo com paixão.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  true
                      },
                      {
                          "id":  7,
                          "text":  "Consigo separar com clareza o meu valor como ser humano das teorias ou pontos de vista intelectuais que sustento.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Admitir que cometi um erro de julgamento em público me causa uma sensação profunda de humilhação e fraqueza.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  true
                      },
                      {
                          "id":  9,
                          "text":  "Para mim, ser corrigido por outra pessoa é um ganho de clareza mental, e não uma derrota moral pessoal.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Mesmo quando percebo no meio de um debate que estou sem argumentos, continuo defendendo minha tese apenas para não \u0027dar o braço a torcer\u0027.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  true
                      },
                      {
                          "id":  11,
                          "text":  "Tenho facilidade e tranquilidade em dizer abertamente: \u0027Eu não sei sobre esse assunto, preciso estudar mais\u0027.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Tenho tendência a opinar com extrema certeza sobre assuntos complexos de que tive pouco contato aprofundado.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  true
                      },
                      {
                          "id":  13,
                          "text":  "Reconheço que a realidade é cheia de nuances e que a maioria dos problemas não possui respostas simples em preto e branco.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Acredito sinceramente que quem discorda das minhas posições mais básicas é mal-intencionado ou ingênuo.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  true
                      },
                      {
                          "id":  15,
                          "text":  "Mantenho a curiosidade viva para rever ideias que defendi no passado e atualizar meus modelos mentais.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  32,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  48,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  62,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  75,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "ERQ",
        "code":  "",
        "shortTitle":  "Teste de Regulação Emocional (ERQ)",
        "fullTitle":  "Teste de Regulação Emocional (ERQ)",
        "cardDescription":  "10 itens (2 dim.). Reappraisal, Suppression.",
        "category":  "Regulação Emocional",
        "icon":  "compass",
        "accentColor":  "teal",
        "protocolPrefix":  "DM-REG-",
        "instruction":  "Leia cada afirmação com atenção e assinale a opção que melhor representa sua experiência habitual.",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Discordo totalmente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Discordo",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Discordo um pouco",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Neutro",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Concordo um pouco",
                            "desc":  ""
                        },
                        {
                            "value":  6,
                            "label":  "Concordo",
                            "desc":  ""
                        },
                        {
                            "value":  7,
                            "label":  "Concordo totalmente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "reappraisal",
                              "label":  "Reappraisal",
                              "desc":  "Dimensão Reappraisal.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "suppression",
                              "label":  "Suppression",
                              "desc":  "Dimensão Suppression.",
                              "color":  "bg-indigo-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Quando quero sentir mais emoções positivas (como alegria ou diversão), eu mudo a maneira como estou pensando sobre a situação.",
                          "domain":  "reappraisal",
                          "domainLabel":  "Reappraisal",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Eu controlo minhas emoções não as expressando.",
                          "domain":  "suppression",
                          "domainLabel":  "Suppression",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Quando estou diante de uma situação estressante, eu me faço pensar sobre ela de uma forma que me ajude a ficar calmo(a).",
                          "domain":  "reappraisal",
                          "domainLabel":  "Reappraisal",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Quando sinto emoções positivas, eu tenho o cuidado de não expressá-las.",
                          "domain":  "suppression",
                          "domainLabel":  "Suppression",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Quando quero sentir menos emoções negativas (como tristeza ou raiva), eu mudo a maneira como estou pensando sobre a situação.",
                          "domain":  "reappraisal",
                          "domainLabel":  "Reappraisal",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Eu controlo minhas emoções mudando a forma como penso sobre a situação em que estou.",
                          "domain":  "reappraisal",
                          "domainLabel":  "Reappraisal",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Quando sinto emoções negativas, eu me certifico de não as demonstrar.",
                          "domain":  "suppression",
                          "domainLabel":  "Suppression",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Quando quero sentir mais emoções positivas, eu mudo o que estou pensando.",
                          "domain":  "reappraisal",
                          "domainLabel":  "Reappraisal",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Eu guardo minhas emoções para mim mesmo(a).",
                          "domain":  "suppression",
                          "domainLabel":  "Suppression",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Quando quero sentir menos emoções negativas, eu mudo o que estou pensando.",
                          "domain":  "reappraisal",
                          "domainLabel":  "Reappraisal",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  27,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  43,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  57,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  70,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "PROCRASTINACAO",
        "code":  "",
        "shortTitle":  "Escala de Nível de Procrastinação",
        "fullTitle":  "Escala de Nível de Procrastinação",
        "cardDescription":  "12 itens (4 dim.). Behavior, Emotion, Cognition.",
        "category":  "Cognição \u0026 Funções Executivas",
        "icon":  "cpu",
        "accentColor":  "indigo",
        "protocolPrefix":  "DM-COG-",
        "instruction":  "Leia cada afirmação com atenção e assinale a opção que melhor representa sua experiência habitual.",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Raramente ou nunca",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Às vezes",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Frequentemente",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Quase sempre",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "behavior",
                              "label":  "Behavior",
                              "desc":  "Dimensão Behavior.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "emotion",
                              "label":  "Emotion",
                              "desc":  "Dimensão Emotion.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "cognition",
                              "label":  "Cognition",
                              "desc":  "Dimensão Cognition.",
                              "color":  "bg-amber-600"
                          },
                          {
                              "id":  "consequence",
                              "label":  "Consequence",
                              "desc":  "Dimensão Consequence.",
                              "color":  "bg-rose-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Eu adio o início de tarefas que preciso fazer.",
                          "domain":  "behavior",
                          "domainLabel":  "Behavior",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Muitas vezes, me pego realizando tarefas de baixa prioridade em vez daquelas que realmente importam.",
                          "domain":  "behavior",
                          "domainLabel":  "Behavior",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Quando tenho um prazo, costumo esperar até o último minuto para começar.",
                          "domain":  "behavior",
                          "domainLabel":  "Behavior",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Mesmo quando começo uma tarefa, me distraio facilmente com outras coisas.",
                          "domain":  "behavior",
                          "domainLabel":  "Behavior",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Eu me sinto culpado(a) ou ansioso(a) por não estar fazendo as tarefas que deveria.",
                          "domain":  "emotion",
                          "domainLabel":  "Emotion",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Eu digo a mim mesmo(a) \u0027farei isso amanhã\u0027, mesmo sabendo que seria melhor fazer hoje.",
                          "domain":  "cognition",
                          "domainLabel":  "Cognition",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "A procrastinação já me causou problemas (ex: notas mais baixas, estresse no trabalho, conflitos).",
                          "domain":  "consequence",
                          "domainLabel":  "Consequence",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Tenho dificuldade em tomar decisões, e isso me leva a adiar as coisas.",
                          "domain":  "cognition",
                          "domainLabel":  "Cognition",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Eu evito tarefas porque tenho medo de não fazê-las bem o suficiente (perfeccionismo).",
                          "domain":  "cognition",
                          "domainLabel":  "Cognition",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Eu evito tarefas porque as acho chatas ou desagradáveis.",
                          "domain":  "emotion",
                          "domainLabel":  "Emotion",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Minha produtividade é muito inconsistente; tenho picos de atividade e longos períodos de inércia.",
                          "domain":  "behavior",
                          "domainLabel":  "Behavior",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Eu me sinto sobrecarregado(a) com a quantidade de coisas que tenho para fazer, e isso me paralisa.",
                          "domain":  "emotion",
                          "domainLabel":  "Emotion",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  22,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  32,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  40,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  48,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "FUNCOES_EXECUTIVAS",
        "code":  "",
        "shortTitle":  "Rastreio de Funções Executivas (BRIEF-A )",
        "fullTitle":  "Rastreio de Funções Executivas (BRIEF-A )",
        "cardDescription":  "20 itens (8 dim.). Inibitório, Flexibilidade, Emocional.",
        "category":  "Cognição \u0026 Funções Executivas",
        "icon":  "cpu",
        "accentColor":  "indigo",
        "protocolPrefix":  "DM-COG-",
        "instruction":  "Leia cada afirmação com atenção e assinale a opção que melhor representa sua experiência habitual.",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Nunca",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Às vezes",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Frequentemente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "inibitório",
                              "label":  "Inibitório",
                              "desc":  "Dimensão Inibitório.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "flexibilidade",
                              "label":  "Flexibilidade",
                              "desc":  "Dimensão Flexibilidade.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "emocional",
                              "label":  "Emocional",
                              "desc":  "Dimensão Emocional.",
                              "color":  "bg-amber-600"
                          },
                          {
                              "id":  "iniciação",
                              "label":  "Iniciação",
                              "desc":  "Dimensão Iniciação.",
                              "color":  "bg-rose-600"
                          },
                          {
                              "id":  "memória de trabalho",
                              "label":  "Memória De Trabalho",
                              "desc":  "Dimensão Memória De Trabalho.",
                              "color":  "bg-purple-600"
                          },
                          {
                              "id":  "organização",
                              "label":  "Organização",
                              "desc":  "Dimensão Organização.",
                              "color":  "bg-blue-600"
                          },
                          {
                              "id":  "planejamento",
                              "label":  "Planejamento",
                              "desc":  "Dimensão Planejamento.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "monitoramento",
                              "label":  "Monitoramento",
                              "desc":  "Dimensão Monitoramento.",
                              "color":  "bg-indigo-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Tenho dificuldade em resistir a impulsos (ex: compras, comida, interrupções).",
                          "domain":  "inibitório",
                          "domainLabel":  "Inibitório",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Falo ou ajo sem pensar e depois me arrependo.",
                          "domain":  "inibitório",
                          "domainLabel":  "Inibitório",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Fico facilmente irritado(a) com pequenas coisas.",
                          "domain":  "inibitório",
                          "domainLabel":  "Inibitório",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Tenho dificuldade em mudar de uma tarefa para outra.",
                          "domain":  "flexibilidade",
                          "domainLabel":  "Flexibilidade",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Fico preso(a) em uma única maneira de resolver um problema.",
                          "domain":  "flexibilidade",
                          "domainLabel":  "Flexibilidade",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Fico chateado(a) com mudanças inesperadas nos planos.",
                          "domain":  "flexibilidade",
                          "domainLabel":  "Flexibilidade",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Minhas reações emocionais são, às vezes, mais intensas do que a situação justifica.",
                          "domain":  "emocional",
                          "domainLabel":  "Emocional",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Tenho dificuldade em me acalmar depois de ficar chateado(a).",
                          "domain":  "emocional",
                          "domainLabel":  "Emocional",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Tenho dificuldade para começar tarefas, mesmo as importantes (procrastinação).",
                          "domain":  "iniciação",
                          "domainLabel":  "Iniciação",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Preciso de um empurrão para começar a fazer as coisas.",
                          "domain":  "iniciação",
                          "domainLabel":  "Iniciação",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Esqueço o que ia fazer ou dizer no meio de uma ação.",
                          "domain":  "memória de trabalho",
                          "domainLabel":  "Memória De Trabalho",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Tenho que reler a mesma página várias vezes para entender.",
                          "domain":  "memória de trabalho",
                          "domainLabel":  "Memória De Trabalho",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Perco a linha de raciocínio durante conversas.",
                          "domain":  "memória de trabalho",
                          "domainLabel":  "Memória De Trabalho",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Minha mesa, quarto ou local de trabalho são desorganizados.",
                          "domain":  "organização",
                          "domainLabel":  "Organização",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Tenho dificuldade em dividir uma tarefa grande em passos menores.",
                          "domain":  "planejamento",
                          "domainLabel":  "Planejamento",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Perco coisas com frequência (chaves, celular, documentos).",
                          "domain":  "organização",
                          "domainLabel":  "Organização",
                          "reverse":  false
                      },
                      {
                          "id":  17,
                          "text":  "Subestimo o tempo necessário para completar uma tarefa.",
                          "domain":  "planejamento",
                          "domainLabel":  "Planejamento",
                          "reverse":  false
                      },
                      {
                          "id":  18,
                          "text":  "Não percebo como meu comportamento afeta os outros até que alguém me diga.",
                          "domain":  "monitoramento",
                          "domainLabel":  "Monitoramento",
                          "reverse":  false
                      },
                      {
                          "id":  19,
                          "text":  "Cometo erros por descuido em tarefas que sei fazer bem.",
                          "domain":  "monitoramento",
                          "domainLabel":  "Monitoramento",
                          "reverse":  false
                      },
                      {
                          "id":  20,
                          "text":  "Só percebo que cometi um erro depois que já é tarde demais.",
                          "domain":  "monitoramento",
                          "domainLabel":  "Monitoramento",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  31,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  42,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  51,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  60,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "FRUSTRACAO",
        "code":  "",
        "shortTitle":  "Escala de Tolerância à Frustração e Impuls...",
        "fullTitle":  "Escala de Tolerância à Frustração e Impulsividade",
        "cardDescription":  "16 itens. Escala clínica do acervo de testes espelhada para aplicação trancada.",
        "category":  "Regulação Emocional",
        "icon":  "compass",
        "accentColor":  "teal",
        "protocolPrefix":  "DM-REG-",
        "instruction":  "Para cada uma das 16 afirmações abaixo, selecione a alternativa que melhor descreve o seu padrão típico de comportamento nas últimas semanas. Não existem respostas certas ou erradas. Responda com honestidade para obter um perfil neuropsicológico representativo.",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Discordo Totalmente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Discordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Neutro / Às Vezes",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Concordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Concordo Totalmente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
    
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Quando uma tarefa começa a parecer chata ou desconfortável, sinto uma vontade quase incontrolável de largá-la imediatamente.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Tenho muita dificuldade em tolerar o tédio ou momentos em que nada estimulante está acontecendo.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Se algo exige esforço repetitivo sem recompensa à vista, perco rapidamente a paciência.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Prefiro desistir de um objetivo a suportar longos períodos de desconforto emocional ou físico.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Quando fico com raiva ou frustrado, ajo por impulso e falo coisas das quais me arrependo logo em seguida.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Diante de uma contrariedade ou decepção, sinto uma urgência avassaladora de fazer algo imediato para aliviar o sentimento.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Quando me sinto rejeitado ou criticado, perco a capacidade de pensar com clareza e reajo defensivamente.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Costumo descontar meu estresse em hábitos impulsivos (comida rápida, compras, telas ou tabaco).",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Tomo decisões importantes no calor do momento sem pesar adequadamente as consequências futuras.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Interrompo outras pessoas enquanto falam porque acho que vou esquecer o que ia dizer ou sinto urgência de responder.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Frequentemente compro coisas por impulso sem checar se realmente preciso delas ou se cabem no orçamento.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Entro em conflitos ou discussões desnecessárias simplesmente por não conseguir respirar antes de retrucar.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Fico desproporcionalmente irritado quando coisas cotidianas (filas, trânsito, sites lentos) me fazem esperar.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Tenho a sensação íntima de que a vida e as outras pessoas não deveriam ser tão difíceis ou lentas comigo.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Quando planejo algo e sai dos trilhos, sinto como se o universo estivesse sendo injusto comigo.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Custa-me muito aceitar que nem todos os meus desejos e ideias serão acatados no momento em que proponho.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  34,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  51,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  66,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  80,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "EFP_ACT",
        "code":  "",
        "shortTitle":  "EFP-ACT (Flexibilidade Psicológica...)",
        "fullTitle":  "Escala de Flexibilidade Psicológica e Desfusão (EFP-ACT)",
        "cardDescription":  "15 itens. Escala clínica do acervo de testes espelhada para aplicação trancada.",
        "category":  "Cognição \u0026 Funções Executivas",
        "icon":  "cpu",
        "accentColor":  "indigo",
        "protocolPrefix":  "DM-COG-",
        "instruction":  "Para cada uma das 15 afirmações abaixo, selecione o grau de concordância com base em como você costuma se relacionar com seus pensamentos, angústias e decisões no seu dia a dia. Seja honesto consigo mesmo: não há respostas certas ou erradas. O teste é 100% privado e calculado...",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Discordo Totalmente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Discordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Neutro / Às Vezes",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Concordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Concordo Totalmente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
    
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Gasto uma quantidade enorme de energia tentando suprimir, esquecer ou evitar pensamentos e memórias que me causam angústia.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Muitas vezes deixo de fazer coisas que são importantes para mim simplesmente para não ter que lidar com a ansiedade ou o desconforto que elas despertam.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Acredito que preciso me livrar completamente das minhas inseguranças antes de poder ter uma vida plena ou dar passos significativos.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Recorro frequentemente a distrações compulsivas (telas, comida, trabalho excessivo) para não ter que encarar o que estou sentindo no peito.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Tenho medo dos meus próprios sentimentos dolorosos e sinto que, se permitir que eles venham, serei destruído por eles.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Quando minha mente diz coisas como \u0027você não é capaz\u0027 ou \u0027vai dar tudo errado\u0027, eu acredito imediatamente nisso como um fato inquestionável.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Costumo me perder nas minhas próprias preocupações e ruminações, esquecendo completamente do que está acontecendo ao meu redor no momento presente.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Sinto-me definido e aprisionado pelas histórias que conto sobre mim mesmo (\u0027sou fraco\u0027, \u0027sempre fui traumatizado\u0027, \u0027sou uma pessoa ansiosa\u0027).",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Fico facilmente emaranhado em discussões mentais intermináveis tentando provar para mim mesmo que estou certo ou prevendo possíveis desastres.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Tenho dificuldade em observar meus pensamentos como meros eventos mentais passageiros; eles parecem ordens urgentes que tenho de obedecer.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Sinto que estou vivendo no piloto automático, reagindo às pressões externas sem saber claramente quais são meus verdadeiros valores de vida.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Costumo abandonar ou adiar projetos e relacionamentos que importam para mim na primeira onda de dificuldade ou desmotivação.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Minhas escolhas diárias são guiadas muito mais pelo medo do fracasso e pela busca de alívio temporário do que por propósitos genuínos.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Tenho clareza do tipo de pessoa que desejo ser, mas minhas ações práticas raramente refletem esses compromissos profundos.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Frequentemente sinto um vazio existencial por perceber que estou apenas sobrevivendo e evitando riscos, em vez de construir uma vida com sentido.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  32,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  48,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  62,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  75,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "ESQUEMAS",
        "code":  "",
        "shortTitle":  "Teste de Esquemas Emocionais",
        "fullTitle":  "Teste de Esquemas Emocionais",
        "cardDescription":  "13 itens. Escala clínica do acervo de testes espelhada para aplicação trancada.",
        "category":  "Trauma \u0026 Esquemas",
        "icon":  "shield-alert",
        "accentColor":  "purple",
        "protocolPrefix":  "DM-TRM-",
        "instruction":  "Leia cada afirmação com atenção e assinale a opção que melhor representa sua experiência habitual.",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Não tem nada a ver comigo",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Parece um pouco comigo",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Parece muito comigo",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
    
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Sinto que as pessoas importantes na minha vida não serão capazes de continuar me oferecendo apoio e proteção.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Sinto que as pessoas vão se aproveitar de mim.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Sinto que não pertenço a lugar nenhum; sou diferente dos outros.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Sinto que sou fundamentalmente defeituoso(a) ou que, se os outros me conhecerem de verdade, não vão gostar de mim.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Sinto que sou um fracasso em comparação com os outros.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Sinto que não consigo dar conta das minhas responsabilidades do dia a dia sozinho(a).",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Tenho um medo constante de que uma catástrofe (financeira, médica, etc.) aconteça a qualquer momento.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Sinto que não consigo me separar da minha família ou de um parceiro(a) e ter uma identidade própria.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Frequentemente coloco as necessidades dos outros acima das minhas, a ponto de esquecer o que eu mesmo(a) quero.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Sinto uma pressão enorme para suprimir meus sentimentos e necessidades para evitar a desaprovação dos outros.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Sinto que preciso ser o(a) melhor em tudo que faço; não me permito errar.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Sinto que sou especial e que as regras normais não se aplicam a mim.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Tenho grande dificuldade em aceitar \u0027não\u0027 como resposta e em tolerar frustrações para atingir meus objetivos.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  20,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  27,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  33,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  39,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "DASS_21",
        "code":  "",
        "shortTitle":  "DASS-21 (Ansiedade, Depressão e Est...)",
        "fullTitle":  "Escala de Ansiedade, Depressão e Estresse (DASS-21)",
        "cardDescription":  "21 itens (3 dim.). Ansiedade, Depressão, Estresse.",
        "category":  "Ansiedade \u0026 Estresse",
        "icon":  "activity",
        "accentColor":  "amber",
        "protocolPrefix":  "DM-EST-",
        "instruction":  "Responda a cada item indicando o quanto ele se aplicou a você durante a última semana. Não há respostas certas ou erradas.",
        "options":  [
                        {
                            "value":  0,
                            "label":  "Não se aplicou a mim",
                            "desc":  ""
                        },
                        {
                            "value":  1,
                            "label":  "Aplicou-se em algum grau",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Aplicou-se consideravelmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Aplicou-se muito, ou na maioria das vezes",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "a",
                              "label":  "Ansiedade",
                              "desc":  "Dimensão Ansiedade.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "d",
                              "label":  "Depressão",
                              "desc":  "Dimensão Depressão.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "s",
                              "label":  "Estresse",
                              "desc":  "Dimensão Estresse.",
                              "color":  "bg-amber-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Achei difícil me acalmar.",
                          "domain":  "a",
                          "domainLabel":  "Ansiedade",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Senti minha boca seca.",
                          "domain":  "a",
                          "domainLabel":  "Ansiedade",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Não consegui sentir nenhum sentimento positivo.",
                          "domain":  "d",
                          "domainLabel":  "Depressão",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Tive dificuldade em respirar (ex: respiração ofegante, falta de ar sem ter feito esforço físico).",
                          "domain":  "a",
                          "domainLabel":  "Ansiedade",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Achei difícil ter a iniciativa para fazer as coisas.",
                          "domain":  "d",
                          "domainLabel":  "Depressão",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Tendi a reagir de forma exagerada às situações.",
                          "domain":  "s",
                          "domainLabel":  "Estresse",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Senti tremores (ex: nas mãos).",
                          "domain":  "a",
                          "domainLabel":  "Ansiedade",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Senti que estava usando muita energia nervosa.",
                          "domain":  "s",
                          "domainLabel":  "Estresse",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Preocupei-me com situações em que eu pudesse entrar em pânico e parecer ridículo(a).",
                          "domain":  "a",
                          "domainLabel":  "Ansiedade",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Senti que não tinha nada a esperar do futuro.",
                          "domain":  "d",
                          "domainLabel":  "Depressão",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Senti-me agitado(a).",
                          "domain":  "s",
                          "domainLabel":  "Estresse",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Achei difícil relaxar.",
                          "domain":  "s",
                          "domainLabel":  "Estresse",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Senti-me triste e deprimido(a).",
                          "domain":  "d",
                          "domainLabel":  "Depressão",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Fui intolerante com coisas que me impediam de continuar o que eu estava fazendo.",
                          "domain":  "s",
                          "domainLabel":  "Estresse",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Senti que estava prestes a entrar em pânico.",
                          "domain":  "a",
                          "domainLabel":  "Ansiedade",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "Não consegui me entusiasmar com nada.",
                          "domain":  "d",
                          "domainLabel":  "Depressão",
                          "reverse":  false
                      },
                      {
                          "id":  17,
                          "text":  "Senti que não tinha valor como pessoa.",
                          "domain":  "d",
                          "domainLabel":  "Depressão",
                          "reverse":  false
                      },
                      {
                          "id":  18,
                          "text":  "Senti que estava um pouco emotivo(a) demais.",
                          "domain":  "s",
                          "domainLabel":  "Estresse",
                          "reverse":  false
                      },
                      {
                          "id":  19,
                          "text":  "Eu estava ciente das batidas do meu coração na ausência de esforço físico (ex: sensação de aumento da frequência cardíaca, ou de pular uma batida).",
                          "domain":  "a",
                          "domainLabel":  "Ansiedade",
                          "reverse":  false
                      },
                      {
                          "id":  20,
                          "text":  "Senti-me assustado(a) sem motivo.",
                          "domain":  "a",
                          "domainLabel":  "Ansiedade",
                          "reverse":  false
                      },
                      {
                          "id":  21,
                          "text":  "Senti que a vida não tinha sentido.",
                          "domain":  "d",
                          "domainLabel":  "Depressão",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  18,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  35,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  49,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  63,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "BURNOUT",
        "code":  "",
        "shortTitle":  "Inventário de Sobrecarga e Burnout Clínico",
        "fullTitle":  "Inventário de Sobrecarga e Burnout Clínico",
        "cardDescription":  "12 itens (3 dim.). Exaustão Emocional, Despersonalização, Pe.",
        "category":  "Cognição \u0026 Funções Executivas",
        "icon":  "cpu",
        "accentColor":  "indigo",
        "protocolPrefix":  "DM-COG-",
        "instruction":  "Instrumento estruturado para avaliar sinais de esgotamento físico e mental, despersonalização/cinismo e sensação de ineficácia profissional decorrentes de estresse crônico desregulado.",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Discordo Totalmente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Discordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Neutro / Às Vezes",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Concordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Concordo Totalmente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "ee",
                              "label":  "Exaustão Emocional",
                              "desc":  "Dimensão Exaustão Emocional.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "dp",
                              "label":  "Despersonalização",
                              "desc":  "Dimensão Despersonalização.",
                              "color":  "bg-indigo-600"
                          },
                          {
                              "id":  "pe",
                              "label":  "Pe",
                              "desc":  "Dimensão Pe.",
                              "color":  "bg-amber-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Sinto-me emocionalmente esgotado e drenado ao final de um dia normal de trabalho.",
                          "domain":  "ee",
                          "domainLabel":  "Exaustão Emocional",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Acordo cansado pela manhã só de pensar em ter que encarar mais uma jornada.",
                          "domain":  "ee",
                          "domainLabel":  "Exaustão Emocional",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Trabalhar em contato direto com pessoas ou demandas tem sido um esforço desgastante além da conta.",
                          "domain":  "ee",
                          "domainLabel":  "Exaustão Emocional",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Sinto que estou operando no meu limite absoluto físico e mental.",
                          "domain":  "ee",
                          "domainLabel":  "Exaustão Emocional",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Tenho me tornado mais frio, cínico ou insensível em relação aos problemas e pedidos das pessoas.",
                          "domain":  "dp",
                          "domainLabel":  "Despersonalização",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Preocupo-me com o fato de o trabalho estar endurecendo meu caráter e minha empatia.",
                          "domain":  "dp",
                          "domainLabel":  "Despersonalização",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Sinto vontade de me isolar e não responder mensagens profissionais mesmo em horário habitual.",
                          "domain":  "dp",
                          "domainLabel":  "Despersonalização",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Tenho a impressão de que trato algumas pessoas como se fossem meros objetos ou tarefas a liquidar.",
                          "domain":  "dp",
                          "domainLabel":  "Despersonalização",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Sinto que meu trabalho já não gera impacto real ou significado verdadeiro.",
                          "domain":  "pe",
                          "domainLabel":  "Pe",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Tenho dificuldade para me alegrar genuinamente quando concluo um projeto com sucesso.",
                          "domain":  "pe",
                          "domainLabel":  "Pe",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Duvido cada vez mais do valor e da qualidade daquilo que entrego.",
                          "domain":  "pe",
                          "domainLabel":  "Pe",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Sinto que estou apenas \u0027apagando incêndios\u0027 em vez de construir algo produtivo.",
                          "domain":  "pe",
                          "domainLabel":  "Pe",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  25,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  38,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  49,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  60,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "EAGR",
        "code":  "",
        "shortTitle":  "EAGR (Autoeficácia Geral e Resil...)",
        "fullTitle":  "Escala de Autoeficácia Geral e Resiliência (EAGR)",
        "cardDescription":  "12 itens. Escala clínica do acervo de testes espelhada para aplicação trancada.",
        "category":  "Humor \u0026 Existencial",
        "icon":  "sun",
        "accentColor":  "emerald",
        "protocolPrefix":  "DM-HUM-",
        "instruction":  "Para cada uma das 12 afirmações a seguir, assinale a opção que melhor retrata como você realmente se posiciona diante de desafios, metas e momentos de adversidade. O cálculo é 100% privado, imediato e realizado localmente no seu dispositivo.",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Discordo Totalmente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Discordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Neutro / Às Vezes",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Concordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Concordo Totalmente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
    
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Tenho certeza de que consigo encontrar maneiras de alcançar meus objetivos, mesmo quando os caminhos parecem bloqueados.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Quando me deparo com uma tarefa totalmente nova, sinto confiança de que sou capaz de aprender e executá-la com competência.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Costumo tomar a iniciativa para transformar minhas ideias em ações concretas, sem ficar paralisado esperando aprovação alheia.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Acredito que meu sucesso e bem-estar dependem prioritariamente do meu esforço, planejamento e disciplina diária.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Consigo manter o foco e perseverar em meus projetos mesmo quando os resultados demoram muito mais do que o planejado.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Quando cometo um erro ou sofro uma derrota, consigo me recuperar emocionalmente com relativa rapidez e tentar de novo.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Se alguém se opõe aos meus planos ou critica minhas decisões, encontro recursos internos para manter minhas convicções construtivas.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "As dificuldades e adversidades da vida funcionam para mim como estímulos de aprendizado, e não como motivos para desistir.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Mesmo diante de situações imprevisíveis ou crises súbitas, sou capaz de manter a calma e pensar em soluções práticas.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Quando enfrento um problema complexo, consigo dividi-lo em partes menores e resolver uma etapa de cada vez com lucidez.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Tenho facilidade em pensar em múltiplos planos alternativos (Plano B ou C) caso minha primeira estratégia falhe.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Confio plenamente na minha habilidade de lidar com o inesperado, pois confio nas minhas capacidades de adaptação cognitiva.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  25,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  38,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  49,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  60,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "EAC",
        "code":  "",
        "shortTitle":  "Escala de Autocompaixão Clínica (EAC)",
        "fullTitle":  "Escala de Autocompaixão Clínica (EAC)",
        "cardDescription":  "15 itens. Escala clínica do acervo de testes espelhada para aplicação trancada.",
        "category":  "Humor \u0026 Existencial",
        "icon":  "sun",
        "accentColor":  "emerald",
        "protocolPrefix":  "DM-HUM-",
        "instruction":  "Instruções de Preenchimento: Leia atentamente cada uma das 15 afirmações abaixo e assinale a opção que melhor reflete como você costuma agir ou sentir na maior parte do tempo . Não há respostas certas ou erradas; a honestidade absoluta garante uma devolutiva clínica precisa. S...",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Quase Nunca",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Raramente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Às Vezes",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Frequentemente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Quase Sempre",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
    
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Quando passo por momentos muito difíceis, procuro me dar o carinho, a paciência e a atenção de que preciso.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Quando cometo um erro ou algo dá errado, sou excessivamente rígido e implacável em meus julgamentos sobre mim mesmo.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  true
                      },
                      {
                          "id":  3,
                          "text":  "Procuro ser tolerante e compreensivo com meus próprios defeitos, limitações e imperfeições.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Costumo disparar insultos e pensamentos de desqualificação contra mim quando percebo que falhei em algo importante.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  true
                      },
                      {
                          "id":  5,
                          "text":  "Em vez de me punir quando as coisas não saem como planejado, procuro agir como meu próprio aliado protetor.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Quando estou me sentindo para baixo ou fracassado, costumo achar que todo mundo está feliz e que só eu sou um desastre.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  true
                      },
                      {
                          "id":  7,
                          "text":  "Lembro a mim mesmo que passar por crises, dúvidas e dores emocionais faz parte da vida de qualquer ser humano.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Tenho uma sensação de profunda vergonha e isolamento quando me deparo com minhas próprias vulnerabilidades.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  true
                      },
                      {
                          "id":  9,
                          "text":  "Procuro encarar minhas dificuldades pessoais como parte natural da condição humana, e não como uma falha moral exclusiva minha.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Quando algo doloroso acontece comigo, costumo pensar: \u0027Por que isso sempre tem que acontecer só comigo?\u0027.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  true
                      },
                      {
                          "id":  11,
                          "text":  "Quando algo me chateia, consigo reconhecer minhas emoções com curiosidade e equilíbrio, sem tentar fingir que nada aconteceu.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Quando me sinto triste ou frustrado, sou completamente engolido por esses sentimentos a ponto de perder a perspectiva.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  true
                      },
                      {
                          "id":  13,
                          "text":  "Consigo observar uma dor emocional presente como um estado passageiro, sem transformá-la no centro da minha identidade.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Costumo remoer obsessivamente erros do passado, aumentando a gravidade do problema na minha cabeça.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  true
                      },
                      {
                          "id":  15,
                          "text":  "Mantenho a mente aberta para aceitar que momentos de frustração vão passar, sem me desesperar de imediato.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  32,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  48,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  62,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  75,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "ATENCAO",
        "code":  "",
        "shortTitle":  "Como está sua Atenção?",
        "fullTitle":  "Como está sua Atenção?",
        "cardDescription":  "8 itens. Escala clínica do acervo de testes espelhada para aplicação trancada.",
        "category":  "Cognição \u0026 Funções Executivas",
        "icon":  "cpu",
        "accentColor":  "indigo",
        "protocolPrefix":  "DM-COG-",
        "instruction":  "Leia cada afirmação com atenção e assinale a opção que melhor representa sua experiência habitual.",
        "options":  [
                        {
                            "value":  3,
                            "label":  "Frequentemente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Às vezes",
                            "desc":  ""
                        },
                        {
                            "value":  1,
                            "label":  "Raramente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
    
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Com que frequência você comete erros por descuido em tarefas do dia a dia?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Tem dificuldade para manter a atenção em tarefas ou atividades?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Parece não escutar quando falam diretamente com você?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Não segue instruções ou não termina tarefas?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Tem dificuldade para organizar tarefas e atividades?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Evita ou se sente relutante em se envolver em tarefas que exigem esforço mental prolongado?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Perde objetos necessários para tarefas (chaves, celular, etc)?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Distrai-se facilmente com estímulos externos?",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  12,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  17,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  20,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  24,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "IAL",
        "code":  "",
        "shortTitle":  "IAL (Assertividade e Limites In...)",
        "fullTitle":  "Inventário de Assertividade e Limites Interpessoais (IAL)",
        "cardDescription":  "15 itens. Escala clínica do acervo de testes espelhada para aplicação trancada.",
        "category":  "Relacionamentos \u0026 Apego",
        "icon":  "users",
        "accentColor":  "rose",
        "protocolPrefix":  "DM-REL-",
        "instruction":  "Leia atentamente as 15 situações do cotidiano e assinale a frequência com que cada afirmação reflete seu comportamento habitual nas relações pessoais e profissionais. Seja sincero: o teste é 100% privado e calculado exclusivamente no seu navegador.",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Discordo Totalmente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Discordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Neutro / Às Vezes",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Concordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Concordo Totalmente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
    
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Tenho grande dificuldade em recusar convites ou pedidos de favores, mesmo quando estou sobrecarregado ou sem tempo.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Concordo em assumir tarefas que não quero fazer por medo de que as pessoas fiquem magoadas, com raiva ou me achem egoísta.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Se um vendedor ou conhecido for insistente, sinto-me constrangido e acabo cedendo só para me livrar do desconforto da recusa.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Permito que colegas ou familiares invadam meu espaço pessoal ou meus horários de descanso sem expressar meu descontentamento.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Quando alguém me pede um favor abusivo, prefiro inventar desculpas mirabolantes em vez de dizer um \u0027não\u0027 simples e sereno.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Quando discordo da opinião da maioria em um grupo ou reunião de trabalho, prefiro me calar e fingir que concordo para evitar tensão.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Se um produto ou serviço vier errado (ex: comida fria ou cobrança indevida), prefiro não reclamar e arcar com o prejuízo.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Sinto vergonha ou desconforto intenso ao precisar pedir ajuda quando estou com dificuldades emocionais ou de trabalho.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Guardo mágoas e ressentimentos em silêncio por semanas em vez de ter uma conversa franca e respeitosa com a pessoa envolvida.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Se alguém cometer uma grosseria comigo, travo no momento e só horas depois fico ruminando mentalmente o que eu \u0027deveria ter dito\u0027.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Acumulo desconfortos em silêncio por muito tempo até que, por um motivo banal, explodo com grosseria ou sarcasmo desproporcional.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Sinto uma culpa profunda e corrosiva logo após me posicionar com firmeza diante de alguém que amo ou respeito.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Tenho o receio constante de que impor limites claros faça com que as pessoas se afastem ou deixem de gostar de mim.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Diante de um desentendimento, costumo pedir desculpas apressadas mesmo quando tenho certeza de que não fiz nada de errado.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Costumo colocar as vontades e necessidades de todas as outras pessoas em primeiro lugar, negligenciando meu próprio bem-estar.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  32,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  48,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  62,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  75,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "APEGO",
        "code":  "",
        "shortTitle":  "Teste de Estilo de Apego Adulto",
        "fullTitle":  "Teste de Estilo de Apego Adulto",
        "cardDescription":  "32 itens. Escala clínica do acervo de testes espelhada para aplicação trancada.",
        "category":  "Relacionamentos \u0026 Apego",
        "icon":  "users",
        "accentColor":  "rose",
        "protocolPrefix":  "DM-REL-",
        "instruction":  "Leia cada afirmação com atenção e assinale a opção que melhor representa sua experiência habitual.",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Discordo Totalmente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Discordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Neutro / Às Vezes",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Concordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Concordo Totalmente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
    
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Sinto-me à vontade e valorizo a conexão próxima.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Preocupo-me que meu parceiro(a) não queira ser tão próximo(a) quanto eu gostaria.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Sinto-me um pouco desconfortável e prefiro manter certa independência.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Desejo muito a intimidade, mas ao mesmo tempo tenho medo de me machucar.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Respeitar sua necessidade, confiando que isso não afeta nosso vínculo.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Sentir ansiedade e medo de que seja um sinal de que ele(a) está se afastando.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Sentir um certo alívio e aproveitar a oportunidade para ter meu próprio espaço.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Ficar confuso(a) e inseguro(a), sem saber se devo me aproximar ou me afastar.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Tentar comunicar meus sentimentos e entender o ponto de vista do outro para resolver o problema.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Ficar muito reativo(a) emocionalmente e ter medo de que o conflito leve ao abandono.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Me fechar ou me afastar para evitar o confronto direto.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Reagir de forma imprevisível, às vezes com raiva, outras vezes me retraindo completamente.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Sinto-me confortável com a interdependência mútua em um relacionamento.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Gosto quando os outros dependem de mim, mas me preocupo se posso depender deles.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Prefiro ser autossuficiente e não gosto da ideia de depender de alguém.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  16,
                          "text":  "É uma ideia que me assusta e me atrai ao mesmo tempo; é complicado.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  17,
                          "text":  "Procuro meu parceiro(a) ou amigos próximos para obter conforto e apoio.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  18,
                          "text":  "Busco intensamente o apoio dos outros, mas me preocupo em ser um fardo.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  19,
                          "text":  "Prefiro lidar com meus problemas sozinho(a), sem envolver outras pessoas.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  20,
                          "text":  "Hesito em procurar apoio, pois não sei que tipo de reação vou receber.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  21,
                          "text":  "Uma fonte de segurança, crescimento e felicidade, apesar dos desafios.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  22,
                          "text":  "O centro da minha vida, mas também uma fonte constante de preocupação e insegurança.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  23,
                          "text":  "Importantes, mas não devem comprometer minha liberdade e individualidade.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  24,
                          "text":  "Confusos, imprevisíveis e potencialmente dolorosos.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  25,
                          "text":  "Sinto a dor, mas confio na minha capacidade de me recuperar e encontrar a felicidade novamente.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  26,
                          "text":  "Sinto-me devastado(a) e questiono meu próprio valor, demorando muito para superar.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  27,
                          "text":  "Sinto-me mais aliviado(a) do que triste e foco rapidamente em outras áreas da minha vida.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  28,
                          "text":  "Sinto uma montanha-russa de emoções intensas e contraditórias, demorando a encontrar estabilidade.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  29,
                          "text":  "Faço de forma aberta e direta, esperando que sejam considerados.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  30,
                          "text":  "Faço, mas com receio de parecer carente ou exigente demais.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  31,
                          "text":  "Tenho dificuldade em fazer; prefiro não \u0027incomodar\u0027 ou criar expectativas.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      },
                      {
                          "id":  32,
                          "text":  "Não tenho clareza sobre minhas próprias necessidades, ou tenho medo de expressá-las.",
                          "domain":  "geral",
                          "domainLabel":  "geral",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  68,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  102,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  132,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  160,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "EASE",
        "code":  "",
        "shortTitle":  "EASE (Ansiedade Social e Evasão...)",
        "fullTitle":  "Escala de Ansiedade Social e Evasão Afetiva (EASE)",
        "cardDescription":  "15 itens. Escala clínica do acervo de testes espelhada para aplicação trancada.",
        "category":  "Relacionamentos \u0026 Apego",
        "icon":  "users",
        "accentColor":  "rose",
        "protocolPrefix":  "DM-REL-",
        "instruction":  "Para cada uma das 15 afirmações abaixo, selecione a opção que melhor descreve como você se sentiu e se comportou nas últimas duas semanas diante de situações sociais (reuniões, conversas, apresentações, encontros ou interações com desconhecidos). Seja sincero: não há respostas...",
        "options":  [
                        {
                            "value":  0,
                            "label":  "0 Nada",
                            "desc":  ""
                        },
                        {
                            "value":  1,
                            "label":  "1 Leve",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "2 Moderado",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "3 Intenso",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "4 Extremo",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
    
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Sinto meu coração acelerar, garganta seca ou mãos trêmulas quando preciso falar com alguém que não conheço bem.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Tenho receio de ficar visivelmente vermelho(a), suar ou demonstrar que estou nervoso(a) diante dos outros.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Sinto um aperto no estômago, náusea ou desconforto visceral horas antes de participar de um evento social.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Minha voz falha, oscila ou soa trêmula quando preciso expressar uma opinião em grupo.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Sinto uma tensão muscular generalizada (mandíbula travada, ombros rígidos) apenas por estar cercado de pessoas.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Tenho a sensação constante de que as pessoas estão prestando atenção nas minhas falhas ou me avaliando criticamente.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Depois de interagir socialmente, fico repassando mentalmente a conversa por horas, punindo-me pelo que disse ou deixei de dizer.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Tenho pavor de passar vergonha, parecer ridículo(a) ou dizer algo inadequado em público.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Costumo presumir que os outros estão desinteressados ou secretamente entediados quando falo com eles.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Sinto que qualquer erro social que eu cometa destruirá de forma irreversível a imagem que as pessoas têm de mim.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  11,
                          "text":  "Já cancelei compromissos importantes ou deixei de ir a encontros sociais simplesmente para não ter que interagir.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  12,
                          "text":  "Evito sustentar contato visual direto com as pessoas porque sinto que meu olhar me deixa vulnerável ou exposto(a).",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  13,
                          "text":  "Prefiro me calar e fingir concordância a expressar uma opinião discordante que possa gerar confronto ou atenção sobre mim.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  14,
                          "text":  "Uso o smartphone, fones de ouvido ou fico isolado em cantos de salas para evitar que alguém se aproxime para conversar.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      },
                      {
                          "id":  15,
                          "text":  "Deixo de frequentar cursos, oportunidades de trabalho ou lugares que gosto para não ter que interagir com outras pessoas.",
                          "domain":  "geral",
                          "domainLabel":  "Geral",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  17,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  33,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  47,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  60,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    },
    {
        "id":  "ESC_REGULACAO_EMOCIONAL",
        "code":  "",
        "shortTitle":  "Escala de Regulação Emocional (ERQ)",
        "fullTitle":  "Escala de Regulação Emocional (ERQ)",
        "cardDescription":  "10 itens (2 dim.). Cr, Es.",
        "category":  "Regulação Emocional",
        "icon":  "compass",
        "accentColor":  "teal",
        "protocolPrefix":  "DM-REG-",
        "instruction":  "Leia cada afirmação com atenção e assinale a opção que melhor representa sua experiência habitual.",
        "options":  [
                        {
                            "value":  1,
                            "label":  "Discordo Totalmente",
                            "desc":  ""
                        },
                        {
                            "value":  2,
                            "label":  "Discordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  3,
                            "label":  "Neutro / Às Vezes",
                            "desc":  ""
                        },
                        {
                            "value":  4,
                            "label":  "Concordo Parcialmente",
                            "desc":  ""
                        },
                        {
                            "value":  5,
                            "label":  "Concordo Totalmente",
                            "desc":  ""
                        }
                    ],
        "subscales":  [
                          {
                              "id":  "cr",
                              "label":  "Cr",
                              "desc":  "Dimensão Cr.",
                              "color":  "bg-teal-600"
                          },
                          {
                              "id":  "es",
                              "label":  "Es",
                              "desc":  "Dimensão Es.",
                              "color":  "bg-indigo-600"
                          }
                      ],
        "items":  [
                      {
                          "id":  1,
                          "text":  "Quando quero sentir mais emoções positivas (como alegria ou entusiasmo), eu mudo a forma como penso sobre a situação.",
                          "domain":  "cr",
                          "domainLabel":  "Cr",
                          "reverse":  false
                      },
                      {
                          "id":  2,
                          "text":  "Eu guardo minhas emoções para mim mesmo(a).",
                          "domain":  "es",
                          "domainLabel":  "Es",
                          "reverse":  false
                      },
                      {
                          "id":  3,
                          "text":  "Quando quero sentir menos emoções negativas (como tristeza ou raiva), eu mudo a forma como penso sobre a situação.",
                          "domain":  "cr",
                          "domainLabel":  "Cr",
                          "reverse":  false
                      },
                      {
                          "id":  4,
                          "text":  "Quando estou sentindo emoções positivas, tomo cuidado para não demonstrá-las.",
                          "domain":  "es",
                          "domainLabel":  "Es",
                          "reverse":  false
                      },
                      {
                          "id":  5,
                          "text":  "Quando me deparo com uma situação estressante, eu me forço a pensar nela de uma forma que me ajude a manter a calma.",
                          "domain":  "cr",
                          "domainLabel":  "Cr",
                          "reverse":  false
                      },
                      {
                          "id":  6,
                          "text":  "Eu controlo minhas emoções não expressando o que realmente estou sentindo.",
                          "domain":  "es",
                          "domainLabel":  "Es",
                          "reverse":  false
                      },
                      {
                          "id":  7,
                          "text":  "Quando quero sentir mais emoções positivas, eu mudo o que a situação significa para mim.",
                          "domain":  "cr",
                          "domainLabel":  "Cr",
                          "reverse":  false
                      },
                      {
                          "id":  8,
                          "text":  "Eu controlo minhas emoções mudando a maneira como interpreto a situação em que me encontro.",
                          "domain":  "cr",
                          "domainLabel":  "Cr",
                          "reverse":  false
                      },
                      {
                          "id":  9,
                          "text":  "Quando estou sentindo emoções negativas, eu me esforço para não deixar transparecer.",
                          "domain":  "es",
                          "domainLabel":  "Es",
                          "reverse":  false
                      },
                      {
                          "id":  10,
                          "text":  "Quando quero sentir menos emoções negativas, eu tento mudar a forma como penso sobre o evento.",
                          "domain":  "cr",
                          "domainLabel":  "Cr",
                          "reverse":  false
                      }
                  ],
        "cutoffs":  [
                        {
                            "max":  21,
                            "label":  "Nível Baixo / Funcionalidade Preservada",
                            "badgeClass":  "bg-emerald-100 text-emerald-800 border-emerald-300",
                            "summary":  "Os indicadores avaliados situam-se na faixa basal ou adaptativa, sem evidência de sobrecarga clínica acentuada no momento."
                        },
                        {
                            "max":  32,
                            "label":  "Nível Leve a Moderado / Atenção Preventiva",
                            "badgeClass":  "bg-yellow-100 text-yellow-800 border-yellow-300",
                            "summary":  "Observam-se traços ou sintomas de intensidade leve a moderada que merecem monitoramento clínico e estratégias preventivas de regulação."
                        },
                        {
                            "max":  41,
                            "label":  "Nível Elevado / Impacto Funcional Relevante",
                            "badgeClass":  "bg-orange-100 text-orange-800 border-orange-300",
                            "summary":  "O padrão de respostas evidencia intensidade elevada com provável repercussão sobre o funcionamento emocional, cognitivo ou relacional, sugerindo intervenção clínica direcionada."
                        },
                        {
                            "max":  50,
                            "label":  "Nível Muito Elevado / Prioridade Clínica",
                            "badgeClass":  "bg-red-100 text-red-800 border-red-300",
                            "summary":  "Pontuação em faixa crítica, indicando sofrimento ou desregulação acentuada. Recomenda-se investigação neuropsicológica aprofundada e acompanhamento psicoterapêutico estruturado."
                        }
                    ],
        "references":  [
                           "American Psychiatric Association (2023). \u003cem\u003eManual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5-TR)\u003c/em\u003e. Porto Alegre: Artmed.",
                           "Magalhães, D. (2026). \u003cem\u003eAcervo de Instrumentos Psicoeducativos e Rastreio Clínico em Neuropsicologia\u003c/em\u003e. Guaranésia: Clínica Deo Magalhães (CRP 04/42784)."
                       ]
    }
];
