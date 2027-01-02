/**
 * NEXUS VAULT — Aba 5: Gerador Estruturado de Cenas Terapêuticas e Contos Noturnos
 * Arquivo Canônico: 'nexus-vault/js/tab-contos.js'
 * 100% Client-Side • Zero-Backend • LGPD Compliant • Leitor Âmbar Offline Low-Blue-Light
 *
 * Módulos Integrados:
 *   • Banco Expandido de 600 Metáforas Terapêuticas Comportamentais & Regulação Autonômica
 *   • 20 Cenários Poéticos de Biomas Brasileiros e Céu Noturno
 *   • Motor Modular Instantâneo de Geração Offline em 4 Atos Fluidos (Adaptado por Faixa Etária & Tom Narrativo) + Metáforas Pessoais Salvas
 *   • Sintetizador Acústico Web Audio API Pré-Sono (Ruído Marrom, Chuva Mansa, Ondas, Grilos) com Sleep Timer
 *   • Leitor Âmbar Imersivo com 6 Paletas Térmicas Melatonina, Dimmer Noturno Seguro, Wake Lock, Auto-Scroll Lento, Gestos Touch e Persistência Offline
 */
(function (global) {
    'use strict';

    // =========================================================================
    // 1. BANCO DE 600 METÁFORAS TERAPÊUTICAS COMPORTAMENTAIS INFANTIS
    // =========================================================================
    const STORY_THEMES = {
        frustracao: {
            label: '1. Frustração (Quando algo sai diferente do plano)',
            defaultMetaphor: 'A semente de ipê-dourado que precisou descansar na terra macia quando a chuva atrasou, descobrindo que raízes calmas florescem mais fortes.',
            defaultQuestion: 'Qual foi uma coisinha que hoje pareceu difícil, mas que o seu coração aprendeu a esperar com calma?',
            challengeAct: 'tentou construir uma ponte de gravetos brilhantes, mas uma brisa travessa soprou três vezes e desmontou o caminho bem no meio da brincadeira. O peito ficou apertado e as mãozinhas quiseram desistir na mesma hora.',
            breathCue: 'inspirou sentindo o cheiro doce da mata por quatro tempos lentos… e soprou devagarinho como quem embala uma folha pousando na água.'
        },
        espera: {
            label: '2. Espera & Paciência (O tempo orgânico das coisas boas)',
            defaultMetaphor: 'O casulo dourado na galhada silenciosa, que não pode ser aberto com pressa porque cada minuto quietinho pinta mais uma cor nas asas.',
            defaultQuestion: 'O que será gostoso imaginar crescendo devagarinho enquanto a gente descansa esta noite?',
            challengeAct: 'queria muito ver a flor-da-noite abrir suas pétalas prateadas imediatamente, batendo o pezinho no chão macio porque esperar parecia demorar um século inteiro.',
            breathCue: 'pôs a mão na barriga morna, puxou o ar bem mansinho contando um, dois, três… e soltou num suspiro comprido e tranquilo.'
        },
        coragem: {
            label: '3. Coragem Diante do Novo (Passos pequenos e seguros)',
            defaultMetaphor: 'A lanterninha do coração: ela não precisa iluminar a floresta inteira de uma vez, só precisa clarear o próximo passinho bem diante dos pés.',
            defaultQuestion: 'Onde você sente morar a sua lanterninha de coragem quando dá um passo novo?',
            challengeAct: 'chegou diante de uma trilha nova onde as árvores faziam sombras compridas e sons diferentes. Mesmo com curiosidade, deu meio passo para trás sentindo um friozinho na barriga.',
            breathCue: 'encheu o peito de ar fresco como um guardião tranquilo e soltou devagar, percebendo que os pés estavam firmes e seguros.'
        },
        separacao: {
            label: '4. Separação / Transição de Rotina (O Fio Dourado Invisível)',
            defaultMetaphor: 'O fio invisível de luz dourada que liga dois corações que se amam: ele estica por qualquer distância sem nunca arrebentar e sempre traz de volta o abraço.',
            defaultQuestion: 'Se você tocar o seu peito agora, consegue sentir o quentinho do nosso fio dourado guardado aí dentro?',
            challengeAct: 'precisava atravessar para uma clareira diferente na manhã seguinte e sentiu saudade adiantada, querendo guardar todo o carinho dentro do bolso para não faltar.',
            breathCue: 'abraçou os próprios ombros bem macio, puxou o ar sentindo o carinho guardado no peito e soprou suave como uma canção de ninar.'
        },
        raiva: {
            label: '5. Raiva & Vulcão Interno (Sopro que esfria a brasa)',
            defaultMetaphor: 'A pedrinha vulcânica que fica quente demais quando se assusta, mas que ao mergulhar no riacho da respiração longa se transforma num cristal liso e fresquinho.',
            defaultQuestion: 'Como o seu corpo fica gostoso e levinho depois que o vulcãozinho esfria e vira brisa?',
            challengeAct: 'sentiu uma onda muito quente subir da barriga até as bochechas quando nada saía do seu jeito, como se um pequeno vulcão quisesse soltar faíscas para todo lado.',
            breathCue: 'soprou comprido e suave pela boca três vezes seguidas, vendo cada faísca quente virar poeira prateada de estrelas.'
        },
        medo_escuro: {
            label: '6. Medo do Escuro (A noite como cobertor protetor)',
            defaultMetaphor: 'A noite é apenas o cobertor azul-marinho da natureza: ela apaga as luzes fortes só para as estrelas e os sonhos bonitos conseguirem aparecer.',
            defaultQuestion: 'Qual estrela mansa vai cuidar do seu sono enquanto os seus olhinhos descansam?',
            challengeAct: 'olhou para os cantinhos sombreados quando o sol se escondeu e imaginou formas estranhas nas folhas, querendo que o dia nunca terminasse.',
            breathCue: 'fechou os olhos por um segundo, ouviu a música calma da própria respiração lenta e sentiu o escuro macio abraçar o descanso.'
        },
        ciume_partilha: {
            label: '7. Ciúme / Partilha Afetiva (O coração que estica sem dividir)',
            defaultMetaphor: 'A luz de uma vela carinhosa: quando ela acende outra vela vizinha, o seu próprio fogo não diminui; pelo contrário, o quarto todo fica duas vezes mais quentinho e iluminado.',
            defaultQuestion: 'Como o amor cresce ainda mais quando a gente descobre que cabe todo mundo no mesmo abraço?',
            challengeAct: 'viu os carinhos serem divididos com outro bichinho na clareira e sentiu um aperto cinzento no peito, como se o seu cantinho estivesse ficando pequeno.',
            breathCue: 'puxou o ar enchendo o peito até sentir que o coração é uma casa gigante sem portas trancadas, soltando o ar com um sorriso sereno.'
        },
        perfeccionismo: {
            label: '8. Perfeccionismo & Medo de Errar (O rascunho de asas)',
            defaultMetaphor: 'A borboleta que começou com asas pequeninas e dobradas: nenhuma flor no jardim pergunta se uma pétala entortou no vento, porque a beleza está na vida dançando.',
            defaultQuestion: 'O que o seu coração sentiu de bom quando você se deu conta de que tentar já é uma vitória linda?',
            challengeAct: 'apagou o desenho de terra três vezes seguidas porque uma linha não ficou reta como queria, com vontade de rasgar a folha e não brincar mais.',
            breathCue: 'soltou as mãos bem moles ao lado do corpo, respirou fundo deixando a perfeição ir embora e acolheu o desenho com ternura.'
        },
        hiperatividade_sono: {
            label: '9. Desaceleração & Energia no Fim do Dia (O motorzinho do vagalume)',
            defaultMetaphor: 'O vagalume que correu o dia todo acendendo e apagando sua luzinha dourada, mas que para conseguir brilhar amanhã precisa pousar suave na folha de orvalho e apagar o motor.',
            defaultQuestion: 'Se o seu corpinho fosse um barquinho chegando na beira da praia, onde ele mais gosta de encostar para relaxar?',
            challengeAct: 'sentia as perninhas e os pensamentos pulando sem parar de um galho para o outro, como se a noite fosse dia e o descanso não pudesse chegar.',
            breathCue: 'deitou a cabeça no travesseiro, inspirou contando os pezinhos relaxando… soltou o ar sentindo a gravidade puxar o corpo num abraço fofo.'
        },
        tristeza_acolhida: {
            label: '10. Tristeza & Saudade Suave (A nuvenzinha de chuva boa)',
            defaultMetaphor: 'A nuvenzinha cinza que chora gotas mansas sobre a terra: depois que a chuva passa devagar, a terra fica perfumada e brotam sementinhas de alegria nova.',
            defaultQuestion: 'Você sabe que não tem problema nenhum ficar quietinho e com vontade de chorar um pouco no colinho seguro?',
            challengeAct: 'perdeu uma folhinha dourada especial trazida pelo vento e sentiu uma vontade quieta de não falar com ninguém, com o peito nublado de chuva.',
            breathCue: 'deixou um suspiro quentinho sair devagarzinho, recebendo um afago nas costas e sentindo a dorzinha virar carinho guardado.'
        },
        adaptacao_escola: {
            label: '11. Adaptação & Pertencimento (O voo e a volta para o ninho)',
            defaultMetaphor: 'O passarinho que sai do ninho para explorar galhos novos: ele voa pelo céu azul, faz amigos passarinhos e quando a tarde cai, o ninho acolhedor continua exatamente no mesmo lugar.',
            defaultQuestion: 'Qual foi uma brincadeira ou descoberta diferente que você viu hoje enquanto esteve fora do ninho?',
            challengeAct: 'ficou na porta da nova escolinha da floresta vendo todos os animais diferentes e sentiu vontade de correr de volta para os braços protetores da manhã.',
            breathCue: 'respirou fundo sentindo a coragem nas patinhas, tocou o coração para lembrar que o ninho espera por ele ao entardecer, e deu dois passos firmes.'
        },
        generosidade_desapego: {
            label: '12. Apego & Partilha de Brinquedos (O riacho que corre)',
            defaultMetaphor: 'O riacho transparente que deixa a água correr: a água fica sempre doce e pura porque viaja livre, enquanto poça parada e fechada fica turva.',
            defaultQuestion: 'Como é gostoso ver a alegria no rostinho de um amigo quando a gente empresta algo com amor?',
            challengeAct: 'segurou bem forte o barquinho de casca de noz quando outro bichinho se aproximou para ver, com medo de perder seu brinquedo favorito.',
            breathCue: 'olhou nos olhos gentis do amiguinho, respirou fundo sentindo paz e estendeu a mãozinha aberta com um gesto dócil.'
        },
        desconexao_telas: {
            label: '13. Desconexão Digital & Telas (O Sol que desliga os raios)',
            defaultMetaphor: 'O Sol dourado que recolhe cada raio brilhante ao entardecer para descansar nas colinas: ele desliga suas luzes fortes porque até o astro mais poderoso precisa dormir no escuro macio para acordar radiante.',
            defaultQuestion: 'Que imagem bonita o seu pensamento quer pintar quando as luzes das telas se apagam?',
            challengeAct: 'sentiu vontade de continuar olhando as cores rápidas da telinha mágica, com os olhinhos ardendo e o coração agitado querendo mais um pouquinho sem parar.',
            breathCue: 'fechou as pálpebras, respirou fundo sentindo um frescor gostoso entrar pelo nariz e soltou o ar imaginando uma cortina de veludo aconchegante descendo sobre os olhos.'
        },
        timidez_social: {
            label: '14. Timidez & Insegurança Social (A casinha do caracol)',
            defaultMetaphor: 'A conchinha do caracol que sabe a hora de guardar a cabecinha e a hora de espiar o mundo: não tem pressa nenhuma, quem gosta da gente espera com carinho o nosso tempo de sair.',
            defaultQuestion: 'Como é bom saber que você pode ser quietinho e ainda assim ser infinitamente amado e especial?',
            challengeAct: 'viu outros animais brincando em roda e ficou encolhido atrás do tronco, com as patinhas congeladas e a garganta travada sem conseguir dizer oi.',
            breathCue: 'abraçou o próprio peito com suavidade, inspirou sentindo segurança por dentro e soltou um suspiro mansa, sabendo que cada um tem seu tempo único.'
        },
        somatizacao_corpo: {
            label: '15. Nó na Garganta / Dorzinha Emocional na Barriga',
            defaultMetaphor: 'O balãozinho de sabão preso na barriga: ele só infla quando a gente guarda as palavrinhas que queriam ser ditas. Ao soprar com calma, a película se desfaz e vira perfume no ar.',
            defaultQuestion: 'Onde o seu corpinho mais gosta de receber carinho quando a barriga ou o peito ficam apertados?',
            challengeAct: 'sentiu a barriguinha dar nós e a garganta ficar seca antes da hora de dormir, como se uma pedra pequenininha estivesse parada bem no meio do peito.',
            breathCue: 'pôs as duas mãozinhas na barriga, sentiu o ar entrar quentinho como chá de camomila e soprou devagar, sentindo cada músculo derreter feito manteiga.'
        },
        luto_memoria: {
            label: '16. Memória Afetiva & Perda (A Caixinha de Estrelas)',
            defaultMetaphor: 'A caixinha de prata invisível que mora dentro do coração: tudo o que a gente ama de verdade fica guardado ali dentro para sempre em forma de estrela, e nada no universo pode apagar.',
            defaultQuestion: 'Qual lembrança gostosa faz o seu peito ficar quentinho como se quem você ama estivesse abraçando você agora?',
            challengeAct: 'olhou para o cantinho onde o brinquedo favorito ou o bichinho querido costumava ficar e sentiu um vazio comprido, com os olhinhos cheios de lágrimas mansas.',
            breathCue: 'levou a mãozinha ao lado esquerdo do peito, sentiu as batidinhas calmas do coração e soprou com ternura, mandando um abraço de luz pelo pensamento.'
        },
        autoestima_valor: {
            label: '17. Sentir-se Pequeno & Autoestima (A formiguinha e a flor)',
            defaultMetaphor: 'A formiguinha sábia que carregava uma pétala inteira de girassol: o tamanho do corpo nunca limitou a grandeza da sua coragem e da sua bondade.',
            defaultQuestion: 'Você percebe como o mundo fica mais alegre e bonito só porque você existe exatamente do seu jeitinho?',
            challengeAct: 'ouviu os bichos grandes pularem alto e sentiu que era pequeno demais para fazer coisas importantes, com vontade de se esconder debaixo de uma folha seca.',
            breathCue: 'ergueu a cabecinha de manso, inspirou enchendo o peito com o ar do universo e soltou com um sorriso orgulhoso, sentindo-se precioso e único.'
        },
        medo_tempestades: {
            label: '18. Medo de Trovões & Chuva Forte (O tambor da terra)',
            defaultMetaphor: 'O tambor dos gigantes da serra: eles tocam lá no alto para chamar as nuvens que lavam as folhas e dão de beber aos riachos. Debaixo do teto seguro, é só uma música que embala o sono.',
            defaultQuestion: 'Se os trovões fossem só um tambor tocando uma canção de ninar bem longe, qual som gostoso a gente ouve aqui dentro do quarto?',
            challengeAct: 'ouviu o estrondo do trovão fazer tremer o vidro da janela e puxou o lençol até o nariz, com o coração batendo rápido como as asas de um beija-flor.',
            breathCue: 'encolheu os ombrinhos e depois soltou tudo de uma vez com um suspiro longo, sentindo o peso gostoso do cobertor e o abrigo seguro da casa.'
        },
        sobrecarga_sensorial: {
            label: '19. Sobrecarga Sensorial / Barulhos & Agitação (A concha da tartaruguinha)',
            defaultMetaphor: 'A conchinha macia da tartaruga: quando o mundo lá fora faz sons altos demais e luzes fortes, ela pode recolher as patinhas para dentro do seu refúgio aveludado e ficar no silêncio manso até o coração sossegar.',
            defaultQuestion: 'Como é gostoso fechar os olhinhos agora e sentir o silêncio fofo abraçar os seus pensamentos?',
            challengeAct: 'ouviu muitos sons misturados na festa da floresta, com passos rápidos e conversas altas que faziam a cabecinha doer e as orelhas arderem de tanto barulho.',
            breathCue: 'tapou os ouvidos bem de leve com as mãos macias, puxou o ar fresquinho contando quatro tempos e soltou num suspiro de veludo, sentindo a tranquilidade voltar.'
        },
        expressao_timidez: {
            label: '20. Medo de Falar na Roda / Expressão com Amor (A flautinha do grilo)',
            defaultMetaphor: 'A flautinha de bambu do grilo cantor: ela não precisa tocar alto como o trovão para ser linda; um sopro doce e miudinho é capaz de emocionar a mata inteira com sua verdade singela.',
            defaultQuestion: 'Qual segredo ou história gostosa você mais gosta de contar quando se sente bem seguro e acolhido?',
            challengeAct: 'viu todos os animais sentados em roda esperando pela sua fala, sentiu a garganta dar um nó seco e as bochechas esquentarem como duas amoras maduras.',
            breathCue: 'pôs a mão no peito para sentir o calor do coração, puxou o ar bem devagarzinho e soltou soprando uma melodia mansa que destravou o sorriso.'
        },
        chegada_irmaozinho: {
            label: '21. Novo Bebê / Irmãozinho na Família (O ninho que ganha mais um ramo)',
            defaultMetaphor: 'A copa da sumaúma ancestral: quando nasce um galhinho novo, a árvore não tira a seiva de nenhum outro ramo; pelo contrário, suas raízes bebem mais água da terra e o abraço verde fica duas vezes mais generoso.',
            defaultQuestion: 'Como o amor da nossa família é mágico e consegue crescer cada dia mais sem faltar para ninguém?',
            challengeAct: 'olhou para o novo bebezinho no colo protetor e sentiu um friozinho estranho na barriga, com medo de que não sobrasse colo suficiente para o seu próprio descanso.',
            breathCue: 'aninhou-se bem pertinho do abraço protetor, respirou fundo sentindo o cheiro de carinho e soltou o ar sentindo-se infinitamente insubstituível e amado.'
        },
        transicao_rotina_tea: {
            label: '22. Mudança Imprevista de Rotina / Flexibilidade (A ponte de cipó e flores)',
            defaultMetaphor: 'O riacho da montanha que encontrou uma pedra grande no meio da trilha: em vez de brigar com a rocha, fez uma curva graciosa pelo musgo fresco e descobriu uma cachoeirinha linda que ninguém conhecia.',
            defaultQuestion: 'Que surpresa gostosa a gente pode descobrir quando a rota do dia muda um pouquinho?',
            challengeAct: 'descobriu que a brincadeira planejada precisou ser cancelada por causa da chuva inesperada, e o peito endureceu como gesso querendo que o tempo voltasse atrás.',
            breathCue: 'soltou o pescoço e os ombrinhos para os lados bem moles, encheu a barriga de ar macio e soltou soprando a rigidez para longe como plumas ao vento.'
        },
        pesadelos_monstros: {
            label: '23. Medo de Pesadelos & Monstros Noturnos (O sopro de luz prateada)',
            defaultMetaphor: 'A lanterna de cristal dos guardiões da noite: ela mostra que aquela sombra comprida na parede era apenas a orelha comprida do coelhinho de pelúcia dormindo na beira da cama.',
            defaultQuestion: 'Você sabe que este quarto é um castelo seguro e que nenhum sonho ruim pode entrar no nosso abraço?',
            challengeAct: 'acordou assustado imaginando uma criatura estranha no canto do quarto escuro, com as perninhas tensas e o coração batendo forte no peito.',
            breathCue: 'segurou firme a mão protetora ao seu lado, puxou o ar sentindo a luz suave das estrelas iluminar os olhos e soltou um suspiro quentinho e libertador.'
        },
        singularidade_diversidade: {
            label: '24. Orgulho da Singularidade & Neurodiversidade (O jacarandá das cores únicas)',
            defaultMetaphor: 'O jardim encantado onde cada flor tem um perfume e uma cor totalmente diferentes: a orquídea não tenta ser rosa, e a samambaia não quer dar frutos, porque o encanto da mata é cada uma brilhar do seu jeito único.',
            defaultQuestion: 'Qual é o superpoder ou detalhe do seu jeitinho que faz você ser uma pessoa tão especial e incrível?',
            challengeAct: 'percebeu que pensava e brincava de um modo diferente dos outros amiguinhos, sentindo-se como um peixinho tentando voar com os pássaros.',
            breathCue: 'abraçou o próprio peito com carinho, inspirou sentindo orgulho da sua própria imaginação brilhante e soltou um sorriso de paz e pertencimento.'
        },
        mentira_acolhimento: {
            label: '25. Medo da Punição & Verdade Curativa (A água límpida que lava a mancha)',
            defaultMetaphor: 'O riacho transparente da floresta: quando cai uma folhinha de terra, a água não grita nem quebra; ela simplesmente corre límpida, lava a mancha com doçura e tudo volta a brilhar transparente.',
            defaultQuestion: 'Você sabe que pode sempre me contar tudo com calma, porque a verdade é um abraço que conserta qualquer coisa?',
            challengeAct: 'escondeu o que aconteceu com medo de ver uma cara brava, sentindo o peito pesar como se carregasse uma mochila cheia de pedras pontudas.',
            breathCue: 'respirou fundo deixando o ar entrar puro, soltou os ombrinhos e sentiu o alívio gostoso de poder ser totalmente sincero e acolhido.'
        },
        despedida_fase: {
            label: '26. Mudança de Fase & Desapego Carinhoso (A jaquetinha que virou asas)',
            defaultMetaphor: 'O passarinho que adorava seu galho de bebê, mas que ao sentir as penas fortes percebeu que voar pelo céu aberto é ainda mais lindo do que ficar só no ninho.',
            defaultQuestion: 'Que coisa nova e gostosa você aprendeu a fazer que mostra como você já cresceu com coragem?',
            challengeAct: 'olhou para um brinquedo de quando era bem pequenininho e sentiu uma saudade esquisita, querendo que o tempo andasse para trás feito caranguejo.',
            breathCue: 'abraçou a lembrança com ternura, puxou o ar sorrindo e soprou suave como quem sopra uma semente de dente-de-leão rumo ao futuro.'
        },
        ansiedade_domingo: {
            label: '27. Ansiedade Antecipatória de Domingo / Nova Semana (O barquinho do agora)',
            defaultMetaphor: 'O barquinho de madeira na lagoa tranquila: ele não precisa navegar na água da próxima quarta-feira nem do mês que vem; ele só precisa flutuar suave na aguinha morna desta noite aqui.',
            defaultQuestion: 'Se amanhã for um presente surpresa guardado numa caixinha, o que a gente faz agora para descansar bem o corpinho?',
            challengeAct: 'começou a pensar em tudo o que precisava fazer na escolinha nos próximos dias, com a cabecinha acelerada feito locomotiva sem freio.',
            breathCue: 'deitou a bochecha no travesseiro macio, fechou os olhinhos, respirou bem devagar e pensou: agora é só o meu cobertor e o meu descanso.'
        },
        perder_jogos: {
            label: '28. Frustração em Jogos & Espírito Lúdico (A ciranda onde o riso vale mais)',
            defaultMetaphor: 'A roda da ciranda dos vaga-lumes: o mais gostoso da dança não é quem chega primeiro, mas sim dar as mãos, rodopiar e dar gargalhada quando todo mundo cai na relva macia.',
            defaultQuestion: 'Você percebe como o jogo mais divertido do mundo é aquele em que a gente brinca com carinho e se diverte junto?',
            challengeAct: 'perdeu a rodada da brincadeira e cruzou os braços com a boca amarrada, sentindo que se não vencesse nada mais valia a pena.',
            breathCue: 'soprou forte como quem sopra um balão de ar quente, desfez o nó do peito e sentiu a alegria de brincar de novo renascer leve.'
        },
        tiques_inquietacao: {
            label: '29. Inquietação Motora & Desaceleração Fisiológica (Os juncos da lagoa mansa)',
            defaultMetaphor: 'Os juncos verdes na margem do lago: quando o vento forte passa eles balançam ligeiro, mas assim que a brisa da noite chega, eles repousam imóveis espelhando a lua no silêncio.',
            defaultQuestion: 'Como o seu corpinho vai derretendo gostoso no colchão, como cera de vela morna descansando?',
            challengeAct: 'sentia os dedinhos, os pezinhos e o pescoço querendo se mexer sem parar, como se pequenas formiguinhas elétricas estivessem dançando na pele.',
            breathCue: 'esticou os braços e pernas bem compridos por cinco segundos e soltou tudo de uma vez num suspiro mole, sentindo o peso aconchegante da gravidade.'
        },
        gratidao_sono: {
            label: '30. Gratidão do Fim do Dia & Ritual de Boa-Noite (A cesta de vaga-lumes dourados)',
            defaultMetaphor: 'A cestinha invisível que a gente guarda no peito: antes de dormir, colocamos nela três momentos gostosos do dia, e cada um vira um vaga-lume dourado que brilha suave a noite inteira.',
            defaultQuestion: 'Quais foram três coisinhas simples de hoje que deixaram o seu coração quentinho de alegria?',
            challengeAct: 'lembrou de uma coisinha chata que aconteceu à tarde e quase esqueceu de todos os abraços, risadas e brincadeiras boas que também viveu.',
            breathCue: 'sorriu de olhos fechados, respirou fundo sentindo o calor dos momentos bons e soltou um agradecimento baixinho e tranquilo.'
        },
        autonomia_pequenos: {
            label: '31. Desejo de Autonomia & "Eu Faço Sozinho" (A avezinha das asas firmes)',
            defaultMetaphor: 'A avezinha jovem que aprende a quebrar a sementinha com o próprio bico: ela tenta uma, duas vezes com paciência, sabendo que quando precisar de ajuda tem sempre uma asa grande por perto.',
            defaultQuestion: 'Qual é uma coisa que você já consegue fazer sozinho com orgulho e segurança?',
            challengeAct: 'ficou zangado quando alguém tentou ajudá-lo a amarrar o sapato, querendo provar que já conseguia fazer tudo sozinho sem ninguém falar nada.',
            breathCue: 'respirou devagar sentindo a força nas mãozinhas, lembrou que pedir ajuda não diminui a nossa força e soltou um suspiro de serenidade.'
        },
        injustica_compreensao: {
            label: '32. Sentimento de "Não é Justo" & Equilíbrio (A balança sábia da montanha)',
            defaultMetaphor: 'A balança da coruja sábia da serra: às vezes um dia ganha um doce e outro dia ganha um descanso; a vida não é igualzinha em cada minuto, mas no final cabe todo o carinho e o cuidado do mundo.',
            defaultQuestion: 'O que o seu coração sente quando descobre que cada momento tem a sua hora certa e o seu presente?',
            challengeAct: 'ouviu um "agora não" para um passeio e achou o mundo a coisa mais injusta da galáxia, querendo bater o pé e gritar com o vento.',
            breathCue: 'pôs a mãozinha no peito, respirou sentindo o amor firme que cuida dos limites e soltou o ar sentindo paz e confiança no abraço protetor.'
        },
        birra_desregulacao: {
            label: '33. Birra & Desregulação Autonômica (A onda gigante que vira maré mansa)',
            defaultMetaphor: 'A onda gigante da praia que parecia querer derrubar os castelos de areia, mas que ao se espalhar na relva macia vai ficando fininha, transparente e morna até virar um espelho d’água onde a lua se deita tranquila.',
            defaultQuestion: 'Como o seu corpinho sente o alívio gostoso quando o choro forte vai embora e sobra só um abraço quentinho?',
            challengeAct: 'sentiu uma tempestade de vento quente soprar por dentro do peito, fazendo as mãos tremerem e a voz querer gritar bem alto porque nada cabia na paciência daquele instante.',
            breathCue: 'deitou a bochecha no peito protetor, sentiu o ar entrar quentinho como um cobertor e soltou um suspiro longo, sentindo a onda brava virar aguinha mansa.'
        },
        ansiedade_desempenho: {
            label: '34. Ansiedade de Desempenho & Avaliações Escolares (O pássaro que canta sem plateia)',
            defaultMetaphor: 'O sabiá-laranjeira no alto do galho florido: ele não canta para ganhar nota ou medalha de ninguém; canta simplesmente porque a música mora bonita dentro dele e voar é a sua alegria verdadeira.',
            defaultQuestion: 'Você sabe que o seu valor não depende de nenhuma nota ou prova, porque você já é precioso e amado do jeitinho que é?',
            challengeAct: 'pensou na tarefinha difícil da manhã seguinte e sentiu um friozinho apertado na garganta, com medo de esquecer as respostas e não conseguir acertar tudo.',
            breathCue: 'fechou os olhos, inspirou o ar fresco da noite enchendo o peito de calma e soltou o ar devagarzinho, lembrando que errar é só o jeito que a inteligência usa para aprender coisas novas.'
        },
        ciume_amigos: {
            label: '35. Exclusão em Brincadeiras & Ciúme de Amigos (O bosque das muitas árvores)',
            defaultMetaphor: 'O bosque encantado onde cabem todas as árvores: o jacarandá não fica triste quando a mangueira dá frutos, porque a mata inteira precisa da sombra, do perfume e do encanto de cada um para ser um refúgio acolhedor.',
            defaultQuestion: 'Como é bom lembrar que o seu espaço no coração dos amigos e de quem ama você é único e nunca pode ser tirado?',
            challengeAct: 'viu os amiguinhos cochichando e brincando em outra ponta da clareira e sentiu um aperto no peito, achando que ninguém mais se importava com a sua companhia.',
            breathCue: 'abraçou os joelhinhos devagar, respirou sentindo o próprio ar puro e doce preencher o coração, e lembrou de todos os sorrisos sinceros que já iluminaram o seu dia.'
        },
        atencao_dividida_pais: {
            label: '36. Disputa de Atenção dos Cuidadores (A lareira que aquece todos os cantos)',
            defaultMetaphor: 'O fogo manso da lareira da cabana: quando mais alguém se senta ao redor do tapete, o calor não diminui para quem já estava ali; o calor se espalha ainda mais gostoso e todo mundo fica protegido do frio juntos.',
            defaultQuestion: 'Você sente como o amor dos seus pais é infinito como o céu estrelado e cabe inteirinho ao seu redor em cada respiração?',
            challengeAct: 'sentiu vontade de chamar os pais dez vezes seguidas quando eles precisavam conversar com outra pessoa, com medo de que a atenção deles sumisse se ficasse em silêncio.',
            breathCue: 'pôs a mão no centro do peito, sentiu o calorzinho do amor que nunca vai embora e soltou o ar com a certeza de que está sempre seguro no mesmo ninho.'
        },
        medo_medico_injecao: {
            label: '37. Medo de Consultas Médicas & Vacinas (O escudo dos pequenos guerreiros)',
            defaultMetaphor: 'A gotinha de poção mágica guardada no escudo de luz: aquela picadinha pequenina de formiguinha dura só dois segundos, mas é um exército de escudos prateados que defende o corpinho contra qualquer fraqueza por anos inteiros.',
            defaultQuestion: 'Onde o seu corpinho guarda a coragem de leão para enfrentar um segundo de picadinha e depois ganhar um abraço de herói?',
            challengeAct: 'lembrou da salinha branca do médico e sentiu as perninhas congelarem com vontade de fugir para baixo da cama só de ver o estetoscópio gelado.',
            breathCue: 'apertou a mão quentinha de quem ama você, puxou o ar como quem cheira uma flor mágica e soprou como quem apaga uma velinha de aniversário, vencendo o medo num piscar de olhos.'
        },
        desapego_objeto_transicao: {
            label: '38. Desapego da Chupeta ou Objeto de Transição (A caixinha das lembranças queridas)',
            defaultMetaphor: 'O barquinho de papel que a gente solta no riacho manso: ele cumpriu sua missão linda de nos acalmar quando éramos bebês, e agora viaja livre enquanto nossas mãozinhas crescidas aprendem a segurar brinquedos ainda mais incríveis.',
            defaultQuestion: 'Qual é a brincadeira mais divertida que você adora fazer agora que já é uma criança maior e forte?',
            challengeAct: 'olhou para o objeto pequenino que sempre guardava na boca ou no colo e sentiu uma insegurança boba, sem saber como conseguiria adormecer sem aquele apoio antigo.',
            breathCue: 'abraçou o travesseiro macio bem apertadinho, respirou o perfume gostoso do quarto seguro e soltou o ar sentindo a força que já nasceu dentro do seu próprio peito.'
        },
        luto_pet: {
            label: '39. Perda de um Animalzinho Querido (A constelação dos amigos eternos)',
            defaultMetaphor: 'A estrelinha travessa que pisca lá no alto do céu: todo bichinho que parte da terra ganha asas de luz e corre por prados verdes sem fim, e sempre que a gente olha para o céu noturno, aquela luzinha carinhosa está abanando o rabinho de volta.',
            defaultQuestion: 'Qual é a lembrança mais divertida e engraçada do seu amiguinho que faz você sorrir por dentro com saudade gostosa?',
            challengeAct: 'olhou para o cantinho onde o bichinho costumava dormir encolhidinho e sentiu um silêncio doído, com uma lágrima descendo quentinha pela bochecha.',
            breathCue: 'deixou a lágrima escorrer sem medo, respirou fundo guardando toda a alegria daquele amor no coração e soprou mandando um beijinho de luz para as estrelas.'
        },
        seletividade_alimentar: {
            label: '40. Seletividade Alimentar & Curiosidade Sensorial (O banquete dos exploradores da floresta)',
            defaultMetaphor: 'O urso sábio que descobre novos frutos nas margens da floresta: ele não precisa comer tudo de uma vez; ele primeiro olha a cor bonita, cheira de mansinho, toca com a pontinha da pata e descobre sabores mágicos que dão superpoderes aos músculos.',
            defaultQuestion: 'Que cor ou textura diferente de comida nova foi legal você espiar ou cheirar hoje com curiosidade?',
            challengeAct: 'viu uma comidinha de cor verde ou diferente no prato e virou o rosto na hora, empurrando o garfo com birra antes mesmo de cheirar o sabor.',
            breathCue: 'respirou fundo sentindo o cheirinho gostoso da comida feita com carinho, relaxou a mandíbula e pensou: sou um explorador corajoso que pode experimentar devagarzinho.'
        },
        combinados_familiares: {
            label: '41. Cumprir Combinados & Cooperação Familiar (A bússola do navio em águas mansas)',
            defaultMetaphor: 'A bússola dourada do capitão da floresta: os combinados familiares não são correntes para prender, mas faróis que avisam onde estão as pedras para o barco navegar seguro e todo mundo chegar feliz na ilha dos brinquedos.',
            defaultQuestion: 'Qual foi um combinado gostoso que você ajudou a cumprir hoje e deixou todo mundo em casa com o coração quentinho?',
            challengeAct: 'quando ouviu que a hora da brincadeira tinha chegado ao fim para tomar banho e jantar, sentiu vontade de cruzar os braços e fingir que não ouviu o chamado.',
            breathCue: 'fechou os olhos, respirou contando mentalmente até quatro lembrando que quem sabe cooperar navega com firmeza, e estendeu a mãozinha com um sorriso confiante.'
        },
        perdao_reparacao: {
            label: '42. Reparação e Autoacolhimento após o Erro (A borracha mágica do carinho)',
            defaultMetaphor: 'O caderno dos pequenos pintores das estrelas: quando um traço sai torto no papel, a gente não joga a folha fora; a gente usa a borracha macia do abraço, pede desculpas e desenha uma borboleta colorida por cima.',
            defaultQuestion: 'Como é bom saber que quando a gente erra uma coisinha, um abraço de desculpa deixa tudo limpo e leve outra vez?',
            challengeAct: 'derrubou sem querer a torre de blocos ou falou uma palavra ríspida no momento de aperto, e logo sentiu um nó gelado na garganta, achando que todo mundo ficaria bravo para sempre.',
            breathCue: 'colocou a mão sobre o peito, soltou um suspiro comprido e suave sentindo que errar faz parte do aprendizado de todos os guardiões gentis.'
        },
        coragem_pedir_ajuda: {
            label: '43. Pedir Ajuda sem Medo (O canto de chamado dos passarinhos)',
            defaultMetaphor: 'Os filhotes de arara-azul na copa mais alta: eles não tentam carregar a semente mais pesada sozinhos. Quando a patinha cansa, eles abrem as asas e soltam um piado doce para a mãe e o pai voarem juntos ao lado.',
            defaultQuestion: 'Quando você precisa de uma mãozinha amiga, quem é a pessoa que você mais gosta de chamar com carinho?',
            challengeAct: 'tentou amarrar o tênis, alcançar um brinquedo no alto ou resolver uma tarefa difícil sozinho, ficando com os olhos cheios de água porque parecia difícil demais para um par de mãos apenas.',
            breathCue: 'respirou bem fundo, relaxou os ombros e percebeu que pedir ajuda com voz calma é o maior sinal de sabedoria e coragem.'
        },
        paciencia_irmaos: {
            label: '44. Convivência Fraterna & Espaço Partilhado (Os dois barquinhos no mesmo rio)',
            defaultMetaphor: 'Os dois pequenos castores na represa do riacho: quando um quer um galho e o outro quer o mesmo tronco, eles descobrem que juntando as forças conseguem construir um castelo d\'água duas vezes mais bonito e quentinho para dormir.',
            defaultQuestion: 'O que foi gostoso brincar ou conversar com seu irmão ou amiguinho hoje quando vocês dividiram com alegria?',
            challengeAct: 'viu o irmão ou o colega pegando o objeto que queria brincar bem naquela hora, e sentiu a mãozinha fechar querendo puxar de volta com força.',
            breathCue: 'soprou o ar devagarinho como quem sopra uma velinha mágica de aniversário, lembrando que a amizade vale mais do que qualquer brinquedo de plástico.'
        },
        desacelerar_corpo: {
            label: '45. Desaceleração Somática & Transição para o Sono (A locomotiva a vapor das estrelas)',
            defaultMetaphor: 'A locomotiva de brinquedo que viajou o dia inteiro apitando e correndo pelos trilhos de ferro: ao chegar na estação das nuvens douradas, o maquinista desliga o motor, o vapor sai num suspiro fofo e cada vagão pousa macio sobre o algodão da noite.',
            defaultQuestion: 'Qual pedacinho do seu corpo — os pezinhos, as pernas ou os ombros — está mais molinho e pronto para sonhar agora?',
            challengeAct: 'o relógio avisava que era hora de deitar, mas as perninhas ainda queriam pular na cama e os pensamentos continuavam rodando como um pião elétrico veloz.',
            breathCue: 'deitou a cabeça no travesseiro, soltou todo o peso do corpo sobre o colchão fofo e soltou o ar fazendo o som suave do vapor: ssshhhh… até tudo ficar imóvel e calmo.'
        },
        tolerancia_erro: {
            label: '46. Desfusão do Perfeccionismo & Flexibilidade (A teia de orvalho da aranha sábia)',
            defaultMetaphor: 'A pequena aranha tecelã da floresta: quando uma gota de chuva cai e deixa um fiozinho da teia torto, ela não desmancha tudo; ela nota que a gota brilha feito um diamante sob o luar justamente porque a teia é única e natural.',
            defaultQuestion: 'O que você fez hoje do seu jeitinho que ficou especial, mesmo sem ser perfeitinho?',
            challengeAct: 'estava desenhando ou montando um quebra-cabeça e, quando uma peça não encaixou reta como imaginava na cabeça, quis amassar o papel e jogar tudo no chão.',
            breathCue: 'olhou para o desenho com carinho, respirou fundo três vezes sentindo o ar fresco encher o peito e pensou: o meu melhor de hoje já é perfeito para o meu coração.'
        },
        despedida_telas: {
            label: '47. Despedida das Telas & Anoitecer Suave (O vilarejo dos olhinhos)',
            defaultMetaphor: 'O vilarejo encantado onde moram todas as cores: quando a lua sobe, o guardião apaga uma por uma as lanternas fortes das janelas para que os moradores consigam fechar as pálpebras em paz no escuro aveludado.',
            defaultQuestion: 'Qual sonho bonito você quer chamar para a sua cabecinha agora que os olhinhos descansam no escurinho macio?',
            challengeAct: 'queria continuar assistindo a mais um desenho brilhante na telinha, com os olhinhos piscando cansados e o corpo irritado querendo lutar contra a hora de dormir.',
            breathCue: 'fechou as pálpebras devagarinho, inspirou sentindo o ar fresco acalmar as bochechas e soltou num suspiro gostoso como quem desliga a última luzinha do castelo.'
        },
        irmandade_partilha: {
            label: '48. Conflitos de Convivência & Partilha de Espaço (Os dois riachos da mesma montanha)',
            defaultMetaphor: 'Os dois riachos transparentes que nascem no mesmo topo de serra: quando correm lado a lado, eles cantam uma melodia duas vezes mais alegre e descobrem que cabem todos os peixinhos e todas as brincadeiras na mesma correnteza de afeto.',
            defaultQuestion: 'Como o nosso abraço fica mais gostoso quando a gente decide rir e brincar junto sem disputar quem é o primeiro?',
            challengeAct: 'achou que o outro estava ocupando espaço demais no quarto e sentiu vontade de empurrar as almofadas e emburrar a carinha num canto.',
            breathCue: 'soltou o ar bem longo, tocou o próprio peito sentindo o calor do carinho fraterno e deu um sorriso manso que dissolveu a briga na hora.'
        },
        vozes_noite: {
            label: '49. Sons Noturnos Estranhos & Imaginação Serena (O vento artesão da madeira)',
            defaultMetaphor: 'O vento carpinteiro da serra: à noite ele passa suavemente pelas frestas das árvores e do telhado como quem afina uma viola caipira de madeira boa, tocando uma música de ninar que protege a casa.',
            defaultQuestion: 'Você sabe que cada estalo da casa é só a madeira descansando do calor do dia, exatamente como nós dois na cama quentinha?',
            challengeAct: 'ouviu um estalo na parede e o vento assobiar na janela, arregalando os olhos e achando que havia algo misterioso rondando o quarto.',
            breathCue: 'segurou bem firme a mão protetora ao lado, puxou o ar ouvindo o ritmo seguro da própria respiração e soltou relaxando os dedinhos dos pés até a testa.'
        },
        autocompaixao_pequenos: {
            label: '50. Autocompaixão Infantil & Dias Difíceis (O dia cinzento que ganha um abraço)',
            defaultMetaphor: 'A florzinha do campo que enfrentou um dia de vento forte e poeira: ela não fica zangada consigo mesma por ter dobrado um pouquinho as folhas; ela apenas recolhe as pétalas, descansa na noite fresca e sabe que amanhã o sol vai brilhar de novo para ela.',
            defaultQuestion: 'O que o seu coração mais precisa ouvir esta noite: que você é muito amado, ou que amanhã é uma página novinha em folha?',
            challengeAct: 'teve um dia em que quase tudo deu errado, levou bronca, tropeçou e achou que era a pessoa mais desastrada do mundo inteiro.',
            breathCue: 'abraçou o travesseiro com ternura, respirou fundo sentindo o abraço de perdão e acolhimento e soltou o ar dizendo baixinho: eu sou bom, eu sou querido, eu posso descansar.'
        },
        despedida_viagem: {
            label: '51. Volta para Casa & Fim de Passeio (A conchinha do retorno ao ninho)',
            defaultMetaphor: 'A tartaruguinha marinheira que viajou mares distantes e conheceu recifes coloridos: quando a maré baixa ela volta para a sua enseada quentinha, sabendo que todas as lembranças lindas viajaram com ela dentro do casco.',
            defaultQuestion: 'Qual foi o momento mais feliz do nosso passeio que você quer guardar dentro da sua caixinha secreta do coração?',
            challengeAct: 'ficou com o peito apertado e triste porque a viagem ou o fim de semana gostoso acabou, querendo que o tempo parasse no relógio.',
            breathCue: 'respirou o cheirinho familiar do próprio travesseiro, soltou os ombros pesados e sorriu lembrando que voltar para o ninho seguro é uma delícia.'
        },
        respiracao_ursinho: {
            label: '52. Ancoragem Corporal & O Ursinho na Barriga (A técnica da onda serena)',
            defaultMetaphor: 'O ursinho de pelúcia que viaja de barquinho sobre a barriguinha: quando o ar entra mansinho, o barquinho sobe até o céu; quando o ar sai suave, o barquinho desce descansando na água morna sem fazer marola.',
            defaultQuestion: 'Quantas ondas mansas o seu barquinho já fez até o seu corpinho ficar todo molinho e leve?',
            challengeAct: 'estava com o peito inquieto e as mãos agitadas, sem saber direito como fazer o corpo obedecer à ordem de desacelerar.',
            breathCue: 'pôs a mãozinha ou o bichinho sobre o umbigo, puxou o ar contando um, dois, três… e soltou devagarzinho observando o mar calmo do sono se abrir.'
        },
        separacao_noturna: {
            label: '53. Ansiedade de Separação Noturna (A âncora de luz na enseada mansa)',
            defaultMetaphor: 'A âncora dourada do barquinho na enseada: mesmo quando a noite fica toda escura e o capitão não vê o fundo, a âncora do amor dos pais continua firme, segura e segurando o barquinho com carinho para nada levá-lo embora.',
            defaultQuestion: 'Você consegue sentir como o nosso abraço fica coladinho em você mesmo quando cada um está no seu travesseiro?',
            challengeAct: 'olhou para a porta do quarto que começava a fechar devagarinho e sentiu um aperto no peito, querendo pular da cama dez vezes seguidas só para checar se os pais continuavam na sala ao lado.',
            breathCue: 'abraçou o cobertor bem fofinho, inspirou o ar quentinho como chá de hortelã e soltou o ar sentindo a âncora invisível do amor proteger o quarto inteiro.'
        },
        sensibilidade_tatil: {
            label: '54. Sensibilidade Tátil & Roupas/Etiquetas (O casaco macio do coelhinho da colina)',
            defaultMetaphor: 'O coelhinho da montanha que tinha as orelhas e a pele mais sensíveis de toda a floresta: quando uma folha áspera encostava nele, ele sabia que podia escolher a folha aveludada do musgo macio para repousar com calma sem precisar chorar.',
            defaultQuestion: 'Qual cantinho da sua cama é o mais gostoso e fofinho para a sua pele descansar sem nada pinicar?',
            challengeAct: 'sentiu a costura da meia ou a etiqueta do pijama pinicar como se fossem cem formiguinhas de ponta, ficando irritado e querendo arrancar tudo com raiva.',
            breathCue: 'passou a mãozinha devagar pela parte mais macia do lençol, respirou fundo sentindo a pele amolecer e soprou devagarinho desarmando qualquer cócega chata.'
        },
        acolhimento_choro: {
            label: '55. Acolhimento do Choro sem Vergonha (A chuva mansa que limpa a janela)',
            defaultMetaphor: 'A chuva doce de fim de tarde que lava a vidraça da cabana: as lágrimas são apenas água mansa que a natureza manda para limpar a poeira das preocupações. Depois que a gotinha cai no colinho acolhedor, a vista fica limpa e o céu se abre estrelado.',
            defaultQuestion: 'Você sabe que no nosso ninho você nunca precisa engolir o choro, e que uma lágrima no colinho sempre vira aconchego?',
            challengeAct: 'sentiu o queixo tremer e uma vontade imensa de chorar, mas apertou as bochechas com força achando que quem já é grandinho não pode chorar na frente dos outros.',
            breathCue: 'deixou as lágrimas escorrerem mansas e quentes, puxou o ar ouvindo uma voz carinhosa dizer "está tudo bem" e soltou um suspiro de alívio libertador.'
        },
        transicao_banho_refeicao: {
            label: '56. Transição de Brincadeira para o Banho/Jantar (O trem mágico que troca de estação)',
            defaultMetaphor: 'O trenzinho da floresta que viaja por estações encantadas: ele não precisa jogar fora os brinquedos da Estação das Brincadeiras; ele apenas estaciona na plataforma da Estação do Banho Quentinho, sabendo que amanhã o trem volta com força total.',
            defaultQuestion: 'O que foi mais legal guardar na memória do seu dia para continuar brincando na sua imaginação durante o banho e o sono?',
            challengeAct: 'estava no meio de uma construção com bloquinhos coloridos e, quando ouviu que o banho estava pronto, quis gritar e dizer que não ia sair dali de jeito nenhum.',
            breathCue: 'deu uma piscadinha para os blocos dizendo "até amanhã, amigos", respirou fundo sentindo o cheiro acolhedor do sabonete e deu três passos com um sorriso no rosto.'
        },
        perda_peca_brinquedo: {
            label: '57. Tolerância ao Perder Peça de Brinquedo (A expedição arqueológica na sala de estar)',
            defaultMetaphor: 'Os sábios exploradores da serra: quando uma pedrinha brilhante cai numa fresta, eles não cancelam a expedição; eles sabem que o brinquedo mais valioso de todos é a própria inteligência que inventa novas histórias incríveis.',
            defaultQuestion: 'Qual nova brincadeira mágica você consegue inventar com as peças que continuam na sua mãozinha?',
            challengeAct: 'procurou a rodinha do carrinho embaixo do tapete e não encontrou, sentindo uma frustração pesada subir pelo estômago querendo desistir de tudo.',
            breathCue: 'abriu as mãozinhas sobre as pernas, respirou fundo sentindo a calma encher os pulmões e pensou: sou muito maior e mais esperto do que uma pecinha perdida.'
        },
        tempestade_vento: {
            label: '58. Segurança Diante de Tempestades de Vento (As raízes profundas da sumaúma protetora)',
            defaultMetaphor: 'A sumaúma gigante que abraça o chão da mata: lá no alto os galhos dançam ao som da ventania, mas lá embaixo, onde as raízes abraçam a terra mãe, nada se mexe. A nossa casa é a raiz forte onde você está eternamente seguro.',
            defaultQuestion: 'Como é bom saber que lá fora o vento pode soprar forte, mas aqui dentro a nossa casinha é um escudo inquebrável?',
            challengeAct: 'ouviu as folhas estalarem e o vento assobiar forte nos vidros, puxando o cobertor com medo de que a casa balançasse como um galho fino.',
            breathCue: 'apoiou os pezinhos firmes no colchão, puxou o ar sentindo a solidez das paredes e soltou soprando de volta para o vento com coragem serena.'
        },
        sons_subitos: {
            label: '59. Medo de Trovões & Sons Súbitos Repentinos (Os tambores dos gigantes amigos das nuvens)',
            defaultMetaphor: 'Os grandes tambores de festa dos gigantes das montanhas: eles tocam lá no alto para comemorar a chegada da chuva que refresca as plantinhas. O barulho alto dura só um segundo e depois vem um silêncio gostoso de frescor.',
            defaultQuestion: 'Onde o seu peito mais gosta de se aconchegar quando o céu dá um estalo e logo depois sopra um ar fresquinho?',
            challengeAct: 'assustou-se com um trovão estalando perto da janela e sentiu o coração disparar como uma buzina assustada, querendo tapar a cabeça com tudo.',
            breathCue: 'abraçou forte o colinho seguro, inspirou contando um, dois, três e soltou relaxando os ombros, percebendo que o trovão já virou passado e sumiu na serra.'
        },
        cansaco_extremo: {
            label: '60. Autoaceitação Diante do Cansaço Extremo (O ninho que acolhe as asinhas pesadas)',
            defaultMetaphor: 'O beija-flor de penas esmeralda que bateu as asinhas cem mil vezes no ar: ele não precisa continuar voando quando a lua sobe; ele recolhe o biquinho, deita no ninho de paina e deixa as asinhas descansarem moles sem peso nenhum.',
            defaultQuestion: 'Você sente como suas pálpebras estão doces e pesadas, e como é gostoso entregar todo o cansaço para o sono cuidar?',
            challengeAct: 'estava tão cansado que tudo parecia irritante e difícil, tropeçando nos próprios pés e quase chorando só por ter que escovar os dentes.',
            breathCue: 'fechou os olhinhos pesados, soltou um bocejo bem gostoso e comprido, e sentiu o corpo afundar no abraço quentinho do travesseiro até adormecer em paz.'
        },
        interocepcao_sinais: {
            label: '61. Interocepção & Sinais Corporais Sutis (A bússola do marinheiro do corpo)',
            defaultMetaphor: 'A pequena bússola de latão dourado que o marinheiro carrega no bolso: ela não faz barulho, mas aponta suavemente para o norte quando o corpinho precisa de água fresca, comida quentinha ou descanso macio antes que a tempestade comece.',
            defaultQuestion: 'Qual sinalzinho manso o seu corpinho dá para você quando avisa que é hora de deitar e relaxar?',
            challengeAct: 'não percebeu que a sede e o cansaço estavam acumulando desde a tarde, sentindo o peito apertar de repente como se o mundo inteiro estivesse pesado demais sem motivo aparente.',
            breathCue: 'colocou a mãozinha na barriga, sentiu o ritmo manso da respiração como o vaivém do mar calmo e escutou o carinho que o corpo pedia.'
        },
        alexitimia_paleta: {
            label: '62. Nomear Sentimentos Misturados (A paleta de aquarelas da alma)',
            defaultMetaphor: 'O estojo de tintas do pintor da floresta: às vezes o azul da saudade e o amarelo da alegria se misturam numa gotinha verde de esperança. Não precisamos ter um sentimento só; nosso coração é grande o bastante para abrigar todas as cores do mundo.',
            defaultQuestion: 'Se você pudesse pintar a sensação gostosa deste momento com uma cor mágica, qual cor seria?',
            challengeAct: 'sentiu uma confusão de emoções no peito sem saber dizer se estava bravo, triste ou com saudade, com a garganta travada sem achar as palavras certas.',
            breathCue: 'respirou devagarzinho imaginando uma luz suave clarear o peito, sabendo que sentir tudo ao mesmo tempo é natural e acolhedor.'
        },
        espaco_fraterno: {
            label: '63. Rivalidade Fraterna & Espaço Pessoal (O arquipélago das ilhas encantadas)',
            defaultMetaphor: 'O arquipélago no mar tranquilo: cada ilha tem seus coqueiros e sua prainha única, e entre uma ilha e outra corre uma água límpida onde os peixinhos nadam juntos. Ter seu cantinho sagrado faz a brincadeira compartilhada ficar ainda mais especial.',
            defaultQuestion: 'Como é gostoso ter o seu espacinho único e depois se juntar para dar risada em família?',
            challengeAct: 'ficou irritado quando o irmãozinho ou primo invadiu a sua cabaninha de almofadas sem pedir licença, sentindo vontade de empurrar tudo com brava indignação.',
            breathCue: 'deu dois passos lentos para trás, puxou o ar puro enchendo o próprio espaço de tranquilidade e falou com voz calma e firme o que precisava.'
        },
        sensibilidade_texturas: {
            label: '64. Sensibilidade Tátil a Roupas & Etiquetas (O linho macio da fada tecelã)',
            defaultMetaphor: 'O linho macio da fada das florestas: a pele dos seres mais sensíveis é como pétala de rosa que sente até o menor grãozinho de areia. Essa delicadeza é um dom que ensina o mundo a tocar tudo com máxima gentileza e respeito.',
            defaultQuestion: 'Como o seu corpinho fica leve e solto agora que está com o pijama mais macio e gostoso do mundo?',
            challengeAct: 'sentiu uma costura ou etiqueta incomodar como se fosse uma farpinha no pescoço, ficando inquieto e querendo arrancar a roupa com aflição.',
            breathCue: 'respirou fundo sentindo o ar fresco afagar a pele, relaxou os ombros caídos e deixou o toque suave do lençol abraçar o descanso.'
        },
        transicao_ferias: {
            label: '65. Fim de Férias & Retorno à Rotina Escolar (O baú dos tesouros da andorinha)',
            defaultMetaphor: 'O baú encantado da andorinha viajante: ela recolhe conchinhas, pedrinhas brilhantes e risadas das suas viagens, guarda no coração e leva tudo consigo para iluminar os dias novos de aula e descobertas com os amigos.',
            defaultQuestion: 'Qual lembrança divertida das brincadeiras você vai levar guardada no peito para o seu novo dia amanhã?',
            challengeAct: 'olhou para os cadernos e sentiu um aperto de saudade dos dias livres no sol, querendo congelar o tempo para as férias não acabarem.',
            breathCue: 'abraçou o travesseiro com ternura, puxou o ar sentindo orgulho de tudo o que viveu e soprou mansinho, pronto para viver novas aventuras.'
        },
        rigidez_rota: {
            label: '66. Rigidez de Rota & Flexibilidade no Caminho (Os muitos atalhos do cervo saltador)',
            defaultMetaphor: 'Os caminhos floridos do cervo sábio: quando uma árvore caída fecha a trilha de sempre, ele salta com leveza por um atalho novo de musgo e encontra uma nascente secreta cheia de vaga-lumes dourados.',
            defaultQuestion: 'Que coisa interessante e diferente a gente conseguiu reparar hoje quando o caminho precisou mudar?',
            challengeAct: 'percebeu que o trajeto de carro ou a sequência do passeio não foi exatamente igual ao habitual e sentiu o peito endurecer em aflição.',
            breathCue: 'soltou o queixo e as mãozinhas bem moles, respirou sentindo que o coração pode ser flexível como bambu verde que dança no vento sem quebrar.'
        },
        sombras_noturnas: {
            label: '67. Desmistificar Sombras no Teto (A trupe de teatro dos vaga-lumes)',
            defaultMetaphor: 'O teatrinho de sombras da trupe dos vaga-lumes: aquela forma comprida na parede é apenas o galhinho do jasmineiro dançando ao vento lá fora contra a lua prateada, encenando uma dança amiga para desejar boa-noite.',
            defaultQuestion: 'Se aquela sombrinha no teto fosse um bichinho brincalhão dando tchau para você dormir, qual bichinho seria?',
            challengeAct: 'olhou para o reflexo na parede escura e o coração deu um pulo rápido imaginando um vulto misterioso onde só havia silêncio.',
            breathCue: 'olhou com curiosidade mansa, respirou fundo acendendo a luz da coragem nos olhos e sorriu ao ver que era só um galho amigo.'
        },
        cama_propria: {
            label: '68. Autonomia para Dormir a Noite Toda na Própria Cama (O capitão do navio dos sonhos)',
            defaultMetaphor: 'O capitão corajoso no seu próprio veleiro de algodão: o seu quarto é o navio mais seguro dos sete mares, com velas de lençol quentinho e uma âncora de amor que liga o seu berço direto ao quarto dos guardiões vizinhos.',
            defaultQuestion: 'Como é aconchegante e seguro navegar a noite inteira no seu próprio barquinho de paz?',
            challengeAct: 'acordou no meio da noite e sentiu vontade de correr assustado para outra cama, temendo ficar sozinho naquele quarto espaçoso.',
            breathCue: 'abraçou seu bichinho de pelúcia preferido, puxou o ar sentindo a proteção das paredes seguras e deitou a cabeça relaxando em sono profundo.'
        },
        vergonha_erro: {
            label: '69. Acolhimento da Vergonha após Queda ou Erro (O palhacinho gentil que reverencia o chão)',
            defaultMetaphor: 'O palhacinho gentil do circo das estrelas: quando ele tropeça e cai na relva macia, ele abre um sorriso bondoso, faz uma reverência engraçada para o chão e descobre que todo mundo tropeça para aprender a dançar melhor.',
            defaultQuestion: 'Você sabe como o seu jeitinho é perfeito, e como errar de vez em quando é apenas um jeito divertido de aprender?',
            challengeAct: 'tropeçou ou errou uma palavra na frente dos outros e sentiu as bochechas queimarem como duas brasas, com vontade de se esconder num buraco.',
            breathCue: 'deu uma risadinha suave para si mesmo, respirou fundo enchendo o peito de autoacolhimento e percebeu que o carinho continuava intacto.'
        },
        respiracao_choro: {
            label: '70. Regulação da Respiração no Ataque de Choro (A flor que desabrocha em quatro tempos)',
            defaultMetaphor: 'A flor-de-lótus da lagoa mansa: quando a chuva bate forte suas pétalas se fecham para proteger o coraçãozinho de pólen. Depois ela abre suave em quatro tempos lentos e perfuma toda a noite estrelada.',
            defaultQuestion: 'Como o ar entra fresquinho e sai macio quando você solta todo o arzinho velho do choro?',
            challengeAct: 'sentiu o soluço do choro acelerar a respiração em suspiros curtos e entrecortados, com o peito parecendo um tamborzinho descontrolado.',
            breathCue: 'segurou o ar por um instante calmo, e soltou devagarinho soprando uma bolha de sabão imaginária até o peito sossegar totalmente.'
        },
        urgencia_imediatismo: {
            label: '71. Impulsividade "Quero Agora" & Espera Fértil (O relojoeiro das sementes de carvalho)',
            defaultMetaphor: 'O relojoeiro ancestral das sementes de carvalho: nenhuma árvore majestosa nasce num estalar de dedos. O segredo da magia é deixar o tempo regar a terra em silêncio para que a madeira cresça forte e inquebrável.',
            defaultQuestion: 'O que o seu coração sente quando descobre que esperar um pouquinho torna a comemoração ainda mais saborosa?',
            challengeAct: 'queria que a resposta ou o brinquedo chegassem naquele exato segundo, ficando agitado e impaciente como água fervendo na panela.',
            breathCue: 'pôs a mão no centro do peito, respirou fundo sentindo a paciência firme de uma montanha e soltou o ar sereno como névoa da serra.'
        },
        conforto_silencio: {
            label: '72. Medo do Silêncio & Paz Interior (A canção suave que mora dentro da calma)',
            defaultMetaphor: 'A canção doce e sem palavras que mora dentro do silêncio: quando o quarto fica bem quietinho, não é vazio que existe ali; é um manto morno de veludo onde os pensamentos podem deitar sem pressa e sonhar bonito.',
            defaultQuestion: 'Como é suave ouvir a musiquinha mansa da sua própria respiração embalando o seu sono esta noite?',
            challengeAct: 'sentiu aflição com o silêncio da casa apagada, querendo barulhos ou luzes acesas para não se sentir sozinho na quietude da noite.',
            breathCue: 'fechou os olhinhos com doçura, escutou o arzinho gostoso entrando e saindo do nariz e sentiu o abraço fofo do silêncio acolher o seu descanso.'
        },
        perfeccionismo_desenho: {
            label: '73. Frustração ao Desenhar & Criatividade Livre (O traço ondulado da folha de outono)',
            defaultMetaphor: 'A folhinha de outono que voa dançando no vento: nenhuma linha na natureza é perfeitamente reta. As curvas mais surpreendentes e os desenhos mais bonitos do mundo nascem justamente quando a mãozinha se liberta da pressa de não errar.',
            defaultQuestion: 'Que desenho mágico e divertido a sua imaginação quer sonhar esta noite, sem nenhuma regra de perfeição?',
            challengeAct: 'amassou o papel com raiva porque a casinha ou o bichinho não ficou exatamente igual à imagem que tinha na cabeça, achando que seu desenho estava feio.',
            breathCue: 'abriu os dedos das mãos bem relaxados, soltou um sopro suave que desamassa qualquer aperto e acolheu o desenho com carinho curioso.'
        },
        mordida_briga_pequenos: {
            label: '74. Impulsividade Física & Mãozinhas Gentis (O abraço protetor do ursinho de feltro)',
            defaultMetaphor: 'As patas fofas do urso guardião da montanha: ele é grandalhão e muito forte, mas guarda toda essa força para dar o abraço mais seguro e macio da floresta. Nossas mãozinhas e nossa boquinha foram feitas para fazer carinho, saborear frutinhas e falar palavras amigas.',
            defaultQuestion: 'Como o seu coração fica quentinho quando você escolhe um gesto manso e recebe um abraço de volta?',
            challengeAct: 'sentiu a frustração subir rápido demais nos bracinhos e teve vontade de bater ou morder para desabafar a energia que parecia não caber no corpo.',
            breathCue: 'apertou bem forte o travesseiro com os bracinhos por três segundos… e soltou o ar num suspiro longo, relaxando cada músculo como manteiga derretida.'
        },
        desfralde_seguranca: {
            label: '75. Desfralde & Respeito ao Tempo do Corpo (O barquinho que aprende a navegar)',
            defaultMetaphor: 'O barquinho de madeira mansa que aprende a sentir a maré: ele não tem pressa de cruzar o lago. Cada dia é um aprendizado calmo onde o corpinho avisa o momento certo de ir ao porto seguro sem nenhum susto ou cobrança.',
            defaultQuestion: 'Você sabe como o seu corpinho é inteligente e como nós estamos aqui para cuidar de você com todo o amor do mundo?',
            challengeAct: 'ficou preocupado ou envergonhado porque o aviso do corpinho demorou a chegar, temendo que os adultos ficassem chateados com o imprevisto.',
            breathCue: 'recebeu um abraço aconchegante, respirou fundo sentindo segurança total e soltou o ar sabendo que cada dia traz uma vitória nova.'
        },
        troca_escola_amigos: {
            label: '76. Mudança de Escola/Ambiente & Novos Laços (A sementinha que ganha novo canteiro)',
            defaultMetaphor: 'A sementinha viajante que o passarinho plantou num jardim novo: no começo a terra parece diferente, mas logo a chuva mansa molha o canteiro, os raios de sol aquecem o solo e brotam amizades cheias de cores vivas e risadas.',
            defaultQuestion: 'Qual cantinho da sua nova rotina já está começando a parecer um amigo acolhedor?',
            challengeAct: 'sentiu saudade apertada dos amigos antigos e da sala conhecida, com medo de não encontrar ninguém para brincar no novo pátio.',
            breathCue: 'colocou a mão no peito lembrando que as memórias boas viajam junto com ele para onde for, inspirou coragem e expirou serenidade.'
        },
        pesadelos_recorrentes: {
            label: '77. Dissolução de Pesadelos Noturnos (A lanterna mágica dos sonhos bons)',
            defaultMetaphor: 'A lanterna mágica de luz dourada que os vaga-lumes acendem sobre o quarto: sombras assustadoras em sonhos são apenas nuvens de fumaça sem dentes nem garras. Quando a luz do amor toca a fumaça, ela se dissolve e vira bolhas de sabão coloridas.',
            defaultQuestion: 'Que guardião poderoso e amigo você escolhe para vigiar a porta dos seus sonhos com uma capa brilhante?',
            challengeAct: 'acordou assustado no meio de uma sombra ruim de sonho, com o coraçãozinho batendo rápido e os olhos arregalados procurando proteção.',
            breathCue: 'segurou firme a mão de quem ama, puxou o ar fresco enchendo o peito de luz dourada e soprou a fumaça ruim para bem longe até ela sumir nas estrelas.'
        },
        gratidao_dia_dormir: {
            label: '78. Gratidão Simples Pré-Sono (As três pedrinhas douradas do riacho)',
            defaultMetaphor: 'As pedrinhas lisas e brilhantes que o rio limpo guarda no fundo: antes de fechar os olhos, a gente recolhe três pedrinhas douradas do dia — três momentos gostosos, um riso, um sabor ou um carinho — e deita com o coração cheio de fartura afetiva.',
            defaultQuestion: 'Quais são as três coisinhas boas que aconteceram hoje e que você quer agradecer antes de sonhar?',
            challengeAct: 'estava focado em uma coisinha pequena que não deu certo mais cedo, quase esquecendo de todas as brincadeiras gostosas e do carinho recebido ao longo do dia.',
            breathCue: 'lembrou de um abraço carinhoso, inspirou com um sorriso calmo nos lábios e soltou o ar afundando suavemente no descanso mais doce da noite.'
        },
        resiliencia_cura_febrinha: {
            label: '79. Convalescença, Dodói & Cura do Corpo (O ursinho que descansa no sol manso)',
            defaultMetaphor: 'O ursinho da montanha que se recolhe na toca quentinha quando o corpinho esquenta: a febrinha é o exército de guardiões invisíveis trabalhando para proteger a saúde. Ao descansar quieto, o corpo se refaz e acorda radiante.',
            defaultQuestion: 'Como o seu corpinho vai sentindo o alívio e o carinho do cobertor enquanto se cura devagarinho?',
            challengeAct: 'sentiu o corpinho pesado e a testa quente, querendo pular e brincar como nos outros dias mas sem ter forças nas perninhas.',
            breathCue: 'deitou a bochecha no travesseiro macio, puxou o ar morno sentindo o abraço de cura e soltou um suspiro quentinho relaxando cada músculo.'
        },
        vacina_escudo_invisivel: {
            label: '80. Coragem em Consultório & Vacina (A gota mágica e a picadinha de estrela)',
            defaultMetaphor: 'A gotinha de luz dourada do escudo invisível: a picadinha dura só o tempo de um piscar de olhos, como um beijo de formiguinha, mas constrói uma muralha mágica de saúde que defende a gente por anos inteiros.',
            defaultQuestion: 'Onde você quer guardar o seu troféu invisível de coragem depois de cuidar da sua saúde?',
            challengeAct: 'viu o jaleco branco e sentiu o coração bater apressado, com vontade de correr para longe e não deixar ninguém encostar no bracinho.',
            breathCue: 'apertou a mão de quem ama, puxou o ar enchendo o peito de coragem de guardião e soltou um sopro comprido como quem apaga uma velinha de aniversário.'
        },
        espera_festa_viagem: {
            label: '81. Ansiedade Gostosa de Véspera de Viagem ou Aniversário (A tartaruguinha navegadora)',
            defaultMetaphor: 'A tartaruguinha navegadora que arruma sua concha para cruzar o oceano: o mais gostoso da viagem não é só a praia nova, mas sim saborear o soninho da véspera sabendo que o dia de amanhã será inesquecível.',
            defaultQuestion: 'Que sonho lindo você quer visitar esta noite para que o amanhecer chegue bem rápido e cheio de festa?',
            challengeAct: 'sentia os pensamentos pulando na cama como pipoca na panela, querendo que o sol nascesse imediatamente para a festa começar.',
            breathCue: 'fechou os olhos, respirou fundo sentindo a alegria no peito e soltou o ar afundando gostoso no colchão, deixando o tempo passar suave.'
        },
        dois_lares_amor_infinito: {
            label: '82. Dois Ninhos sob o Mesmo Céu (Casas diferentes com amor que multiplica)',
            defaultMetaphor: 'O sol que brilha sobre duas clareiras na mesma montanha: em qualquer ninho que a avezinha pousar, o calor do carinho é exatamente o mesmo. O amor dos pais não se divide; ele cria dois portos seguros onde há sempre colinho e proteção.',
            defaultQuestion: 'Como é bom saber que você tem dois cantinhos cheios de amor e que o carinho por você nunca diminui nem um milímetro?',
            challengeAct: 'sentiu saudade da outra casa na hora de dormir, com o peito apertado sem saber como guardar o carinho dos dois lugares ao mesmo tempo.',
            breathCue: 'tocou o coraçãozinho, respirou fundo sentindo o fio dourado de amor que conecta os dois lares e soltou um suspiro de profunda segurança.'
        },
        quebracabeca_paciencia: {
            label: '83. Tolerância à Frustração em Tarefas & Brinquedos (A peça do tempo certo)',
            defaultMetaphor: 'A sementinha que encontra o espaço certo entre as pedras: quando a peça do quebra-cabeça não encaixa de primeira, não é porque está errada, é porque a mãozinha precisa girar devagar até encontrar o ângulo perfeito.',
            defaultQuestion: 'Qual foi uma brincadeira que parecia difícil no início e que hoje você já faz com um sorriso no rosto?',
            challengeAct: 'tentou encaixar as pecinhas três vezes e elas caíram no chão, dando vontade de chutar o brinquedo e cruzar os braços com raiva.',
            breathCue: 'soltou as mãozinhas no colo, respirou fundo sentindo a calma voltar e soprou devagar, pronto para tentar com delicadeza e paciência.'
        },
        sensibilidade_tatil_roupas: {
            label: '84. Hipersensibilidade Tátil & Sobrecarga da Pele (A manta de nuvem mansa)',
            defaultMetaphor: 'A pele suave da borboleta de veludo: ela tem o superpoder de sentir cada toque do mundo. Quando uma roupinha ou etiqueta parece pinicar, ela respira fundo, troca por um tecido de algodão manso e descansa protegida no seu abrigo macio.',
            defaultQuestion: 'Qual é o tecido ou travesseiro mais fofinho do quarto que faz o seu corpinho relaxar totalmente?',
            challengeAct: 'sentiu a costura da meia ou a gola da camiseta pinicar como se fossem alfinetes, ficando agitado sem conseguir se acalmar.',
            breathCue: 'deslizou as mãos sobre o lençol macio, inspirou sentindo o frescor e soltou o ar sentindo a pele acolhida por uma carícia suave.'
        },
        despedida_bichinho_estrelinha: {
            label: '85. Saudade Carinhosa de um Animalzinho (A estrela de rabo abanando)',
            defaultMetaphor: 'O cachorrinho ou gatinho que virou estrela guia no céu da noite: ele não sente mais nenhuma dorzinha, corre pelos campos infinitos de grama prateada e toda vez que a gente olha para o céu e sorri, ele abana o rabinho brilhante lá em cima.',
            defaultQuestion: 'Qual foi a travessura mais engraçada e carinhosa do seu bichinho que sempre faz você sorrir por dentro?',
            challengeAct: 'olhou para a caminha vazia do animalzinho e sentiu lágrimas quentinhas rolarem pelas bochechas, com uma saudade que parecia um nó no peito.',
            breathCue: 'abraçou uma almofada macia, puxou o ar mandando um carinho em pensamento até as estrelas e soltou um suspiro sereno e reconfortante.'
        },
        sobrecarga_auditiva_ruidos: {
            label: '86. Hipersensibilidade Auditiva & Rumo ao Silêncio (A concha mansa do mar profundo)',
            defaultMetaphor: 'A concha mágica que guarda o silêncio sereno do fundo do oceano: quando o mundo lá fora faz barulhos altos demais, a gente põe as mãos no ouvido como duas conchinhas protetoras e escuta apenas a respiração mansa como ondas distantes.',
            defaultQuestion: 'Como é gostoso fechar os olhos e escutar o silêncio calmo que mora bem dentro do seu peito?',
            challengeAct: 'entrou num lugar cheio de vozes falando alto, sirenes e portas batendo, sentindo os ouvidinhos doerem e querendo se esconder debaixo de uma capa.',
            breathCue: 'pousou as palmas mornas suavemente sobre as orelhinhas, puxou o ar ouvindo o barulhinho suave da própria respiração e soltou um suspiro calmo e protegido.'
        },
        disregulacao_mudanca_planos: {
            label: '87. Quebra Abrupta de Expectativa / Imprevistos (O desvio do riachinho curioso)',
            defaultMetaphor: 'O riachinho de águas claras que encontra uma pedra enorme no caminho: ele não briga nem empaca; ele desliza de lado, contorna a pedra com um murmúrio cantante e descobre uma lagoa cheia de vitórias-régias que ninguém conhecia.',
            defaultQuestion: 'Quando um plano muda de repente, que novidade divertida pode estar esperando pela gente na curva do caminho?',
            challengeAct: 'ouviu que o passeio combinado precisou ser adiado por causa da chuva, sentindo o peito explodir de decepção e querendo bater o pé no chão.',
            breathCue: 'colocou as mãos no coração, inspirou devagar contando até quatro e soprou mansinho como a água que contorna pedrinhas no riacho.'
        },
        medo_trovao_raio: {
            label: '88. Trovões & Céu Noturno (O tambor gigante das nuvens de algodão)',
            defaultMetaphor: 'O tambor mágico dos gigantes do céu: o trovão é apenas o som das nuvens fofas de algodão comemorando a chegada da água que rega as árvores e faz os ipês florescerem. Dentro de casa, o ninho é seguro, firme e quentinho.',
            defaultQuestion: 'Você sente como a nossa casa é uma fortaleza quentinha onde nada da tempestade pode nos tocar?',
            challengeAct: 'ouviu um estrondo forte de trovão na janela e deu um pulo assustado, cobrindo a cabeça com o cobertor com medo do barulho do céu.',
            breathCue: 'abraçou forte o ursinho ou o travesseiro, inspirou sentindo a firmeza do colchão e expirou devagarinho ouvindo a chuva mansa lavar a terra.'
        },
        competitividade_escola_esportes: {
            label: '89. Comparação com Colegas & Autoaceitação (O jacarandá e o girassol)',
            defaultMetaphor: 'O jacarandá roxo e o girassol dourado na mesma colina: o girassol não tenta dar sombra gigante e o jacarandá não tenta seguir o sol pelo campo. Cada um tem sua própria estação de florir e sua beleza única que ninguém no mundo pode copiar.',
            defaultQuestion: 'Qual é o seu jeitinho único e especial de brincar e fazer as coisas que faz quem ama você sorrir tanto?',
            challengeAct: 'viu o colega correr mais rápido ou terminar o desenho primeiro na escola e achou que o seu trabalho não tinha ficado bom o bastante, murchando de cabeça baixa.',
            breathCue: 'olhou para as próprias mãozinhas capazes, puxou o ar enchendo o peito de orgulho de quem você é e soltou um sopro sereno e contente.'
        },
        fobia_escuro_monstro_armario: {
            label: '90. Acolhimento do Medo do Escuro (A capa invisível de aconchego)',
            defaultMetaphor: 'A capa mágica da noite estelífera: a escuridão não tem dentes nem garras; ela é só o cobertor suave que o universo estende sobre a terra para que os olhinhos possam descansar do brilho do sol. Tudo continua no mesmo lugar, apenas dormindo em silêncio.',
            defaultQuestion: 'Se você olhar para o seu quarto agora, que cantinho acolhedor parece estar mandando um abraço sonolento para você?',
            challengeAct: 'achou que a sombra da cadeira ou da cortina era uma criatura esquisita, sentindo o coraçãozinho disparar antes de acender o abajur.',
            breathCue: 'deu a mão para quem está ao seu lado, puxou o ar quentinho sentindo o peso gostoso do cobertor e expirou devagar, vendo que a sombra era só um casaco pendurado.'
        },
        sono_longe_de_casa: {
            label: '91. Dormir Fora de Casa (A âncora de carinho que viaja junto)',
            defaultMetaphor: 'A avezinha migratória que leva seu ninho dentro do peito: não importa se o quarto é diferente, se a cama é em outro lugar ou na casa dos vovós; o fio invisível de proteção viaja enroladinho no coração e faz qualquer cantinho virar um abrigo seguro.',
            defaultQuestion: 'Onde quer que a gente durma hoje, como é bom saber que o nosso amor e o nosso carinho estão grudadinhos em você?',
            challengeAct: 'estranhou o cheiro do travesseiro e o som da casa diferente, sentindo saudade do seu quartinho e querendo voltar correndo para o seu cantinho.',
            breathCue: 'fechou os olhinhos, inspirou trazendo a lembrança do seu quartinho aconchegante e soprou devagarinho, relaxando as perninhas na cama nova.'
        },
        perda_objeto_favorito: {
            label: '92. Perda de Brinquedo ou Paninho Querido (A arca dos tesouros da memória)',
            defaultMetaphor: 'A arca invisível de tesouros do coração: quando um brinquedo ou objeto querido se perde pelo caminho, toda a alegria e os abraços que ele viveu com você não se perdem nunca; eles se mudam para dentro da sua memória e continuam morando lá para sempre.',
            defaultQuestion: 'Qual foi o momento mais feliz que você viveu com aquele brinquedinho e que agora ficou guardado para sempre no seu coração?',
            challengeAct: 'procurou o paninho ou brinquedo predileto em todos os cantos e não encontrou, sentindo uma dorzinha apertada no peito e vontade de chorar copiosamente.',
            breathCue: 'pôs as mãozinhas sobre o peito sentindo o calor do coração, puxou o ar acolhendo a saudade e soltou um suspiro quentinho de gratidão.'
        },
        recusa_banho_sono: {
            label: '93. Transição para o Banho Quente & Relaxamento (A lagoa morna dos patinhos)',
            defaultMetaphor: 'A lagoa morna dos patinhos selvagens no crepúsculo: a água quentinha que escorre pelo corpo não serve só para limpar a poeira da terra; ela amolece os músculos cansados, derrete a agitação do dia e prepara o corpo para o soninho mais doce.',
            defaultQuestion: 'Como as gotinhas mornas de água vão levando embora todo o cansaço do corpo para você deitar leve como uma pena?',
            challengeAct: 'estava tão entretido brincando no chão da sala que ficou bravo quando ouviu que era hora do banho, cruzando os braços e dizendo que não queria sair de lá.',
            breathCue: 'imaginou a água quentinha descendo macia pelas costas, inspirou sentindo o aroma do sabonete e soltou o ar relaxando os ombrinhos caídos.'
        },
        timidez_apresentacao_escolar: {
            label: '94. Medo de Falar em Público ou Roda na Escola (O passarinho que afina a flauta)',
            defaultMetaphor: 'O passarinho cantor que afina sua flauta antes de gorgear no topo da árvore: ele respira fundo, olha para um galho amigo e solta a primeira notinha bem baixinho. Logo a música flui natural e toda a floresta escuta com carinho e respeito.',
            defaultQuestion: 'Quem é o amigo ou a professora carinhosa para quem você pode olhar quando for contar uma história na roda?',
            challengeAct: 'precisou falar na frente da turma inteira ou na apresentação de fim de ano e sentiu a garganta secar e a voz sumir, com vergonha de todo mundo olhando.',
            breathCue: 'plantou os pezinhos bem firmes no chão como raízes de árvore forte, puxou o ar enchendo o pulmão de voz clara e soprou suave com um sorriso confiante.'
        },
        ansiedade_separacao_materna: {
            label: '95. Ansiedade de Separação / Pais que Saem para Trabalhar (A bússola dourada do retorno)',
            defaultMetaphor: 'A bússola dourada que une o barco e o cais: quando papai ou mamãe saem pela manhã para trabalhar ou estudar, a bússola gira o dia todo marcando o caminho de volta. Cada ponteiro do relógio que anda é um passinho a mais em direção ao abraço do entardecer.',
            defaultQuestion: 'Se você pudesse mandar um beijinho invisível pelo ar agora, em que bochecha ele iria pousar com carinho?',
            challengeAct: 'viu os pais pegarem as chaves e a bolsa para sair e sentiu um nó na garganta, agarrando-se na perna deles para não deixar irem embora.',
            breathCue: 'guardou um beijo quentinho na palma da mão e fechou os dedinhos, inspirou o amor que nunca vai embora e soltou o ar sabendo que o abraço sempre volta.'
        },
        hiperfoco_dificuldade_parar: {
            label: '96. Transição de Jogos/Telas/Lego para Dormir (O trem que desacelera na estação do sono)',
            defaultMetaphor: 'O trenzinho veloz das ideias brilhantes que viajou o dia todo pelos trilhos: mesmo o trem mais potente precisa diminuir o ritmo devagarinho, soltar uma nuvem de vapor suave e parar no hangar silencioso para que as rodas esfriem e amanhã possam correr com força total.',
            defaultQuestion: 'Que brincadeira maravilhosa nós vamos inventar juntos amanhã com as baterias do corpo 100% recarregadas?',
            challengeAct: 'estava montando blocos ou assistindo a um vídeo e não queria parar de jeito nenhum, sentindo a cabeça a mil por hora mesmo com os olhos piscando de sono.',
            breathCue: 'guardou a última pecinha com cuidado, deitou na cama macia, puxou o ar contando um, dois, três, quatro… e soltou um sopro longo desacelerando o trenzinho dos pensamentos.'
        },
        vergonha_erro_desenho: {
            label: '97. Frustração com Rasura ou Desenho "Errado" (A mancha que virou borboleta)',
            defaultMetaphor: 'O pintor mestre da floresta que deixou um pingo de tinta preta cair bem no meio da folha branca: em vez de amassar o papel com raiva, ele pegou o pincel fino, desenhou duas asinhas coloridas em volta e transformou o pingo na borboleta mais linda da floresta.',
            defaultQuestion: 'Você sabia que os erros são apenas o começo de uma descoberta que ninguém esperava?',
            challengeAct: 'passou a canetinha fora da linha ou rasgou um pedacinho da folha ao apagar com a borracha, ficando com raiva e querendo rasgar o desenho inteiro.',
            breathCue: 'afastou o papel suavemente, puxou o ar sentindo a calma entrar na mente e expirou devagar, pronto para inventar uma solução genial com o que aconteceu.'
        },
        irmandade_partilha_brinquedos: {
            label: '98. Conflito Fraternal & Partilha de Espaço (O ninho espaçoso dos passarinhos)',
            defaultMetaphor: 'O ninho espaçoso de ramos trançados no ipê: quando dois irmãozinhos passarinhos disputam a mesma folhinha, o ninho balança; mas quando um empresta a palha para o outro, o ninho fica o dobro mais quentinho e sobra espaço para os dois dormirem abraçados sob a mesma asa.',
            defaultQuestion: 'Como é bom quando a gente divide um brinquedo e a brincadeira fica muito mais divertida com dois sorrisos?',
            challengeAct: 'queria o mesmo brinquedo que o irmão estava usando e puxou com força, gerando gritos e cara feia na sala de brinquedos.',
            breathCue: 'soltou o brinquedo com calma, respirou fundo sentindo o carinho que existe por trás da briga e soprou o ar propondo uma troca justa e amiga.'
        },
        angustia_fim_ferias: {
            label: '99. Despedida do Domingo ou Fim das Férias (O baú de memórias douradas)',
            defaultMetaphor: 'O baú secreto dos exploradores da floresta: os dias de brincadeira e liberdade não acabam quando a semana de escola começa; nós guardamos cada mergulho, cada gargalhada e cada picolé no baú do coração para que a lembrança nos dê energia a cada manhã de aula.',
            defaultQuestion: 'Que amigo da escola você está com vontade de rever para contar as novidades do seu fim de semana?',
            challengeAct: 'percebeu que o domingo estava acabando e a mochila estava na porta, sentindo um peso na barriga e não querendo que a segunda-feira amanhecesse.',
            breathCue: 'ajeitou o travesseiro, inspirou sentindo a alegria dos dias descansados e soltou o ar com a certeza de que novas aventuras incríveis vão começar amanhã.'
        },
        sensacao_inadequacao_neurodiversa: {
            label: '100. Sentir-se "Diferente" das Outras Crianças (A cor mágica da caixa de lápis)',
            defaultMetaphor: 'O lápis de cor prateado fosforescente: na caixinha havia vermelhos, azuis e verdes comuns, mas quando a folha do universo precisou desenhar constelações e faíscas que ninguém mais conseguia fazer, foi exatamente o lápis diferente que fez a obra-prima mais admirada de todas.',
            defaultQuestion: 'Como é maravilhoso o seu cérebro brilhante e único, que enxerga o mundo com detalhes mágicos que os outros nem imaginam?',
            challengeAct: 'percebeu que as outras crianças brincavam de um jeito diferente ou não entendiam suas ideias geniais, sentindo-se sozinho como se fosse de outro planeta.',
            breathCue: 'pousou as mãos no peito sentindo a força singular do seu ser, puxou o ar com orgulho e amor próprio e soprou macio, sabendo que você é precioso exatamente como é.'
        },
        respiracao_urso_sabio: {
            label: '101. Respiração do Urso Sábio (Regulação Vagal & Desaceleração Pré-Sono)',
            defaultMetaphor: 'O grande urso da montanha que, antes de deitar na sua caverna macia forrada de folhas secas, solta três suspiros longos e sonolentos: ele sabe que quando o corpo sopra o ar devagar, o coração bate mansas canções e toda a floresta adormece segura.',
            defaultQuestion: 'Como o seu corpinho fica gostoso e pesado no colchão quando a gente respira devagarzinho como o urso sábio?',
            challengeAct: 'estava com as perninhas inquietas e os pensamentos correndo velozes como formiguinhas agitadas, achando que o sono nunca chegaria.',
            breathCue: 'puxou o ar pelo nariz contando quatro passinhos lentos… segurou o quentinho no peito por dois segundos… e soltou num sopro morno e comprido como o urso na montanha.'
        },
        vagalume_foco_ludico: {
            label: '102. O Vaga-lume e a Folha Única (Manejo Lúdico da Atenção & TDAH Gentil)',
            defaultMetaphor: 'O pequeno vaga-lume dourado da beira do riacho: no começo da noite ele queria piscar sua luz em vinte árvores ao mesmo tempo e ficava cansado; até que descobriu o segredo de pousar numa folha de cada vez, iluminando aquele único cantinho com a calma mais bonita de toda a mata.',
            defaultQuestion: 'Qual foi a coisa mais bonita e especial que a sua luz de vaga-lume iluminou hoje?',
            challengeAct: 'queria fazer mil coisas ao mesmo tempo na hora de deitar, pulando de um brinquedo para outro porque a mente estava cheia de faíscas coloridas.',
            breathCue: 'escolheu fechar os olhos e imaginar sua luz pousando calma em uma única folhinha de ipê, respirando no ritmo manso da brisa.'
        },
        concha_sensorial_suave: {
            label: '103. A Concha do Mar Protetora (Acolhimento da Sobrecarga Sensorial / TEA)',
            defaultMetaphor: 'A conchinha prateada que descansa na areia macia: quando a praia fica com vento forte ou barulhos altos demais, ela fecha suas abas suavemente e guarda lá dentro um silêncio fresco e protegido, onde só se escuta a música calma do mar.',
            defaultQuestion: 'Você sente como o seu quarto agora é a nossa conchinha quentinha e protegida, onde nada de fora pode incomodar?',
            challengeAct: 'teve um dia cheio de ruídos, luzes fortes e conversas agitadas, sentindo a cabeça cheia demais e a pele pedindo calma e silêncio.',
            breathCue: 'abraçou o travesseiro macio, fechou os olhinhos e respirou fundo ouvindo o ritmo sereno da própria respiração como onda mansa.'
        },
        barquinho_flexibilidade: {
            label: '104. O Barquinho que Aprendeu a Curva (Flexibilidade Cognitiva & Mudança de Planos)',
            defaultMetaphor: 'O barquinho de casca de noz no riacho límpido: quando uma pedrinha apareceu no meio da correnteza onde ele queria passar reto, ele não bateu com raiva; fez uma curva suave e elegante, descobrindo que o novo caminho tinha peixinhos dourados que ele nunca teria visto.',
            defaultQuestion: 'Que coisa legal e diferente aconteceu hoje só porque o plano original mudou de rumo?',
            challengeAct: 'ficou muito chateado quando um combinado precisou ser alterado de última hora, sentindo que o dia todo tinha perdido a graça.',
            breathCue: 'soltou o ar como quem sopra as velas do barquinho, sentindo que contornar a curva traz surpresas boas e novas alegrias.'
        },
        ceu_nuvens_desfusao: {
            label: '105. O Céu Azul que Nunca Muda (Desfusão Cognitiva Infantil / ACT)',
            defaultMetaphor: 'O céu azul grandioso da tarde: nuvens cinzentas, brancas ou de chuva passam por ele o tempo todo voando com o vento, mas o céu não se transforma em nuvem; ele continua azul, espaçoso e sereno, observando cada uma passar sem nunca perder a sua paz.',
            defaultQuestion: 'Se nós somos o céu azul gigante, você consegue ver aquele pensamento chato indo embora como uma nuvenzinha soprada pelo vento?',
            challengeAct: 'ficou preso numa ideia preocupada que não saía da cabeça, achando que aquela preocupação era maior que o mundo inteiro.',
            breathCue: 'imaginou o pensamento colado numa nuvem de algodão, inspirou com calma e soprou bem devagarzinho vendo a nuvem voar para longe no horizonte.'
        },
        abraco_ancora_noturna: {
            label: '106. A Âncora do Abraço Noturno (Segurança de Vínculo & Apego Seguro)',
            defaultMetaphor: 'A âncora de carinho no porto seguro: mesmo quando o navio desliga os motores e fica no escuro do mar, a corrente dourada de amor mantém tudo firme no cais quentinho, garantindo que o acordar será cheio de beijos e sorrisos.',
            defaultQuestion: 'Você sente como a nossa mãozinha dada guarda toda a proteção do mundo enquanto você viaja pelos sonhos?',
            challengeAct: 'sentiu um aperto no peito querendo que o papai ou a mamãe ficassem acordados a noite inteira bem do ladinho da cama.',
            breathCue: 'apertou a mãozinha com carinho, sentiu a presença mansa e respirou fundo com a certeza inabalável de que o amor nunca vai embora.'
        },
        cinema_mental_catastrofe: {
            label: '107. O Cinema Mental e a Troca de Fita (Desfusão de Pensamentos Catastróficos / "E se?")',
            defaultMetaphor: 'O projetor de imagens da gruta encantada: às vezes ele coloca na parede um filme de tempestade inventada que assusta, mas a mãozinha sábia pode apertar o botão de pausa, trocar a fita e projetar um lago sereno com patinhos nadando em paz.',
            defaultQuestion: 'Qual é o filme mais gostoso e engraçado que o seu pensamento quer projetar na hora de dormir?',
            challengeAct: 'começou a imaginar que algo muito ruim aconteceria amanhã, com o coração acelerado e a cabeça inventando monstros que nem existiam.',
            breathCue: 'apertou suavemente o botão imaginário no meio do peito, soprou o ar bem devagarzinho e viu a tela cinzenta se encher de luz dourada e calma.'
        },
        orquestra_passarada: {
            label: '108. A Orquestra da Passarada (Manejo de Ansiedade de Desempenho & Comparação)',
            defaultMetaphor: 'A grande árvore cantante da floresta: o canário tem um trinado agudo, o sabiá canta grave e a corujinha faz um som macio; ninguém tenta imitar ninguém porque a harmonia mais linda acontece quando cada um oferece a sua própria voz única com alegria.',
            defaultQuestion: 'O que o seu coração mais gosta em ser exatamente você, com o seu jeito especial de falar, rir e brincar?',
            challengeAct: 'ficou com vergonha de falar ou cantar na roda de amigos, achando que a sua voz não era tão afinada ou bonita quanto a dos outros passarinhos.',
            breathCue: 'soltou o queixo e os ombros, inspirou sentindo a música doce que mora no próprio peito e soltou um murmúrio suave sentindo-se acolhido pela mata inteira.'
        },
        tartaruga_ritmo_proprio: {
            label: '109. O Passo da Tartaruga Sábia (Ritmo Orgânico & Desaceleração de Cobranças)',
            defaultMetaphor: 'A tartaruga anciã que cruza as pedras musgosas do riacho: os coelhos passam correndo e tropeçam, mas ela dá um passinho firme de cada vez, sentindo a textura da terra e desfrutando o perfume das flores sem nenhuma pressa de chegar.',
            defaultQuestion: 'Como é tranquilo saber que você não precisa correr; cada dia tem o seu tempo certinho de aprender e saborear?',
            challengeAct: 'ficou aflito achando que estava demorando demais para terminar uma tarefa e que todo mundo estava na frente, com vontade de chorar no meio do caminho.',
            breathCue: 'pousou os pés firmes no chão, respirou como a tartaruga serena e deu um passinho manso de cada vez com total tranquilidade.'
        },
        mancha_tinta_asa: {
            label: '110. A Mancha que Virou Asa de Dragão (Acolhimento do Erro & Curiosidade Gentil)',
            defaultMetaphor: 'O pintor aprendiz que derramou uma gota preta no meio do papel branco: em vez de amassar a folha com raiva, pegou o pincel de ponta fina, puxou dois traços e aquela mancha virou a asa mais incrível de um dragão protetor que soprava flores.',
            defaultQuestion: 'Você já viu que quando algo sai diferente do esperado, a gente pode inventar uma brincadeira ainda mais genial com isso?',
            challengeAct: 'errou o traço do desenho ou o encaixe da pecinha e sentiu uma raiva repentina, com vontade de jogar o papel longe e desistir de criar.',
            breathCue: 'olhou para o erro com olhos curiosos de cientista brincalhão, soltou o ar rindo baixinho e perguntou: que coisa mágica essa manchinha quer virar?'
        },
        piquenique_lona: {
            label: '111. O Piquenique debaixo da Lona (Tolerância a Mudanças Imprevistas de Planos)',
            defaultMetaphor: 'A família de quatis que preparou um banquete de frutas no gramado quando caiu uma chuva de surpresa: eles esticaram uma lona de folhas de bananeira na varanda e descobriram que comer frutas ouvindo o barulho da chuva era cem vezes mais gostoso do que no sol.',
            defaultQuestion: 'Qual foi uma surpresa inesperada de hoje que no final das contas acabou sendo divertida?',
            challengeAct: 'ouviu que o passeio no parque precisou ser cancelado por causa do tempo e cruzou os braços com cara amarrada, sentindo que o dia estava arruinado.',
            breathCue: 'abriu os braços devagarzinho, puxou o cheiro gostoso da terra molhada e soprou o ar inventando um castelo seguro dentro da sala.'
        },
        clube_arvore_oca: {
            label: '112. O Clube da Árvore Oca (Acolhimento da Exclusão & Sentimento de Rejeição)',
            defaultMetaphor: 'O tronco da sumaúma que guarda um abrigo secreto: quando uma brincadeira no pátio não tem espaço, a floresta abre a porta da árvore oca onde os amigos mais leais, carinhosos e gentis se reúnem para contar histórias que curam qualquer tristeza.',
            defaultQuestion: 'Quem são as pessoas e bichinhos que fazem você se sentir o ser mais querido e importante do universo?',
            challengeAct: 'viu dois colegas cochichando e não foi chamado para a brincadeira, sentindo um nó gelado na garganta e a sensação de estar sozinho no mundo.',
            breathCue: 'abraçou os joelhos bem quentinho, respirou fundo lembrando do abraço seguro de quem te ama de verdade e sentiu o calor voltar ao peito.'
        },
        onda_massagem_praia: {
            label: '113. A Onda que Massageia a Areia (Consciência Corporal & Regulação Vagal)',
            defaultMetaphor: 'A maré mansa do entardecer: ela sobe devagarzinho molhando a areia e soltando cada grãozinho duro, e quando recua leva embora as conchinhas pesadas, deixando a praia perfeitamente lisa, fresca e relaxada de ponta a ponta.',
            defaultQuestion: 'Se uma onda quentinha de carinho passar pelos seus pés, joelhos e bracinhos agora, onde ela vai deixar você mais relaxado?',
            challengeAct: 'deitou na cama com os punhos cerrados, as pernas rígidas e a mandíbula travada, sem conseguir perceber onde o corpinho estava guardando tensão.',
            breathCue: 'imaginou uma onda morna subindo dos pezinhos até a cabeça no inspirar… e derretendo todo o peso do corpo no colchão no expirar suave.'
        },
        semaforo_coruja_sabia: {
            label: '114. O Semáforo da Coruja Guardiã (Pausa Pré-Ação & Manejo de Impulsividade)',
            defaultMetaphor: 'A luz de três cores no alto do galho da coruja: o vermelho diz "pare e congele os pezinhos", o amarelo diz "respire e pense numa escolha amiga" e o verde diz "aja com o coração calmo". Três segundos de pausa mudam o destino da floresta inteira.',
            defaultQuestion: 'Como é bom quando a gente dá uma paradinha de três segundos antes de falar ou empurrar, e escolhe um caminho de paz?',
            challengeAct: 'sentiu vontade de arrancar o brinquedo da mão do amigo ou gritar no meio da sala quando a ansiedade tomou conta do corpinho.',
            breathCue: 'viu a luz amarela da coruja acender na mente, contou um, dois, três tempos respirando mansinho e escolheu falar com palavras calmas.'
        },
        escudo_vagalumes: {
            label: '115. O Escudo Dourado dos Vaga-lumes (Proteção Contra Pesadelos & Medo Noturno)',
            defaultMetaphor: 'O círculo brilhante de cem vaga-lumes amigos: quando a noite fica profunda, eles pousam na cabeceira da cama e tecem uma cúpula de fios luminosos dourados onde nenhum sonho feio consegue entrar; só pensamentos doces e estrelas prateadas têm passagem.',
            defaultQuestion: 'Que sonho bonito você vai convidar para entrar pela portinha dourada do seu escudo esta noite?',
            challengeAct: 'lembrou de uma cena feia de um desenho animado antes de fechar os olhos e ficou com medo de apagar a luz do abajur.',
            breathCue: 'fechou as pálpebras, imaginou o brilho quentinho dos vaga-lumes em volta do travesseiro e respirou sentindo a proteção inabalável da noite.'
        },
        mapa_texturas_noite: {
            label: '116. O Mapa das Texturas da Noite (Desconexão Sensorial de Telas & Presença Plena)',
            defaultMetaphor: 'O explorador da toca perfumada: quando as luzes elétricas se apagam, os dedos descobrem a maciez do lençol de algodão, o nariz sente o cheirinho de lavanda no travesseiro e os ouvidos escutam a cantoria doce dos grilos no jardim.',
            defaultQuestion: 'Qual é a textura ou o cheirinho mais gostoso que você está sentindo aqui na sua caminha agora?',
            challengeAct: 'estava com os olhos vidrados na telinha luminosa, achando o mundo real sem graça e sem querer desligar o aparelho.',
            breathCue: 'passou a mãozinha suavemente pelo lençol, respirou fundo sentindo o ar fresco entrar pelo nariz e soltou o ar aconchegando-se no ninho fofo.'
        },
        curativo_folhas_hortela: {
            label: '117. O Curativo de Folhas de Hortelã (Gentileza Consigo Mesmo & Autocompaixão)',
            defaultMetaphor: 'O ursinho curandeiro que carrega folhas frescas de hortelã e mel: quando alguém se machuca por fora ou por dentro, ele não briga nem culpa ninguém; ele apenas encosta a folhinha fresca na ferida, sopra com ternura e diz "vai passar, estou aqui com você".',
            defaultQuestion: 'Se você pudesse colocar uma folhinha de carinho no seu próprio peito agora, que palavra doce ela diria para você?',
            challengeAct: 'disse palavras duras sobre si mesmo depois de derrubar um copo ou errar na tarefa, achando que fazia tudo errado.',
            breathCue: 'pousou a mãozinha no peito com gentileza infinita, respirou o perfume suave da hortelã imaginária e sentiu o calor do perdão e da ternura.'
        },
        carvalho_pequenino: {
            label: '118. O Carvalho que Aproveita o Sol de Hoje (Paciência com o Próprio Crescimento)',
            defaultMetaphor: 'A plantinha de carvalho na encosta da montanha: ela não fica esticando as folhas para tentar ser tão alta quanto as árvores centenárias hoje à noite; ela sabe que para ser forte amanhã, o melhor trabalho de hoje é beber a água mansa e dormir profundamente.',
            defaultQuestion: 'O que o seu corpinho mais gostou de fazer hoje enquanto foi criança?',
            challengeAct: 'queria fazer coisas de gente grande agora mesmo, frustrado porque certas brincadeiras ainda eram difíceis para o seu tamanho.',
            breathCue: 'espreguiçou as patinhas no colchão, inspirou sentindo as raízes calmas crescerem na terra e soltou o ar entregando o descanso à noite.'
        },
        beijo_invisivel_palma: {
            label: '119. O Beijo Invisível na Palma da Mão (Vínculo Seguro em Dias Corridos)',
            defaultMetaphor: 'O carimbo de coração invisível no centro da mãozinha: mesmo quando o dia foi cheio de correrias e compromissos, aquele beijo carinhoso depositado na palma fica pulsando quentinho; basta encostar a mão no rosto para sentir o abraço completo.',
            defaultQuestion: 'Você consegue sentir o calorzinho gostoso do nosso beijo na palma da sua mãozinha agora?',
            challengeAct: 'sentiu saudade durante a tarde corrida e achou que o tempo com a família tinha sido curto demais antes de dormir.',
            breathCue: 'fechou a mãozinha suavemente como quem guarda uma joia preciosa, encostou na bochecha, respirou fundo e sorriu em paz.'
        },
        barquinho_algodao_sono: {
            label: '120. O Barquinho de Algodão (Entrega Mansa à Gravidade & Sono Reparador)',
            defaultMetaphor: 'O barquinho feito de plumas de algodão que desce o riacho dos sonhos: ele não precisa de remos, nem de motor, nem de mapa; a correnteza mansa sabe exatamente o caminho até a ilha das estrelas cadentes, e o único trabalho do passageiro é deitar, fechar os olhos e se deixar levar.',
            defaultQuestion: 'Para onde o seu barquinho de algodão vai navegar bem levinho esta noite?',
            challengeAct: 'estava tentando controlar o sono, com medo de fechar os olhos e perder alguma coisa do dia.',
            breathCue: 'soltou todo o peso do corpinho no colchão, deu um suspiro longo e gostoso, e deixou o riacho da noite embalar o sono mais doce do mundo.'
        },
        sensibilidade_auditiva: {
            label: '121. A Concha Acústica da Coruja (Filtro Sensorial & Proteção Contra Barulhos do Dia)',
            defaultMetaphor: 'A penugem macia e aveludada em volta das orelhinhas da coruja guardiã: ela funciona como um filtro mágico que deixa passar apenas o canto manso do vento e transforma os barulhos pontudos do mundo num sussurro morno e acolhedor.',
            defaultQuestion: 'Como é gostoso sentir as suas orelhinhas e a sua cabecinha envoltas num silêncio quentinho de algodão?',
            challengeAct: 'ouviu muitos sons altos e conversas misturadas ao longo do dia, sentindo a cabecinha zumbir e as orelhinhas cansadas querendo paz.',
            breathCue: 'fechou os olhinhos de manso, respirou o ar puro sentindo a maciez do travesseiro abraçar a cabeça e soltou um suspiro de veludo protetor.'
        },
        procedimento_medico: {
            label: '122. A Armadura Prateada do Tatu-Peba (Coragem no Médico, Vacina & Exames)',
            defaultMetaphor: 'O escudo prateado e brilhante do tatu guerreiro da mata: ele sabe que uma picadinha rápida dura menos que três batidas do coração, e que o escudo da coragem deixa entrar apenas o remédio protetor que cuida da saúde para continuar correndo livre.',
            defaultQuestion: 'Você sente o quanto você é corajoso e forte mesmo quando o desafio dá um friozinho na barriga?',
            challengeAct: 'lembrou de ter que ir ao médico ou tomar uma picadinha de remédio e sentiu as perninhas tremerem, querendo fugir dali.',
            breathCue: 'segurou bem firme a mão quentinha de quem te ama, puxou o ar enchendo o peito de coragem por três segundos e soltou um sopro vitorioso e calmo.'
        },
        transicao_sono_telas: {
            label: '123. O Manto Estrelado da Noite Sem Telas (Desaceleração Visual & Melatonina Mansa)',
            defaultMetaphor: 'O véu de veludo azul-profundo que a noite estende sobre as colinas: quando os vaga-lumes e as telinhas descansam suas luzes elétricas, a luz mágica das estrelas e os sonhos mais bonitos finalmente conseguem descer devagarinho para abraçar a cama.',
            defaultQuestion: 'Que imagem gostosa e mansa você quer pintar com o seu pensamento agora que a tela apagou?',
            challengeAct: 'queria ficar mais um tempinho olhando para as cores rápidas da telinha mágica, sentindo os olhinhos arderem e o coração inquieto.',
            breathCue: 'pousou as mãozinhas sobre os olhos fechados por cinco segundos, respirou fundo sentindo o escuro morno relaxar as pálpebras e soltou o ar em paz.'
        },
        respiracao_mariposa: {
            label: '124. As Asas Aveludadas da Mariposa-Lunar (Respiração Lúdica 4 Tempos & Ancoragem Vagal)',
            defaultMetaphor: 'A mariposa-lunar de asas prateadas na relva do cerrado: para voar até as estrelas mais altas ela abre as asas em quatro tempos calmos, segura a brisa por quatro tempos, fecha as asas em quatro tempos e descansa em silêncio. Um ritmo tão suave que embala o coração como um balanço morno.',
            defaultQuestion: 'Você sentiu as batidinhas do seu coraçãozinho ficando cada vez mais mansas e tranquilas, como passos na relva?',
            challengeAct: 'deitou com o coração acelerado e a respiração curtinha, como se tivesse acabado de correr uma maratona inteira pela sala.',
            breathCue: 'inspirou contando um, dois, três, quatro… segurou o ar bem macio… e soltou devagarinho contando um, dois, três, quatro até derreter no colchão.'
        },
        seguranca_vinculo: {
            label: '125. A Cabaninha de Folhas de Sumaúma (Vínculo Seguro & Amor Presente em Todo Canto)',
            defaultMetaphor: 'A cabana de folhas gigantes da sumaúma protetora: mesmo quando os adultos estão no cômodo ao lado preparando o dia de amanhã, o abraço e o carinho permanecem cobrindo o quarto como uma tenda invisível que protege cada segundo do descanso.',
            defaultQuestion: 'Você sabe que o nosso amor e o nosso abraço estão sempre com você, aqui bem pertinho, a noite inteira?',
            challengeAct: 'olhou para a porta do quarto e sentiu vontade de chamar três vezes, com receio de ficar sozinho na caminha.',
            breathCue: 'abraçou o travesseiro sentindo o calor do nosso abraço guardado dentro dele, respirou fundo sentindo segurança total e aconchegou o queixinho sorrindo.'
        },
        flexibilidade_tdah: {
            label: '126. O Cipó que Dança com o Vento (Flexibilidade Cognitiva & Mente Criativa Mansa)',
            defaultMetaphor: 'O cipó verdejante que balança no alto da gameleira: quando o vento sopra forte para a direita ele dança para a direita, quando sopra para a esquerda ele faz um laço engraçado; ele nunca quebra porque tem a sabedoria da flexibilidade e o coração leve como pluma.',
            defaultQuestion: 'Como é divertido quando o nosso plano muda e a gente transforma tudo numa brincadeira nova e surpreendente?',
            challengeAct: 'ficou irritado porque a regra do jogo mudou ou o horário da brincadeira precisou ser ajustado, com vontade de cruzar os braços e emburrar.',
            breathCue: 'soltou os braços e as pernas como se fossem cipós bem moles, respirou fundo soprando a teimosia para o céu e sorriu pronto para inventar uma rota nova.'
        },
        luto_pet_colar: {
            label: '127. O Colar Invisível de Estrelas (Luto Afetivo & Saudade Mansa do Bichinho Querido)',
            defaultMetaphor: 'A caixinha de prata invisível que mora no centro do peito: cada lambida gostosa, cada corrida na relva e cada afago macio do bichinho viraram estrelas pequeninas que nunca se apagam. Elas dormem dentro do coração e iluminam o caminho para sempre.',
            defaultQuestion: 'Qual é a lembrança mais engraçada e quentinha do seu bichinho que faz o seu peito sorrir agora?',
            challengeAct: 'olhou para a caminha vazia no canto da sala e sentiu uma lágrima silenciosa rolar na bochecha, com uma saudade comprida apertando o peito.',
            breathCue: 'pôs a mãozinha onde o coração bate manso, puxou o ar sentindo o amor infinito guardado ali dentro e soprou suave como quem manda um beijinho de luz para o céu.'
        },
        mudanca_casa_semente: {
            label: '128. A Semente Viajante do Ipê (Adaptação a Nova Casa / Nova Cidade)',
            defaultMetaphor: 'A sementinha com asas de algodão que voa no vento morno: ela viaja por colinas e rios até encontrar um quintal acolhedor. Ali na terra nova ela estica as raízes e descobre que a sua flor é linda em qualquer jardim.',
            defaultQuestion: 'Qual cantinho da sua nova caminha você mais gosta de enfeitar com a sua imaginação?',
            challengeAct: 'viu as caixas empilhadas e as paredes diferentes, sentindo uma estranheza esquisita na garganta e com medo de não conseguir se acostumar.',
            breathCue: 'respirou o ar fresquinho da noite no quarto novo, sentiu o chão firme debaixo da cama e soltou o ar sabendo que onde a gente ama é sempre o nosso lar.'
        },
        tedio_descanso: {
            label: '129. O Lago Espelhado da Montanha (Tolerância ao Silêncio, Tédio & Descanso sem Telas)',
            defaultMetaphor: 'O lago de águas paradas no topo da serra: ele não precisa correr feito cachoeira o tempo todo. Quando fica imóvel e sem agitação nenhuma, reflete a lua cheia e as estrelas com uma beleza mágica que a pressa não consegue ver.',
            defaultQuestion: 'Como é gostoso deixar o pensamento flutuar livre, sem pressa nenhuma de fazer coisa alguma?',
            challengeAct: 'ficou inquieto porque não tinha nenhum joguinho nem vídeo novo para ver, achando o silêncio do quarto comprido e sem graça.',
            breathCue: 'fechou os olhos, respirou bem devagar ouvindo o murmúrio manso da noite e sentiu a imaginação criar formas mágicas e tranquilas.'
        },
        pensamentos_riacho: {
            label: '130. As Folhas que Boiam no Riacho (Desfusão Cognitiva de Ruminações Noturnas)',
            defaultMetaphor: 'O riacho transparente da floresta: cada pensamento que vem na cabeça é como uma folha dourada que caiu na água. A gente senta na margem macia, olha a folhinha boiando e deixa a correnteza levar embora, sem precisar pular no rio.',
            defaultQuestion: 'Qual folhinha de pensamento você quer ver deslizar mansinha pelo riacho até sumir na curva?',
            challengeAct: 'começou a lembrar de coisas que precisava fazer ou de palavras que disseram durante o dia, com a cabecinha dando voltas feito carrossel sem parar.',
            breathCue: 'imaginou cada pensamento pousando numa folha de lótus na água, respirou fundo e soprou de leve, vendo a água calma levar tudo embora.'
        },
        vergonha_acolhida: {
            label: '131. A Pirueta Engraçada do Bem-te-vi (Acolhimento da Vergonha & Erros Públicos)',
            defaultMetaphor: 'O bem-te-vi jovem que escorregou no galho molhado durante o pouso: em vez de se esconder atrás das folhas, deu uma cambalhota no ar e inventou um passo de dança tão engraçado que todos os passarinhos bateram asas de alegria.',
            defaultQuestion: 'Você sabe que errar ou tropeçar faz parte de toda brincadeira linda e que todo mundo já tropeçou um dia?',
            challengeAct: 'tropeçou ou errou uma palavra na frente dos outros e sentiu as bochechas queimarem de calor, com vontade de sumir dentro de um buraco escuro.',
            breathCue: 'soltou um suspiro quentinho sorrindo, abraçou o próprio peito com carinho e lembrou que a ternura da gente é maior do que qualquer tropeço.'
        },
        sensibilidade_sons: {
            label: '132. O Fone Aveludado da Lebre Noturna (Sensibilidade Auditiva & Fogos/Barulhos)',
            defaultMetaphor: 'A lebrezinha da campina que tem orelhas compridas e delicadas: quando os trovões ou os rojões fazem estrondos no céu, ela coloca seu cobertor de musgo fofo sobre a cabeça e entra na sua toca macia, onde os sons altos viram apenas batidinhas de tambor distante.',
            defaultQuestion: 'Como é gostoso sentir o aconchego fofo do travesseiro abafando todos os barulhos lá de fora?',
            challengeAct: 'ouviu um som alto e repentino na rua e sentiu o corpo inteiro tremer, puxando o cobertor com o coração disparado.',
            breathCue: 'pousou as mãos suaves sobre as orelhinhas, respirou três vezes num ritmo de berço e sentiu a proteção quente do seu ninho.'
        },
        coragem_medico: {
            label: '133. A Gotinha Mágica do Curandeiro da Mata (Coragem para Médico / Dentista / Vacina)',
            defaultMetaphor: 'A plantinha no canteiro da floresta que recebeu uma gota de orvalho medicinal na raiz: foi só uma picadinha rápida de nada, e em poucos minutos ela ficou forte, com folhas verdes brilhantes e imune a todos os ventos fortes.',
            defaultQuestion: 'Qual superpoder de cura mora escondidinho no seu corpo que cuida de você o tempo todo?',
            challengeAct: 'pensou na visita ao médico ou no remedinho com gosto esquisito e sentiu as mãozinhas suarem frio de nervoso.',
            breathCue: 'apertou a mão de quem ama sentindo proteção total, respirou fundo enchendo o peito de força e soltou o ar como um guerreiro tranquilo.'
        },
        aquarela_livre: {
            label: '134. A Tinta que Dança na Água (Perfeccionismo Criativo & Amor pelo Rascunho)',
            defaultMetaphor: 'A aquarela mágica que se espalha no papel molhado: ela não segue linhas retas de régua. Quando uma cor encosta na outra, cria um tom lilás ou esmeralda novo que ninguém havia planejado, e esse é exatamente o maior encanto da arte.',
            defaultQuestion: 'Que cor bonita a sua mente quer pintar nos seus sonhos desta noite?',
            challengeAct: 'apagou o desenho tantas vezes que a folha quase rasgou, achando que nada do que fazia ficava perfeito como queria.',
            breathCue: 'olhou para o desenho com olhar de carinho, respirou fundo sentindo a liberdade de criar e soltou o ar com um sorriso de paz.'
        },
        desapego_leve: {
            label: '135. A Mochilinha Leve da Andorinha (Desapego Carinhoso de Objetos e Brinquedos Velhos)',
            defaultMetaphor: 'A andorinha viajante que adora voar entre nuvens douradas: ela sabe que para voar alto e livre não precisa carregar todas as pedrinhas do chão; ela guarda a gratidão no peito e viaja com as asas leves.',
            defaultQuestion: 'Como é gostoso abrir espaço na prateleira para coisas novas e saber que o carinho das lembranças nunca se perde?',
            challengeAct: 'precisou doar um brinquedo de quando era bebê e sentiu um apego apertado, com medo de perder aquele pedacinho de história.',
            breathCue: 'abraçou o objeto com gratidão, respirou fundo agradecendo pelos momentos felizes e soltou o ar sentindo as mãozinhas leves.'
        },
        apresentacao_escolar: {
            label: '136. O Canto do Sabiá no Galho Aberto (Segurança em Apresentações & Voz Própria)',
            defaultMetaphor: 'O sabiá-laranjeira no topo do ipê: ele não canta para provar nada para ninguém; ele canta porque a floresta é acolhedora e a sua melodia traz alegria para quem ouve. A sua voz é um presente doce para o mundo.',
            defaultQuestion: 'Qual é a historinha ou música que você mais gosta de compartilhar com quem você ama?',
            challengeAct: 'lembrou que teria de falar ou cantar na frente da sala toda no dia seguinte e sentiu um nó na garganta e os joelhos bambos.',
            breathCue: 'pôs a mão no centro do peito, sentiu o ar entrar limpo e fresco, e soltou soprando uma brisa mansa que destravou a coragem de ser quem é.'
        },
        duas_casas_porto: {
            label: '137. O Farol que Guia os Dois Portos (Transição entre Casas & Previsibilidade Afetiva)',
            defaultMetaphor: 'O barquinho iluminado que navega entre duas enseadas seguras: em cada margem há um farol aceso, um cais macio e um abraço esperando, e o mar inteiro entre elas carrega o mesmo amor que nunca muda.',
            defaultQuestion: 'Qual coisinha especial você gosta de levar com você entre os seus dois cantinhos seguros?',
            challengeAct: 'olhou para a mochila arrumada de viagem entre as rotinas da semana e sentiu uma saudade misturada com incerteza no peito.',
            breathCue: 'abraçou o próprio peito com carinho, puxou o ar imaginando uma ponte de luz dourada ligando os dois ninhos e soltou com tranquilidade.'
        },
        cuidado_sensorial_corte: {
            label: '138. A Ovelhinha e a Brisa da Tosquia (Aceitação Sensorial: Corte de Cabelo, Unhas e Banho)',
            defaultMetaphor: 'A ovelhinha da serra que sentia o pelo ficar pesado no verão: quando o vento morno passou penteando e aparando só as pontinhas com cuidado de pluma, ela sentiu a pele respirar fresquinha e leve como nuvem.',
            defaultQuestion: 'Qual sensação gostosa de água morninha ou massagem calma ajuda o seu corpo a ficar bem relaxado?',
            challengeAct: 'ouviu o barulhinho da tesoura ou sentiu o toque frio da água nas orelhas e encolheu os ombrinhos querendo sair correndo do lugar.',
            breathCue: 'segurou uma mão quentinha de confiança, inspirou devagar imaginando plumas macias nos ombros e soltou o ar derretendo a tensão.'
        },
        letrinhas_vagalumes: {
            label: '139. A Trilha das Letrinhas Vagalumes (Paciência na Leitura, Escrita e Tarefa Escolar)',
            defaultMetaphor: 'As letrinhas brilhantes que pousam na folha de papel como vaga-lumes tímidos: no começo elas piscam devagarinho uma por uma, mas quando a gente olha com calma e sem pressa, elas dão as mãos e formam pontes mágicas de histórias.',
            defaultQuestion: 'Qual palavra bonita ou descoberta nova deu alegria aos seus olhos hoje?',
            challengeAct: 'tropeçou duas vezes numa palavra comprida do caderno e quis fechar o livro com raiva achando que nunca ia aprender rápido.',
            breathCue: 'descansou os olhinhos por três segundos, inspirou fundo dando tempo à mente curiosa e soltou num suspiro amigo e paciente.'
        },
        esquilinho_ideias: {
            label: '140. O Esquilinho das Muitas Ideias (Esquecimento & Gentileza Consigo no TDAH)',
            defaultMetaphor: 'O esquilinho inventor que tinha um cérebro cheio de foguetes dourados pulando ao mesmo tempo: às vezes uma noz ficava esquecida num galho porque ele já estava imaginando dez pontes novas; com uma cestinha de lembretes e um sorriso gentil, cada ideia acha seu lugar.',
            defaultQuestion: 'Qual ideia criativa e brilhante passou pela sua cabecinha hoje que fez você sorrir?',
            challengeAct: 'esqueceu o casaco ou o recado na mochila mais uma vez e ficou bravo consigo mesmo achando que sua cabeça era distraída demais.',
            breathCue: 'pousou a mão carinhosa na testa, respirou devagarinho agradecendo à sua mente inventiva e soltou o ar acolhendo seu ritmo único.'
        },
        lua_nao_larga: {
            label: '141. A Lua que Nunca Solta a Terra (Medo Noturno de Perder os Cuidadores)',
            defaultMetaphor: 'A lua prateada que gira silenciosa ao redor da terra a noite inteira: mesmo quando uma nuvem passa na frente por um instante, a corda invisível de gravidade e carinho continua intacta até o sol voltar.',
            defaultQuestion: 'Você sente como estamos sempre ligadinhos pelo coração, mesmo quando cada um dorme no seu quarto?',
            challengeAct: 'sentiu um aperto súbito na hora de apagar a luz, com medo de que algo mudasse ou de ficar sozinho durante a madrugada.',
            breathCue: 'sentiu o cheirinho do travesseiro seguro, inspirou contando quatro batidas calmas do coração e soltou num suspiro de confiança.'
        },
        tartaruga_viagem: {
            label: '142. A Tartaruga Navegadora do Tempo (Impaciência em Filas, Trânsito e Esperas)',
            defaultMetaphor: 'A tartaruga sábia do rio manso: ela sabe que bater o casco não faz a correnteza correr mais depressa, então aproveita o caminho para contar as nuvens que parecem bichinhos e inventar músicas no silêncio.',
            defaultQuestion: 'Qual brincadeira de imaginação a gente pode inventar quando precisa esperar um tempinho no caminho?',
            challengeAct: 'ficou inquieto na cadeirinha ou na fila demorada, perguntando a cada minuto se já tinha chegado a hora de sair.',
            breathCue: 'encostou as costas confortáveis no apoio, respirou sentindo o tempo desacelerar e soltou o ar num ritmo calmo de passeio.'
        },
        escudo_mangueira: {
            label: '143. O Escudo de Luz da Mangueira (Proteção Emocional contra Provocações e Apelidos)',
            defaultMetaphor: 'A mangueira antiga do pomar: quando alguém joga uma pedrinha ou uma palavra sem cuidado, as folhas não guardam o espinho; a brisa sacode o galho, a palavra cai no chão e a árvore continua doce dando frutos de luz.',
            defaultQuestion: 'Que coisa verdadeira e bonita você sabe sobre você mesmo que nenhuma palavra boba pode apagar?',
            challengeAct: 'ouviu um comentário chato ou risadinha de um colega e ficou repetindo aquela frase na cabeça na hora de dormir.',
            breathCue: 'imaginou um escudo transparente e morno ao redor do peito, respirou fundo limpando a mente e soltou deixando a palavra chata ir para longe.'
        },
        boto_correnteza: {
            label: '144. O Boto que Aprende na Correnteza (Frustração em Esportes e Coordenação Motora)',
            defaultMetaphor: 'O boto-cor-de-rosa jovem treinando seus primeiros saltos no rio: nas primeiras tentativas ele espirra água para todo lado e cai de barriga, mas cada mergulho ensina um músculo novo até o salto ficar leve feito dança.',
            defaultQuestion: 'Qual movimento do seu corpo ficou um pouquinho melhor hoje só porque você continuou brincando?',
            challengeAct: 'errou o chute ou deixou a torre cair na brincadeira e sentiu vontade de abandonar o jogo na mesma hora.',
            breathCue: 'sacudiu os bracinhos soltando a tensão dos músculos, inspirou com coragem tranquila e soltou o ar pronto para descansar forte.'
        },
        cachoeira_curativa: {
            label: '145. O Banho Morno da Cachoeira Curativa (Acolhimento durante Gripes, Febre ou Mal-Estar)',
            defaultMetaphor: 'A toquinha morna de folhas macias onde o filhote descansa quando está dodói: por dentro do corpinho trabalham milhares de pequenas luzinhas guardiãs limpando tudo devagar, enquanto o sono traz força nova para amanhã.',
            defaultQuestion: 'Onde o seu corpinho está precisando de mais aconchego e descanso gostoso esta noite?',
            challengeAct: 'sentiu o corpo molinho, o nariz trancado ou o calor da febre, ficando choroso e impaciente para voltar a correr.',
            breathCue: 'fechou os olhos sentindo a água imaginária fresquinha na testa, inspirou mansinho e soltou entregando o corpo ao repouso curativo.'
        },
        joaninha_jardim: {
            label: '146. A Joaninha Guardiã das Flores (Curiosidade Gentil diante de Insetos e Pequenos Seres)',
            defaultMetaphor: 'A joaninha de pintinhas pretas pousada na folha de hortelã: ela é pequenina como uma gota d’água, tem muito mais medo de nós do que nós dela, e passa o dia cuidando do jardim para as flores crescerem sadias.',
            defaultQuestion: 'Qual bichinho pequeno da natureza você acha mais curioso e interessante de observar de longe?',
            challengeAct: 'viu uma mariposa ou formiguinha perto da janela e deu um pulo assustado, imaginando que todo bichinho pequeno pudesse machucar.',
            breathCue: 'observou de longe com segurança, puxou o ar devagar sentindo respeito pela natureza e soltou num suspiro tranquilo e protetor.'
        },
        barraca_estrelas: {
            label: '147. A Barraca das Estrelas Amigas (Segurança ao Dormir Fora ou Acampar pela Primeira Vez)',
            defaultMetaphor: 'A cabaninha iluminada sob o mesmo céu de sempre: mesmo em uma cama diferente ou na casa dos avós, o céu acima do telhado tem as mesmas constelações vigilantes e o coração leva o cheiro de casa guardado por dentro.',
            defaultQuestion: 'Qual objeto ou pensamento gostoso de casa acompanha você onde quer que você vá dormir?',
            challengeAct: 'sentiu estranheza com os sons e cheiros de um quarto diferente na hora de deitar, sentindo o peito apertado de saudade.',
            breathCue: 'abraçou o cobertor bem macio, inspirou lembrando do rosto de quem ama e soltou o ar transformando a novidade em aventura serena.'
        },
        abraco_corpo: {
            label: '148. O Boa-Noite para Cada Partezinha do Corpo (Gratidão Somática & Relaxamento Muscular)',
            defaultMetaphor: 'Os operários gentis do castelo do corpo: os pezinhos que correram o dia todo, as mãozinhas que desenharam e abraçaram, e os olhinhos que viram tantas cores agora vestem pijamas de algodão e desligam as luzes um por um.',
            defaultQuestion: 'Se você desse um boa-noite carinhoso para os seus pés e suas mãos agora, como eles responderiam descansando?',
            challengeAct: 'deitou com a mente ainda elétrica querendo lembrar do dia inteiro, sem perceber que os músculos ainda estavam apertados no colchão.',
            breathCue: 'soltou os dedinhos dos pés, depois os joelhos, os ombros e o queixo, expirando longo até o corpo afundar macio no travesseiro.'
        },
        cerca_florida: {
            label: '149. A Cerca Florida do Pomar (Acolhendo Limites e o "Não" com Segurança)',
            defaultMetaphor: 'A cerquinha baixa coberta de jasmins ao redor do jardim: ela não existe para tirar a liberdade de quem brinca, mas para mostrar onde termina a grama segura e onde começa o barranco, protegendo cada passo com amor firme.',
            defaultQuestion: 'Você percebe como quem cuida de você diz "não" quando quer proteger a sua saúde e alegria?',
            challengeAct: 'ouviu um limite claro na hora de encerrar um doce ou uma brincadeira e sentiu o peito ferver querendo negociar sem parar.',
            breathCue: 'respirou fundo sentindo a firmeza gentil do abraço que protege, soltou a teimosia no ar e acolheu o descanso com paz.'
        },
        orvalho_amanha: {
            label: '150. O Orvalho que Prepara o Sol da Manhã (Esperança Serena para o Novo Dia)',
            defaultMetaphor: 'As gotinhas silenciosas de orvalho que se formam na madrugada escura: ninguém ouve o barulho delas nascendo na grama, mas quando o primeiro raio dourado toca o horizonte, o campo inteiro brilha feito diamantes de alegria.',
            defaultQuestion: 'Que coisinha boa e simples você gostaria de viver quando o sol gentil acordar amanhã?',
            challengeAct: 'terminou o dia cansado de tantas tarefas e pensou que amanhã teria de recomeçar tudo de novo sem descanso suficiente.',
            breathCue: 'fechou as pálpebras pesadas como pétalas dobradas, inspirou fundo a calma da madrugada e soltou num sono profundo, leve e reparador.'
        },
        pesadelo_espanta: {
            label: '151. O Filtro de Folhas do Sonho Bom (Acolhimento após Pesadelos Noturnos)',
            defaultMetaphor: 'A teia dourada de folhas macias tecida pela aranha-tecelã da floresta: ela deixa passar somente as imagens doces da noite, enquanto os sustos e sonhos bagunçados derretem feito neblina assim que o vento manso sopra.',
            defaultQuestion: 'Qual sonho bonito e engraçado você gostaria de convidar para visitar o seu travesseiro hoje?',
            challengeAct: 'acordou assustado lembrando de uma sombra estranha de sonho antigo e ficou olhando para a porta com o coração batendo depressa.',
            breathCue: 'tocou a mãozinha morna do cuidador, inspirou o ar cheiroso da mata em paz e soprou devagar dissolvendo toda neblina assustada.'
        },
        sobrecarga_sensorial_toca: {
            label: '152. A Toca de Veludo do Tamanduá (Descompressão após Sobrecarga Sensorial)',
            defaultMetaphor: 'A toquinha silenciosa forrada de musgo verde depois de um dia de festa barulhenta: quando os ouvidos e olhos recebem luzes e sons demais, entrar no casulo quietinho devolve a maciez do mundo sem pressa nenhuma.',
            defaultQuestion: 'Como os seus ouvidos e os seus olhinhos agradecem quando o quarto fica quietinho e na meia-luz?',
            challengeAct: 'voltou de um lugar cheio de vozes altas, luzes fortes e cheiros misturados, sentindo o corpo todo arrepiado e irritado com qualquer barulhinho.',
            breathCue: 'cobriu as orelhinhas por dois segundos com as mãos em concha, inspirou fundo no silêncio gostoso e soltou o peso de todo o barulho do dia.'
        },
        hiperfoco_troca: {
            label: '153. O Trem das Estações que Sabe Parar na Plataforma (Transição de Hiperfoco)',
            defaultMetaphor: 'O trenzinho colorido que ama correr pelos trilhos da brincadeira favorita: ele não precisa sumir para sempre quando chega à estação do banho ou do sono — ele só estaciona na garagem iluminada para descansar e brilhar de novo amanhã.',
            defaultQuestion: 'Onde você vai estacionar a sua brincadeira favorita na imaginação para ela esperar feliz até amanhã?',
            challengeAct: 'estava tão mergulhado em montar peças e imaginar mundos que chorou bravo quando chegou a hora de guardar tudo para dormir.',
            breathCue: 'deu um aceno carinhoso de "até amanhã" para os brinquedos, inspirou devagarinho e sentiu paz na mudança tranquila de estação.'
        },
        dor_crescimento: {
            label: '154. As Raízes que Esticam Debaixo da Terra (Dor de Crescimento Noturna)',
            defaultMetaphor: 'As árvores jovens do cerrado esticando os galhos durante a noite: às vezes a casca dá uma leve repuxada nas perninhas porque o corpo está ficando mais alto e mais forte exatamente enquanto a gente dorme.',
            defaultQuestion: 'Quanto você acha que o seu coração e suas perninhas já cresceram desde a semana passada?',
            challengeAct: 'sentiu um incômodo chatinho nas canelas ou joelhos ao esticar as pernas na cama, ficando inquieto e sem entender por que doía.',
            breathCue: 'recebeu uma massagem morna e circular nas perninhas, inspirou fundo e soltou o ar imaginando uma luz dourada amaciando os músculos.'
        },
        consulta_medica: {
            label: '155. O Estetoscópio que Ouve a Música do Peito (Medo de Médico, Vacina ou Exames)',
            defaultMetaphor: 'O passaro-doutor da floresta que só quer escutar a batida de tambor feliz do coração e conferir se todas as engrenagens estão afinadas: mesmo quando dá uma picadinha rápida de formiga, ela dura menos que um bocejo e vira escudo protetor.',
            defaultQuestion: 'Qual superpoder invisível você ganha toda vez que cuida direitinho da sua saúde?',
            challengeAct: 'lembrou que tinha consulta ou exame marcado e sentiu o estômago embrulhar só de imaginar o jaleco branco.',
            breathCue: 'pôs a mão no próprio peito sentindo o tum-tum forte e valente, inspirou como um explorador corajoso e soltou o susto devagar.'
        },
        mudanca_casa_caramujo: {
            label: '156. O Caramujo que Leva o Brilho por Onde Vai (Mudança de Casa ou Quarto)',
            defaultMetaphor: 'O passarinho que constrói um novo ninho em uma árvore mais alta: as paredes e a janela mudam de lugar, mas o cheiro do cobertor, as risadas em família e o amor que mora dentro da gente viajam juntos na mesma bagagem.',
            defaultQuestion: 'Qual cantinho novo do quarto ou da casa tem mais a sua cara e o seu jeitinho?',
            challengeAct: 'olhou para as caixas ou para as paredes desconhecidas do quarto novo e sentiu um aperto de estranheza antes de fechar os olhos.',
            breathCue: 'abraçou o ursinho ou travesseiro conhecido, puxou o ar sentindo o cheirinho familiar e soltou num suspiro de pertencimento.'
        },
        luto_pet_patinhas: {
            label: '157. A Estrela de Patinhas no Jardim do Céu (Luto Suave & Saudade de Pet)',
            defaultMetaphor: 'O amigo bichinho que correu tudo o que podia na grama daqui e virou uma estrelinha macia no céu: toda vez que a gente lembra de uma travessura dele e sorri com carinho, a estrelinha abana a cauda lá de cima.',
            defaultQuestion: 'Qual lembrança gostosa e engraçada faz o seu coração ficar quentinho quando lembra de quem você ama?',
            challengeAct: 'sentiu uma lágrima silenciosa escorrer ao olhar para a caminha vazia ou para uma foto antiga, com saudade apertada no peito.',
            breathCue: 'acolheu a lágrima com um carinho no rosto, inspirou enviando um beijo para o céu estrelado e soltou num suspiro terno de gratidão.'
        },
        irmaos_sono: {
            label: '158. Os Dois Galhos da Mesma Mangueira (Rivalidade entre Irmãos na Hora de Dormir)',
            defaultMetaphor: 'Dois galhos irmãos que crescem no mesmo tronco forte: durante o dia cada um balança para um lado diferente procurando sol, mas quando chega a noite as folhas se tocam no alto e protegem o mesmo ninho contra o vento.',
            defaultQuestion: 'Qual coisa legal ou engraçada você e seu irmão ou amigo conseguem fazer melhor quando estão juntos?',
            challengeAct: 'discutiu por causa do espaço no sofá ou do brinquedo antes de escovar os dentes e deitou ainda emburrado.',
            breathCue: 'soltou os punhos fechados sobre o lençol, inspirou imaginando paz nos dois lados do quarto e soltou num suspiro conciliador.'
        },
        enurese_acolhimento: {
            label: '159. A Nuvem que Ainda Aprende a Segurar a Chuva (Acolhimento sem Vergonha na Cama)',
            defaultMetaphor: 'A nuvenzinha aprendiz que está treinando fechar as torneirinhas de madrugada: às vezes uma gotinha escapa sem querer enquanto o cérebro está descansando fundo — ninguém briga com a nuvem, a gente apenas troca o lençol seco com carinho e segue aprendendo.',
            defaultQuestion: 'Você sabe que o seu corpinho está aprendendo coisas novas todos os dias no ritmo certinho dele?',
            challengeAct: 'sentiu vergonha ou medo de decepcionar os pais por causa de um escape de xixi durante o sono pesado.',
            breathCue: 'recebeu um abraço quentinho sem bronca nenhuma, inspirou aliviado e soltou toda a vergonha no ar da noite segura.'
        },
        trovoada_chuva: {
            label: '160. O Tambor Distante das Nuvens Trabalhadoras (Medo de Trovoada e Relâmpagos)',
            defaultMetaphor: 'Os gigantes gentis do céu batendo tambores para acordar as sementes dorminhocas lá embaixo: o barulho parece alto porque o céu é grande, mas aqui dentro de casa o teto é forte, os vidros são firmes e a tempestade só passa regando as flores.',
            defaultQuestion: 'Como você imagina o jardim amanhecendo verdinho e limpinho depois que essa chuva passar?',
            challengeAct: 'escutou um trovão forte lá fora e encolheu os ombros debaixo do lençol, querendo tapar os ouvidos até parar.',
            breathCue: 'contou os segundos calmos entre o clarão e o som, inspirou sentindo a segurança das paredes de casa e soltou o susto em paz.'
        },
        autonomia_rotina: {
            label: '161. O Pequeno Guardião do Pijama e da Escova (Autonomia na Rotina Noturna)',
            defaultMetaphor: 'O filhote de lobo-guará que cuida sozinho das próprias patas antes de deitar: cada dentinho escovado e cada botão do pijama fechado é como vestir uma armadura macia de algodão dizendo "eu já consigo cuidar do meu descanso".',
            defaultQuestion: 'Qual parte da sua rotina de boa-noite você já consegue fazer sozinho com muito orgulho?',
            challengeAct: 'enrolou na sala fugindo do banho e da escova de dentes porque queria que os adultos fizessem tudo por ele ou adiassem o sono.',
            breathCue: 'sentiu o frescor gostoso do rosto limpo e do pijama macio, inspirou satisfeito e soltou num sorriso tranquilo de dever cumprido.'
        },
        perfeccionismo_letra: {
            label: '162. A Trilha Torta da Formiga Artista (Perfeccionismo na Escrita e Tarefa Escolar)',
            defaultMetaphor: 'A formiguinha aprendiz desenhando caminhos na areia: nenhuma linha na natureza é igual à de uma régua de metal — as folhas têm nervuras tortinhas e mesmo assim formam as árvores mais lindas da floresta.',
            defaultQuestion: 'O que você aprendeu hoje mesmo quando a letra ou o desenho não saiu do jeitinho que você imaginou?',
            challengeAct: 'chorou frustrado em cima do caderno porque borrou uma palavra com a borracha e achou que não sabia fazer nada direito.',
            breathCue: 'fechou o caderno suavemente para o dia seguinte, inspirou perdoando os errinhos de treino e soltou num suspiro acolhedor.'
        },
        saudade_avos: {
            label: '163. O Perfume de Bolo na Ponte da Memória (Saudade de Avós ou Familiares Distantes)',
            defaultMetaphor: 'A caixinha mágica de lembranças guardada atrás do coração: quando a gente fecha os olhos e chama por quem mora longe, o abraço da memória viaja mais rápido que qualquer avião e esquenta as cobertas na hora.',
            defaultQuestion: 'Se você pudesse mandar um sonho abraçado para alguém que mora longe hoje, quem escolheria?',
            challengeAct: 'sentiu saudade repentina dos avós ou de um parente querido na hora em que o quarto ficou silencioso.',
            breathCue: 'pousou as duas mãos sobre o peito morno, inspirou lembrando do sorriso querido e soltou enviando um boa-noite silencioso.'
        },
        volta_aulas: {
            label: '164. A Mochila de Descobertas da Manhã (Transição Férias para Escola)',
            defaultMetaphor: 'O esquilo explorador arrumando sua bolsinha de nozes no fim do descanso: voltar para a clareira dos amigos traz novidades, risadas no recreio e histórias novas para contar à noite, sem perder o colinho seguro da volta para casa.',
            defaultQuestion: 'Qual amigo ou brincadeira gostosa vai ser legal reencontrar quando a manhã chegar?',
            challengeAct: 'ficou agitado pensando no despertador de amanhã cedo e na volta das aulas depois dos dias livres.',
            breathCue: 'imaginou a mochila já arrumada e quietinha no canto, inspirou fundo confiante e soltou a preocupação de madrugada.'
        },
        inquietacao_motora: {
            label: '165. O Rio que Vira Lago Espelhado (Inquietação Corporal & Pés Inquietos na Cama)',
            defaultMetaphor: 'O riacho rápido que correu entre pedras o dia inteiro e finalmente encontra um lago largo e fundo: ali a água não precisa mais pular nem fazer espuma — ela se espalha lisinha refletindo a lua inteira sem pressa.',
            defaultQuestion: 'Você consegue sentir suas perninhas e seus braços ficando quietinhos feitos água parada de lago?',
            challengeAct: 'rolava de um lado para o outro no colchão, batendo os pés e mexendo os dedos sem conseguir desligar o movimento do corpo.',
            breathCue: 'apertou forte os punhos e os pés por três segundos… e depois soltou tudo de uma vez, afundando pesado e macio na cama.'
        },
        frustracao_regras: {
            label: '166. O Dado que Rola para Todos os Lados (Perder em Jogos de Regra & Esportividade)',
            defaultMetaphor: 'A brincadeira de esconde-esconde das cigarras: se o jogo terminasse sempre igual, ninguém teria surpresa nenhuma — perder uma rodada só significa que o tabuleiro está vivo e pronto para outra risada amanhã.',
            defaultQuestion: 'Qual foi a parte mais divertida de brincar junto hoje, mesmo sem olhar para o placar?',
            challengeAct: 'perdeu no jogo de tabuleiro antes do jantar e ficou remoendo na cama que o jogo tinha sido injusto.',
            breathCue: 'inspirou fundo soltando a vontade de ganhar todas as vezes e expirou leve, sabendo que a amizade vale mais que qualquer ponto.'
        },
        leitura_voz_alta: {
            label: '167. O Sabiá que Canta no Seu Próprio Compasso (Insegurança na Leitura em Voz Alta)',
            defaultMetaphor: 'O sabiá-laranjeira aprendendo uma melodia nova na árvore: no começo ele troca uma nota e gagueja um trinado, mas nenhuma árvore ri do sabiá — a floresta inteira espera paciente até a música sair fluida do peito.',
            defaultQuestion: 'Que palavrinha difícil você já consegue ler hoje que antes parecia um mistério?',
            challengeAct: 'tropeçou em algumas sílabas lendo na frente da turma e deitou com medo de precisar ler em voz alta outra vez.',
            breathCue: 'sentiu a garganta relaxar com o ar morno, inspirou devagarinho dando tempo à própria voz e soltou num suspiro corajoso.'
        },
        desapego_naninha: {
            label: '168. O Cobertor que Virou Capa de Aventureiro (Despedida Gentil da Chupeta ou Naninha)',
            defaultMetaphor: 'A folha-berço que cuidou da lagarta quando ela era pequenina: quando as asas crescem fortes, a folha continua guardada com carinho na memória da árvore, enquanto o bichinho descobre que já sabe dormir seguro com a própria respiração.',
            defaultQuestion: 'Como é gostoso perceber que você está ficando grande sem perder nenhum pouquinho do nosso carinho?',
            challengeAct: 'sentiu falta de um objeto antigo de bebê na hora de pegar no sono e pediu por ele com voz chorosa.',
            breathCue: 'segurou a própria mão no peito como uma almofadinha macia, inspirou profundo e soltou sentindo conforto próprio por dentro.'
        },
        choro_sem_motivo: {
            label: '169. A Bruma que Limpa o Céu da Tardinha (Choro Cansado sem Motivo Aparente)',
            defaultMetaphor: 'A garoa fininha que cai no fim de um dia quente mesmo sem nuvem escura: às vezes o coração juntou dezenas de pequenas emoções ao longo do dia e precisa só de algumas lágrimas mansas para esvaziar o balde e dormir leve.',
            defaultQuestion: 'Não é bom saber que você nunca precisa explicar tudo para ganhar um abraço bem apertado?',
            challengeAct: 'começou a chorar sentido de repente antes de deitar, sem nem saber dizer exatamente o que tinha acontecido.',
            breathCue: 'descansou a bochecha no ombro seguro, inspirou devagarinho no ritmo do coração adulto e soltou num suspiro longo de alívio.'
        },
        gratidao_maos_mente: {
            label: '170. O Baú Dourado das Três Coisas Boas (Gratidão Noturna & Consolidação Positiva)',
            defaultMetaphor: 'O esquilo colecionador de sementes luminosas: antes de fechar os olhos da toca, ele guarda três lembranças brilhantes do dia — um sorriso, uma descoberta e um abraço — para que o sono faça esses tesouros florescerem durante a noite.',
            defaultQuestion: 'Quais são as três coisinhas boas de hoje que você quer guardar no seu baú dourado antes de dormir?',
            challengeAct: 'só conseguia lembrar do único momento chato da tarde, esquecendo todas as brincadeiras e carinhos que também aconteceram.',
            breathCue: 'sorriu de leve com os olhos fechados, inspirou agradecendo ao dia que passou e soltou num sono doce, protegido e profundo.'
        },
        pesadelos_monstros_pintor: {
            label: '171. O Pintor de Nuvens do Sonho (Pesadelos & Imagens Assustadoras Noturnas)',
            defaultMetaphor: 'As sombras grandes da parede quando a lanterna acende: basta mudar a lanterna de posição ou acender o pincel da imaginação para transformar qualquer dragão feio num cachorrinho banguela de chapéu engraçado.',
            defaultQuestion: 'Se você pudesse escolher um amigo corajoso para entrar no seu sonho hoje e cuidar da sua nuvem, quem seria?',
            challengeAct: 'lembrou de um sonho assustador da outra noite e ficou com receio de fechar os olhos e encontrar o mesmo monstro de novo.',
            breathCue: 'espremeu os olhinhos e depois relaxou a testa inteira, pintando com a respiração calma um jardim seguro ao redor da cama.'
        },
        timidez_roda: {
            label: '172. O Caracol que Espia pela Janela da Casinha (Timidez & Falar na Roda Escolar)',
            defaultMetaphor: 'O caramujo gentil da horta: ele não precisa sair correndo da concha na hora em que todo mundo olha; primeiro coloca só as anteninhas para fora, sente que a terra é amiga, e só depois mostra o sorriso no seu próprio tempo.',
            defaultQuestion: 'Qual é um jeitinho pequeno e confortável de mostrar sua voz quando você se sentir pronto?',
            challengeAct: 'ficou quietinho na roda da escola com vontade de contar uma ideia legal, mas sentiu as palavras presas na garganta.',
            breathCue: 'pousou a mão no peito como quem diz "tudo bem ir devagar", inspirou suave e soltou relaxando os ombros e o queixo.'
        },
        presenca_telas_pais: {
            label: '173. O Farol que Volta Sempre para o Porto (Ciúme de Celular / Atenção Dividida)',
            defaultMetaphor: 'O barquinho e o farol da enseada: às vezes o farol precisa piscar para outros barcos lá fora durante o trabalho, mas quando a noite chega, toda a luz dourada do farol se volta quentinha apenas para o barquinho ancorado bem perto.',
            defaultQuestion: 'Qual foi o momento de hoje em que você sentiu o nosso olho-no-olho bem grudadinho e gostoso?',
            challengeAct: 'sentiu um aperto chato quando o adulto precisou responder mensagens no telefone bem na hora em que queria mostrar um desenho.',
            breathCue: 'encostou a cabeça no peito morno que agora estava 100% ali, inspirou sentindo o cheiro familiar e soltou no aconchego.'
        },
        domingo_noite_segunda: {
            label: '174. A Ponte de Pedrinhas Lisas (Ansiedade de Domingo à Noite & Segunda-Feira)',
            defaultMetaphor: 'O viajante que olha a trilha da semana inteira de uma vez e acha que é comprida demais: mas quando olha apenas para a primeira pedrinha lisa da manhã seguinte, descobre que só precisa dar um passinho fácil de cada vez.',
            defaultQuestion: 'Qual é a primeira coisinha simples e gostosa que vai acontecer logo depois que você acordar amanhã?',
            challengeAct: 'começou a contar quantas tarefas teria na semana inteira e sentiu a barriga dar um nó na noite de domingo.',
            breathCue: 'soprou para longe as tarefas de sexta-feira que ainda nem existem, ficando quentinho apenas no travesseiro de agora.'
        },
        medo_medico_vacina: {
            label: '175. O Escudo Invisível do Guardião (Medo de Médico, Exame ou Picadinha)',
            defaultMetaphor: 'A gotinha mágica de coragem que viaja pelo braço por apenas três segundos: ela faz um beliscão pequenininho só para acordar os soldadinhos invisíveis da saúde, e enquanto você sopra um catavento imaginário, o susto já acabou.',
            defaultQuestion: 'Como você consegue soprar bem devagarinho feito vento de catavento se precisar ser corajoso por três segundos?',
            challengeAct: 'ficou tenso lembrando que esta semana teria consulta ou vacina e apertou as pernas embaixo do lençol.',
            breathCue: 'soprou comprido como se girasse um catavento colorido de papel, deixando os braços pesados, soltos e tranquilos.'
        },
        sobrecarga_sensorial_casaco: {
            label: '176. O Casaco Macio do Silêncio (Sobrecarga Sensorial & Barulhos Altos)',
            defaultMetaphor: 'A concha do mar guardada no bolso: quando o pátio da escola ou a festa fica barulhenta demais, o corpo tem o direito de procurar um cantinho quieto, tapar os ouvidos com calma e ouvir o som manso do próprio mar interior.',
            defaultQuestion: 'O que ajuda seus ouvidos e seu corpinho a descansarem quando o mundo parece alto ou rápido demais?',
            challengeAct: 'chegou em casa irritado e exausto depois de um lugar cheio de gritos, música alta e luzes piscando sem parar.',
            breathCue: 'cobriu os olhos com as mãos em concha macia, inspirou no silêncio protegido do quarto e soltou devagar.'
        },
        tedio_criativo: {
            label: '177. A Nuvem Branca Que Vira Qualquer Desenho (Tédio Sem Telas & Imaginação)',
            defaultMetaphor: 'Uma folha em branco no começo da tarde: primeiro parece vazia e sem graça, mas quando a pressa vai embora, a mente abre uma porta secreta onde caixas viram naves e almofadas viram montanhas.',
            defaultQuestion: 'Se o seu sonho hoje fosse feito com uma caixa mágica de papelão, o que você construiria dentro dela?',
            challengeAct: 'reclamou que não tinha nada para fazer quando a televisão desligou e achou que o tempo estava parado.',
            breathCue: 'soltou um bocejo gostoso, deixou os pensamentos flutuarem livres como nuvens e sentiu a paz de não precisar de pressa.'
        },
        dormir_propria_cama: {
            label: '178. A Toca Estrelada do Pequeno Explorador (Transição para Dormir na Própria Cama)',
            defaultMetaphor: 'O filhote de raposa que ganha sua própria toca forrada de musgo cheiroso: a toca dos pais fica logo ali ao lado, ligada pelo mesmo túnel quentinho de carinho e pelo mesmo vento calmo da noite.',
            defaultQuestion: 'O que deixa a sua caminha mais gostosa, cheirosa e segura na hora de apagar a luz?',
            challengeAct: 'achou sua cama grande e silenciosa demais na hora de dormir sozinho e chamou três vezes para não ficar longe.',
            breathCue: 'abraçou o travesseiro macio sentindo que a proteção mora em todo o quarto, inspirou calmo e fechou os olhos.'
        },
        reparacao_pos_explosao: {
            label: '179. A Ponte Consertada Depois da Tempestade (Culpa Pós-Birra & Reparação Afetiva)',
            defaultMetaphor: 'A árvore que balançou forte num vento bravo e derrubou dois galhinhos no chão: quando o vento passa, o sol não briga com a árvore — ele aquece as folhas para ela crescer inteira e forte outra vez.',
            defaultQuestion: 'Como é bom saber que mesmo depois de um momento difícil de raiva, o nosso amor continua inteiro e quentinho?',
            challengeAct: 'ficou triste consigo mesmo na cama lembrando que tinha gritado mais cedo e teve medo de que os pais ainda estivessem bravos.',
            breathCue: 'recebeu um beijo lento na testa, inspirou o perdão calmo do fim do dia e soltou todo o peso do peito.'
        },
        despedida_brinquedo_pet: {
            label: '180. A Estrela que Guarda Nossas Lembranças (Perda de Brinquedo ou Despedida Afetiva)',
            defaultMetaphor: 'Quando algo querido parte ou se perde pelo caminho, tudo o que brincamos juntos não some no nada — vira um fio brilhante costurado dentro da memória que ninguém pode tirar da gente.',
            defaultQuestion: 'Qual é a lembrança mais quentinha e engraçada que você quer guardar para sempre no coração?',
            challengeAct: 'sentiu uma tristeza funda na hora de deitar porque perdeu um objeto especial ou lembrou de uma despedida.',
            breathCue: 'deixou o olho marejar sem pressa, inspirou acolhendo a saudade no colo e soltou sentindo carinho guardado.'
        },
        pedir_ajuda: {
            label: '181. Os Dois Pássaros que Voam Juntos (Aprender a Pedir Ajuda Sem Vergonha)',
            defaultMetaphor: 'Até as águias mais fortes pegam carona nas correntes de vento quentes do vale: pedir ajuda não significa ser fraco, significa ser sábio o bastante para não carregar uma pedra grande sozinho.',
            defaultQuestion: 'Quem são as pessoas seguras a quem você pode estender a mão sempre que um nó parecer apertado demais?',
            challengeAct: 'tentou fazer tudo sozinho até chorar escondido porque achou que pedir ajuda era coisa de quem não sabe.',
            breathCue: 'abriu as mãozinhas antes fechadas com força, inspirou aliviado e soltou sabendo que tem equipe com ele.'
        },
        paciencia_irmao_menor: {
            label: '182. A Árvore Grande que Dá Sombra ao Broto (Paciência com Irmão ou Amigo Menor)',
            defaultMetaphor: 'O ipê antigo do quintal vendo uma mudinha recém-nascida que ainda balança com qualquer brisa: ele lembra que também já foi pequeno um dia e abre os galhos devagarinho para ensinar pelo exemplo tranquilo.',
            defaultQuestion: 'Qual foi uma coisa legal que você já sabe fazer hoje e que pode ensinar com calma para quem ainda está aprendendo?',
            challengeAct: 'perdeu a paciência quando o irmão ou amigo menor derrubou sua torre ou não entendeu as regras da brincadeira.',
            breathCue: 'esticou os braços devagar como galhos firmes e serenos, inspirou paciência e soltou um sorriso gentil.'
        },
        medo_trovoes_chuva: {
            label: '183. Os Tambores Distantes que Regam a Floresta (Medo de Trovões e Chuva Forte)',
            defaultMetaphor: 'O trovão lá fora é apenas o som de duas nuvens fofas batendo palma no céu para avisar às raízes das árvores que a água fresca está chegando para lavar a poeira do mundo enquanto a gente está seco aqui dentro.',
            defaultQuestion: 'Como é gostoso ouvir a chuva batendo no telhado sabendo que o nosso quarto é um abrigo firme e quentinho?',
            challengeAct: 'encolheu as pernas debaixo do lençol toda vez que um relâmpago clareava a janela e o trovão roncava lá fora.',
            breathCue: 'puxou o cobertor até o queixo macio, inspirou sentindo a firmeza segura das paredes de casa e soltou relaxado.'
        },
        mudanca_casa_escola: {
            label: '184. A Mochila Que Leva o Ninho Dentro (Mudança de Casa, Sala ou Escola)',
            defaultMetaphor: 'Quando a andorinha troca de árvore na estação nova, ela não perde quem é — leva no peito a mesma música, as mesmas asas e as pessoas que a amam, descobrindo só uma janela diferente para ver o sol.',
            defaultQuestion: 'O que continua igualzinho e seguro na nossa família mesmo quando mudamos de lugar?',
            challengeAct: 'sentiu frio na barriga pensando em lugares novos, corredores diferentes e rostos desconhecidos.',
            breathCue: 'tocou o próprio coração lembrando que a casa verdadeira mora nos abraços conhecidos, e respirou calmo.'
        },
        curiosidade_limites_seguros: {
            label: '185. A Cerca Florida do Jardim (Por Que Existem Limites e Combinados Protetores)',
            defaultMetaphor: 'A cerca de madeira baixa ao redor do jardim não serve para prender os bichinhos — ela existe para avisar onde termina a grama segura e começa o penhasco fundo, permitindo brincar livre sem cair.',
            defaultQuestion: 'Qual combinado da nossa casa existe justamente para proteger a sua alegria e o seu corpo?',
            challengeAct: 'ficou bravo na hora de ouvir "não pode" ou "já deu a hora" e achou que os combinados só serviam para estragar a diversão.',
            breathCue: 'inspirou entendendo o cuidado escondido em cada limite, soltou o ar e sentiu o descanso de ser bem cuidado.'
        },
        gratidao_corpo_descanso: {
            label: '186. O Boa-Noite das Pernas e Mãos Trabalhadoras (Acolhimento Corporal & Sono Profundo)',
            defaultMetaphor: 'Os pezinhos que correram, as mãos que desenharam, os olhos que leram cores e o coração que bateu sem parar merecem agora uma medalha de descanso: cada parte do corpo desliga a luzinha verde até o sol nascer.',
            defaultQuestion: 'Qual parte do seu corpinho trabalhou mais forte hoje e merece um boa-noite bem macio agora?',
            challengeAct: 'estava cansado depois de um dia cheio, mas ainda sentia o corpo tenso sem conseguir entregar o peso para o colchão.',
            breathCue: 'agradeceu em silêncio aos pés, às pernas, à barriga e às pálpebras, afundando devagarinho num sono reparador.'
        },
        enurese_acolhida: {
            label: '187. O Guardião Silencioso das Águas (Segurança Noturna & Paciência sem Vergonha)',
            defaultMetaphor: 'O pequeno reservatório da nascente da serra: enquanto o corpo aprende a conversar com o sono, ninguém briga com a nuvem se chover na madrugada — cada noite é apenas treino gentil para o corpo ficar ainda mais sabidinho.',
            defaultQuestion: 'Você sabe que o nosso amor continua inteirinho, seco ou molhado, em todas as noites do ano?',
            challengeAct: 'sentiu vergonha ou medo de fechar os olhos por receio de escapar xixi na cama durante o sono pesado.',
            breathCue: 'relaxou a barriguinha sem nenhum peso de culpa, inspirou tranquilidade e entregou o corpo ao descanso seguro.'
        },
        dislexia_ritmo_leitura: {
            label: '188. As Pegadas na Areia no Próprio Compasso (Ritmo de Leitura & Aprendizagem Sem Pressa)',
            defaultMetaphor: 'As letrinhas de um livro são como pedrinhas coloridas num riacho: algumas pessoas atravessam pulando rápido, outras saboreiam o brilho de cada pedra com calma — os dois jeitos chegam perfeitamente ao outro lado do rio.',
            defaultQuestion: 'Qual palavra ou história divertida você gostou de descobrir no seu próprio tempo hoje?',
            challengeAct: 'ficou cansado e chateado na hora da tarefa porque as letras pareciam dançar na folha e os outros iam mais depressa.',
            breathCue: 'descansou os olhinhos cansados no escuro macio, inspirou respeito pelo próprio ritmo e soltou o ar bem sereno.'
        },
        discalculia_numeros: {
            label: '189. O Pomar das Pedrinhas Contadas nos Dedos (Carinho com Números & Raciocínio Lógico)',
            defaultMetaphor: 'Os números não são monstros de prova: são apenas sementinhas que moram nos dez dedos da mão, esperando alguém paciente contar uma por uma como quem organiza estrelas no céu.',
            defaultQuestion: 'Quantas estrelas imaginárias cabem bem quietinhas na palma da sua mão agora?',
            challengeAct: 'travou diante dos números da lição e achou que a cabecinha não sabia fazer contas como os colegas.',
            breathCue: 'abriu os dedinhos bem soltos sobre o lençol, inspirou clareza mansa e soltou toda a pressa de acertar de primeira.'
        },
        tique_motor_corpo: {
            label: '190. O Passarinho que Sacode as Penas (Acolhimento de Tiques & Movimentos Involuntários)',
            defaultMetaphor: 'Quando uma folha faz cócegas no galho, o passarinho dá uma sacudidinha rápida nas penas e logo volta a descansar: o corpo às vezes faz pequenos sinais quando sente energia acumulada, sem precisar de bronca nem susto.',
            defaultQuestion: 'Como o seu corpinho fica bem gostoso quando recebe um abraço que deixa tudo molinho?',
            challengeAct: 'tentou segurar à força um piscar ou movimento repetitivo do corpo e acabou ficando ainda mais cansado e tenso.',
            breathCue: 'soltou os ombros, o pescoço e o rosto sem precisar segurar nada com rigidez, afundando em paz no travesseiro.'
        },
        gagueira_fala_mansa: {
            label: '191. O Rio que Faz Curvinha Antes de Cantar (Disfluência / Falar Sem Pressa)',
            defaultMetaphor: 'Mesmo o rio mais bonito encontra uma pedrinha redonda e dá uma voltinha mansa antes de continuar cantando — sua voz e suas ideias continuam preciosas mesmo quando a palavra dá uma paradinha para tomar fôlego.',
            defaultQuestion: 'Qual ideia bonita sua você sabe que a gente sempre vai esperar com todo o tempo do mundo para ouvir?',
            challengeAct: 'tentou contar uma história animado na roda, sentiu uma palavra enroscar no meio e ficou com vontade de não falar mais.',
            breathCue: 'inspirou um fôlego bem largo e macio até a barriga, sabendo que ninguém aqui tem pressa nenhuma.'
        },
        alta_sensibilidade_pas: {
            label: '192. As Antenas Douradas da Borboleta (Alta Sensibilidade Emocional & Empatia)',
            defaultMetaphor: 'A borboleta de antenas fininhas percebe o perfume de flores que ninguém mais nota e sente o vento antes de todo mundo: sentir forte é um superpoder bonito que só pede um casulo bem silencioso ao cair da noite.',
            defaultQuestion: 'Qual detalhe pequenininho e bonito do dia só o seu coração sensível percebeu hoje?',
            challengeAct: 'ficou com o coração apertado absorvendo o barulho, a pressa ou o choro de todo mundo ao redor.',
            breathCue: 'dobrou as asinhas suaves ao redor de si mesmo, inspirou proteção e soltou todo o peso que não era seu.'
        },
        ecoansiedade_planeta: {
            label: '193. A Mudinha que Cuida do Seu Canteiro (Preocupação com a Natureza & Futuro)',
            defaultMetaphor: 'Um passarinho pequeno não precisa carregar o oceano inteiro no bico — basta regar com carinho a flor bem diante da sua janela enquanto milhares de outros amigos cuidam de suas próprias florestas pelo mundo.',
            defaultQuestion: 'Qual gesto gentil pela natureza deixa o seu coração tranquilo hoje antes de fechar os olhos?',
            challengeAct: 'ouviu notícias sobre queimadas ou animais em perigo e foi para a cama preocupado com o tamanho do mundo.',
            breathCue: 'inspirou gratidão pela brisa viva das árvores, soltou a preocupação grande demais e descansou em paz.'
        },
        hospital_cirurgia_calma: {
            label: '194. Os Guardiões de Jaleco & O Sono Mágico (Preparo para Procedimento ou Internação)',
            defaultMetaphor: 'Os médicos e enfermeiros são como mecânicos gentis de estrelas que preparam um sopro macio de sono mágico para consertar o que precisa enquanto você sonha com nuvens doces e acorda direto no colo da família.',
            defaultQuestion: 'Qual sonho colorido você quer escolher para visitar enquanto os guardiões cuidam direitinho da sua saúde?',
            challengeAct: 'sentiu frio na barriga pensando em aparelhos estranhos, quarto diferente ou exame no hospital.',
            breathCue: 'apertou a mãozinha firme de quem ama você, inspirou coragem quentinha e soltou todo o receio.'
        },
        viagem_aviao_longa: {
            label: '195. O Barquinho Que Navega Acima das Nuvens (Adaptação em Viagem / Voo Longo)',
            defaultMetaphor: 'O avião ou carro noturno é apenas um grande berço com janelinha que desliza suave sobre o tapete de algodão das nuvens, levando o mesmo travesseiro, a mesma voz e o mesmo abraço até o destino.',
            defaultQuestion: 'O que tem dentro da sua mochilinha que traz o cheirinho da nossa casa para qualquer lugar do mundo?',
            challengeAct: 'ficou agitado com o barulho constante da viagem e a demora para chegar ao lugar novo.',
            breathCue: 'encostou a cabeça no apoio macio, inspirou no ritmo manso do motor e soltou embalado feito rede.'
        },
        perder_jogo_esporte: {
            label: '196. O Vento que Muda a Bola de Direção (Esportividade & Lidar com Derrota em Jogos)',
            defaultMetaphor: 'Até os passarinhos campeões do vento às vezes erram o pouso num galho molhado: perder uma partida hoje não apaga a alegria de correr no campo nem tudo o que os pés aprenderam para a próxima brincadeira.',
            defaultQuestion: 'Qual foi o lance divertido ou a risada com os amigos que valeu mais do que o placar de hoje?',
            challengeAct: 'voltou para casa emburrado porque o seu time perdeu ou o dado não caiu no número que precisava.',
            breathCue: 'soltou as mãos e os ombros tensos da disputa, inspirou leveza de brincadeira e sorriu sereno.'
        },
        autonomia_vestir_escovar: {
            label: '197. Os Passinhos do Pequeno Guardião (Autonomia Diária: Escovar, Vestir e Organizar)',
            defaultMetaphor: 'O filhote de lobo aprende uma pegada de cada vez: primeiro amarra uma fita, depois limpa os dentinhos brilhantes como cristais da caverna, sentindo o orgulho manso de cuidar do próprio corpo com carinho.',
            defaultQuestion: 'Qual coisinha de gente grande você já faz sozinho e que dá um orgulho gostoso no seu peito?',
            challengeAct: 'reclamou na hora de escovar os dentes e vestir o pijama, querendo fugir da rotina noturna pela casa.',
            breathCue: 'deitou limpinho e cheiroso no lençol fresco, inspirou o alívio do dever cumprido e entregou o corpo ao sono.'
        },
        sonho_lucido_protetor: {
            label: '198. O Chapéu de Guardião dos Sonhos (Soberania Imaginativa Antes de Dormir)',
            defaultMetaphor: 'Antes de fechar as cortinas das pálpebras, você pode escolher o pincel dourado da imaginação e desenhar a porta secreta do seu sonho — uma floresta de vague-lumes mansos onde você é sempre o amigo protegido.',
            defaultQuestion: 'Qual porta colorida você quer abrir na imaginação assim que fechar os olhinhos hoje?',
            challengeAct: 'ficou enrolando para apagar o abajur porque a mente não sabia que cena bonita imaginar no escuro.',
            breathCue: 'pousou a mão sobre o coração calmo, inspirou a imagem de um jardim sereno e fechou os olhos sorrindo.'
        },
        volta_as_aulas_ferias: {
            label: '199. A Ponte de Arco-Íris Pós-Férias (Transição Suave de Volta às Aulas)',
            defaultMetaphor: 'As férias são como um piquenique comprido na relva, e a volta à escola é a ponte colorida que leva você para contar suas novas histórias e reencontrar os sorrisos dos amigos na sala.',
            defaultQuestion: 'Qual história ou desenho das suas férias você está mais animado para mostrar amanhã?',
            challengeAct: 'sentiu preguiça misturada com friozinho na barriga na véspera de voltar a acordar cedo para a escola.',
            breathCue: 'entregou a mochila já arrumadinha ao descanso da noite, inspirou tranquilidade e fechou os olhos.'
        },
        acolhimento_erro_conserto: {
            label: '200. O Vaso Dourado do Kintsugi Infantil (Reparação sem Medo Após Quebrar Algo)',
            defaultMetaphor: 'Na arte antiga das montanhas, quando uma tigela racha sem querer, os artesãos juntam cada pedacinho com um fio de ouro brilhante: um acidente não estraga ninguém — pedir desculpa e cuidar junto deixa a história ainda mais forte.',
            defaultQuestion: 'Como o seu coração fica levinho quando a gente resolve um erro junto, com carinho e sem grito?',
            challengeAct: 'escondeu as mãos atrás das costas com medo de bronca depois de derramar suco ou quebrar um objeto sem querer.',
            breathCue: 'sentiu o abraço seguro que acolhe antes de ensinar, inspirou perdão e soltou o susto devagar.'
        },
        hiperfoco_transicao_tea: {
            label: '201. O Trem Dourado que Muda de Trilho Devagar (Transição de Hiperfoco / TEA)',
            defaultMetaphor: 'Quando um trem rápido está adorando viajar pelos trilhos da brincadeira favorita, ele não para num tranco duro — ele apita suave três vezes, reduz a velocidade e desliza macio para a estação do descanso.',
            defaultQuestion: 'Qual pontinha da sua brincadeira favorita vai ficar esperando quietinha na estação para amanhã?',
            challengeAct: 'ficou muito bravo quando a brincadeira de montar ou alinhar objetos precisou terminar para a hora do banho e do sono.',
            breathCue: 'ouviu o apito gentil da pausa, inspirou contando três vagões devagar e estacionou as mãos no lençol macio.'
        },
        duas_casas_ponte_amor: {
            label: '202. Os Dois Ninhos Debaixo do Mesmo Céu (Rotina em Duas Casas / Separação)',
            defaultMetaphor: 'Uma andorinha querida pode ter dois ninhos quentinhos em árvores diferentes do mesmo bosque — em cada ninho há um travesseiro macio, o mesmo céu estrelado em cima e o amor inteiro acompanhando os seus passos.',
            defaultQuestion: 'Qual estrela bonita brilha igualzinho na janela dos dois quartos onde você é tão amado?',
            challengeAct: 'sentiu um aperto confuso na hora de arrumar a mochila para trocar de casa no fim do dia.',
            breathCue: 'abraçou o bichinho de pelúcia viajante, inspirou segurança e sentiu os dois ninhos protegidos pela mesma noite.'
        },
        vacina_pediatra_coragem: {
            label: '203. A Picadinha do Beija-Flor Protetor (Coragem em Consulta & Vacina)',
            defaultMetaphor: 'A gotinha ou picadinha do posto de saúde dura só o tempo de um piscar de asas de beija-flor, mas acorda mil soldadinhos invisíveis e alegres que defendem o corpo inteiro como um escudo brilhante.',
            defaultQuestion: 'Onde moram os seus soldadinhos protetores depois que o beija-flor rápido já voou embora?',
            challengeAct: 'ficou com as perninhas duras de medo lembrando do consultório do pediatra e do algodão geladinho.',
            breathCue: 'soprou uma ventania bem comprida como quem apaga uma velinha mágica, sentindo o braço molinho e protegido.'
        },
        pesadelo_recorrente_espanta: {
            label: '204. O Filtro de Folhas de Ouro (Acolhimento Pós-Pesadelo Noturno)',
            defaultMetaphor: 'Os sonhos assustadores são apenas nuvens de fumaça pintadas pela mente cansada — quando a gente acende a lanterna do colo seguro e assopra devagar, a fumaça vira passarinho e voa pela janela.',
            defaultQuestion: 'Qual cor suave e quentinha você quer colocar agora na janela dos seus sonhos bons?',
            challengeAct: 'acordou no meio da madrugada com o coração galopando depois de uma imagem assustadora no sonho.',
            breathCue: 'sentiu o peso amigo da mão no peito, inspirou o cheiro conhecido do quarto e voltou a afundar no travesseiro.'
        },
        tedio_criativo_sem_tela: {
            label: '205. A Nuvem Branca do Tédio Fértil (Brincar Sem Pressa & Sem Telas)',
            defaultMetaphor: 'Quando a mente não tem nenhum barulho piscando na frente, parece vazia como uma folha em branco — e é exatamente na folha quieta que nascem os castelos, bichos e invenções mais livres da imaginação.',
            defaultQuestion: 'Que invenção engraçada a sua cabeça inventou hoje quando ficou sem nada para fazer por alguns minutos?',
            challengeAct: 'reclamou que não havia nada divertido para fazer quando as luzes e os vídeos desligaram antes de dormir.',
            breathCue: 'deixou o tédio descansar como uma nuvem fofa no teto, inspirou curiosidade calma e fechou os olhos.'
        },
        pedir_ajuda_coragem: {
            label: '206. A Ponte das Duas Mãos (Pedir Ajuda Sem Vergonha)',
            defaultMetaphor: 'Nenhuma árvore da floresta segura a chuva sozinha — as raízes trocam água e força embaixo da terra em silêncio; pedir ajuda quando o nó aperta é sinal de sabedoria, nunca de fraqueza.',
            defaultQuestion: 'Para quem você pode estender a mãozinha com confiança sempre que uma tarefa parecer grande demais?',
            challengeAct: 'tentou resolver tudo sozinho até quase chorar de cansaço com medo de parecer pequeno se pedisse apoio.',
            breathCue: 'soltou os ombros carregados, inspirou confiança nos adultos que cuidam de você e descansou em paz.'
        },
        mudanca_quarto_novo: {
            label: '207. O Cheirinho do Novo Ninho (Adaptação a Quarto ou Casa Nova)',
            defaultMetaphor: 'Cada parede nova começa estranha na primeira noite, mas basta pendurar um desenho seu, colocar o cobertor antigo e ouvir a voz de boa-noite para a casa nova aprender direitinho a cantar a sua canção.',
            defaultQuestion: 'Qual cantinho desse quarto novo já ficou com a sua cara gostosa de descanso?',
            challengeAct: 'estranhou os sons diferentes do corredor e a posição da janela no quarto novo na hora de apagar a luz.',
            breathCue: 'sentiu o cheirinho conhecido do próprio travesseiro, inspirou acolhimento e deixou o quarto novo virar lar.'
        },
        mentira_medo_verdade: {
            label: '208. A Mochila de Pedrinhas Leves (Coragem de Contar a Verdade)',
            defaultMetaphor: 'Esconder um segredo por medo vira uma pedrinha pesada no bolso, mas quando a gente conta a verdade num colo que acolhe, a pedrinha vira bolha de sabão e o peito volta a respirar largo.',
            defaultQuestion: 'Como o seu coração fica sossegado quando você sabe que sempre pode dizer a verdade aqui em casa?',
            challengeAct: 'inventou uma desculpa rápida por receio de desagradar e ficou com o estômago embrulhado na hora de dormir.',
            breathCue: 'soltou o peso do segredo num suspiro comprido, sentiu a segurança do perdão e relaxou a barriguinha.'
        },
        caligrafia_paciencia_mao: {
            label: '209. A Dança Mansa do Lápis (Frustração com Escrita & Tarefa Escolar)',
            defaultMetaphor: 'Os dedos pequenos ainda estão aprendendo a dançar no papel: cada letra torta de hoje é apenas o alongamento dos músculos antes de o traço deslizar sozinho como patins no lago.',
            defaultQuestion: 'Qual letrinha ou desenho saiu bem engraçado ou bonito no seu caderno hoje?',
            challengeAct: 'apertou o lápis com força até rasgar a folha da lição porque a letra não ficava igual ao modelo.',
            breathCue: 'abriu e fechou as mãozinhas bem devagar como estrelas-do-mar, inspirou paciência e soltou a tensão dos dedos.'
        },
        dentista_boca_calma: {
            label: '210. Os Exploradores dos Dentes Brilhantes (Calma no Dentista)',
            defaultMetaphor: 'O espelhinho mágico do dentista é só uma lanterninha de explorador que conta quantas pérolas fortes moram no seu sorriso, enquanto você viaja quietinho pensando no seu lugar favorito.',
            defaultQuestion: 'Para qual praia ou floresta a sua imaginação pode passear se você precisar ficar quietinho numa cadeira?',
            challengeAct: 'ficou inquieto pensando nos barulhinhos e luzes da cadeira do dentista marcada para a semana.',
            breathCue: 'relaxou a língua e o queixo bem soltinhos, inspirou pelo nariz bem devagar e soprou como brisa mansa.'
        },
        luto_bichinho_estimacao: {
            label: '211. A Pegada Estelar no Jardim (Despedida de Bichinho de Estimação)',
            defaultMetaphor: 'Quando um bichinho amigo cumpriu toda a sua jornada de alegria ao nosso lado, as patinhas cansadas vão descansar nas estrelas, mas cada lambida, corrida e carinho continua morando quentinho na memória.',
            defaultQuestion: 'Qual travessura gostosa do nosso bichinho faz você dar um sorriso carinhoso mesmo sentindo saudade?',
            challengeAct: 'olhou para a caminha vazia no canto da sala e sentiu lágrimas silenciosas rolarem antes de dormir.',
            breathCue: 'abraçou o travesseiro com ternura, inspirou gratidão pelo tempo vivido junto e soltou um suspiro doce.'
        },
        impulsividade_semaforo_tdah: {
            label: '212. O Semáforo Dourado do Pássaro Rápido (Freio de Impulso / TDAH)',
            defaultMetaphor: 'Um beija-flor velocista tem asas incríveis, mas antes de cruzar a clareira ele acende sua luz amarela por três batidas de coração para olhar o caminho e escolher o pouso mais seguro e divertido.',
            defaultQuestion: 'Qual truque rápido ajuda você a acender a sua luzinha amarela antes de sair correndo ou falando sem parar?',
            challengeAct: 'respondeu ou esbarrou antes de pensar durante o dia e ficou chateado consigo mesmo na hora do descanso.',
            breathCue: 'contou três batidinhas calmas no peito — luz vermelha de pausa, amarela de escolha, verde de descanso.'
        },
        alergia_restricao_alimentar: {
            label: '213. O Cardápio Especial do Explorador (Acolhimento em Restrição Alimentar)',
            defaultMetaphor: 'Cada motor de foguete usa um combustível único e precioso: deixar de lado um alimento que faz o corpo espirrar ou doer não é castigo — é saber cuidar do próprio jardim mágico com inteligência.',
            defaultQuestion: 'Qual fruta ou comidinha gostosa faz o seu corpo se sentir forte, alegre e bem disposto?',
            challengeAct: 'ficou triste na festinha por não poder comer o mesmo doce de todo mundo da roda.',
            breathCue: 'sentiu carinho pelo próprio corpo único, inspirou gratidão e soltou a pontinha de chateação.'
        },
        mudanca_turma_amigos: {
            label: '214. A Semente Levada pelo Vento Bom (Mudança de Escola ou Turma)',
            defaultMetaphor: 'Quando o vento bom leva uma semente para outro canteiro do jardim, ela não perde as raízes que aprendeu a criar — apenas descobre flores vizinhas novas que também estavam esperando um amigo.',
            defaultQuestion: 'Que pergunta gentil você pode fazer para conhecer o nome de um colega novo esta semana?',
            challengeAct: 'sentiu saudade dos colegas antigos e medo de comer o lanche sozinho no recreio da turma nova.',
            breathCue: 'imaginou um fio invisível ligando os amigos antigos e os futuros, inspirou coragem tranquila e relaxou.'
        },
        enurese_acolhimento_noturno: {
            label: '215. O Relógio Dorminhoco da Bexiga (Acolhimento Sem Vergonha no Desfralde Noturno)',
            defaultMetaphor: 'Enquanto o cérebro cresce e aprende centenas de coisas de dia, o despertadorzinho interno da bexiga ainda está treinando acordar à noite — e cada semana de descanso tranquilo ensina esse relógio sem pressa nem culpa.',
            defaultQuestion: 'Você lembra que qualquer acidente noturno a gente limpa junto num minuto, sem bronca e com o mesmo amor?',
            challengeAct: 'ficou envergonhado e preocupado em molhar a cama durante a noite antes mesmo de pegar no sono.',
            breathCue: 'esvaziou o corpo com calma antes de deitar, inspirou alívio sem vergonha e fechou os olhos em paz.'
        },
        barulho_festa_fogos: {
            label: '216. O Fone de Nuvem do Tamanduá (Proteção Contra Fogos & Sons Altos)',
            defaultMetaphor: 'Quando o céu solta estalos altos de festa, o pequeno guardião pode colocar seu fone macio de nuvem nas orelhas, entrar na cabaninha de cobertor e ouvir apenas a batida mansa do coração de quem o abraça.',
            defaultQuestion: 'Qual som baixinho e gostoso — como chuva ou voz cantando — acalma logo os seus ouvidos?',
            challengeAct: 'encolheu os ombros assustado com os estouros repentinos e sirenes vindas da rua à noite.',
            breathCue: 'cobriu o corpo com o cobertor pesado e quentinho, inspirou segurança absoluta e soltou o susto.'
        },
        ciume_atencao_pais: {
            label: '217. A Fogueira que Aquece a Roda Toda (Atenção Dividida Entre Pais & Trabalho)',
            defaultMetaphor: 'Mesmo quando os adultos precisam cuidar de papéis ou conversas sérias por alguns minutos, o fio do carinho continua aceso igual à lareira da sala — e logo o tempo exclusivo de colo e risada chega inteiro para você.',
            defaultQuestion: 'Qual brincadeira de dez minutinhos só nossa você quer combinar para amanhã?',
            challengeAct: 'puxou a manga da camisa sem parar enquanto os adultos tentavam resolver uma tarefa urgente.',
            breathCue: 'recebeu o beijo tranquilo de boa-noite, inspirou presença plena agora e soltou a pressa do dia.'
        },
        sensibilidade_roupa_etiqueta: {
            label: '218. A Pele de Pétala de Girassol (Conforto Tátil & Texturas / TEA)',
            defaultMetaphor: 'Algumas peles sentem cada fiozinho de costura como se fosse um grão de areia gigante — isso significa apenas que seus sensores são super afinados, e escolher o tecido macio de nuvem protege o seu conforto o dia inteiro.',
            defaultQuestion: 'Qual é o pijama ou cobertor mais macio do mundo que faz sua pele suspirar de alegria?',
            challengeAct: 'ficou muito irritado o dia inteiro por causa de uma costura da meia ou etiqueta pinicando no pescoço.',
            breathCue: 'afundou no lençol liso e fresquinho, inspirou alívio na pele inteira e sentiu cada músculo relaxar.'
        },
        comparacao_irmao_colega: {
            label: '219. A Árvore e o Bambu no Mesmo Vale (Parar de Se Comparar com Irmãos/Colegas)',
            defaultMetaphor: 'A mangueira dá frutos doces numa época e o ipê pinta a rua de amarelo em outra: nenhuma árvore da floresta olha para o lado tentando copiar a folha da vizinha, porque cada uma floresce no seu próprio tempo.',
            defaultQuestion: 'O que você faz do seu jeitinho único que deixa a nossa família sorrindo de admiração?',
            challengeAct: 'achou que aprendia mais devagar ou corria menos que o colega ou irmão e ficou desanimado consigo mesmo.',
            breathCue: 'pôs a mão no peito sentindo o próprio ritmo singular, inspirou paz consigo mesmo e adormeceu.'
        },
        gratidao_tres_tesouros: {
            label: '220. A Caixinha dos Três Vaga-Lumes (Gratidão Noturna & Encerramento Suave)',
            defaultMetaphor: 'Toda noite, antes do sono chegar de barco, podemos guardar três vaga-lumes pequenininhos dentro de um pote transparente ao lado da cama: um sorriso, uma descoberta e um abraço que iluminaram o dia inteiro.',
            defaultQuestion: 'Quais são os três vaga-lumes pequenininhos de momentos bons que você quer guardar no pote hoje?',
            challengeAct: 'foi para a cama só lembrando da única coisa chata que aconteceu à tarde e esquecendo todas as alegrias do dia.',
            breathCue: 'acendeu mentalmente três luzinhas douradas mornas no coração, inspirou contentamento e soltou o dia em paz.'
        },
        luto_saudade_pet: {
            label: '221. A Pegada Estrelada no Jardim (Luto Gentil & Saudade de Pet / Pessoa Querida)',
            defaultMetaphor: 'Quando alguém ou um bichinho amado parte para o céu das estrelas, ele não desaparece do nosso coração: deixa pegadinhas douradas invisíveis na memória que aquecem sempre que a gente sente saudade.',
            defaultQuestion: 'Qual lembrança gostosa e engraçada você gostaria de abraçar no pensamento hoje antes de dormir?',
            challengeAct: 'sentiu os olhos encherem de lágrimas quentes ao lembrar de quem não estava mais ali para dar boa-noite.',
            breathCue: 'colocou a mão sobre o peito como um abraço macio na lembrança querida, inspirou ternura e descansou seguro.'
        },
        coragem_medico_dentista: {
            label: '222. O Escudo de Luz no Consultório (Coragem em Exames, Vacinas & Dentista)',
            defaultMetaphor: 'Os médicos e dentistas são cuidadores que ajudam o nosso corpo a continuar forte: quando o coração bate rápido na cadeira do consultório, a respiração lenta aciona um escudo invisível de coragem que faz o susto passar depressa.',
            defaultQuestion: 'Que música baixinha ou pensamento gostoso pode viajar com você no próximo passeio de cuidado com a saúde?',
            challengeAct: 'ficou com as mãozinhas geladas e quis sair correndo só de ouvir falar em consulta ou exame de rotina.',
            breathCue: 'soltou os ombros devagarinho, soprou o ar como quem sopra uma pena colorida e sentiu os braços ficarem tranquilos.'
        },
        sobrecarga_festa_ruido: {
            label: '223. A Toca Silenciosa do Coala (Sobrecarga Sensorial em Festas & Lugares Cheios)',
            defaultMetaphor: 'Quando há muita música, muitas vozes e luzes piscando ao mesmo tempo, até o bichinho mais alegre pode precisar de cinco minutos numa toca quieta para o cérebro organizar todos os sons e voltar sereno.',
            defaultQuestion: 'Qual sinal secreto a gente pode combinar para quando seus ouvidos ou olhinhos precisarem de uma pausa calma?',
            challengeAct: 'voltou de um lugar barulhento com a cabecinha cheia de ruídos e vontade de chorar sem saber explicar o motivo.',
            breathCue: 'imaginou um cobertor silencioso de musgo verde envolvendo os ouvidos, inspirou paz e soltou toda a agitação.'
        },
        transicao_domingo_segunda: {
            label: '224. A Ponte Dourada de Domingo à Noite (Transição Suave p/ Semana Escolar)',
            defaultMetaphor: 'O domingo não termina triste — ele entrega a mão para a segunda-feira como uma ponte de madeira calma sobre o riacho, levando dentro da mochila tudo o que descansamos e aprendemos em família.',
            defaultQuestion: 'Qual coisa legal da sua semana você está curioso para descobrir amanhã quando o sol acordar?',
            challengeAct: 'sentiu um aperto na barriga no fim do domingo só de pensar em acordar cedo e vestir o uniforme.',
            breathCue: 'espreguiçou as perninhas devagar debaixo do lençol, inspirou calma para a manhã seguinte e soltou a preocupação.'
        },
        paciencia_leitura_escrita: {
            label: '225. As Letrinhas que Aprendem a Dançar (Paciência na Alfabetização & Leitura)',
            defaultMetaphor: 'Nenhuma semente vira árvore num estalo de dedos: cada letrinha que hoje parece embolada vai encontrando seu lugar no caderno passo a passo, igual às estrelas que formam desenhos no céu aos poucos.',
            defaultQuestion: 'Qual palavra ou desenho que antes parecia difícil hoje você já consegue fazer com mais facilidade?',
            challengeAct: 'fechou o livro com força porque trocou duas sílabas na leitura e achou que nunca ia aprender rápido.',
            breathCue: 'relaxou os dedinhos das mãos, inspirou paciência com o próprio tempo de crescer e sorriu tranquilo.'
        },
        erro_licao_casa: {
            label: '226. A Borracha Amiga da Descoberta (Errar na Lição Sem Culpa)',
            defaultMetaphor: 'A borracha na ponta do lápis não existe para dar bronca em quem erra — ela é a melhor amiga de todo cientista, porque cada risco apagado mostra ao cérebro exatamente qual caminho novo testar.',
            defaultQuestion: 'O que você descobriu de interessante hoje mesmo quando precisou tentar uma segunda vez?',
            challengeAct: 'chorou diante do caderno porque errou uma continha ou borrou a pintura bem na última linha.',
            breathCue: 'abriu as palmas das mãos para cima bem devagar, inspirou bondade consigo mesmo e soltou o cansaço.'
        },
        chegada_irmao_bebe: {
            label: '227. O Farol do Irmão Mais Velho (Chegada de Bebê & Novo Papel na Família)',
            defaultMetaphor: 'Quando chega um bebezinho na casa, o coração da família não se divide ao meio — ele constrói um andar inteiro novo cheio de luz, onde quem já cresceu um pouquinho vira um farol gentil de ternura.',
            defaultQuestion: 'Qual jeitinho especial só nosso você quer guardar todo dia na hora de dormir?',
            challengeAct: 'sentiu um nó ciumento ao ver tanta gente olhando e elogiando o berço do irmãozinho pequeno.',
            breathCue: 'recebeu um abraço demorado só seu, inspirou a certeza de ser amado por inteiro e fechou os olhos.'
        },
        medo_trovao_chuva: {
            label: '228. O Tambor das Nuvens Distantes (Acolhimento em Noites de Trovão & Vento)',
            defaultMetaphor: 'O trovão é apenas o barulho grandão das nuvens esbarrando umas nas outras lá em cima no céu, enquanto nossas paredes firmes e o nosso telhado forte guardam a cama quentinha aqui embaixo em absoluta segurança.',
            defaultQuestion: 'Como é gostoso ouvir a chuva lá fora enquanto estamos bem sequinhos e embrulhados aqui dentro?',
            challengeAct: 'encolheu as perninhas debaixo do cobertor assustado com um relâmpago e o vento forte na janela.',
            breathCue: 'sentiu o colchão firme segurando todo o corpo, inspirou proteção e deixou a chuva cantar longe.'
        },
        frustracao_jogo_perder: {
            label: '229. O Dado que Gira Outra Vez (Saber Perder em Jogos & Esportes)',
            defaultMetaphor: 'Num jogo de tabuleiro ou na brincadeira do pátio, ganhar é só uma risada do momento; o verdadeiro troféu invisível é aprender a apertar a mão do amigo e continuar brincando com o coração inteiro.',
            defaultQuestion: 'Qual parte da brincadeira foi mais divertida hoje, mesmo sem contar os pontos do placar?',
            challengeAct: 'empurrou as peças do jogo e saiu batendo o pé quando perdeu a última rodada.',
            breathCue: 'encheu a barriguinha de ar fresco como um balão macio e esvaziou bem devagar, soltando a raiva da derrota.'
        },
        autoestima_corpo_gentil: {
            label: '230. A Casa Maravilhosa que Nos Carrega (Autoestima Corporal & Cuidado Gentil)',
            defaultMetaphor: 'Cada corpinho tem seu tamanho, seu cabelo, suas sardas e seu jeitinho único porque é a casa mágica que nos permite correr, abraçar, sentir cheiro de bolo e sonhar coisas incríveis.',
            defaultQuestion: 'Qual parte do seu corpo trabalhou duro para ajudar você a brincar e aprender hoje?',
            challengeAct: 'olhou no espelho comparando seu tamanho ou jeito com o dos colegas e se achou diferente demais.',
            breathCue: 'deu um tapinha carinhoso nos próprios ombros e pernas agradecendo pelo dia, inspirou gratidão e descansou.'
        },
        mentira_medo_bronca: {
            label: '231. A Verdade que Tira a Pedra do Bolso (Coragem para Contar a Verdade)',
            defaultMetaphor: 'Esconder um erro por medo parece proteger, mas coloca uma pedra pesada dentro do bolso. Contar a verdade com calma tira a pedra na hora e descobre que juntos sempre achamos um conserto.',
            defaultQuestion: 'Como o peito fica mais leve quando a gente sabe que pode contar tudo aqui em casa com segurança?',
            challengeAct: 'inventou uma desculpa rápida com medo de levar bronca depois de quebrar um objeto sem querer.',
            breathCue: 'soltou o ar num suspiro longo imaginando o bolso ficando bem levinho e macio, pronto para dormir em paz.'
        },
        pesadelo_retorno_sono: {
            label: '232. O Varredor de Nuvens Cinzas (Voltar a Dormir Tranquilo Após Pesadelo)',
            defaultMetaphor: 'Um sonho assustador é só um filme bagunçado que o cérebro montou com pedacinhos soltos do dia — ele não mora no quarto e basta abrir um cantinho do olho, respirar devagar e mudar o canal para um sonho de jardim.',
            defaultQuestion: 'Se você pudesse escolher o cenário do seu próximo sonho bonito agora, qual lugar escolheria?',
            challengeAct: 'acordou no meio da madrugada com o coração disparado procurando colo depois de um sonho confuso.',
            breathCue: 'sentiu a mão morna apoiada sobre o coração batendo devagarinho, inspirou paz e voltou ao berço do sono.'
        },
        impulsividade_falar_vez: {
            label: '233. O Semáforo Amigo da Conversa (Esperar a Vez de Falar / TDAH)',
            defaultMetaphor: 'Quando uma ideia brilhante pula na boca feito pipoca quente, a criança pode guardá-la com o dedinho fechado na palma da mão até a outra pessoa terminar a frase — assim nenhuma ideia boa se perde e todo mundo se escuta.',
            defaultQuestion: 'Como você consegue guardar uma ideia bem legal por alguns segundinhos sem deixá-la escapar?',
            challengeAct: 'interrompeu a conversa cinco vezes seguidas e acabou ficando chateado quando pediram para esperar.',
            breathCue: 'abriu os dedinhos bem devagar no travesseiro soltando todas as pipoquinhas de ideias do dia até o silêncio chegar.'
        },
        desorganizacao_quarto_rotina: {
            label: '234. A Vila dos Brinquedos Dormindo (Guardar Objetos Antes de Deitar)',
            defaultMetaphor: 'Assim como cada passarinho volta para o seu galho ao anoitecer, cada carrinho, bloco e livro gosta de voltar para a sua caixinha para descansar — e amanhã de manhã fica fácil achar todo mundo pronto para brincar.',
            defaultQuestion: 'Qual brinquedo dormiu mais aconchegado hoje esperando você acordar amanhã?',
            challengeAct: 'ficou cansado e bravo só de olhar para a bagunça espalhada no tapete na hora de ir para a cama.',
            breathCue: 'olhou ao redor do quarto agora silencioso e organizado, inspirou sossego e apagou as luzinhas da mente.'
        },
        rotina_alimentacao_novo: {
            label: '235. O Explorador de Sabores Pequenos (Coragem Para Provar Novos Alimentos)',
            defaultMetaphor: 'Ninguém precisa engolir um prato inteiro de novidade de uma vez: o explorador gentil pode primeiro olhar a cor, cheirar devagarinho e encostar só a pontinha da língua para conhecer um alimento novo no seu tempo.',
            defaultQuestion: 'Qual cor bonita de fruta ou comida você já conhece e gosta de comer para ficar forte?',
            challengeAct: 'fechou a boquinha com força e empurrou o prato por achar estranha a textura de uma comida nova.',
            breathCue: 'sentiu a barriguinha quentinha e alimentada para a noite, inspirou tranquilidade e deixou o corpo repousar.'
        },
        independencia_dormir_propria_cama: {
            label: '236. A Cabana Real do Próprio Quarto (Autonomia na Própria Cama)',
            defaultMetaphor: 'A sua cama é uma cabana real encantada: mesmo quando a porta fica entreaberta e os pais descansam no quarto ao lado, o fio invisível do amor atravessa a parede inteira e vela seu sono a noite toda.',
            defaultQuestion: 'Qual bichinho de pelúcia ou travesseiro é o guardião oficial da sua cabana esta noite?',
            challengeAct: 'pediu três copos d’água e inventou desculpas para adiar o momento de ficar quietinho no próprio colchão.',
            breathCue: 'abraçou o travesseiro macio, ouviu os passos calmos pela casa e sentiu-se guardado com todo carinho.'
        },
        medo_falhar_esporte_arte: {
            label: '237. Os Primeiros Passos da Garça (Persistir Sem Medo de Parecer Desajeitado)',
            defaultMetaphor: 'Toda garça elegante tropeçou nos gravetos quando treinou os primeiros passos na lagoa: parecer um pouco desengonçado no começo é o sinal exato de que o cérebro está construindo caminhos novos.',
            defaultQuestion: 'O que você está treinando esta semana que fica um tiquinho melhor cada vez que você tenta?',
            challengeAct: 'desistiu de andar de bicicleta ou pintar porque caiu uma vez ou achou que os outros iam rir.',
            breathCue: 'relaxou as pernas pesadas de tanto brincar, inspirou orgulho por ter tentado e entregou-se ao sono.'
        },
        saudade_casa_passeio: {
            label: '238. O Caracol que Leva o Colo Dentro (Dormir Fora / Casa de Avós ou Viagem)',
            defaultMetaphor: 'Mesmo quando dormimos numa cama diferente durante uma viagem ou na casa dos avós, levamos dentro do peito o cheiro do nosso colo, a mesma voz das histórias e as mesmas estrelas lá fora no céu.',
            defaultQuestion: 'O que tem de igual e aconchegante neste quarto de hoje com o nosso jeitinho de dar boa-noite?',
            challengeAct: 'estranhou o travesseiro e o som diferente de um quarto novo na hora de apagar a luz.',
            breathCue: 'ouviu a voz conhecida e mansa contando devagar, inspirou familiaridade e relaxou o corpo inteiro.'
        },
        mudanca_rotina_imprevisto: {
            label: '239. O Barquinho que Vira a Vela (Flexibilidade Quando Muda o Plano / TEA & Rigidez)',
            defaultMetaphor: 'Quando o vento muda de direção de repente no lago, o marinheiro sábio não quebra o barco — ele apenas gira a velinha colorida para o lado novo e descobre uma paisagem linda que não estava no mapa.',
            defaultQuestion: 'Quando um plano mudou hoje, qual coisinha boa acabou acontecendo no lugar?',
            challengeAct: 'travou e chorou bastante porque começou a chover bem na hora do passeio combinado no parque.',
            breathCue: 'girou imaginariamente a velinha calma dentro do peito, inspirou flexibilidade mansa e soltou o controle.'
        },
        autoacolhimento_dia_dificil: {
            label: '240. O Rio que Começa Limpo Amanhã (Recomeço Sem Culpa Após um Dia Difícil)',
            defaultMetaphor: 'Mesmo quando um dia inteiro teve tropeços, brigas e lágrimas, a noite passa uma esponja macia de nuvem sobre o relógio: dormir lava o cansaço e entrega amanhã uma página branquinha e cheia de amor intacto.',
            defaultQuestion: 'Você sabe que, não importa o quanto o dia tenha sido difícil, o nosso amor por você continua inteirinho agora à noite?',
            challengeAct: 'deitou cabisbaixo achando que tinha estragado o dia inteiro depois de várias broncas e choro.',
            breathCue: 'recebeu um beijo demorado na testa, inspirou perdão e aconchego e deixou o sono lavar todo o cansaço.'
        },
        mutismo_voz_pequena: {
            label: '241. O Sabiá que Cantava Quando Queria (Voz Baixinha / Timidez Seletiva)',
            defaultMetaphor: 'O sabiá não canta só porque alguém manda: ele espera o galho ficar seguro, observa as folhas e solta primeiro um pio pequenininho quando o peito sente confiança — e ninguém apressa sua canção.',
            defaultQuestion: 'Com quem você se sentiu mais à vontade para conversar ou sorrir hoje?',
            challengeAct: 'sentiu a garganta fechar na roda da escola e preferiu apenas apontar com o dedinho sem conseguir falar.',
            breathCue: 'pousou a mãozinha morna na garganta, soltou um suspiro macio e respeitou o próprio tempo.'
        },
        perfeccionismo_borracha_amiga: {
            label: '242. A Borracha que Ensina a Letra (Perfeccionismo & Medo de Errar na Tarefa)',
            defaultMetaphor: 'Ninguém aprende a andar sem bambear e nenhuma folha nasce sem rabiscos de chuva: cada tracinho torto no caderno é apenas o lápis treinando os músculos da mão para amanhã.',
            defaultQuestion: 'Qual coisinha você tentou fazer hoje mesmo sem sair perfeitinha na primeira tentativa?',
            challengeAct: 'amassou a folha do desenho com raiva porque um risco saiu fora da linha que imaginou.',
            breathCue: 'desenhou uma linha imaginária suave no ar com a respiração e deixou as mãos descansarem soltinhas.'
        },
        sensibilidade_fogos_trovao: {
            label: '243. A Toca de Algodão do Tatu (Sensibilidade Auditiva a Trovões e Barulhos Altos)',
            defaultMetaphor: 'O trovão faz barulho lá no alto das nuvens como um tambor gigante, mas a casa tem paredes fortes e o coração tem uma toca quentinha de algodão onde nenhum som alto consegue entrar.',
            defaultQuestion: 'Qual som bem baixinho e gostoso você gosta de ouvir na hora em que vai pegar no sono?',
            challengeAct: 'tapou os ouvidos assustado quando o vento bateu a janela e um trovão estrondou longe.',
            breathCue: 'cobriu os ombros com o cobertor macio, ouviu a respiração mansa e descansou protegido.'
        },
        ciumes_irmao_bebe: {
            label: '244. As Duas Lanternas do Mesmo Quarto (Ciúme de Irmão Mais Novo)',
            defaultMetaphor: 'Quando acendemos uma segunda vela na sala, a primeira vela não perde nem um tiquinho da sua luz — pelo contrário, o quarto inteiro fica mais claro e quentinho com duas luzes juntas.',
            defaultQuestion: 'Qual brincadeira ou carinho é só seu aqui em casa e faz você se sentir especial?',
            challengeAct: 'ficou emburrado no cantinho vendo todo mundo pegar o irmão menor no colo na hora do banho.',
            breathCue: 'recebeu um abraço demorado só seu no travesseiro, inspirou segurança e adormeceu tranquilo.'
        },
        transicao_desligar_telas: {
            label: '245. A Janela Mágica que Fecha para o Sonho (Desligar Telas à Noite)',
            defaultMetaphor: 'Os olhinhos são duas câmeras mágicas que precisam baixar as cortinas quando a tela se apaga, para o cérebro trocar as luzes rápidas do desenho pelas estrelas lentas e mornas do sono.',
            defaultQuestion: 'Qual cena calminha de verdade aconteceu hoje que é mais legal do que qualquer desenho da tela?',
            challengeAct: 'choramingou e tentou negociar mais cinco minutinhos quando o tablet foi guardado na prateleira.',
            breathCue: 'fechou as pálpebras devagarinho sentindo o descanso gostoso nos olhos e soltou um bocejo comprido.'
        },
        despertar_gentil_noite: {
            label: '246. O Guardião da Lanterna Baixinha (Acolhimento ao Acordar na Madrugada)',
            defaultMetaphor: 'Acordar rapidinho no meio da noite é só o corpo conferindo se o cobertor ainda está quentinho — você não precisa ficar alerta nem acender a luz grande; basta respirar devagar e o sono volta macio feito onda mansa.',
            defaultQuestion: 'O que deixa seu quarto mais calminho quando você acorda de madrugada e quer voltar a dormir?',
            challengeAct: 'sentou na cama assustado no meio da madrugada chamando alto porque perdeu o rumo do quarto no escuro.',
            breathCue: 'escutou a voz calma por perto, sentiu o travesseiro macio e voltou a fechar os olhos devagar.'
        },
        luto_pet_despedida: {
            label: '247. A Pegada Dourada na Memória (Despedida Suave de Bichinho de Estimação)',
            defaultMetaphor: 'Quando um amiguinho de quatro patas descansa para sempre, ele deixa pegadas quentinhas dentro do coração — e toda vez que lembramos de uma brincadeira dele, essas pegadas brilham como vaga-lumes de carinho.',
            defaultQuestion: 'Qual memória engraçada ou fofa do nosso amiguinho faz você dar um sorriso mansinho agora?',
            challengeAct: 'sentiu os olhos encherem de lágrima ao olhar para o potinho vazio antes de deitar.',
            breathCue: 'abraçou o peito com carinho, mandou um beijo silencioso para as estrelas e adormeceu acolhido.'
        },
        troca_escola_novos_amigos: {
            label: '248. A Semente no Canteiro Novo (Adaptação a Escola ou Turma Nova)',
            defaultMetaphor: 'Quando uma mudinha vai para um vaso maior com terra nova, ela passa alguns dias esticando suas raizinhas devagar até reconhecer o sol e os vizinhos — e logo floresce cheia de amigos ao redor.',
            defaultQuestion: 'Qual rosto gentil ou cantinho interessante você descobriu hoje no lugar novo?',
            challengeAct: 'ficou quieto na hora do recreio novo com saudade dos colegas da turma antiga.',
            breathCue: 'imaginou suas raizinhas calmas descendo no colchão macio, inspirou coragem mansa e relaxou.'
        },
        espera_fila_medico: {
            label: '249. O Detetive da Sala de Espera (Paciência em Filas e Consultas)',
            defaultMetaphor: 'Quando os pés precisam esperar parados numa sala de espera, os olhos podem brincar de detetive silencioso procurando cinco cores diferentes ou contando respirações lentas até o nome ser chamado.',
            defaultQuestion: 'Qual brincadeira silenciosa dentro da cabeça ajuda o tempo a passar rapidinho quando você precisa esperar?',
            challengeAct: 'se jogou na cadeira impaciente perguntando a cada minuto se já estava na hora de ir embora.',
            breathCue: 'contou cinco respirações bem lentas nos dedos da mão até o corpo ficar levinho na cama.'
        },
        medo_leitura_voz_alta: {
            label: '250. O Rio das Palavras Sem Pressa (Medo de Errar Lendo em Voz Alta)',
            defaultMetaphor: 'Cada palavra escrita é uma pedrinha firme no rio: não precisamos pular todas correndo; basta pisar em uma sílaba de cada vez, sabendo que gaguejar ou voltar atrás faz parte de aprender.',
            defaultQuestion: 'Qual palavra bonita ou engraçada você já sabe ler ou falar direitinho hoje?',
            challengeAct: 'abaixou a cabeça e travou a voz na hora de ler uma frase na frente dos colegas.',
            breathCue: 'leu uma respiração imaginária devagarinho sem pressa nenhuma e soltou os ombros no travesseiro.'
        },
        tics_motor_relaxamento: {
            label: '251. As Molas que Descansam na Caixa (Acolhimento de Tiques e Movimentos Involuntários)',
            defaultMetaphor: 'Às vezes o corpo tem pequenas molinhas nervosas que pulam sozinhas quando o dia foi agitado — não precisamos brigar com elas; quando respiramos quente e soltamos o peso, as molinhas dormem junto com os pés.',
            defaultQuestion: 'Qual parte do corpo fica mais quentinha e molinha primeiro quando você fecha os olhos na cama?',
            challengeAct: 'ficou cansado e irritado com um piscar ou mexer repetido que não conseguia segurar.',
            breathCue: 'fez um carinho suave nas mãos e no rosto, soltou o ar bem comprido e deixou o corpo repousar.'
        },
        saudade_viagem_pais: {
            label: '252. O Cordão Dourado Invisível (Saudade Quando Mãe ou Pai Trabalha Longe)',
            defaultMetaphor: 'Entre o seu coração e o coração de quem saiu para trabalhar existe um fio dourado invisível que nunca arrebenta — ele atravessa ruas, estradas e nuvens trazendo abraços o dia inteiro até o reencontro.',
            defaultQuestion: 'Se você desse um puxãozinho carinhoso no fio invisível agora, qual recado bonito mandaria?',
            challengeAct: 'ficou choroso na janela perguntando quantas horas faltavam para o carro entrar na garagem.',
            breathCue: 'sentiu o abraço firme no peito, inspirou presença segura e adormeceu envolto em carinho.'
        },
        frustracao_quebra_cabeca: {
            label: '253. A Peça que Espera o Giro Certo (Persistência em Quebra-Cabeças e Jogos)',
            defaultMetaphor: 'Quando uma peça não entra no desenho, forçar com força só entorta o papelão — girar a peça bem devagarinho ou descansar os olhos por um minuto revela o encaixe que estava bem na frente.',
            defaultQuestion: 'O que acontece de bom quando a gente faz uma pausa curtinha antes de tentar de novo?',
            challengeAct: 'espalhou todas as peças no chão porque não achou o canto que faltava no desenho.',
            breathCue: 'encaixou uma respiração profunda e suave no ritmo do peito e descansou as mãos.'
        },
        medo_cachorro_inseto: {
            label: '254. O Observador Seguro do Jardim (Cuidado Sem Pânico Diante de Insetos ou Animais)',
            defaultMetaphor: 'Um bichinho pequeno zumbindo no jardim só está procurando uma flor e tem muito mais medo de gigantes do que nós dele: dar dois passos para trás com calma mantém todo mundo seguro.',
            defaultQuestion: 'Qual bichinho da natureza você acha bonito de observar bem de longe com segurança?',
            challengeAct: 'deu um pulo assustado e gritou quando uma abelhinha passou perto do suco no quintal.',
            breathCue: 'imaginou um círculo tranquilo e seguro em volta da cama e respirou bem devagar.'
        },
        negacao_banho_escovar_dentes: {
            label: '255. O Capitão da Espuma Refrescante (Autonomia Tranquila no Banho e Escovação)',
            defaultMetaphor: 'A água morna do chuveiro é uma cachoeira amiga que leva embora a poeira e o cansaço do dia, deixando cada dentinho brilhando como estrela limpa pronto para receber os sonhos bons.',
            defaultQuestion: 'Qual parte do ritual antes de dormir deixa você mais cheiroso(a) e relaxado(a)?',
            challengeAct: 'correu pela sala fugindo da escova de dentes e da toalha na hora de se preparar para dormir.',
            breathCue: 'sentiu o cheirinho limpo e fresco no travesseiro, inspirou calma e fechou os olhinhos.'
        },
        ansiedade_separacao_escola: {
            label: '256. O Beijo Guardado na Palma da Mão (Despedida Serena na Porta da Escola)',
            defaultMetaphor: 'Quando deixamos um beijo carinhoso bem no meio da palma da mão antes da despedida, ele fica quentinho o dia inteiro ali dentro: basta encostar a mão na bochecha sempre que bater saudade.',
            defaultQuestion: 'Onde você gosta de guardar o nosso abraço de despedida para levar junto no bolso?',
            challengeAct: 'agarrou na perna na porta da salinha com medo de ficar longe durante a manhã.',
            breathCue: 'apertou de leve a própria mãozinha no peito sentindo o carinho intacto e adormeceu.'
        },
        rigidez_roupa_etiqueta: {
            label: '257. A Nuvem Macia Sem Costura (Conforto Tátil e Sensibilidade Sensorial / TEA)',
            defaultMetaphor: 'Algumas peles sentem o mundo com superpoder de lupa e qualquer costura áspera parece enorme — escolher tecidos macios como nuvem e respirar devagar devolve ao corpo o aconchego que ele merece.',
            defaultQuestion: 'Qual é o tecido, cobertor ou pijama mais gostoso e macio que abraça sua pele hoje?',
            challengeAct: 'se incomodou muito com a costura da meia e precisou tirar os sapatos chorando.',
            breathCue: 'afundou os pés quentinhos e livres no lençol liso e respirou em câmera lenta.'
        },
        vergonha_pedir_ajuda: {
            label: '258. A Ponte dos Dois Braços (Coragem de Pedir Ajuda Sem Vergonha)',
            defaultMetaphor: 'Até as maiores árvores da floresta entrelaçam suas raízes debaixo da terra para segurar umas às outras no vento forte: pedir ajuda quando algo está pesado é sinal de inteligência, nunca de fraqueza.',
            defaultQuestion: 'Quem é uma pessoa em quem você confia de verdade para estender a mão quando precisar?',
            challengeAct: 'ficou tentando carregar sozinho uma mochila pesada ou resolver uma dúvida calado com vergonha.',
            breathCue: 'sentiu que não precisa carregar o mundo sozinho, soltou os ombros e repousou tranquilo.'
        },
        desapego_chupeta_naninha: {
            label: '259. O Passo Corajoso do Crescer (Transição Gentil de Objetos de Apego)',
            defaultMetaphor: 'Crescer não é perder o carinho — é guardar dentro da própria respiração e do próprio abraço toda a calma que antes morava num objeto pequenino, descobrindo que você já é forte e amado.',
            defaultQuestion: 'Qual coisa de criança crescida você já consegue fazer sozinho(a) e te deixa orgulhoso(a)?',
            challengeAct: 'procurou agitado pelo quarto o objeto antigo na hora de apagar o abajur.',
            breathCue: 'abraçou o peito com as duas mãos num abraço quentinho e adormeceu em paz.'
        },
        mente_mil_perguntas_noite: {
            label: '260. A Caixa Estrelada das Perguntas de Amanhã (Desacelerar Mente Curiosa à Noite)',
            defaultMetaphor: 'Quando a cabecinha cheia de ideias brilhantes começa a fazer mil perguntas bem na hora de dormir, a gente guarda cada dúvida numa caixinha dourada ao lado da cama — nenhuma pergunta foge e amanhã de manhã abrimos todas juntos.',
            defaultQuestion: 'Qual pergunta curiosa você quer deixar guardadinha na caixa mágica para conversarmos amanhã no café?',
            challengeAct: 'ficou rolando de um lado para o outro na cama fazendo dez perguntas seguidas sobre dinossauros e estrelas.',
            breathCue: 'guardou cada pensamento num envelope imaginário bem quietinho, inspirou fundo e deixou o cérebro descansar.'
        },
        medo_erro_prova_escolar: {
            label: '261. O Jardineiro das Quatro Estações (Ansiedade com Provas e Notas)',
            defaultMetaphor: 'Nenhuma semente precisa mostrar todas as flores no mesmo dia: uma nota ou atividade difícil mostra apenas qual canteiro precisa de mais água amanhã, nunca diminui o valor de quem você é.',
            defaultQuestion: 'Qual aprendizado gostoso você colheu hoje mesmo nas partes que pareceram mais difíceis?',
            challengeAct: 'ficou com o coração apertado olhando para o caderno antes de uma tarefa avaliativa na escola.',
            breathCue: 'pousou a mão sobre o peito como um jardineiro sereno e soltou o ar deixando a pressão ir embora.'
        },
        dormir_no_proprio_quarto: {
            label: '262. O Farol Sereno do Quarto Amigo (Autonomia para Dormir no Próprio Quarto)',
            defaultMetaphor: 'Cada quarto tem uma luz invisível de proteção: mesmo quando as portas estão encostadas, o amor da família atravessa as paredes como o calor de um farol manso que nunca apaga.',
            defaultQuestion: 'O que no seu cantinho de dormir deixa você mais aconchegado(a) e seguro(a) nesta noite?',
            challengeAct: 'saiu da própria cama duas vezes procurando companhia no corredor silencioso.',
            breathCue: 'sentiu o travesseiro macio abraçar a cabecinha e respirou fundo sabendo que a casa inteira zela pelo seu sono.'
        },
        inquietacao_viagens_longas: {
            label: '263. O Trem das Nuvens que Observa Paisagens (Paciência em Viagens Longas)',
            defaultMetaphor: 'Quando o caminho até um lugar bonito é comprido, a pressa não acelera a roda; olhar pela janela contando nuvens e árvores transforma a espera em passeio.',
            defaultQuestion: 'Qual paisagem bonita ou nuvem engraçada você gostaria de imaginar passando pela janela?',
            challengeAct: 'perguntou cinco vezes seguidas se já tinha chegado e mexeu os pés sem parar no banco.',
            breathCue: 'encostou a cabeça macia no encosto, inspirou calma e deixou os pensamentos flutuarem como nuvens lentas.'
        },
        frustracao_coordenacao_motora: {
            label: '264. O Rio que Contorna as Pedras (Persistência com Letra e Desenho)',
            defaultMetaphor: 'A água jovem não nasce sabendo desenhar curvas perfeitas na montanha; cada vez que ela passa devagarinho pelas pedras, vai ficando mais firme, precisa e livre.',
            defaultQuestion: 'Qual detalhe do seu traço ou desenho hoje ficou melhor do que na semana passada?',
            challengeAct: 'apertou o lápis com tanta força que a ponta quebrou ao tentar escrever uma palavra comprida.',
            breathCue: 'sacudiu devagarinho os dedos como gotinhas de chuva e relaxou as mãozinhas sobre o lençol.'
        },
        medo_medico_vacina_265: {
            label: '265. O Escudo Gentil do Cuidado Corajoso (Receio de Médico, Dentista ou Vacina)',
            defaultMetaphor: 'Sentir um friozinho na barriga antes de cuidar da saúde é sinal de que o corpo sabe se proteger — respirar fundo por cinco segundos é como vestir uma capa macia de coragem que passa rapidinho.',
            defaultQuestion: 'Qual superpoder de calma você pode levar no bolso quando precisar cuidar da saúde?',
            challengeAct: 'escondeu o rosto no abraço ao ouvir falar da consulta ou do exame de rotina.',
            breathCue: 'segurou uma mão imaginária bem firme, inspirou coragem pelo nariz e soprou devagarinho todo o susto.'
        },
        apego_acumulo_doacao: {
            label: '266. A Árvore que Abre Espaço para Novos Brotos (Desapego Gentil de Brinquedos)',
            defaultMetaphor: 'Quando uma árvore solta folhas antigas que já cumpriram sua missão, não fica mais pobre — ela abre espaço limpo e luminoso para flores novas nascerem na primavera.',
            defaultQuestion: 'Qual brinquedo que você já cresceu para usar poderia fazer outra criança sorrir amanhã?',
            challengeAct: 'abraçou uma caixa cheia de peças quebradas e papéis antigos dizendo que não podia guardar nada fora dali.',
            breathCue: 'abriu as mãos suavemente sobre o cobertor, inspirou leveza e sentiu paz em deixar ir o que não precisa mais.'
        },
        sensibilidade_barulhos_fortes: {
            label: '267. Os Fones Macios de Algodão de Nuvem (Regulação Auditiva e Sensorial)',
            defaultMetaphor: 'Ouvidos atentos escutam o mundo inteiro de uma vez, e quando um som vem alto demais podemos imaginar duas nuvens fofinhas abafando o barulho até virar sussurro distante.',
            defaultQuestion: 'Qual é o som mais mansinho e gostoso que você gosta de ouvir antes de pegar no sono?',
            challengeAct: 'tapou os ouvidos assustado quando um som agudo e repentino ecoou perto da janela.',
            breathCue: 'escutou a própria respiração bem baixinha por dentro e sentiu o silêncio morno voltar ao quarto.'
        },
        impulsividade_fala_escuta: {
            label: '268. O Semáforo Gentil da Escuta (Esperar a Vez de Falar)',
            defaultMetaphor: 'Boas ideias são como passarinhos prontos para voar — segurar a ideia na palma da mão por três respirações enquanto o amigo termina sua frase deixa a conversa muito mais gostosa.',
            defaultQuestion: 'O que você descobriu hoje quando esperou com calma para ouvir a história de alguém?',
            challengeAct: 'cortou a fala dos colegas várias vezes porque teve medo de esquecer o que queria contar.',
            breathCue: 'guardou um pensamento brilhante em silêncio no coração e soltou o ar num ritmo calmo e paciente.'
        },
        catastrofizacao_medo_perda: {
            label: '269. A Âncora Firme do Abraço Presente (Segurança Contra Pensamentos Assustados)',
            defaultMetaphor: 'Quando a mente inventa histórias grandes de perigo sobre o amanhã, os pés no chão e o abraço de agora funcionam como âncora firme que traz o barquinho de volta para o porto seguro.',
            defaultQuestion: 'O que você sente aqui e agora que mostra que você está protegido(a) e muito bem cuidado(a)?',
            challengeAct: 'ficou perguntando repetidas vezes se todo mundo estaria bem e perto no dia seguinte.',
            breathCue: 'sentiu o peso confortável do corpo afundando no colchão seguro e inspirou confiança tranquila.'
        },
        regras_jogos_grupo: {
            label: '270. O Combinado que Protege a Brincadeira (Aceitar Regras e Turnos no Grupo)',
            defaultMetaphor: 'As regras de um jogo são como as margens de um rio: elas não prendem a água, apenas garantem que o rio continue correndo limpo para todo mundo brincar junto sem brigar.',
            defaultQuestion: 'Qual brincadeira fica ainda mais divertida quando todo mundo combina e respeita a vez?',
            challengeAct: 'ficou irritado e quis mudar as regras no meio da partida quando o resultado não favoreceu seu time.',
            breathCue: 'soltou a tensão das mãozinhas, respirou tranquilo e lembrou que brincar junto vale mais que ganhar.'
        },
        vergonha_falar_publico: {
            label: '271. A Voz que Começa Como Riacho Manso (Coragem de Se Expressar em Grupo)',
            defaultMetaphor: 'Nenhuma cachoeira começa gigante — toda grande água nasce de um fiozinho sereno que encontra seu caminho pedra por pedra, falando primeiro para um rosto amigo.',
            defaultQuestion: 'Sobre qual assunto que você ama você se sentiria feliz em contar para um amigo?',
            challengeAct: 'sentiu a voz sumir na garganta e as bochechas esquentarem na hora de apresentar uma ideia na roda.',
            breathCue: 'imaginou uma luz dourada aquecendo a garganta com calma e soltou um suspiro macio e confiante.'
        },
        ansiedade_roer_unhas_pele: {
            label: '272. As Mãozinhas que Encontram Descanso (Substituir Tiques e Tensão Corporal)',
            defaultMetaphor: 'Quando as mãos procuram algo para apertar porque a mente está inquieta, trocar o beliscão por acariciar o tecido macio da coberta ensina aos dedos um caminho gentil de calma.',
            defaultQuestion: 'Como suas mãozinhas gostam de repousar bem quentinhas quando o corpo já está seguro?',
            challengeAct: 'começou a mexer nos cantinhos dos dedos sem perceber enquanto assistia ou pensava em algo difícil.',
            breathCue: 'abriu bem os dez dedos como estrelas, depois soltou as mãos moles e quentes sobre o lençol.'
        },
        seletividade_alimentar_novo: {
            label: '273. O Explorador Gentil de Sabores Pequenos (Curiosidade Sem Pressão à Mesa)',
            defaultMetaphor: 'Um explorador sábio não precisa comer a montanha inteira de uma vez: às vezes apenas olhar a cor, sentir o cheiro ou provar uma pontinha do tamanho de um grão de arroz já abre novos mundos.',
            defaultQuestion: 'Qual cor bonita ou cheirinho gostoso de comida chamou sua atenção esta semana?',
            challengeAct: 'fechou os lábios bem apertados e afastou o prato ao ver uma textura desconhecida.',
            breathCue: 'sentiu o estômago quentinho e relaxado, sabendo que ninguém apressa o seu próprio ritmo de descobrir.'
        },
        luto_mudanca_lembrancas: {
            label: '274. O Baú Dourado das Lembranças Vivas (Saudade em Mudanças ou Perdas)',
            defaultMetaphor: 'Mesmo quando uma fase, uma casa ou uma presença querida muda de lugar, tudo o que vivemos juntos mora intacto num baú luminoso dentro do peito que ninguém nunca consegue apagar.',
            defaultQuestion: 'Qual lembrança quentinha faz você sorrir por dentro quando guarda no seu baú do coração?',
            challengeAct: 'olhou para os cantinhos vazios sentindo saudade de como as coisas costumavam ser antes da mudança.',
            breathCue: 'pousou a mão no coração sentindo as lembranças guardadas em segurança e soltou um suspiro sereno.'
        },
        comparacao_colegas_escola: {
            label: '275. Cada Árvore Floresta Tem Seu Tempo (Lidar com Comparações e Rivalidade)',
            defaultMetaphor: 'Numa mata bonita, o ipê não tem inveja da jaqueira porque cada árvore dá sombra, flor e fruto na sua própria estação — o brilho de um amigo nunca apaga o seu.',
            defaultQuestion: 'Qual talento ou jeito especial de ser você percebe que é bem seu?',
            challengeAct: 'ficou triste achando que o desenho ou a corrida do colega era sempre melhor do que o seu.',
            breathCue: 'inspirou fundo acolhendo a própria história única e soprou devagar qualquer comparação apressada.'
        },
        medo_trovoes_tempestade: {
            label: '276. A Orquestra do Céu que Rega a Terra (Medo de Trovões e Chuva Forte)',
            defaultMetaphor: 'O trovão é apenas o tambor grave das nuvens avisando que estão derramando água fresca para acordar as raízes; aqui dentro, o teto firme e o cobertor guardam todo mundo bem sequinho.',
            defaultQuestion: 'Como é gostoso ouvir o barulhinho da chuva lá fora enquanto estamos protegidos e quentinhos aqui dentro?',
            challengeAct: 'encolheu as perninhas debaixo do lençol a cada clarão ou estrondo distante no céu.',
            breathCue: 'sentiu a firmeza quentinha da cama e acompanhou a respiração lenta como chuva mansa no telhado.'
        },
        procrastinacao_rotina_manha: {
            label: '277. O Passinho Ritmado do Relógio Amigo (Ritmo Tranquilo nas Transições)',
            defaultMetaphor: 'Quando uma tarefa parece enorme logo cedo, dividi-la em três passinhos pequeninos — vestir, calçar, sorrir — faz o corpo entrar no ritmo como quem dança uma música leve.',
            defaultQuestion: 'Qual é o primeiro passinho fácil de fazer amanhã para começar o dia sem correria?',
            challengeAct: 'ficou parado olhando para a roupa e para os sapatos enquanto o tempo passava sem conseguir começar.',
            breathCue: 'soltou o peso dos ombros na cama sabendo que cada etapa tem seu começo simples e tranquilo.'
        },
        autocritica_tropeco_acidente: {
            label: '278. A Mão que Limpa a Terra e Acolhe (Autocompaixão Após Um Acidente)',
            defaultMetaphor: 'Derrubar um copo ou tropeçar no degrau acontece até com quem presta muita atenção — falar consigo mesmo com a mesma doçura que usaríamos com um filhotinho cura o susto na hora.',
            defaultQuestion: 'Que frase carinhosa você diria para um amigo se ele tivesse derrubado algo sem querer?',
            challengeAct: 'chamou a si mesmo de desastrado e quis se esconder depois de derramar água sem querer na mesa.',
            breathCue: 'enviou um pensamento gentil para si mesmo, inspirou perdão tranquilo e relaxou o rosto.'
        },
        hiperfoco_pausar_brincadeira: {
            label: '279. O Marcador Mágico de Aventura (Pausar Hiperfoco para Jantar ou Dormir)',
            defaultMetaphor: 'Parar uma brincadeira incrível para descansar não apaga o castelo construído — colocar um marcador mágico de pausa guarda a aventura inteirinha esperando você voltar com energia nova.',
            defaultQuestion: 'Onde você quer deixar o seu marcador mágico hoje para continuar essa aventura amanhã?',
            challengeAct: 'fechou os ouvidos e protestou alto quando chegou a hora combinada de guardar os blocos e ir para o banho.',
            breathCue: 'imaginou uma fitinha dourada marcando exatamente onde a história parou e entregou o corpo ao descanso.'
        },
        gratidao_tres_coisas_boas: {
            label: '280. O Cobertor de Três Coisas Boas (Encerramento Positivo Antes de Sonhar)',
            defaultMetaphor: 'Antes de fechar os olhos, escolher três momentos pequeninos que aqueceram o coração hoje é como tecer um cobertor de luz morna que acompanha os sonhos a noite inteira.',
            defaultQuestion: 'Quais foram três coisinhas boas, mesmo bem pequeninas, que aconteceram no seu dia hoje?',
            challengeAct: 'lembrou apenas do único momento chato da tarde mesmo tendo brincado e rido muitas vezes antes.',
            breathCue: 'guardou três estrelinhas de gratidão no travesseiro, inspirou paz profunda e sorriu antes de dormir.'
        },
        pesadelo_recorrente_escudo: {
            label: '281. O Guarda-Sonhos das Estrelas (Reconstrução Segura Após Pesadelo)',
            defaultMetaphor: 'Os sonhos são desenhos feitos pela imaginação enquanto o cérebro limpa a casa de noite; quando um rabisco sai assustado, você é o pintor que pode trocar as cores por luz azul e proteção.',
            defaultQuestion: 'Se você pudesse pintar uma cena bem engraçada ou quentinha para guardar o seu sono hoje, o que desenharia?',
            challengeAct: 'ficou com receio de fechar os olhos lembrando de uma imagem agitada da noite anterior.',
            breathCue: 'imaginou uma cúpula macia de luz dourada ao redor da cama e sentiu a respiração ficar mansa e segura.'
        },
        ansiedade_viagem_aviao_estrada: {
            label: '282. A Janela Mágica do Horizonte (Tranquilidade em Viagens e Deslocamentos)',
            defaultMetaphor: 'Dentro de um carro ou avião, o corpo está sentadinho e protegido no mesmo lugar seguro enquanto a paisagem lá fora apenas passa como filme lento de nuvens e montanhas.',
            defaultQuestion: 'Qual paisagem bonita você mais gosta de procurar pela janela quando faz um passeio novo?',
            challengeAct: 'sentiu um friozinho na barriga pensando em ficar muito tempo longe da própria cama e dos brinquedos.',
            breathCue: 'encostou as costas no apoio macio, respirou devagar contando as nuvens e sentiu confiança no caminho.'
        },
        medo_dentista_limpeza: {
            label: '283. Os Guardiões do Sorriso Brilhante (Cooperar no Consultório Odontológico)',
            defaultMetaphor: 'Os dentes são pequenas pérolas valentes que trabalham o dia todo na hora do lanche; a escovinha e o espelhinho da dentista são apenas fadinhas curiosas dando banho de brilho neles.',
            defaultQuestion: 'Como você imagina o som engraçado da sua escovinha espantando os bichinhos do açúcar antes de dormir?',
            challengeAct: 'apertou os lábios com força pensando na cadeira reclinável e na luz redonda do consultório.',
            breathCue: 'soltou o maxilar bem relaxado, respirou pelo nariz devagarinho e sentiu coragem tranquila no sorriso.'
        },
        separacao_pais_duas_casas: {
            label: '284. A Ponte de Luz Entre Dois Ninhos (Segurança Emocional em Duas Casas)',
            defaultMetaphor: 'Quando um passarinho querido tem dois galhos cheios de carinho onde pousar, ele nunca perde a casa: ele ganha duas janelas seguras ligadas por uma ponte firme de amor constante.',
            defaultQuestion: 'O que você mais gosta de levar sempre com você no coração entre um abraço e outro?',
            challengeAct: 'sentiu um nó na garganta na hora de arrumar a mochila para passar os dias no outro quarto.',
            breathCue: 'pousou as duas mãos sobre o peito morno, sentindo que o amor inteiro mora dentro dele o tempo todo.'
        },
        rejeicao_brincadeira_grupo: {
            label: '285. A Roda Aberta da Clareira (Flexibilidade Diante de Exclusão Momentânea)',
            defaultMetaphor: 'Às vezes uma brincadeira já começou apertadinha num canto do pátio, mas o jardim inteiro tem dezenas de trilhas esperando para criar um jogo novo com quem tem coração gentil.',
            defaultQuestion: 'Quem na sua turma ou na sua vida sempre abre um sorriso quando vê você chegar?',
            challengeAct: 'baixou os olhinhos e achou que ninguém gostava dele só porque dois colegas já estavam correndo em dupla.',
            breathCue: 'inspirou alto esticando a coluna com dignidade serena e soltou o ar lembrando do próprio valor.'
        },
        impulsividade_fala_vez: {
            label: '286. A Conchinha da Escuta Gentil (Esperar a Vez de Falar com Calma)',
            defaultMetaphor: 'Uma ideia brilhante guardada um segundinho na mão fechada não foge pela janela; pelo contrário, esperar o amigo terminar a frase faz a sua palavra chegar como presente na hora certa.',
            defaultQuestion: 'Onde você gosta de guardar uma ideia boa enquanto espera a sua vez de contar?',
            challengeAct: 'atropelou a conversa na mesa porque tinha medo de esquecer a novidade incrível que queria contar.',
            breathCue: 'fechou os dedos bem devagar como uma conchinha paciente, inspirou fundo e sentiu a mente serena.'
        },
        frustracao_quebra_cabeca_287: {
            label: '287. O Mapa das Peças Pacientes (Persistência Calma em Desafios)',
            defaultMetaphor: 'Nenhuma peça de quebra-cabeça entra à força quando ainda não encontrou seu lugar: girar a pecinha devagar e respirar faz o desenho inteiro aparecer sem precisar quebrar o papelão.',
            defaultQuestion: 'Qual foi uma coisa difícil que você só conseguiu fazer depois de tentar bem devagarinho?',
            challengeAct: 'empurrou as peças para longe quando percebeu que faltava encontrar a borda certa da figura.',
            breathCue: 'descansou as mãos sobre os joelhos, puxou o ar fresco e deixou a paciência iluminar o olhar.'
        },
        medo_insetos_pequenos: {
            label: '288. O Acordo de Paz com a Natureza (Curiosidade Segura com Bichinhos)',
            defaultMetaphor: 'Para uma joaninha ou formiga pequenininha, nós somos gigantes gentis do tamanho de montanhas; ela não quer atacar ninguém, só está procurando uma folhinha para voltar para casa.',
            defaultQuestion: 'Qual bichinho bem pequeno do jardim você já observou andando devagarinho de longe?',
            challengeAct: 'deu um pulo assustado da cadeira ao ver uma mariposa pequena voando perto da luminária.',
            breathCue: 'olhou de longe em segurança, soltou o ar comprido e percebeu que o quarto inteiro continuava calmo.'
        },
        transicao_ferias_volta_aulas: {
            label: '289. A Mochila das Aventuras Guardadas (Retorno Sereno às Aulas)',
            defaultMetaphor: 'Voltar para a escola depois dos dias livres não apaga as brincadeiras vividas; você apenas coloca cada lembrança gostosa dentro da mochila invisível para abrir novos capítulos com os amigos.',
            defaultQuestion: 'O que de legal você quer contar para os colegas quando a rotina gostosa recomeçar?',
            challengeAct: 'suspirou pesado pensando que acordar cedo significava o fim de toda a diversão.',
            breathCue: 'ajeitou a cabeça no travesseiro macio, respirou tranquilo e sorriu para as novidades que virão.'
        },
        enurese_cuidado_noturno: {
            label: '290. O Despertador Gentil da Lua (Corpo que Aprende no Seu Tempo)',
            defaultMetaphor: 'Cada parte do corpo aprende sua música no ritmo certo, igual às flores que abrem em semanas diferentes; quando acontece um imprevisto de noite, a gente só troca o lençol com carinho e segue em frente.',
            defaultQuestion: 'Você sabe que o corpo vai ficando mais forte e esperto a cada semana de descanso tranquilo?',
            challengeAct: 'ficou envergonhado e preocupado antes de deitar com medo de acontecer um acidente durante o sono.',
            breathCue: 'sentiu a barriga quentinha e protegida, soltou toda a vergonha no suspiro e dormiu acolhido.'
        },
        perfeccionismo_leitura_alta: {
            label: '291. A Voz que Floresce Devagar (Ler Sem Medo de Tropeçar nas Sílabas)',
            defaultMetaphor: 'Ler em voz alta é como aprender a andar de bicicleta pelas palavras: dar uma pequena balançada numa sílaba comprida só mostra que você está explorando estradas novas com coragem.',
            defaultQuestion: 'Qual palavra comprida ou engraçada você aprendeu a falar ou ler ultimamente?',
            challengeAct: 'travou os ombros e fechou o livro quando trocou duas letras lendo em voz alta na sala.',
            breathCue: 'destravou a garganta com um suspiro longo e macio, deixando cada palavra fluir sem pressa.'
        },
        saudade_avos_distancia: {
            label: '292. O Correio Invisível dos Ventos (Saudade Carinhosa de Familiares Distantes)',
            defaultMetaphor: 'Mesmo quando quem a gente ama mora em outra cidade, a mesma lua prateada brilha lá na janela deles e aqui na nossa; mandar um beijo pelo vento noturno chega sempre antes do amanhecer.',
            defaultQuestion: 'Qual abraço, cheirinho ou história gostosa de quem está longe mora quentinho em você?',
            challengeAct: 'olhou para o retrato na estante e sentiu uma saudade apertada bem na hora de apagar a luz.',
            breathCue: 'mandou um sorriso silencioso para a lua pela janela e sentiu o coração aquecido por dentro.'
        },
        raiva_perder_jogo: {
            label: '293. O Troféu da Boa Companhia (Tolerar Perder num Jogo)',
            defaultMetaphor: 'Num jogo de tabuleiro, os pontos são apenas pedrinhas de papel que voltam para a caixa quando a partida acaba; o verdadeiro troféu é continuar sendo o amigo com quem todo mundo adora jogar de novo.',
            defaultQuestion: 'Qual parte de brincar juntos é gostosa mesmo quando o dado cai num número pequeno?',
            challengeAct: 'cruzou os braços emburrado quando caiu na casa de voltar para trás bem perto da chegada.',
            breathCue: 'descruzou os braços soltando o ar devagarinho e riu leve da reviravolta do jogo.'
        },
        sensibilidade_etiqueta_roupa: {
            label: '294. O Abraço de Algodão Macio (Acolher Desconfortos Táteis ao Vestir)',
            defaultMetaphor: 'Peles muito atentas sentem até o sussurro de uma costura fininha como se fosse um tambor; escolher tecidos macios e respeitar o próprio corpo é cuidar da casa onde você mora.',
            defaultQuestion: 'Qual é o seu pijama ou cobertor mais gostoso e macio de encostar na pele à noite?',
            challengeAct: 'ficou irritado e inquieto por causa de uma costura pinicando na gola da camiseta.',
            breathCue: 'sentiu o toque suave do lençol fresquinho nos pés e relaxou toda a pele sob o cobertor.'
        },
        medo_sombras_quarto: {
            label: '295. O Teatro Manso das Formas (Desmistificar Sombras Noturnas)',
            defaultMetaphor: 'A sombra na parede não tem vida própria: ela é só o contorno quietinho da sua cadeira ou do seu bichinho de pelúcia brincando de desenho chinês enquanto todo mundo descansa.',
            defaultQuestion: 'Que desenho engraçado a luz fraquinha faz quando passa perto dos seus livros ou brinquedos?',
            challengeAct: 'encolheu debaixo do edredom achando que a sombra do cabide parecia um bicho comprido.',
            breathCue: 'piscou bem devagar reconhecendo os objetos amigos do quarto e sentiu paz absoluta no abrigo.'
        },
        culpa_quebrar_objeto: {
            label: '296. A Verdade Corajosa que Conserta (Assumir Um Erro Sem Medo)',
            defaultMetaphor: 'Esconder um caco quebrado embaixo do tapete deixa o peso do segredo gigante; contar a verdade com voz firme e gentil faz o problema diminuir de tamanho e traz a ajuda de quem ama você.',
            defaultQuestion: 'Como você percebe que contar a verdade deixa o peito levinho na mesma hora?',
            challengeAct: 'ficou calado num canto com medo da bronca depois que a tampa do brinquedo rachou sem querer.',
            breathCue: 'soltou o aperto da garganta numa expiração comprida e sentiu confiança no perdão e no diálogo.'
        },
        desaceleracao_festa_agitada: {
            label: '297. O Refúgio do Jardim Quieto (Regular Excesso de Estímulo Pós-Festa)',
            defaultMetaphor: 'Depois de muitas risadas, músicas altas e luzes coloridas, o cérebro fica parecendo uma praça cheia de balões voando; deitar na cama escurinha é fechar as janelas para os balões pousarem devagar.',
            defaultQuestion: 'Qual música bem baixinha ou som da natureza acalma os seus ouvidos depois de um dia agitado?',
            challengeAct: 'continuou falando rápido e pulando na cama mesmo com os olhos pesados de cansaço após o passeio.',
            breathCue: 'tapou suavemente os pensamentos com o silêncio do quarto e deixou o ritmo do coração desacelerar.'
        },
        paciencia_doenca_repouso: {
            label: '298. A Oficina Silenciosa da Cura (Aceitar o Repouso Quando Precisa)',
            defaultMetaphor: 'Quando ficamos resfriados ou cansadinhos, dormir quietinho não é castigo: é abrir a oficina mágica de consertos do corpo para as células trabalharem em paz até a energia voltar inteira.',
            defaultQuestion: 'Que cuidado gostoso faz você se sentir protegido quando precisa ficar de repouso?',
            challengeAct: 'reclamou sem parar por não poder correr lá fora enquanto o corpo pedia água e coberta.',
            breathCue: 'bebeu o descanso como um remédio doce, soltou o corpo pesado no colchão e descansou em paz.'
        },
        autonomia_dormir_proprio_quarto: {
            label: '299. A Tenda Iluminada do Pequeno Guardião (Segurança na Própria Cama)',
            defaultMetaphor: 'Dormir na própria cama é montar uma tenda real de explorador corajoso bem pertinho da porta aberta do amor da família: mesmo em quartos vizinhos, os ouvidos e corações continuam de guarda.',
            defaultQuestion: 'Qual bichinho ou almofada fofinha é o seu companheiro de guarda na sua própria cama?',
            challengeAct: 'levantou duas vezes com o coração acelerado querendo a certeza de que não estava sozinho na casa.',
            breathCue: 'abraçou o travesseiro sentindo o cheiro familiar da casa protegida e fechou os olhos em confiança.'
        },
        esperanca_novo_amanhecer: {
            label: '300. A Promessa do Sol Paciente (Confiança Serena ao Fechar os Olhos)',
            defaultMetaphor: 'Você não precisa vigiar o relógio nem segurar a noite acordado: o Sol sabe exatamente a hora de voltar atrás das montanhas enquanto você entrega o corpo inteiro ao abraço macio dos sonhos.',
            defaultQuestion: 'Qual sonho bonito você quer convidar para passear com você até o sol nascer amanhã?',
            challengeAct: 'olhou para o teto tentando planejar tudo o que queria fazer logo cedo antes mesmo de adormecer.',
            breathCue: 'soltou cada plano para o amanhã numa nuvem macia e deslizou sereno para um sono profundo.'
        },
        desligar_telas_tablet_tv: {
            label: '301. O Botão Dourado do Descanso (Desligar Telas Sem Explosão)',
            defaultMetaphor: 'Os desenhos e joguinhos não vão embora para sempre quando a tela apaga: eles apenas tiram um cochilo na caixinha brilhante para o seu olho descansar e a sua imaginação brincar no escuro.',
            defaultQuestion: 'Qual brincadeira de verdade da sua cabeça é ainda mais divertida que a tela colorida?',
            challengeAct: 'fechou o rosto quando o tempo do desenho acabou e pediu só mais um minutinho choramingando.',
            breathCue: 'apertou o botão imaginário de pausa no próprio peito, piscou devagarinho e acolheu a calma.'
        },
        adaptacao_oculos_novos: {
            label: '302. As Lentes de Super-Visão Gentil (Acolher os Óculos Novos)',
            defaultMetaphor: 'Colocar óculos novos é ganhar um par de janelinhas mágicas de explorador que deixam as folhinhas, as estrelas e as letras bem nítidas, sem precisar fazer força com os olhos.',
            defaultQuestion: 'Qual detalhe pequenininho do mundo ficou mais bonito ou engraçado de enxergar hoje?',
            challengeAct: 'escondeu o estojo na mochila com receio do que os colegas iam dizer sobre a armação nova.',
            breathCue: 'alinhou os óculos na mesinha antes de deitar, fechou as pálpebras leves e sorriu tranquilo.'
        },
        dormir_casa_avos_fora: {
            label: '303. A Mala dos Cheirinhos de Casa (Sono Seguro Fora de Casa)',
            defaultMetaphor: 'Quando dormimos na casa dos avós ou em viagem, levamos o nosso próprio ritmo de respiração dentro do peito: a casa muda de endereço, mas o fio invisível de segurança continua firme.',
            defaultQuestion: 'Qual objeto ou cheirinho gostoso ajuda você a sentir que está protegido em qualquer lugar?',
            challengeAct: 'olhou para o teto diferente do quarto dos avós e sentiu falta do som familiar da própria janela.',
            breathCue: 'ouviu a respiração macia de quem cuidava por perto e entregou o sono à noite acolhedora.'
        },
        corredor_escuro_banheiro: {
            label: '304. A Lanterna Invisível dos Passos Calmos (Ir ao Banheiro à Noite)',
            defaultMetaphor: 'O corredor no escurinho continua feito exatamente das mesmas paredes e tapetes do meio-dia; a sombra é apenas o cobertor noturno da casa descansando enquanto você caminha devagar.',
            defaultQuestion: 'Que música baixinha você pode cantarolar por dentro se levantar para ir ao banheiro de madrugada?',
            challengeAct: 'segurou a vontade de ir ao banheiro com medo de atravessar três passos do corredor apagado.',
            breathCue: 'acendeu a lanterna imaginária do coração, sentiu os pés firmes no chão e voltou quentinho à cama.'
        },
        passeio_cancelado_chuva: {
            label: '305. O Plano B das Nuvens Generosas (Frustração com Chuva no Passeio)',
            defaultMetaphor: 'A chuva que adia o parque hoje está regando a raiz de todas as árvores para amanhã terem sombra fresca; enquanto ela cai, a sala inteira pode virar acampamento secreto de almofadas.',
            defaultQuestion: 'Qual aventura legal dá para inventar dentro de casa quando o céu resolve regar o jardim?',
            challengeAct: 'encostou o rosto no vidro da janela irritado porque os pingos de chuva cancelaram o parquinho.',
            breathCue: 'escutou o tamborilar manso da chuva no telhado, respirou devagar e inventou uma cabana de lençóis.'
        },
        paciencia_fila_parquinho: {
            label: '306. O Trem da Vez Certa (Esperar na Fila do Escorregador)',
            defaultMetaphor: 'Cada criança na fila do escorregador é um vagão brilhante no mesmo trilho alegre: quando você espera o vagão da frente descer em segurança, a sua descida fica livre e gostosa.',
            defaultQuestion: 'O que dá para observar de divertido ao redor enquanto a fila do brinquedo anda um passinho de cada vez?',
            challengeAct: 'empurrou de leve o amigo da frente porque queria escorregar logo antes que batesse o sinal.',
            breathCue: 'plantou os dois pés quietinhos no chão, soltou o ar comprido e aguardou a sua vez com sorriso.'
        },
        susto_queda_ralado: {
            label: '307. O Curativo da Coragem Gentil (Acolhimento Após Tombo ou Ralado)',
            defaultMetaphor: 'Um joelho ralado arde só por alguns minutinhos enquanto a pele nova já corre para fechar o arranhão; soprar o machucado e ganhar um abraço transforma o susto em história de recuperação.',
            defaultQuestion: 'Qual parte do cuidado (o soprinho, o beijo ou o curativo colorido) faz o susto passar mais rápido?',
            challengeAct: 'chorou assustado olhando para o arranhão pequenininho depois de tropeçar na calçada.',
            breathCue: 'sentiu o abraço firme acalmar o tremor dos ombros e respirou fundo vendo o corpo se recuperar.'
        },
        frustracao_esporte_equipe: {
            label: '308. O Passe que Constrói o Time (Lidar com Erro em Esporte em Grupo)',
            defaultMetaphor: 'Até os maiores jogadores erram passes e chutes todo dia para aprender onde mirar na próxima jogada; um lance perdido não apaga o esforço bonito nem a alegria de jogar junto.',
            defaultQuestion: 'O que você mais gosta de fazer quando está jogando ou correndo com os amigos, além do placar?',
            challengeAct: 'saiu de campo chateado e quis desistir do treino porque a bola escapou do pé perto do gol.',
            breathCue: 'bebeu um gole de água fresca, soltou o peso dos ombros e lembrou que cada treino fortalece.'
        },
        ciumes_atencao_bebe: {
            label: '309. A Vela que Acende Outra Vela (Ciúme da Atenção ao Irmãozinho)',
            defaultMetaphor: 'Quando uma vela acende outra vela pequenininha, a primeira chama não diminui nem perde o brilho: a sala apenas fica duas vezes mais iluminada e quentinha para todos.',
            defaultQuestion: 'Qual momento só nosso de leitura ou brincadeira deixa o seu coração se sentindo único e especial?',
            challengeAct: 'fez barulho alto na hora do colo noturno porque achou que o irmãozinho estava levando todo o tempo.',
            breathCue: 'recebeu um cafuné demorado e exclusivo na cabeça, inspirou fundo e sentiu o amor inteiro ali.'
        },
        medo_agua_natacao: {
            label: '310. As Bolhinhas do Peixe Curioso (Medo de Água no Rosto na Natação)',
            defaultMetaphor: 'Soltar bolhinhas devagar pelo nariz na água cria uma cortina mágica que não deixa nenhuma gotinha entrar sem convite; quem respira manso aprende a flutuar leve como uma folha.',
            defaultQuestion: 'Como seria divertido imaginar que você é uma lontra brincalhona soprando bolhinhas prateadas?',
            challengeAct: 'segurou firme na borda da piscina com o queixo tenso assim que respingou água perto dos olhos.',
            breathCue: 'relaxou o rosto, soprou o ar comprido bem devagarinho e sentiu a água sustentar o corpo leve.'
        },
        mudanca_quarto_casa: {
            label: '311. Os Móveis Amigos da Nova Toca (Adaptação a Mudança de Quarto ou Casa)',
            defaultMetaphor: 'Quando mudamos de quarto, os mesmos brinquedos, livros e abraços viajam dentro das caixas junto com você; só falta espalhar um pouquinho das suas histórias nas paredes novas.',
            defaultQuestion: 'Qual cantinho do seu quarto é o melhor lugar para guardar os seus sonhos mais tranquilos?',
            challengeAct: 'olhou para os cantos diferentes das paredes novas e sentiu estranheza na hora de apagar o abajur.',
            breathCue: 'reconheceu o cheiro macio do próprio cobertor e deixou o quarto novo virar um ninho amigo.'
        },
        barulho_fogos_festa: {
            label: '312. Os Fones Macios da Calma (Sensibilidade a Fogos e Barulhos Súbitos)',
            defaultMetaphor: 'O som forte do lado de fora é apenas vento balançando alto no céu, mas não consegue atravessar a parede protetora da casa; abraçar uma almofada nos ouvidos devolve o silêncio por dentro.',
            defaultQuestion: 'Qual lugarzinho mais silencioso e aconchegante da casa ajuda os seus ouvidos a descansar?',
            challengeAct: 'tapou as orelhas com os dois braços assustado quando estouraram fogos distantes na rua.',
            breathCue: 'aninhou-se num abraço firme e constante, sentiu a vibração passar e voltou ao ritmo sereno.'
        },
        perder_objeto_querido: {
            label: '313. A Memória que Guarda Sem Perder (Lidar com Objeto Perdido)',
            defaultMetaphor: 'Quando um brinquedo pequenininho se perde num passeio, a tristeza tem todo o direito de visitar um pouquinho; depois, ela agradece pelos dias bons brincados e abre espaço para novas descobertas.',
            defaultQuestion: 'Qual lembrança boa ou brincadeira inventada aquele brinquedo ensinou você a criar?',
            challengeAct: 'revirou a mochila inteira chorando ao perceber que a pecinha favorita não tinha voltado do parque.',
            breathCue: 'acolheu a lágrima morna num suspiro lento e sentiu o coração abraçado e compreendido.'
        },
        dizer_nao_assertivo_colega: {
            label: '314. A Cerca Gentil do Jardim (Dizer "Não" Sem Briga ao Colega)',
            defaultMetaphor: 'Todo jardim bonito tem uma cerquinha baixa para avisar onde cada planta precisa de espaço: dizer "agora não quero emprestar" com voz calma é cuidar da própria flor sem machucar o amigo.',
            defaultQuestion: 'Que frase curtinha e educada ajuda você a avisar quando precisa de espaço para brincar?',
            challengeAct: 'ficou sem jeito e entregou o desenho que estava pintando mesmo querendo muito terminá-lo primeiro.',
            breathCue: 'endireitou os ombros com serenidade, respirou fundo e sentiu firmeza gentil na própria voz.'
        },
        reconciliacao_briga_amigos: {
            label: '315. O Nó Desfeito com Fio de Seda (Paz Após Desentendimento com Amigo)',
            defaultMetaphor: 'Amizades de verdade às vezes dão um nozinho no fio quando dois desejos batem de frente; puxar com raiva aperta o nó, mas conversar com calma depois da tempestade solta o fio inteiro.',
            defaultQuestion: 'O que você gosta de fazer junto com um amigo quando os dois já estão calmos depois de um desentendimento?',
            challengeAct: 'deitou pensando chateado na discussão que teve com o colega no recreio da tarde.',
            breathCue: 'soltou a tensão das mãos sobre o lençol, inspirou compaixão e deixou o amanhã começar limpo.'
        },
        adaptacao_cuidadora_nova: {
            label: '316. A Ponte de Confiança (Vínculo Gradual com Nova Cuidadora/Professora)',
            defaultMetaphor: 'Confiança não nasce num segundo como raio; ela cresce devagarinho como trepadeira no muro, uma folhinha de sorriso e uma brincadeira combinada de cada vez.',
            defaultQuestion: 'Qual brincadeira simples você gostaria de apresentar primeiro para quem está aprendendo a cuidar de você?',
            challengeAct: 'grudou na perna na porta da sala porque ainda não conhecia o jeito calmo da nova ajudante.',
            breathCue: 'lembrou que os adultos de referência sempre apresentam pessoas seguras e dormiu tranquilo.'
        },
        vergonha_errar_desenho: {
            label: '317. O Risco que Vira Borboleta (Transformar Erro no Desenho em Criação)',
            defaultMetaphor: 'Na arte não existem erros definitivos, existem caminhos surpresa: um traço que escapou da linha pode virar uma nuvem engraçada, uma folha caída ou a asa de uma borboleta nova.',
            defaultQuestion: 'Se um rabisco sair torto amanhã no papel, em que bicho ou paisagem maluca você pode transformá-lo?',
            challengeAct: 'amassou a folha inteira frustrado porque o traço do sol saiu um pouquinho fora do círculo.',
            breathCue: 'soltou a exigência das pontas dos dedos, sorriu para a imaginação livre e descansou as mãos.'
        },
        corte_cabelo_unha_calma: {
            label: '318. A Tosquia Macia do Carneirinho (Tranquilidade no Corte de Cabelo/Unhas)',
            defaultMetaphor: 'Aparar as pontinhas do cabelo ou das unhas não tira nenhum pedacinho de força da gente: é igual podar as pontinhas da árvore para ela crescer mais fresquinha, leve e arejada.',
            defaultQuestion: 'Qual história ou contagem engraçada faz os minutinhos de cortar as unhas passarem voando?',
            challengeAct: 'encolheu os dedos das mãos e puxou o pescoço com cócegas e receio da tesourinha.',
            breathCue: 'deixou os dedinhos soltos como massa de pão macia e respirou devagarinho até relaxar.'
        },
        ansiedade_apresentacao_escola: {
            label: '319. O Sussurro dos Passarinhos no Palco (Falar Diante da Turma)',
            defaultMetaphor: 'Quando muitos olhares se viram para nós, o friozinho na barriga são apenas borboletas ensaiando para voar junto com a sua voz; olhar para um único rosto amigo transforma o palco em conversa.',
            defaultQuestion: 'Quem na sala tem um sorriso acolhedor para você olhar quando for mostrar um trabalho legal?',
            challengeAct: 'ficou mexendo nos botões da blusa preocupado com a roda de leitura da manhã seguinte.',
            breathCue: 'colocou a mão quentinha sobre a barriga, acalmou as borboletas com ar lento e adormeceu sereno.'
        },
        organizacao_brinquedos_fim_dia: {
            label: '320. Cada Brinquedo na Sua Casinha (Guardar Antes de Dormir Sem Briga)',
            defaultMetaphor: 'Assim como você precisa do seu travesseiro para descansar bem, os carrinhos, peças e bonecos também gostam de voltar para a caixinha deles para recarregar as pilhas da brincadeira de amanhã.',
            defaultQuestion: 'Qual brinquedo você gosta de colocar para dormir primeiro na prateleira no fim da tarde?',
            challengeAct: 'esparramou as peças no tapete e bufou quando ouviu que era hora de guardar antes do pijama.',
            breathCue: 'fez um joguinho rápido de guardar contando até dez, deixou o quarto em paz e deitou feliz.'
        },
        transicao_banho_agua_morna: {
            label: '321. A Cachoeira das Preocupações (Banho como Ritual de Limpeza Emocional)',
            defaultMetaphor: 'A água morna do chuveiro não lava só a areia do parque: ela leva embora ralo abaixo toda a canseira, a poeira de irritação e o peso das palavras agitadas do dia.',
            defaultQuestion: 'Que cor bonita teria a nuvem de sabão imaginária que leva o cansaço embora na hora do banho?',
            challengeAct: 'resistiu para entrar debaixo da água mesmo estando exausto e precisando relaxar o corpo.',
            breathCue: 'sentiu o calorzinho da água nos ombros, soltou o suspiro longo e vestiu o pijama macio.'
        },
        inseguranca_comparacao_irmaos: {
            label: '322. As Flores de Estações Diferentes (Lidar com Comparação Entre Crianças)',
            defaultMetaphor: 'O ipê amarelo e a jabuticabeira crescem lado a lado no mesmo quintal, mas cada um dá suas flores e frutos no seu próprio mês: crescer no seu tempo é exatamente o segredo da natureza.',
            defaultQuestion: 'Qual talento ou jeitinho especial seu faz você ter muito orgulho de quem você é?',
            challengeAct: 'ficou cabisbaixo achando que precisava correr ou escrever tão rápido quanto o colega mais velho.',
            breathCue: 'abraçou o próprio ritmo com carinho, inspirou fundo e sentiu valor sereno dentro de si.'
        },
        medo_trovoada_chuva_forte: {
            label: '323. O Tambor Distante das Nuvens (Coragem em Noites de Trovoada)',
            defaultMetaphor: 'O trovão parece forte porque as nuvens estão conversando lá no alto, bem longe do telhado firme que protege você; quanto mais tempo passa depois do clarão, mais longe a chuva está viajando.',
            defaultQuestion: 'Você sabia que podemos contar devagarinho juntos para ver como a tempestade já está indo embora?',
            challengeAct: 'encolheu as pernas debaixo do lençol quando um trovão grave ecoou lá fora na madrugada.',
            breathCue: 'sentiu a solidez da cama segura, contou até cinco expirando devagar e voltou a dormir em paz.'
        },
        impulsividade_falar_sem_pensar: {
            label: '324. Os Três Portões da Palavra Gentil (Pausar Antes de Falar no Impulso)',
            defaultMetaphor: 'Antes de uma palavra rápida pular para fora da boca, ela passa por três portõezinhos mágicos: é verdade, é necessária e é gentil? Dar um segundo de espera escolhe só as sementes boas.',
            defaultQuestion: 'Qual sinalzinho secreto com a mão ou respiração ajuda você a lembrar do portão da gentileza?',
            challengeAct: 'falou uma resposta ríspida sem querer quando foi contrariado e depois ficou arrependido.',
            breathCue: 'deixou o arrependimento virar aprendizado leve, pediu desculpas sinceras e descansou em paz.'
        },
        adaptacao_alimentacao_textura: {
            label: '325. A Aventura do Pequeno Provador (Curiosidade Sem Pressão com Alimentos)',
            defaultMetaphor: 'Conhecer um alimento novo acontece em passinhos pequenininhos como fazer amizade: primeiro olhar a cor, depois cheirar de perto, depois encostar na ponta da língua sem precisar engolir à força.',
            defaultQuestion: 'Qual fruta ou comida colorida parece saída de um desenho de aventura no prato?',
            challengeAct: 'virou o rosto tenso no jantar só de ver um legume verdinho encostando na borda do arroz.',
            breathCue: 'soltou a tensão da mandíbula, lembrou que ninguém precisa ter pressa para explorar e relaxou.'
        },
        medo_falhar_leitura_escrita: {
            label: '326. A Escada dos Degraus Curtos (Paciência no Processo de Alfabetização)',
            defaultMetaphor: 'Ninguém aprende a nadar ou ler um livro inteiro no primeiro mergulho: cada letrinha reconhecida hoje é um tijolinho firme que fica para sempre guardado na ponte do saber.',
            defaultQuestion: 'Qual palavra nova você já consegue ler sozinho nas placas da rua ou nas capas de livros?',
            challengeAct: 'suspirou cansado apagando três vezes a mesma sílaba no caderno com medo de errar.',
            breathCue: 'descansou os dedos cansados do lápis sobre o travesseiro e celebrou cada passinho dado hoje.'
        },
        saudade_rotina_feriado: {
            label: '327. A Bússola do Dia Tranquilo (Organizar o Corpo em Dias Sem Escola)',
            defaultMetaphor: 'Mesmo quando não tem aula nem despertador cedo, o corpo gosta de saber onde estão os portos seguros do dia: o café da manhã, o tempo de sol lá fora, a história da tarde e o descanso.',
            defaultQuestion: 'O que você mais gosta de fazer primeiro quando acorda num dia livre cheio de tempo bonito?',
            challengeAct: 'ficou irritadiço e sem saber com o que brincar no meio da tarde livre sem rotina combinada.',
            breathCue: 'visualizou os combinados tranquilos de amanhã, respirou devagarinho e entregou o corpo à noite.'
        },
        acolhimento_lagrimas_meninos_meninas: {
            label: '328. A Chuva Boa que Lava os Olhos (Permissão Saudável para Chorar)',
            defaultMetaphor: 'Chorar não é fraqueza nem coisa de bebê: as lágrimas são o chuveirinho sábio que o cérebro abre para esfriar o coração quando o sentimento fica apertado demais para caber nas palavras.',
            defaultQuestion: 'Como o rosto e o peito ficam mais leves depois que um choro acolhido passa com um abraço?',
            challengeAct: 'prendeu o choro mordendo o lábio tentando parecer forte quando sentiu tristeza no fim do dia.',
            breathCue: 'deixou o suspiro soltar qualquer nó da garganta, sentiu-se acolhido sem julgamento e sorriu.'
        },
        curiosidade_perguntas_dificeis: {
            label: '329. A Caixa das Grandes Perguntas (Acolher Dúvidas Sobre a Vida e o Mundo)',
            defaultMetaphor: 'Ter perguntas grandes na cabeça mostra que a sua inteligência está acesa e explorando o universo; você nunca precisa carregar uma dúvida assustadora sozinho — toda pergunta tem colo seguro aqui.',
            defaultQuestion: 'Qual pergunta curiosa sobre as estrelas, os bichos ou a vida apareceu na sua cabeça esta semana?',
            challengeAct: 'ficou pensativo olhando pela janela com mil dúvidas girando rápido na hora de apagar a luz.',
            breathCue: 'guardou as perguntas numa caixinha dourada para conversar com calma de manhã e dormiu sereno.'
        },
        encerramento_gratidao_tres_estrelas: {
            label: '330. As Três Sementes de Luz no Travesseiro (Fechamento Positivo do Dia)',
            defaultMetaphor: 'Antes de dormir, escolher três momentos pequenininhos que aqueceram o coração hoje é como plantar três sementes de luz na memória: elas crescem silenciosas enquanto você sonha.',
            defaultQuestion: 'Quais foram as três coisinhas boas, mesmo bem simples, pelas quais você quer agradecer ao dia de hoje?',
            challengeAct: 'lembrou primeiro de um aborrecimento da tarde e esqueceu de todos os sorrisos do dia.',
            breathCue: 'contou nos dedos três alegrias suaves de hoje, inspirou paz profunda e fechou os olhos feliz.'
        },
        hiperfoco_transicao_suave: {
            label: '331. A Ponte Dourada Entre Brincadeiras (TDAH / Transição Sem Explosão)',
            defaultMetaphor: 'Quando o pensamento está mergulhado fundo num castelo de blocos ou desenho, sair correndo de repente assusta a mente; construir uma pontezinha de cinco respirações ajuda a passar de uma atividade para outra em paz.',
            defaultQuestion: 'Qual aviso gentil ou pontezinha ajuda o seu cérebro a fechar uma brincadeira sem susto?',
            challengeAct: 'estava tão concentrado montando sua torre mágica que sentiu um choque irritado quando disseram que o tempo tinha acabado.',
            breathCue: 'deu tchauzinho carinhoso para a torre prometendo continuar amanhã, respirou longo e atravessou a ponte calmo.'
        },
        sobrecarga_auditiva_festas: {
            label: '332. Os Fones Invisíveis da Coruja (Sobrecarga Auditiva e Lugares Cheios)',
            defaultMetaphor: 'Mesmo no meio de uma floresta barulhenta cheia de cigarras e risadas, a coruja sábia sabe abaixar o volume por dentro ouvindo apenas a própria respiração mansa como um riacho quieto.',
            defaultQuestion: 'Qual cantinho calmo ou gesto de pausa ajuda os seus ouvidos a descansarem quando tudo parece alto demais?',
            challengeAct: 'tapou as orelhas apertado quando muitas vozes falaram ao mesmo tempo na sala iluminada.',
            breathCue: 'fechou os olhos imaginando uma redoma de algodão macio ao redor, soltou os ombros e recuperou a calma.'
        },
        desconforto_tatil_roupas: {
            label: '333. A Folha Macia Sem Espinhos (Sensibilidade Tátil e Etiquetas)',
            defaultMetaphor: 'Cada pele sente o mundo como uma antena especial: o que para um amigo é só um fiapo, para quem sente fundo parece uma pedrinha no sapato; respeitar o conforto do corpo não é frescura, é cuidado.',
            defaultQuestion: 'Qual tecido, pijama ou cobertor faz a sua pele suspirar de alívio assim que encosta nela?',
            challengeAct: 'se contorceu desconfortável tentando explicar que a costura da meia parecia pinicar o pé inteiro.',
            breathCue: 'trocou pela textura macia favorita, sentiu a pele acolhida sem julgamentos e adormeceu sereno.'
        },
        transicao_duas_casas: {
            label: '334. Os Dois Ninhos no Mesmo Bosque (Transição Entre Casas / Cuidadores)',
            defaultMetaphor: 'O passarinho viajante que tem dois ninhos fofos em árvores diferentes não perde o amor de nenhum deles: o coração leva sempre a mesma mochila de carinho de um galho para o outro.',
            defaultQuestion: 'Qual coisinha gostosa você mais gosta de levar na mochila para deixar os dois cantinhos com o seu cheirinho?',
            challengeAct: 'sentiu um aperto misturado na hora de arrumar a mochila para ir para a outra casa na sexta-feira.',
            breathCue: 'abraçou o ursinho viajante, lembrou que o amor nunca diminui com a distância e suspirou tranquilo.'
        },
        medo_medico_dentista: {
            label: '335. O Escudo do Pequeno Explorador (Coragem em Consultas e Exames)',
            defaultMetaphor: 'Ir ao médico ou dentista é como levar a nave espacial para uma revisão rápida: os instrumentos curiosos só querem garantir que o seu corpinho continue forte, rápido e saudável.',
            defaultQuestion: 'Qual superpoder imaginário ou mãozinha segurada deixa você mais corajoso na cadeira do consultório?',
            challengeAct: 'apertou os dedos com força pensando no estetoscópio gelado ou na luz forte do exame marcado.',
            breathCue: 'soprou devagar imaginando um escudo dourado e amigável protegendo o peito e descansou confiantemente.'
        },
        perder_jogo_esportividade: {
            label: '336. A Moeda dos Dois Lados (Perder no Jogo Sem Rasgar o Tabuleiro)',
            defaultMetaphor: 'Em todo jogo divertido existe a alegria de vencer e a oportunidade secreta de aprender um truque novo quando se perde; quem sabe apertar a mão depois da partida já ganhou o troféu da grandeza.',
            defaultQuestion: 'O que torna uma brincadeira gostosa de verdade mesmo quando o placar não fica do nosso lado?',
            challengeAct: 'cruzou os braços emburrado e quis empurrar as peças quando o dado não caiu no número esperado.',
            breathCue: 'soltou a tensão das mãos, lembrou que amanhã há outra rodada e deitou com o coração leve.'
        },
        luto_simbolico_brinquedo: {
            label: '337. O Baú das Lembranças Quentinhas (Perda de Brinquedo ou Bichinho)',
            defaultMetaphor: 'Quando algo ou um bichinho querido parte ou se perde, o amor que vivemos juntos não desaparece no vento: ele se transforma em uma fotografia dourada guardada para sempre dentro do peito.',
            defaultQuestion: 'Qual lembrança engraçada ou carinhosa você gostaria de guardar para sempre no seu baú dourado?',
            challengeAct: 'olhou para o cantinho vazio da prateleira sentindo uma saudade quieta apertar a garganta.',
            breathCue: 'deixou uma lágrima mansa ser acolhida num abraço comprido, agradeceu pelos momentos bons e descansou.'
        },
        reescrita_pesadelos_irt: {
            label: '338. O Pincel Mágico dos Sonhos (Reescrever Pesadelos com Final Seguro)',
            defaultMetaphor: 'Você é o pintor-chefe da sua própria noite: se um sonho começar meio assustador ou cinzento, você pode pegar o pincel dourado, transformar o monstro num cachorrinho atrapalhado e mudar o final da história.',
            defaultQuestion: 'Se você pudesse pintar um ajudante mágico para aparecer nos seus sonhos hoje, quem ou o que seria?',
            challengeAct: 'acordou assustado na noite anterior por causa de uma sombra estranha que apareceu no sonho.',
            breathCue: 'desenhou no ar o novo final luminoso com o pincel imaginário, sorriu aliviado e voltou ao sono manso.'
        },
        limites_corporais_dizer_nao: {
            label: '339. O Jardim Com Portão Gentil (Saber Dizer "Não Quero" e Limites)',
            defaultMetaphor: 'Seu corpo é um jardim especial só seu, com um portãozinho de madeira firme: você decide quando quer dar abraços, cócegas ou espaço, e todo adulto que ama você respeita o seu "agora não".',
            defaultQuestion: 'Como você se sente seguro sabendo que a sua voz dizendo "pare" ou "não quero" sempre tem valor?',
            challengeAct: 'ficou sem jeito de pedir para parar uma brincadeira agitada que já estava cansando o corpo.',
            breathCue: 'sentiu os pés firmes no chão, treinou dizer "agora quero pausa" com voz serena e relaxou.'
        },
        pausa_coruja_controle_inibitorio: {
            label: '340. A Pausa da Coruja Sabida (Pensar Um Segundo Antes de Agir)',
            defaultMetaphor: 'Antes de pular de um galho para o outro no escuro, a coruja gira a cabecinha por um segundo, olha onde vai pisar e só então abre as asas; esse segundinho mágico evita quase todos os tombos.',
            defaultQuestion: 'Qual palavra secreta podemos usar quando precisamos dar aquela espiadinha de coruja antes de agir?',
            challengeAct: 'correu para pegar o copo na ponta da mesa sem olhar e quase derrubou tudo no susto.',
            breathCue: 'piscou devagar como uma coruja tranquila, soltou os ombros e sentiu calma inteligente no corpo.'
        },
        enurese_sem_vergonha: {
            label: '341. O Sinalzinho que Ainda Está Aprendendo (Acolhimento Sem Vergonha)',
            defaultMetaphor: 'Enquanto dormimos fundo, o cérebro e a bexiga treinam juntos como dois músicos aprendendo uma música nova: se alguma noite escapar uma gotinha, ninguém fica bravo porque aprender leva tempo.',
            defaultQuestion: 'Como é gostoso saber que você é amado exatamente igual em todas as noites, secas ou molhadas?',
            challengeAct: 'olhou para o lençol com medo de desapontar os adultos quando acordou no meio da madrugada.',
            breathCue: 'recebeu um sorriso acolhedor, vestiu o pijama seco e voltou a dormir sem nenhuma vergonha.'
        },
        autonomia_quarto_proprio: {
            label: '342. O Farol Pequenininho no Quarto (Dormir no Próprio Quarto com Paz)',
            defaultMetaphor: 'Dormir na própria caminha não significa estar longe nem esquecido: a casa inteira é um único barco navegando na noite, e os quartos ficam ligados pelo mesmo corredor seguro.',
            defaultQuestion: 'Qual bichinho de pelúcia ou luzinha suave deixa a sua caminha parecida com uma cabana aconchegante?',
            challengeAct: 'segurou a mão do adulto na porta do quarto desejando que a noite não separasse os colos.',
            breathCue: 'sentiu o cheirinho do travesseiro, ouviu os passos tranquilos ali perto e fechou os olhos confiante.'
        },
        espera_filas_restaurante: {
            label: '343. O Jogo Secreto do Detetive Calmo (Esperar em Filas e Lugares Públicos)',
            defaultMetaphor: 'Esperar numa fila ou mesa não precisa ser um tédio parado: o detetive calmo usa os olhos de águia para contar cores azuis, inventar histórias sobre nuvens e brincar em silêncio com os próprios dedos.',
            defaultQuestion: 'Qual brincadeira silenciosa de detetive você quer testar da próxima vez que precisarmos esperar um pouco?',
            challengeAct: 'balançou a cadeira impaciente achando que a comida nunca ia chegar no restaurante.',
            breathCue: 'descansou as mãos sobre as coxas, inspirou fundo sentindo paciência crescer e relaxou para o sono.'
        },
        culpa_apos_briga_reparacao: {
            label: '344. A Cola Dourada dos Abraços (Reparação Depois de Brigar)',
            defaultMetaphor: 'No Japão antigo, quando uma xícara rachava, os artistas colavam com pó de ouro para deixá-la ainda mais especial; pedir desculpas sinceras e oferecer um gesto gentil é a cola dourada da amizade.',
            defaultQuestion: 'Que gesto pequenininho ou palavra carinhosa ajuda a consertar o coração depois de uma discussão?',
            challengeAct: 'ficou olhando para o teto arrependido de ter gritado com o amigo durante a brincadeira da tarde.',
            breathCue: 'perdoou a si mesmo sabendo que amanhã pode pedir desculpas com coragem e adormeceu em paz.'
        },
        vergonha_errar_publico: {
            label: '345. O Ensaio do Passarinho Cantor (Coragem Para Falar Sem Perfeição)',
            defaultMetaphor: 'Nenhum sabiá já nasce cantando a melodia perfeita na primeira manhã: ele erra uma nota aqui, desafina ali, e a floresta inteira aplaude só por ele ter tido a coragem de abrir o bico.',
            defaultQuestion: 'Qual coisinha legal você quer contar ou perguntar mesmo se a voz sair um pouquinho tímida?',
            challengeAct: 'escondeu o rosto atrás da mochila quando tropeçou numa palavra durante a apresentação.',
            breathCue: 'soltou o queixo tenso, lembrou que errar faz parte de todo aprendizado e sorriu leve no escuro.'
        },
        mudanca_escola_cidade: {
            label: '346. A Árvore Que Viaja No Vaso Firme (Mudanças de Casa ou Escola)',
            defaultMetaphor: 'Quando uma plantinha muda para um jardim novo, ela leva consigo suas próprias raízes, suas memórias boas e todo o sol que já guardou; logo as folhas encontram novos ventos amigos para dançar.',
            defaultQuestion: 'O que há de mais gostoso para descobrir num lugar novo mantendo as lembranças queridas no coração?',
            challengeAct: 'olhou para as caixas empilhadas no canto sentindo saudade antecipada do pátio antigo.',
            breathCue: 'tocou o próprio coração sentindo as raízes firmes por dentro e entregou o cansaço ao travesseiro.'
        },
        ansiedade_domingo_noite: {
            label: '347. O Mapa Manso da Semana (Acalmar a Cabeça no Domingo à Noite)',
            defaultMetaphor: 'Você não precisa carregar a semana inteira de segunda a sexta nas costas hoje à noite: cada dia chega numa caixinha fechada de cada vez, e agora a única missão do corpo é descansar.',
            defaultQuestion: 'Qual momento divertido da semana que começa amanhã deixa o seu coração quentinho desde já?',
            challengeAct: 'começou a pensar em todas as lições, horários e mochilas da semana inteira na hora de apagar o abajur.',
            breathCue: 'guardou cada dia futuro numa prateleira imaginária até amanhã cedo e deixou o corpo afundar macio.'
        },
        tiques_descanso_muscular: {
            label: '348. As Molinhas Que Soltam o Ar (Tiques e Tensão Muscular Sem Cobrança)',
            defaultMetaphor: 'Às vezes, quando o cérebro juntou muita energia elétrica no dia, os ombros ou olhinhos piscam como molinhas tentando soltar vapor; relaxar cada parte devagarinho como gelatina ajuda tudo a aquietar sem briga.',
            defaultQuestion: 'Qual parte do corpo fica mais gostosa quando a gente aperta bem forte por três segundos e depois solta mole?',
            challengeAct: 'ficou incomodado tentando segurar um movimento repetitivo no pescoço antes de dormir.',
            breathCue: 'encolheu os ombros até as orelhas e soltou bem devagar como neve derretendo ao sol, descansando livre.'
        },
        ciume_trabalho_pais: {
            label: '349. O Farol e o Porto Seguro (Saudade Quando os Pais Trabalham)',
            defaultMetaphor: 'Mesmo quando os adultos precisam cuidar do trabalho durante algumas horas do dia, o pensamento carinhoso deles é como um farol aceso que nunca esquece o caminho de volta para o abraço da noite.',
            defaultQuestion: 'Qual ritual curtinho de cinco minutos juntos vale por mil horas de carinho no fim do dia?',
            challengeAct: 'puxou a barra da camisa na hora da saída desejando que o relógio não chamasse para o trabalho.',
            breathCue: 'sentiu o abraço presente deste instante bem inteiro, aqueceu o peito e dormiu protegido.'
        },
        nao_ser_escolhido_brincadeira: {
            label: '350. O Diamante Que Não Muda de Brilho (Quando Não É Escolhido no Grupo)',
            defaultMetaphor: 'Se uma brincadeira já estava fechada ou alguém esqueceu de chamar você hoje, o seu valor não encolhe nem um milímetro: um diamante continua brilhando inteiro mesmo quando fica no bolso por um minuto.',
            defaultQuestion: 'Quem são as pessoas ou amigos que sempre enxergam o seu brilho bonito e verdadeiro?',
            challengeAct: 'sentou quietinho no banco do parquinho vendo os colegas correrem em outra roda sem chamá-lo.',
            breathCue: 'respirou fundo sentindo o próprio valor intacto dentro do peito e descansou com dignidade serena.'
        },
        mariposa_visitante_quarto: {
            label: '351. A Mariposa da Janela e os Visitantes da Noite (Susto Noturno com Bichinhos)',
            defaultMetaphor: 'Quando uma mariposa ou besourinho aparece perto do abajur, ele só veio atraído pela luz achando que era uma estrelinha; ao apagar a lâmpada perto da janela aberta, ele segue feliz de volta para as árvores.',
            defaultQuestion: 'Qual caminho de luz tranquila ajuda os visitantes alados da floresta a voltarem para o jardim?',
            challengeAct: 'deu um pulo assustado na cama ao ver uma mariposinha pequenina perto da lâmpada.',
            breathCue: 'viu o adulto conduzir o bichinho para fora com calma, sentiu o quarto seguro e adormeceu tranquilo.'
        },
        resistencia_cortar_unhas_cabelo: {
            label: '352. A Poda Carinhosa do Pequeno Bonsai (Cortar Unhas ou Cabelo)',
            defaultMetaphor: 'Assim como o jardineiro apara apenas as pontinhas secas da árvore para ela crescer ainda mais leve e bonita sem sentir dor nenhuma, cortar as unhas ou o cabelo renova o corpo mantendo tudo protegido.',
            defaultQuestion: 'O que ajuda o tempo a passar rapidinho enquanto cuidamos das unhas ou do cabelo?',
            challengeAct: 'encolheu as mãozinhas com receio do barulhinho metálico da tesourinha.',
            breathCue: 'contou os dedos cantando baixinho, percebeu que não doeu nada e soltou o corpo leve na cama.'
        },
        exaustao_pos_escola: {
            label: '353. O Pouso Silencioso da Tarde (Descompressão Após a Escola)',
            defaultMetaphor: 'Depois de passar horas prestando atenção, seguindo regras e segurando o fôlego na escola, até o passarinho mais valente precisa de vinte minutos em silêncio num galho sossegado antes de qualquer outra tarefa.',
            defaultQuestion: 'O que mais ajuda sua cabeça a esfriar quando você chega em casa cansado da escola?',
            challengeAct: 'jogou a mochila no chão irritado porque ainda precisava lidar com perguntas logo ao chegar.',
            breathCue: 'lembrou que o corpo tem direito à pausa tranquila, alongou as costas devagar e descansou sereno.'
        },
        despedida_chupeta_naninha: {
            label: '354. A Medalha de Crescimento Gentil (Despedida de Objetos de Bebê)',
            defaultMetaphor: 'Quando os sapatinhos antigos ficam apertados, a gente não joga fora com raiva — a gente agradece por todos os passos que eles ajudaram a dar e abre espaço para sapatos novos de aventuras maiores.',
            defaultQuestion: 'Que conquista incrível de criança crescida você já consegue fazer sozinho e dá muito orgulho?',
            challengeAct: 'sentiu vontade de voltar para o objeto antigo na hora de pegar no sono por puro costume.',
            breathCue: 'agradeceu baixinho à etapa que passou, abraçou o travesseiro macio e dormiu crescido e amado.'
        },
        medo_agua_rosto_banho: {
            label: '355. A Cortina Transparente da Cachoeira (Água no Rosto Sem Susto)',
            defaultMetaphor: 'Quando a água morna escorrega pela testa com os olhos bem fechados e uma toalhinha seca por perto, ela faz apenas uma cortina rápida de cristal que logo passa e deixa tudo cheiroso e fresquinho.',
            defaultQuestion: 'Qual posição de astronauta olhando para as estrelas no teto ajuda você na hora de lavar o cabelo?',
            challengeAct: 'prendeu a respiração assustado achando que a espuma do xampu ia encostar nos olhos.',
            breathCue: 'inclinou a cabeça tranquilo olhando para o céu imaginário, soltou o ar devagar e descansou em paz.'
        },
        falar_verdade_sem_medo: {
            label: '356. A Ponte Limpa da Confiança (Falar a Verdade Mesmo Com Receio)',
            defaultMetaphor: 'Esconder um erro é como andar com uma pedrinha escondida na meia que machuca o tempo todo; contar a verdade com coragem tira a pedra na hora, porque aqui em casa erro tem conserto e nunca tira o amor.',
            defaultQuestion: 'Como o peito fica mais leve na mesma hora quando a gente confia e conta o que aconteceu?',
            challengeAct: 'ficou com o estômago embrulhado tentando decidir se contava sobre o objeto quebrado sem querer.',
            breathCue: 'respirou fundo escolhendo a coragem da verdade, sentiu o colo acolhedor e dormiu de consciência leve.'
        },
        flexibilidade_regras_justica: {
            label: '357. O Bambu Que Balança Sem Quebrar (Flexibilidade Com Regras)',
            defaultMetaphor: 'O galho duro demais quebra quando o vento muda de direção; já o bambu flexível entende que às vezes uma regra muda por um motivo bom e continua firme por dentro mesmo se inclinando um pouquinho.',
            defaultQuestion: 'Quando uma regra precisou mudar de última hora, que surpresa boa ou solução criativa apareceu?',
            challengeAct: 'ficou travado repetindo "mas ontem não era assim!" quando o combinado do passeio precisou mudar pela chuva.',
            breathCue: 'imaginou o corpo macio como um bambu na brisa calma, aceitou o plano B e adormeceu tranquilo.'
        },
        despertar_suave_sem_mau_humor: {
            label: '358. O Sol Que Nasce Sem Pressa (Preparar Um Amanhecer Mais Calmo)',
            defaultMetaphor: 'Mesmo o sol mais brilhante do universo não acende de repente com um susto: ele começa devagarinho com uma fita cor-de-rosa no horizonte, espreguiça nas nuvens e só depois ilumina a manhã inteira.',
            defaultQuestion: 'Qual música, cheirinho ou espreguiçada gostosa deixaria o seu despertar de amanhã muito mais tranquilo?',
            challengeAct: 'lembrou que às vezes acorda rabugento antes de o corpo terminar de acordar por completo.',
            breathCue: 'combinou com o travesseiro de espreguiçar três vezes antes de levantar amanhã e fechou os olhos sorrindo.'
        },
        ancora_madrugada_seguranca: {
            label: '359. A Âncora Quentinha da Madrugada (Quando Acorda No Meio da Noite)',
            defaultMetaphor: 'Se os olhos abrirem no meio da madrugada enquanto tudo está quieto, o quarto continua exatamente no mesmo lugar seguro: basta sentir o peso gostoso do cobertor e ouvir a própria respiração lenta até voltar ao sonho.',
            defaultQuestion: 'Qual pensamento macio e quentinho é o melhor travesseiro se você acordar rapidinho de madrugada?',
            challengeAct: 'pensou se ficaria assustado caso acordasse antes do sol nascer e visse tudo escuro.',
            breathCue: 'sentiu as quatro pontas firmes da cama protegida, suspirou bem longo e confiou no descanso inteiro.'
        },
        autocompaixao_dia_dificil: {
            label: '360. A Folha Nova do Amanhecer (Autocompaixão Após Um Dia Difícil)',
            defaultMetaphor: 'Mesmo que hoje tenha tido tropeços, lágrimas ou momentos complicados, a noite fecha esse caderno com um beijo gentil; amanhã nasce uma folha branquinha novinha para você tentar de novo sem nenhum peso antigo.',
            defaultQuestion: 'Que palavrinha carinhosa de amigo você gostaria de dizer para si mesmo antes de dormir hoje?',
            challengeAct: 'ficou se culpando por ter perdido a paciência mais cedo mesmo tendo tentado o seu melhor.',
            breathCue: 'colocou as duas mãos sobre o coração com ternura, perdoou o dia inteiro e dormiu profundamente amado.'
        },
        frio_barriga_apresentacao: {
            label: '361. As Borboletas Ensaiadas da Barriga (Ansiedade Pré-Apresentação Escolar)',
            defaultMetaphor: 'Sentir borboletas na barriga antes de mostrar algo importante na escola não significa fraqueza; é apenas o corpinho aquecendo as asas para voar com entusiasmo e cuidado.',
            defaultQuestion: 'Que mensagem gentil a gente pode dizer para as borboletinhas da barriga descansarem hoje à noite?',
            challengeAct: 'pensou na roda de apresentação da escola de amanhã e sentiu a barriguinha fazer cócegas inquietas na hora de deitar.',
            breathCue: 'pousou a mão morna na barriga, contou quatro tempos calmos e convidou cada borboletinha a dormir em paz.'
        },
        medo_errar_leitura_alta: {
            label: '362. O Passarinho Aprendendo a Cantar (Medo de Errar na Leitura em Voz Alta)',
            defaultMetaphor: 'Nenhum sabiá nasce cantando a melodia inteira sem gaguejar uma notinha; cada sílaba lida devagar, mesmo tropeçando um pouco, deixa o caminho da voz mais firme e bonito.',
            defaultQuestion: 'Qual história ou palavrinha nova você gostou de descobrir esta semana sem nenhuma pressa?',
            challengeAct: 'ficou com receio de tropeçar numa palavra comprida quando fosse ler em voz alta diante dos colegas.',
            breathCue: 'soltou o maxilar bem macio, suspirou devagar e lembrou que aprender é caminhar um passinho por vez.'
        },
        mudanca_casa_quarto: {
            label: '363. O Caracol Que Leva o Calor Por Dentro (Mudança de Casa ou Quarto Novo)',
            defaultMetaphor: 'As paredes e a janela podem até mudar de lugar, mas o cheiro do abraço, a voz de boa-noite e os sonhos bonitos viajam dentro do nosso coração para qualquer casa nova.',
            defaultQuestion: 'Qual cantinho ou objeto especial do quarto faz você se sentir imediatamente em casa?',
            challengeAct: 'olhou para os móveis em posição diferente e estranhou o silêncio do ambiente novo na hora de apagar a luz.',
            breathCue: 'sentiu a maciez conhecida do próprio travesseiro, puxou o ar calmo e percebeu o mesmo colo seguro ali ao lado.'
        },
        frustracao_derrota_jogo: {
            label: '364. O Tabuleiro Que Ensina Sem Morder (Frustração ao Perder no Jogo ou Esporte)',
            defaultMetaphor: 'Perder uma partida nunca diminui o brilho de quem jogou: o jogo é só uma ponte divertida para brincar junto, e cada rodada difícil treina o coração para ficar ainda mais sábio.',
            defaultQuestion: 'Qual foi o lance mais divertido da brincadeira de hoje, mesmo antes de saber quem ganhou?',
            challengeAct: 'sentiu as bochechas esquentarem e vontade de empurrar as peças quando o placar virou contra o seu time.',
            breathCue: 'abriu as mãozinhas bem devagar soltando a tensão dos dedos, respirou fundo e acolheu o descanso sem briga.'
        },
        transicao_domingo_segunda_b: {
            label: '365. A Ponte Suave Para a Semana (Transição do Domingo Para a Segunda-Feira)',
            defaultMetaphor: 'O domingo não termina de repente num precipício; ele estende uma ponte de algodão macio até a segunda-feira para o corpo descansar fundo antes de começar novas descobertas.',
            defaultQuestion: 'Qual coisa gostosa espera por você durante a semana que está chegando devagar?',
            challengeAct: 'sentiu um aperto chato ao lembrar que o fim de semana estava acabando e o despertador tocaria cedo.',
            breathCue: 'agradeceu pelas risadas do fim de semana, esticou as perninhas na cama e entregou a noite ao repouso.'
        },
        sensibilidade_etiquetas_texturas: {
            label: '366. A Nuvem Macia da Pele (Desconforto Sensorial com Etiquetas e Texturas)',
            defaultMetaphor: 'Algumas peles têm anteninhas muito sensíveis que notam até um fiozinho fora do lugar; escolher tecidos macios e tirar etiquetas que pinicam é cuidar do próprio corpo com respeito.',
            defaultQuestion: 'Qual tecido, pijama ou cobertor deixa a sua pele mais feliz e protegida na hora de dormir?',
            challengeAct: 'ficou incomodado se revirando na cama por causa de uma costura áspera que parecia arranhar as costas.',
            breathCue: 'sentiu o tecido lisinho e fresco abraçando os ombros, suspirou aliviado e deixou a pele descansar em paz.'
        },
        coragem_dormir_proprio_quarto: {
            label: '367. O Guardião do Quarto Encantado (Segurança Para Dormir no Próprio Quarto)',
            defaultMetaphor: 'Mesmo quando cada pessoa descansa em sua própria caminha, a casa inteira é um único abraço grande guardado por paredes amigas, e a porta entreaberta deixa passar todo o carinho.',
            defaultQuestion: 'Qual pensamento dourado acompanha você como um bichinho guardião quando a luz do quarto fica baixinha?',
            challengeAct: 'chamou duas vezes antes de fechar os olhos porque queria ter certeza de que havia alguém bem pertinho no corredor.',
            breathCue: 'ouviu os passos calmos na casa segura, segurou a pontinha do cobertor e afundou no travesseiro sereno.'
        },
        ciume_atencao_pet_amigo: {
            label: '368. A Árvore Com Galhos Para Todos (Ciúmes da Atenção com Pet ou Colega)',
            defaultMetaphor: 'Quando a gente faz carinho no cachorrinho ou conversa com um amigo, o lugar especial que você tem no coração não diminui nem um grãozinho de areia; ele é exclusivo e tem o seu nome.',
            defaultQuestion: 'Que jeitinho único só nós dois temos de rir ou conversar antes da hora do sono?',
            challengeAct: 'fez biquinho silencioso ao ver o carinho e a risada divididos com o bichinho de estimação na sala.',
            breathCue: 'recebeu um abraço demorado só seu, sentiu o peito aquecer e dormiu com a certeza do amor inteiro.'
        },
        alivio_pedir_desculpas_dignidade: {
            label: '369. A Borracha Dourada da Coragem (Alívio ao Pedir Desculpas com Dignidade)',
            defaultMetaphor: 'Pedir desculpas de verdade não deixa ninguém pequeno; pelo contrário, é o gesto dos gigantes gentis que consertam uma ponte quebrada para poderem atravessar juntos de novo.',
            defaultQuestion: 'Como o coração fica quentinho e leve depois que a gente conversa e faz as pazes com sinceridade?',
            challengeAct: 'ficou com o orgulho travado na garganta depois de responder ríspido sem querer durante a tarde.',
            breathCue: 'soltou o nó da garganta num suspiro fundo, sentiu paz por querer fazer melhor amanhã e descansou tranquilo.'
        },
        pensamentos_carrossel_noite: {
            label: '370. Estacionando o Carrossel da Mente (Pensamentos Acelerados Antes de Dormir)',
            defaultMetaphor: 'À noite, as ideias gostam de rodar num carrossel colorido cheio de perguntas e planos; basta agradecer ao motorista do parque, desligar as luzinhas aos poucos e deixar cada cavalinho dormir.',
            defaultQuestion: 'Qual pensamento curioso de hoje a gente pode guardar na caixinha da manhã para pensar só depois do sol nascer?',
            challengeAct: 'sentia a cabeça cheia de perguntas sobre dinossauros, escola e brincadeiras bem quando era hora de fechar os olhos.',
            breathCue: 'imaginou cada ideia pousando numa nuvem estacionada lá fora, bocejou bem comprido e desligou o carrossel.'
        },
        medo_barulho_fogos_sirenes: {
            label: '371. O Escudo Macio dos Ouvidos (Sustinho com Barulhos Altos e Súbitos)',
            defaultMetaphor: 'Sons fortes que vêm de longe fazem o sistema de alarme do corpo pular para proteger a gente; quando o adulto abraça e confirma que aqui dentro está seguro, o alarme volta a dormir tranquilo.',
            defaultQuestion: 'Qual som baixinho da casa ou da respiração acalma seus ouvidos depois de qualquer barulho alto?',
            challengeAct: 'encolheu as orelhas com o coração batendo depressa após ouvir um barulho súbito na rua.',
            breathCue: 'ouviu a voz mansa ao pé do ouvido confirmando que tudo estava calmo, soltou os ombros e adormeceu protegido.'
        },
        paciencia_fila_viagem_longa: {
            label: '372. O Trem das Pequenas Descobertas (Paciência na Fila ou Viagem Longa)',
            defaultMetaphor: 'Quando o trajeto demora mais do que a vontade queria, olhar pela janela contando nuvens e cores transforma a espera num jardim de pequenas histórias que passam sem a gente notar.',
            defaultQuestion: 'Qual brincadeira de imaginação silenciosa faz o tempo passar gostoso quando precisamos esperar?',
            challengeAct: 'balançava as pernas inquieto perguntando de cinco em cinco minutos quanto faltava para chegar.',
            breathCue: 'apoiou a cabeça no encosto macio, contou cinco respirações lentas e deixou o corpo viajar sossegado no sonho.'
        },
        medo_altura_brinquedo: {
            label: '373. Os Pés Que Conversam Com o Chão (Medo de Altura no Escorregador ou Brinquedo)',
            defaultMetaphor: 'Sentir respeito pela altura é a sabedoria natural do corpo pedindo cuidado; ninguém precisa pular do galho mais alto hoje, pois cada passinho firme perto do chão já constrói confiança.',
            defaultQuestion: 'Em que altura ou brincadeira você se sente corajoso, seguro e dono dos próprios passos?',
            challengeAct: 'olhou lá de cima da escadinha do escorregador e preferiu descer devagar enquanto outros colegas corriam rápido.',
            breathCue: 'validou o próprio ritmo com respeito, sentiu os pés bem firmes no colchão seguro e descansou sem cobrança.'
        },
        alegria_compartilhada_amigo_vence: {
            label: '374. A Fogueira Que Aquece Todo Mundo (Alegria Quando o Amigo Conquista Algo)',
            defaultMetaphor: 'A alegria de um amigo é como uma fogueira quentinha no acampamento: quando alguém acende uma conquista bonita, a luz ilumina o rosto de quem comemora junto sem tirar nada de ninguém.',
            defaultQuestion: 'Quem é uma pessoa querida que merece um sorriso seu amanhã quando conseguir algo legal?',
            challengeAct: 'sentiu uma pontinha de comparação quando o colega ganhou um elogio especial primeiro na atividade.',
            breathCue: 'sorriu reconhecendo as próprias qualidades únicas também, encheu o peito de generosidade e dormiu em paz.'
        },
        desapego_magoas_antes_sono: {
            label: '375. O Barquinho de Folha Que Leva o Peso (Desapego de Mágoas Antes do Sono)',
            defaultMetaphor: 'Antes de dormir, nenhuma criança precisa carregar pedrinhas de tristeza ou chateação dentro do pijama; a gente coloca cada aborrecimento num barquinho de folha e deixa o riacho manso levar para longe.',
            defaultQuestion: 'Que chateação pequenina de hoje você quer soltar no barquinho de folha para dormir bem levinho?',
            challengeAct: 'ainda lembrava de uma palavra atravessada que ouviu durante o recreio e sentia o peito um pouco amassado.',
            breathCue: 'imaginou o barquinho sumindo na curva calma da água sob o luar, sentiu o peito levinho e adormeceu sereno.'
        },
        pesadelo_espanta_nuvens: {
            label: '376. O Guarda-Chuva de Estrelas (Acolhimento Pós-Pesadelo Noturno)',
            defaultMetaphor: 'Um sonho assustador é igual a uma nuvem de vento passageira na janela da noite: ele parece bem grande por alguns segundos, mas basta acender a lanterninha da voz querida para a nuvem virar algodão manso.',
            defaultQuestion: 'Qual imagem bem quentinha e segura você quer convidar para ficar de vigia nos seus sonhos hoje?',
            challengeAct: 'acordou com o coração batendo rápido depois de um sonho confuso e ficou com receio de fechar os olhos novamente.',
            breathCue: 'sentiu o abraço firme e morno no escuro, puxou o ar pelo nariz bem devagar e percebeu que o quarto inteiro estava em paz.'
        },
        despedida_chupeta_gentil: {
            label: '377. A Caixa dos Tesouros de Crescimento (Despedida Gentil da Chupeta ou Mamadeira)',
            defaultMetaphor: 'Crescer não significa perder o carinho; é igual às árvores que trocam as folhinhas de bebê por galhos fortes novos enquanto as raízes continuam recebendo exatamente a mesma água amorosa.',
            defaultQuestion: 'O que você já consegue fazer com as suas mãozinhas e boca crescida que deixa você orgulhoso?',
            challengeAct: 'sentiu falta do conforto antigo na hora de deitar e olhou para o travesseiro procurando algo familiar.',
            breathCue: 'abraçou o bichinho macio contra o peito, inspirou devagar e descobriu que o próprio sopro também acalma por dentro.'
        },
        troca_dente_leite: {
            label: '378. A Janelinha do Sorriso Novo (Coragem na Troca do Dentinho de Leite)',
            defaultMetaphor: 'Quando um dentinho de leite começa a balançar, ele está apenas abrindo a janelinha da casa para o dente grande e forte de gente crescida chegar no lugar certo.',
            defaultQuestion: 'Que coisa gostosa o seu sorriso novo vai adorar morder ou rir quando crescer firme?',
            challengeAct: 'ficou incomodado sentindo o dentinho mexer na gengiva e teve medo de doer na hora de dormir.',
            breathCue: 'relaxou a boquinha e a língua sem apertar os dentes, respirou tranquilo e confiou na sabedoria do próprio corpo.'
        },
        adaptacao_oculos_novos_b: {
            label: '379. As Janelas de Cristal Para o Mundo (Adaptação a Óculos Novos)',
            defaultMetaphor: 'Os óculos são como duas pequenas lunetas mágicas de explorador: eles não mudam quem você é, apenas ajudam seus olhos curiosos a enxergar cada detalhe bonito das estrelas e das folhas.',
            defaultQuestion: 'Qual foi a coisa mais nítida e bonita que você reparou hoje quando olhou com calma ao redor?',
            challengeAct: 'achou estranho o peso novo no nariz e ficou tímido imaginando o que os colegas diriam na sala.',
            breathCue: 'descansou os olhinhos fechados no travesseiro macio, soltou a testa e sorriu para todas as descobertas do dia.'
        },
        restricao_alimentar_festa: {
            label: '380. O Escudo Dourado do Corpo Sábio (Cuidado com Alergia ou Restrição Alimentar)',
            defaultMetaphor: 'Cuidar do que entra no corpo não é castigo nem falta de sorte; é usar um escudo inteligente de herói que escolhe só os combustíveis que fazem a barriga e a pele ficarem alegres e fortes.',
            defaultQuestion: 'Qual comidinha gostosa e segura faz o seu corpo se sentir cheio de energia e bem-estar?',
            challengeAct: 'olhou para os docinhos diferentes na festa e sentiu uma pontinha de vontade de comer igual a todo mundo.',
            breathCue: 'sentiu respeito pelo próprio corpo especial, respirou fundo sem revolta e agradeceu pelas escolhas que protegem sua saúde.'
        },
        timidez_visitas_casa: {
            label: '381. O Tatu-Bola Que Escolhe Quando Abrir (Timidez Com Visitas em Casa)',
            defaultMetaphor: 'Nenhuma criança precisa dar abraço ou falar alto antes de sentir o coração aquecido; igual ao tatu-bola gentil, cada um tem o direito de observar devagar até o corpo se sentir seguro.',
            defaultQuestion: 'Qual jeitinho calmo de cumprimentar faz você se sentir confortável quando chega gente nova?',
            challengeAct: 'se escondeu atrás das pernas do adulto quando a campainha tocou e todos olharam ao mesmo tempo.',
            breathCue: 'respeitou o próprio tempo silencioso, soltou os ombros sob o cobertor e lembrou que tem direito ao seu espaço.'
        },
        apresentacao_teatro_escola: {
            label: '382. As Borboletas Amigas na Barriga (Nervosismo Antes de Apresentação Escolar)',
            defaultMetaphor: 'Aquele friozinho mexendo na barriga antes de falar na frente da turma não é sinal de perigo; são só borboletas animadas avisando que você se importa com o que vai contar.',
            defaultQuestion: 'Que palavrinha calma você pode dizer para as suas borboletas antes de começar uma novidade?',
            challengeAct: 'pensou em esquecer a fala no palco ou na roda da escola e quis se esconder debaixo da mesa.',
            breathCue: 'pôs a mão quentinha sobre a barriga para acalmar as borboletas, soprou comprido e sentiu confiança mansa.'
        },
        enurese_sem_vergonha_b: {
            label: '383. A Represa Que Ainda Está Aprendendo (Cuidado Gentil Com Escape Noturno)',
            defaultMetaphor: 'Durante o sono profundo, o cérebro e a bexiga ainda treinam conversar por telefone à noite; um lençol molhado nunca é culpa nem defeito, é só um treino que melhora devagarinho.',
            defaultQuestion: 'Você sabe que o nosso carinho por você é exatamente o mesmo em qualquer manhã, com sol ou chuva?',
            challengeAct: 'ficou envergonhado ao lembrar de um acidente noturno anterior e teve receio de pegar no sono pesado.',
            breathCue: 'soltou a preocupação da barriguinha, sentiu-se acolhido sem nenhum julgamento e adormeceu tranquilo.'
        },
        mudanca_escola_professora: {
            label: '384. O Jardim Com Terra Nova (Adaptação a Nova Escola ou Professora)',
            defaultMetaphor: 'Trocar de sala ou de escola assusta no primeiro dia porque ainda não conhecemos os caminhos; mas logo as raízes curiosas encontram novos amigos e novas histórias bonitas para brotar.',
            defaultQuestion: 'Qual cantinho novo ou pessoa gentil você gostaria de conhecer melhor com calma esta semana?',
            challengeAct: 'sentiu saudade da antiga professora e achou difícil entender o jeito novo da rotina escolar.',
            breathCue: 'inspirou fundo acolhendo a saudade boa do passado e deixou o peito aberto para o novo dia que virá.'
        },
        reconciliacao_apos_briga: {
            label: '385. A Costura Invisível da Amizade (Fazer as Pazes Após Briga com Amigo)',
            defaultMetaphor: 'Até os melhores amigos do mundo às vezes esbarram nos galhos e ficam emburrados; quando a raiva esfria, conversar com verdade costura a amizade ainda mais forte do que antes.',
            defaultQuestion: 'Como é gostoso voltar a brincar junto depois que a nuvem da briga passa e o sol volta?',
            challengeAct: 'foi dormir lembrando de uma discussão boba com o amigo e achou que nunca mais brincariam juntos.',
            breathCue: 'amoleceu as mãos fechadas, soprou fora a teimosia e abriu espaço no coração para o reencontro.'
        },
        desligar_telas_noite: {
            label: '386. Desligando o Sol de Bolso (Transição Calma ao Guardar Telas à Noite)',
            defaultMetaphor: 'As telas brilhantes imitam o sol do meio-dia e enganam os olhos dizendo que ainda é hora de correr; guardar o aparelho no berço dele avisa ao cérebro que pode acender as estrelas do sono.',
            defaultQuestion: 'Que brincadeira ou história calminha no quarto substitui gostoso o brilho da tela antes de dormir?',
            challengeAct: 'protestou quando o vídeo terminou e queria assistir só mais um desenho infinito antes de escovar os dentes.',
            breathCue: 'descansou os olhinhos longe da luz forte, piscou devagar e sentiu o aconchego real da voz ao vivo.'
        },
        autoestima_crescimento_corpo: {
            label: '387. Cada Árvore no Seu Ritmo (Autoestima Corporal & Ritmo de Crescimento)',
            defaultMetaphor: 'Na floresta existem ipês altos, pitangueiras baixinhas e bambus fininhos; nenhuma árvore olha para a vizinha querendo copiar a casca, porque cada uma tem a beleza exata da sua própria história.',
            defaultQuestion: 'Qual coisa especial o seu corpo faz muito bem hoje — correr, abraçar, desenhar ou gargalhar?',
            challengeAct: 'se comparou com outra criança maior ou mais rápida e ficou se achando pequeno demais.',
            breathCue: 'abraçou os próprios joelhos com gratidão pelo seu corpo vivo, respirou fundo e dormiu orgulhoso de quem é.'
        },
        medo_trovao_chuva_b: {
            label: '388. O Tambor das Nuvens Altas (Acolhimento em Noite de Chuva e Trovão)',
            defaultMetaphor: 'O trovão é só o barulho grave do vento dançando lá no alto entre as nuvens pesadas que regam as plantas; aqui dentro das paredes firmes e do telhado seco nada pode nos alcançar.',
            defaultQuestion: 'Como é gostoso ouvir a chuva caindo lá fora enquanto a gente está quentinho embaixo do cobertor?',
            challengeAct: 'arregalou os olhos e encolheu os ombros cada vez que um clarão iluminou a cortina do quarto.',
            breathCue: 'sentiu o teto seguro acima e o colchão firme abaixo, soltou o ar bem devagar e confiou no abrigo da casa.'
        },
        curiosidade_limites_seguros_b: {
            label: '389. A Cerca Amiga da Exploração (Curiosidade Viva Com Limites Seguros)',
            defaultMetaphor: 'Os combinados e limites não servem para prender a alegria; eles são como o corrimão da ponte na montanha, que deixa você olhar a paisagem linda sem perigo de escorregar.',
            defaultQuestion: 'Qual combinado da nossa casa ajuda todo mundo a brincar com liberdade e segurança ao mesmo tempo?',
            challengeAct: 'ficou bravo quando ouviu um "não" protetor na hora de mexer em algo alto ou perigoso.',
            breathCue: 'entendeu que o limite vem do cuidado amoroso, relaxou a testa e descansou sabendo que alguém cuida de você.'
        },
        segredos_bons_desconfortaveis: {
            label: '390. A Porta Aberta da Confiança (Diferenciar Surpresas Boas de Segredos Que Pesam)',
            defaultMetaphor: 'Surpresa boa de aniversário faz cócegas alegres no coração; mas qualquer segredo que dê nó na barriga, medo ou vergonha nunca deve ficar trancado — contar para um adulto seguro traz alívio na hora.',
            defaultQuestion: 'Você lembra que sempre pode contar absolutamente qualquer coisa aqui no colo sem medo de bronca?',
            challengeAct: 'guardou uma dúvida desconfortável o dia inteiro sem saber se podia perguntar antes de dormir.',
            breathCue: 'sentiu que a voz acolhedora é um porto seguro sem portas fechadas, suspirou aliviado e dormiu protegido.'
        },
        espera_aniversario_data: {
            label: '391. O Calendário das Folhinhas Douradas (Ansiedade Alegre por Dia Especial)',
            defaultMetaphor: 'Esperar uma data especial é como observar um bolo assando no forno cheiroso: cada dia vivido com calma antes da festa já faz parte do sabor bonito da espera.',
            defaultQuestion: 'Qual pedacinho bom do dia de hoje merece ser lembrado antes mesmo do grande dia chegar?',
            challengeAct: 'contava os minutos sem parar perguntando quantos sonos ainda faltavam até o passeio esperado.',
            breathCue: 'sorriu para a expectativa gostosa, soltou os pés na cama e descobriu que dormir faz a manhã chegar mais depressa.'
        },
        objeto_transicional_perdido: {
            label: '392. O Abraço Que Mora Dentro (Quando o Paninho ou Ursinho Precisa Lavar ou Sumiu)',
            defaultMetaphor: 'O bichinho favorito ou paninho macio é um ótimo ajudante de calma, mas a mágica verdadeira do aconchego não está costurada no tecido — ela mora no cheiro do amor e na sua própria respiração.',
            defaultQuestion: 'Se você fechar os olhos e abraçar o próprio peito, consegue lembrar do jeitinho fofo do seu conforto?',
            challengeAct: 'choramingou procurando o objeto de dormir que ficou secando no varal depois de lavado.',
            breathCue: 'deixou o travesseiro fresquinho cuidar da cabeça, puxou o ar calmo e adormeceu embalado pela voz serena.'
        },
        irmao_mais_velho_cuidado: {
            label: '393. O Galho Maior Que Também Precisa de Orvalho (Acolhendo o Irmão Mais Velho)',
            defaultMetaphor: 'Mesmo quem já cresceu um pouco mais e ajuda os menores continua sendo criança com direito a colo, descanso e carinho inteirinho só para si antes de dormir.',
            defaultQuestion: 'O que faz você se sentir cuidado e mimado de um jeito só seu aqui em casa?',
            challengeAct: 'tentou segurar o cansaço o dia todo para parecer "grande" demais e não pedir ajuda.',
            breathCue: 'desmontou a armadura de gente grande no travesseiro, recebeu um cafuné demorado e descansou como criança amada.'
        },
        retorno_dia_superestimulante: {
            label: '394. O Pote de Glitter Assentando (Desaceleração Após Festa, Parque ou Viagem)',
            defaultMetaphor: 'Depois de um dia cheio de cores, músicas e risadas, a cabeça fica igual a um potinho de glitter agitado; ficar quietinho no escuro faz cada brilho colorido pousar manso no fundo da água.',
            defaultQuestion: 'Qual foi o momento mais brilhante desse dia animado que você quer guardar numa caixinha de sonhos?',
            challengeAct: 'mesmo exausto fisicamente, falava sem parar e rolava na cama relembrando cada brincadeira da festa.',
            breathCue: 'imaginou os floquinhos dourados descendo bem devagarinho até o fundo do pote, fechou os olhos e silenciou.'
        },
        gratidao_somatica_corpo: {
            label: '395. Obrigado, Pés e Mãos Cansados (Gratidão Somática no Relaxamento Noturno)',
            defaultMetaphor: 'Durante todo o dia, os pezinhos carregaram aventuras, as mãozinhas construíram mundos e os olhinhos descobriram histórias; agora cada parte do corpo merece ouvir um "obrigado" e ganhar férias até amanhã.',
            defaultQuestion: 'Qual parte do seu corpinho trabalhou bastante hoje e merece descansar bem fofa primeiro?',
            challengeAct: 'sentia o corpo ainda alerta e meio tenso nas panturrilhas e nos dedinhos antes de apagar a luz.',
            breathCue: 'deu boa-noite primeiro aos dedos dos pés, depois aos joelhos, à barriga e aos ombros, derretendo no colchão.'
        },
        medo_separacao_passeio_pais: {
            label: '396. O Farol Que Sempre Volta Para Casa (Confiança Quando os Pais Saem à Noite)',
            defaultMetaphor: 'Quando os adultos saem por algumas horinhas, o cuidado não vai embora nem por um segundo: fica em boas mãos perto de você enquanto a ponte de volta já está marcada no relógio.',
            defaultQuestion: 'Quem cuida de você com carinho e qual brincadeira tranquila combina com essa noite segura?',
            challengeAct: 'segurou a barra da camisa na porta com os olhos marejados achando que a despedida demoraria demais.',
            breathCue: 'olhou para o relógio simples da confiança, respirou fundo sabendo que sempre voltam e descansou tranquilo.'
        },
        erro_acidente_derrubar: {
            label: '397. O Copo Que Ensina a Olhar (Acolhimento Sem Culpa Ao Derrubar ou Quebrar Algo)',
            defaultMetaphor: 'Mãozinhas que estão aprendendo a segurar o mundo às vezes deixam cair água ou quebram um copo sem querer; o líquido se seca com um pano, mas o respeito e o carinho continuam intactos.',
            defaultQuestion: 'Como a gente pode resolver juntos e com calma quando acontece um acidente sem querer?',
            challengeAct: 'ficou paralisado e assustado depois de esbarrar na mesa e derramar o suco na hora do jantar.',
            breathCue: 'ouviu a voz tranquila dizendo que tudo bem aprender, soltou o susto do peito e dormiu em paz.'
        },
        persistencia_bicicleta_habilidade: {
            label: '398. As Rodinhas Que Treinam o Equilíbrio (Persistência ao Aprender Nova Habilidade)',
            defaultMetaphor: 'Ninguém nasce sabendo equilibrar na bicicleta, amarrar o tênis ou nadar; cada tombimho leve só conta para o cérebro qual movimento ajustar na próxima tentativa.',
            defaultQuestion: 'Qual coisa que antes parecia difícil você hoje já faz quase sem pensar?',
            challengeAct: 'ficou desanimado após tentar três vezes e quase desistiu de treinar o movimento novo.',
            breathCue: 'lembrou que enquanto dormimos o cérebro organiza e aprende tudo em segredo, sorriu e fechou os olhos.'
        },
        empatia_colega_diferente: {
            label: '399. O Jardim de Flores Diferentes (Empatia e Respeito às Diferenças Entre Colegas)',
            defaultMetaphor: 'Um jardim onde todas as flores fossem idênticas não teria metade da magia; aprender que colegas pensam, falam ou sentem de jeitos próprios deixa a vida mais rica e gentil.',
            defaultQuestion: 'Que jeito diferente e legal algum amiguinho tem de brincar ou enxergar as coisas?',
            challengeAct: 'ficou confuso sem saber como incluir um colega mais quieto ou sensível durante a roda da escola.',
            breathCue: 'sentiu o coração largo e curioso pela bondade, respirou macio e adormeceu com ternura pelo mundo.'
        },
        ancora_amanha_gentil: {
            label: '400. A Semente do Amanhã Gentil (Encerramento Integrativo de Segurança e Esperança)',
            defaultMetaphor: 'A noite inteira é uma oficina silenciosa de cura e crescimento: enquanto você descansa sem precisar fazer nenhum esforço, o sol já prepara cores novas para um amanhã mais leve e amigo.',
            defaultQuestion: 'Qual pequena coisa boa você quer acordar sentindo quando a luz da manhã entrar pela janela?',
            challengeAct: 'queria ter certeza de que o dia seguinte seria melhor antes de entregar o cansaço ao sono.',
            breathCue: 'pôs as duas mãos sobre o coração batendo calminho, agradeceu pelo dia vivido e mergulhou num sono profundo.'
        },
        semaforo_corpo_cansado: {
            label: '401. O Semáforo do Corpo Cansado (Reconhecer Sinais de Sono vs Teimosia em Ficar Acordado)',
            defaultMetaphor: 'Quando as pálpebras piscam devagar e os bocejos chegam sem avisar, o corpo está acendendo uma luzinha dourada avisando que a bateria precisa carregar na tomada macia do sono.',
            defaultQuestion: 'Qual parte do seu corpo avisa primeiro quando já está na hora de descansar?',
            challengeAct: 'tentava segurar os olhos abertos mesmo bocejando três vezes seguidas porque não queria perder nada do dia.',
            breathCue: 'deixou os olhinhos fecharem como cortinas de veludo e sentiu o corpo inteiro agradecer pelo descanso.'
        },
        mala_pedrinhas_porta: {
            label: '402. A Mala de Pedrinhas que Fica na Porta (Deixar Preocupações Escolares Fora do Quarto)',
            defaultMetaphor: 'Os deveres, recados e desafios do dia são como pedrinhas numa mochila: na hora de dormir, a gente deixa a mochila descansando do lado de fora do quarto para entrar bem levinho na cama.',
            defaultQuestion: 'Que pedrinha de preocupação você quer deixar guardadinha lá fora até amanhã de manhã?',
            challengeAct: 'ficava repassando na cabeça o que tinha de fazer na escola no dia seguinte e sentia a mente pesada no travesseiro.',
            breathCue: 'imaginou abrindo a mão e soltando cada pedrinha na varanda da noite até a cabeça ficar fresca e vazia.'
        },
        regador_paciencia_irmao: {
            label: '403. O Regador de Paciência (Quando o Irmão Pequeno Atrapalha a Brincadeira)',
            defaultMetaphor: 'Quem é menorzinho ainda está aprendendo como o mundo funciona, igual a uma plantinha que cresce torta antes de ganhar tutor; a firmeza gentil protege seus brinquedos sem precisar gritar.',
            defaultQuestion: 'Como a gente pode guardar um brinquedo especial num lugar seguro antes da brincadeira começar?',
            challengeAct: 'sentiu o rosto esquentar de raiva quando o irmãozinho derrubou sua torre bem na última peça.',
            breathCue: 'soprou o ar quente para fora pela boca como um dragão manso e pediu ajuda com voz calma e firme.'
        },
        colete_gravidade_proprioceptiva: {
            label: '404. O Colete Macio da Gravidade (Regulação Sensorial Proprioceptiva Para Crianças Agitadas)',
            defaultMetaphor: 'Quando as pernas e os braços parecem molas que não param de pular, um abraço firme ou um cobertor pesadinho avisa o cérebro que o corpo inteiro já chegou em terra segura.',
            defaultQuestion: 'Você prefere hoje um abraço de urso bem apertadinho ou o cobertor cobrindo até os ombros?',
            challengeAct: 'mexia os pés sem parar na cama mesmo querendo dormir porque a energia do dia ainda zumbia nos músculos.',
            breathCue: 'pressionou as costas bem fundo no colchão como se derretesse na areia morna e sentiu as pernas pesarem em paz.'
        },
        ponte_tres_degraus: {
            label: '405. A Ponte dos Três Degraus (Quebrando Tarefas Difíceis em Pequenos Passos)',
            defaultMetaphor: 'Ninguém atravessa um rio largo num salto só; quando uma tarefa parece gigante, basta construir três pedrinhas pequenas e pisar em uma de cada vez.',
            defaultQuestion: 'Qual é o menor passinho possível que resolve metade de um problema grande?',
            challengeAct: 'olhou para o quarto bagunçado ou para o caderno cheio e travou achando que nunca conseguiria terminar.',
            breathCue: 'respirou tranquilo sabendo que amanhã só precisa dar o primeiro passinho de cada vez.'
        },
        diario_invisivel_coisas_boas: {
            label: '406. O Diário Invisível das Coisas Boas (Combate ao Viés Negativo do Fim do Dia)',
            defaultMetaphor: 'A nossa mente às vezes usa uma lupa gigante para um único tropeço e esquece dez sorrisos do mesmo dia; antes de dormir, a gente passa a lanterninha pelos momentos bons que ficaram escondidos.',
            defaultQuestion: 'Qual foi uma coisa pequenina de hoje que fez você sorrir ou se sentir bem?',
            challengeAct: 'só conseguia lembrar da única bronca ou chateação que aconteceu à tarde e achou que o dia inteiro tinha sido ruim.',
            breathCue: 'guardou três lembranças quentinhas no peito como vagalumes mansos e deixou o sono chegar devagar.'
        },
        nuvem_sem_trovao: {
            label: '407. A Nuvem que Passou Sem Trovão (Segurança Frente a Vozes Altas de Adultos)',
            defaultMetaphor: 'Às vezes os adultos falam com voz mais forte ou séria quando estão cansados, como nuvens cinzentas passageiras, mas o amor que cuida e protege você nunca muda de lugar.',
            defaultQuestion: 'O que faz você se sentir bem seguro e protegido aqui no seu cantinho?',
            challengeAct: 'ficou com o coração apertadinho lembrando de uma conversa séria que ouviu mais cedo e teve medo de ter culpa.',
            breathCue: 'sentiu o carinho firme no cabelo, soltou os ombros e percebeu que os adultos resolvem coisas de adultos.'
        },
        escudo_algodao_recreio: {
            label: '408. O Escudo de Algodão do Recreio (Proteção Emocional Frente a Brincadeiras Sem Graça)',
            defaultMetaphor: 'Palavras bobas de outros colegas são como gotinhas de chuva batendo numa capa de chuva macia: elas escorregam pelo lado de fora e não têm permissão para entrar no seu coração.',
            defaultQuestion: 'Que coisa verdadeira e bonita você sabe sobre si mesmo que ninguém pode apagar?',
            challengeAct: 'lembrou de uma risadinha ou apelido chato no pátio da escola e ficou quietinho antes de dormir.',
            breathCue: 'envolveu o coração num escudo de algodão dourado, inspirou fundo e devolveu a calma ao peito.'
        },
        relogio_tortuga_sabia: {
            label: '409. O Relógio da Tortuga Sábia (Desaceleração na Transição das Telas Para o Banho)',
            defaultMetaphor: 'Os desenhos e jogos correm rápido como cachoeiras; para o cérebro dormir bem, ele precisa de uma prainha mansa de água morna onde tudo acontece na velocidade de uma tartaruga tranquila.',
            defaultQuestion: 'O que ajuda a sua mente a sair do modo turbo e entrar no modo devagarzinho?',
            challengeAct: 'ficou irritado na hora de desligar a tela porque as imagens rápidas ainda piscavam agitadas dentro dos olhos.',
            breathCue: 'piscou bem devagar três vezes no escurinho suave e sentiu a mente acalmar como água parada.'
        },
        ninho_folhas_mornas: {
            label: '410. O Ninho de Folhas Mornas (Acolhimento em Noites de Gripe, Febre ou Mal-Estar)',
            defaultMetaphor: 'Quando o corpo fica quentinho ou cansado por causa de uma gripe, os soldadinhos invisíveis da saúde trabalham em dobro; dormir quietinho é dar ferramentas mágicas para eles vencerem rápido.',
            defaultQuestion: 'Qual cuidado quentinho deixa o seu corpo mais confortável agora nesta cama?',
            challengeAct: 'sentia o nariz entupido e o corpo molinho, ficando impaciente por não poder brincar como nos outros dias.',
            breathCue: 'respirou o ar suave devagarinho, aconchegou-se nas cobertas e confiou na força silenciosa do próprio corpo.'
        },
        bussola_ainda_nao: {
            label: '411. A Bússola do "Ainda Não" (Mentalidade de Crescimento em Leitura e Cálculo)',
            defaultMetaphor: 'Existe uma palavrinha mágica que muda qualquer frase difícil: em vez de dizer "eu não consigo", a bússola aponta para "eu ainda não consigo, mas meu cérebro está treinando caminhos novos".',
            defaultQuestion: 'O que você está treinando esta semana que logo vai parecer bem mais fácil?',
            challengeAct: 'ficou triste errando uma conta ou palavra nova na tarefa e achou que nunca iria aprender igual aos colegas.',
            breathCue: 'sorriu aliviado ao lembrar que todo cérebro cresce um pouquinho a cada noite bem dormida.'
        },
        vento_sementes_novas: {
            label: '412. O Vento que Traz Sementes Novas (Adaptação a Novo Professor, Turma ou Escola)',
            defaultMetaphor: 'Mudar de sala, de professora ou de escola dá um friozinho natural na barriga, como uma árvore jovem conhecendo um jardim maior onde novas raízes e amizades bonitas vão nascer.',
            defaultQuestion: 'Qual curiosidade legal você tem sobre o lugar ou as pessoas novas que vai conhecer?',
            challengeAct: 'sentiu saudade da turma antiga e ficou preocupado pensando se alguém iria convidá-lo para brincar.',
            breathCue: 'pôs a mão no peito, inspirou coragem mansa e lembrou que gentileza abre portas em qualquer lugar.'
        },
        cofre_segredos_gentis: {
            label: '413. O Cofre de Segredos Gentis (Diferença Entre Surpresa Boa e Segredo Que Precisa Contar)',
            defaultMetaphor: 'Surpresas de aniversário deixam o coração feliz e têm hora para acabar; mas qualquer segredo que dê medo, tristeza ou desconforto nunca deve ficar trancado e sempre pode ser contado aos pais.',
            defaultQuestion: 'Você sabe que pode contar qualquer coisa para mim a qualquer hora, sem nunca ter medo?',
            challengeAct: 'ficou pensando num assunto confuso que não sabia se devia guardar ou conversar com alguém de confiança.',
            breathCue: 'sentiu o alívio imenso de saber que existe um porto seguro para conversar sobre tudo.'
        },
        orquestra_cinco_sentidos: {
            label: '414. A Orquestra dos Cinco Sentidos (Atenção Plena Corporal Antes de Adormecer)',
            defaultMetaphor: 'Antes da noite começar, cada sentido desliga sua luzinha com delicadeza: os olhos descansam das cores, os ouvidos guardam os sons baixinhos, e o tato sente apenas a maciez do lençol.',
            defaultQuestion: 'Qual é o som mais baixinho e calmo que você consegue escutar agora no quarto quieto?',
            challengeAct: 'tinha mil pensamentos voando ao mesmo tempo como passarinhos agitados dentro da cabeça.',
            breathCue: 'escutou a própria respiração entrando e saindo como uma música baixinha até tudo ficar sereno.'
        },
        barquinho_espera_mare: {
            label: '415. O Barquinho que Espera a Maré Subir (Tolerância à Demora em Filas e Viagens)',
            defaultMetaphor: 'Um barquinho sábio não fica empurrando a água com pressa quando a maré está baixa; ele aproveita o tempo quieto no porto para observar peixinhos, nuvens e inventar histórias.',
            defaultQuestion: 'Que brincadeira silenciosa de imaginação a gente pode usar na próxima vez que precisar esperar?',
            challengeAct: 'ficou muito impaciente durante uma espera longa mais cedo e sentiu as pernas formigarem de tédio.',
            breathCue: 'relaxou os braços ao lado do corpo e deixou o tempo fluir manso como água de riacho.'
        },
        lanterna_proximo_passo: {
            label: '416. A Lanterna que Ilumina Só o Próximo Passo (Redução da Ansiedade Antecipatória)',
            defaultMetaphor: 'Quando a gente tenta resolver a semana inteira antes de dormir, a cabeça cansa à toa; a lanterna da noite só precisa iluminar o travesseiro de hoje, e o amanhã cuida de si mesmo quando clarear.',
            defaultQuestion: 'Qual é a única coisa que precisamos fazer agora neste exato minuto? Só descansar.',
            challengeAct: 'fazia dezenas de perguntas sobre o que iria acontecer nos próximos dias sem conseguir aquietar a mente.',
            breathCue: 'desligou as perguntas da noite com um sopro calmo e entregou os pensamentos para as estrelas.'
        },
        rio_contorna_pedra: {
            label: '417. O Rio que Contorna a Pedra Grande (Flexibilidade Cognitiva Quando Planos Mudam)',
            defaultMetaphor: 'Quando uma pedra grande cai na frente de um rio, a água não fica parada reclamando: ela curva com elegância para o lado e descobre um caminho novo e bonito até o mar.',
            defaultQuestion: 'Quando chove no dia do parque, que plano legal de dentro de casa pode substituir a brincadeira?',
            challengeAct: 'chorou bastante quando um passeio combinado precisou mudar de horário por causa de um imprevisto.',
            breathCue: 'soltou a tensão dos ombros como água corrente macia e descobriu que planos flexíveis também trazem alegria.'
        },
        passarinho_testa_asas: {
            label: '418. O Passarinho que Testa as Asas no Ninho (Autonomia Para Dormir na Própria Cama)',
            defaultMetaphor: 'Dormir na própria caminha é como ter um ninho só seu no mesmo galho grande da casa: os pais estão bem pertinho no quarto ao lado, mas suas asinhas crescem fortes no seu próprio espaço.',
            defaultQuestion: 'O que deixa a sua caminha com jeitinho de ninho mais gostoso e protegido?',
            challengeAct: 'queria correr para a cama dos pais assim que a luz foi apagada e sentiu receio de ficar sozinho no colchão.',
            breathCue: 'abraçou o travesseiro macio sentindo a presença amorosa por perto e dormiu tranquilo no próprio ninho.'
        },
        concha_som_mar: {
            label: '419. A Concha que Guarda o Som do Mar (Autorregulação Auditiva em Ambientes Barulhentos)',
            defaultMetaphor: 'Dentro de você mora uma conchinha invisível cheia do som calmo do oceano: mesmo quando o mundo lá fora faz barulho demais, basta fechar os olhos e respirar fundo para ouvir a maré mansa por dentro.',
            defaultQuestion: 'Como fica o barulho dentro da sua cabeça quando você tampa os ouvidos de leve e ouve sua respiração?',
            challengeAct: 'ficou atordoado e irritado depois de um lugar cheio de música alta, vozes e muita correria.',
            breathCue: 'sentiu o silêncio morno voltar aos ouvidos e ao coração enquanto respirava em câmera lenta.'
        },
        arvore_solta_folhas: {
            label: '420. A Árvore que Solta Folhas Secas (Desapego Gentil de Brinquedos Antigos)',
            defaultMetaphor: 'Quando uma árvore deixa cair folhas que já cumpriram sua missão, ela abre espaço nos galhos para brotos verdinhos novos e também pode alegrar outra criança que nunca teve aquele brinquedo.',
            defaultQuestion: 'Qual brinquedo que você não usa mais poderia fazer o coração de outra criança brilhar?',
            challengeAct: 'teve dificuldade de se despedir de objetos quebrados ou roupinhas pequenas que já não serviam mais.',
            breathCue: 'agradeceu pelas brincadeiras vividas e sentiu o coração espaçoso para novas descobertas.'
        },
        pote_mel_devagar: {
            label: '421. O Pote de Mel que Escorre Devagar (Controle da Impulsividade Verbal)',
            defaultMetaphor: 'Palavras faladas correndo demais às vezes saem tropeçando; quando a gente deixa a ideia escorrer devagar como fio de mel dourado, todo mundo escuta com atenção e carinho.',
            defaultQuestion: 'Como a gente pode segurar uma ideia boa na mãozinha fechada até chegar a nossa vez de falar?',
            challengeAct: 'acabou interrompendo os colegas e os adultos várias vezes hoje porque tinha medo de esquecer o que queria dizer.',
            breathCue: 'relaxou a boquinha e a língua, respirou pelo nariz e deixou todas as palavras descansarem até amanhã.'
        },
        toca_tatu_bola: {
            label: '422. A Toca Quentinha do Tatu-Bola (Respeito aos Próprios Limites Quando Precisa de Espaço)',
            defaultMetaphor: 'Até o tatu-bola mais simpático da mata às vezes se enrola um pouquinho na própria casca para recarregar as energias; pedir um tempinho quieto não é falta de amor, é cuidado sábio consigo.',
            defaultQuestion: 'Qual sinal gentil você pode combinar para avisar quando precisa de cinco minutinhos em silêncio?',
            challengeAct: 'explodiu chorando no fim da tarde porque tentou agradar todo mundo mesmo estando exausto de conversar.',
            breathCue: 'enrolou-se gostoso no lençol macio como um tatu-bola protegido e deixou o cansaço derreter.'
        },
        ceu_muitas_estrelas: {
            label: '423. O Céu que Cabe Muitas Estrelas (Amizade Saudável Sem Ciúmes)',
            defaultMetaphor: 'Quando uma estrela brilha forte perto de outra, ela não rouba a luz de ninguém; no céu grande da amizade existe espaço de sobra para gostar de muitos amigos ao mesmo tempo.',
            defaultQuestion: 'O que torna você um amigo especial que as pessoas adoram ter por perto?',
            challengeAct: 'sentiu uma pontadinha de ciúmes quando seu melhor amigo escolheu outra dupla para brincar no intervalo.',
            breathCue: 'olhou para o céu amplo dentro da imaginação e dormiu sabendo que seu brilho é único e querido.'
        },
        raiz_bebe_escuro: {
            label: '424. A Raiz que Bebe Água no Escuro (Confiança na Própria Capacidade Sem Elogio Imediato)',
            defaultMetaphor: 'Debaixo da terra ninguém vê as raízes trabalhando, e mesmo assim elas crescem fortes todos os dias; fazer o seu melhor vale muito mesmo quando ninguém bate palmas na hora.',
            defaultQuestion: 'Que coisa legal você fez hoje com capricho só porque sabia que era o certo a fazer?',
            challengeAct: 'ficou chateado porque se esforçou muito num desenho ou tarefa e ninguém reparou na hora.',
            breathCue: 'sentiu orgulho quietinho e morno dentro do próprio peito e fechou os olhos em paz.'
        },
        cobertor_nuvens_cerrado: {
            label: '425. O Cobertor de Nuvens do Cerrado (Ritual Somático de Soltura Muscular Completa)',
            defaultMetaphor: 'Uma nuvem bem macia desce devagarinho do céu do Cerrado: primeiro ela acarinha os dedinhos dos pés, depois amolece os joelhos, solta a barriga, derrete os ombros e pousa como pena na testa.',
            defaultQuestion: 'Seus pés e suas mãos já estão bem quentinhos, pesados e descansando como nuvens?',
            challengeAct: 'chegou ao final do dia com o corpinho ainda tenso de tantas corridas, saltos e descobertas.',
            breathCue: 'soltou o último suspiro bem longo e fundo, sentiu todo o corpo afundar no colchão macio e adormeceu sereno.'
        },
        piano_notas_novas: {
            label: '426. O Piano que Testa Notas Novas (Medo de Errar na Frente dos Outros)',
            defaultMetaphor: 'Nenhum músico nasce sabendo a melodia inteira; cada nota escorregada é só o dedo descobrindo onde mora a música bonita que vai soar amanhã.',
            defaultQuestion: 'O que você acha gostoso tentar fazer mesmo quando ainda está aprendendo os primeiros passinhos?',
            challengeAct: 'travou na hora de falar ou mostrar um desenho na frente dos colegas por medo de alguém rir de um errinho.',
            breathCue: 'soltou os ombros, respirou tranquilo e lembrou que aprender é ensaiar com carinho.'
        },
        caracol_casa_carinho: {
            label: '427. O Caracol que Leva o Carinho Junto (Mudança de Casa ou Quarto)',
            defaultMetaphor: 'Paredes novas parecem estranhas na primeira noite, mas tudo que faz um lar — os abraços, a voz da família e os sonhos bonitos — viaja coladinho dentro do coração.',
            defaultQuestion: 'Qual cantinho do seu quarto deixa você mais aconchegado antes de fechar os olhos?',
            challengeAct: 'estranhou o som diferente do teto e das janelas novas e demorou a encontrar o sono.',
            breathCue: 'sentiu o cheirinho conhecido do travesseiro, inspirou fundo e reconheceu o abrigo.'
        },
        ponte_estrelas_saudade: {
            label: '428. A Ponte de Estrelas (Saudade de Quem Viajou)',
            defaultMetaphor: 'Quando alguém querido dorme longe por uns dias, o mesmo céu azul-escuro cobre as duas janelas como uma ponte silenciosa cheia de estrelas acesas.',
            defaultQuestion: 'Que recadinho doce de boa-noite você gostaria de mandar pelo vento para quem você ama?',
            challengeAct: 'sentiu um aperto saudoso na hora de deitar porque faltava o abraço de alguém que estava viajando.',
            breathCue: 'olhou para o teto escuro imaginando a mesma lua brilhando lá longe e sorriu tranquilo.'
        },
        rio_curvas_paciencia: {
            label: '429. O Rio que Faz Curvas Sem Brigar (Impaciência na Fila ou Trânsito)',
            defaultMetaphor: 'O rio inteligente nunca empurra a pedra que está no caminho; ele desliza cantando pela curva macia e, no tempo certo, chega sempre ao mesmo mar.',
            defaultQuestion: 'Qual brincadeira de imaginação ajuda o tempo a passar bem gostoso quando a gente precisa esperar?',
            challengeAct: 'ficou irritado esperando a vez na fila e sentiu vontade de reclamar bem alto.',
            breathCue: 'deixou o pensamento correr manso como água fresca e relaxou as mãozinhas.'
        },
        filtro_sonhos_coruja: {
            label: '430. O Filtro de Sonhos da Coruja Guardiã (Acolhimento Pós-Pesadelo)',
            defaultMetaphor: 'Um sonho assustador é só uma imagem de fumaça que o cérebro misturou sem querer; basta acender o vento suave da respiração para a fumaça ir embora pela janela.',
            defaultQuestion: 'Qual lugar bonito e seguro você quer escolher para passear no seu sonho de agora?',
            challengeAct: 'acordou assustado no meio da madrugada com o coração batendo depressa como tambor.',
            breathCue: 'segurou a mão firme ao lado da cama, soprou devagar três vezes e sentiu o coração desacelerar.'
        },
        semente_perder_jogo: {
            label: '431. A Semente que Cai e Nasce Mais Forte (Aprender a Perder no Jogo)',
            defaultMetaphor: 'Perder uma partida não apaga nada do quanto você é incrível; o jogo acaba no tabuleiro, mas a amizade e a alegria de brincar junto ficam inteirinhas.',
            defaultQuestion: 'O que foi mais divertido na brincadeira de hoje, mesmo antes de saber quem ganhou?',
            challengeAct: 'chorou e quis guardar as peças antes do fim quando percebeu que ia perder o jogo.',
            breathCue: 'respirou fundo contando até quatro, soltou a tensão do peito e deu um abraço apertado.'
        },
        patinhas_algodao_cuidado: {
            label: '432. As Patinhas de Algodão (Cuidar de Animais e Natureza com Gentileza)',
            defaultMetaphor: 'Bichinhos e plantinhas são menores que nós e confiam na suavidade das nossas mãos; tocar com mãos de algodão ensina força e delicadeza ao mesmo tempo.',
            defaultQuestion: 'Como um guardião gentil da natureza trata os bichinhos pequenos que encontra no jardim?',
            challengeAct: 'apertou forte demais sem perceber na hora da empolgação e precisou aprender a dosar o toque.',
            breathCue: 'abriu os dedos bem macios no lençol, sentindo a leveza de uma pena pousando.'
        },
        curativo_luz_desculpa: {
            label: '433. O Curativo de Luz (Vergonha Depois de Pedir Desculpas)',
            defaultMetaphor: 'Pedir desculpas verdadeiras não diminui ninguém; é colocar um curativo de luz num arranhão para ele sarar limpinho e seguir o caminho em paz.',
            defaultQuestion: 'Você sentiu como o coração fica mais leve depois que a gente conversa e faz as pazes?',
            challengeAct: 'ficou escondido de cabeça baixa com vergonha de ter errado mais cedo.',
            breathCue: 'recebeu um beijo sereno na testa e percebeu que todo dia traz um recomeço limpo.'
        },
        tambor_ceu_trovao: {
            label: '434. O Tambor do Céu que Rega as Flores (Medo de Chuva Forte e Trovões)',
            defaultMetaphor: 'O trovão faz barulho grosso lá no alto só porque as nuvens estão dançando e derramando água fresca para matar a sede das árvores lá fora; aqui dentro tudo está seco e seguro.',
            defaultQuestion: 'Como é gostoso ouvir a chuvinha batendo no telhado enquanto a gente está quentinho na cama?',
            challengeAct: 'tapou os ouvidos assustado quando um clarão e um estrondo sacudiram a janela.',
            breathCue: 'cobriu-se até o queixo, ouviu o som da chuva virar música de ninar e relaxou.'
        },
        explorador_sabores: {
            label: '435. O Explorador de Sabores (Curiosidade Sem Medo Diante de Alimentos Novos)',
            defaultMetaphor: 'Provar uma mordidinha minúscula de algo novo é como ser um explorador curioso: a língua só está conhecendo uma cor diferente, sem precisar gostar na primeira vez.',
            defaultQuestion: 'Qual fruta ou comida colorida parece a poção mágica de um herói da floresta?',
            challengeAct: 'fechou a boca bem apertada diante do prato colorido achando que não ia gostar antes mesmo de cheirar.',
            breathCue: 'soltou a mandíbula e os lábios, sorriu baixinho e deixou o corpo descansar leve.'
        },
        colmeia_organizada: {
            label: '436. A Colmeia Organizada Antes do Pôr do Sol (Guardar Brinquedos Sem Choro)',
            defaultMetaphor: 'Cada brinquedo guardado na caixinha é um amiguinho indo dormir na própria caminha; assim amanhã a gente acorda e encontra todo mundo pronto para brincar.',
            defaultQuestion: 'Qual brinquedo vai dormir bem arrumadinho te esperando até amanhã cedo?',
            challengeAct: 'sentiu preguiça pesada quando chegou a hora de encerrar a bagunça gostosa da sala.',
            breathCue: 'respirou fundo vendo o quarto calmo e escuro e sentiu paz na hora de deitar.'
        },
        barquinho_muda_vela: {
            label: '437. O Barquinho de Papel que Muda a Vela (Mudança de Plano de Última Hora)',
            defaultMetaphor: 'Quando a chuva cancela um passeio, o capitão esperto não afunda o barquinho: ele vira a vela para o tapete da sala e inventa uma aventura secreta em casa.',
            defaultQuestion: 'Que plano surpresa legal a gente pode inventar quando algo muda de repente?',
            challengeAct: 'jogou o corpo no chão desapontado porque o passeio planejado precisou ser adiado.',
            breathCue: 'deixou o ar entrar devagar pelo nariz e aceitou o abraço que transforma o plano.'
        },
        escudo_beija_flor: {
            label: '438. O Escudo do Pequeno Beija-Flor (Coragem em Consulta Médica ou Vacina)',
            defaultMetaphor: 'Um beliscãozinho rápido passa em três respirações curtas, mas a proteção invisível que ele deixa no corpo dura meses inteiros como uma armadura brilhante.',
            defaultQuestion: 'Qual pensamento gostoso você pode segurar na mão enquanto respira bem fundo?',
            challengeAct: 'ficou com o coração apertado pensando na consulta e não queria soltar o colo.',
            breathCue: 'contou uma inspiração mansa e três sopros compridos sentindo o corpinho voltar à calma.'
        },
        arvores_altas_bosque: {
            label: '439. As Árvores Altas do Bosque (Orgulho Saudável Sem Diminuir Ninguém)',
            defaultMetaphor: 'O jequitibá gigante não precisa apagar a flor pequena para mostrar sua beleza; comemorar o próprio esforço e torcer pelo amigo faz o bosque inteiro crescer.',
            defaultQuestion: 'O que você conseguiu aprender recentemente que te deixou com o coração quentinho?',
            challengeAct: 'ficou se comparando o tempo todo para provar que era o mais rápido da turma.',
            breathCue: 'soltou a necessidade de competir, agradeceu pelo próprio passo e adormeceu sereno.'
        },
        mensageiro_gentil_corpo: {
            label: '440. O Mensageiro Gentil do Corpo (Ouvir Sinais Internos Antes de Dormir)',
            defaultMetaphor: 'Quando a barriga ou a bexiga manda um recadinho antes de dormir, ela não quer atrapalhar a história; só quer deixar a caminha confortável a noite inteira.',
            defaultQuestion: 'O seu corpo está todo confortável, quentinho e leve para passar a noite inteira tranquilo?',
            challengeAct: 'teimou em não ir ao banheiro porque não queria pausar a história de jeito nenhum.',
            breathCue: 'voltou limpinho e aliviado para debaixo do edredom e fechou os olhos em segundos.'
        },
        album_dourado_ferias: {
            label: '441. O Álbum Dourado de Memórias (Despedida de Férias ou Fim de Semana)',
            defaultMetaphor: 'Os dias felizes não somem quando o domingo acaba; eles viram fotos brilhantes guardadas num álbum secreto dentro da memória que a gente pode visitar quando quiser.',
            defaultQuestion: 'Qual foi o momento mais gostoso dos últimos dias que você quer guardar nesse álbum?',
            challengeAct: 'ficou choroso no domingo à noite sabendo que amanhã voltava a rotina cedo.',
            breathCue: 'guardou a lembrança boa debaixo do travesseiro e deixou o sono restaurar a energia.'
        },
        marcador_pagina_brilhante: {
            label: '442. O Marcador de Página Brilhante (Pausar Brincadeira ou Leitura em Hiperfoco)',
            defaultMetaphor: 'Pausar uma coisa boa não é perder a diversão; é colocar um marcador dourado brilhando na página certa para continuar amanhã exatamente de onde parou.',
            defaultQuestion: 'Onde você vai deixar o seu marcador imaginário hoje para reencontrar sua brincadeira amanhã?',
            challengeAct: 'ficou nervoso quando precisou parar de montar suas peças exatamente no meio da construção.',
            breathCue: 'deu um tchauzinho calmo ao brinquedo na estante e trouxe a atenção para a cama macia.'
        },
        nuvens_mudam_brincadeira: {
            label: '443. As Nuvens que Mudam de Brincadeira (Quando Um Amigo Quer Brincar de Outra Coisa)',
            defaultMetaphor: 'Às vezes um amigo quer correr como vento e nós queremos desenhar como montanha; cada nuvem pode passear num ritmo sem deixar de gostar do céu inteiro.',
            defaultQuestion: 'O que você gosta de brincar sozinho com calma quando os amigos estão em outro ritmo?',
            challengeAct: 'voltou tristinho achando que o colega não gostava mais dele só porque escolheu outro brinquedo.',
            breathCue: 'respirou fundo soltando a dúvida e descansou sabendo que amizades verdadeiras respiram livres.'
        },
        sentinela_corredor: {
            label: '444. A Sentinela Invisível do Corredor (Segurança ao Dormir na Própria Cama)',
            defaultMetaphor: 'Mesmo quando a porta fica encostada, o cuidado dos pais fica acordado como um farol manso bem perto; você nunca está sozinho no silêncio da casa.',
            defaultQuestion: 'O som baixinho da casa respirando à noite te ajuda a sentir que está tudo protegido?',
            challengeAct: 'levantou duas vezes da cama com receio de ficar sozinho quando as luzes da sala apagaram.',
            breathCue: 'abraçou o bichinho de pano, ouviu os passos calmos por perto e entregou-se ao sono.'
        },
        tempo_ipe_orquidea: {
            label: '445. O Tempo do Ipê e da Orquídea (Respeito ao Próprio Ritmo de Aprendizagem)',
            defaultMetaphor: 'O ipê floresce no inverno seco e a orquídea espera a umidade da primavera; nenhuma flor do jardim está atrasada — cada uma abre no seu mês exato.',
            defaultQuestion: 'Em que coisinha você já melhorou bastante comparado a alguns meses atrás?',
            challengeAct: 'ficou desanimado vendo outro colega ler ou amarrar o sapato mais depressa.',
            breathCue: 'sentiu paz no próprio ritmo e descansou sabendo que todo crescimento acontece no tempo certo.'
        },
        ninho_seda_macia: {
            label: '446. O Ninho de Seda Macia (Acolhimento de Sensibilidade Sensorial Tátil)',
            defaultMetaphor: 'Quando a pele sente demais uma costura, etiqueta ou barulho fino, ela só está avisando como um radar muito sensível que precisa de tecidos macios e toque suave.',
            defaultQuestion: 'Qual pijama ou cobertor tem o toque mais gostoso e macio para a sua pele esta noite?',
            challengeAct: 'ficou irritado e inquieto com a costura da meia e a luz forte antes de se acalmar.',
            breathCue: 'ajeitou o lençol bem lisinho sobre as pernas e sentiu a pele relaxar na penumbra.'
        },
        ponte_cristal_verdade: {
            label: '447. A Ponte Transparente de Cristal (Contar a Verdade Sem Medo Quando Quebra Algo)',
            defaultMetaphor: 'Esconder um acidente pesa como carregar pedra no bolso; contar a verdade com carinho constrói uma ponte limpa de confiança onde tudo tem conserto.',
            defaultQuestion: 'Você sabe que os adultos valorizam muito mais a coragem da verdade do que objetos inteiros?',
            challengeAct: 'ficou agitado antes de dormir guardando medo de contar que derrubou algo sem querer.',
            breathCue: 'sentiu o alívio gostoso do perdão e da honestidade e dormiu com o peito bem leve.'
        },
        caixa_musica_mente: {
            label: '448. A Caixa de Música que Desliga Suave (Acalmar Pensamentos Repetitivos à Noite)',
            defaultMetaphor: 'Quando uma musiquinha ou preocupação fica girando na cabeça como carrossel, a gente diminui a velocidade da manivela devagarinho até a última nota virar silêncio.',
            defaultQuestion: 'Seus pensamentos já estão girando bem mais devagar como uma caixa de música no fim?',
            challengeAct: 'virava de um lado para o outro na cama com a cabeça cheia de perguntas e conversas do dia.',
            breathCue: 'acompanhou o ritmo lento da expiração, deixando cada pensamento passar como folha no rio.'
        },
        pote_vagalumes_gratidao: {
            label: '449. O Pote de Vaga-Lumes Bons (Gratidão Pelos Pequenos Gestos do Dia)',
            defaultMetaphor: 'Antes de dormir, a gente recolhe três luzinhas boas do dia — um sorriso, uma comida gostosa, um abraço — e guarda num pote dourado bem perto do coração.',
            defaultQuestion: 'Quais são os três vaga-lumes de coisas boas que você quer guardar do dia de hoje?',
            challengeAct: 'só lembrava da única coisa chata que aconteceu à tarde e esquecia todo o resto bonito.',
            breathCue: 'sorriu ao acender as três luzinhas boas na memória e apagou as luzes do dia em paz.'
        },
        semente_sol_volta: {
            label: '450. A Semente que Sabe que o Sol Volta (Despertar Seguro Para o Novo Dia)',
            defaultMetaphor: 'Nenhuma árvore tem medo de fechar as folhinhas à noite porque ela sabe, bem lá no fundo da terra, que o sol nunca esquece o caminho de voltar pela manhã.',
            defaultQuestion: 'Qual coisa gostosa espera por você amanhã quando o sol pintar a cortina de dourado?',
            challengeAct: 'não queria encerrar o dia com medo de que o amanhã chegasse depressa demais.',
            breathCue: 'entregou o peso do corpo ao colchão fofo, respirou fundo e dormiu protegido até o amanhecer.'
        },
        concha_sensorial_silencio: {
            label: '451. A Concha Sensorial do Silêncio (Sobrecarga de Sons e Luzes)',
            defaultMetaphor: 'Quando o mar lá fora faz barulho demais, a conchinha fecha suas portas nacaradas devagarinho e transforma tudo por dentro em música mansa e escurinho macio.',
            defaultQuestion: 'Como fica gostoso o seu ouvidinho quando o quarto inteiro descansa no silêncio?',
            challengeAct: 'sentiu os barulhos e as luzes do dia entrarem rápido demais pelos sentidos, deixando o corpinho cansado e tenso.',
            breathCue: 'cobriu os olhos suavemente com as mãos mornas e soprou devagar como uma maré baixinha e serena.'
        },
        lupa_hiperfoco_descanso: {
            label: '452. A Lupa Mágica que Descansa na Capa (Transição de Hiperfoco)',
            defaultMetaphor: 'Até a lupa mais curiosa do explorador precisa dormir dentro do estojo de veludo para que seus olhos não cansem e ela continue vendo detalhes incríveis amanhã.',
            defaultQuestion: 'Que detalhe legal do seu assunto favorito você vai guardar no estojo até amanhã?',
            challengeAct: 'estava tão mergulhado no que estava montando ou descobrindo que parecia impossível parar quando a noite chegou.',
            breathCue: 'guardou a atenção como quem fecha um livro bonito com marcador dourado e suspirou tranquilo.'
        },
        farol_apos_pesadelo: {
            label: '453. O Farol Gentil Após o Susto (Despertar Noturno / Pesadelo)',
            defaultMetaphor: 'Um sonho assustador é só uma sombra boba projetada por uma nuvem rápida: basta acender o farol calmo da respiração junto de quem a gente ama para ver que o quarto inteiro está seguro.',
            defaultQuestion: 'Qual abraço ou pensamento quentinho ajuda seu farol a iluminar a calma bem depressa?',
            challengeAct: 'acordou no meio da noite com o coração batendo rápido por causa de um sonho confuso e sombreado.',
            breathCue: 'sentiu a mão segura ao lado, inspirou fundo sentindo o colchão firme e soprou a nuvem cinzenta para bem longe.'
        },
        mochila_raizes_mudanca: {
            label: '454. A Mochila de Raízes (Mudança de Casa, Quarto ou Rotina)',
            defaultMetaphor: 'Mesmo quando uma mudinha ganha um vaso ou jardim novo, tudo o que ela já aprendeu e todo o amor da família viajam juntinhos dentro das suas raízes.',
            defaultQuestion: 'O que neste cantinho novo já tem o cheirinho e o jeito aconchegante da nossa família?',
            challengeAct: 'olhou para as paredes diferentes e sentiu falta dos cantinhos antigos que já conhecia de cor.',
            breathCue: 'abraçou o travesseiro conhecido, respirou devagar sentindo que lar é onde há carinho e relaxou os ombros.'
        },
        estrela_album_saudade: {
            label: '455. A Estrela no Álbum do Coração (Luto de Bichinho ou Despedida)',
            defaultMetaphor: 'Quem foi muito amado nunca some de verdade: vira uma estrela de luz morna morando num álbum secreto do coração, que a gente pode visitar sempre com ternura.',
            defaultQuestion: 'Qual lembrança boa e engraçada faz o seu coração sorrir devagarinho quando lembra dele?',
            challengeAct: 'sentiu um silêncio grande e uma lágrima quentinha ao lembrar de quem não estava mais por perto para brincar.',
            breathCue: 'acolheu a saudade no peito sem pressa, inspirou fundo e soprou um beijo manso para o céu estrelado.'
        },
        pomar_frutos_unicos: {
            label: '456. O Pomar de Frutos Únicos (Comparação com Irmãos ou Colegas)',
            defaultMetaphor: 'A jabuticabeira não tenta dar mangas, e a mangueira não tenta dar pitangas: cada árvore floresce no seu tempo certo e deixa o pomar inteiro mais rico.',
            defaultQuestion: 'Qual talento ou jeitinho único só você tem para oferecer ao mundo?',
            challengeAct: 'olhou para o que outra criança fazia com facilidade e achou que também precisava ser igualzinho.',
            breathCue: 'tocou o próprio peito com orgulho calmo, inspirou devagar e sorriu para o seu próprio ritmo.'
        },
        microfone_sabia_roda: {
            label: '457. O Microfone Interno do Sabiá (Medo de Falar na Escola)',
            defaultMetaphor: 'O sabiá jovem começa cantando baixinho entre as folhas só para os galhos mais próximos, até perceber que sua voz é doce mesmo quando sai pequenininha.',
            defaultQuestion: 'Qual foi uma palavrinha ou ideia legal que você sentiu vontade de compartilhar hoje?',
            challengeAct: 'ficou com a voz presa na garganta na hora da roda de conversa com medo de errar na frente da turma.',
            breathCue: 'soltou a garganta com um suspiro suave e lembrou que sua voz tem valor mesmo quando fala devagarinho.'
        },
        no_aprende_devagar: {
            label: '458. O Nó que Aprende Devagar (Frustração Motora / Escrever / Amarrar)',
            defaultMetaphor: 'Nossos dedos aprendem uma coreografia nova um passinho por dia: cada tentativa que escorrega está apenas ensinando o caminho secreto para os músculos.',
            defaultQuestion: 'O que suas mãozinhas já conseguem fazer hoje que antes parecia bem difícil?',
            challengeAct: 'tentou amarrar ou desenhar direitinho, mas o dedo escorregou e deu vontade de jogar tudo longe.',
            breathCue: 'abriu e fechou as mãos bem devagarinho como estrelas-do-mar, soltando a pressa dos dedinhos.'
        },
        oficina_crescimento_noturno: {
            label: '459. A Oficina Silenciosa de Crescimento (Cansaço Físico & Dores de Crescimento)',
            defaultMetaphor: 'Enquanto os olhos fecham, uma oficina gentil trabalha bem baixinho nos ossos e músculos, esticando devagar o corpinho para caber em novas aventuras.',
            defaultQuestion: 'Onde no seu corpo você sente o quentinho gostoso do descanso chegando agora?',
            challengeAct: 'sentiu as pernas pesadas e cansadas depois de correr, pular e crescer o dia inteiro.',
            breathCue: 'esticou os pés bem compridos no lençol, soltou o ar longo e deixou as pernas derreterem macias.'
        },
        nuvem_tedio_criativo: {
            label: '460. A Folha em Branco do Tédio Bom (Quando Não Há Nada Pronto)',
            defaultMetaphor: 'O tédio é como um céu limpo antes de aparecer uma pipa: parece vazio por fora, mas é justamente ali que a imaginação ganha vento para voar.',
            defaultQuestion: 'Que brincadeira inventada só por você poderia nascer numa tarde quietinha?',
            challengeAct: 'reclamou que não havia nada para fazer e sentiu um formigamento impaciente sem saber onde pousar a atenção.',
            breathCue: 'olhou para o teto escuro com calma, respirou devagar e deixou a mente vagar solta como uma pipa mansa.'
        },
        ampulheta_areia_colorida: {
            label: '461. A Ampulheta de Areia Dourada (Esperar em Filas ou Consultórios)',
            defaultMetaphor: 'Cada grãozinho de areia que cai sem pressa dentro do vidro marca um tempinho que podemos usar para contar cores, respirar fundo e inventar histórias quietas.',
            defaultQuestion: 'Que joguinho silencioso de olhar ou imaginar você pode levar no bolso quando precisar esperar?',
            challengeAct: 'ficou balançando as pernas sem paciência enquanto o relógio parecia andar devagarinho na sala de espera.',
            breathCue: 'acompanhou o ar entrando e saindo como areia fina escorregando mansa e sem pressa.'
        },
        pegadas_porto_cama: {
            label: '462. As Pegadas Leves de Volta ao Porto (Voltar Para a Cama à Noite)',
            defaultMetaphor: 'Um barquinho que sai rapidinho para beber água ou ir ao banheiro sempre sabe o caminho tranquilo de volta ao seu porto quentinho debaixo das cobertas.',
            defaultQuestion: 'O que deixa a sua caminha tão acolhedora feito um porto seguro no meio da noite?',
            challengeAct: 'levantou da cama tarde da noite e depois perdeu o embalo do sono ao olhar para o corredor.',
            breathCue: 'aninhou-se de lado no travesseiro, puxou o ar lento pelo nariz e reencontrou o embalo manso do sono.'
        },
        borracha_gentil_espaco: {
            label: '463. A Borracha Gentil que Abre Espaço (Erro em Tarefa ou Prova)',
            defaultMetaphor: 'Errar uma resposta é só o lápis mostrando onde ainda estamos praticando; a borracha limpa com carinho para deixar espaço limpo para aprender.',
            defaultQuestion: 'O que você descobriu hoje justamente depois de tentar uma segunda vez?',
            challengeAct: 'ficou chateado ao ver uma marca vermelha ou uma conta errada no caderno, achando que não sabia nada.',
            breathCue: 'suspirou fundo deixando a cobrança pesada ir embora e acolheu o próprio esforço com respeito.'
        },
        ponte_duas_maos: {
            label: '464. A Ponte de Duas Mãos (Aprender a Pedir Ajuda)',
            defaultMetaphor: 'Pedir ajuda não significa ser pequeno; até as pontes mais fortes da montanha precisam de dois pilares firmes dando as mãos de um lado e do outro.',
            defaultQuestion: 'Para quem você sabe que pode sempre estender a mão quando algo parecer pesado sozinho?',
            challengeAct: 'tentou carregar tudo sozinho sem contar para ninguém que estava difícil, ficando cansado e emburrado.',
            breathCue: 'relaxou os ombros e percebeu como é seguro e leve dividir o peso com quem cuida da gente.'
        },
        tambor_chuva_abrigo: {
            label: '465. O Tambor da Chuva Lá Fora e o Abrigo Cá Dentro (Trovões e Vento)',
            defaultMetaphor: 'As nuvens pesadas batem seu tambor lá no alto apenas para regar as florestas distantes, enquanto aqui dentro as paredes fortes guardam tudo sequinho e quentinho.',
            defaultQuestion: 'Como o som da chuva batendo lá fora pode virar música de ninar aqui dentro?',
            challengeAct: 'encolheu os ombros quando um trovão grave ecoou pelo céu escuro perto da janela.',
            breathCue: 'ouviu a respiração mais forte e segura dentro do próprio peito, sentindo a casa inteira firme e protegida.'
        },
        balanca_justica_calma: {
            label: '466. A Balança que Respira Antes de Falar (Sentimento de Injustiça)',
            defaultMetaphor: 'Quando algo parece muito injusto, a balança balança de um lado para o outro até tremer; esperar alguns segundos parado faz os pratos ficarem firmes para explicar com clareza.',
            defaultQuestion: 'Quando o coração acalma, como fica mais fácil contar o que realmente aconteceu?',
            challengeAct: 'sentiu o rosto esquentar na hora ao achar que recebeu menos ou foi culpado sem razão.',
            breathCue: 'segurou a resposta por cinco segundos lentos, soltou o ar e sentiu a mente clarear devagar.'
        },
        mala_memorias_quentinhas: {
            label: '467. A Mala de Memórias Quentinhas (Fim de Férias / Despedida de Visita)',
            defaultMetaphor: 'Quando uma pessoa querida vai embora ou um passeio acaba, os sorrisos e abraços ficam dobradinhos numa mala mágica dentro da memória que nunca perde o cheiro bom.',
            defaultQuestion: 'Qual momento divertido desses dias você quer dobrar com mais carinho nessa mala?',
            challengeAct: 'sentiu um aperto triste na porta quando chegou a hora de dar tchau depois de dias tão alegres.',
            breathCue: 'sorriu ao lembrar da última risada compartilhada e respirou fundo guardando aquele calor no peito.'
        },
        vagalume_guardiao_cabeceira: {
            label: '468. O Vaga-Lume Guardião da Cabeceira (Dormir com Luz Suave)',
            defaultMetaphor: 'Uma luzinha bem fraquinha e dourada é como um vaga-lume amigo sentado no galho perto da cama: não espanta o sono, só avisa que está tudo em paz.',
            defaultQuestion: 'Que cor quentinha e baixinha você escolheria para o seu vaga-lume guardião?',
            challengeAct: 'não queria que apagassem a luz forte do quarto com receio de perder os contornos conhecidos.',
            breathCue: 'olhou para a penumbra amornada, piscou devagarinho e deixou as pálpebras pesarem em paz.'
        },
        barquinho_sinal_verde: {
            label: '469. O Barquinho Esperando o Canal Livre (Impulso de Interromper)',
            defaultMetaphor: 'Nossas ideias são barquinhos coloridos: quando outro barquinho já está passando no rio da conversa, o nosso espera na margem calminho até chegar a sua vez de navegar.',
            defaultQuestion: 'Como é gostoso quando todo mundo consegue ouvir direitinho a sua ideia na hora certa?',
            challengeAct: 'sentiu uma ideia pular na ponta da língua e quis falar por cima de todo mundo na mesa.',
            breathCue: 'pousou a mão no joelho para segurar o barquinho na margem por um instante e respirou manso.'
        },
        oficina_recarga_noturna: {
            label: '470. A Bateria Solar das Estrelas (Desligar o Corpo Pós-Brincadeira)',
            defaultMetaphor: 'Assim como a bateria solar guarda energia do dia e depois precisa ficar quietinha à noite para carregar até 100%, dormir fundo é o jeito mais gostoso de encher os poderes de amanhã.',
            defaultQuestion: 'Quantos por cento de calma você acha que sua bateria já está carregando agora?',
            challengeAct: 'queria continuar correndo pela sala mesmo já bocejando e tropeçando de sono.',
            breathCue: 'soltou o corpo pesado no colchão e sentiu cada respiração enchendo a barrinha dourada de descanso.'
        },
        passarinho_observa_galho: {
            label: '471. O Passarinho que Observa Antes de Voar (Timidez no Parquinho)',
            defaultMetaphor: 'Antes de descer para o gramado, o passarinho inteligente olha tudo de cima do galho por alguns minutos. Observar primeiro é um jeito sábio de cuidar de si.',
            defaultQuestion: 'O que você gosta de reparar primeiro quando chega num lugar cheio de gente nova?',
            challengeAct: 'ficou só olhando os brinquedos e outras crianças de longe antes de sentir vontade de chegar perto.',
            breathCue: 'respirou sem se cobrar pressa, respeitando o próprio ritmo de aproximação calma.'
        },
        orvalho_limpa_folha: {
            label: '472. O Orvalho que Lava a Folha (Vergonha de Chorar)',
            defaultMetaphor: 'De manhã cedo, cada folha da floresta recebe gotas de orvalho para limpar a poeira da estrada; chorar quando dói limpa o coração com a mesma delicadeza.',
            defaultQuestion: 'Como o peito fica mais fresquinho e limpo depois que uma lágrima encontra colo?',
            challengeAct: 'tentou engolir o choro com força para ninguém perceber que tinha ficado sentido.',
            breathCue: 'soltou a garganta devagar e recebeu um abraço quentinho que não julga nenhuma lágrima.'
        },
        despedida_brinquedo_quebrado: {
            label: '473. O Agradecimento ao Objeto que Quebrou (Desapego Gentil)',
            defaultMetaphor: 'Quando um brinquedo favorito se quebra sem conserto, a gente pode agradecer pelas brincadeiras que ele trouxe e guardar sua história sem precisar carregar tristeza pesada.',
            defaultQuestion: 'Qual foi a aventura mais legal que esse objeto viveu com você?',
            challengeAct: 'chorou inconsolável vendo a peça quebrada no chão, achando que nada mais teria graça.',
            breathCue: 'suspirou fundo dando um adeus carinhoso e sentindo o coração abrir espaço para novas histórias.'
        },
        gaveta_perguntas_amanha: {
            label: '474. A Gaveta Dourada das Perguntas de Amanhã (Mente Curiosa na Hora de Dormir)',
            defaultMetaphor: 'Quando mil perguntas pulam na cabeça na hora de deitar, a gente escreve ou guarda todas numa gavetinha dourada imaginária para abrir amanhã com o sol.',
            defaultQuestion: 'Qual pergunta curiosa você quer deixar guardadinha na gaveta para conversar no café da manhã?',
            challengeAct: 'não parava de fazer perguntas sobre estrelas, dinossauros e planos só para adiar o momento de fechar os olhos.',
            breathCue: 'trancou a gavetinha com um clique bem suave e deixou a cabeça vazia e macia no travesseiro.'
        },
        pedrinha_lembrete_mesa: {
            label: '475. A Pedrinha-Lembrete na Mesa (Medo de Esquecer Algo Importante)',
            defaultMetaphor: 'Quando deixamos a mochila pronta e uma pedrinha-lembrete combinada para o dia seguinte, o cérebro não precisa ficar de guarda a noite inteira e pode dormir sossegado.',
            defaultQuestion: 'O que já está bem guardado e combinado para você não precisar se preocupar esta noite?',
            challengeAct: 'ficava repetindo na cama o que precisava levar para a escola no outro dia com medo de esquecer.',
            breathCue: 'confiou no combinado já preparado, soltou a testa franzida e descansou em segurança.'
        },
        casinha_pos_festa: {
            label: '476. A Casinha Silenciosa Pós-Festa (Excesso de Estímulo Social)',
            defaultMetaphor: 'Depois de muita música, risadas e balões coloridos, até o animalzinho mais festeiro ama voltar para a sua toca quietinha onde só se ouve o tic-tac calmo da noite.',
            defaultQuestion: 'Qual parte gostosa da festa foi legal, e como é bom agora o silêncio macio do seu quarto?',
            challengeAct: 'voltou agitado demais de um passeio cheio de gente, falando alto e sem conseguir desacelerar.',
            breathCue: 'baixou o tom da voz até virar sussurro e acompanhou a respiração até o corpo pousar na cama.'
        },
        ancora_agua_calma: {
            label: '477. A Âncora Firme na Água Mansa (Quando Outro Amigo Se Zanga)',
            defaultMetaphor: 'Quando o barquinho do amigo balança bravo com ondas de irritação, você não precisa balançar junto: pode soltar sua âncora calma na água funda e esperar a maré baixar.',
            defaultQuestion: 'Como você consegue proteger sua própria calma mesmo quando alguém perto está nervoso?',
            challengeAct: 'quase entrou na briga gritando também só porque um colega respondeu de mau humor.',
            breathCue: 'sentiu os pés firmes no chão como âncora tranquila e soltou o ar bem devagar.'
        },
        caminhada_maos_dadas: {
            label: '478. A Caminhada no Ritmo do Mais Pequeno (Paciência com Irmãos/Avós)',
            defaultMetaphor: 'Quem caminha na frente pode desacelerar o passo para andar junto de quem tem perninhas menores ou cabelos brancos — assim ninguém fica para trás na trilha.',
            defaultQuestion: 'Que coisa bonita a gente só repara quando caminha um pouco mais devagar com quem ama?',
            challengeAct: 'ficou impaciente e reclamando porque alguém da família demorava para calçar o sapato ou caminhar.',
            breathCue: 'soltou a pressa dos ombros e transformou o tempo lento em companhia gostosa.'
        },
        broto_silencioso_orgulho: {
            label: '479. O Broto Discreto que Cresceu (Reconhecer Conquistas Pequenas)',
            defaultMetaphor: 'Nenhuma árvore faz barulho quando solta uma folhinha nova de madrugada, mas é um brotinho de cada vez que constrói uma copa inteira gigante.',
            defaultQuestion: 'Qual pequeno passinho de hoje merece um parabéns bem carinhoso antes de dormir?',
            challengeAct: 'achava que o dia não tinha valido nada porque não fez nada grandioso aos olhos dos outros.',
            breathCue: 'sorriu reconhecendo o próprio cuidado nos pequenos gestos e fechou os olhos em paz.'
        },
        estacao_certa_flor: {
            label: '480. Cada Estação Tem Sua Flor Certa (Aceitar o Próprio Tempo de Crescer)',
            defaultMetaphor: 'O ipê não inveja a primavera da cerejeira nem tenta abrir suas flores fora de hora: ele sabe que ser criança hoje é o solo mais precioso para toda a vida inteira.',
            defaultQuestion: 'O que há de mais gostoso em ter exatamente a sua idade no dia de hoje?',
            challengeAct: 'queria pular etapas e fazer coisas de gente grande antes da hora, ficando frustrado com os limites.',
            breathCue: 'aconchegou-se no colinho ou no lençol macio, respirando fundo a alegria tranquila do agora.'
        },
        abrigo_som_forte: {
            label: '481. As Conchinhas Protetoras do Silêncio (Hipersensibilidade Sonora & TEA)',
            defaultMetaphor: 'Quando o mundo lá fora faz barulho demais para os ouvidos sensíveis, fechar os olhos como uma conchinha do mar transforma o excesso de som em silêncio azul e macio por dentro.',
            defaultQuestion: 'Qual som baixinho da nossa casa ajuda seus ouvidos a descansarem gostoso agora?',
            challengeAct: 'tapou as orelhas apertado quando o liquidificador, a sirene ou a gritaria do recreio pareceram altos demais.',
            breathCue: 'sentiu as mãozinhas quentes cobrindo de leve os ouvidos e soltou o ar num sussurro bem suave até tudo acalmar.'
        },
        pincel_traco_livre: {
            label: '482. A Nuvem Que Nunca Usa Régua (Perfeccionismo & Medo de Borrar)',
            defaultMetaphor: 'Nenhuma nuvem no céu pede régua nem borracha para ficar perfeita: cada curva tortinha do desenho tem vida própria e mostra que mãos de verdade estiveram criando ali.',
            defaultQuestion: 'Qual pedacinho diferente ou tortinho de hoje acabou ficando especial do seu jeito?',
            challengeAct: 'amassou a folha do desenho porque um único risco saiu para fora da linha combinada.',
            breathCue: 'esticou os dedinhos cansados de apertar o lápis, inspirou leveza e aceitou o próprio traço gentil.'
        },
        fio_invisivel_escola: {
            label: '483. O Fio Dourado na Entrada da Escola (Ansiedade de Separação)',
            defaultMetaphor: 'Mesmo quando cada um vai para um lado durante o dia, um fio invisível e quentinho liga o coração da criança ao abraço da família — ele estica até a escola inteira e nunca arrebenta.',
            defaultQuestion: 'Em que bolso imaginário você quer guardar nosso abraço quentinho amanhã de manhã?',
            challengeAct: 'segurou forte a barra da camisa na hora de entrar no portão com receio de ficar longe de casa.',
            breathCue: 'pousou a mão sobre o coração quentinho, sentindo o fio seguro de carinho, e respirou fundo.'
        },
        apagar_telinha_olhos: {
            label: '484. O Cobertor dos Olhinhos Cansados (Desligar Telas Antes do Sono)',
            defaultMetaphor: 'As telas acesas são como janelas cheias de fogos de artifício que enganam o cérebro dizendo que ainda é meio-dia; quando desligamos a luz azul, as estrelas de dentro da mente finalmente aparecem.',
            defaultQuestion: 'Que imagem calma e sem pressa você quer ver fechando os olhos no escurinho gostoso?',
            challengeAct: 'reclamou na hora de guardar o tablet porque queria assistir só mais um episódio agitado antes de deitar.',
            breathCue: 'piscou devagarinho três vezes para descansar as pálpebras e mergulhou no silêncio azul da noite.'
        },
        nuvem_tedio_criativo_b: {
            label: '485. O Quarto Vazio que Vira Navio (Acolher o Tédio Sem Eletrônicos)',
            defaultMetaphor: 'O tédio não é um buraco chato — é uma folha em branco macia esperando que a imaginação acorde sem ninguém apertar nenhum botão.',
            defaultQuestion: 'Que brincadeira inventada só com a cabeça pode morar num minuto quietinho?',
            challengeAct: 'suspirou entediado pelo corredor dizendo que não havia absolutamente nada para fazer sem telas.',
            breathCue: 'deixou a mente flutuar livre como nuvem de verão, sem pressa de preencher cada segundo.'
        },
        escudo_consultorio_gentil: {
            label: '486. A Braçadeira de Explorador Corajoso (Medo de Médico, Dentista & Vacina)',
            defaultMetaphor: 'Sentir frio na barriga antes de um exame é o corpo avisando que está atento; respirar fundo junto com a mão de quem cuida transforma o medo em um passinho rápido de coragem.',
            defaultQuestion: 'O que ajuda você a se sentir mais protegido quando precisa enfrentar algo que dá friozinho na barriga?',
            challengeAct: 'encolheu os braços na cadeira do consultório com receio da luz forte e do jaleco branco.',
            breathCue: 'apertou de leve a mão amiga que o acompanhava, inspirou coragem e soprou o susto para bem longe.'
        },
        rodinha_equilibrio_tempo: {
            label: '487. Os Passinhos da Bicicleta (Frustração Motora ao Aprender Habilidades)',
            defaultMetaphor: 'Até os passarinhos dão pequenos pulos desajeitados antes de planar no vento; cada escorregão no cadarço ou no pedal ensina aos músculos exatamente onde mora o equilíbrio.',
            defaultQuestion: 'Qual coisa que você faz super bem hoje precisou de várias tentativas no começo?',
            challengeAct: 'jogou o tênis no tapete irritado porque o laço do cadarço desmanchou duas vezes seguidas.',
            breathCue: 'balançou os bracinhos soltos, inspirou paciência com as próprias mãos e sorriu manso.'
        },
        cesta_frutas_partilhadas: {
            label: '488. A Fonte Que Enche Quanto Mais Reparte (Ciúme ao Dividir Atenção & Brinquedos)',
            defaultMetaphor: 'Acender a velinha de um amigo com a nossa chama não diminui a nossa luz nem um pouquinho — a sala inteira fica apenas duas vezes mais iluminada e quentinha.',
            defaultQuestion: 'Como é gostoso brincar junto sem medo de que falte carinho ou espaço para você?',
            challengeAct: 'puxou o brinquedo para o canto com receio de perder a atenção ou o lugar na brincadeira.',
            breathCue: 'abriu as mãozinhas no peito, sentindo que sempre há carinho de sobra, e relaxou os ombros.'
        },
        pedrinha_rio_espera: {
            label: '489. A Garça Paciente à Beira do Lago (Esperar Sem Agitação em Filas & Locais)',
            defaultMetaphor: 'A garça branca fica parada num pé só olhando os reflexos da água sem reclamar do relógio, descobrindo mil detalhes secretos enquanto espera a sua vez chegar.',
            defaultQuestion: 'Qual joguinho silencioso de observar cores ou formas deixa qualquer espera mais rápida?',
            challengeAct: 'sacudiu as pernas impaciente na fila perguntando dez vezes quanto tempo ainda faltava.',
            breathCue: 'apoiou os calcanhares calmos no chão e acompanhou três respirações lentas como ondas num lago.'
        },
        mala_memorias_novas: {
            label: '490. A Árvore que Leva Suas Raízes na Mala (Mudança de Casa, Quarto ou Escola)',
            defaultMetaphor: 'Mesmo quando trocamos de vaso ou de jardim, tudo o que já aprendemos, amamos e guardamos na memória vai junto dentro do coração como raízes vivas prontas para florir de novo.',
            defaultQuestion: 'Qual objeto ou hábito querido faz qualquer lugar novo parecer logo a nossa casa?',
            challengeAct: 'olhou para as caixas empilhadas no quarto novo sentindo saudade do cantinho antigo.',
            breathCue: 'abraçou o travesseiro conhecido, sentiu o cheiro familiar do lar e dormiu acolhido.'
        },
        voz_semente_turma: {
            label: '491. O Grilo Cantor na Clareira Amiga (Timidez Para Falar na Sala de Aula)',
            defaultMetaphor: 'A voz da criança não precisa rugir igual a um leão para ser valiosa: até um som baixinho e verdadeiro chega inteiro quando os amigos fazem silêncio para ouvir.',
            defaultQuestion: 'Qual pensamento legal seu merece ser contado baixinho para alguém que gosta de ouvir você?',
            challengeAct: 'levantou a mão na metade do caminho e baixou rápido com medo de todo mundo olhar na sua direção.',
            breathCue: 'soltou a garganta devagarinho, inspirou confiança no próprio jeito de falar e repousou tranquilo.'
        },
        farol_macio_penumbra: {
            label: '492. As Estrelas que Moram Dentro da Pálpebra (Transição Suave Para o Escuro)',
            defaultMetaphor: 'O escuro do quarto não esconde nenhum perigo — ele é apenas um veludo macio que o planeta estende para os olhos descansarem da claridade forte do dia inteiro.',
            defaultQuestion: 'Que cor quentinha você vê por trás das pálpebras quando fecha os olhos bem devagar?',
            challengeAct: 'pediu para deixar todas as luzes do corredor acesas porque as sombras da cortina pareciam estranhas.',
            breathCue: 'reconheceu cada cantinho seguro do quarto sob a penumbra amiga e entregou o corpo ao descanso.'
        },
        vulcao_danca_chao: {
            label: '493. O Tambor Seguro da Terra Firme (Canalizar Raiva Sem Machucar)',
            defaultMetaphor: 'Quando a raiva quer pular pelos braços ou dentes como faísca quente, bater os pés bem firme no chão ou apertar uma almofada fofa descarrega o trovão sem machucar ninguém que amamos.',
            defaultQuestion: 'Qual jeito seguro de tirar a força da raiva do corpo ajuda você a não machucar nem a si nem ao outro?',
            challengeAct: 'fechou os punhos com força querendo empurrar o colega depois de uma discussão no jogo.',
            breathCue: 'soltou os dedos um por um na cama macia, sentiu os braços leves e deixou o calor da raiva ir embora.'
        },
        porta_saudade_alegre: {
            label: '494. O Eco Gostoso de Quem Foi Visitar (Despedida de Visitas & Fim de Férias)',
            defaultMetaphor: 'Quando uma visita querida vai embora ou o passeio termina, a casa não fica vazia: ela fica perfumada com as risadas boas que aconteceram e com a ponte pronta para o próximo reencontro.',
            defaultQuestion: 'Qual momento engraçado das férias ou da visita vai continuar fazendo você sorrir amanhã?',
            challengeAct: 'encostou o rosto na janela choramingando quando os avós ou amigos pegaram o carro de volta.',
            breathCue: 'guardou uma foto mental bem quentinha da despedida e inspirou gratidão pelo encontro.'
        },
        mochila_esquecimento_leve: {
            label: '495. O Esquilo que Esqueceu Uma Noz (Autocompaixão Após Esquecer Algo na Escola)',
            defaultMetaphor: 'Até o esquilo mais organizado esquece onde enterrou uma noz às vezes — e é assim que brotam árvores novas! Esquecer um objeto hoje não apaga o quanto você é cuidadoso e capaz.',
            defaultQuestion: 'Como podemos cuidar com calma do que ficou faltando sem dar bronca no coração?',
            challengeAct: 'ficou se culpando muito na hora de deitar porque esqueceu o caderno ou a garrafinha no pátio.',
            breathCue: 'perdoou a própria cabeça cansada do dia cheio, inspirou sossego e soltou a culpa.'
        },
        pele_nuvem_algodao: {
            label: '496. A Borboleta que Escolhe Pétalas Macias (Regulação Sensorial Tátil)',
            defaultMetaphor: 'Sentir incômodo com costura áspera, etiqueta ou textura nova mostra apenas que a pele é super atenta como antena de borboleta — e em casa a gente sempre escolhe o pijama mais macio do mundo.',
            defaultQuestion: 'Qual tecido ou cobertor faz sua pele suspirar de tanto conforto nesta noite?',
            challengeAct: 'tirou a camiseta agoniado porque a costura no ombro pinicava sem parar na hora de dormir.',
            breathCue: 'sentiu o algodão bem macio do lençol acariciando os braços e relaxou a pele inteira.'
        },
        ponte_pedir_ajuda: {
            label: '497. O Farol Que Chama o Barco Amigo (Coragem Para Pedir Ajuda)',
            defaultMetaphor: 'Pedir ajuda não significa ser fraco: até os grandes navios chamam o rebocador gentil para entrar no porto seguro quando a maré está difícil de atravessar sozinho.',
            defaultQuestion: 'Quem são as pessoas confiáveis para quem você pode estender a mão sempre que precisar?',
            challengeAct: 'tentou carregar tudo sozinho em silêncio até ficar sobrecarregado e quase chorar.',
            breathCue: 'soltou o peso das mãos imaginárias confiando que há sempre um colo adulto por perto para amparar.'
        },
        rede_pensamentos_passam: {
            label: '498. O Rio Que Não Precisa Contar as Pedras (Acalmar Pensamentos Repetitivos)',
            defaultMetaphor: 'Quando um pensamento insistente pede para conferir a porta ou repetir a mesma frase três vezes, podemos dizer "obrigado pelo aviso, cérebro, já está tudo seguro" e deixar a água do rio seguir.',
            defaultQuestion: 'O que ajuda sua cabeça a confiar que já conferiu o suficiente por hoje?',
            challengeAct: 'levantou da cama duas vezes checando se a mochila estava fechada e o chinelo alinhado.',
            breathCue: 'deixou o pensamento passar como folha no riacho noturno e encostou a cabeça sossegada no travesseiro.'
        },
        maos_coracao_agradecido: {
            label: '499. As Cinco Estrelinhas dos Dedos (Gratidão Somatica Pelas Mãos & Dia Vivo)',
            defaultMetaphor: 'Cada dedinho da mão ajudou a segurar um talher, abrir um livro, abraçar alguém ou brincar na terra hoje — agradecer baixinho ao próprio corpo prepara os músculos para um sono agradecido.',
            defaultQuestion: 'Pelo quê suas mãos ou seus pés gostariam de dizer "obrigado" antes de adormecer?',
            challengeAct: 'deitou-se acelerado lembrando apenas do que deu errado ou faltou acontecer no dia.',
            breathCue: 'contou cinco coisas boas bem devagarinho nos dedos até a última estrelinha acalmar o peito.'
        },
        cobertor_presenca_segura: {
            label: '500. O Cobertor Invisível da Presença Segura (Apego Seguro & Sono Reparador)',
            defaultMetaphor: 'Acima de qualquer acerto ou erro do dia, o amor que protege esta casa é um cobertor invisível que não se mede por notas nem comportamento: ele envolve seu sono inteiro do anoitecer até o sol nascer.',
            defaultQuestion: 'Como é gostoso fechar os olhos sabendo que você é amado e protegido exatamente como é?',
            challengeAct: 'olhou para a porta com aquela pergunta silenciosa de quem só precisa sentir que está tudo bem.',
            breathCue: 'recebeu um beijo sereno na testa, afundou no travesseiro macio e adormeceu completamente em paz.'
        },
        quarto_autonomia_ninho: {
            label: '501. O Passarinho no Galho Vizinho (Dormir no Próprio Quarto com Segurança)',
            defaultMetaphor: 'Quando o filhote aprende a dormir no galhinho ao lado do ninho grande, a mãe e o pai continuam respirando sob o mesmo céu e ouvindo qualquer pio — o espaço entre os quartos é cheio de cuidado.',
            defaultQuestion: 'Qual bichinho de pelúcia ou detalhe do seu quarto faz você sentir nosso abraço bem pertinho?',
            challengeAct: 'levantou da própria cama segurando o travesseiro porque o corredor parecia grande demais sozinho.',
            breathCue: 'sentiu o lençol quentinho envolver os ombros como um ninho seguro e descansou sem pressa.'
        },
        pesadelo_pintor_sonhos: {
            label: '502. O Pintor de Nuvens Boas (Reconstrução Pós-Pesadelo)',
            defaultMetaphor: 'Um sonho assustador é igual a um rabisco de giz na lousa: basta passar o pano macio da respiração calma para desenhar estrelas, cachoeiras mansas e amigos gentis por cima.',
            defaultQuestion: 'Que final bonito e tranquilo a sua imaginação quer pintar para os sonhos de hoje?',
            challengeAct: 'acordou com o coração batendo rápido depois de um sonho confuso e teve receio de fechar os olhos de novo.',
            breathCue: 'trocou a imagem antiga por uma paisagem bem clara e calma e devolveu a cabeça ao travesseiro.'
        },
        impulso_fala_semente: {
            label: '503. A Semente Guardada na Boca de Algodão (Impulsividade na Fala & Esperar a Vez)',
            defaultMetaphor: 'Uma ideia animada na ponta da língua é como uma sementinha saltitante: quando a gente guarda ela um pouquinho na mão em concha até chegar a nossa vez, ela brota inteira e todo mundo ouve.',
            defaultQuestion: 'Como você consegue guardar uma ideia legal na mãozinha por alguns segundos antes de falar?',
            challengeAct: 'falou por cima da conversa três vezes porque teve medo de esquecer a história genial que pensou.',
            breathCue: 'fechou os lábios suavemente num sorriso tranquilo, soltou os ombros e deixou os pensamentos descansarem.'
        },
        rigidez_bambu_vento: {
            label: '504. O Bambu Que Se Curva Sem Quebrar (Flexibilidade Ante Mudanças de Plano)',
            defaultMetaphor: 'O galho duro demais sofre quando o vento muda de direção; já o bambu verde dança devagar com a brisa e continua firme na terra, descobrindo caminhos novos mesmo quando o plano muda.',
            defaultQuestion: 'Qual plano diferente acabou trazendo uma surpresa boa quando algo não saiu como você esperava?',
            challengeAct: 'chorou bastante quando a chuva cancelou o passeio ao ar livre bem na hora de sair de casa.',
            breathCue: 'balançou o corpo devagarinho como bambu na brisa morna até o peito ficar macio e solto.'
        },
        sobrecarga_concha_mar: {
            label: '505. A Conchinha Que Filtra o Barulho (Sobrecarga Auditiva & Ambientes Cheios)',
            defaultMetaphor: 'Quando muitas vozes e músicas tocam juntas como ondas agitadas, o ouvido cansado só precisa encostar numa conchinha silenciosa de calma para ouvir de novo apenas o som manso do próprio coração.',
            defaultQuestion: 'Qual cantinho silencioso ajuda seus ouvidos a descansarem depois de um lugar muito barulhento?',
            challengeAct: 'tapou as orelhas no meio da festa porque as risadas, palmas e caixas de som ficaram altas demais.',
            breathCue: 'ouviu o silêncio gostoso do quarto noturno entrando devagar pelos ouvidos e relaxou a testa inteira.'
        },
        leitura_rio_pedrinhas: {
            label: '506. As Pedrinhas da Travessia (Medo de Errar na Leitura em Voz Alta)',
            defaultMetaphor: 'Ler em voz alta não é uma corrida de foguete — é atravessar um riacho pisando de pedrinha em pedrinha, no próprio tempo, sabendo que tropeçar numa sílaba faz parte de aprender o caminho.',
            defaultQuestion: 'Qual palavra difícil você conseguiu ler com calma hoje sem apressar o seu ritmo?',
            challengeAct: 'travou na frente do livro aberto e fechou a página com medo de gaguejar diante da turma.',
            breathCue: 'acompanhou a respiração lenta sílaba por sílaba e deixou o cansaço dos olhos derreter no escuro.'
        },
        luto_estrela_jardim: {
            label: '507. O Jardim das Lembranças Vivas (Luto Suave & Saudade de Quem Partiu)',
            defaultMetaphor: 'Quando alguém ou um bichinho muito querido vira lembrança, o amor que vivemos juntos não desaparece no vento: ele vira raiz escondida no jardim do coração, brotando em carinho toda vez que lembramos.',
            defaultQuestion: 'Qual lembrança boa aquece o seu coração quando bate uma saudade quietinha?',
            challengeAct: 'sentiu uma lágrima silenciosa rolar antes de dormir ao lembrar de quem não estava mais ali.',
            breathCue: 'acariciou o peito devagarinho guardando o amor com ternura e adormeceu sob um abraço protegido.'
        },
        consulta_escudo_coragem: {
            label: '508. O Escudo do Cavaleiro Gentil (Medo de Médico, Vacina ou Exame)',
            defaultMetaphor: 'Cuidar da saúde às vezes traz uma picadinha rápida como gota de orvalho gelado, mas respirar fundo e apertar a mão de quem amamos transforma o susto num escudo de força que protege o corpo inteiro.',
            defaultQuestion: 'Quem segurou ou vai segurar a sua mão bem firme na hora de cuidar da saúde?',
            challengeAct: 'encolheu o braço com medo antes mesmo de entrar no consultório iluminado.',
            breathCue: 'soltou um sopro comprido imaginando apagar dez velinhas brilhantes e relaxou os braços soltos na cama.'
        },
        hiperfoco_trem_estacao: {
            label: '509. O Trem Que Entra na Estação do Jantar (Desligar Hiperfoco sem Choque)',
            defaultMetaphor: 'Um cérebro curioso ama viajar num trem rápido de jogos e descobertas — por isso parar de repente dá um tranco. Ir freando aos poucos até a estação quentinha do jantar e do sono deixa a viagem completa e gostosa.',
            defaultQuestion: 'O que você gosta de estacionar bem guardado hoje sabendo que amanhã o trem continua?',
            challengeAct: 'ficou irritado quando precisou guardar os blocos e desligar a atividade no meio da fase favorita.',
            breathCue: 'ouviu o apito suave da estação do sono diminuindo o ritmo das rodas até parar em paz.'
        },
        reparacao_ponte_arcoiris: {
            label: '510. A Ponte Que Se Conserta Depois da Tempestade (Vergonha Pós-Crise & Reparação)',
            defaultMetaphor: 'Mesmo quando uma tempestade balança a ponte entre quem se ama, errar não quebra o amor: pedir desculpas com calma e dar um abraço sincero coloca tábuas ainda mais fortes no caminho.',
            defaultQuestion: 'Como é aliviador saber que depois de qualquer tempestade a gente sempre reconstrói a calma juntos?',
            challengeAct: 'escondeu o rosto debaixo do cobertor com vergonha depois de ter gritado mais cedo.',
            breathCue: 'recebeu perdão sereno no abraço de boa-noite e sentiu o coração levinho outra vez.'
        },
        viagem_mochila_calma: {
            label: '511. A Mochila Que Já Sabe o Caminho (Ansiedade Antes de Viagem ou Passeio)',
            defaultMetaphor: 'Quando a cabeça fica animada ou preocupada com o passeio de amanhã, as perninhas querem correr antes da hora; mas dormir bem é o combustível secreto que faz o dia seguinte brilhar.',
            defaultQuestion: 'O que você mais está com vontade de descobrir amanhã depois de uma noite inteira de descanso?',
            challengeAct: 'perguntou cinco vezes seguidas se já tinha amanhecido para fazer o passeio combinado.',
            breathCue: 'fechou o zíper imaginário das preocupações e deixou o sono carregar as energias para a manhã.'
        },
        banho_nuvem_morna: {
            label: '512. A Cachoeira de Nuvem Morna (Resistência ao Banho & Transição Sensorial)',
            defaultMetaphor: 'A água quentinha do chuveiro é como uma chuva mansa de nuvem morna que leva embora a poeira e o cansaço das brincadeiras, deixando a pele macia e pronta para o pijama cheiroso.',
            defaultQuestion: 'Qual parte do banho ou do pijama quentinho deixa o corpo mais relaxado antes da história?',
            challengeAct: 'adiou a hora de entrar no banho porque não queria interromper a brincadeira do chão.',
            breathCue: 'sentiu o cheirinho limpo do lençol fresco e afundou os pés relaxados sob a coberta.'
        },
        comparacao_flores_jardim: {
            label: '513. Cada Flor Abre no Próprio Relógio (Comparação com Irmãos & Colegas)',
            defaultMetaphor: 'Num jardim bonito, o girassol não compete com a orquídea nem a violeta tenta imitar o ipê: cada planta tem seu tempo exato de brotar e uma cor única que ninguém mais sabe fazer.',
            defaultQuestion: 'Qual jeitinho só seu torna você especial e diferente de todo mundo?',
            challengeAct: 'ficou tristonho achando que o amigo ou o irmão fazia tudo mais rápido e mais bonito.',
            breathCue: 'acolheu o próprio ritmo com carinho e descansou como semente segura na terra macia.'
        },
        trovao_tambor_nuvem: {
            label: '514. O Tambor das Nuvens Distantes (Medo de Trovões, Relâmpagos & Ventania)',
            defaultMetaphor: 'O trovão lá fora é apenas o som grave das nuvens carregando água fresca para matar a sede das árvores — aqui dentro de casa as paredes firmes e o teto protegido guardam você em segurança total.',
            defaultQuestion: 'Como a chuva lá fora deixa nossa caminha ainda mais gostosa e quentinha aqui dentro?',
            challengeAct: 'deu um pulo na cama cobrindo a cabeça quando um relâmpago clareou a janela.',
            breathCue: 'acompanhou o som distante da chuva como música de ninar e soltou os ombros no colchão.'
        },
        cinestesica_ancora_tartaruga: {
            label: '515. A Tartaruga Que Recolhe os Passos (Desaceleração Somática Cinestésica)',
            defaultMetaphor: 'Quem tem muita energia nos braços e pernas pode brincar de tartaruga sábia à noite: primeiro encolhe devagarinho os ombros, aperta os dedos por três segundos e depois derrete todo o corpo como manteiga ao sol.',
            defaultQuestion: 'Qual parte do seu corpinho ficou mais pesadinha e molinha agora depois de derreter?',
            challengeAct: 'deu cambalhotas no colchão mesmo já estando escuro porque o corpo não sabia como parar.',
            breathCue: 'apertou os pés e soltou bem devagar três vezes até todo o corpo pousar quietinho no travesseiro.'
        },
        telas_farol_pausa: {
            label: '516. O Farol Que Pisca Sem Pressa (Desligamento Suave de Telas & Azul)',
            defaultMetaphor: 'Quando o farol da praia apaga a luz forte branca para acender só uma lanterninha cor de mel, o mar sabe que chegou a hora das ondas dormirem; nossos olhos também descansam melhor quando a tela descansa.',
            defaultQuestion: 'Como os seus olhinhos ficam mais descansados quando trocamos luz brilhante por voz calma?',
            challengeAct: 'pediu mais um episódio e mais cinco minutinhos de tela mesmo já com olheiras de sono.',
            breathCue: 'fechou as pálpebras bem devagarinho como cortinas de veludo e ouviu só a voz tranquila na penumbra.'
        },
        ruminacao_folha_vento: {
            label: '517. A Folha Que Não Precisa Segurar o Vento (Ruminação & Preocupação Noturna)',
            defaultMetaphor: 'Se um pensamento insistente bater na janelinha da mente de noite, ele é só uma folhinha levada pelo vento: você não precisa segurar nem resolver nada no escuro — basta deixar a brisa carregar até amanhã.',
            defaultQuestion: 'Qual pensamento inquieto você quer colocar numa folhinha para o vento levar até amanhecer?',
            challengeAct: 'ficou revirando de um lado para o outro pensando num problema pequeno que já tinha passado.',
            breathCue: 'soprou suave pela boca como se empurrasse uma folha leve pelo ar até a mente esvaziar em paz.'
        },
        propriocepcao_gravidade_amiga: {
            label: '518. O Abraço da Gravidade Amiga (Aterramento Muscular & Colchão Seguro)',
            defaultMetaphor: 'A terra inteira segura o nosso colchão com uma força invisível e carinhosa chamada gravidade: você não precisa fazer força nenhuma com as pernas ou pescoço, porque o colchão já sustenta cada pedacinho seu.',
            defaultQuestion: 'Qual parte do seu corpo sente o colchão mais fofinho e seguro agora?',
            challengeAct: 'continuava mexendo os pés e segurando os ombros duros como se estivesse pronto para correr.',
            breathCue: 'soltou o peso da cabeça, dos braços e dos calcanhares de uma vez só, sentindo o colchão abraçar o descanso.'
        },
        autoestima_caixa_joias: {
            label: '519. A Caixa de Joias dos Pequenos Acertos (Autoestima Após Dia Difícil)',
            defaultMetaphor: 'Mesmo nos dias em que tudo pareceu atrapalhado, cada sorriso gentil, cada tentativa corajosa e cada pedido de ajuda vira uma pedrinha brilhante guardada numa caixa de joias que ninguém tira do seu coração.',
            defaultQuestion: 'Qual pedrinha brilhante de bondade ou coragem você descobriu hoje dentro do seu dia?',
            challengeAct: 'achou que tinha feito tudo errado hoje e foi para a cama com a voz bem baixinha e desanimada.',
            breathCue: 'colocou as mãos quentinhas no peito para guardar suas qualidades e respirou fundo com ternura por si mesmo.'
        },
        negociacao_rio_pedra: {
            label: '520. O Rio Que Contorna a Pedra Grande (Flexibilidade Sem Luta de Poder)',
            defaultMetaphor: 'Quando o rio encontra uma pedra enorme no caminho, ele não gasta água brigando nem gritando com a pedra: ele contorna mansinho pelos lados e continua dançando alegre até o mar.',
            defaultQuestion: 'Como a gente pode contornar com leveza quando um combinado não sai exatamente como queríamos?',
            challengeAct: 'bateu o pé insistindo numa ideia que já não dava mais tempo de fazer antes de dormir.',
            breathCue: 'deixou a água do peito correr macia pela respiração, abrindo mão da teimosia para dormir abraçado.'
        },
        volume_sabia_crepusculo: {
            label: '521. O Sabiá Que Canta Baixinho no Crepúsculo (Regulação da Voz & Sussurro)',
            defaultMetaphor: 'De manhã o sabiá canta alto para acordar o pomar inteiro; mas quando o sol se põe, ele abaixa a voz para um assovio macio que não assusta nenhum ninho vizinho.',
            defaultQuestion: 'Como fica gostoso falar num sussurro baixinho que faz todo o quarto parecer uma cabana secreta?',
            challengeAct: 'continuava falando bem alto e rindo agitado na hora em que toda a casa já se preparava para descansar.',
            breathCue: 'afinou o sopro num assovio bem baixinho e descobriu a magia serena de conversar quase em silêncio.'
        },
        transicao_ampulheta_areia: {
            label: '522. O Relógio de Areia Dourada (Transição da Brincadeira p/ Higiene do Sono)',
            defaultMetaphor: 'Cada grãozinho de areia que cai devagar na ampulheta avisa com gentileza quando a brincadeira está sendo guardada com carinho para esperar intacta na manhã seguinte.',
            defaultQuestion: 'Qual brinquedo vai ficar dormindo bem guardadinho esperando por você amanhã?',
            challengeAct: 'se jogou no chão na hora de escovar os dentes porque queria ficar brincando para sempre.',
            breathCue: 'acompanhou o ritmo calmo de três respirações lentas enquanto aceitava guardar o brinquedo até amanhecer.'
        },
        culpa_estrela_nuvem: {
            label: '523. A Estrela Que Brilha Mesmo Atrás da Nuvem (Erro Acidental & Autocompaixão)',
            defaultMetaphor: 'Quando uma nuvem passa na frente da estrela por acidente, a estrela não deixa de ser linda nem perde a sua luz: depois que o vento limpa o céu, ela volta a brilhar inteira.',
            defaultQuestion: 'Você lembra que um erro acidental nunca apaga o quanto você é querido e especial?',
            challengeAct: 'derrubou água sem querer perto da cama e ficou se culpando como se fosse um erro impossível de consertar.',
            breathCue: 'recebeu ajuda calma para secar, soprou a nuvem cinza para longe e sentiu o coração brilhando limpo outra vez.'
        },
        pertencimento_joao_barro: {
            label: '524. O Ninho de Palha Macia do João-de-Barro (Casa Segura & Pertencimento)',
            defaultMetaphor: 'O joão-de-barro constrói a porta da casinha sempre protegida do lado onde não entra vento frio: assim também é a nossa família, feita de cuidado para você crescer sabendo que sempre tem lugar seguro.',
            defaultQuestion: 'O que dentro da nossa casa faz você sentir que este é o melhor abrigo do mundo?',
            challengeAct: 'olhou para fora sentindo um aperto indefinido e perguntou se ia continuar tudo igual quando acordasse.',
            breathCue: 'aconchegou-se no lençol como num ninho firme e sentiu a certeza tranquila de pertencer ao mesmo abraço.'
        },
        confianca_rede_cajueiros: {
            label: '525. A Rede Entre Dois Cajueiros (Confiança no Cuidado Noturno dos Pais)',
            defaultMetaphor: 'Quem deita na rede esticada entre dois cajueiros fortes não precisa segurar os nós com as mãos durante a noite — as árvores continuam firmes de guarda enquanto você balança e sonha.',
            defaultQuestion: 'É bom saber que quem cuida de você fica atento para você poder descansar sem nenhuma preocupação?',
            challengeAct: 'chamou da cama várias vezes só para ter certeza de que os adultos ainda estavam por perto.',
            breathCue: 'entregou o peso do corpo como quem confia numa rede bem amarrada e deixou os olhos fecharem em paz.'
        },
        ruidos_grilo_violino: {
            label: '526. O Grilo Que Afina o Violino na Folha (Sensibilidade a Ruídos Noturnos)',
            defaultMetaphor: 'À noite a casa estala um pouquinho ao esfriar e os grilos lá fora tocam seus violinos mansos — são apenas sons amigos da natureza avisando que tudo está calmo e no lugar certo.',
            defaultQuestion: 'Qual sonzinho manso da noite ajuda você a perceber que a casa inteira está descansando em paz?',
            challengeAct: 'ficou prestando atenção assustada a cada pequeno estalo do telhado ou latido distante na rua.',
            breathCue: 'ouviu a própria respiração mais macia que qualquer barulho lá fora e adormeceu tranquila.'
        },
        tarefas_formiguinha_amanha: {
            label: '527. A Formiguinha Que Deixa a Folha para Amanhã (Soltar Tarefas Inacabadas)',
            defaultMetaphor: 'Até a formiguinha mais trabalhadora deixa a folha guardada na entrada do formigueiro quando escurece: ela sabe que dormir hoje dá força dobrada nas patinhas para carregar tudo fácil amanhã.',
            defaultQuestion: 'O que podemos deixar descansando em paz até amanhã de manhã para você recarregar sua energia?',
            challengeAct: 'queria terminar de montar o quebra-cabeça inteiro mesmo já bocejando de sono.',
            breathCue: 'deixou as peças repousando na mesa e sentiu as mãozinhas soltarem sobre o cobertor quentinho.'
        },
        pensamentos_lago_espelho: {
            label: '528. O Lago Que Fica Espelho Quando a Pedrinha Pousa (Acalmar Pensamentos)',
            defaultMetaphor: 'Quando muitas pedrinhas caem juntas na água, o lago faz ondinhas agitadas; mas basta parar de jogar pedrinhas por um minuto para a água voltar a ficar lisinha como espelho de estrelas.',
            defaultQuestion: 'Seus pensamentos já estão ficando mais lisinhos e calmos como um lago parado sob a lua?',
            challengeAct: 'fazia uma pergunta atrás da outra sem parar, pulando de assunto em assunto na hora de dormir.',
            breathCue: 'fez silêncio gostoso por cinco segundos sentindo o ar entrar e sair até a mente virar espelho sereno.'
        },
        paciencia_casaco_vez: {
            label: '529. O Casaco Macio da Paciência (Esperar a Vez & Frustração em Jogos)',
            defaultMetaphor: 'Esperar a nossa vez na roda é vestir um casaco quentinho por alguns instantes: enquanto o amigo joga, a gente observa e aprende um truque novo para quando chegar o nosso momento.',
            defaultQuestion: 'Como você consegue deixar o coração calminho enquanto espera a sua vez chegar?',
            challengeAct: 'ficou emburrado antes de dormir lembrando que não ganhou ou não foi o primeiro na brincadeira.',
            breathCue: 'abraçou o travesseiro macio, soltou o ar bem devagar e descobriu que amanhã há muitas rodadas novas.'
        },
        gratidao_lua_segredos: {
            label: '530. A Lua Que Guarda os Segredos Bons (Fechamento Positivo & Gratidão)',
            defaultMetaphor: 'Antes de dormir, a lua cheia abre um bolsinho prateado no céu para guardar três coisinhas boas do dia — assim os sonhos já começam perfumados de alegria e carinho.',
            defaultQuestion: 'Qual foi uma coisinha gostosa, engraçada ou carinhosa de hoje que vamos guardar na lua antes de dormir?',
            challengeAct: 'terminou o dia lembrando só da única coisa chata que aconteceu e quase esqueceu de todas as alegrias.',
            breathCue: 'sorriu bem devagarinho lembrando de um momento bom do dia e fechou os olhos em completa serenidade.'
        },
        apresentacao_passaro_canta: {
            label: '531. O Sabiá Que Canta Para os Amigos (Ansiedade de Falar ou Apresentar na Escola)',
            defaultMetaphor: 'O sabiá-laranjeira nunca canta para agradar todas as árvores da mata: ele só escolhe um galho firme, respira fundo e solta a voz para contar o que sabe com simplicidade.',
            defaultQuestion: 'Quando você precisa falar ou mostrar algo novo, qual pensamento amigo te ajuda a ficar mais calmo?',
            challengeAct: 'ficou com o coração batendo rápido pensando na apresentação ou leitura na escola do dia seguinte.',
            breathCue: 'pousou a mãozinha no peito sentindo a voz segura por dentro e soltou um sopro comprido e manso.'
        },
        textura_nuvem_algodao: {
            label: '532. A Borboleta e a Folha Macia (Hipersensibilidade Tátil a Roupas & Etiquetas)',
            defaultMetaphor: 'Cada pele tem um jeito próprio de sentir o vento: algumas folhas preferem gotinhas de orvalho bem leves, e cuidar com carinho do que encosta no corpo deixa o descanso muito mais fofo.',
            defaultQuestion: 'O que deixa seu corpinho mais confortável e protegido na hora de vestir o pijama e deitar?',
            challengeAct: 'sentiu incômodo com a costura da roupa ou a textura do lençol na hora de tentar relaxar.',
            breathCue: 'ajeitou a coberta bem lisinha sobre os ombros e respirou fundo até a pele inteira sentir conforto.'
        },
        saudade_avós_ponte_lua: {
            label: '533. A Ponte de Luar Entre Duas Casas (Saudade de Avós & Familiares Distantes)',
            defaultMetaphor: 'Mesmo quando quem a gente ama mora longe, a mesma lua brilha sobre os dois telhados ao mesmo tempo, desenhando uma ponte invisível de carinho que atravessa qualquer distância.',
            defaultQuestion: 'Que abraço ou recadinho bonito você gostaria de mandar pela lua para quem mora longe hoje?',
            challengeAct: 'sentiu o peito apertado de saudade de alguém querido que não mora na mesma casa.',
            breathCue: 'olhou para a janela escura com ternura, puxou o ar cheio de boas lembranças e dormiu quentinho.'
        },
        desligar_jogo_estacao: {
            label: '534. O Trem Que Estaciona na Garagem (Frustração ao Desligar o Videogame)',
            defaultMetaphor: 'Nenhum trenzinho corre nos trilhos a noite inteira sem parar: quando ele entra devagarinho na garagem acesa, suas rodinhas esfriam para voltar mais rápidas e alegres amanhã.',
            defaultQuestion: 'Qual aventura legal você vai deixar guardadinha no controle para continuar outro dia depois de descansar?',
            challengeAct: 'ficou irritado e quis continuar mais uma partida quando chegou a hora combinada de desligar o jogo.',
            breathCue: 'soltou as mãozinhas abertas ao lado do corpo e deixou o ritmo acelerado do jogo desacelerar devagar.'
        },
        erro_amigos_lapis_borracha: {
            label: '535. O Lápis Que Tem Borracha na Ponta (Medo de Errar na Frente dos Colegas)',
            defaultMetaphor: 'Todo lápis de artista já vem com uma borracha macia na ponta porque quem inventou o desenho sabia que experimentar e corrigir faz parte de aprender qualquer coisa nova.',
            defaultQuestion: 'Você lembra que até os adultos mais sábios erram e tentam de novo todos os dias?',
            challengeAct: 'ficou com vergonha lembrando de um pequeno erro que cometeu na frente dos colegas durante a tarde.',
            breathCue: 'passou a mão na testa com suavidade, perdoou o tropeço e sentiu o coração ficar levinho de novo.'
        },
        crescimento_bambu_raizes: {
            label: '536. O Brotinho de Bambu Que Cresce Enquanto Dorme (Insegurança Corporal & Crescer)',
            defaultMetaphor: 'O bambu passa meses criando raízes fortes embaixo da terra antes de espichar para o céu — e é justamente durante o sono profundo da noite que o corpo cresce mais saudável.',
            defaultQuestion: 'Qual coisa nova você já consegue fazer hoje que antes parecia difícil quando era menorzinho?',
            challengeAct: 'comparou seu tamanho ou força com colegas maiores e ficou pensando quando ia crescer mais rápido.',
            breathCue: 'esticou os braços e as perninhas devagarinho na cama como um bambu forte e soltou todo o cansaço.'
        },
        reparacao_amigo_arco_iris: {
            label: '537. O Arco-Íris Depois da Chuva de Verão (Reconciliação Após Desentendimento com Amigo)',
            defaultMetaphor: 'Às vezes dois amigos se esbarram feito nuvens rápidas no céu, mas pedir desculpa e ouvir o outro com calma abre um arco-íris ainda mais colorido que antes da chuva.',
            defaultQuestion: 'Que palavrinha gentil ajuda a consertar uma amizade quando dois amigos se desentendem?',
            challengeAct: 'foi para a cama chateado depois de discutir ou brigar com um amigo na hora da brincadeira.',
            breathCue: 'inspirou fundo soltando a teimosia do peito e sentiu paz ao planejar um gesto amigo para amanhã.'
        },
        ciume_sol_ilumina_todos: {
            label: '538. O Sol Que Ilumina Todo o Jardim Sem Faltar Luz (Ciúme da Atenção dos Pais)',
            defaultMetaphor: 'Quando o sol acorda para cuidar de dez flores diferentes, cada florzinha recebe a mesma luz morna inteira — o carinho dos pais não gasta quando é dividido, ele se multiplica.',
            defaultQuestion: 'Qual momento só nosso do dia de hoje deixou seu coração mais quentinho e bem cuidado?',
            challengeAct: 'sentiu vontade de chamar atenção toda hora com medo de ficar de fora enquanto os adultos conversavam.',
            breathCue: 'aninhou-se no abraço calmo, sentiu a presença inteira ao lado e respirou sem pressa.'
        },
        cansaco_extremo_nuvem_pesada: {
            label: '539. A Nuvem Que Desce Para Descansar no Vale (Cansaço Extremo & Irritabilidade Vespertina)',
            defaultMetaphor: 'Quando o corpo fica cansado demais no fim da tarde, ele parece agitado só porque está pedindo colo — assim como a nuvem pesada desce devagar para repousar macia entre as montanhas.',
            defaultQuestion: 'Onde o seu corpinho está sentindo mais cansaço agora para a gente ajudar ele a derreter no colchão?',
            challengeAct: 'choramingava por qualquer coisinha pequena porque o cansaço acumulado do dia inteiro já pesava nos olhos.',
            breathCue: 'encostou a bochecha no travesseiro fresco e deixou cada suspiro soltar o peso das perninhas.'
        },
        despertar_noturno_estrela_vigia: {
            label: '540. A Estrela-Vigia Que Nunca Apaga (Acordar de Madrugada & Voltar a Dormir Calmo)',
            defaultMetaphor: 'Se você acordar bem no meio da madrugada e olhar o quarto quietinho, a estrela-vigia continua acesa no céu lembrando que a casa inteira está segura e você pode voltar direto para o sonho.',
            defaultQuestion: 'Se você acordar no meio da noite, qual pensamento calmo pode te ajudar a fechar os olhos de novo rapidinho?',
            challengeAct: 'teve receio de acordar sozinho no meio da noite e não saber como chamar a calma de volta.',
            breathCue: 'virou devagarinho de lado abraçando o travesseiro, puxou o ar manso e sentiu segurança absoluta.'
        },
        pensamento_intrusivo_nuvem_passa: {
            label: '541. As Nuvens Que Passeiam Sem Morar no Céu (Pensamentos Estranhos ou Repetitivos)',
            defaultMetaphor: 'Pensamentos estranhos ou assustadores são só nuvens que passam empurradas pelo vento: o céu azul nunca precisa lutar contra elas nem acreditar no formato delas — ele apenas observa passarem.',
            defaultQuestion: 'Se aparecer um pensamento chato na cabeça, a gente pode só dar tchau para ele como quem vê uma nuvem passando?',
            challengeAct: 'ficou incomodado com uma ideia repetitiva que não queria sair da cabeça na hora de fechar os olhos.',
            breathCue: 'imaginou a ideia pousando numa folha leve que vai embora no vento noturno até a mente ficar límpida.'
        },
        paciencia_cura_joelho_ralado: {
            label: '542. A Casquinha Que Constrói Pele Nova por Baixo (Paciência Com Machucado ou Doença)',
            defaultMetaphor: 'Por baixo de cada curativo ou repouso, milhares de pedreirinhos invisíveis trabalham durante o sono para consertar o corpo: dormir quietinho é dar ferramentas de ouro para eles.',
            defaultQuestion: 'Como é mágico saber que o seu corpo sabe se cuidar e se consertar enquanto você descansa?',
            challengeAct: 'ficou impaciente com um machucado, gripe ou restrição que o impediu de correr do jeito que queria.',
            breathCue: 'respirou suave enviando ar fresquinho para o corpo inteiro descansar e se recuperar durante a noite.'
        },
        pressa_tartaruga_curiosa: {
            label: '543. O Jabuti Que Vê Mais Flores Pelo Caminho (Curiosidade Serena vs. Pressa)',
            defaultMetaphor: 'Quem corre rápido demais na trilha só vê poeira, mas o jabuti que anda sem pressa descobre cogumelos brilhantes, pedrinhas lisas e o cheiro doce da terra molhada.',
            defaultQuestion: 'Qual detalhe pequenininho e bonito você reparou hoje quando olhou as coisas sem pressa?',
            challengeAct: 'queria fazer tudo correndo de uma vez só e acabou derrubando coisas e se frustrando pelo caminho.',
            breathCue: 'diminuiu o ritmo da respiração contando devagarinho até quatro na entrada e seis na saída do ar.'
        },
        transicao_ferias_escola: {
            label: '544. O Barquinho Que Muda de Rio Sem Perder a Vela (Fim das Férias / Mudança de Turma)',
            defaultMetaphor: 'Quando um ciclo bonito termina para começar outro novo, o barquinho leva na mochila todas as risadas e aprendizados guardados — nada do que foi bom se perde na travessia.',
            defaultQuestion: 'Qual lembrança boa da fase que passou você quer levar junto na mochila para os próximos dias?',
            challengeAct: 'sentiu um misto de frio na barriga e tristeza porque uma fase gostosa ou férias estava acabando.',
            breathCue: 'abraçou a coberta morna sentindo gratidão pelo que viveu e confiança tranquila no que vem pela frente.'
        },
        ritmo_neurodivergente_orquestra: {
            label: '545. A Orquestra Onde Cada Instrumento Toca no Próprio Tempo (Orgulho do Próprio Ritmo)',
            defaultMetaphor: 'Numa orquestra bonita, o tambor não tenta soar igual ao violino e a flauta não copia o violoncelo: cada cérebro tem uma música única que deixa o mundo mais rico e inteiro.',
            defaultQuestion: 'Qual é um talento ou jeito especial seu de pensar que você acha mais legal em você?',
            challengeAct: 'ficou triste achando que seu jeito de aprender ou sentir era diferente demais do das outras crianças.',
            breathCue: 'sorriu calmo no escuro sentindo que é completamente aceito, amado e valorizado exatamente como é.'
        },
        barulho_menta_concha_mar: {
            label: '546. A Concha Que Transforma Barulho em Som de Mar (Sobrecarga de Festas & Multidão)',
            defaultMetaphor: 'Quando muitos sons chegam juntos de uma só vez, a conchinha do ouvido pode se fechar devagar e guardar só o som calmo da própria respiração, igual ao barulho suave das ondas.',
            defaultQuestion: 'Depois de um dia muito barulhento e cheio, como é bom chegar no silêncio gostoso da sua cama?',
            challengeAct: 'voltou de um lugar muito cheio e barulhento sentindo a cabeça cansada e o corpo tenso.',
            breathCue: 'soltou os ombros para trás, escutou o silêncio macio do quarto e deixou o barulho lá fora.'
        },
        impulsividade_semaforo_coracao: {
            label: '547. O Vaga-Lume Que Pisca Amarelo Antes de Voar (Pausa Antes da Ação Impulsiva)',
            defaultMetaphor: 'Antes de sair voando entre os galhos, o vaga-lume esperto acende uma luzinha amarela bem no meio do peito por três segundos — esse tempinho curtinho basta para escolher o melhor caminho.',
            defaultQuestion: 'Como você pode acender sua luzinha amarela de pausa quando sentir vontade de fazer algo correndo?',
            challengeAct: 'fez ou falou algo no impulso antes de pensar e depois ficou chateado com o resultado.',
            breathCue: 'fez uma pausa suave de três segundos entre inspirar e soltar o ar, sentindo calma e controle.'
        },
        verdade_coragem_cristal: {
            label: '548. A Água Clara Que Não Precisa Esconder Pedrinhas (Coragem Para Contar a Verdade)',
            defaultMetaphor: 'Guardar um segredo pesado por medo de bronca é carregar uma pedra na mochila; quando a gente conta a verdade num colo seguro, a mochila fica vazia e o coração transparente como rio limpo.',
            defaultQuestion: 'Você lembra que aqui em casa a gente sempre conversa com amor e resolve os erros juntos?',
            challengeAct: 'ficou com medo de contar algo que quebrou ou fez errado e acabou escondendo por receio de levar bronca.',
            breathCue: 'soltou o peso das costas num suspiro longo, sabendo que é amado mesmo quando erra.'
        },
        despedida_chupeta_objeto_transicao: {
            label: '549. O Barquinho Que Cresceu e Virou Navio (Despedida Gentil de Objeto de Aconchego)',
            defaultMetaphor: 'As folhinhas antigas ajudam o broto a ficar forte e depois descansam na terra quando a árvore já sabe se sustentar com carinho próprio — o conforto cresceu dentro do seu próprio coração.',
            defaultQuestion: 'Qual abraço ou respiração macia ajuda seu corpo a ficar seguro quando você cresce mais um pouquinho?',
            challengeAct: 'sentiu falta de um objeto antigo de conforto ou hábito de bebê na hora de pegar no sono.',
            breathCue: 'pôs as duas mãozinhas quentes sobre o peito sentindo que toda a segurança já mora ali dentro.'
        },
        bussola_sonhos_bons: {
            label: '550. A Bússola de Estrelas dos Sonhos Bons (Ancoragem Final Para Sono Profundo)',
            defaultMetaphor: 'Quando todos os animais da floresta fecham os olhos, uma bússola feita de luz de vaga-lumes aponta suavemente para a ilha dos sonhos calmos, onde cada pensamento descansa protegido até o sol nascer.',
            defaultQuestion: 'Que lugar bonito ou aventura tranquila você quer visitar nos seus sonhos desta noite?',
            challengeAct: 'ainda dava voltas na cama procurando a posição mais gostosa para entregar o corpo ao descanso.',
            breathCue: 'soltou cada músculo da pontinha do dedo do pé até as pálpebras pesadas e mergulhou no sono tranquilo.'
        },
        sensibilidade_tatil_nuvem_algodao: {
            label: '551. A Folha Macia Que Acolhe a Pele Sensível (Desconforto Tátil & Etiquetas)',
            defaultMetaphor: 'Algumas peles sentem o mundo com anteninhas muito finas e atentas: não é frescura, é um superpoder sensorial que só precisa de paninhos macios e carinho para descansar sossegado.',
            defaultQuestion: 'Qual tecido ou cobertor bem fofinho faz sua pele suspirar de alívio hoje?',
            challengeAct: 'ficou muito incomodado com uma costura, etiqueta ou textura áspera na pele que parecia não deixar o corpo relaxar.',
            breathCue: 'ajeitou a roupa bem confortável, respirou fundo sentindo a maciez do lençol e soltou os ombros devagar.'
        },
        bateria_social_carregador_ninho: {
            label: '552. A Bateria Solar do Beija-Flor Após Um Dia Cheio (Exaustão Pós-Socialização)',
            defaultMetaphor: 'Depois de voar de flor em flor o dia inteiro, até o beija-flor mais alegre precisa recolher as asinhas num galho quieto para recarregar sua energia dourada sem falar nada.',
            defaultQuestion: 'Como é gostoso ficar quietinho no seu cantinho seguro depois de conversar com tanta gente?',
            challengeAct: 'chegou em casa muito cansado e irritado depois de um dia cheio de pessoas, brincadeiras e conversas sem pausa.',
            breathCue: 'abraçou o silêncio gostoso do quarto e respirou manso como quem recarrega uma luzinha quentinha.'
        },
        gagueira_gentil_riacho_pedrinhas: {
            label: '553. As Palavras Que Pulam Como Peixinhos no Riacho (Falar Sem Pressa)',
            defaultMetaphor: 'Quando muitas ideias lindas querem sair da boca ao mesmo tempo, elas às vezes tropeçam na porta como peixinhos animados; basta respirar fundo e abrir o portão devagar porque quem ama espera.',
            defaultQuestion: 'Você lembra que aqui a gente tem todo o tempo do mundo para ouvir o que você quer contar?',
            challengeAct: 'sentiu vergonha ou pressa quando a voz deu uma travadinha na hora de contar algo importante.',
            breathCue: 'inspirou pelo nariz sem pressa nenhuma e soltou o ar macio, deixando cada palavra descansar até amanhã.'
        },
        mudanca_casa_quarto_novo: {
            label: '554. A Casinha Que Viaja Dentro do Abraço (Mudança de Casa ou Quarto Novo)',
            defaultMetaphor: 'As paredes novas ainda estão aprendendo o nosso cheiro e a nossa risada, mas o verdadeiro lar mora dentro do abraço de quem cuida da gente — ele já chegou junto na mesma mala.',
            defaultQuestion: 'Qual cantinho desse quarto vai ficar ainda mais acolhedor com os nossos sonhos de hoje?',
            challengeAct: 'olhou para o teto diferente e sentiu um estranhamento na barriga por estar dormindo num ambiente novo.',
            breathCue: 'sentiu o cheirinho conhecido do travesseiro e respirou devagar até o quarto novo parecer um ninho.'
        },
        aceitar_nao_ponte_protecao: {
            label: '555. A Cerca de Flores Que Protege o Jardim (Aceitar o "Não" Sem Explosão)',
            defaultMetaphor: 'Quando quem ama diz "não" ou "agora não pode", não é para estragar a alegria: é como uma cerca baixinha que protege o jardim para que nenhuma patinha pise no espinho.',
            defaultQuestion: 'O que ajuda o seu coração a ficar calmo mesmo quando um pedido recebe um "não" amoroso?',
            challengeAct: 'ficou muito bravo e chorou forte quando ouviu um limite claro e não conseguiu o que queria na hora.',
            breathCue: 'soltou a tensão das mãozinhas fechadas num suspiro comprido e aceitou o abraço firme e tranquilo.'
        },
        dormir_propria_cama_ilha_segura: {
            label: '556. A Ilha Quentinha Que Mora Ao Lado do Farol (Dormir na Própria Cama)',
            defaultMetaphor: 'Sua cama é uma ilhazinha macia bem pertinho do farol do quarto ao lado: mesmo quando as luzes se apagam, a luz do cuidado continua vigiando a baía a noite inteira.',
            defaultQuestion: 'O que torna a sua caminha o lugar mais seguro e gostoso para viajar nos sonhos?',
            challengeAct: 'sentiu vontade de levantar várias vezes com receio de ficar sozinho na própria cama durante a madrugada.',
            breathCue: 'afundou a cabeça no travesseiro macio ouvindo o som calmo da própria respiração e se sentiu guardado.'
        },
        perder_jogo_semente_aprendizado: {
            label: '557. O Tabuleiro Onde Todo Passo Ensina (Lidar Com Derrota em Jogos)',
            defaultMetaphor: 'No jogo da floresta, quem ganha comemora a volta e quem perde ganha uma sementinha invisível de estratégia: na próxima rodada, essa semente cresce e torna a brincadeira ainda melhor.',
            defaultQuestion: 'Qual foi uma jogada divertida de hoje que vale a pena lembrar mesmo sem o troféu?',
            challengeAct: 'ficou muito chateado e quis guardar todas as peças para sempre depois de perder uma partida.',
            breathCue: 'soltou o aperto no peito com uma expiração longa e descobriu que brincar junto é maior que o placar.'
        },
        apresentacao_escola_borboletas_amigas: {
            label: '558. As Borboletas Que Dançam Para Dar Coragem (Ansiedade Antes de Falar na Escola)',
            defaultMetaphor: 'Aquele friozinho mexendo na barriga antes de falar na frente da turma são apenas borboletas fazendo alongamento para ajudar sua voz a voar bonito — elas não mordem, só avisam que você se importa.',
            defaultQuestion: 'Se você mandar um sopro mansinho para as borboletas da barriga, como elas ficam quietinhas?',
            challengeAct: 'ficou com as mãos geladas e a voz baixinha pensando na apresentação ou leitura na escola.',
            breathCue: 'pôs a mão morna na barriga por quatro segundos e soprou devagar acalmando cada borboletinha.'
        },
        saudade_longe_lua_espelho: {
            label: '559. A Mesma Lua Que Brilha em Duas Janelas (Saudade de Quem Mora Longe)',
            defaultMetaphor: 'Mesmo quando alguém querido está em outra cidade ou outra casa, a Lua lá em cima funciona como um espelho prateado: basta olhar para o céu da noite para mandar um beijo pelo mesmo brilho.',
            defaultQuestion: 'Para quem você quer mandar um pensamento bem quentinho antes de fechar os olhos?',
            challengeAct: 'sentiu um aperto doce de saudade de alguém especial que não pôde estar junto no jantar.',
            breathCue: 'inspirou guardando a lembrança boa no centro do peito e sorriu mansinho antes de dormir.'
        },
        foco_licao_casa_blocos_pequenos: {
            label: '560. A Escada de Degraus Miudinhos (Foco na Lição de Casa Sem Sobrecarga)',
            defaultMetaphor: 'Ninguém sobe uma montanha inteira num único pulo gigante; a formiguinha sábia sobe um grãozinho de terra de cada vez e, quando olha para trás, já chegou lá no alto sem nem perceber.',
            defaultQuestion: 'Qual foi um pedacinho pequeno do seu dia que você conseguiu terminar mesmo achando grande?',
            challengeAct: 'olhou para o caderno inteiro e sentiu a mente cansar antes mesmo de começar a primeira linha.',
            breathCue: 'soltou a testa franzida e deixou a mente descansar tranquila, sabendo que amanhã há um passo de cada vez.'
        },
        medico_dentista_escudo_cuidado: {
            label: '561. Os Ajudantes do Corpo Forte (Coragem no Médico ou Dentista)',
            defaultMetaphor: 'O consultório claro cheio de aparelhos estranhos é apenas uma oficina gentil onde cuidadores treinados ajudam os dentes e o corpo a continuarem fortes para brincar por muitos anos.',
            defaultQuestion: 'Qual superpoder de calma você levou dentro da mãozinha quando precisou ir ao médico?',
            challengeAct: 'sentiu o coração bater rápido ao lembrar do cheiro, da cadeira ou do exame do consultório.',
            breathCue: 'puxou o ar contando devagar até quatro e soltou comprido até seis, relaxando o maxilar e os ombros.'
        },
        pedir_ajuda_professora_ponte: {
            label: '562. A Mão Levantada Que Constrói Pontes (Coragem Para Pedir Ajuda)',
            defaultMetaphor: 'Pedir ajuda quando não entendemos um caminho não mostra fraqueza — mostra sabedoria de navegador, porque até o capitão mais experiente pergunta sobre os ventos antes de atravessar o mar.',
            defaultQuestion: 'Para quem você sabe que sempre pode estender a mão quando precisar de explicação ou colo?',
            challengeAct: 'guardou uma dúvida na escola por medo de rirem ou de parecer que não sabia.',
            breathCue: 'respirou aliviado sentindo que aprender é caminhar junto e nunca sozinho.'
        },
        desapego_brinquedo_quebrado: {
            label: '563. O Barquinho Que Cumpriu Sua Viagem (Despedida de Brinquedo Quebrado)',
            defaultMetaphor: 'Quando um brinquedo antigo quebra e não tem mais conserto, todas as risadas que ele trouxe ficam morando na memória do coração — agradecer pelo tempo juntos deixa o adeus muito mais doce.',
            defaultQuestion: 'Qual foi a brincadeira mais legal que você já fez e que sempre vai morar na sua memória?',
            challengeAct: 'chorou inconsolável vendo que sua peça favorita tinha partido ao meio e não encaixava mais.',
            breathCue: 'fez um carinho de despedida no ar, respirou fundo e acolheu o consolo quentinho antes do sono.'
        },
        luz_forte_oculos_penumbra: {
            label: '564. As Cortinas de Veludo da Tarde (Sensibilidade à Luz e Estímulos Visuais)',
            defaultMetaphor: 'Quando o sol e as lâmpadas brilham forte demais para olhos sensíveis, o entardecer traz cortinas roxas e âmbar bem macias para que a visão descanse igual água quieta no poço.',
            defaultQuestion: 'Como os seus olhinhos gostam dessa luz baixinha e quentinha antes de dormir?',
            challengeAct: 'ficou irritado e com os olhos cansados após passar tempo demais em ambientes muito claros e brilhantes.',
            breathCue: 'fechou as pálpebras bem soltas e imaginou uma noite dourada e suave cobrindo tudo com paz.'
        },
        gratidao_corpo_respira_sozinho: {
            label: '565. O Guardião Silencioso Dentro do Peito (Gratidão Pelo Corpo Que Respira)',
            defaultMetaphor: 'Mesmo quando você fecha os olhos e viaja para a terra dos sonhos, o seu coração e os seus pulmões continuam batendo e respirando mansinho sem precisar que você faça força nenhuma — seu corpo cuida de você a noite inteira.',
            defaultQuestion: 'Você consegue sentir agora o seu peito subindo e descendo bem devagarinho como uma onda calma?',
            challengeAct: 'ficava preocupado tentando controlar tudo ao redor antes de conseguir finalmente fechar os olhos.',
            breathCue: 'soltou o controle dos pensamentos, confiou no ritmo natural do próprio corpo e adormeceu em paz.'
        },
        transicao_duas_casas_mochila_coracao: {
            label: '566. A Mochila Invisível Que Nunca Se Divide (Transição Entre Duas Casas)',
            defaultMetaphor: 'Mesmo quando os dias se dividem entre quartos diferentes, o amor que cuida de você e todas as suas memórias boas cabem inteiros dentro do seu peito — ninguém precisa deixar metade do coração para trás ao cruzar a porta.',
            defaultQuestion: 'Qual lembrança quentinha você gosta de levar sempre com você em qualquer lugar onde for dormir?',
            challengeAct: 'sentiu um nó silencioso na garganta ao arrumar a mochila para trocar de casa antes da noite cair.',
            breathCue: 'abraçou o travesseiro sentindo que pertencemos a quem nos ama inteiro, em qualquer teto sob as estrelas.'
        },
        pausa_sensorial_bateria_coruja: {
            label: '567. O Ninho Silencioso Depois da Festa (Pausa Sensorial Pós-Estímulos)',
            defaultMetaphor: 'Depois de um dia cheio de músicas altas, risadas e muita gente, o cérebro fica igual uma coruja com as penas arrepiadas: ele não está zangado com ninguém, só precisa de dez minutinhos de penumbra e silêncio para alisar as asas.',
            defaultQuestion: 'O que ajuda seus ouvidos e seus olhos a descansarem gostoso depois de um dia muito agitado?',
            challengeAct: 'voltou de um passeio barulhento com vontade de chorar sem nem saber explicar por quê.',
            breathCue: 'apagou a luz forte, baixou a voz e sentiu a mente esfriar como folha serena na sombra.'
        },
        tropeco_leitura_pedrinhas_rio: {
            label: '568. O Sapinho Que Aprende as Pedras do Rio (Tropeço na Leitura ou Escrita)',
            defaultMetaphor: 'Ninguém atravessa um riacho novo correndo de olhos fechados; quem tropeça numa palavra comprida ou troca uma letra está apenas testando onde a pedra é firme — cada tentativa desenha uma ponte nova dentro da cabeça.',
            defaultQuestion: 'Qual palavra ou tarefa parecia difícil semana passada e hoje já ficou um pouquinho mais amiga?',
            challengeAct: 'sentiu vergonha e fechou o livro com força quando gaguejou lendo em voz alta.',
            breathCue: 'soltou os ombros devagar e lembrou que aprender a ler é um treino gentil, não uma corrida.'
        },
        pesadelo_reescrever_pincel_sonho: {
            label: '569. O Pincel Dourado Que Muda o Final do Sonho (Reescrita de Pesadelos)',
            defaultMetaphor: 'Quando um sonho assustador aparece no meio da madrugada, você é o diretor do cinema da sua própria mente: acordado e protegido, pode pegar um pincel dourado e transformar o monstro barulhento num filhote engraçado de pantufas.',
            defaultQuestion: 'Se você pudesse inventar um final bem engraçado ou calmo para qualquer sonho bobo, como ele seria?',
            challengeAct: 'acordou assustado com uma imagem escura do sonho e ficou com medo de fechar os olhos de novo.',
            breathCue: 'imaginou um balão luminoso levando o susto para longe e deixando o quarto inteiro dourado.'
        },
        dor_crescimento_oficina_corpo: {
            label: '570. A Oficina Noturna Que Conserta e Faz Crescer (Dor de Crescimento / Machucado)',
            defaultMetaphor: 'À noite, enquanto você dorme, milhares de ajudantes invisíveis trabalham com tijolinhos macios para esticar os ossos e fechar arranhões — às vezes dá um repuxãozinho leve porque a construção está ficando maior e mais forte.',
            defaultQuestion: 'Que parte do seu corpo merece um agradecimento e um carinho quentinho antes de dormir hoje?',
            challengeAct: 'ficou incomodado sentindo as pernas cansadas ou o machucado latejando quando o quarto ficou quieto.',
            breathCue: 'soprou um vento morno imaginário até a pontinha dos pés, deixando os ajudantes da noite trabalharem em paz.'
        },
        esperar_vez_falar_barquinho_porto: {
            label: '571. O Barquinho Que Aguarda o Farol Verde (Esperar a Vez de Falar na Roda)',
            defaultMetaphor: 'Quando uma ideia brilhante nasce na ponta da língua enquanto outro amigo ainda está falando, ela é como um barquinho colorido esperando no porto: guardar a frase fechadinha na mão até o farol verde acender faz todo mundo ouvir melhor.',
            defaultQuestion: 'Qual truque secreto você pode usar com os dedinhos para segurar uma ideia boa até chegar a sua vez?',
            challengeAct: 'falou por cima da voz do colega várias vezes porque ficou com medo de esquecer o que queria contar.',
            breathCue: 'pousou a mão aberta no joelho, respirou fundo e sentiu que a sua voz tem hora certa e valor.'
        },
        seletividade_alimentar_explorador_cores: {
            label: '572. O Explorador de Sabores Sem Pressa (Seletividade Alimentar Gentil)',
            defaultMetaphor: 'Ninguém precisa engolir uma montanha inteira de comida desconhecida de uma vez; o explorador corajoso primeiro apenas olha a cor no prato, sente o cheiro de longe e, só quando estiver pronto, encosta a pontinha do garfo como quem cumprimenta um vizinho novo.',
            defaultQuestion: 'Qual cor ou cheirinho diferente você já teve coragem de conhecer só olhando de pertinho?',
            challengeAct: 'virou o rosto e fechou os lábios bem apertados diante de uma comida com textura diferente no jantar.',
            breathCue: 'relaxou o queixo e lembrou que ninguém apressa a amizade com sabores novos.'
        },
        ciume_amigo_escola_bancos_jardim: {
            label: '573. Os Muitos Bancos do Jardim da Amizade (Ciúme de Amigo na Escola)',
            defaultMetaphor: 'A amizade não é uma cadeira onde só cabe uma pessoa sentada; ela é um jardim gigante cheio de bancos ao redor da mesma árvore — quando um amigo brinca com outro colega, o seu banco continua quentinho esperando por você.',
            defaultQuestion: 'O que você mais gosta de fazer quando brinca com os seus amigos na hora do recreio?',
            challengeAct: 'sentiu o peito apertado e se afastou emburrado ao ver seu melhor amigo rindo com outra criança.',
            breathCue: 'inspirou fundo abrindo espaço no peito e percebeu que carinho verdadeiro se multiplica quando é dividido.'
        },
        luto_pet_pegadas_jardim: {
            label: '574. As Pegadas Que Ficam na Areia do Coração (Despedida de Animalzinho)',
            defaultMetaphor: 'Quando um bichinho muito amado cumpre toda a sua história e descansa para sempre, as patinhas dele já deixaram marcas permanentes na areia macia do nosso coração — nenhuma chuva apaga o amor que já foi vivido junto.',
            defaultQuestion: 'Qual travessura ou carinho engraçado do nosso bichinho sempre faz o seu coração sorrir quando lembra?',
            challengeAct: 'sentiu os olhos cheios de lágrima olhando para o cantinho vazio onde o animalzinho costumava deitar.',
            breathCue: 'mandou um beijo manso para o céu estrelado e se deixou abraçar bem apertado no travesseiro.'
        },
        impulso_morder_bater_tambor_agua: {
            label: '575. O Vulcão Que Virou Tambor de Água (Descarregar Raiva Sem Machucar)',
            defaultMetaphor: 'Quando a raiva sobe tão rápido que dá vontade de bater ou morder, é só energia quente presa pedindo passagem pelas mãos e dentes: apertar forte uma almofada macia ou bater os pés no chão transforma o trovão em água mansa sem ferir ninguém.',
            defaultQuestion: 'Se a raiva quiser sair pelas mãos hoje, qual almofada ou movimento seguro ajuda você a descarregar sem machucar?',
            challengeAct: 'fechou os punhos e quase empurrou quem estava perto quando perdeu o controle da brincadeira.',
            breathCue: 'sacudiu os braços bem soltos como quem espana água da chuva e voltou a respirar comprido.'
        },
        mente_acelerada_garagem_nuvens: {
            label: '576. A Garagem de Nuvens Para Pensamentos Rápidos (Mente Acelerada ao Deitar)',
            defaultMetaphor: 'Quando você deita no escuro e a cabeça continua correndo igual pista de carrinhos, não precisa brigar com os pensamentos para eles sumirem: basta estacionar cada ideia numa nuvem-garagem fofinha dizendo "amanhã de manhã eu brinco com vocês".',
            defaultQuestion: 'Qual pensamento rápido de hoje já pode ir estacionar na garagem macia para descansar até amanhã?',
            challengeAct: 'rolava de um lado para o outro na cama porque mil perguntas e planos não paravam de pular na mente.',
            breathCue: 'soltou o peso da cabeça no colchão e contou devagar três expirações longas até tudo silenciar.'
        },
        adaptacao_oculos_lentes_aguia: {
            label: '577. As Asas de Águia Sobre o Nariz (Adaptação a Óculos ou Aparelho)',
            defaultMetaphor: 'Usar algo novo no rosto ou no sorriso parece estranho nos primeiros dias, como uma sela nova num cavalinho livre; logo o corpo descobre que aquelas lentes são asas de águia que trazem o mundo inteiro nítido e colorido.',
            defaultQuestion: 'Qual detalhe bonito do mundo você enxergou ainda melhor com a sua super-ferramenta nova?',
            challengeAct: 'tirou o acessório várias vezes incomodado com o peso diferente e com o olhar dos outros.',
            breathCue: 'relaxou as bochechas num sorriso tranquilo e deixou o corpo se acostumar ao cuidado com calma.'
        },
        medo_trovao_orquestra_teto_firme: {
            label: '578. A Orquestra do Céu e o Teto Firme (Medo de Trovão e Chuva Forte)',
            defaultMetaphor: 'O estrondo do trovão parece assustador porque viaja longe pelas nuvens, mas ele é apenas o tambor gigante das águas regando as florestas — lá fora o céu toca música forte, enquanto aqui dentro as paredes e o cobertor formam uma fortaleza quentinha.',
            defaultQuestion: 'Como é gostoso ouvir o barulhinho da chuva lá fora sabendo que aqui dentro tudo está sequinho e guardado?',
            challengeAct: 'tamponou os ouvidos e pulou da cama ao ouvir o clarão e o ronco forte da tempestade noturna.',
            breathCue: 'enrolou-se no edredom macio acompanhando o ritmo lento da respiração até o medo diminuir.'
        },
        ritmo_proprio_tartaruga_detalhes: {
            label: '579. A Tartaruga Pintora Que Vê Cada Flor (Respeito ao Próprio Ritmo)',
            defaultMetaphor: 'A lebre chega primeiro no fim da trilha, mas só a tartaruga que caminha no seu próprio passo enxerga a joaninha escondida na folha e a gota de orvalho brilhando — fazer devagar e com cuidado também é uma forma linda de força.',
            defaultQuestion: 'O que você faz com bastante calma e capricho que sai muito bonito quando ninguém te apressa?',
            challengeAct: 'ficou triste vendo os outros terminarem a tarefa rápido enquanto ainda estava na metade da folha.',
            breathCue: 'respirou sem pressa e acolheu o tempo único do próprio corpo crescer e aprender.'
        },
        esforco_silencioso_semente_terra: {
            label: '580. A Sementinha Que Trabalha Debaixo da Terra (Orgulho do Esforço Silencioso)',
            defaultMetaphor: 'Antes de qualquer flor aparecer para receber aplausos ao sol, a sementinha passa dias inteiros trabalhando quietinha no escuro debaixo da terra, criando raízes fortes — todo esforço honesto de hoje já é raiz crescendo mesmo quando ninguém vê.',
            defaultQuestion: 'Qual coisa boa você tentou fazer hoje com capricho, mesmo que ninguém tenha batido palma na hora?',
            challengeAct: 'desanimou achando que tentar não valia a pena quando não ganhou um elogio imediato.',
            breathCue: 'pousou a mão no coração sentindo um orgulho manso e quentinho antes de fechar os olhos.'
        },
        reconciliacao_rio_pedra: {
            label: '581. O Rio Que Contorna a Pedra Sem Guardar Rancor (Reconciliação com Amigos)',
            defaultMetaphor: 'Quando duas pedrinhas batem uma na outra dentro do riacho, a água passa fresquinha em volta delas, lava a poeira e continua cantando junta — pedir desculpas ou aceitar um abraço de volta faz a amizade correr limpa outra vez.',
            defaultQuestion: 'Quem é um amigo com quem você pode construir uma ponte de paz amanhã?',
            challengeAct: 'ficou de braços cruzados e coração apertado depois de um desentendimento na brincadeira.',
            breathCue: 'soltou os braços devagarinho e deixou um suspiro morno levar embora o nó do peito.'
        },
        limites_jardim_portao_gentil: {
            label: '582. O Jardim do Corpo Com Portão Gentil (Limites Pessoais & Privacidade)',
            defaultMetaphor: 'Cada corpinho é um jardim muito precioso cercado por uma cerquinha florida com um portão que só abre quando você convida com segurança — dizer "agora não" ou pedir espaço protege a paz do seu próprio cantinho.',
            defaultQuestion: 'Como é gostoso saber que você pode cuidar do seu corpinho e dizer o que te deixa confortável?',
            challengeAct: 'ficou sem jeito e encolhido quando não queria um abraço apertado ou uma brincadeira agitada.',
            breathCue: 'inspirou fundo sentindo as fronteiras seguras do próprio corpo e soltou o ar bem tranquilo.'
        },
        desconexao_vagalume_lanterna: {
            label: '583. O Vagalume Que Apaga a Lanterninha Para Sonhar (Desconexão de Telas)',
            defaultMetaphor: 'Nem o vagalume mais animado deixa sua lanterna acesa a noite inteira; ele pousa numa folha macia e apaga o brilho dourado para recarregar as baterias mágicas enquanto o sono chega.',
            defaultQuestion: 'Qual sonho colorido você quer inventar agora que todas as telinhas já foram dormir?',
            challengeAct: 'pediu mais um vídeo e sentiu os olhinhos cansados resistindo quando chegou a hora de desligar o aparelho.',
            breathCue: 'fechou os olhos bem devagarinho e imaginou uma cortina de estrelas macias descendo sobre o quarto.'
        },
        paciencia_ninho_palha: {
            label: '584. O Passarinho Tecendo o Ninho Palha por Palha (Coordenação & Aprendizado Motor)',
            defaultMetaphor: 'Nenhum passarinho nasce sabendo trançar um ninho redondinho no primeiro voo; ele busca uma palhinha hoje, outra amanhã, e cada tentativa torta treina o bico para construir uma casa firme e quentinha.',
            defaultQuestion: 'Qual habilidade nova você está treinando aos pouquinhos, um passinho de cada vez?',
            challengeAct: 'amassou a folha frustrado porque a letra, o desenho ou a melodia ainda não saía firme como imaginava.',
            breathCue: 'abriu e fechou as mãozinhas devagar três vezes, relaxando os dedos com doçura.'
        },
        correcao_vela_barquinho: {
            label: '585. O Vento Que Ensina a Ajustar a Vela (Lidar com Correções Sem Se Fechar)',
            defaultMetaphor: 'Quando o capitão do vento mostra que a vela do barquinho entortou um pouco, ele não quer afundar o barco — está apenas ajudando a virar o leme na direção certa para navegar mais longe.',
            defaultQuestion: 'Qual dica carinhosa de alguém já te ajudou a fazer algo ficar ainda mais legal?',
            challengeAct: 'sentiu as bochechas esquentarem e quis se esconder quando recebeu uma orientação para refazer a atividade.',
            breathCue: 'puxou o ar calmo pelo nariz como brisa no mar e soltou devagar aceitando aprender sem pressa.'
        },
        esperanca_arco_iris_chuva: {
            label: '586. O Arco-Íris Que Mora Depois da Chuva Mansa (Esperança Após Dia Difícil)',
            defaultMetaphor: 'Mesmo quando o céu passa o dia inteiro cinzento e molhado, lá em cima das nuvens o sol continua quentinho esperando a hora certa de pintar sete cores brilhantes no horizonte.',
            defaultQuestion: 'Que cor bonita do arco-íris você quer guardar perto do travesseiro para acordar amanhã?',
            challengeAct: 'deitou sentindo que nada tinha dado muito certo durante o dia e que o desânimo pesava nos ombros.',
            breathCue: 'respirou fundo imaginando uma luz dourada bem quentinha aquecendo o centro do peito.'
        },
        relaxamento_gatinho_espreguica: {
            label: '587. O Gatinho Que Espreguiça Patinha por Patinha (Alívio de Tensão & Tiques)',
            defaultMetaphor: 'Antes de dormir no tapete macio, o gatinho estica bem forte os ombros, o pescoço e as patinhas — e depois solta tudo de uma vez como manteiga derretendo ao sol da tarde.',
            defaultQuestion: 'Qual parte do seu corpo ficou mais molinha e confortável agora depois de espreguiçar?',
            challengeAct: 'percebeu o pescoço e as mãozinhas piscando ou repuxando de cansaço acumulado no fim do dia.',
            breathCue: 'esticou os dedinhos por três segundos suaves e soltou num suspiro comprido e derretido.'
        },
        aceitar_ajuda_formiguinhas: {
            label: '588. As Formiguinhas Que Carregam Juntas a Folha Maior (Pedir e Aceitar Ajuda)',
            defaultMetaphor: 'A formiguinha sozinha não precisa levantar o galho inteiro nas costas; quando chama mais duas amigas, o peso vira brincadeira leve e todas chegam felizes no formigueiro antes do anoitecer.',
            defaultQuestion: 'Para quem você pode estender a mão com confiança quando alguma coisa parecer pesada demais?',
            challengeAct: 'tentou carregar tudo sozinho sem contar para ninguém e acabou chorando quando a torre caiu.',
            breathCue: 'apoiou as costas bem macias no colchão, sentindo que está seguro e amparado.'
        },
        calma_arvore_apresentacao: {
            label: '589. A Árvore Que Fala Devagar Com o Vento (Calma Antes de Apresentações)',
            defaultMetaphor: 'Quando precisa mostrar sua copa bonita para a floresta, o ipê não corre nem se assusta; ele finca as raízes fundas no chão e deixa cada folha balançar no seu ritmo tranquilo.',
            defaultQuestion: 'Como você sente seus pés firmes no chão como raízes fortes quando precisa falar ou ler?',
            challengeAct: 'sentiu borboletas voando rápido na barriga ao pensar em falar ou ler na frente da turma.',
            breathCue: 'encheu a barriga como um balão sereno e soprou bem devagarinho até as borboletas pousarem.'
        },
        transicao_duas_margens_rio: {
            label: '590. As Duas Margens do Mesmo Rio Tranquilo (Transição Entre Casas & Rotinas)',
            defaultMetaphor: 'Um rio bonito sempre tem duas margens cheias de flores e árvores que cuidam da mesma água — atravessar a pontezinha de um lar para o outro não diminui o amor, só dobra o cuidado ao redor.',
            defaultQuestion: 'O que você mais gosta de levar no coração quando vai de um cantinho querido para outro?',
            challengeAct: 'ficou quieto e apreensivo na hora de arrumar a mochila para trocar de casa ou rotina na semana.',
            breathCue: 'abraçou o travesseiro com ternura e sentiu o fio dourado ligando todos os lugares onde é amado.'
        },
        verdade_ponte_consertada: {
            label: '591. A Ponte de Madeira Consertada com Carinho (Assumir Erros e Dizer a Verdade)',
            defaultMetaphor: 'Quando uma tábua da ponte escorrega, esconder debaixo do tapete só deixa o passo bambinho; colocar o prego da verdade conserta o caminho na hora e deixa todo mundo caminhar com confiança.',
            defaultQuestion: 'Como o coração fica mais leve depois que a gente conta a verdade e recebe um abraço acolhedor?',
            challengeAct: 'ficou com medo de contar o que quebrou ou errou, temendo perder o sorriso de quem ama.',
            breathCue: 'soltou o ar devagarinho sentindo alívio no peito e lembrando que erros são consertáveis.'
        },
        curiosidade_corujinha_porques: {
            label: '592. A Corujinha Colecionadora de Por Quês (Curiosidade Sem Medo de Perguntar)',
            defaultMetaphor: 'Cada pergunta que sai do bico da corujinha é uma estrelinha nova no mapa do céu; ninguém nasce sabendo todas as respostas, e perguntar é a chave mágica que abre portas escondidas.',
            defaultQuestion: 'Qual pergunta curiosa sobre as estrelas ou sobre os bichinhos você gostaria de descobrir amanhã?',
            challengeAct: 'engoliu a dúvida e ficou calado com receio de acharem sua pergunta simples demais.',
            breathCue: 'sorriu bem mansinho e guardou suas ideias bonitas numa nuvem fofinha para o dia seguinte.'
        },
        gentileza_concha_joaninha: {
            label: '593. As Mãos em Concha Que Protegem a Joaninha (Cuidado Com Vidas Pequenas)',
            defaultMetaphor: 'A força verdadeira não precisa apertar nem assustar; quando os dedos se curvam feito concha morna, até uma joaninha pequenina confia em pousar na palma da mão sem medo de voar.',
            defaultQuestion: 'Que gesto bem delicado você consegue fazer hoje para cuidar de algo pequeno?',
            challengeAct: 'quase assustou um bichinho ou amassou uma flor na pressa de tocar com muita força.',
            breathCue: 'abriu as palmas das mãos viradas para cima na cama, bem leves, mornas e serenas.'
        },
        foco_abelhinha_uma_flor: {
            label: '594. A Abelhinha Visitando Uma Flor de Cada Vez (Foco & Atenção Plena)',
            defaultMetaphor: 'Se a abelhinha tentar beber o néctar de dez flores no mesmo segundo, fica tonta e derrama tudo; quando pousa tranquila numa pétala de cada vez, enche o potinho de mel dourado sem cansar as asas.',
            defaultQuestion: 'Qual é a única coisinha gostosa que a gente precisa fazer agora: apenas descansar e sonhar?',
            challengeAct: 'tentou fazer três brincadeiras ao mesmo tempo e ficou irritado sem conseguir terminar nenhuma.',
            breathCue: 'acompanhou apenas uma respiração lenta de cada vez, bem devagar, sem pular para a próxima.'
        },
        seguranca_farol_aceso: {
            label: '595. O Farol Aceso Esperando o Barquinho Voltar (Confiança Quando Pais Saem)',
            defaultMetaphor: 'Mesmo quando o barquinho precisa navegar por algumas horas no mar do trabalho, o farol da casa fica sempre aceso com luz dourada e firme, guiando a volta segura para o abraço do reencontro.',
            defaultQuestion: 'O que você mais gosta de fazer primeiro quando nos reencontramos depois do trabalho?',
            challengeAct: 'segurou firme na porta sentindo saudade antecipada quando os adultos precisaram sair.',
            breathCue: 'sentiu o calorzinho do coração aceso feito farol tranquilo e respirou fundo até acalmar.'
        },
        alegria_cofrinho_gotinhas: {
            label: '596. O Cofrinho de Gotinhas Douradas (Celebrar Pequenas Conquistas)',
            defaultMetaphor: 'Um lago enorme não nasce de uma cachoeira gigante num segundo só; ele enche com pequenas gotinhas douradas que caem todo dia — cada tentativa gentil de hoje já vale uma moedinha de luz.',
            defaultQuestion: 'Qual pequena conquista de hoje merece brilhar dentro do seu cofrinho de sonhos?',
            challengeAct: 'achou que o seu esforço tinha sido pequeno demais comparado com o dos irmãos ou colegas.',
            breathCue: 'sorriu de olhos fechados sentindo paz com tudo o que conseguiu viver hoje.'
        },
        filtro_conchas_sons: {
            label: '597. As Conchas Macias Para Sons Altos (Hipersensibilidade Auditiva & Sensorial)',
            defaultMetaphor: 'Quando o mar lá fora faz barulho demais, o peixinho inteligente entra na concha nacarada onde todo som vira música abafada de ninar, protegendo os ouvidos sensíveis como um abraço silencioso.',
            defaultQuestion: 'Que som bem baixinho e gostoso faz seus ouvidos se sentirem em casa agora?',
            challengeAct: 'tapou as orelhas e ficou agitado quando muitos sons altos aconteceram ao mesmo tempo.',
            breathCue: 'ouviu o som suave da própria respiração entrando e saindo bem macia no silêncio do quarto.'
        },
        paciencia_danca_estrelas: {
            label: '598. A Dança das Estrelas Que Piscam na Sua Vez (Esperar a Vez na Roda)',
            defaultMetaphor: 'No céu noturno, se todas as estrelas acendessem ao mesmo tempo com força máxima, ninguém veria o desenho das constelações; cada uma pisca na sua vez para a noite ficar harmoniosa e linda.',
            defaultQuestion: 'Como fica divertido brincar em grupo quando cada amigo tem o seu momento de brilhar?',
            challengeAct: 'cortou a fala dos colegas e ficou impaciente esperando sua vez de jogar na roda.',
            breathCue: 'puxou o ar contando devagar até quatro e soltou esperando a estrela seguinte piscar.'
        },
        coragem_escudo_folhas_nao: {
            label: '599. O Escudo de Folhas Leves Que Diz Não Com Doçura (Assertividade Infantil)',
            defaultMetaphor: 'Ter educação não significa dizer sim para tudo o que machuca ou incomoda; o cervo da floresta usa uma voz firme e gentil ao mesmo tempo para avisar seus limites e continuar em paz.',
            defaultQuestion: 'Qual frase educada e firme você sabe usar quando precisa proteger a sua brincadeira?',
            challengeAct: 'entregou seu brinquedo favorito sem querer ou entrou numa brincadeira perigosa só para agradar.',
            breathCue: 'endireitou os ombros com serenidade, inspirou fundo e soltou o ar sentindo respeito por si mesmo.'
        },
        gratidao_cesta_estrelada: {
            label: '600. A Cesta Estrelada de Boas Lembranças (Gratidão Noturna & Fechamento do Dia)',
            defaultMetaphor: 'Antes de fechar a janela do dia, o guardião da noite recolhe três momentos gostosos — um sorriso, uma descoberta e um carinho — e coloca na cesta de estrelas para perfumar todos os sonhos.',
            defaultQuestion: 'Quais são as três coisinhas boas do dia de hoje que você quer guardar na sua cesta de estrelas?',
            challengeAct: 'ficou repassando apenas o único momento chato da tarde antes de deitar, esquecendo todo o resto do dia.',
            breathCue: 'soltou o último pensamento cansado no travesseiro e fechou os olhos sorrindo em paz.'
        }
    };

    // =========================================================================
    // 2. 20 CENÁRIOS POÉTICOS BRASILEIROS E CÓSMICOS
    // =========================================================================
    const STORY_SCENARIOS = {
        cerrado: {
            label: 'Cerrado & Animais Brasileiros',
            opening: 'Quando o sol alaranjado se escondeu atrás das chapadas silenciosas do Cerrado, o vento morno passou penteando o capim-dourado e espalhando perfume de flor de pequi.',
            guide: 'um Lobo-Guará de passos macios e olhar muito calmo, amigo de uma corujinha-buraqueira sonolenta',
            closing: 'Nas veredas cristalinas, os buritis balançavam devagarinho, o Lobo-Guará se enroscou na relva macia e todo o Cerrado respirou num silêncio doce e profundo.'
        },
        pantanal: {
            label: 'Pantanal & Floresta das Águas Calmas',
            opening: 'À beira de uma baía espelhada do Pantanal onde vitórias-régias flutuavam como berços verdes gigantes, pequenas gotas de orvalho começavam a brilhar sob o luar prateado.',
            guide: 'uma Lontra gentil de pelo aveludado e um tuiuiú sábio de bico longo que sabia o momento exato de fechar as asas e dormir',
            closing: 'A água morna continuou cantando baixinho entre os camalotes, embalando cada peixinho e cada garça num sono sereno até o amanhecer.'
        },
        mata_atlantica: {
            label: 'Mata Atlântica & Mico-Leão Dourado',
            opening: 'Entre bromélias orvalhadas e orquídeas perfumadas nas encostas da Serra do Mar, os vaga-lumes acendiam pequenas lanternas douradas enquanto a brisa da tardinha trazia frescor de terra úmida.',
            guide: 'um pequeno Mico-Leão Dourado de pelo macio e uma preguiçinha de três dedos que conhecia a arte de não ter pressa nenhuma',
            closing: 'As folhas compridas das samambaias formaram um teto verde protetor, guardando o sono de todos os bichinhos com ternura e abrigo absoluto.'
        },
        amazonia: {
            label: 'Floresta Amazônica & Rio Manso',
            opening: 'Debaixo das copas majestosas de sumaúmas milenares, onde o grande rio corria como um espelho de prata escura, o canto de uma juriti sonolenta ecoava mansinho pelas margens.',
            guide: 'um Boto-Rosa brincalhão que agora descansava na água rasa e um Bicho-Preguiça sereno com sorriso acolhedor',
            closing: 'O murmúrio das águas profundas e o aroma gostoso de castanheira embalaram a clareira inteira num repouso seguro e tranquilo.'
        },
        caatinga: {
            label: 'Caatinga Serenada & Tatu-Bola Paciente',
            opening: 'Ao cair da noite no sertão, quando o calor forte do dia deu lugar a uma brisa deliciosa e fresca, os mandacarus abriram suas flores brancas sob uma abóbada de estrelas brilhantes.',
            guide: 'um Tatu-Bola de passos cuidadosos que sabia como se encolher feito bolinha para descansar em segurança total',
            closing: 'O luar iluminou as pedras acolhedoras da serra, e o silêncio manso do sertão envolveu cada toca num calorzinho de paz e abrigo.'
        },
        estrelas: {
            label: 'Viagem pelas Estrelas & Cruzeiro do Sul',
            opening: 'Lá no alto, onde as nuvens parecem travesseiros de algodão morno, um barquinho de madeira encantada deslizava silenciosamente pelo céu azul-profundo.',
            guide: 'a Estrela-Guia do Cruzeiro do Sul e uma pequena Lua crescente de sorriso acolhedor',
            closing: 'O barquinho ancorou numa nuvem macia e silenciosa, coberto por um lençol de poeira estelar morna que convidava os olhos a pesarem devagar.'
        },
        serra_canastra: {
            label: 'Serra da Canastra & Nascentes Cristalinas',
            opening: 'No alto dos campos de altitude da Canastra, onde o grande rio nasce mansinho como um fio de cristal entre pedras musgosas, uma névoa suave descia cobrindo as colinas de orvalho fresco.',
            guide: 'um Tamanduá-Bandeira de cauda imensa e felpuda, que se aconchegava numa curva do morro como um xale protetor',
            closing: 'A água da nascente continuou cantando uma canção de ninar milenar, e o vento puro da montanha guardou o descanso com paz incondicional.'
        },
        veadeiros: {
            label: 'Chapada dos Veadeiros & Jardim de Cristais',
            opening: 'Entre os cânions prateados e jardins secretos de flores do cerrado, pedras de quartzo refletiam a luz da lua cheia como pequenos vaga-lumes adormecidos.',
            guide: 'uma Arara-Canindé de penas aveludadas que pousava suave num galho alto para contemplar o silêncio do vale',
            closing: 'As cachoeiras distantes murmuravam um sussurro constante, embalando os pensamentos num ritmo lento de paz e serenidade.'
        },
        lencois: {
            label: 'Lençóis Maranhenses & Dunas de Vento Manso',
            opening: 'Sobre as dunas brancas como farinha fina, lagoas de água doce refletiam o céu estrelado enquanto o vento do mar soprava calmo e refrescante.',
            guide: 'um Maçarico-da-Praia de passos pequeninos que descansava na beira da água morna sem medo nenhum do mar',
            closing: 'O vento desenhou ondas suaves na areia branca e todo o areal adormeceu sob uma abóbada brilhante de constelações tranquilas.'
        },
        noronha: {
            label: 'Fernando de Noronha & Tartarugas Marinhas',
            opening: 'Nas águas mornas e esmeralda da Baía dos Porcos, as ondas beijavam as pedras vulcânicas com um ritmo de berço enquanto o pôr do sol dourava o Morro Dois Irmãos.',
            guide: 'uma Tartaruga-Marinha centenária de nado gracioso e olhar sereno, companheira de um golfinho brincalhão adormecido na enseada',
            closing: 'A maré mansa cobriu os corais com um véu morno de espuma branca, e o oceano inteiro sussurrou uma canção de ninar profunda.'
        },
        araucarias: {
            label: 'Floresta de Araucárias & Pinhão da Serra da Mantiqueira',
            opening: 'No alto dos contrafortes da Mantiqueira, onde copas de pinheiros ancestrais recortavam o céu límpido e frio, a brisa trazia cheiro gostoso de fogueira mansa e orvalho.',
            guide: 'uma Gralha-Azul sábia que descansava sobre um galho largo de pinheiro e um Esquilo serelepe aninhado num oco quentinho',
            closing: 'O manto de estrelas iluminou o topo das montanhas verdes, e o silêncio puro da serra guardou o descanso com calor e abrigo inabalável.'
        },
        jalapao: {
            label: 'Jalapão & Fervedouro de Águas Cristalinas',
            opening: 'No coração do cerrado dourado, onde a água pura brota da areia branca e não deixa ninguém afundar, o céu noturno refletia cada constelação num espelho d’água perfeito.',
            guide: 'uma Ariranha de pelo aveludado e passos tranquilos que conhecia o segredo de flutuar sem nenhum esforço',
            closing: 'A água morna do fervedouro continuou brotando num sussurro constante de borbulhas, embalando o corpinho numa sensação de leveza total.'
        },
        ilha_mel: {
            label: 'Ilha do Mel & Enseada dos Golfinhos Noturnos',
            opening: 'Na ponta da praia mansa da Ilha do Mel, onde o farol das Conchas gira um feixe suave sobre o mar prateado, a brisa do oceano soprava morna e perfumada de flor de restinga.',
            guide: 'um Golfinho-Cinza de respiração calma que nadava devagarinho acompanhado de uma Gaivota pousada na areia lisa',
            closing: 'As ondas pequenas beijaram a areia num ritmo manso de ninar, e o manto estrelado da baía cobriu o sono com tranquilidade absoluta.'
        },
        gruta_bonito: {
            label: 'Bonito & Nascente Cristalina do Rio Formoso',
            opening: 'Em meio às pedras de calcário azulado e matas silenciosas de Bonito, a nascente brotava tão pura e transparente que parecia água de vidro mágico sob a luz da lua.',
            guide: 'um Peixe-Piraputanga de cauda dourada que descansava sereno na sombra de uma planta aquática fresca',
            closing: 'A água continuou fluindo macia e silenciosa entre os seixos lisos, lavando todo o cansaço e ninando os pensamentos num sossego profundo.'
        },
        chapada_diamantina: {
            label: 'Chapada Diamantina & Poço Encantado Azul',
            opening: 'Entre paredões antigos de pedra dourada na Chapada Diamantina, um feixe manso de luar atravessava a gruta silenciosa iluminando águas tão azuis e imóveis que pareciam céu líquido.',
            guide: 'uma Coruja-Suindara de penas macias e voo sem nenhum ruído que velava o descanso do alto da fenda de pedra',
            closing: 'O silêncio antigo da serra abraçou cada pensamento cansado, transformando o peso do dia em calma profunda e duradoura.'
        },
        campos_gerais: {
            label: 'Campos Gerais & Cânion das Borboletas Azuis',
            opening: 'Nos campos ondulados de capim macio e araucárias antigas dos Campos Gerais, a neblina da tardinha descia como um lençol de lã branca cobrindo os vales silenciosos.',
            guide: 'um Veado-Campeiro de passos leves e orelhas atentas que escolhia a moita mais quentinha de capim para dormir',
            closing: 'Sob a manta suave da neblina estrelada, cada flor dobrou suas pétalas e o campo inteiro adormeceu embalado pela brisa serena.'
        },
        pampa_gaucho: {
            label: 'Pampa & Coxilhas Douradas do Sul',
            opening: 'Sobre as colinas verdes sem fim do Pampa, quando o vento minuano acalmava num sopro morno de fim de tarde, os quero-queros já recolhiam as asas nos ninhos de macega macia.',
            guide: 'um Graxaim-do-Campo de olhar dócil e rabo fofo que conhecia todas as estrelas que surgiam primeiro no horizonte largo',
            closing: 'O horizonte imenso cobriu-se de azul-escuro veludo e cada coxilha descansou num silêncio manso e acolhedor.'
        },
        manguezal_sereno: {
            label: 'Manguezal Sereno & Berçário das Marés Calmas',
            opening: 'Entre as raízes entrelaçadas de mangue vermelho que abraçavam as águas quietinhas da enseada, a maré da noite subia bem devagarinho como quem estica um lençol de seda prateada.',
            guide: 'um Guará-Vermelho de penas macias pousado no galho mais seguro e um caranguejo-uçá tranquilo descansando na beira da areia úmida',
            closing: 'A maré parou num espelho imóvel e estrelado, guardando cada peixinho e cada sonho num berço tranquilo até a aurora.'
        },
        restinga_lagoa: {
            label: 'Restinga Dourada & Lagoa da Lua Mansa',
            opening: 'Entre moitas de pitangueira da praia e dunas baixinhas de areia fresca, uma lagoa de água morna e escura espelhava o céu inteiro como um cobertor de vidro tranquilo.',
            guide: 'uma Corujinha-do-Campo silenciosa e um sabiá-da-praia que sabia cantar baixinho só com o murmúrio da brisa',
            closing: 'A brisa salgada acariciou as folhas da restinga e cada conchinha dormiu embalada pelo som distante das ondas.'
        },
        vale_neblina: {
            label: 'Vale da Neblina & Jardim das Samambaias',
            opening: 'Num vale silencioso entre montanhas antigas onde a neblina da tardinha descia como algodão doce, cada samambaia abria suas folhas verdes para recolher gotinhas frescas de orvalho.',
            guide: 'um Muriqui manso descansando no alto de uma árvore antiga e um vaga-lume de luz âmbar bem suave',
            closing: 'A neblina envolveu o vale num abraço macio de silêncio e todo o jardim repousou em segurança até o amanhecer.'
        }
    };

    let savedStories = [];
    let currentComposedStory = { title: '', text: '', question: '', theme: '', scenario: '', source: 'Modular Offline' };
    let lastStoryParams = null;
    let storyVariationSeed = 0;
    let amberFontSizeRem = 1.25;
    let amberLineHeight = 1.85;
    let amberFontFamily = 'serif';
    let activeAmberTheme = 'amber';
    let amberNarrateRate = 0.85;
    let amberAudioMode = 'brown';
    let amberAudioVolume = 30;
    let amberAutoScrollMs = 60;
    let amberPreferredVoiceURI = '';
    let amberBrightnessPct = 100;
    let amberMinimalBar = false;
    let amberBedtimeRitualCount = 0;
    let amberLastRitualDate = '';
    let amberReadingPositions = {};
    let customMetaphors = [];
    let scrollSaveDebounce = null;
    let autoScrollInterval = null;
    let isAutoScrolling = false;
    let isBreathePacerActive = false;
    let breathePacerInterval = null;
    let sleepTimerTimeout = null;
    let sleepCountdownInterval = null;
    let sleepEndTimeMs = 0;
    let wakeLockSentinel = null;
    let wakeLockDesired = false;
    let amberEventsBound = false;

    const AMBER_PREFS_KEY = 'dm_vault_amber_prefs';

    function loadAmberPrefs() {
        const C = global.VaultCore;
        if (!C || !C.store) return;
        const saved = C.store.get(AMBER_PREFS_KEY, null);
        if (saved && typeof saved === 'object') {
            if (saved.fontSizeRem) amberFontSizeRem = Math.max(0.85, Math.min(2.4, Number(saved.fontSizeRem)));
            if (saved.lineHeight) amberLineHeight = Math.max(1.4, Math.min(2.6, Number(saved.lineHeight)));
            if (saved.fontFamily === 'sans' || saved.fontFamily === 'serif') amberFontFamily = saved.fontFamily;
            if (saved.theme && AMBER_PALETTES[saved.theme]) activeAmberTheme = saved.theme;
            if (saved.narrateRate) amberNarrateRate = Math.max(0.6, Math.min(1.2, Number(saved.narrateRate)));
            if (saved.audioMode) amberAudioMode = String(saved.audioMode);
            if (saved.audioVolume !== undefined) amberAudioVolume = Math.max(0, Math.min(100, Number(saved.audioVolume)));
            if (saved.autoScrollMs) amberAutoScrollMs = Math.max(25, Math.min(120, Number(saved.autoScrollMs)));
            if (typeof saved.preferredVoiceURI === 'string') amberPreferredVoiceURI = saved.preferredVoiceURI;
            if (saved.brightnessPct !== undefined) amberBrightnessPct = Math.max(45, Math.min(100, Number(saved.brightnessPct)));
            if (typeof saved.minimalBar === 'boolean') amberMinimalBar = saved.minimalBar;
            if (Number.isFinite(Number(saved.bedtimeRitualCount))) amberBedtimeRitualCount = Math.max(0, Number(saved.bedtimeRitualCount));
            if (typeof saved.lastRitualDate === 'string') amberLastRitualDate = saved.lastRitualDate;
            if (saved.readingPositions && typeof saved.readingPositions === 'object') {
                amberReadingPositions = Object.assign({}, saved.readingPositions);
            }
            if (saved.lastStoryParams && typeof saved.lastStoryParams === 'object') {
                lastStoryParams = Object.assign({}, saved.lastStoryParams);
            }
            if (saved.lastComposedStory && typeof saved.lastComposedStory === 'object' && saved.lastComposedStory.text) {
                currentComposedStory = Object.assign({}, saved.lastComposedStory);
            }
            if (Array.isArray(saved.customMetaphors)) {
                customMetaphors = saved.customMetaphors.slice(0, 40);
            }
        }
    }

    function saveAmberPrefs() {
        const C = global.VaultCore;
        if (!C || !C.store) return;
        const posKeys = Object.keys(amberReadingPositions);
        if (posKeys.length > 40) {
            posKeys.slice(0, posKeys.length - 40).forEach((k) => delete amberReadingPositions[k]);
        }
        const payload = {
            fontSizeRem: amberFontSizeRem,
            lineHeight: amberLineHeight,
            fontFamily: amberFontFamily,
            theme: activeAmberTheme,
            narrateRate: amberNarrateRate,
            audioMode: amberAudioMode,
            audioVolume: amberAudioVolume,
            autoScrollMs: amberAutoScrollMs,
            preferredVoiceURI: amberPreferredVoiceURI,
            brightnessPct: amberBrightnessPct,
            minimalBar: amberMinimalBar,
            bedtimeRitualCount: amberBedtimeRitualCount,
            lastRitualDate: amberLastRitualDate,
            readingPositions: amberReadingPositions,
            lastStoryParams,
            lastComposedStory: (currentComposedStory && currentComposedStory.text) ? currentComposedStory : null,
            customMetaphors: customMetaphors.slice(0, 40)
        };
        try {
            C.store.set(AMBER_PREFS_KEY, payload);
        } catch (err) {
            // Recuperação offline em caso de QuotaExceededError: compacta posições e remove cache redundante de texto
            const keys = Object.keys(amberReadingPositions);
            if (keys.length > 10) {
                keys.slice(0, keys.length - 10).forEach((k) => delete amberReadingPositions[k]);
            }
            payload.readingPositions = amberReadingPositions;
            payload.lastComposedStory = null;
            try { C.store.set(AMBER_PREFS_KEY, payload); } catch (_) {}
        }
    }

    // =========================================================================
    // 3. SINTETIZADOR ACÚSTICO WEB AUDIO API PRÉ-SONO (OFFLINE NATIVO)
    // =========================================================================
    let audioCtx = null;
    let soundSourceNode = null;
    let soundGainNode = null;
    let isRelaxAudioPlaying = false;
    let stopAudioFadeTimeout = null;

    function getOrCreateAudioContext() {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) {
            throw new Error('Web Audio API indisponível neste navegador.');
        }
        if (!audioCtx) {
            audioCtx = new AudioContextClass();
        }
        if (audioCtx.state === 'suspended') {
            audioCtx.resume().catch(() => {});
        }
        return audioCtx;
    }

    function startRelaxationAudio(mode = 'brown') {
        let ctx;
        try {
            ctx = getOrCreateAudioContext();
        } catch (err) {
            if (global.VaultCore && global.VaultCore.toast) {
                global.VaultCore.toast(err.message || 'Áudio Web Audio indisponível neste dispositivo.', 'warning');
            }
            return;
        }
        if (stopAudioFadeTimeout) {
            clearTimeout(stopAudioFadeTimeout);
            stopAudioFadeTimeout = null;
        }
        if (soundSourceNode) {
            try { soundSourceNode.stop(); soundSourceNode.disconnect(); } catch (_) {}
            soundSourceNode = null;
        }

        const durationSec = mode === 'wave' ? 6 : 4;
        const bufferSize = ctx.sampleRate * durationSec;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);

        if (mode === 'brown') {
            // Ruído Marrom Profundo com integração
            let lastOut = 0.0;
            for (let i = 0; i < bufferSize; i++) {
                const white = Math.random() * 2 - 1;
                output[i] = (lastOut + (0.02 * white)) / 1.02;
                lastOut = output[i];
                output[i] *= 3.5;
            }
        } else if (mode === 'rain') {
            // Chuva Mansa na Mata (Ruído rosa com modulação estocástica)
            let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
            for (let i = 0; i < bufferSize; i++) {
                const white = Math.random() * 2 - 1;
                b0 = 0.99886 * b0 + white * 0.0555179;
                b1 = 0.99332 * b1 + white * 0.0750759;
                b2 = 0.96900 * b2 + white * 0.1538520;
                b3 = 0.86650 * b3 + white * 0.3104856;
                b4 = 0.55000 * b4 + white * 0.5329522;
                b5 = -0.7616 * b5 - white * 0.0168980;
                output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
                b6 = white * 0.115926;
            }
        } else if (mode === 'wave') {
            // Ondas Noturnas Suaves (maré mansa com ciclo lento de 6 segundos)
            let lastOut = 0.0;
            for (let i = 0; i < bufferSize; i++) {
                const white = Math.random() * 2 - 1;
                output[i] = (lastOut + (0.02 * white)) / 1.02;
                lastOut = output[i];
                const waveCycle = Math.sin((i / bufferSize) * Math.PI * 2);
                const waveMod = (waveCycle * 0.42 + 0.58);
                output[i] *= waveMod * 3.2;
            }
        } else {
            // Grilos & Brisa do Cerrado
            let lastOut = 0.0;
            for (let i = 0; i < bufferSize; i++) {
                const white = Math.random() * 2 - 1;
                output[i] = (lastOut + (0.015 * white)) / 1.015;
                lastOut = output[i];
                const cricketPulse = (i % (ctx.sampleRate / 8) < (ctx.sampleRate / 24)) ? (Math.sin(i * 0.3) * 0.08) : 0;
                output[i] = output[i] * 1.8 + cricketPulse;
            }
        }

        // Aplica janela cosseno suave de 50ms nas extremidades para eliminar cliques de loop
        const fadeLen = Math.floor(ctx.sampleRate * 0.05);
        for (let i = 0; i < fadeLen; i++) {
            const factor = 0.5 * (1 - Math.cos((i / fadeLen) * Math.PI));
            output[i] *= factor;
            output[bufferSize - 1 - i] *= factor;
        }

        const source = ctx.createBufferSource();
        source.buffer = noiseBuffer;
        source.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = mode === 'brown' ? 320 : (mode === 'rain' ? 800 : (mode === 'wave' ? 420 : 650));

        soundGainNode = ctx.createGain();
        const volSlider = document.getElementById('audio-volume-slider');
        const volVal = volSlider ? parseInt(volSlider.value, 10) / 100 : 0.3;
        soundGainNode.gain.setValueAtTime(0.0001, ctx.currentTime);
        soundGainNode.gain.linearRampToValueAtTime(volVal * 0.22, ctx.currentTime + 0.15);

        source.connect(filter);
        filter.connect(soundGainNode);
        soundGainNode.connect(ctx.destination);

        source.start();
        soundSourceNode = source;
        isRelaxAudioPlaying = true;
        updateAudioControlsUI(true);
    }

    function stopRelaxationAudio() {
        if (stopAudioFadeTimeout) {
            clearTimeout(stopAudioFadeTimeout);
            stopAudioFadeTimeout = null;
        }
        if (soundGainNode && audioCtx && audioCtx.state === 'running') {
            try {
                soundGainNode.gain.setValueAtTime(soundGainNode.gain.value, audioCtx.currentTime);
                soundGainNode.gain.linearRampToValueAtTime(0.0001, audioCtx.currentTime + 0.2);
            } catch (_) {}
        }
        const nodeToStop = soundSourceNode;
        soundSourceNode = null;
        stopAudioFadeTimeout = setTimeout(() => {
            stopAudioFadeTimeout = null;
            if (nodeToStop) {
                try { nodeToStop.stop(); nodeToStop.disconnect(); } catch (_) {}
            }
        }, 220);
        isRelaxAudioPlaying = false;
        updateAudioControlsUI(false);
    }

    function setRelaxationVolume(valPercent) {
        if (!soundGainNode || !audioCtx) return;
        const norm = Math.max(0, Math.min(1, valPercent / 100));
        soundGainNode.gain.setValueAtTime(norm * 0.22, audioCtx.currentTime);
    }

    function updateAudioControlsUI(playing) {
        const icon = document.getElementById('audio-play-icon');
        const label = document.getElementById('audio-play-label');
        if (icon) icon.textContent = playing ? '■' : '▶';
        if (label) label.textContent = playing ? 'Pausar Som' : 'Áudio Relaxante';
    }

    function clearSleepCountdownUI() {
        if (sleepCountdownInterval) {
            clearInterval(sleepCountdownInterval);
            sleepCountdownInterval = null;
        }
        sleepEndTimeMs = 0;
        const cdEl = document.getElementById('amber-sleep-countdown');
        if (cdEl) {
            cdEl.textContent = '';
            cdEl.classList.add('hidden');
        }
    }

    function setSleepTimer(minutes) {
        if (sleepTimerTimeout) {
            clearTimeout(sleepTimerTimeout);
            sleepTimerTimeout = null;
        }
        clearSleepCountdownUI();
        if (!minutes || minutes <= 0) {
            if (global.VaultCore) global.VaultCore.toast('Sleep timer desativado.', 'info', 1600);
            return;
        }

        sleepEndTimeMs = Date.now() + minutes * 60 * 1000;
        const cdEl = document.getElementById('amber-sleep-countdown');
        const updateCountdown = () => {
            if (!cdEl || !sleepEndTimeMs) return;
            const remMs = Math.max(0, sleepEndTimeMs - Date.now());
            const totalSec = Math.ceil(remMs / 1000);
            const mm = String(Math.floor(totalSec / 60)).padStart(2, '0');
            const ss = String(totalSec % 60).padStart(2, '0');
            cdEl.textContent = `⏳ ${mm}:${ss}`;
            cdEl.classList.remove('hidden');
        };
        updateCountdown();
        sleepCountdownInterval = setInterval(updateCountdown, 1000);

        sleepTimerTimeout = setTimeout(() => {
            clearSleepCountdownUI();
            stopSpeechNarration();
            stopAutoScroll();

            if (soundGainNode && audioCtx && isRelaxAudioPlaying) {
                // Fade out exponencial suave de 15 segundos calibrado para Web Audio API
                try {
                    const currGain = Math.max(0.0001, soundGainNode.gain.value);
                    soundGainNode.gain.setValueAtTime(currGain, audioCtx.currentTime);
                    soundGainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 15);
                } catch (_) {
                    soundGainNode.gain.value = 0.0001;
                }
                setTimeout(() => {
                    stopRelaxationAudio();
                    if (global.VaultCore) global.VaultCore.toast('Timer de sono concluído: áudio desligado suavemente.', 'info', 3000);
                }, 15000);
            } else if (global.VaultCore) {
                global.VaultCore.toast('Timer de sono concluído: descanso noturno preservado.', 'info', 3000);
            }
        }, minutes * 60 * 1000);

        if (global.VaultCore) {
            global.VaultCore.toast(`Sleep timer ativado para ${minutes} minutos com desligamento suave.`, 'success', 2500);
        }
    }

    // =========================================================================
    // 4. PALETAS TÉRMICAS LOW-BLUE-LIGHT DO LEITOR NOTURNO
    // =========================================================================
    const AMBER_PALETTES = {
        amber: {
            bg: '#110b06',
            text: '#f5d5a3',
            title: '#fbdca8',
            boxBg: '#1b1209',
            boxBorder: 'rgba(146, 64, 14, 0.4)'
        },
        candle: {
            bg: '#130803',
            text: '#fed7aa',
            title: '#ffedd5',
            boxBg: '#1f0c05',
            boxBorder: 'rgba(234, 88, 12, 0.4)'
        },
        red: {
            bg: '#0c0402',
            text: '#fca5a5',
            title: '#f87171',
            boxBg: '#180806',
            boxBorder: 'rgba(185, 28, 28, 0.4)'
        },
        sage: {
            bg: '#07100b',
            text: '#bbf7d0',
            title: '#86efac',
            boxBg: '#0c1a11',
            boxBorder: 'rgba(5, 150, 105, 0.4)'
        },
        sepia: {
            bg: '#14100c',
            text: '#e7d8c9',
            title: '#f5ebe0',
            boxBg: '#1c1611',
            boxBorder: 'rgba(168, 140, 116, 0.4)'
        },
        dark: {
            bg: '#020617',
            text: '#cbd5e1',
            title: '#f1f5f9',
            boxBg: '#0f172a',
            boxBorder: 'rgba(51, 65, 85, 0.6)'
        }
    };

    function applyAmberThermalPalette(themeKey) {
        if (AMBER_PALETTES[themeKey]) activeAmberTheme = themeKey;
        const pal = AMBER_PALETTES[activeAmberTheme] || AMBER_PALETTES.amber;
        const reader = document.getElementById('amber-night-reader');
        const stickyBar = document.getElementById('amber-reader-sticky-bar');
        const title = document.getElementById('amber-reader-title');
        const body = document.getElementById('amber-reader-body');
        const qBox = document.getElementById('amber-reader-question-box');
        const qText = document.getElementById('amber-reader-question');

        if (reader) reader.style.backgroundColor = pal.bg;
        if (stickyBar) {
            stickyBar.style.backgroundColor = pal.bg;
            stickyBar.style.borderColor = pal.boxBorder;
        }
        if (title) title.style.color = pal.title;
        if (body) body.style.color = pal.text;
        if (qBox) {
            qBox.style.backgroundColor = pal.boxBg;
            qBox.style.borderColor = pal.boxBorder;
        }
        if (qText) qText.style.color = pal.title;

        document.querySelectorAll('[data-amber-theme]').forEach((btn) => {
            const isSel = btn.getAttribute('data-amber-theme') === activeAmberTheme;
            btn.classList.toggle('ring-2', isSel);
            btn.classList.toggle('ring-amber-400', isSel);
            btn.classList.toggle('font-bold', isSel);
        });
        saveAmberPrefs();
    }

    function loadStories() {
        const C = global.VaultCore;
        if (!C || !C.store) return;
        const arr = C.store.get(C.STORAGE_KEYS.CONTOS, []);
        savedStories = Array.isArray(arr)
            ? arr.filter(s => s && typeof s === 'object' && s.title && s.text)
            : [];
    }

    function saveStories() {
        const C = global.VaultCore;
        if (!C || !C.store) return;
        try {
            C.store.set(C.STORAGE_KEYS.CONTOS, savedStories);
            if (typeof C.updateStorageMeter === 'function') C.updateStorageMeter();
        } catch (err) {
            console.error('[Contos] Erro ao salvar biblioteca no LocalStorage:', err);
            if (C && C.toast) {
                C.toast('Espaço local cheio ao salvar conto. Exporte o backup .JSON ou o Livreto .HTML.', 'warning', 3500);
            }
        }
    }

    // =========================================================================
    // 5. MOTOR MODULAR OFFLINE DE GERAÇÃO EM 4 ATOS
    // =========================================================================
    function composeModularStory(params) {
        const th = STORY_THEMES[params.themeKey] || STORY_THEMES.frustracao;
        const sc = STORY_SCENARIOS[params.scenarioKey] || STORY_SCENARIOS.cerrado;
        const protagonist = params.childName ? params.childName : 'pequeno(a) viajante';
        const ageNum = Number(params.childAge) || 5;

        let paceNote = '';
        let bridgeClosing = '';
        if (ageNum <= 4) {
            paceNote = 'Cada palavra soava redonda, curtinha e mansa como um balanço devagar no colo.';
            bridgeClosing = 'Agora, com os olhinhos ficando bem pesadinhos, macios e quentinhos, só restava o aconchego do travesseiro e um sono manso até o sol voltar.';
        } else if (ageNum <= 7) {
            paceNote = 'O silêncio gostoso da noite deixava cada pensamento desacelerar sem nenhuma pressa.';
            bridgeClosing = 'Agora, com as pálpebras ficando pesadas, calmas e protegidas, só restava o aconchego do travesseiro e a certeza de que amanhã será um dia gentil.';
        } else {
            paceNote = 'A quietude da noite abria um espaço sereno para observar os pensamentos de longe, sem precisar resolver nada antes de dormir.';
            bridgeClosing = 'Com a respiração profunda e os músculos completamente soltos no colchão, a mente sabia que podia entregar o dia inteiro ao descanso reparador.';
        }

        const scShort = sc.label.split('&')[0].trim();
        const thShort = (th.label.split('. ').slice(1).join('. ').split('(')[0] || 'Calma Noturna').trim();
        const titleTemplates = [
            `${params.childName ? params.childName + ' e ' : 'O Segredo d'}o Descanso em ${scShort}`,
            `${params.childName ? params.childName + ': ' : ''}${thShort} sob o Céu de ${scShort}`,
            `${params.childName ? params.childName + ' e ' : ''}A Noite Serena em ${scShort} (${thShort})`,
            `${params.childName ? params.childName + ' — ' : ''}Conto de Ninar em ${scShort}`
        ];
        const title = titleTemplates[storyVariationSeed % titleTemplates.length];

        const walkVariants = [
            `Ali caminhava ${protagonist}, sentindo o frescor da noite sob os pés e observando as primeiras luzes douradas e calmas do entardecer.`,
            `Por aquela trilha macia seguia ${protagonist}, ouvindo o vento conversar baixinho com as folhas enquanto o céu trocava o azul por um manto estrelado.`,
            `Naquele cantinho protegido estava ${protagonist}, sentindo a temperatura gostosa da noite e reparando em como tudo na natureza ia diminuindo o passo.`,
            `Sob aquele céu calmo descansava ${protagonist}, percebendo como as cores fortes do dia davam lugar a um abraço suave de quietude.`,
            `Junto à margem quieta parou ${protagonist}, notando como os sons agitados da tarde iam derretendo num murmúrio lento de descanso.`,
            `Embaixo da copa acolhedora sentou-se ${protagonist}, sentindo o chão firme e seguro enquanto as primeiras estrelas piscavam bem devagar.`
        ];
        const guideVariants = [
            `Foi então que se aproximou ${sc.guide}. Com voz baixinha e acolhedora, mostrou um segredo da natureza: "${params.metaphor}".`,
            `Bem nessa hora, chegou bem devagarinho ${sc.guide}. Com olhar manso e sorriso tranquilo, partilhou um ensinamento sereno: "${params.metaphor}".`,
            `Então apareceu sem pressa ${sc.guide}, sentou-se ao lado na relva morna e sussurrou uma sabedoria antiga: "${params.metaphor}".`,
            `De repente, bem mansinho, juntou-se ${sc.guide}, piscou devagar e contou baixinho um segredo bonito: "${params.metaphor}".`,
            `Sem fazer nenhum barulho, aproximou-se ${sc.guide}, ajeitou-se por perto e confiou um segredo gentil: "${params.metaphor}".`,
            `Logo ali surgiu ${sc.guide}, respirando no mesmo ritmo calmo da noite, e revelou uma verdade serena: "${params.metaphor}".`
        ];
        const somaticClosings = [
            'Os dedinhos dos pés ficaram bem soltos, a barriga ficou morna e macia como nuvem, e os ombros derreteram suaves sobre o travesseiro.',
            'Cada músculo das pernas descansou primeiro, depois os braços ficaram pesadinhos e fofos, e até a testa se desfez num sorriso calmo.',
            'A respiração embalou o peito como uma rede devagarinho, aquecendo as mãos quietas e deixando o corpo inteiro leve e protegido.'
        ];
        const vIdx = storyVariationSeed % walkVariants.length;
        const sIdx = storyVariationSeed % somaticClosings.length;

        const toneKey = params.tone || 'acolhedor';
        let toneBridge = '';
        if (toneKey === 'ludico') {
            toneBridge = 'Um brilho miudinho de encanto parecia piscar entre as folhas, como se a própria noite soprasse uma história só para fazer sorrir por dentro.';
        } else if (toneKey === 'somatico') {
            toneBridge = 'Todo o ambiente parecia convidar cada músculo do corpo a soltar o peso devagar, como uma rede macia balançando em câmera lenta.';
        }

        const act1 = `${sc.opening} ${paceNote}${toneBridge ? ' ' + toneBridge : ''} ${walkVariants[vIdx]}`;
        const act2 = `Mais cedo naquele dia, ${protagonist} ${th.challengeAct}`;
        const act3 = `${guideVariants[vIdx]} Juntos, praticaram a pausa mágica: ${protagonist} ${th.breathCue} Pouco a pouco, os ombros soltaram todo o peso e o coração encontrou um ritmo quentinho e seguro.`;
        const act4 = `${sc.closing} ${somaticClosings[sIdx]} ${bridgeClosing}`;

        const fullText = `${act1}\n\n${act2}\n\n${act3}\n\n${act4}`;
        const sigSrc = `${title}|${params.metaphor || ''}|${storyVariationSeed}`;
        let sigHash = 0;
        for (let hi = 0; hi < sigSrc.length; hi++) {
            sigHash = ((sigHash << 5) - sigHash + sigSrc.charCodeAt(hi)) | 0;
        }
        const deterministicId = `MOD-${params.themeKey || 'frustracao'}-${params.scenarioKey || 'cerrado'}-${ageNum}-${toneKey}-${Math.abs(sigHash).toString(36)}`;

        return {
            id: deterministicId,
            title,
            text: fullText,
            question: params.question,
            theme: th.label,
            scenario: sc.label,
            tone: toneKey,
            source: 'Motor Modular Offline'
        };
    }

    function buildStructuredGeminiPrompt(params) {
        const th = STORY_THEMES[params.themeKey] || STORY_THEMES.frustracao;
        const sc = STORY_SCENARIOS[params.scenarioKey] || STORY_SCENARIOS.cerrado;
        const who = params.childName ? `Protagonista/Referência: ${params.childName} (${params.childAge} anos)` : `Criança de ${params.childAge} anos`;

        const toneLabels = { acolhedor: 'Acolhedor Clássico', ludico: 'Lúdico & Imaginativo', somatico: 'Relaxamento Somático Profundo' };
        return [
            'Atue como um escritor de literatura infantil terapêutica e neuropsicólogo do desenvolvimento infantil.',
            `Escreva um CONTO NOTURNO DE INDUÇÃO AO SONO E REGULAÇÃO EMOCIONAL para ${who}.`,
            '',
            'PARÂMETROS CLÍNICOS E NARRATIVOS:',
            `- Tema Emocional do Dia: ${th.label}`,
            `- Cenário / Arquétipo: ${sc.label}`,
            `- Tom Narrativo Desejado: ${toneLabels[params.tone] || toneLabels.acolhedor}`,
            `- Metáfora Comportamental Central: ${params.metaphor}`,
            `- Pergunta Final de Conexão Afetiva (sussurrada antes de dormir): "${params.question}"`,
            '',
            'ESTRUTURA OBRIGATÓRIA EM 4 ATOS FLUIDOS (sem subtítulos técnicos no texto):',
            '1. Ambientação sensorial serena, cores quentes de entardecer/noite, redução gradual de estímulos.',
            '2. Breve desafio emocional acolhido sem julgamento nem moralismo.',
            '3. Encontro com a metáfora viva e uma microprática respiratória lúdica embutida na cena.',
            '4. Desfecho hipnótico suave (ritmo lento, relaxamento muscular progressivo sutil) encerrando com a pergunta reflexiva final.',
            '',
            'Tom: poético, brasileiro, seguro, afetuoso, adequado para leitura em voz baixa na hora de dormir (350 a 500 palavras).'
        ].join('\n');
    }

    async function generateWithGeminiLocal() {
        const C = global.VaultCore;
        if (typeof navigator !== 'undefined' && navigator.onLine === false) {
            C.toast('Sem conexão com a internet: utilizando o Motor Modular Offline em 4 Atos.', 'warning', 3500);
            return;
        }
        const keyInput = document.getElementById('ct-gemini-key');
        const apiKey = (keyInput ? keyInput.value : '').trim();

        if (!apiKey) {
            C.toast('Insira sua Gemini API Key local (salva apenas neste navegador) para usar a geração IA.', 'warning', 4200);
            return;
        }

        C.store.updateProfile({ geminiApiKey: apiKey });
        const params = collectStoryParams();
        const prompt = buildStructuredGeminiPrompt(params);
        const btn = document.getElementById('btn-ct-gemini-run');
        const origHtml = btn.innerHTML;

        try {
            btn.disabled = true;
            btn.innerHTML = `<i data-lucide="loader-2" class="w-4 h-4 animate-spin"></i><span>Tecendo conto inédito...</span>`;
            C.refreshIcons(btn);

            const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
            const resp = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{ role: 'user', parts: [{ text: prompt }] }],
                    generationConfig: {
                        temperature: 0.78,
                        maxOutputTokens: 1400
                    }
                })
            });

            if (!resp.ok) {
                const errData = await resp.json().catch(() => ({}));
                throw new Error((errData.error && errData.error.message) || `HTTP ${resp.status}`);
            }

            const data = await resp.json();
            const generatedText = (
                data.candidates &&
                data.candidates[0] &&
                data.candidates[0].content &&
                data.candidates[0].content.parts &&
                data.candidates[0].content.parts.map((p) => p.text || '').join('\n')
            ) || '';

            if (!generatedText.trim()) {
                throw new Error('Resposta vazia da API Gemini.');
            }

            const sc = STORY_SCENARIOS[params.scenarioKey] || STORY_SCENARIOS.cerrado;
            const th = STORY_THEMES[params.themeKey] || STORY_THEMES.frustracao;

            currentComposedStory = {
                title: `Conto Inédito — ${sc.label}`,
                text: generatedText.trim(),
                question: params.question,
                theme: th.label,
                scenario: sc.label,
                source: 'Gemini 2.5 Flash (Client-Side)'
            };

            saveAmberPrefs();
            renderStoryOutput();
            C.toast('Conto inédito gerado via Gemini 2.5 Flash!', 'success');
        } catch (err) {
            C.toast('Erro na chamada Gemini API: ' + err.message, 'error', 5000);
        } finally {
            btn.disabled = false;
            btn.innerHTML = origHtml;
            C.refreshIcons(btn);
        }
    }

    function collectStoryParams() {
        const nameEl = document.getElementById('ct-child-name');
        const ageEl = document.getElementById('ct-child-age');
        const themeEl = document.getElementById('ct-theme');
        const scEl = document.getElementById('ct-scenario');
        const toneEl = document.getElementById('ct-tone');
        const metaEl = document.getElementById('ct-metaphor');
        const qEl = document.getElementById('ct-question');

        return {
            childName: nameEl ? nameEl.value.trim() : '',
            childAge: ageEl ? (Number(ageEl.value) || 5) : 5,
            themeKey: themeEl ? themeEl.value : 'frustracao',
            scenarioKey: scEl ? scEl.value : 'cerrado',
            tone: toneEl ? toneEl.value : 'acolhedor',
            metaphor: metaEl ? metaEl.value.trim() : (STORY_THEMES.frustracao.defaultMetaphor),
            question: qEl ? qEl.value.trim() : (STORY_THEMES.frustracao.defaultQuestion)
        };
    }

    function updateModularAndPrompt(skipPersist = false) {
        const params = collectStoryParams();
        lastStoryParams = Object.assign({}, params);
        currentComposedStory = composeModularStory(params);
        const promptArea = document.getElementById('ct-prompt-output');
        if (promptArea) {
            promptArea.value = buildStructuredGeminiPrompt(params);
        }
        renderStoryOutput();
        if (!skipPersist) saveAmberPrefs();
    }

    function renderStoryOutput() {
        const C = global.VaultCore;
        const titleEl = document.getElementById('ct-story-title');
        const badgeEl = document.getElementById('ct-story-source-badge');
        const bodyEl = document.getElementById('ct-story-body');
        const qEl = document.getElementById('ct-story-question');

        if (!titleEl || !bodyEl) return;
        titleEl.textContent = currentComposedStory.title;
        if (badgeEl) badgeEl.textContent = currentComposedStory.source;

        const paragraphs = currentComposedStory.text
            .split(/\n\s*\n/)
            .map((p) => p.trim())
            .filter(Boolean);

        bodyEl.innerHTML = paragraphs
            .map((p) => `<p class="leading-relaxed text-amber-100/90 text-sm sm:text-base">${C.esc(p)}</p>`)
            .join('');

        if (qEl) qEl.textContent = currentComposedStory.question;
        const metaBar = document.getElementById('ct-story-meta-bar');
        if (metaBar && currentComposedStory.text) {
            const words = currentComposedStory.text.trim().split(/\s+/).filter(Boolean).length;
            const mins = Math.max(1, Math.round(words / 130));
            metaBar.textContent = `⏱️ ~${mins} min • ${words} palavras • ${currentComposedStory.scenario || 'Bioma Brasileiro'}`;
        }
    }

    // =========================================================================
    // 5.1. NARRADOR VOCAL SUAVE OFFLINE POR BLOCOS (WEB SPEECH API ROBUSTA)
    // =========================================================================
    let speechUtterance = null;
    let isSpeaking = false;
    let speechKeepAliveTimer = null;
    let speechWatchdogTimer = null;
    let speechChunkQueue = [];
    let speechChunkIdx = 0;
    let speechSessionId = 0;
    let cachedVoices = [];

    function populateVoices() {
        if ('speechSynthesis' in window) {
            try {
                cachedVoices = window.speechSynthesis.getVoices() || [];
                const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
                const sel = document.getElementById('amber-voice-select');
                if (sel) {
                    const ptVoices = cachedVoices.filter(v => v.lang && v.lang.toLowerCase().startsWith('pt'));
                    let list = ptVoices.length > 0 ? ptVoices : cachedVoices;
                    if (isOffline) {
                        const localList = list.filter(v => v.localService !== false);
                        if (localList.length > 0) list = localList;
                    }
                    const cur = amberPreferredVoiceURI || sel.value || '';
                    sel.innerHTML = '<option value="">Voz Automática (PT-BR)</option>' +
                        list.map((v) => `<option value="${String(v.voiceURI).replace(/"/g, '&quot;')}">${v.name} (${v.lang}${v.localService ? ' • Offline' : ''})</option>`).join('');
                    if (cur && list.some(v => v.voiceURI === cur)) {
                        sel.value = cur;
                    }
                }
            } catch (_) {}
        }
    }
    if ('speechSynthesis' in window) {
        populateVoices();
        if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
            window.speechSynthesis.onvoiceschanged = populateVoices;
        }
    }

    function clearNarratedParagraphHighlight() {
        document.querySelectorAll('#amber-reader-body p, #amber-reader-question-box').forEach((el) => {
            el.classList.remove('ring-1', 'ring-amber-500/40', 'bg-amber-500/10', 'rounded-xl', 'px-3', 'py-2', 'opacity-50');
        });
    }

    function splitIntoSpeechChunks(text, el) {
        const clean = String(text || '').replace(/\s+/g, ' ').trim();
        if (!clean) return [];
        if (clean.length <= 180) return [{ text: clean, el }];
        const sentences = clean.match(/[^.!?…]+[.!?…]*/g) || [clean];
        const out = [];
        let buf = '';
        sentences.forEach((s) => {
            const trimmed = s.trim();
            if (!trimmed) return;
            if ((buf + ' ' + trimmed).trim().length <= 180) {
                buf = (buf + ' ' + trimmed).trim();
            } else {
                if (buf) out.push({ text: buf, el });
                if (trimmed.length <= 180) {
                    buf = trimmed;
                } else {
                    const words = trimmed.split(' ');
                    let wBuf = '';
                    words.forEach((w) => {
                        if ((wBuf + ' ' + w).trim().length <= 180) {
                            wBuf = (wBuf + ' ' + w).trim();
                        } else {
                            if (wBuf) out.push({ text: wBuf, el });
                            wBuf = w;
                        }
                    });
                    buf = wBuf;
                }
            }
        });
        if (buf) out.push({ text: buf, el });
        return out;
    }

    function speakNextChunk(sessionId) {
        if (sessionId !== speechSessionId || !isSpeaking) return;
        if (speechChunkIdx >= speechChunkQueue.length) {
            stopSpeechNarration();
            return;
        }

        const chunk = speechChunkQueue[speechChunkIdx];
        clearNarratedParagraphHighlight();
        if (chunk.el) {
            document.querySelectorAll('#amber-reader-body p, #amber-reader-question-box').forEach((el) => {
                if (el !== chunk.el) el.classList.add('opacity-50');
            });
            chunk.el.classList.remove('opacity-50');
            chunk.el.classList.add('ring-1', 'ring-amber-500/40', 'bg-amber-500/10', 'rounded-xl', 'px-3', 'py-2');
            try {
                chunk.el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } catch (_) {}
        }

        const utt = new SpeechSynthesisUtterance(chunk.text);
        utt.lang = 'pt-BR';
        const rateSelect = document.getElementById('amber-narrate-rate-select');
        utt.rate = rateSelect ? parseFloat(rateSelect.value) || 0.85 : 0.85;
        utt.pitch = 0.95;

        const allVoices = (cachedVoices && cachedVoices.length > 0) ? cachedVoices : (window.speechSynthesis.getVoices() || []);
        const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
        const voiceSel = document.getElementById('amber-voice-select');
        const preferredURI = (voiceSel && voiceSel.value) || amberPreferredVoiceURI;
        const explicitVoice = preferredURI ? allVoices.find(v => v.voiceURI === preferredURI) : null;
        const ptBrVoices = allVoices.filter(v => v.lang && (v.lang.toLowerCase().includes('pt-br') || v.lang.toLowerCase().includes('pt_br')));
        const offlineSafePtBr = isOffline ? ptBrVoices.filter(v => v.localService) : ptBrVoices;
        const candidatePool = offlineSafePtBr.length > 0 ? offlineSafePtBr : ptBrVoices;
        const naturalPtBr = candidatePool.find(v => (v.name.includes('Natural') || v.name.includes('Online') || v.name.includes('Google') || v.name.includes('Maria') || v.name.includes('Francisca') || v.name.includes('Luciana')));
        const ptVoice = (explicitVoice && (!isOffline || explicitVoice.localService))
            ? explicitVoice
            : (naturalPtBr || candidatePool[0] || allVoices.find(v => v.lang && v.lang.toLowerCase().startsWith('pt') && (!isOffline || v.localService)) || allVoices.find(v => v.lang && v.lang.toLowerCase().startsWith('pt')));
        if (ptVoice) utt.voice = ptVoice;

        if (speechWatchdogTimer) {
            clearTimeout(speechWatchdogTimer);
            speechWatchdogTimer = null;
        }
        const clearWatchdog = () => {
            if (speechWatchdogTimer) {
                clearTimeout(speechWatchdogTimer);
                speechWatchdogTimer = null;
            }
        };

        const advanceChunk = () => {
            clearWatchdog();
            if (sessionId !== speechSessionId || !isSpeaking) return;
            speechChunkIdx += 1;
            setTimeout(() => speakNextChunk(sessionId), 260);
        };

        utt.onend = advanceChunk;
        utt.onerror = (ev) => {
            clearWatchdog();
            if (sessionId !== speechSessionId) return;
            if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) return;
            stopSpeechNarration();
        };

        // Watchdog de segurança para Android/Safari caso onend falhe silenciosamente em modo offline
        const estChunkMs = Math.max(9000, Math.round((chunk.text.length * 145) / (utt.rate || 0.85)));
        speechWatchdogTimer = setTimeout(() => {
            if (sessionId !== speechSessionId || !isSpeaking) return;
            if (window.speechSynthesis && !window.speechSynthesis.speaking && !window.speechSynthesis.pending && !window.speechSynthesis.paused) {
                advanceChunk();
            }
        }, estChunkMs);

        speechUtterance = utt;
        try {
            window.speechSynthesis.speak(utt);
        } catch (_) {
            clearWatchdog();
            stopSpeechNarration();
            if (global.VaultCore) global.VaultCore.toast('Síntese vocal offline indisponível neste dispositivo.', 'warning');
        }
    }

    function startSpeechKeepAlive() {
        if (speechKeepAliveTimer) clearInterval(speechKeepAliveTimer);
        speechKeepAliveTimer = setInterval(() => {
            if (window.speechSynthesis && window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
                window.speechSynthesis.pause();
                window.speechSynthesis.resume();
            } else if (!isSpeaking) {
                if (speechKeepAliveTimer) { clearInterval(speechKeepAliveTimer); speechKeepAliveTimer = null; }
            }
        }, 9000);
    }

    function toggleSpeechNarration() {
        if (!('speechSynthesis' in window)) {
            if (global.VaultCore) global.VaultCore.toast('Síntese vocal não suportada neste navegador.', 'warning');
            return;
        }

        if (isSpeaking) {
            if (window.speechSynthesis.paused) {
                window.speechSynthesis.resume();
                updateNarrateUI(true);
            } else {
                stopSpeechNarration();
            }
            return;
        }
        if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
            try { window.speechSynthesis.cancel(); } catch (_) {}
        }

        const bodyEl = document.getElementById('amber-reader-body');
        const questionEl = document.getElementById('amber-reader-question');
        const qBoxEl = document.getElementById('amber-reader-question-box');
        const titleEl = document.getElementById('amber-reader-title');

        const queue = [];
        if (titleEl && titleEl.textContent.trim()) {
            queue.push(...splitIntoSpeechChunks(titleEl.textContent.trim(), null));
        }
        if (bodyEl) {
            bodyEl.querySelectorAll('p').forEach((p) => {
                const txt = p.textContent.trim();
                if (txt) queue.push(...splitIntoSpeechChunks(txt, p));
            });
        }
        if (questionEl && questionEl.textContent.trim()) {
            queue.push(...splitIntoSpeechChunks('Sussurro final de boa-noite: ' + questionEl.textContent.trim(), qBoxEl || null));
        }

        if (queue.length === 0) return;

        stopSpeechNarration();
        speechSessionId += 1;
        speechChunkQueue = queue;
        speechChunkIdx = 0;
        isSpeaking = true;
        updateNarrateUI(true);
        speakNextChunk(speechSessionId);
        startSpeechKeepAlive();
    }

    function stopSpeechNarration() {
        speechSessionId += 1;
        if ('speechSynthesis' in window) {
            try { window.speechSynthesis.cancel(); } catch (_) {}
        }
        if (speechKeepAliveTimer) {
            clearInterval(speechKeepAliveTimer);
            speechKeepAliveTimer = null;
        }
        if (speechWatchdogTimer) {
            clearTimeout(speechWatchdogTimer);
            speechWatchdogTimer = null;
        }
        speechChunkQueue = [];
        speechChunkIdx = 0;
        speechUtterance = null;
        isSpeaking = false;
        clearNarratedParagraphHighlight();
        updateNarrateUI(false);
    }

    function updateNarrateUI(active) {
        const icon = document.getElementById('amber-narrate-icon');
        const label = document.getElementById('amber-narrate-label');
        if (icon) icon.textContent = active ? '⏹' : '🔊';
        if (label) label.textContent = active ? 'Parar Voz' : 'Narrador';
    }

    // =========================================================================
    // 6. LEITOR NOTURNO ÂMBAR DE TELA CHEIA (LOW-BLUE-LIGHT)
    // =========================================================================
    let readerKeyHandler = null;

    function changeAmberFontSize(delta) {
        const C = global.VaultCore;
        amberFontSizeRem = Math.max(0.85, Math.min(2.4, Number((amberFontSizeRem + delta).toFixed(2))));
        const b = document.getElementById('amber-reader-body');
        if (b) b.style.fontSize = `${amberFontSizeRem}rem`;
        saveAmberPrefs();
        if (C && C.toast) C.toast(`Tamanho da fonte: ${amberFontSizeRem.toFixed(2)} rem`, 'info', 950);
    }

    async function acquireWakeLock(silent = false) {
        const C = global.VaultCore;
        const btn = document.getElementById('btn-amber-wakelock');
        if (!('wakeLock' in navigator)) return false;
        try {
            wakeLockSentinel = await navigator.wakeLock.request('screen');
            wakeLockSentinel.addEventListener('release', () => {
                wakeLockSentinel = null;
                if (btn) {
                    btn.classList.remove('bg-amber-500/30', 'border-amber-400');
                    btn.textContent = '☀️ Tela';
                }
            });
            if (btn) {
                btn.classList.add('bg-amber-500/30', 'border-amber-400');
                btn.textContent = '☀️ Acesa';
            }
            if (!silent && C) C.toast('Tela mantida acesa durante a leitura noturna!', 'success', 2000);
            return true;
        } catch (_) {
            if (!silent && C) C.toast('Não foi possível ativar Wake Lock nesta aba.', 'warning', 2000);
            return false;
        }
    }

    async function toggleAmberWakeLock() {
        const C = global.VaultCore;
        if (!('wakeLock' in navigator)) {
            if (C) C.toast('Wake Lock nativo não suportado neste navegador.', 'info', 2200);
            return;
        }
        if (wakeLockSentinel) {
            wakeLockDesired = false;
            await releaseAmberWakeLock();
            if (C) C.toast('Bloqueio de tela restaurado ao padrão do sistema.', 'info', 1800);
            return;
        }
        wakeLockDesired = true;
        await acquireWakeLock(false);
    }

    async function releaseAmberWakeLock() {
        const btn = document.getElementById('btn-amber-wakelock');
        if (wakeLockSentinel) {
            try { await wakeLockSentinel.release(); } catch (_) {}
            wakeLockSentinel = null;
        }
        if (btn) {
            btn.classList.remove('bg-amber-500/30', 'border-amber-400');
            btn.textContent = '☀️ Tela';
        }
    }

    function stopBreathePacer() {
        if (breathePacerInterval) {
            clearInterval(breathePacerInterval);
            breathePacerInterval = null;
        }
        isBreathePacerActive = false;
        const box = document.getElementById('amber-breathing-pacer');
        const btn = document.getElementById('btn-amber-breathe');
        if (box) box.classList.add('hidden');
        if (btn) {
            btn.classList.remove('bg-amber-500/30', 'border-amber-400');
        }
    }

    function toggleBreathePacer() {
        const box = document.getElementById('amber-breathing-pacer');
        const orb = document.getElementById('amber-breathe-orb');
        const cue = document.getElementById('amber-breathe-cue');
        const btn = document.getElementById('btn-amber-breathe');
        if (!box) return;
        if (isBreathePacerActive) {
            stopBreathePacer();
            return;
        }
        isBreathePacerActive = true;
        box.classList.remove('hidden');
        if (btn) btn.classList.add('bg-amber-500/30', 'border-amber-400');
        let sec = 0;
        const runStep = () => {
            const phase = sec % 10;
            if (phase < 4) {
                if (cue) cue.textContent = `Inspire mansinho pelo nariz... (${4 - phase}s)`;
                if (orb) orb.style.transform = 'scale(1.6)';
            } else {
                if (cue) cue.textContent = `Sopre bem devagar como uma folhinha... (${10 - phase}s)`;
                if (orb) orb.style.transform = 'scale(0.85)';
            }
            sec += 1;
        };
        runStep();
        breathePacerInterval = setInterval(runStep, 1000);
    }

    function applyAmberFocusBarUI() {
        const secRow = document.getElementById('amber-reader-secondary-row');
        const btnBar = document.getElementById('btn-amber-toggle-bar');
        if (secRow) secRow.classList.toggle('hidden', amberMinimalBar);
        if (btnBar) {
            btnBar.textContent = amberMinimalBar ? '☰ Controles' : '☰ Foco';
            btnBar.classList.toggle('bg-amber-500/30', amberMinimalBar);
            btnBar.classList.toggle('border-amber-400', amberMinimalBar);
        }
    }

    function syncAmberOfflineStatusBadge() {
        const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
        const badge = document.getElementById('amber-offline-badge');
        const libCnt = Array.isArray(savedStories) ? savedStories.length : 0;
        if (badge) {
            badge.textContent = isOffline
                ? `Offline Ativo • ${libCnt} salvo(s)`
                : `Offline Ready • ${libCnt} salvo(s)`;
            badge.className = isOffline
                ? 'hidden sm:inline-block px-1.5 py-0.5 rounded text-[10px] font-mono bg-amber-500/20 border border-amber-500/40 text-amber-200'
                : 'hidden sm:inline-block px-1.5 py-0.5 rounded text-[10px] font-mono bg-amber-950/60 border border-amber-800/40 text-emerald-300';
        }
        const netBadge = document.getElementById('ct-net-status-badge');
        if (netBadge) {
            netBadge.textContent = isOffline ? 'Offline Ativo' : '100% Client-Side';
            netBadge.className = isOffline ? 'text-[10px] font-mono text-amber-400' : 'text-[10px] font-mono text-emerald-400';
        }
    }

    function openAmberNightReader(storyObj) {
        loadAmberPrefs();
        const overlay = document.getElementById('amber-night-reader');
        if (!overlay) return;
        const C = global.VaultCore;

        let target = storyObj || currentComposedStory;
        if (!target || !target.text) {
            const params = collectStoryParams();
            target = composeModularStory(params);
        }
        currentComposedStory = target;

        const tEl = document.getElementById('amber-reader-title');
        const bEl = document.getElementById('amber-reader-body');
        const qEl = document.getElementById('amber-reader-question');
        const metaEl = document.getElementById('amber-reader-meta');

        if (tEl) tEl.textContent = target.title;
        if (bEl) {
            bEl.style.fontSize = `${amberFontSizeRem}rem`;
            bEl.style.lineHeight = `${amberLineHeight}`;
            bEl.classList.toggle('font-serif', amberFontFamily !== 'sans');
            bEl.classList.toggle('font-sans', amberFontFamily === 'sans');
            const pars = target.text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
            bEl.innerHTML = pars.map((p, pIdx) => `<p data-amber-par="${pIdx}" class="leading-relaxed my-4 text-justify transition-colors ${amberFontFamily === 'sans' ? 'font-sans' : 'font-serif'} cursor-pointer" title="Toque para narrar a partir deste trecho">${C.esc(p)}</p>`).join('');
            bEl.querySelectorAll('[data-amber-par]').forEach((pEl) => {
                pEl.addEventListener('click', () => {
                    if (!('speechSynthesis' in window)) return;
                    const idx = parseInt(pEl.getAttribute('data-amber-par'), 10);
                    if (!Number.isFinite(idx)) return;
                    stopSpeechNarration();
                    const allEls = Array.from(document.querySelectorAll('#amber-reader-body p'));
                    speechChunkQueue = [];
                    for (let i = idx; i < allEls.length; i++) {
                        if (allEls[i].textContent.trim()) {
                            speechChunkQueue.push(...splitIntoSpeechChunks(allEls[i].textContent.trim(), allEls[i]));
                        }
                    }
                    if (qEl && qEl.textContent.trim()) {
                        speechChunkQueue.push(...splitIntoSpeechChunks('Sussurro final de boa-noite: ' + qEl.textContent.trim(), document.getElementById('amber-reader-question-box')));
                    }
                    if (speechChunkQueue.length > 0) {
                        speechChunkIdx = 0;
                        speechSessionId += 1;
                        isSpeaking = true;
                        updateNarrateUI(true);
                        speakNextChunk(speechSessionId);
                        startSpeechKeepAlive();
                    }
                });
            });
        }
        if (qEl) qEl.textContent = target.question;

        // Sincronizar preferências persistidas nos selects do leitor
        const lhSel = document.getElementById('amber-line-height-select');
        if (lhSel) lhSel.value = String(amberLineHeight);
        const rateSel = document.getElementById('amber-narrate-rate-select');
        if (rateSel) rateSel.value = String(amberNarrateRate);
        const modeSel = document.getElementById('audio-mode-select');
        if (modeSel) modeSel.value = amberAudioMode;
        const volSel = document.getElementById('audio-volume-slider');
        if (volSel) volSel.value = String(amberAudioVolume);
        const speedSel = document.getElementById('amber-autoscroll-speed-select');
        if (speedSel) speedSel.value = String(amberAutoScrollMs);
        const brightSel = document.getElementById('amber-brightness-slider');
        if (brightSel) brightSel.value = String(amberBrightnessPct);
        const innerContent = overlay.querySelector('.max-w-2xl');
        overlay.style.filter = '';
        if (innerContent) innerContent.style.filter = amberBrightnessPct < 100 ? `brightness(${amberBrightnessPct}%)` : '';
        applyAmberFocusBarUI();
        syncAmberOfflineStatusBadge();
        populateVoices();
        setTimeout(populateVoices, 350);

        // Sincronizar botão Favorito (★ Salvo vs Salvar) e navegação Prev/Next na biblioteca
        const isAlreadySaved = savedStories.some((s) => s.title === target.title && s.text === target.text);
        const starBtn = document.getElementById('btn-amber-star');
        const starLabel = document.getElementById('amber-star-label');
        if (starBtn) {
            starBtn.classList.toggle('bg-amber-500/25', isAlreadySaved);
            starBtn.classList.toggle('border-amber-400', isAlreadySaved);
        }
        if (starLabel) starLabel.textContent = isAlreadySaved ? 'Salvo' : 'Salvar';

        const prevBtn = document.getElementById('btn-amber-prev-story');
        const nextBtn = document.getElementById('btn-amber-next-story');
        const counterEl = document.getElementById('amber-story-counter');
        const hasNav = savedStories.length > 1;
        if (prevBtn) prevBtn.classList.toggle('hidden', !hasNav);
        if (nextBtn) nextBtn.classList.toggle('hidden', !hasNav);
        if (counterEl) {
            if (hasNav) {
                const curIdx = savedStories.findIndex((s) => s.title === target.title && s.text === target.text);
                counterEl.textContent = curIdx >= 0 ? `${curIdx + 1}/${savedStories.length}` : `•/${savedStories.length}`;
                counterEl.classList.remove('hidden');
            } else {
                counterEl.classList.add('hidden');
            }
        }

        const btnFinishNight = document.getElementById('btn-amber-finish-night');
        if (btnFinishNight && C) {
            const doneToday = amberLastRitualDate === C.todayISO();
            btnFinishNight.textContent = doneToday ? '✓ Ritual Concluído Hoje' : '🌙 Concluir Ritual de Boa-Noite';
        }

        const streakEl = document.getElementById('amber-ritual-streak');
        if (streakEl) {
            streakEl.textContent = amberBedtimeRitualCount > 0
                ? `🌙 ${amberBedtimeRitualCount} noite(s) concluída(s)`
                : 'Modo Noturno Offline';
        }

        // Metadados de leitura suave (palavras e minutos estimados)
        if (target.text) {
            const words = target.text.trim().split(/\s+/).filter(Boolean).length;
            const readMins = Math.max(1, Math.round(words / 130));
            if (metaEl) {
                metaEl.textContent = `⏱️ ~${readMins} min de leitura suave • ${words} palavras • ${target.source || 'Modo Offline'}`;
            }
            const estTopEl = document.getElementById('amber-reading-time-est');
            if (estTopEl) {
                estTopEl.textContent = `⏱️ ~${readMins} min (${words} pal.)`;
            }
        }

        // Exibe o overlay ANTES de medir scrollHeight/clientHeight para restauração exata de posição
        overlay.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        applyAmberThermalPalette(activeAmberTheme);
        updateAutoScrollUI(false);

        // Progresso de rolagem e persistência durável no LocalStorage
        if (scrollSaveDebounce) {
            clearTimeout(scrollSaveDebounce);
            scrollSaveDebounce = null;
        }
        const scrollKey = (target && target.id)
            ? encodeURIComponent(String(target.id))
            : ((target && target.title) ? encodeURIComponent(target.title.slice(0, 64)) : '');
        const resumeHintEl = document.getElementById('amber-resume-hint');
        if (resumeHintEl) {
            resumeHintEl.style.cursor = 'pointer';
            resumeHintEl.title = 'Retomado do ponto salvo • Toque para voltar ao início';
            resumeHintEl.onclick = () => {
                stopAutoScroll();
                if (scrollKey) {
                    amberReadingPositions[scrollKey] = 0;
                    saveAmberPrefs();
                }
                try {
                    overlay.scrollTo({ top: 0, behavior: 'smooth' });
                } catch (_) {
                    overlay.scrollTop = 0;
                }
                resumeHintEl.classList.add('hidden');
            };
        }
        const updateScrollIndicators = () => {
            const maxScroll = overlay.scrollHeight - overlay.clientHeight;
            const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (overlay.scrollTop / maxScroll) * 100)) : 0;
            const pb = document.getElementById('amber-scroll-progress');
            if (pb) pb.style.width = `${pct}%`;
            const pctBadge = document.getElementById('amber-scroll-pct-badge');
            if (pctBadge) pctBadge.textContent = `${Math.round(pct)}%`;
            if (resumeHintEl && pct >= 92) resumeHintEl.classList.add('hidden');
            return maxScroll;
        };
        overlay.onscroll = () => {
            const maxScroll = updateScrollIndicators();
            if (scrollKey && maxScroll > 0) {
                const pctNow = (overlay.scrollTop / maxScroll) * 100;
                amberReadingPositions[scrollKey] = pctNow >= 96 ? 0 : Math.round(overlay.scrollTop);
                if (scrollSaveDebounce) clearTimeout(scrollSaveDebounce);
                scrollSaveDebounce = setTimeout(() => {
                    saveAmberPrefs();
                }, 400);
            }
        };

        // Restaura posição prévia de leitura do conto a partir do LocalStorage (somente se em leitura intermediária)
        const maxInitScroll = Math.max(0, overlay.scrollHeight - overlay.clientHeight);
        if (scrollKey && amberReadingPositions[scrollKey] > 40 && (maxInitScroll <= 0 || amberReadingPositions[scrollKey] < maxInitScroll * 0.92)) {
            const savedPos = parseInt(amberReadingPositions[scrollKey], 10);
            if (resumeHintEl) resumeHintEl.classList.remove('hidden');
            setTimeout(() => {
                try {
                    if (typeof overlay.scrollTo === 'function') {
                        overlay.scrollTo({ top: savedPos, behavior: 'smooth' });
                    } else {
                        overlay.scrollTop = savedPos;
                    }
                } catch (_) {
                    overlay.scrollTop = savedPos;
                }
                setTimeout(updateScrollIndicators, 220);
            }, 120);
        } else {
            if (resumeHintEl) resumeHintEl.classList.add('hidden');
            overlay.scrollTop = 0;
            updateScrollIndicators();
        }

        // Gestos de deslize horizontal (swipe) no celular para navegar entre contos da biblioteca offline
        let swipeStartX = 0;
        let swipeStartY = 0;
        overlay.ontouchstart = (ev) => {
            if (ev.touches && ev.touches.length === 1) {
                swipeStartX = ev.touches[0].clientX;
                swipeStartY = ev.touches[0].clientY;
            }
        };
        overlay.ontouchend = (ev) => {
            if (!savedStories || savedStories.length < 2 || !ev.changedTouches || !ev.changedTouches.length) return;
            const selText = window.getSelection ? String(window.getSelection() || '').trim() : '';
            if (selText.length > 0) return;
            const dx = ev.changedTouches[0].clientX - swipeStartX;
            const dy = ev.changedTouches[0].clientY - swipeStartY;
            if (Math.abs(dx) > 95 && Math.abs(dy) < 50 && Math.abs(dx) > Math.abs(dy) * 1.8) {
                if (dx > 0) {
                    document.getElementById('btn-amber-prev-story')?.click();
                } else {
                    document.getElementById('btn-amber-next-story')?.click();
                }
            }
        };

        // Metadados offline e controles de mídia em tela bloqueada (Media Session API)
        if ('mediaSession' in navigator && typeof MediaMetadata !== 'undefined') {
            try {
                navigator.mediaSession.metadata = new MediaMetadata({
                    title: target.title || 'Conto Noturno Âmbar',
                    artist: 'Nexus Vault • Leitor Noturno Offline',
                    album: target.scenario || 'Contos Terapêuticos'
                });
                navigator.mediaSession.setActionHandler('play', () => {
                    if (!isSpeaking) toggleSpeechNarration();
                });
                navigator.mediaSession.setActionHandler('pause', () => {
                    if (isSpeaking) stopSpeechNarration();
                });
                navigator.mediaSession.setActionHandler('previoustrack', () => {
                    if (savedStories.length > 1) document.getElementById('btn-amber-prev-story')?.click();
                });
                navigator.mediaSession.setActionHandler('nexttrack', () => {
                    if (savedStories.length > 1) document.getElementById('btn-amber-next-story')?.click();
                });
            } catch (_) {}
        }

        // Pausa autoscroll suave se o usuário rolar com o dedo ou mouse
        const handleManualScroll = () => {
            if (isAutoScrolling) {
                stopAutoScroll();
                updateAutoScrollUI(false);
            }
        };
        overlay.onwheel = handleManualScroll;
        overlay.ontouchmove = handleManualScroll;

        // Atalhos de teclado no modo leitor noturno (único handler consolidado)
        if (readerKeyHandler) {
            document.removeEventListener('keydown', readerKeyHandler);
        }
        readerKeyHandler = (e) => {
            if (overlay.classList.contains('hidden')) return;
            if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT')) return;
            if (e.key === 'Escape') {
                e.preventDefault();
                closeAmberNightReader();
            } else if ((e.key === ' ' || e.code === 'Space') && (!e.target || e.target.tagName !== 'BUTTON')) {
                e.preventDefault();
                toggleAutoScroll();
            } else if (e.key === '+' || e.key === '=') {
                e.preventDefault();
                changeAmberFontSize(0.1);
            } else if (e.key === '-' || e.key === '_') {
                e.preventDefault();
                changeAmberFontSize(-0.1);
            } else if (e.key === 'f' || e.key === 'F') {
                e.preventDefault();
                toggleAmberFullscreen();
            } else if (e.key === 'h' || e.key === 'H') {
                e.preventDefault();
                amberMinimalBar = !amberMinimalBar;
                applyAmberFocusBarUI();
                saveAmberPrefs();
            } else if (e.key === 't' || e.key === 'T') {
                e.preventDefault();
                const themesCycle = ['amber', 'candle', 'red', 'sage', 'sepia', 'dark'];
                const curIdx = themesCycle.indexOf(activeAmberTheme);
                const nextTheme = themesCycle[(curIdx + 1) % themesCycle.length];
                applyAmberThermalPalette(nextTheme);
                if (C) C.toast(`Paleta térmica: ${nextTheme}`, 'info', 1000);
            } else if (e.key === 'm' || e.key === 'M') {
                e.preventDefault();
                const btnAudio = document.getElementById('btn-audio-toggle');
                if (btnAudio) btnAudio.click();
            } else if (e.key === 'n' || e.key === 'N') {
                e.preventDefault();
                toggleSpeechNarration();
            } else if (e.key === 'b' || e.key === 'B') {
                e.preventDefault();
                toggleBreathePacer();
            } else if (e.key === 'r' || e.key === 'R') {
                e.preventDefault();
                document.getElementById('btn-amber-finish-night')?.click();
            } else if (e.key === 's' || e.key === 'S') {
                e.preventDefault();
                document.getElementById('btn-amber-star')?.click();
            } else if (e.key === 'ArrowDown' || e.key.toLowerCase() === 'j') {
                e.preventDefault();
                stopAutoScroll();
                overlay.scrollBy({ top: 90, behavior: 'smooth' });
            } else if (e.key === 'ArrowUp' || e.key.toLowerCase() === 'k') {
                e.preventDefault();
                stopAutoScroll();
                overlay.scrollBy({ top: -90, behavior: 'smooth' });
            } else if (e.key === 'ArrowLeft' && savedStories.length > 1) {
                e.preventDefault();
                document.getElementById('btn-amber-prev-story')?.click();
            } else if (e.key === 'ArrowRight' && savedStories.length > 1) {
                e.preventDefault();
                document.getElementById('btn-amber-next-story')?.click();
            } else if (e.key === 'PageDown' && isSpeaking && speechChunkQueue.length > 1) {
                e.preventDefault();
                if (speechChunkIdx < speechChunkQueue.length - 1) {
                    const savedQ = speechChunkQueue.slice();
                    const nextIdx = speechChunkIdx + 1;
                    stopSpeechNarration();
                    speechChunkQueue = savedQ;
                    speechChunkIdx = nextIdx;
                    speechSessionId += 1;
                    isSpeaking = true;
                    updateNarrateUI(true);
                    speakNextChunk(speechSessionId);
                    startSpeechKeepAlive();
                }
            } else if (e.key === 'PageUp' && isSpeaking && speechChunkQueue.length > 1) {
                e.preventDefault();
                if (speechChunkIdx > 0) {
                    const savedQ = speechChunkQueue.slice();
                    const prevIdx = speechChunkIdx - 1;
                    stopSpeechNarration();
                    speechChunkQueue = savedQ;
                    speechChunkIdx = prevIdx;
                    speechSessionId += 1;
                    isSpeaking = true;
                    updateNarrateUI(true);
                    speakNextChunk(speechSessionId);
                    startSpeechKeepAlive();
                }
            }
        };
        document.addEventListener('keydown', readerKeyHandler);
    }

    function closeAmberNightReader() {
        if (scrollSaveDebounce) {
            clearTimeout(scrollSaveDebounce);
            scrollSaveDebounce = null;
        }
        const overlay = document.getElementById('amber-night-reader');
        if (overlay) {
            if (currentComposedStory && (currentComposedStory.id || currentComposedStory.title) && overlay.scrollHeight > overlay.clientHeight) {
                const scrollKey = currentComposedStory.id
                    ? encodeURIComponent(String(currentComposedStory.id))
                    : encodeURIComponent(currentComposedStory.title.slice(0, 64));
                const maxScroll = overlay.scrollHeight - overlay.clientHeight;
                const pctNow = maxScroll > 0 ? (overlay.scrollTop / maxScroll) * 100 : 0;
                amberReadingPositions[scrollKey] = pctNow >= 96 ? 0 : Math.round(overlay.scrollTop);
            }
            overlay.classList.add('hidden');
            overlay.onscroll = null;
            overlay.onwheel = null;
            overlay.ontouchmove = null;
            overlay.ontouchstart = null;
            overlay.ontouchend = null;
        }
        document.body.style.overflow = '';
        stopAutoScroll();
        stopSpeechNarration();
        stopBreathePacer();
        wakeLockDesired = false;
        releaseAmberWakeLock();
        saveAmberPrefs();
        if (readerKeyHandler) {
            document.removeEventListener('keydown', readerKeyHandler);
            readerKeyHandler = null;
        }
        if (document.fullscreenElement) {
            try { document.exitFullscreen(); } catch (_) {}
        }
    }

    function updateAutoScrollUI(active) {
        const btn = document.getElementById('btn-amber-autoscroll');
        if (btn) {
            btn.textContent = active ? 'Pausar ⏸' : 'Auto ↓';
            btn.classList.toggle('bg-amber-500/30', active);
            btn.classList.toggle('border-amber-400', active);
        }
    }

    function toggleAutoScroll() {
        const reader = document.getElementById('amber-night-reader');
        if (!reader) return;
        if (isAutoScrolling) {
            stopAutoScroll();
            updateAutoScrollUI(false);
        } else {
            isAutoScrolling = true;
            updateAutoScrollUI(true);
            let subPixelAcc = 0;
            const pxPerSec = amberAutoScrollMs >= 80 ? 12 : (amberAutoScrollMs >= 50 ? 20 : 34);
            let lastTs = performance.now();
            const stepFrame = (nowTs) => {
                if (!isAutoScrolling) return;
                const dt = Math.min(0.1, Math.max(0.001, (nowTs - lastTs) / 1000));
                lastTs = nowTs;
                subPixelAcc += pxPerSec * dt;
                if (subPixelAcc >= 1) {
                    const wholePx = Math.floor(subPixelAcc);
                    subPixelAcc -= wholePx;
                    reader.scrollTop += wholePx;
                }
                if (reader.scrollTop + reader.clientHeight >= reader.scrollHeight - 4) {
                    stopAutoScroll();
                    updateAutoScrollUI(false);
                    return;
                }
                autoScrollInterval = requestAnimationFrame(stepFrame);
            };
            autoScrollInterval = requestAnimationFrame(stepFrame);
        }
    }

    function stopAutoScroll() {
        if (autoScrollInterval) {
            cancelAnimationFrame(autoScrollInterval);
            clearInterval(autoScrollInterval);
            autoScrollInterval = null;
        }
        isAutoScrolling = false;
        updateAutoScrollUI(false);
    }

    function toggleAmberFullscreen() {
        const overlay = document.getElementById('amber-night-reader');
        if (!overlay) return;
        if (!document.fullscreenElement) {
            if (overlay.requestFullscreen) {
                overlay.requestFullscreen().catch(() => {});
            }
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen().catch(() => {});
            }
        }
    }

    function renderSavedStoriesLibrary(searchQuery = '') {
        const C = global.VaultCore;
        const listEl = document.getElementById('ct-saved-library-list');
        const countEl = document.getElementById('ct-library-count');
        if (!listEl) return;

        if (countEl) countEl.textContent = `${savedStories.length} contos salvos`;

        if (savedStories.length === 0) {
            listEl.innerHTML = `<p class="text-xs text-slate-500 italic py-2">Sua biblioteca local está vazia. Gere um conto acima e clique em 'Salvar na Biblioteca Local'.</p>`;
            return;
        }

        const q = String(searchQuery || '').trim().toLowerCase();
        const filtered = savedStories
            .map((item, origIdx) => ({ item, origIdx }))
            .filter(({ item }) => !q ||
                (item.title && item.title.toLowerCase().includes(q)) ||
                (item.theme && item.theme.toLowerCase().includes(q)) ||
                (item.scenario && item.scenario.toLowerCase().includes(q)) ||
                (item.text && item.text.toLowerCase().includes(q))
            );

        if (filtered.length === 0) {
            listEl.innerHTML = `<p class="text-xs text-slate-500 italic py-2">Nenhum conto salvo encontrado para "${C.esc(searchQuery)}".</p>`;
            return;
        }

        listEl.innerHTML = filtered.map(({ item, origIdx }) => {
            const sk1 = item.id ? encodeURIComponent(String(item.id)) : '';
            const sk2 = item.title ? encodeURIComponent(item.title.slice(0, 64)) : '';
            const hasResume = Boolean((sk1 && amberReadingPositions[sk1] > 40) || (sk2 && amberReadingPositions[sk2] > 40));
            return `
            <div class="bg-[#090d16] border border-slate-800 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
                <div class="min-w-0">
                    <div class="flex items-center gap-2 flex-wrap">
                        <span class="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/15 text-amber-300 border border-amber-500/30">${C.esc((item.theme || 'Conto').split('(')[0].trim())}</span>
                        <span class="text-[11px] font-mono text-slate-400">${C.formatDateBR(item.createdAt)}</span>
                        ${hasResume ? `<span class="px-1.5 py-0.5 rounded text-[9px] font-mono bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">Retomável</span>` : ''}
                    </div>
                    <div class="font-bold text-sm text-slate-200 truncate mt-1">${C.esc(item.title)}</div>
                    <p class="text-xs text-slate-400 italic truncate mt-0.5">${C.esc(item.question)}</p>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                    <button type="button" data-read-saved="${origIdx}" class="min-h-[36px] px-3 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 text-xs font-semibold flex items-center gap-1">
                        <i data-lucide="book-open" class="w-3.5 h-3.5"></i>
                        <span>Ler</span>
                    </button>
                    <button type="button" data-copy-saved="${origIdx}" title="Copiar texto completo do conto" class="min-h-[36px] px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs">
                        <i data-lucide="copy" class="w-3.5 h-3.5"></i>
                    </button>
                    <button type="button" data-del-saved="${origIdx}" class="min-h-[36px] px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-rose-950/40 text-slate-400 hover:text-rose-300 text-xs">
                        <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                    </button>
                </div>
            </div>
        `;
        }).join('');

        listEl.querySelectorAll('[data-read-saved]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-read-saved'), 10);
                if (savedStories[idx]) openAmberNightReader(savedStories[idx]);
            });
        });

        listEl.querySelectorAll('[data-copy-saved]').forEach((btn) => {
            btn.addEventListener('click', async () => {
                const idx = parseInt(btn.getAttribute('data-copy-saved'), 10);
                const st = savedStories[idx];
                if (!st) return;
                const txt = `${st.title}\n\n${st.text}${st.question ? `\n\nSussurro final de boa-noite:\n"${st.question}"` : ''}`;
                let ok = false;
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    try { await navigator.clipboard.writeText(txt); ok = true; } catch (_) {}
                }
                if (!ok) {
                    try {
                        const ta = document.createElement('textarea');
                        ta.value = txt;
                        ta.style.position = 'fixed';
                        ta.style.left = '-9999px';
                        document.body.appendChild(ta);
                        ta.select();
                        ok = Boolean(document.execCommand('copy'));
                        document.body.removeChild(ta);
                    } catch (_) { ok = false; }
                }
                C.toast(ok ? 'Conto copiado para a área de transferência!' : 'Abra o leitor âmbar para copiar.', ok ? 'success' : 'info', 1800);
            });
        });

        listEl.querySelectorAll('[data-del-saved]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-del-saved'), 10);
                if (confirm('Excluir este conto da biblioteca local?')) {
                    const removed = savedStories[idx];
                    if (removed) {
                        const rk1 = removed.id ? encodeURIComponent(String(removed.id)) : '';
                        const rk2 = removed.title ? encodeURIComponent(removed.title.slice(0, 64)) : '';
                        const rk3 = removed.title ? encodeURIComponent(removed.title.slice(0, 48)) : '';
                        if (rk1) delete amberReadingPositions[rk1];
                        if (rk2) delete amberReadingPositions[rk2];
                        if (rk3) delete amberReadingPositions[rk3];
                        saveAmberPrefs();
                    }
                    savedStories.splice(idx, 1);
                    saveStories();
                    const libSearchEl = document.getElementById('ct-library-search');
                    renderSavedStoriesLibrary(libSearchEl ? libSearchEl.value : '');
                    C.toast('Conto removido da biblioteca.', 'info');
                }
            });
        });

        C.refreshIcons(listEl);
    }

    // =========================================================================
    // 7. MONTAGEM DA INTERFACE NA ABA 5 (tab-panel-contos)
    // =========================================================================
    function mountContosShell() {
        const panel = document.getElementById('tab-panel-contos');
        if (!panel) return;
        const C = global.VaultCore;
        const prof = C.store.getProfile();

        const totalThemes = Object.keys(STORY_THEMES).length;
        const totalScenarios = Object.keys(STORY_SCENARIOS).length;

        panel.innerHTML = `
            <div class="space-y-5 pb-20">
                <!-- Cabeçalho -->
                <div class="bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
                    <div>
                        <div class="flex items-center gap-2">
                            <span class="px-2 py-0.5 text-[11px] font-mono uppercase tracking-wider rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">Pediatria do Sono &amp; Regulação Afetiva</span>
                            <span class="text-xs font-mono text-slate-400">${totalThemes} Metáforas Comportamentais &amp; ${totalScenarios} Biomas</span>
                        </div>
                        <h2 class="text-lg sm:text-xl font-bold text-slate-100 mt-1">Gerador Estruturado de Cenas Terapêuticas &amp; Contos Noturnos</h2>
                    </div>

                    <div class="flex items-center gap-2 flex-wrap">
                        <button type="button" id="btn-ct-random-scene" class="min-h-[40px] px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-cyan-300 text-xs font-semibold flex items-center gap-1.5 transition" title="Sortear combinação terapêutica de tema e bioma">
                            <i data-lucide="shuffle" class="w-3.5 h-3.5"></i>
                            <span>Sortear Cena</span>
                        </button>
                        <button type="button" id="btn-open-amber-now" class="min-h-[40px] px-3.5 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/35 text-amber-300 text-xs font-semibold flex items-center gap-1.5 transition">
                            <i data-lucide="moon" class="w-4 h-4"></i>
                            <span>Abrir Leitor Âmbar</span>
                        </button>
                    </div>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    <!-- Coluna Esquerda: Parâmetros Narrativos -->
                    <div class="lg:col-span-5 space-y-4">
                        <div class="bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 space-y-3">
                            <h3 class="text-sm font-bold font-mono uppercase tracking-wider text-amber-300">1. Parâmetros da Criança &amp; Cena</h3>

                            <div class="grid grid-cols-3 gap-2">
                                <div class="col-span-2">
                                    <label class="block text-xs font-semibold text-slate-300 mb-1">Nome do(a) Protagonista (Opcional)</label>
                                    <input type="text" id="ct-child-name" value="${C.esc(prof.childLabel || '')}" placeholder="Ex: Lucas, Sofia, Nina..."
                                        class="w-full min-h-[40px] px-3 py-1.5 rounded-lg bg-[#090d16] border border-slate-700 text-xs text-slate-100">
                                </div>
                                <div>
                                    <label class="block text-xs font-semibold text-slate-300 mb-1">Idade</label>
                                    <input type="number" id="ct-child-age" min="2" max="12" value="${Number(prof.childAge) || 5}"
                                        class="w-full min-h-[40px] px-2.5 py-1.5 rounded-lg bg-[#090d16] border border-slate-700 text-xs text-center text-slate-100">
                                </div>
                            </div>

                            <div>
                                <div class="flex items-center justify-between gap-2 mb-1">
                                    <label class="block text-xs font-semibold text-slate-300">Tema Emocional do Dia (${totalThemes} Metáforas) *</label>
                                    <span id="ct-theme-match-count" class="text-[10px] font-mono text-amber-400/80">${totalThemes} temas</span>
                                </div>
                                <input type="text" id="ct-theme-search" placeholder="Filtrar metáfora por tema (ex: birra, escola, sono, medo, TDAH, casa...)"
                                    class="w-full min-h-[34px] px-3 py-1 mb-1.5 rounded-lg bg-[#090d16] border border-slate-800 focus:border-amber-500/60 focus:outline-none text-xs text-slate-200 placeholder-slate-500">
                                <div class="flex flex-wrap gap-1 mb-1.5" id="ct-theme-cat-chips">
                                    <button type="button" data-ct-cat="" class="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/20 text-amber-300 border border-amber-500/40">Todos</button>
                                    <button type="button" data-ct-cat="sono|noite|escuro|pesadelo|cama|quarto|trovão" class="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 text-slate-400 border border-slate-800 hover:text-amber-300">Sono &amp; Medos</button>
                                    <button type="button" data-ct-cat="raiva|frustra|birra|impulso|explos|interromp|regras" class="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 text-slate-400 border border-slate-800 hover:text-amber-300">Raiva &amp; Birra</button>
                                    <button type="button" data-ct-cat="escola|leitura|caderno|foco|amigo|timidez|prova|público|colega" class="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 text-slate-400 border border-slate-800 hover:text-amber-300">Escola &amp; Amigos</button>
                                    <button type="button" data-ct-cat="sensorial|tdah|agit|barulho|tela|tique|mola|unha|alimentar|hiperfoco" class="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 text-slate-400 border border-slate-800 hover:text-amber-300">Sensorial &amp; Foco</button>
                                    <button type="button" data-ct-cat="saudade|família|irmão|ciúme|despedida|colo|ajuda|perda|lembrança" class="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 text-slate-400 border border-slate-800 hover:text-amber-300">Vínculo &amp; Família</button>
                                    <button type="button" data-ct-cat="autoestima|perfeccionismo|coragem|crescer|gratidão|tesouro|médico|tropeço|autocompaixão" class="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 text-slate-400 border border-slate-800 hover:text-amber-300">Autoestima &amp; Coragem</button>
                                    <button type="button" data-ct-cat="rotina|banho|espera|mudança|troca|enurese|viagem|manhã|desapego" class="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 text-slate-400 border border-slate-800 hover:text-amber-300">Rotinas &amp; Transições</button>
                                </div>
                                <select id="ct-theme" class="w-full min-h-[42px] px-3 py-2 rounded-lg bg-[#090d16] border border-slate-700 text-xs text-amber-300">
                                    ${Object.entries(STORY_THEMES).map(([k, v]) => `
                                        <option value="${k}">${v.label}</option>
                                    `).join('')}
                                </select>
                            </div>

                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                <div>
                                    <label class="block text-xs font-semibold text-slate-300 mb-1">Arquétipo &amp; Bioma Brasileiro *</label>
                                    <select id="ct-scenario" class="w-full min-h-[42px] px-3 py-2 rounded-lg bg-[#090d16] border border-slate-700 text-xs text-slate-200">
                                        ${Object.entries(STORY_SCENARIOS).map(([k, v]) => `
                                            <option value="${k}">${v.label}</option>
                                        `).join('')}
                                    </select>
                                </div>
                                <div>
                                    <label class="block text-xs font-semibold text-slate-300 mb-1">Tom Narrativo</label>
                                    <select id="ct-tone" class="w-full min-h-[42px] px-3 py-2 rounded-lg bg-[#090d16] border border-slate-700 text-xs text-cyan-200">
                                        <option value="acolhedor">Acolhedor Clássico</option>
                                        <option value="ludico">Lúdico &amp; Imaginativo</option>
                                        <option value="somatico">Relaxamento Somático Profundo</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <div class="flex items-center justify-between gap-2 mb-1">
                                    <label class="block text-xs font-semibold text-slate-300">Metáfora Comportamental Central (Editável)</label>
                                    <button type="button" id="btn-ct-save-custom-metaphor" class="px-2 py-0.5 rounded bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/35 text-amber-300 text-[10px] font-mono transition" title="Salvar esta metáfora e pergunta pessoal para reuso offline">+ Salvar Metáfora Pessoal</button>
                                </div>
                                <textarea id="ct-metaphor" rows="3" class="w-full p-2.5 rounded-lg bg-[#090d16] border border-slate-700 text-xs text-slate-200"></textarea>
                                <div id="ct-custom-metaphors-chips" class="flex flex-wrap gap-1 mt-1.5"></div>
                            </div>

                            <div>
                                <label class="block text-xs font-semibold text-slate-300 mb-1">Pergunta Final de Conexão Afetiva (Sussurrada)</label>
                                <input type="text" id="ct-question" class="w-full min-h-[40px] px-3 py-2 rounded-lg bg-[#090d16] border border-slate-700 text-xs text-amber-200 italic">
                            </div>

                            <button type="button" id="btn-ct-compose-offline" class="w-full min-h-[44px] px-4 py-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-xs font-bold flex items-center justify-center gap-1.5 transition">
                                <i data-lucide="sparkles" class="w-4 h-4"></i>
                                <span>Compor Imediatamente (Motor Offline em 4 Atos)</span>
                            </button>
                        </div>

                        <!-- Opcional: Gemini Local -->
                        <div class="bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 space-y-3">
                            <div class="flex items-center justify-between">
                                <span class="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">Geração Opcional via Gemini Local</span>
                                <span id="ct-net-status-badge" class="text-[10px] font-mono ${typeof navigator !== 'undefined' && navigator.onLine === false ? 'text-amber-400' : 'text-emerald-400'}">${typeof navigator !== 'undefined' && navigator.onLine === false ? 'Offline Ativo' : '100% Client-Side'}</span>
                            </div>
                            <input type="password" id="ct-gemini-key" value="${C.esc(prof.geminiApiKey || '')}" placeholder="Cole sua Gemini API Key aqui..."
                                class="w-full min-h-[38px] px-3 py-1.5 rounded-lg bg-[#090d16] border border-slate-700 text-xs text-cyan-300 font-mono">
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                <button type="button" id="btn-ct-gemini-run" class="w-full min-h-[40px] px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 text-xs font-bold flex items-center justify-center gap-1.5 transition">
                                    <i data-lucide="cpu" class="w-4 h-4"></i>
                                    <span>Gerar c/ Gemini 2.5</span>
                                </button>
                                <button type="button" id="btn-ct-copy-prompt" class="w-full min-h-[40px] px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition" title="Copiar prompt clínico estruturado de 4 atos">
                                    <i data-lucide="copy" class="w-3.5 h-3.5"></i>
                                    <span>Copiar Prompt IA</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Coluna Direita: Saída do Conto & Biblioteca -->
                    <div class="lg:col-span-7 space-y-4">
                        <div class="bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 sm:p-5 space-y-4">
                            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                                <div>
                                    <div class="flex flex-wrap items-center gap-2">
                                        <span id="ct-story-source-badge" class="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800 text-slate-400">Motor Modular</span>
                                        <span id="ct-story-meta-bar" class="text-[10px] font-mono text-amber-400/80"></span>
                                    </div>
                                    <h3 id="ct-story-title" class="text-base sm:text-lg font-bold text-amber-200 mt-1">Carregando...</h3>
                                </div>
                                <div class="flex items-center gap-2">
                                    <button type="button" id="btn-ct-save-library" class="min-h-[38px] px-3 py-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-1">
                                        <i data-lucide="bookmark" class="w-3.5 h-3.5"></i>
                                        <span>Salvar Favorito</span>
                                    </button>
                                    <button type="button" id="btn-ct-read-amber" class="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-amber-500/10">
                                        <i data-lucide="book-open" class="w-4 h-4"></i>
                                        <span>Leitor Âmbar</span>
                                    </button>
                                </div>
                            </div>

                            <div id="ct-story-body" class="space-y-3 font-serif"></div>

                            <div class="bg-[#090d16] border border-amber-900/40 rounded-xl p-3.5 space-y-1">
                                <span class="text-[11px] font-mono uppercase tracking-wider text-amber-500/80">Sussurro Final de Conexão:</span>
                                <p id="ct-story-question" class="text-sm font-serif italic text-amber-200"></p>
                            </div>
                        </div>

                        <!-- Biblioteca Local de Contos Favoritos -->
                        <div class="bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 space-y-3">
                            <div class="flex flex-wrap items-center justify-between gap-2">
                                <h3 class="text-sm font-bold font-mono uppercase tracking-wider text-slate-200">Biblioteca Local de Contos Favoritos</h3>
                                <div class="flex flex-wrap items-center gap-2">
                                    <input type="text" id="ct-library-search" placeholder="Filtrar salvos..."
                                        class="min-h-[32px] px-2.5 py-1 rounded-lg bg-[#090d16] border border-slate-700 text-xs text-slate-200 w-36 sm:w-44 focus:outline-none focus:border-amber-500">
                                    <button type="button" id="btn-ct-export-lib" class="min-h-[32px] px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-emerald-300 text-[11px] font-mono" title="Exportar biblioteca de contos (.json)">Exportar</button>
                                    <button type="button" id="btn-ct-export-amber-html" class="min-h-[32px] px-2.5 py-1 rounded-lg bg-amber-950/70 hover:bg-amber-900/70 border border-amber-500/40 text-amber-200 text-[11px] font-mono" title="Baixar livreto offline em modo âmbar low-blue-light (.html)">Livreto .HTML</button>
                                    <button type="button" id="btn-ct-import-lib" class="min-h-[32px] px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-300 text-[11px] font-mono" title="Importar biblioteca de contos (.json)">Importar</button>
                                    <input type="file" id="input-ct-import-lib" accept=".json,application/json" class="hidden">
                                    <span id="ct-library-count" class="text-xs font-mono text-slate-400">0 contos salvos</span>
                                </div>
                            </div>
                            <div id="ct-saved-library-list" class="space-y-2 max-h-60 overflow-y-auto pr-1"></div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        loadAmberPrefs();
        const hadSavedDraft = Boolean(lastStoryParams && currentComposedStory && currentComposedStory.text);
        bindContosEvents();
        if (hadSavedDraft) {
            const themeEl = document.getElementById('ct-theme');
            const scEl = document.getElementById('ct-scenario');
            const toneEl = document.getElementById('ct-tone');
            const metaEl = document.getElementById('ct-metaphor');
            const qEl = document.getElementById('ct-question');
            if (themeEl && lastStoryParams.themeKey && STORY_THEMES[lastStoryParams.themeKey]) themeEl.value = lastStoryParams.themeKey;
            if (scEl && lastStoryParams.scenarioKey && STORY_SCENARIOS[lastStoryParams.scenarioKey]) scEl.value = lastStoryParams.scenarioKey;
            if (toneEl && lastStoryParams.tone) toneEl.value = lastStoryParams.tone;
            if (metaEl && lastStoryParams.metaphor) metaEl.value = lastStoryParams.metaphor;
            if (qEl && lastStoryParams.question) qEl.value = lastStoryParams.question;
            renderStoryOutput();
        } else {
            updateModularAndPrompt(true);
        }
        renderSavedStoriesLibrary();
        C.refreshIcons(panel);
    }

    function bindContosEvents() {
        const C = global.VaultCore;

        const childNameEl = document.getElementById('ct-child-name');
        if (childNameEl) {
            childNameEl.addEventListener('input', (e) => {
                const val = e.target.value;
                C.store.updateProfile({ childLabel: val });
                const dfIn = document.getElementById('df-profile-label');
                if (dfIn && document.activeElement !== dfIn) {
                    dfIn.value = val;
                }
                updateModularAndPrompt();
            });
        }

        const childAgeEl = document.getElementById('ct-child-age');
        if (childAgeEl) {
            childAgeEl.addEventListener('change', (e) => {
                const age = Math.max(2, Math.min(12, Number(e.target.value) || 5));
                C.store.updateProfile({ childAge: age });
                updateModularAndPrompt();
            });
        }

        const themeSelect = document.getElementById('ct-theme');
        const scSelect = document.getElementById('ct-scenario');
        const themeSearch = document.getElementById('ct-theme-search');
        const themeCountEl = document.getElementById('ct-theme-match-count');

        const filterThemesByQuery = (rawQ) => {
            if (!themeSelect) return;
            const q = String(rawQ || '').trim().toLowerCase();
            const isRegexOr = q.includes('|');
            const parts = isRegexOr ? q.split('|').map(s => s.trim()).filter(Boolean) : [q];
            const currentVal = themeSelect.value;
            const entries = Object.entries(STORY_THEMES).filter(([k, v]) => {
                if (!q) return true;
                const hay = (v.label + ' ' + v.defaultMetaphor + ' ' + k).toLowerCase();
                return isRegexOr ? parts.some(p => hay.includes(p)) : hay.includes(q);
            });
            if (entries.length === 0) {
                themeSelect.innerHTML = `<option value="frustracao">Nenhum tema encontrado para "${C.esc(q)}"</option>`;
                if (themeCountEl) themeCountEl.textContent = '0 temas';
                return;
            }
            themeSelect.innerHTML = entries.map(([k, v]) => `<option value="${k}">${v.label}</option>`).join('');
            if (entries.some(([k]) => k === currentVal)) {
                themeSelect.value = currentVal;
            } else {
                themeSelect.value = entries[0][0];
                themeSelect.dispatchEvent(new Event('change'));
            }
            if (themeCountEl) themeCountEl.textContent = `${entries.length} tema(s)`;
        };

        if (themeSearch && themeSelect) {
            themeSearch.addEventListener('input', () => filterThemesByQuery(themeSearch.value));
        }

        document.querySelectorAll('[data-ct-cat]').forEach((chip) => {
            chip.addEventListener('click', () => {
                const pat = chip.getAttribute('data-ct-cat') || '';
                document.querySelectorAll('[data-ct-cat]').forEach((cBtn) => {
                    const active = cBtn === chip;
                    cBtn.className = active
                        ? 'px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        : 'px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 text-slate-400 border border-slate-800 hover:text-amber-300';
                });
                if (themeSearch) themeSearch.value = '';
                filterThemesByQuery(pat);
            });
        });

        const btnRandomScene = document.getElementById('btn-ct-random-scene');
        if (btnRandomScene && themeSelect && scSelect) {
            btnRandomScene.addEventListener('click', () => {
                const tKeys = Object.keys(STORY_THEMES);
                const sKeys = Object.keys(STORY_SCENARIOS);
                const pickT = tKeys[Math.floor(Math.random() * tKeys.length)];
                const pickS = sKeys[Math.floor(Math.random() * sKeys.length)];
                if (themeSearch) themeSearch.value = '';
                filterThemesByQuery('');
                themeSelect.value = pickT;
                scSelect.value = pickS;
                themeSelect.dispatchEvent(new Event('change'));
                C.toast('Cena noturna sorteada com nova metáfora e bioma!', 'info', 1800);
            });
        }

        if (themeSelect) {
            themeSelect.addEventListener('change', () => {
                const th = STORY_THEMES[themeSelect.value] || STORY_THEMES.frustracao;
                const metaEl = document.getElementById('ct-metaphor');
                const qEl = document.getElementById('ct-question');
                if (metaEl) metaEl.value = th.defaultMetaphor;
                if (qEl) qEl.value = th.defaultQuestion;
                updateModularAndPrompt();
            });
            // Initial seed
            const th = STORY_THEMES[themeSelect.value] || STORY_THEMES.frustracao;
            const metaEl = document.getElementById('ct-metaphor');
            const qEl = document.getElementById('ct-question');
            if (metaEl) metaEl.value = th.defaultMetaphor;
            if (qEl) qEl.value = th.defaultQuestion;
        }

        if (scSelect) {
            scSelect.addEventListener('change', () => updateModularAndPrompt());
        }
        const toneSelect = document.getElementById('ct-tone');
        if (toneSelect) {
            toneSelect.addEventListener('change', () => updateModularAndPrompt());
        }

        const metaInput = document.getElementById('ct-metaphor');
        if (metaInput) metaInput.addEventListener('input', () => updateModularAndPrompt(false));
        const qInput = document.getElementById('ct-question');
        if (qInput) qInput.addEventListener('input', () => updateModularAndPrompt(false));

        const renderCustomMetaphorChips = () => {
            const host = document.getElementById('ct-custom-metaphors-chips');
            if (!host) return;
            if (!Array.isArray(customMetaphors) || customMetaphors.length === 0) {
                host.innerHTML = '';
                return;
            }
            host.innerHTML = customMetaphors.map((cm, idx) => `
                <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-900 border border-amber-500/30 text-[10px] font-mono text-amber-200">
                    <button type="button" data-use-custom-met="${idx}" class="hover:text-amber-100 truncate max-w-[160px]" title="${C.esc(cm.metaphor)}">★ ${C.esc(cm.label || cm.metaphor.slice(0, 28))}</button>
                    <button type="button" data-del-custom-met="${idx}" class="text-slate-500 hover:text-rose-300" title="Remover metáfora pessoal">×</button>
                </span>
            `).join('');
            host.querySelectorAll('[data-use-custom-met]').forEach((btn) => {
                btn.addEventListener('click', () => {
                    const i = parseInt(btn.getAttribute('data-use-custom-met'), 10);
                    const cm = customMetaphors[i];
                    if (!cm) return;
                    if (metaInput) metaInput.value = cm.metaphor;
                    if (qInput && cm.question) qInput.value = cm.question;
                    updateModularAndPrompt(false);
                    C.toast('Metáfora pessoal aplicada ao conto!', 'success', 1500);
                });
            });
            host.querySelectorAll('[data-del-custom-met]').forEach((btn) => {
                btn.addEventListener('click', () => {
                    const i = parseInt(btn.getAttribute('data-del-custom-met'), 10);
                    customMetaphors.splice(i, 1);
                    saveAmberPrefs();
                    renderCustomMetaphorChips();
                });
            });
        };
        renderCustomMetaphorChips();

        const btnSaveCustomMet = document.getElementById('btn-ct-save-custom-metaphor');
        if (btnSaveCustomMet) {
            btnSaveCustomMet.addEventListener('click', () => {
                const mTxt = (metaInput ? metaInput.value : '').trim();
                const qTxt = (qInput ? qInput.value : '').trim();
                if (!mTxt) {
                    C.toast('Digite uma metáfora antes de salvar.', 'warning');
                    return;
                }
                const shortLbl = mTxt.slice(0, 26) + (mTxt.length > 26 ? '…' : '');
                if (!customMetaphors.some((x) => x.metaphor === mTxt)) {
                    customMetaphors.unshift({ label: shortLbl, metaphor: mTxt, question: qTxt });
                    if (customMetaphors.length > 25) customMetaphors.pop();
                    saveAmberPrefs();
                    renderCustomMetaphorChips();
                    C.toast('Metáfora pessoal salva localmente!', 'success', 1800);
                } else {
                    C.toast('Esta metáfora já está salva nos seus atalhos.', 'info', 1500);
                }
            });
        }

        const btnCompose = document.getElementById('btn-ct-compose-offline');
        if (btnCompose) {
            btnCompose.addEventListener('click', () => {
                storyVariationSeed += 1;
                updateModularAndPrompt();
                C.toast('Conto modular offline composto em 4 atos!', 'success', 2000);
            });
        }

        const libSearch = document.getElementById('ct-library-search');
        if (libSearch) {
            libSearch.addEventListener('input', (e) => renderSavedStoriesLibrary(e.target.value));
        }

        const btnExportLib = document.getElementById('btn-ct-export-lib');
        if (btnExportLib) {
            btnExportLib.addEventListener('click', () => {
                C.exportJSON(`contos-noturnos-${C.todayISO()}.json`, {
                    app: 'dm-nexus-vault-contos',
                    exportedAt: new Date().toISOString(),
                    stories: savedStories
                });
                C.toast(`Biblioteca de ${savedStories.length} conto(s) exportada em JSON.`, 'success');
            });
        }

        const btnExportAmberHtml = document.getElementById('btn-ct-export-amber-html');
        if (btnExportAmberHtml) {
            btnExportAmberHtml.addEventListener('click', () => {
                const list = savedStories.length > 0 ? savedStories : (currentComposedStory && currentComposedStory.text ? [currentComposedStory] : []);
                if (list.length === 0) {
                    C.toast('Componha ou salve ao menos um conto antes de exportar.', 'warning');
                    return;
                }
                const pal = AMBER_PALETTES[activeAmberTheme] || AMBER_PALETTES.amber;
                const tocHtml = list.length > 1 ? `
                    <nav class="toc">
                        <div class="toc-title">Índice Rápido (${list.length} Contos)</div>
                        <ul>
                            ${list.map((st, idx) => `<li><a href="#conto-${idx + 1}">${idx + 1}. ${C.esc(st.title)}</a></li>`).join('')}
                        </ul>
                    </nav>
                ` : '';
                const storiesHtml = list.map((st, idx) => {
                    const pars = String(st.text || '').split(/\n\s*\n/).map(p => p.trim()).filter(Boolean)
                        .map(p => `<p>${C.esc(p)}</p>`).join('');
                    return `
                        <article class="story" id="conto-${idx + 1}">
                            <div class="meta">${idx + 1} de ${list.length} • ${C.esc(st.scenario || 'Conto Noturno')} • ${C.esc(st.source || 'Offline')}</div>
                            <h2>${C.esc(st.title)}</h2>
                            ${pars}
                            ${st.question ? `<div class="question"><strong>Sussurro Final de Boa-Noite:</strong><p><em>"${C.esc(st.question)}"</em></p></div>` : ''}
                        </article>
                    `;
                }).join('<hr>');
                const docHtml = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex, nofollow, noarchive">
<title>Livreto Noturno Âmbar — Offline</title>
<style>
  html { scroll-behavior: smooth; }
  body { background: ${pal.bg}; color: ${pal.text}; font-family: ${amberFontFamily === 'sans' ? 'system-ui, sans-serif' : 'Georgia, serif'}; margin: 0; padding: 18px 18px 64px; line-height: ${amberLineHeight}; font-size: ${Math.round(amberFontSizeRem * 16)}px; transition: background 0.2s, color 0.2s; }
  .progress-bar { position: fixed; top: 0; left: 0; height: 3px; width: 0%; background: #f59e0b; z-index: 20; transition: width 0.15s; }
  main { max-width: 720px; margin: 0 auto; }
  .toolbar { position: sticky; top: 0; z-index: 10; background: ${pal.bg}; border-bottom: 1px solid ${pal.boxBorder}; display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 6px; padding: 10px 0; margin-bottom: 18px; }
  .toolbar button { background: ${pal.boxBg}; color: ${pal.title}; border: 1px solid ${pal.boxBorder}; border-radius: 8px; padding: 6px 10px; font-family: monospace; font-size: 12px; cursor: pointer; }
  h1 { color: ${pal.title}; font-size: 1.5rem; margin-bottom: 4px; }
  .sub { font-family: monospace; font-size: 0.78rem; opacity: 0.75; margin-bottom: 22px; }
  .toc { background: ${pal.boxBg}; border: 1px solid ${pal.boxBorder}; border-radius: 12px; padding: 12px 16px; margin-bottom: 24px; }
  .toc-title { font-family: monospace; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.08em; color: ${pal.title}; margin-bottom: 8px; }
  .toc ul { margin: 0; padding-left: 18px; font-size: 0.88rem; }
  .toc a { color: ${pal.text}; text-decoration: none; }
  .toc a:hover { text-decoration: underline; }
  .story { margin: 28px 0; scroll-margin-top: 64px; }
  .story h2 { color: ${pal.title}; font-size: 1.35rem; margin: 6px 0 14px; }
  .meta { font-family: monospace; font-size: 0.75rem; opacity: 0.7; }
  .story p { margin: 14px 0; text-align: justify; }
  .question { background: ${pal.boxBg}; border: 1px solid ${pal.boxBorder}; border-radius: 12px; padding: 14px 16px; margin-top: 18px; color: ${pal.title}; }
  hr { border: none; border-top: 1px solid ${pal.boxBorder}; margin: 36px 0; }
</style>
</head>
<body>
<div class="progress-bar" id="pb"></div>
<main>
  <div class="toolbar">
    <button type="button" onclick="var fs=parseFloat(getComputedStyle(document.body).fontSize)||18;document.body.style.fontSize=Math.max(14,fs-2)+'px'">A−</button>
    <button type="button" onclick="var fs=parseFloat(getComputedStyle(document.body).fontSize)||18;document.body.style.fontSize=Math.min(28,fs+2)+'px'">A+</button>
    <button type="button" onclick="var lhs=['1.6','1.9','2.2'];var cur=document.body.dataset.lh||'1.9';var nxt=lhs[(lhs.indexOf(cur)+1)%lhs.length];document.body.dataset.lh=nxt;document.body.style.lineHeight=nxt;">Linhas</button>
    <button type="button" onclick="document.body.style.filter=(document.body.style.filter?'':'brightness(65%)')">Brilho</button>
    <button type="button" id="btn-auto-booklet" onclick="toggleBookletAuto()">Auto ↓</button>
    <button type="button" onclick="document.body.style.background='#0c0402';document.body.style.color='#fca5a5';">Melatonina</button>
    <button type="button" onclick="document.body.style.background='#130803';document.body.style.color='#fed7aa';">Lareira</button>
    <button type="button" onclick="document.body.style.background='#07120c';document.body.style.color='#a7f3d0';">Sálvia</button>
    <button type="button" onclick="document.body.style.background='${pal.bg}';document.body.style.color='${pal.text}';">Âmbar</button>
    <button type="button" onclick="toggleBookletBreathe()">Calma 4-6</button>
  </div>
  <div id="breathe-box" style="display:none;background:${pal.boxBg};border:1px solid ${pal.boxBorder};border-radius:10px;padding:10px 14px;margin-bottom:14px;font-family:monospace;font-size:12px;color:${pal.title};"></div>
  <h1>Livreto de Contos Noturnos Âmbar</h1>
  <div class="sub">Edição Offline Low-Blue-Light • ${list.length} conto(s) • Exportado em ${C.formatDateBR(C.todayISO())}</div>
  ${tocHtml}
  ${storiesHtml}
</main>
<script>
(function(){
  var posKey = 'amber_booklet_${C.todayISO()}';
  try {
    var savedY = parseInt(localStorage.getItem(posKey) || '0', 10);
    if (savedY > 40) setTimeout(function(){ window.scrollTo(0, savedY); }, 80);
  } catch(_) {}
  window.addEventListener('scroll', function() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var pct = h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0;
    var pb = document.getElementById('pb');
    if (pb) pb.style.width = pct + '%';
    try { localStorage.setItem(posKey, String(pct >= 96 ? 0 : Math.round(window.scrollY))); } catch(_) {}
  });
  var bTimer = null, bSec = 0;
  window.toggleBookletBreathe = function() {
    var box = document.getElementById('breathe-box');
    if (!box) return;
    if (bTimer) { clearInterval(bTimer); bTimer = null; box.style.display = 'none'; return; }
    box.style.display = 'block';
    bSec = 0;
    var tick = function() {
      var ph = bSec % 10;
      box.textContent = ph < 4 ? ('Inspire devagar pelo nariz... (' + (4 - ph) + 's)') : ('Sopre suave como folhinha... (' + (10 - ph) + 's)');
      bSec++;
    };
    tick();
    bTimer = setInterval(tick, 1000);
  };
  var autoTimer = null;
  window.toggleBookletAuto = function() {
    var btn = document.getElementById('btn-auto-booklet');
    if (autoTimer) { clearInterval(autoTimer); autoTimer = null; if (btn) btn.textContent = 'Auto ↓'; return; }
    if (btn) btn.textContent = 'Pausar ⏸';
    autoTimer = setInterval(function() {
      window.scrollBy(0, 1);
      if ((window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 2) {
        clearInterval(autoTimer); autoTimer = null; if (btn) btn.textContent = 'Auto ↓';
      }
    }, 55);
  };
})();
</script>
</body>
</html>`;
                const blob = new Blob([docHtml], { type: 'text/html;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `livreto-noturno-ambar-${C.todayISO()}.html`;
                document.body.appendChild(a);
                a.click();
                setTimeout(() => {
                    document.body.removeChild(a);
                    URL.revokeObjectURL(url);
                }, 250);
                C.toast(`Livreto Offline Âmbar (.HTML) com ${list.length} conto(s) exportado!`, 'success');
            });
        }

        const btnImportLib = document.getElementById('btn-ct-import-lib');
        const inpImportLib = document.getElementById('input-ct-import-lib');
        if (btnImportLib && inpImportLib) {
            btnImportLib.addEventListener('click', () => inpImportLib.click());
            inpImportLib.addEventListener('change', (ev) => {
                const file = ev.target.files && ev.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = (e) => {
                    try {
                        const parsed = JSON.parse(String(e.target.result || ''));
                        const arr = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.stories) ? parsed.stories : null);
                        if (!arr) throw new Error('JSON sem lista de contos.');
                        let added = 0;
                        arr.forEach((s) => {
                            if (s && s.title && s.text && !savedStories.some(ex => ex.title === s.title && ex.text === s.text)) {
                                savedStories.unshift(Object.assign({}, s, {
                                    id: s.id || ('CT-' + Date.now() + '_' + added),
                                    createdAt: s.createdAt || C.todayISO()
                                }));
                                added++;
                            }
                        });
                        saveStories();
                        renderSavedStoriesLibrary();
                        C.toast(`${added} conto(s) inédito(s) importado(s) para a biblioteca offline.`, 'success');
                    } catch (err) {
                        C.toast('Erro ao importar contos: ' + err.message, 'error');
                    }
                };
                reader.readAsText(file, 'utf-8');
                inpImportLib.value = '';
            });
        }

        const btnGemini = document.getElementById('btn-ct-gemini-run');
        if (btnGemini) {
            btnGemini.addEventListener('click', generateWithGeminiLocal);
        }

        const copyTextOfflineSafe = async (txt) => {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                try {
                    await navigator.clipboard.writeText(txt);
                    return true;
                } catch (_) {}
            }
            try {
                const ta = document.createElement('textarea');
                ta.value = txt;
                ta.style.position = 'fixed';
                ta.style.left = '-9999px';
                document.body.appendChild(ta);
                ta.select();
                const ok = document.execCommand('copy');
                document.body.removeChild(ta);
                return Boolean(ok);
            } catch (_) {
                return false;
            }
        };

        const btnCopyPrompt = document.getElementById('btn-ct-copy-prompt');
        if (btnCopyPrompt) {
            btnCopyPrompt.addEventListener('click', async () => {
                const promptText = buildStructuredGeminiPrompt(collectStoryParams());
                const ok = await copyTextOfflineSafe(promptText);
                C.toast(ok ? 'Prompt clínico de 4 atos copiado!' : 'Não foi possível copiar o prompt.', ok ? 'success' : 'warning', 2000);
            });
        }

        const btnRead = document.getElementById('btn-ct-read-amber');
        if (btnRead) {
            btnRead.addEventListener('click', () => openAmberNightReader(currentComposedStory));
        }

        const btnOpenAmberNow = document.getElementById('btn-open-amber-now');
        if (btnOpenAmberNow) {
            btnOpenAmberNow.addEventListener('click', () => openAmberNightReader(currentComposedStory));
        }

        const saveStoryDeduplicated = (storyObj) => {
            if (!storyObj || !storyObj.text) return;
            const duplicate = savedStories.find((s) => s.title === storyObj.title && s.text === storyObj.text);
            if (duplicate) {
                C.toast('Este conto já está salvo na biblioteca local!', 'info', 2000);
                return;
            }
            const copy = Object.assign({}, storyObj, {
                id: 'CT-' + Date.now(),
                createdAt: C.todayISO()
            });
            savedStories.unshift(copy);
            saveStories();
            renderSavedStoriesLibrary();
            C.toast('Conto salvo com sucesso na biblioteca local!', 'success');
        };

        const btnSave = document.getElementById('btn-ct-save-library');
        if (btnSave) {
            btnSave.addEventListener('click', () => saveStoryDeduplicated(currentComposedStory));
        }

        // Eventos do Modal Âmbar (vinculados uma única vez para evitar duplicação pós-restore)
        if (amberEventsBound) return;
        amberEventsBound = true;

        window.addEventListener('online', syncAmberOfflineStatusBadge);
        window.addEventListener('offline', syncAmberOfflineStatusBadge);

        const btnAmberClose = document.getElementById('btn-amber-close');
        if (btnAmberClose) btnAmberClose.addEventListener('click', closeAmberNightReader);

        const btnAmberCopy = document.getElementById('btn-amber-copy-text');
        if (btnAmberCopy) {
            btnAmberCopy.addEventListener('click', async () => {
                const target = currentComposedStory;
                if (!target || !target.text) return;
                const formatted = `${target.title}\n\n${target.text}\n\nSussurro final de boa-noite:\n"${target.question}"`;
                const ok = await copyTextOfflineSafe(formatted);
                C.toast(ok ? 'Conto copiado com formatação de leitura!' : 'Selecione e copie o texto manualmente.', ok ? 'success' : 'info');
            });
        }

        const btnAmberTxt = document.getElementById('btn-amber-export-txt');
        if (btnAmberTxt) {
            btnAmberTxt.addEventListener('click', () => {
                const target = currentComposedStory;
                if (!target || !target.text) return;
                const formatted = `${target.title}\n${'='.repeat(target.title.length)}\n\n${target.text}\n\nSussurro final de boa-noite:\n"${target.question}"\n\n[Nexus Vault • Leitor Noturno Âmbar • Zero-Backend]`;
                const blob = new Blob([formatted], { type: 'text/plain;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `conto_${(target.title || 'noturno').toLowerCase().replace(/[^a-z0-9]/g, '_')}.txt`;
                document.body.appendChild(a);
                a.click();
                setTimeout(() => {
                    document.body.removeChild(a);
                    URL.revokeObjectURL(url);
                }, 250);
                C.toast('Conto exportado em arquivo .txt!', 'success');
            });
        }

        const btnAmberHtml = document.getElementById('btn-amber-export-html');
        if (btnAmberHtml) {
            btnAmberHtml.addEventListener('click', () => {
                const target = currentComposedStory;
                if (!target || !target.text) return;
                const pal = AMBER_PALETTES[activeAmberTheme] || AMBER_PALETTES.amber;
                const safeSlug = String(target.title || 'conto-noturno')
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, '-')
                    .replace(/^-|-$/g, '')
                    .slice(0, 48) || 'conto-noturno';
                const pars = String(target.text || '').split(/\n\s*\n/).map(p => p.trim()).filter(Boolean)
                    .map(p => `<p>${C.esc(p)}</p>`).join('');
                const singleHtml = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex, nofollow, noarchive">
<title>${C.esc(target.title)} — Leitura Âmbar Offline</title>
<style>
  body { background: ${pal.bg}; color: ${pal.text}; font-family: ${amberFontFamily === 'sans' ? 'system-ui, sans-serif' : 'Georgia, serif'}; margin: 0; padding: 20px 18px 64px; line-height: ${amberLineHeight}; font-size: ${Math.round(amberFontSizeRem * 16)}px; transition: background 0.2s, color 0.2s; }
  .progress-bar { position: fixed; top: 0; left: 0; height: 3px; width: 0%; background: #f59e0b; z-index: 20; transition: width 0.15s; }
  main { max-width: 680px; margin: 0 auto; }
  .toolbar { display: flex; justify-content: flex-end; flex-wrap: wrap; gap: 8px; margin-bottom: 18px; }
  .toolbar button { background: ${pal.boxBg}; color: ${pal.title}; border: 1px solid ${pal.boxBorder}; border-radius: 8px; padding: 6px 10px; font-family: monospace; font-size: 12px; cursor: pointer; }
  h1 { color: ${pal.title}; font-size: 1.5rem; margin-bottom: 6px; }
  .meta { font-family: monospace; font-size: 0.78rem; opacity: 0.72; margin-bottom: 24px; }
  p { margin: 16px 0; text-align: justify; }
  .question { background: ${pal.boxBg}; border: 1px solid ${pal.boxBorder}; border-radius: 12px; padding: 14px 18px; margin-top: 24px; color: ${pal.title}; }
</style>
</head>
<body>
<div class="progress-bar" id="pb"></div>
<main>
  <div class="toolbar">
    <button type="button" onclick="var fs=parseFloat(getComputedStyle(document.body).fontSize)||18;document.body.style.fontSize=Math.max(14,fs-2)+'px'">A-</button>
    <button type="button" onclick="var fs=parseFloat(getComputedStyle(document.body).fontSize)||18;document.body.style.fontSize=Math.min(28,fs+2)+'px'">A+</button>
    <button type="button" onclick="var lhs=['1.6','1.9','2.2'];var cur=document.body.dataset.lh||'1.9';var nxt=lhs[(lhs.indexOf(cur)+1)%lhs.length];document.body.dataset.lh=nxt;document.body.style.lineHeight=nxt;">Linhas</button>
    <button type="button" onclick="document.body.style.filter=(document.body.style.filter?'':'brightness(65%)')">Brilho</button>
    <button type="button" id="btn-auto-standalone" onclick="toggleStandaloneAuto()">Auto ↓</button>
    <button type="button" onclick="document.body.style.background='#0c0402';document.body.style.color='#fca5a5';">Melatonina</button>
    <button type="button" onclick="document.body.style.background='#07120c';document.body.style.color='#a7f3d0';">Sálvia</button>
    <button type="button" onclick="document.body.style.background='${pal.bg}';document.body.style.color='${pal.text}';">Âmbar</button>
    <button type="button" id="btn-breathe-standalone" onclick="toggleStandaloneBreathe()">Calma 4-6</button>
  </div>
  <div id="breathe-box" style="display:none;background:${pal.boxBg};border:1px solid ${pal.boxBorder};border-radius:10px;padding:10px 14px;margin-bottom:14px;font-family:monospace;font-size:12px;color:${pal.title};"></div>
  <h1>${C.esc(target.title)}</h1>
  <div class="meta">${C.esc(target.scenario || 'Conto Noturno')} • ${C.esc(target.source || 'Offline')} • Low-Blue-Light</div>
  ${pars}
  ${target.question ? `<div class="question"><strong>Sussurro Final de Boa-Noite:</strong><p><em>"${C.esc(target.question)}"</em></p></div>` : ''}
</main>
<script>
(function(){
  var posKey = 'amber_offline_${safeSlug}';
  try {
    var savedY = parseInt(localStorage.getItem(posKey) || '0', 10);
    if (savedY > 40) setTimeout(function(){ window.scrollTo(0, savedY); }, 80);
  } catch(_) {}
  window.addEventListener('scroll', function() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var pct = h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0;
    var pb = document.getElementById('pb');
    if (pb) pb.style.width = pct + '%';
    try { localStorage.setItem(posKey, String(pct >= 96 ? 0 : Math.round(window.scrollY))); } catch(_) {}
  });
  var bTimer = null, bSec = 0;
  window.toggleStandaloneBreathe = function() {
    var box = document.getElementById('breathe-box');
    if (!box) return;
    if (bTimer) { clearInterval(bTimer); bTimer = null; box.style.display = 'none'; return; }
    box.style.display = 'block';
    bSec = 0;
    var tick = function() {
      var ph = bSec % 10;
      box.textContent = ph < 4 ? ('Inspire devagar pelo nariz... (' + (4 - ph) + 's)') : ('Sopre suave como folhinha... (' + (10 - ph) + 's)');
      bSec++;
    };
    tick();
    bTimer = setInterval(tick, 1000);
  };
  var autoTimer = null;
  window.toggleStandaloneAuto = function() {
    var btn = document.getElementById('btn-auto-standalone');
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
      if (btn) btn.textContent = 'Auto ↓';
      return;
    }
    if (btn) btn.textContent = 'Pausar ⏸';
    autoTimer = setInterval(function() {
      window.scrollBy(0, 1);
      if ((window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 2) {
        clearInterval(autoTimer);
        autoTimer = null;
        if (btn) btn.textContent = 'Auto ↓';
      }
    }, 55);
  };
  document.addEventListener('keydown', function(ev) {
    if (ev.code === 'Space' && (!ev.target || ev.target.tagName !== 'BUTTON')) {
      ev.preventDefault();
      window.toggleStandaloneAuto();
    }
  });
})();
</script>
</body>
</html>`;
                const blob = new Blob([singleHtml], { type: 'text/html;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `${safeSlug}-ambar.html`;
                document.body.appendChild(a);
                a.click();
                setTimeout(() => {
                    document.body.removeChild(a);
                    URL.revokeObjectURL(url);
                }, 250);
                C.toast('Conto exportado em folha Âmbar offline (.HTML)!', 'success', 2000);
            });
        }

        const btnAmberStar = document.getElementById('btn-amber-star');
        if (btnAmberStar) {
            btnAmberStar.addEventListener('click', () => {
                saveStoryDeduplicated(currentComposedStory);
                const starLabel = document.getElementById('amber-star-label');
                if (starLabel) starLabel.textContent = 'Salvo';
                btnAmberStar.classList.add('bg-amber-500/25', 'border-amber-400');
            });
        }

        const cycleLibraryStory = (dir) => {
            if (!savedStories.length) return;
            const curIdx = savedStories.findIndex((s) => s.title === currentComposedStory.title && s.text === currentComposedStory.text);
            let nextIdx = curIdx === -1 ? 0 : (curIdx + dir + savedStories.length) % savedStories.length;
            stopSpeechNarration();
            stopAutoScroll();
            openAmberNightReader(savedStories[nextIdx]);
        };
        const btnPrevStory = document.getElementById('btn-amber-prev-story');
        const btnNextStory = document.getElementById('btn-amber-next-story');
        if (btnPrevStory) btnPrevStory.addEventListener('click', () => cycleLibraryStory(-1));
        if (btnNextStory) btnNextStory.addEventListener('click', () => cycleLibraryStory(1));

        const voiceSel = document.getElementById('amber-voice-select');
        if (voiceSel) {
            voiceSel.addEventListener('change', () => {
                amberPreferredVoiceURI = voiceSel.value || '';
                saveAmberPrefs();
                if (isSpeaking) {
                    stopSpeechNarration();
                    toggleSpeechNarration();
                }
            });
        }

        const btnScrollTop = document.getElementById('btn-amber-scroll-top');
        if (btnScrollTop) {
            btnScrollTop.addEventListener('click', () => {
                const ov = document.getElementById('amber-night-reader');
                if (ov) {
                    stopAutoScroll();
                    ov.scrollTo({ top: 0, behavior: 'smooth' });
                }
            });
        }

        const btnFinishNight = document.getElementById('btn-amber-finish-night');
        if (btnFinishNight) {
            btnFinishNight.addEventListener('click', () => {
                const today = C.todayISO();
                if (amberLastRitualDate !== today) {
                    amberBedtimeRitualCount += 1;
                    amberLastRitualDate = today;
                }
                if (currentComposedStory && (currentComposedStory.id || currentComposedStory.title)) {
                    const sk = currentComposedStory.id
                        ? encodeURIComponent(String(currentComposedStory.id))
                        : encodeURIComponent(currentComposedStory.title.slice(0, 64));
                    amberReadingPositions[sk] = 0;
                }
                saveAmberPrefs();
                const streakEl = document.getElementById('amber-ritual-streak');
                if (streakEl) streakEl.textContent = `🌙 ${amberBedtimeRitualCount} noite(s) concluída(s) • ✓ Concluído hoje`;
                btnFinishNight.textContent = '✓ Ritual Concluído Hoje';
                stopSpeechNarration();
                stopAutoScroll();
                if (isRelaxAudioPlaying) {
                    setSleepTimer(5);
                }
                C.toast('Ritual de boa-noite registrado! Bom descanso.', 'success', 2800);
            });
        }

        const btnAmberNarrate = document.getElementById('btn-amber-narrate');
        if (btnAmberNarrate) {
            btnAmberNarrate.addEventListener('click', toggleSpeechNarration);
        }

        const rateSelect = document.getElementById('amber-narrate-rate-select');
        if (rateSelect) {
            rateSelect.addEventListener('change', () => {
                amberNarrateRate = parseFloat(rateSelect.value) || 0.85;
                saveAmberPrefs();
                if (isSpeaking && speechChunkQueue.length > 0) {
                    const resumeIdx = Math.max(0, speechChunkIdx);
                    const savedQueue = speechChunkQueue.slice();
                    stopSpeechNarration();
                    speechChunkQueue = savedQueue;
                    speechChunkIdx = resumeIdx;
                    speechSessionId += 1;
                    isSpeaking = true;
                    updateNarrateUI(true);
                    speakNextChunk(speechSessionId);
                }
            });
        }

        const sleepSelect = document.getElementById('amber-sleep-timer-select');
        if (sleepSelect) {
            sleepSelect.addEventListener('change', () => {
                const mins = parseInt(sleepSelect.value, 10);
                setSleepTimer(mins);
            });
        }

        const btnFontUp = document.getElementById('btn-amber-font-up');
        if (btnFontUp) {
            btnFontUp.addEventListener('click', () => changeAmberFontSize(0.1));
        }

        const btnFontDown = document.getElementById('btn-amber-font-down');
        if (btnFontDown) {
            btnFontDown.addEventListener('click', () => changeAmberFontSize(-0.1));
        }

        const btnFontFamily = document.getElementById('btn-amber-font-family');
        if (btnFontFamily) {
            btnFontFamily.addEventListener('click', () => {
                amberFontFamily = amberFontFamily === 'serif' ? 'sans' : 'serif';
                const bEl = document.getElementById('amber-reader-body');
                if (bEl) {
                    bEl.classList.toggle('font-serif', amberFontFamily !== 'sans');
                    bEl.classList.toggle('font-sans', amberFontFamily === 'sans');
                    bEl.querySelectorAll('p').forEach((p) => {
                        p.classList.toggle('font-serif', amberFontFamily !== 'sans');
                        p.classList.toggle('font-sans', amberFontFamily === 'sans');
                    });
                }
                saveAmberPrefs();
                C.toast(`Tipografia do leitor: ${amberFontFamily === 'serif' ? 'Merriweather (Serifa)' : 'Inter (Sem Serifa)'}`, 'info', 1400);
            });
        }

        const btnAutoScroll = document.getElementById('btn-amber-autoscroll');
        if (btnAutoScroll) {
            btnAutoScroll.addEventListener('click', toggleAutoScroll);
        }

        const autoSpeedSel = document.getElementById('amber-autoscroll-speed-select');
        if (autoSpeedSel) {
            autoSpeedSel.addEventListener('change', () => {
                amberAutoScrollMs = parseInt(autoSpeedSel.value, 10) || 60;
                saveAmberPrefs();
                if (isAutoScrolling) {
                    stopAutoScroll();
                    toggleAutoScroll();
                }
            });
        }

        const btnBreathe = document.getElementById('btn-amber-breathe');
        if (btnBreathe) {
            btnBreathe.addEventListener('click', toggleBreathePacer);
        }

        const btnWakeLock = document.getElementById('btn-amber-wakelock');
        if (btnWakeLock) {
            btnWakeLock.addEventListener('click', toggleAmberWakeLock);
        }

        const btnFullscreen = document.getElementById('btn-amber-fullscreen');
        if (btnFullscreen) {
            btnFullscreen.addEventListener('click', toggleAmberFullscreen);
        }

        const btnToggleBar = document.getElementById('btn-amber-toggle-bar');
        if (btnToggleBar) {
            btnToggleBar.addEventListener('click', () => {
                amberMinimalBar = !amberMinimalBar;
                applyAmberFocusBarUI();
                saveAmberPrefs();
            });
        }

        document.querySelectorAll('[data-amber-theme]').forEach((btn) => {
            btn.addEventListener('click', () => {
                applyAmberThermalPalette(btn.getAttribute('data-amber-theme'));
            });
        });

        const lineHSelect = document.getElementById('amber-line-height-select');
        if (lineHSelect) {
            lineHSelect.addEventListener('change', () => {
                const val = parseFloat(lineHSelect.value);
                if (Number.isFinite(val)) {
                    amberLineHeight = val;
                    const bEl = document.getElementById('amber-reader-body');
                    if (bEl) bEl.style.lineHeight = String(amberLineHeight);
                    saveAmberPrefs();
                }
            });
        }

        const brightSlider = document.getElementById('amber-brightness-slider');
        if (brightSlider) {
            brightSlider.addEventListener('input', () => {
                amberBrightnessPct = Math.max(45, Math.min(100, Number(brightSlider.value) || 100));
                const ov = document.getElementById('amber-night-reader');
                const innerContent = ov ? ov.querySelector('.max-w-2xl') : null;
                if (ov) ov.style.filter = '';
                if (innerContent) innerContent.style.filter = amberBrightnessPct < 100 ? `brightness(${amberBrightnessPct}%)` : '';
                saveAmberPrefs();
            });
        }

        const btnAudioToggle = document.getElementById('btn-audio-toggle');
        if (btnAudioToggle) {
            btnAudioToggle.addEventListener('click', () => {
                if (isRelaxAudioPlaying) {
                    stopRelaxationAudio();
                } else {
                    const sel = document.getElementById('audio-mode-select');
                    const mode = sel ? sel.value : amberAudioMode;
                    startRelaxationAudio(mode);
                }
            });
        }

        const audioModeSelect = document.getElementById('audio-mode-select');
        if (audioModeSelect) {
            audioModeSelect.addEventListener('change', () => {
                amberAudioMode = audioModeSelect.value;
                saveAmberPrefs();
                if (isRelaxAudioPlaying) {
                    startRelaxationAudio(amberAudioMode);
                }
            });
        }

        const volSlider = document.getElementById('audio-volume-slider');
        if (volSlider) {
            volSlider.addEventListener('input', (e) => {
                amberAudioVolume = parseInt(e.target.value, 10);
                setRelaxationVolume(amberAudioVolume);
                saveAmberPrefs();
            });
        }

        // Tap duplo no título do Leitor Âmbar alterna Modo Foco em telas móveis
        const readerTitle = document.getElementById('amber-reader-title');
        if (readerTitle) {
            readerTitle.addEventListener('dblclick', () => {
                amberMinimalBar = !amberMinimalBar;
                applyAmberFocusBarUI();
                saveAmberPrefs();
            });
        }

        // Limpeza segura de Web Speech / posição ao sair ou ocultar página offline
        const flushOfflineAmberState = () => {
            const ov = document.getElementById('amber-night-reader');
            if (ov && !ov.classList.contains('hidden') && currentComposedStory && (currentComposedStory.id || currentComposedStory.title) && ov.scrollHeight > ov.clientHeight) {
                const sk = currentComposedStory.id
                    ? encodeURIComponent(String(currentComposedStory.id))
                    : encodeURIComponent(currentComposedStory.title.slice(0, 64));
                amberReadingPositions[sk] = Math.round(ov.scrollTop);
            }
            saveAmberPrefs();
            if (isSpeaking) stopSpeechNarration();
        };
        window.addEventListener('pagehide', flushOfflineAmberState);
        window.addEventListener('beforeunload', flushOfflineAmberState);
        window.addEventListener('vault:locked', () => {
            closeAmberNightReader();
            stopRelaxationAudio();
        });
        document.addEventListener('visibilitychange', () => {
            const ov = document.getElementById('amber-night-reader');
            const isOpen = Boolean(ov && !ov.classList.contains('hidden'));
            if (document.visibilityState === 'hidden') {
                if (isAutoScrolling) stopAutoScroll();
                if (isOpen) {
                    if (currentComposedStory && (currentComposedStory.id || currentComposedStory.title) && ov.scrollHeight > ov.clientHeight) {
                        const sk = currentComposedStory.id
                            ? encodeURIComponent(String(currentComposedStory.id))
                            : encodeURIComponent(currentComposedStory.title.slice(0, 64));
                        amberReadingPositions[sk] = Math.round(ov.scrollTop);
                    }
                    saveAmberPrefs();
                }
            } else if (document.visibilityState === 'visible' && isOpen && wakeLockDesired && !wakeLockSentinel) {
                acquireWakeLock(true);
            }
        });
    }

    function init() {
        loadStories();
        mountContosShell();

        window.addEventListener('vault:restored', () => {
            loadStories();
            mountContosShell();
        });
    }

    const api = {
        init,
        openAmberNightReader,
        startRelaxationAudio,
        stopRelaxationAudio,
        setSleepTimer,
        toggleAutoScroll,
        toggleSpeechNarration,
        stopSpeechNarration
    };

    global.VaultTabContos = api;
})(window);
