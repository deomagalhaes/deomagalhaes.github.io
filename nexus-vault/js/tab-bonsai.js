/**
 * NEXUS VAULT — Aba 2: Gestão Fitotécnica de Bonsai (Capacidade: +100 Plantas)
 * Guia Botânico Expandido (72 Espécies com Referências), Calendário Sazonal Dinâmico (Hemisfério Sul),
 * Histórico Detalhado de Manejos, Controle de Aramação/Desarame e Manejo em Lote One-Handed
 */
(function (global) {
    'use strict';

    // =========================================================================
    // 1. GUIA BOTÂNICO EXPANDIDO FITOTÉCNICO (72 ESPÉCIES CONSAGRADAS)
    // =========================================================================
    const SPECIES_GUIDE_DB = [
        // --- 1. Espécies Solicitadas do Acervo Pessoal ---
        {
            popular: 'Acerola',
            scientific: 'Malpighia emarginata',
            family: 'Malpighiaceae',
            group: 'Florífera & Frutífera',
            origin: 'América Central, Antilhas e Norte da América do Sul',
            sun: 'Sol Pleno rigoroso (mínimo 6h diárias para lignificação, redução foliar e indução floral contínua)',
            water: 'Moderada a Alta no crescimento ativo; suporta breves secas, mas aborta flores e frutos sob déficit hídrico agudo',
            repotSeason: 'Out a Jan (Calor consolidado acima de 22°C e início das chuvas de verão)',
            repotCycleMonths: 24,
            substrate: '60% Caqueira / 30% Casca de Pinus compostada / 10% Carvão moído',
            pruningGuide: 'Ramificação explosiva e vigor apical intenso. Podar após a frutificação deixando 1 a 2 pares de folhas. Pinçar ramos ladrões verticais continuamente para preservar as linhas secundárias.',
            wiringGuide: 'Ramos semilenhosos verdes dobram bem; madeira madura vitrifica rápido e lasca nas bifurcações. Aramar brotos do ano com alumínio anodizado.',
            fertGuide: 'Adubação rica em Fósforo e Potássio (farinha de ossos calcinada, Bokashi ou NPK 04-14-08) na primavera/verão para induzir floradas e frutificações sucessivas.',
            sensitivities: 'Sensível a frio intenso e geadas abaixo de 10°C; monitorar mosca-das-frutas, pulgões apicais e nematóides em substratos com solo comum.',
            references: 'LORENZI, H. et al. Frutas Brasileiras e Exóticas Cultivadas (Inst. Plantarum); EMBRAPA Agroindústria Tropical — Fisiologia da Aceroleira; HIDAKA, C. Bonsai Tropical no Brasil.'
        },
        {
            popular: 'Amora (Amoreira-preta)',
            scientific: 'Morus nigra',
            family: 'Moraceae',
            group: 'Florífera & Frutífera',
            origin: 'Ásia Ocidental / Amplamente aclimatada no Brasil',
            sun: 'Sol Pleno constante (essencial para entrenós curtos e maturação dos frutos)',
            water: 'Alta (transpiração foliar elevada na primavera/verão; jamais deixar o torrão secar por completo no calor)',
            repotSeason: 'Jul a Ago (Fim do inverno, em dormência caducifólia logo antes do intumescimento das gemas)',
            repotCycleMonths: 18,
            substrate: '60% Caqueira / 30% Casca de Pinus / 10% Pedrisco',
            pruningGuide: 'Vigor radicular e aéreo formidável. Desfolha total no verão reduz a lâmina foliar em até 75% e multiplica a ramificação fina; importante não desfolhar ramos onde se deseja frutificação imediata (frutifica em madeira de 1 ano). Poda estrutural no inverno.',
            wiringGuide: 'Brotação herbácea engrossa em poucas semanas. Vigiar arames a cada 20–25 dias na primavera/verão para evitar mordedura profunda no córtex.',
            fertGuide: 'Adubação orgânica pesada (Bokashi + torta de mamona/ossos) de Setembro a Abril; suspender nitrogênio elevado na pré-florada.',
            sensitivities: 'Cochonilhas brancas nas axilas, ferrugem foliar no fim do verão e brocas caulinares em cortes grandes não selados.',
            references: 'TOMLINSON, H. The Complete Book of Bonsai; HARRINGTON, H. Bonsai4Me — Morus Species Guide; LORENZI, H. Frutas Brasileiras e Exóticas Cultivadas.'
        },
        {
            popular: 'Buxinho',
            scientific: 'Buxus sempervirens / Buxus harlandii',
            family: 'Buxaceae',
            group: 'Tropical & Subtropical',
            origin: 'Bacia do Mediterrâneo / Ásia Oriental (B. harlandii)',
            sun: 'Sol Pleno matinal a Meia-Sombra muito ventilada (sol de verão acima de 34°C em vaso raso pode bronzear a folhagem)',
            water: 'Moderada e regular (drenagem impecável e pH neutro a levemente alcalino; raízes capilares odeiam asfixia)',
            repotSeason: 'Ago a Out (Fim do inverno / início da primavera)',
            repotCycleMonths: 36,
            substrate: '60% Caqueira / 25% Púmice ou Pedrisco / 15% Casca de Pinus (aceita traço calcário suave)',
            pruningGuide: 'Crescimento lento, denso e milimétrico. Responde com perfeição ao método "clip-and-grow" esculpindo patamares compactos. Nunca podar abaixo da última folha verde (madeira nua sem folhas raramente rebrota em Buxus).',
            wiringGuide: 'Madeira de densidade de marfim, extremamente dura e fibrosa, porém casca corticosa solta-se sob pressão. Proteger com ráfia úmida e preferir tracionadores.',
            fertGuide: 'Adubação orgânica equilibrada (pellets de liberação lenta) a cada 40–45 dias na primavera e outono.',
            sensitivities: 'Ácaros e minadores em ar seco; fungo Cylindrocladium buxicola sob abafamento e umidade noturna na copa.',
            references: 'PALL, W. European Yamadori & Buxus Cultivation; NAKA, J. Y. Bonsai Techniques I; HARRINGTON, H. Bonsai4Me — Buxus Guide.'
        },
        {
            popular: 'Caliandra-rosa (Esponjinha)',
            scientific: 'Calliandra brevipes',
            family: 'Fabaceae',
            group: 'Nativa Brasileira',
            origin: 'Nativa Brasileira (Mata Atlântica — Sul e Sudeste)',
            sun: 'Sol Pleno direto (indispensável para floradas plumosas sucessivas e folíolos compactos)',
            water: 'Moderada a Alta (espécie ripária que exige substrato aerado e fresco, sem estagnação)',
            repotSeason: 'Set a Nov (Primavera estabelecida)',
            repotCycleMonths: 24,
            substrate: '60% Caqueira / 30% Casca de Pinus / 10% Pedrisco',
            pruningGuide: 'Vigor intenso com resposta imediata de brotação traseira (back-budding). Podar logo após cada florada para manter a silhueta fina; aceita rebaixamento drástico na primavera.',
            wiringGuide: 'Lenhosa quebradiça que rompe sem aviso acústico. Aramar somente lançamentos verdes flexíveis ou conduzir via poda direcional e tirantes.',
            fertGuide: 'Adubação rica em Fósforo e Potássio no final do inverno e após floradas; leguminosa fixadora de N que dispensa ureia.',
            sensitivities: 'Nictinastia de estresse (fecha folíolos se faltar água ou após transplante); cochonilhas de carapaça em ramos internos sombreados.',
            references: 'LORENZI, H. Árvores Brasileiras (Vol. 2); Flora e Funga do Brasil (JBRJ — Calliandra brevipes); CARVALHO, P. E. R. Espécies Arbóreas Brasileiras (Embrapa).'
        },
        {
            popular: 'Caliandra-vermelha',
            scientific: 'Calliandra tweedii',
            family: 'Fabaceae',
            group: 'Nativa Brasileira',
            origin: 'Nativa Brasileira (Sul e Sudeste — matas ciliares e afloramentos)',
            sun: 'Sol Pleno absoluto',
            water: 'Moderada (maior tolerância a curtas estiagens que C. brevipes; drenagem rápida obrigatória)',
            repotSeason: 'Set a Dez (Primavera a início do verão)',
            repotCycleMonths: 24,
            substrate: '70% Caqueira / 20% Casca de Pinus / 10% Carvão moído',
            pruningGuide: 'Pinçar brotações longas deixando 2 a 3 pares de pinas. Cicatriza cortes médios lentamente, exigindo selagem imediata com pasta cicatrizante para evitar recuo de seiva.',
            wiringGuide: 'Aramar apenas ramos semilenhosos de primeiro ano com alumínio macio; proteger casca com fita ou ráfia sob tração.',
            fertGuide: 'Bokashi mensal + farinha de ossos da primavera ao outono; pausar no inverno.',
            sensitivities: 'Retirada de seiva (dieback) se podada drasticamente no frio; sensível a ventos gelados encanados e sombra.',
            references: 'LORENZI, H. Árvores Brasileiras (Vol. 2); Flora e Funga do Brasil (JBRJ — Calliandra tweedii); STEVEN, R. Tropical Bonsai.'
        },
        {
            popular: 'Duranta (Pingo-de-ouro / Violeteira)',
            scientific: 'Duranta erecta',
            family: 'Verbenaceae',
            group: 'Tropical & Subtropical',
            origin: 'América Neotropical (Nativa do Brasil ao México)',
            sun: 'Sol Pleno intenso (imprescindível para pigmentação amarelo-ouro nas cultivares áureas e cachos florais violáceos)',
            water: 'Alta (sistema radicular voraz e alta evapotranspiração estival)',
            repotSeason: 'Set a Dez (Primavera / início do verão)',
            repotCycleMonths: 12,
            substrate: '60% Caqueira / 30% Casca de Pinus / 10% Pedrisco (ciclo curto pois toma o vaso de raízes rapidamente)',
            pruningGuide: 'Crescimento explosivo e formação rápida de nebari e tronco cortiçoso. Pinçar a cada 15–20 dias no verão. Excelente para madeira morta (Jin/Shari) após maturação do lenho.',
            wiringGuide: 'Ramos jovens dobram bem, mas engrossam em ritmo acelerado. Revisar e remover arames em 25–40 dias no verão.',
            fertGuide: 'Orgânica generosa na construção estrutural; reduzir N e elevar P-K caso deseje florada roxa e bagas douradas ornamentais.',
            sensitivities: 'Lagartas desfolhadoras, moscas-brancas e nematóides de galha (sempre usar substrato inerte/mineralizado esterilizado).',
            references: 'STEVEN, R. Vision of My Soul; LORENZI, H. Plantas Ornamentais no Brasil (Inst. Plantarum); HARRINGTON, H. Bonsai4Me — Duranta erecta.'
        },
        {
            popular: 'Érica-falsa / Cufea (Flor rosa da foto)',
            scientific: 'Cuphea gracilis / Cuphea hyssopifolia',
            family: 'Lythraceae',
            group: 'Florífera & Frutífera',
            origin: 'Brasil e América Tropical',
            sun: 'Sol Pleno a Meia-Sombra luminosa (4–6h de sol direto mantêm floração contínua e entrenós milimétricos)',
            water: 'Moderada a Alta (raízes capilares finas exigem umidade fresca contínua sem lâmina de água estagnada)',
            repotSeason: 'Out a Jan (Primavera quente e verão)',
            repotCycleMonths: 18,
            substrate: '55% Caqueira fina / 30% Casca de Pinus fina / 15% Perlita ou Areia grossa',
            pruningGuide: 'Pinçagem frequente com tesoura fina esculpindo nuvens compactas floridas. Ideal para escalas Mame e Shohin em estilo Hokidachi (vassoura) ou Moyogi.',
            wiringGuide: 'Ramos finíssimos e quebradiços na base. Priorizar condução por poda ("clip-and-grow") ou alumínio 0.8–1.0 mm aplicado frouxamente.',
            fertGuide: 'Biofertilizante orgânico líquido quinzenal (Setembro a Março) em metade da dose comercial.',
            sensitivities: 'Colapso súbito de ramos se o vaso raso ressecar 100% sob sol da tarde; proteger o vaso do superaquecimento no verão.',
            references: 'LORENZI, H. & SOUZA, H. M. Plantas Ornamentais no Brasil; Flora e Funga do Brasil (JBRJ — Lythraceae/Cuphea); LO, M. H. Shohin Tropical Bonsai.'
        },
        {
            popular: 'Figueira-benjamim (Fícus)',
            scientific: 'Ficus benjamina',
            family: 'Moraceae',
            group: 'Tropical & Subtropical',
            origin: 'Sul e Sudeste Asiático a Norte da Austrália',
            sun: 'Sol Pleno a Meia-Sombra intensa (a transição para sol pleno reduz folhas e fortalece a ramificação)',
            water: 'Moderada a Alta no verão; moderada no inverno (grande reserva hídrica em raízes grossas)',
            repotSeason: 'Nov a Fev (Auge do calor estival, acima de 24°C noturnos/diurnos, máxima emissão de raízes)',
            repotCycleMonths: 24,
            substrate: '60% Caqueira / 30% Casca de Pinus / 10% Carvão moído',
            pruningGuide: 'Diferente do F. microcarpa, F. benjamina tende a secar galhos se podado sem nenhuma folha ativa na ponta nos meses amenos; realizar desfolha total e podas radicais apenas no pico do verão em plantas hipervigorosas. Selar o látex com pasta cicatrizante.',
            wiringGuide: 'Excepcional elasticidade cambial e capacidade de fusão de troncos/raízes aéreas (estilo Banyan). Vigiar estrangulamento pelo arame.',
            fertGuide: 'Adubação orgânica farta (Bokashi) durante toda a estação quente e chuvosa.',
            sensitivities: 'Abscisão foliar aguda por mudança brusca de luminosidade ou correntes frias; lacerdinha/tripes (Gynaikothrips ficorum) que dobra as folhas novas em forma de pastel.',
            references: 'MEEKS, J. Ficus Bonsai: A Complete Guide; FUKUMOTO, D. True Indoor/Tropical Bonsai; NAKA, J. Y. Bonsai Techniques II.'
        },
        {
            popular: 'Fruta-dos-milagres',
            scientific: 'Synsepalum dulcificum',
            family: 'Sapotaceae',
            group: 'Florífera & Frutífera',
            origin: 'África Ocidental Tropical (Gana / Nigéria)',
            sun: 'Sol matinal suave e Meia-Sombra filtrada à tarde (radiação intensa acima de 32°C causa foto-oxidação foliar)',
            water: 'Alta e rigorosamente ácida/macia (preferir água da chuva; torrão sempre úmido e aerado)',
            repotSeason: 'Nov a Jan (Somente no auge térmico do verão, preservando parte do torrão micorrízico)',
            repotCycleMonths: 30,
            substrate: '55% Kanuma ou Caqueira ácida lavada / 35% Turfa de Sphagnum fibrosa / 10% Púmice ou Perlita (pH estrito 4.5–5.5)',
            pruningGuide: 'Metabolismo lento. Podar ponteiras deixando sempre folhas remanescentes no ramo; jamais aplicar desfolha total. Produz frutos vermelhos ricos em miraculina junto ao lenho maduro.',
            wiringGuide: 'Lignificação lenta; manter alumínio anodizado por 5 a 8 meses inspecionando a casca fina.',
            fertGuide: 'Adubos orgânicos acidificantes (torta de algodão/mamona, Bokashi ácido e quelato de ferro EDDHA). Proibido calcário ou cinzas.',
            sensitivities: 'Clorose férrica severa acima de pH 6.0; queima de pontas por sais/cloro e colapso fisiológico abaixo de 12°C.',
            references: 'LORENZI, H. et al. Frutas Brasileiras e Exóticas Cultivadas; CHEN, Z. et al. Horticulture of Synsepalum dulcificum; LO, M. H. Taiwan Tropical Fruit Bonsai.'
        },
        {
            popular: 'Ixora (Mini-ixora)',
            scientific: 'Ixora coccinea var. compacta',
            family: 'Rubiaceae',
            group: 'Florífera & Frutífera',
            origin: 'Índia Meridional e Sri Lanka',
            sun: 'Sol Pleno (imprescindível para corimbos florais densos e entrenós curtos)',
            water: 'Moderada a Alta (prefere água levemente ácida e solo fresco com alta oxigenação)',
            repotSeason: 'Out a Jan (Calor firme)',
            repotCycleMonths: 24,
            substrate: '60% Caqueira / 30% Casca de Pinus compostada (levemente ácida) / 10% Carvão moído',
            pruningGuide: 'Podar imediatamente após a queda das inflorescências, reduzindo até 1–2 nós acima da bifurcação anterior. Casca rugosa escura muito valorizada em Shohin.',
            wiringGuide: 'Lenho quebradiço nas inserções axilares! Aramar com extremo cuidado enquanto o lançamento estiver verde-avermelhado.',
            fertGuide: 'Adubação acidófila rica em Fósforo, Potássio, Magnésio e Ferro quelatado da primavera ao outono.',
            sensitivities: 'Clorose internerval em substratos alcalinos; sensível a temperaturas abaixo de 10°C, pulgões e fumagina.',
            references: 'STEVEN, R. Tropical Bonsai Mastery; LO, M. H. Bonsai Journey (Ixora Shohin); LORENZI, H. Plantas Ornamentais no Brasil.'
        },
        {
            popular: 'Jabuticaba (Sabará / Híbrida)',
            scientific: 'Plinia cauliflora / Plinia jaboticaba',
            family: 'Myrtaceae',
            group: 'Nativa Brasileira',
            origin: 'Nativa Brasileira (Mata Atlântica)',
            sun: 'Sol Pleno (com proteção leve apenas contra sol poente extremo em vasos muito rasos no verão)',
            water: 'Muito Alta (espécie higrófila ciliar; secar o torrão 1 única vez queima 100% da folhagem)',
            repotSeason: 'Nov a Jan (Pleno calor e umidade de verão; nunca transplantar no inverno)',
            repotCycleMonths: 24,
            substrate: '55% Caqueira / 35% Casca de Pinus compostada / 10% Carvão vegetal moído (pH 5.5–6.2)',
            pruningGuide: 'Pinçar brotos apicais rosados continuamente para canalizar luz e reservas ao tronco e galhos primários (caulifloria). Aceita desfolha seletiva de verão para miniaturizar folhas e iluminar o interior da copa.',
            wiringGuide: 'Galhos maduros rígidos e casca esfoliante macia que marca ao menor aperto. Envelopar arame com fita floral/ráfia ou usar tracionadores.',
            fertGuide: 'Bokashi generoso, farinha de ossos e cinza/potássio controlado na primavera/verão para floração caulinar em exemplares maduros.',
            sensitivities: 'Desidratação aguda; ferrugem das mirtáceas (Austropuccinia psidii) em brotos novos sob chuva fria e pouca ventilação.',
            references: 'LORENZI, H. Árvores Brasileiras (Vol. 1); Flora e Funga do Brasil (JBRJ — Plinia); HIDAKA, C. Arte e Técnica do Bonsai Brasileiro.'
        },
        {
            popular: 'Junípero Jacaré',
            scientific: 'Juniperus horizontalis',
            family: 'Cupressaceae',
            group: 'Conífera Clássica',
            origin: 'América do Norte',
            sun: 'Sol Pleno inegociável (6h+ de sol direto para evitar folhagem juvenil acicular frouxa)',
            water: 'Moderada (permitir leve secagem superficial entre regas; adora pulverização foliar matinal no verão seco)',
            repotSeason: 'Ago a Out (Fim de inverno / início da primavera no Hemisfério Sul)',
            repotCycleMonths: 36,
            substrate: '50% Caqueira ou Akadama / 30% Púmice ou Perlita grossa / 20% Pedrisco vulcânico (zero terra preta)',
            pruningGuide: 'Jamais tosquiar as almofadas com tesoura como cerca-viva (oxida as escamas). Pinçar brotos longos esticados na ponta dos dedos rompendo na junção natural e cortar raminhos inteiros na base oculta.',
            wiringGuide: 'Extraordinária flexibilidade para estilos Kengai (cascata), Han-Kengai e Bunjin, além de madeira morta (Jin/Shari). Nunca fazer transplante e estilização pesada na mesma estação.',
            fertGuide: 'Pellets orgânicos sólidos (Bokashi/Biogold) de Setembro a Maio.',
            sensitivities: 'Ácaro-rajado no calor seco (testar batendo o ramo sobre folha de papel branco) e podridão de Phytophthora em substrato compacto.',
            references: 'NAKA, J. Y. Bonsai Techniques I & II; HAGEDORN, M. Bonsai Heresy (Juniper Physiology); LEWIS, C. Pine & Juniper Bonsai.'
        },
        {
            popular: 'Limão-cravo (Limão-rosa)',
            scientific: 'Citrus × limonia',
            family: 'Rutaceae',
            group: 'Florífera & Frutífera',
            origin: 'Ásia Meridional / Híbrido cítrico ultra-rústico naturalizado no Brasil',
            sun: 'Sol Pleno integral',
            water: 'Moderada a Alta na expansão dos frutos; leve redução hídrica no fim do inverno estimula indução floral',
            repotSeason: 'Set a Nov (Primavera aquecida)',
            repotCycleMonths: 24,
            substrate: '60% Caqueira / 30% Casca de Pinus / 10% Pedrisco silicoso',
            pruningGuide: 'Desbastar espinhos axilares com alicate e limpar ramos cruzados internos para entrada de sol. Reduzir folhas grandes pela metade ou via desfolha parcial de verão.',
            wiringGuide: 'Ramos verdes angulosos são dóceis ao arame de alumínio; monitorar espessamento primaveril.',
            fertGuide: 'Orgânica + complexo de micronutrientes quelatados (Zn, Mn, Fe, Mg, B) indispensáveis aos citros.',
            sensitivities: 'Larva-minadora-dos-citros (Phyllocnistis citrella) nas brotações novas, pulgão-preto e cochonilhas.',
            references: 'EMBRAPA Mandioca e Fruticultura — Citricultura; TOMLINSON, H. The Complete Book of Bonsai; LORENZI, H. Frutas Brasileiras e Exóticas.'
        },
        {
            popular: 'Mexerica Ponkan',
            scientific: 'Citrus reticulata',
            family: 'Rutaceae',
            group: 'Florífera & Frutífera',
            origin: 'Índia e Sudeste Asiático / Tradicional no Sudeste e Sul do Brasil',
            sun: 'Sol Pleno constante',
            water: 'Moderada (drenagem rápida; raízes cítricas são exigentes em oxigênio)',
            repotSeason: 'Set a Nov (Primavera)',
            repotCycleMonths: 24,
            substrate: '60% Caqueira / 30% Casca de Pinus / 10% Carvão moído',
            pruningGuide: 'Podar logo após a colheita. Raleio obrigatório de frutos em bonsai (manter apenas 1 a 3 frutos em exemplares vigorosos para evitar esgotamento de carboidratos).',
            wiringGuide: 'Aramar lançamentos semilenhosos na primavera evitando pressionar gemas axilares.',
            fertGuide: 'Bokashi + reforço de Fósforo/Potássio na pré-florada e micronutrientes via foliar.',
            sensitivities: 'Minador-dos-citros, cochonilha-ortézia e fumagina associada.',
            references: 'ADAMS, P. The Art of Flowering & Fruiting Bonsai; EMBRAPA Citros; LORENZI, H. Frutas Brasileiras e Exóticas Cultivadas.'
        },
        {
            popular: 'Pau-ferro (Jucá)',
            scientific: 'Libidibia ferrea',
            family: 'Fabaceae',
            group: 'Nativa Brasileira',
            origin: 'Nativa Brasileira (Mata Atlântica e Caatinga)',
            sun: 'Sol Pleno rigoroso (maximiza a redução dos folíolos bipinados e a esfoliação do tronco)',
            water: 'Moderada (excelente resistência hídrica; nunca manter o substrato encharcado no inverno)',
            repotSeason: 'Nov a Jan (Exclusivamente com calor consolidado acima de 24°C)',
            repotCycleMonths: 24,
            substrate: '70% Caqueira / 20% Casca de Pinus / 10% Carvão moído',
            pruningGuide: 'Tronco marmorizado nobre que descama revelando placas creme, cinza e verde-oliva. Pinçar raques longas e realizar desfolha estival para compactar a copa.',
            wiringGuide: 'Cerne de dureza extrema. Aramar cedo enquanto o ramo ainda é verde-acastanhado; galhos velhos exigem tracionadores graduais.',
            fertGuide: 'Adubação moderada com Bokashi; excesso de nitrogênio alonga demais as folhas compostas.',
            sensitivities: 'Aborta ramos finos sob frio intenso (<8°C) ou transplante fora de época quente.',
            references: 'LORENZI, H. Árvores Brasileiras (Vol. 1); CARVALHO, P. E. R. Espécies Arbóreas Brasileiras (Embrapa); Flora e Funga do Brasil (JBRJ — Libidibia ferrea).'
        },
        {
            popular: 'Pitanga',
            scientific: 'Eugenia uniflora',
            family: 'Myrtaceae',
            group: 'Nativa Brasileira',
            origin: 'Nativa Brasileira (Restinga e Mata Atlântica ao Pampa)',
            sun: 'Sol Pleno (induz brotação jovem vermelho-rubi espetacular e folhas diminutas)',
            water: 'Alta no verão e moderada no inverno (aprecia substrato fresco e bem drenado)',
            repotSeason: 'Out a Jan (Primavera quente e verão)',
            repotCycleMonths: 24,
            substrate: '60% Caqueira / 30% Casca de Pinus / 10% Pedrisco',
            pruningGuide: 'Uma das mirtáceas mais generosas em brotação traseira sobre madeira velha. Desfolha parcial ou total no verão produz ramificação fina e folhas minúsculas proporcionais a Shohin e Chuhin.',
            wiringGuide: 'Casca lisa acobreada esfoliante muito sensível ao atrito metálico. Encapar o arame com fita de papel/floral e desaramar cedo.',
            fertGuide: 'Bokashi mensal na primavera/verão; suplementação de Fósforo e Potássio no fim do verão para floração de fim de inverno.',
            sensitivities: 'Pulgões nas ponteiras rubras, psilídeos e tendência a descartar um galho fraco sombreado se o ápice não for contido.',
            references: 'LORENZI, H. Árvores Brasileiras (Vol. 1); Flora e Funga do Brasil (JBRJ — Eugenia uniflora); HIDAKA, C. Bonsai de Espécies Nativas.'
        },
        {
            popular: 'Piteco / Tataré',
            scientific: 'Chloroleucon tortum',
            family: 'Fabaceae',
            group: 'Nativa Brasileira',
            origin: 'Nativa Brasileira (Endêmica da Restinga e Floresta Estacional do Sudeste)',
            sun: 'Sol Pleno absoluto o ano todo',
            water: 'Baixa a Moderada (adaptação xerofítica de restinga arenosa; drenagem ultrarrápida)',
            repotSeason: 'Nov a Fev (Somente no auge térmico do verão! Transplantar no frio paralisa raízes e mata a planta)',
            repotCycleMonths: 30,
            substrate: '70% Caqueira / 20% Pedrisco ou Perlita / 10% Casca de Pinus',
            pruningGuide: 'Obra-prima brasileira do bonsai: tronco muscular canelado, sinuoso, com casca esfoliante verde-amarelada e espinhos axilares. Podar espinhos nas zonas de trabalho e conduzir patamares limpos que exibam a linha de tronco.',
            wiringGuide: 'Ramos jovens verdes curvam com facilidade; madeira madura é elástica porém rija. Aceita escultura de madeira morta durável.',
            fertGuide: 'Bokashi moderado + farinha de ossos de Outubro a Março.',
            sensitivities: 'Podridão radicular fulminante se mantido úmido e frio no inverno (<10°C); cochonilhas nas fendas do tronco.',
            references: 'LORENZI, H. Árvores Brasileiras (Vol. 1); Flora e Funga do Brasil (JBRJ — Chloroleucon tortum, Espécie Ameaçada/Cultivada); STEVEN, R. Tropical Bonsai.'
        },
        {
            popular: 'Piteco-cortiçoso (Jurema-branca)',
            scientific: 'Chloroleucon dumosum / Chloroleucon foliolosum',
            family: 'Fabaceae',
            group: 'Nativa Brasileira',
            origin: 'Nativa Brasileira (Caatinga e Matas Secas do Nordeste e Norte de MG)',
            sun: 'Sol Pleno abrasador',
            water: 'Baixa a Moderada (deixar o substrato secar superficialmente entre regas; rega mínima no inverno)',
            repotSeason: 'Nov a Fev (Pico do calor de verão)',
            repotCycleMonths: 36,
            substrate: '75% Caqueira / 15% Pedrisco ou Areia grossa de quartzo / 10% Carvão moído',
            pruningGuide: 'Suber (cortiça) espesso, profundamente fissurado, que imprime ancianidade dramática até em árvores jovens. Podar ponteiras com tesoura afiada jamais apoiando ferramentas sobre as aletas de cortiça.',
            wiringGuide: 'Nunca enrolar arame apertado sobre ramos já suberizados (esfarela a cortiça irremediavelmente). Aramar apenas brotos lisos do ano ou usar tirantes ancorados no vaso.',
            fertGuide: 'Orgânica leve a cada 45–60 dias no período quente; excesso de adubo e água reduz a formação de cortiça densa.',
            sensitivities: 'Asfixia radicular em substratos orgânicos retentores e fungos sob chuva invernal contínua.',
            references: 'QUEIROZ, L. P. Leguminosas da Caatinga (UEFS/Royal Botanic Gardens Kew); Flora e Funga do Brasil (JBRJ — Chloroleucon); LORENZI, H. Árvores Brasileiras (Vol. 3).'
        },
        {
            popular: 'Primavera (Buganvília)',
            scientific: 'Bougainvillea glabra / Bougainvillea spectabilis',
            family: 'Nyctaginaceae',
            group: 'Florífera & Frutífera',
            origin: 'Nativa Brasileira (Mata Atlântica e Sudeste/Sul)',
            sun: 'Sol Pleno extremo (mínimo 6–8h diretas para brácteas vibrantes e compactas)',
            water: 'Moderada; aplicar ciclo controlado de leve estresse hídrico na pré-florada para explodir em brácteas',
            repotSeason: 'Nov a Fev (Calor firme de verão)',
            repotCycleMonths: 24,
            substrate: '65% Caqueira / 25% Casca de Pinus / 10% Pedrisco',
            pruningGuide: 'Podar curto (1 a 2 gemas) imediatamente após cada ciclo de floração e eliminar espinhos vigorosos. B. glabra ("Pixie" / lisa) ramifica e floresce com muito mais facilidade em bonsai que B. spectabilis.',
            wiringGuide: 'Galhos lenhosos quebram como vidro seco! Modelar estritamente enquanto o broto ainda é herbáceo/semilenhoso.',
            fertGuide: 'Baixo Nitrogênio e alto Fósforo/Potássio (farinha de ossos + cinza/PK); excesso de N gera apenas ramos ladrões espinhosos sem flor.',
            sensitivities: 'Raízes finas quebradiças como fios de vidro — no transplante NUNCA lavar a raiz nua com jato forte nem usar hashi agressivamente no núcleo do torrão.',
            references: 'LORENZI, H. Árvores Brasileiras (Vol. 3 — B. glabra); ADAMS, P. The Art of Flowering Bonsai; HARRINGTON, H. Bonsai4Me — Bougainvillea Guide.'
        },
        {
            popular: 'Rainha-do-abismo ("Seeninja")',
            scientific: 'Sinningia leucotricha',
            family: 'Gesneriaceae',
            group: 'Caudiciforme & Suculenta',
            origin: 'Nativa Brasileira (Endêmica dos paredões rochosos do Paraná — Bacia do Tibagi)',
            sun: 'Sol matinal brando e luminosidade difusa alta (sol forte do meio-dia queima a pilosidade argêntea)',
            water: 'Baixa a Moderada no crescimento (regar apenas o substrato, nunca molhar as folhas lanosas); ZERO ou mínima no repouso invernal',
            repotSeason: 'Ago a Out (Fim da dormência, exatamente quando brotos prateados apontam no topo do cáudice)',
            repotCycleMonths: 36,
            substrate: '50% Caqueira fina / 35% Púmice ou Perlita / 15% Casca de Pinus fina',
            pruningGuide: 'Planta caudiciforme herbácea perene utilizada como Kusamono nobre ou composição sobre rocha. Quando as hastes secarem após as flores tubulares coral-alaranjadas, podar rente sem ferir o tubérculo.',
            wiringGuide: 'Não se aramam as hastes tomentosas. O design consiste na elevação progressiva e enquadramento wabi-sabi do cáudice fissurado em vaso artesanal raso ou laje.',
            fertGuide: 'Adubação líquida balanceada diluída a 25% da dose mensalmente na primavera.',
            sensitivities: 'Podridão fúngica letal do cáudice se regado durante a dormência fria ou se água acumular na coroa central do tubérculo.',
            references: 'CHAUTEMS, A. Flora Fanerogâmica / Gesneriaceae do Brasil; Flora e Funga do Brasil (JBRJ — Sinningia leucotricha); YOUNG, M. Kusamono & Accent Plants.'
        },
        {
            popular: 'Rosa-do-deserto',
            scientific: 'Adenium obesum / Adenium arabicum',
            family: 'Apocynaceae',
            group: 'Caudiciforme & Suculenta',
            origin: 'África Subsaariana Oriental e Península Arábica',
            sun: 'Sol Pleno direto o dia inteiro (essencial para cáudice compacto, entrenós curtos e floração intensa)',
            water: 'Baixa mas abundante no verão (regar até escorrer e só repetir após secagem 100% do substrato); drástica redução abaixo de 15°C',
            repotSeason: 'Out a Fev (Calor acima de 25°C; deixar raízes podadas cicatrizarem à sombra por 3–5 dias antes de regar!)',
            repotCycleMonths: 24,
            substrate: '55% Caqueira / 30% Perlita ou Pedrisco / 15% Carvão vegetal moído',
            pruningGuide: 'Poda sincronizada de todos os ramos na primavera alta para equalizar auxinas e criar copa corimbosa florida. Secar a seiva com papel e selar instantaneamente com cianoacrilato (cola instantânea) ou fungicida/canela.',
            wiringGuide: 'Ramos suculentos aceitam alumínio macio frouxo ou palitos afastadores para abrir ângulos da copa. Trabalho radial de raízes (nebari polvo) sobre disco plástico no transplante.',
            fertGuide: 'Rico em Fósforo, Potássio e Cálcio/Boro na primavera e verão.',
            sensitivities: 'Podridão mole bacteriana/fúngica (Erwinia / Fusarium) por ferida radicular regada precocemente no frio; ácaros e cochonilha-de-raiz.',
            references: 'DIMMITT, M., HANSON, G. & MARTIN, D. Adenium: Sculptural Elegance, Floral Extravaganza; STEVEN, R. Caudiciform & Tropical Bonsai.'
        },
        {
            popular: 'Serissa variegata (Árvore-das-mil-estrelas)',
            scientific: 'Serissa japonica \'Variegata\' (syn. Serissa foetida)',
            family: 'Rubiaceae',
            group: 'Florífera & Frutífera',
            origin: 'Sudeste Asiático, Sul da China e Japão',
            sun: 'Sol pleno da manhã (4–5h) e proteção filtrada no pico da tarde de verão (protege as bordas creme-alvas de queimadura)',
            water: 'Moderada e rigorosamente estável (manter levemente úmido com drenagem total)',
            repotSeason: 'Set a Nov (Primavera amena)',
            repotCycleMonths: 24,
            substrate: '60% Caqueira fina / 30% Casca de Pinus fina / 10% Carvão moído',
            pruningGuide: 'Pinçar lançamentos após cada onda floral. Remover imediatamente qualquer ramo revertido totalmente verde (mais vigoroso por ter mais clorofila, ele domina e anula a parte variegada).',
            wiringGuide: 'Ramos finos aceitam alumínio 1.0–1.5 mm; casca fica corticosa e áspera com a maturidade. O nome "foetida" vem do odor sulfuroso característico ao cortar casca ou raízes.',
            fertGuide: 'Orgânico suave (Bokashi ou líquido quinzenal diluído) da primavera ao outono.',
            sensitivities: 'Reage a mudanças bruscas de local, rotação ou estresse térmico amarelando folhas internamente; sensível a podridão radicular se compactada.',
            references: 'NAKA, J. Y. Bonsai Techniques I; TOMLINSON, H. The Complete Book of Bonsai; HARRINGTON, H. Bonsai4Me — Serissa foetida.'
        },
        {
            popular: 'Tamarindo',
            scientific: 'Tamarindus indica',
            family: 'Fabaceae',
            group: 'Tropical & Subtropical',
            origin: 'África Tropical Oriental / Consagrado na Ásia Tropical e Brasil',
            sun: 'Sol Pleno intenso e calor elevado',
            water: 'Moderada no verão; baixa no inverno (alta tolerância à seca, intolerante a pés frios e molhados)',
            repotSeason: 'Dez a Fev (Exclusivamente nos meses mais quentes do verão!)',
            repotCycleMonths: 36,
            substrate: '65% Caqueira / 25% Pedrisco ou Areia grossa / 10% Casca de Pinus',
            pruningGuide: 'Clássico supremo do bonsai indonésio e filipino: casca escura fissurada ("pele de crocodilo") e folhagem pinada delicada com nictinastia noturna. Poda e desfolha parcial no verão estimulam bifurcação.',
            wiringGuide: 'Galhos jovens são elásticos e resistentes à torção; madeira antiga é densíssima e fibrosa, excelente para Shari/Uro naturalista.',
            fertGuide: 'Bokashi + farinha de ossos de Outubro a Março.',
            sensitivities: 'Estagnação e queda foliar abaixo de 12°C; oídio em invernos úmidos com pouco sol.',
            references: 'STEVEN, R. Vision of My Soul & Mission of Transformation (Tamarindus Masterworks); LORENZI, H. Árvores Exóticas no Brasil.'
        },

        // --- 2. Espécies Clássicas Complementares da Arte do Bonsai ---
        {
            popular: 'Junípero Shimpaku',
            scientific: 'Juniperus chinensis var. sargentii',
            family: 'Cupressaceae',
            group: 'Conífera Clássica',
            origin: 'Japão, Coreia, Nordeste da China e Ilha Sacalina',
            sun: 'Sol Pleno rigoroso (mínimo 6h de sol direto para manter escamas compactas e impedir reversão para agulhas juvenis espinhosas)',
            water: 'Moderada (deixar a camada superficial secar levemente; borrifar a folhagem pela manhã nos dias secos)',
            repotSeason: 'Ago a Set (Fim do inverno / início da primavera no Hemisfério Sul)',
            repotCycleMonths: 36,
            substrate: '50% Akadama ou Caqueira calibrada / 30% Púmice / 20% Rocha Vulcânica ou Pedrisco',
            pruningGuide: 'O vigor do junípero reside na folhagem, não nas raízes: nunca remover mais de 30–40% da massa verde de uma só vez. Jamais tosquiar com tesoura transversalmente às escamas; cortar raminhos alongados na base interna oculta.',
            wiringGuide: 'Referência mundial para veios vivos tortuosos margeados por Shari e Jin alvejados com calda sulfocálcica. Usar ráfia úmida e arame de cobre recozido ou alumínio estrutural.',
            fertGuide: 'Pellets orgânicos sólidos (Biogold / Bokashi) de Setembro a Maio.',
            sensitivities: 'Ácaro-vermelho em ar quente e seco, ferrugem Gymnosporangium e podridão radicular se o substrato pulverizar.',
            references: 'KOBAYASHI, K. Bonsai Masterclass; HAGEDORN, M. Bonsai Heresy (Cap. Junipers); NAKA, J. Y. Bonsai Techniques I & II.'
        },
        {
            popular: 'Junípero Procumbens',
            scientific: 'Juniperus procumbens \'Nana\'',
            family: 'Cupressaceae',
            group: 'Conífera Clássica',
            origin: 'Sul do Japão (Ilhas de Kyushu)',
            sun: 'Sol Pleno intenso com ventilação franca',
            water: 'Moderada (excelente aeração radicular; evitar água acumulada nas axilas densas à noite)',
            repotSeason: 'Ago a Set (Fim do inverno)',
            repotCycleMonths: 36,
            substrate: '50% Caqueira / 30% Púmice ou Perlita grossa / 20% Pedrisco',
            pruningGuide: 'Folhagem juvenil acicular natural de cor verde-azulada glauca. Limpar obrigatoriamente as agulhas internas amareladas e brotos axilares descendentes no outono para entrada de luz e ar.',
            wiringGuide: 'Hábito naturalmente prostrado: espécie suprema para Kengai (cascata) e Han-Kengai. Manter arame por 6 a 10 meses monitorando inchaço cambial.',
            fertGuide: 'Orgânico sólido (Bokashi) a cada 40 dias na estação de crescimento.',
            sensitivities: 'Fungo Phomopsis / Kabatina no interior abafado das almofadas não higienizadas e ácaros no verão.',
            references: 'LEWIS, C. Pine & Juniper Bonsai; NAKA, J. Y. Bonsai Techniques I; TOMLINSON, H. The Complete Book of Bonsai.'
        },
        {
            popular: 'Pinheiro Negro Japonês',
            scientific: 'Pinus thunbergii',
            family: 'Pinaceae',
            group: 'Conífera Clássica',
            origin: 'Zonas costeiras do Japão e Coreia do Sul',
            sun: 'Sol Pleno absoluto o dia inteiro e circulação de ar contínua',
            water: 'Controlada e aerada (simbiose obrigatória com ectomicorrizas brancas que perecem sob encharcamento)',
            repotSeason: 'Jul a Ago (Inverno profundo a pré-primavera no Hemisfério Sul; preservar parte do solo micorrízico antigo)',
            repotCycleMonths: 36,
            substrate: '45% Kiryu ou Pedrisco granítico / 35% Akadama ou Caqueira grossa / 20% Púmice (100% mineral granulado)',
            pruningGuide: 'O "Rei do Bonsai". Em árvores refinadas e vigorosas, executar Mekiri (corte total das velas de primavera em Nov/Dez no Brasil para induzir 2ª brotação de agulhas curtas) e Mekaki/Metsumi (seleção de 2 brotos e arranque de agulhas velhas no outono para equalizar energia).',
            wiringGuide: 'Aramação estrutural no outono/inverno com cobre recozido (fluxo de resina menor). Casca fissurada em placas corticosa nobre (especialmente var. Corticosa / Nishiki).',
            fertGuide: 'Em fase de engorda, adubar pesado o ano ativo; em fase de refinamento, SUSPENDER adubo na primavera até realizar o Mekiri, retomando forte no outono!',
            sensitivities: 'Asfixia de micorrizas, pulgão-lanígero-do-pinheiro e diplódia das pontas em verões chuvosos.',
            references: 'HAGEDORN, M. Post-Dated & Black Pine Decandling Physiology; KOBAYASHI, K. Bonsai Masterclass; KUSIDA, S. Bonsai Pine Techniques.'
        },
        {
            popular: 'Acer Palmatum',
            scientific: 'Acer palmatum (grupos Yamamomiji / Kiyohime / Deshojo)',
            family: 'Sapindaceae',
            group: 'Caducifólia & Temperada',
            origin: 'Japão, Coreia e Leste da China',
            sun: 'Sol pleno da manhã (até 11h) e sombra filtrada (sombrite 50%) nas tardes quentes brasileiras',
            water: 'Alta e de baixa salinidade (raízes finas sofrem queimadura osmótica nas pontas das folhas sob vento seco ou água salobra)',
            repotSeason: 'Jul a Ago (Final do inverno, exatamente quando as gemas vermelhas incham antes de abrir)',
            repotCycleMonths: 24,
            substrate: '50% Akadama ou Caqueira fina / 30% Púmice / 20% Casca de Pinus fina lavada',
            pruningGuide: 'Pinçar o broto central diminuto assim que o primeiro par de folhas se abre na primavera (mantém entrenós curtos). Podas de galhos médios fazer no verão ou outono inicial — podas tardias de inverno causam intensa sangria de seiva!',
            wiringGuide: 'Casca lisa de delicadeza extrema: cicatrizes de arame levam décadas para sumir. Encapar alumínio com papel, aramar frouxo e revisar a cada 3 semanas na primavera.',
            fertGuide: 'Moderada e orgânica após endurecimento da 1ª brotação primaveril (excesso de N na abertura gera entrenós longos); reforçar PK no outono.',
            sensitivities: 'Queima marginal foliar por vento seco/calor >32°C, cloro na água e fungo Verticillium em solos mal drenados.',
            references: 'ADAMS, P. Bonsai with Japanese Maples; VERTREES, J. D. & GREGORY, P. Japanese Maples; HAGEDORN, M. Bonsai Heresy.'
        },
        {
            popular: 'Acer Burgeriano (Tridente)',
            scientific: 'Acer buergerianum',
            family: 'Sapindaceae',
            group: 'Caducifólia & Temperada',
            origin: 'Leste da China e Taiwan (naturalizado no Japão como Kaede)',
            sun: 'Sol Pleno (muito mais tolerante ao calor subtropical brasileiro que o Acer palmatum, protegendo apenas vasos mame à tarde)',
            water: 'Alta no verão; moderada na primavera e outono; mínima na dormência invernal',
            repotSeason: 'Jul a Ago (Fim do inverno, pré-abertura das gemas)',
            repotCycleMonths: 12,
            substrate: '55% Caqueira ou Akadama / 25% Púmice / 20% Casca de Pinus',
            pruningGuide: 'Campeão mundial de fusão radicular sobre rocha (Sekijoju), nebari em placa contínua e calogênese rápida de cortes grandes. Responde extraordinariamente à desfolha total ou parcial de início de verão com folhas trilobadas miniaturizadas e coloração outonal laranja-escarlate.',
            wiringGuide: 'Engrossamento cambial explosivo: o arame marca em 15 a 25 dias na primavera! Preferir poda direcional e aramar fino no inverno sem folhas.',
            fertGuide: 'Adubação orgânica farta no verão para fechamento de cortes ou controlada na primavera para ramificação terciária.',
            sensitivities: 'Oídio branco em outonos úmidos e compactação rápida do vaso pelo crescimento radicular agressivo.',
            references: 'ADAMS, P. Bonsai with Japanese Maples (Trident Maple Masterclass); NAKA, J. Y. Bonsai Techniques II; KOBAYASHI, K. Bonsai Masterclass.'
        },
        {
            popular: 'Azaleia Satsuki',
            scientific: 'Rhododendron indicum',
            family: 'Ericaceae',
            group: 'Florífera & Frutífera',
            origin: 'Montanhas e margens fluviais do Japão',
            sun: 'Sol matinal pleno e meia-sombra luminosa à tarde',
            water: 'Alta e livre de calcário/cloro (raízes capilares superficiais exigem umidade uniforme e pH ácido 4.5–5.5)',
            repotSeason: 'Nov a Dez (Imediatamente após o encerramento da florada primaveril!)',
            repotCycleMonths: 24,
            substrate: '80% Kanuma pura (ou 60% Caqueira ácida fina + 20% Turfa de Sphagnum) / 20% Púmice fina',
            pruningGuide: 'Espécie de DOMINÂNCIA BASAL (oposta à maioria das árvores!): os galhos baixos são mais fortes que o ápice. Podar severamente a base deixando o topo mais folhoso após a florada, removendo ovários florais e selecionando apenas 2 brotos de cada verticilo de 5.',
            wiringGuide: 'Madeira quebradiça como giz e casca fina. Aramar com alumínio macio logo após a florada, nunca depois de Fevereiro para não derrubar gemas florais.',
            fertGuide: 'Bokashi acidófilo / torta de algodão + quelato de ferro após a florada e no outono; suspender durante a abertura das flores.',
            sensitivities: 'Clorose férrica em pH >6.0, percevejo-de-renda-da-azaleia (Stephanitis pyrioides — pontilhado prateado nas folhas) e podridão por estagnação.',
            references: 'KENNEDY, R. Satsuki Azaleas for Bonsai and Azalea Enthusiasts; KOBAYASHI, K. Satsuki Bonsai; ADAMS, P. The Art of Flowering Bonsai.'
        },
        {
            popular: 'Ulmus Parvifolia (Olmo Chinês)',
            scientific: 'Ulmus parvifolia (incl. cvs. \'Seiju\', \'Hokkaido\' e Cortiçoso)',
            family: 'Ulmaceae',
            group: 'Caducifólia & Temperada',
            origin: 'China, Coreia e Japão (Aki-nire)',
            sun: 'Sol Pleno (suporta meia-sombra luminosa, mas o sol pleno reduz as folhas serrilhadas a menos de 1 cm)',
            water: 'Moderada a Alta no verão; moderada no inverno (no Brasil comporta-se como semidecíduo no Sudeste e caducifólio no Sul)',
            repotSeason: 'Jul a Set (Fim do inverno / início da primavera)',
            repotCycleMonths: 18,
            substrate: '60% Caqueira / 30% Púmice ou Perlita / 10% Casca de Pinus',
            pruningGuide: 'Uma das espécies mais nobres e plásticas da arte do bonsai mundial: desenvolve ramificação terciária/quaternária rendilhada inigualável pelo método "clip-and-grow" (deixar alongar 6–8 folhas e podar de volta a 1–2 folhas). Casca esfoliante em mosaico alaranjado na forma típica, ou profundamente alada nas variedades cortiçosas (\'Seiju\').',
            wiringGuide: 'Ramos finos aceitam alumínio 1.0–1.5 mm no inverno para abrir patamares horizontais; nas variedades cortiçosas, nunca apertar arame sobre a cortiça madura.',
            fertGuide: 'Bokashi regular da primavera ao fim do outono; tolera bem adubações orgânicas contínuas.',
            sensitivities: 'Ácaros em verões secos (causam pontilhado bronzeado e queda foliar), pulgões na brotação primaveril e antracnose sob chuva contínua.',
            references: 'NAKA, J. Y. Bonsai Techniques I & II; HARRINGTON, H. Bonsai4Me — Ulmus parvifolia In-Depth; CHAN, P. Bonsai Masterclass.'
        },
        {
            popular: 'Piracanta',
            scientific: 'Pyracantha coccinea / Pyracantha angustifolia',
            family: 'Rosaceae',
            group: 'Florífera & Frutífera',
            origin: 'Sul da Europa, Cáucaso ao Sudoeste da China (P. angustifolia)',
            sun: 'Sol Pleno integral (crucial para corimbos brancos na primavera e pomos escarlates/alaranjados no outono-inverno)',
            water: 'Moderada a Alta durante a floração e engorda dos frutos (déficit hídrico derruba frutos verdes)',
            repotSeason: 'Ago a Set (Fim do inverno) ou Outono ameno',
            repotCycleMonths: 24,
            substrate: '60% Caqueira / 30% Casca de Pinus / 10% Pedrisco',
            pruningGuide: 'Floresce nos esporões curtos de madeira de 2 anos! Ao podar no verão/outono, preservar os raminhos curtos internos portadores de gemas florais arredondadas. Cortar as pontas dos espinhos longos com tesoura por segurança.',
            wiringGuide: 'Galhos jovens vergam bem, mas madeira madura é rígida e lasca. Desbastar excesso de frutos em árvores debilitadas.',
            fertGuide: 'Orgânica rica em Fósforo e Potássio (farinha de ossos + Bokashi) do fim do verão ao outono.',
            sensitivities: 'Pulgão-lanígero, cochonilhas, sarna (Venturia) nos frutos e fogo-bacteriano em condições abafadas.',
            references: 'ADAMS, P. The Art of Flowering & Fruiting Bonsai; TOMLINSON, H. The Complete Book of Bonsai; HARRINGTON, H. Bonsai4Me — Pyracantha.'
        },
        {
            popular: 'Romãzeira Anã',
            scientific: 'Punica granatum var. nana (\'Nejikan\' / Nana)',
            family: 'Lythraceae',
            group: 'Florífera & Frutífera',
            origin: 'Pérsia (Irã) à Bacia do Mediterrâneo',
            sun: 'Sol Pleno intenso e calor seco/ventilado',
            water: 'Moderada (permitir secagem superficial entre regas; excesso de água na florada aborta flores)',
            repotSeason: 'Ago a Set (Fim do inverno, logo no despertar das gemas rubras)',
            repotCycleMonths: 24,
            substrate: '60% Caqueira / 30% Púmice ou Pedrisco / 10% Casca de Pinus',
            pruningGuide: 'Tronco naturalmente espiralado e retorcido com veios vivos dramáticos (célebre cultivar japonesa \'Nejikan\'). Como floresce nas extremidades dos lançamentos novos da estação, deixar alguns ramos livres na primavera se quiser flores/frutos, podando os demais para ramificação.',
            wiringGuide: 'Ramos finos são quebradiços nos nós; aramar com extrema cautela na primavera e retirar rápido. Jamais podar forte no inverno rigoroso (sofre retração de seiva).',
            fertGuide: 'Bokashi + alto P-K na primavera e outono; limitar a 1–2 frutos por árvore para não exaurir o vigor.',
            sensitivities: 'Oídio branco foliar em meia-sombra úmida, pulgões nos brotos vermelhos e sensibilidade a geadas nas raízes.',
            references: 'NAKA, J. Y. Bonsai Techniques II; KOBAYASHI, K. Bonsai Masterclass (Nejikan Zakuro); ADAMS, P. Flowering Bonsai.'
        },
        {
            popular: 'Ficus Tiger Bark',
            scientific: 'Ficus microcarpa \'Tiger Bark\' (\'Kinmen\')',
            family: 'Moraceae',
            group: 'Tropical & Subtropical',
            origin: 'Taiwan (Ilha de Kinmen), Sul da China e Ryukyu',
            sun: 'Sol Pleno máximo (realça as lenticelas brancas transversais "pele de tigre" e reduz folhas drasticamente)',
            water: 'Moderada a Alta no verão quente; moderada no inverno',
            repotSeason: 'Nov a Fev (Meses de calor pleno acima de 24°C)',
            repotCycleMonths: 24,
            substrate: '60% Caqueira / 25% Casca de Pinus / 15% Pedrisco ou Carvão',
            pruningGuide: 'Uma das melhores variedades de Ficus do mundo para bonsai: brota vigorosamente até em tronco velho sem folhas, cicatriza cortes amplos formando lábios cambiais perfeitos e emite raízes aéreas sob umidade >75%. Desfolha total em Dezembro/Janeiro gera folhas ovais diminutas.',
            wiringGuide: 'Elasticidade superlativa; aceita dobras radicais envoltas em ráfia/fita de autofusão. Revisar arames mensalmente no verão.',
            fertGuide: 'Adubação orgânica pesada durante toda a primavera e verão.',
            sensitivities: 'Tripes-do-fícus (enrolamento foliar), cochonilhas e estagnação abaixo de 10°C.',
            references: 'LO, M. H. Bonsai Journey (Taiwan Kinmen Ficus); MEEKS, J. Ficus Bonsai; STEVEN, R. Vision of My Soul.'
        },
        {
            popular: 'Ficus Retusa',
            scientific: 'Ficus microcarpa (hort. \'Ficus retusa\')',
            family: 'Moraceae',
            group: 'Tropical & Subtropical',
            origin: 'Sudeste Asiático, Sul da China e Arquipélago Malaio',
            sun: 'Sol Pleno a Meia-Sombra muito iluminada',
            water: 'Moderada a Alta (alta resiliência fisiológica, mas prospera com ciclos completos de rega abundante e aeração)',
            repotSeason: 'Nov a Fev (Verão quente)',
            repotCycleMonths: 24,
            substrate: '60% Caqueira / 30% Casca de Pinus / 10% Pedrisco',
            pruningGuide: 'Vigor lendário: aceita drásticas reduções de tronco ("trunk chop"), fusão de mudas/raízes aéreas para criação de nebari tabular largo e desfolhas completas estivais. Selar cortes grandes para conter exsudação de látex.',
            wiringGuide: 'Casca cinza lisa marca com facilidade se o arame de alumínio for esquecido no verão; aplicar em 45° sem folga nem aperto inicial.',
            fertGuide: 'Bokashi mensal + adubação líquida complementar de Outubro a Abril.',
            sensitivities: 'Tripes (lacerdinha), ácaros em ambientes internos secos e perda parcial de folhas sob mudança brusca de insolação.',
            references: 'MEEKS, J. Ficus Bonsai; FUKUMOTO, D. Hawaiian Banyan Bonsai; STEVEN, R. Mission of Transformation.'
        },
        {
            popular: 'Carmona (Chá de Fukien)',
            scientific: 'Ehretia microphylla (syn. Carmona retusa)',
            family: 'Ehretiaceae (Boraginaceae)',
            group: 'Tropical & Subtropical',
            origin: 'Província de Fujian (Sul da China), Taiwan e Sudeste Asiático',
            sun: 'Sol pleno matinal (4–5h) e luz intensa filtrada à tarde; excelente sob estufa aberta bem ventilada',
            water: 'Moderada e criteriosa (substrato levemente fresco, jamais encharcado; extremamente sensível à falta de oxigênio radicular)',
            repotSeason: 'Dez a Fev (Exclusivamente no calor consolidado acima de 22°C, sem lavar totalmente o torrão)',
            repotCycleMonths: 24,
            substrate: '60% Caqueira / 25% Perlita ou Púmice / 15% Casca de Pinus',
            pruningGuide: 'Folhas pequenas coriáceas verde-escuras brilhantes com pontinhos brancos calcificados (tricomas) naturais, flores alvas o ano todo e bagas vermelhas, além de casca suberosa fendida precoce. Conduzir prioritariamente por "clip-and-grow" a 2–3 folhas; nunca aplicar desfolha total.',
            wiringGuide: 'Lenhosa rígida e sensível a torções fortes; aramar apenas ramos jovens ainda verdes.',
            fertGuide: 'Orgânico suave (Bokashi em doses moderadas) nos meses quentes.',
            sensitivities: 'Intolerante ao frio (<13°C provoca amarelecimento e queda total de folhas), pulgões, cochonilhas e podridão radicular.',
            references: 'STEVEN, R. Tropical Bonsai; TOMLINSON, H. The Complete Book of Bonsai; HARRINGTON, H. Bonsai4Me — Carmona microphylla.'
        },
        {
            popular: 'Cerejeira do Rio Grande',
            scientific: 'Eugenia involucrata',
            family: 'Myrtaceae',
            group: 'Nativa Brasileira',
            origin: 'Nativa Brasileira (Mata Atlântica e Floresta com Araucária — Sul e Sudeste)',
            sun: 'Sol Pleno (protegendo apenas brotos tenros do sol poente acima de 35°C)',
            water: 'Alta (aprecia substrato constantemente fresco e úmido, rico em oxigênio)',
            repotSeason: 'Set a Dez (Primavera aquecida)',
            repotCycleMonths: 24,
            substrate: '60% Caqueira / 30% Casca de Pinus compostada / 10% Carvão moído',
            pruningGuide: 'Casca lisa esfoliante em placas esverdeadas e canela de enorme beleza, brotação nova bordô brilhante e frutos roxo-escuros doces na primavera. Podar deixando 1–2 pares de folhas; responde bem à desfolha parcial de verão.',
            wiringGuide: 'Madeira muito densa e elástica quando jovem, endurecendo rápido. Encapar o arame para não esfolar o ritidoma liso.',
            fertGuide: 'Bokashi + farinha de ossos da primavera ao outono.',
            sensitivities: 'Ferrugem das mirtáceas em primaveras muito chuvosas e queima foliar se faltar água por um único dia quente.',
            references: 'LORENZI, H. Árvores Brasileiras (Vol. 1); CARVALHO, P. E. R. Espécies Arbóreas Brasileiras (Embrapa); Flora e Funga do Brasil (JBRJ — Eugenia involucrata).'
        },
        {
            popular: 'Araçá Amarelo',
            scientific: 'Psidium cattleianum',
            family: 'Myrtaceae',
            group: 'Nativa Brasileira',
            origin: 'Nativa Brasileira (Restinga e Mata Atlântica Litorânea/Planalto)',
            sun: 'Sol Pleno integral (altíssima rusticidade costeira e insolação)',
            water: 'Moderada a Alta no verão; moderada no inverno',
            repotSeason: 'Out a Jan (Primavera quente e verão)',
            repotCycleMonths: 24,
            substrate: '65% Caqueira / 25% Casca de Pinus / 10% Carvão moído',
            pruningGuide: 'Tronco sinuoso espetacular que descasca revelando madeira lisa marmórea rosada/creme idêntica à goiabeira, porém com folhas coriáceas obovadas muito menores e brilhantes. Tolera podas drásticas com forte rebrote epicórmico.',
            wiringGuide: 'Aramar lançamentos verdes antes da lignificação; usar tracionadores acolchoados nos galhos primários para preservar a casca lisa.',
            fertGuide: 'Bokashi mensal + reforço de potássio no verão para frutificação abundante.',
            sensitivities: 'Mosca-das-frutas (Anastrepha), psilídeo-do-araçazeiro (triozoida que encarquilha bordas jovens) e fumagina.',
            references: 'LORENZI, H. Árvores Brasileiras (Vol. 1); Flora e Funga do Brasil (JBRJ — Psidium cattleianum); HIDAKA, C. Bonsai Nativo Brasileiro.'
        },
        {
            popular: 'Ipê-Amarelo',
            scientific: 'Handroanthus chrysotrichus / Handroanthus albus',
            family: 'Bignoniaceae',
            group: 'Nativa Brasileira',
            origin: 'Nativa Brasileira (Mata Atlântica e Cerrado — Árvore-Símbolo Nacional)',
            sun: 'Sol Pleno absoluto o ano todo',
            water: 'Moderada na primavera/verão; REDUZIR significativamente no inverno seco para induzir queda foliar e diferenciação floral!',
            repotSeason: 'Set a Out (Imediatamente após a florada de fim de inverno, quando inicia a nova emissão foliar)',
            repotCycleMonths: 24,
            substrate: '70% Caqueira / 20% Casca de Pinus / 10% Pedrisco',
            pruningGuide: 'H. chrysotrichus (ipê-amarelo-cascudo/mulato) é o mais indicado para bonsai: floresce ainda jovem em vaso e reduz melhor as folhas digitadas 5-folioladas. Realizar desfolha no verão deixando a base do pecíolo para forçar bifurcação axilar curta.',
            wiringGuide: 'Galhos crescem em candelabros opostos rígidos; aramar cedo ainda verdes e vigiar marcas a cada 30 dias.',
            fertGuide: 'Rico em Fósforo e Potássio (04-14-08 / farinha de ossos) no fim do verão e outono; zero nitrogênio no inverno.',
            sensitivities: 'Ácaros e percevejos-de-renda no tempo seco, lagartas na primavera e ausência de flores se regado/adubado com N no inverno.',
            references: 'LORENZI, H. Árvores Brasileiras (Vol. 1 — Handroanthus); Flora e Funga do Brasil (JBRJ — Bignoniaceae); CARVALHO, P. E. R. Embrapa Florestas.'
        },
        {
            popular: 'Resedá (Flor-de-Merenda)',
            scientific: 'Lagerstroemia indica',
            family: 'Lythraceae',
            group: 'Caducifólia & Temperada',
            origin: 'China, Coreia e Japão (Sarusuberi — "escorrega-macaco")',
            sun: 'Sol Pleno intenso e local amplamente arejado (imprescindível contra oídio e para floração estival)',
            water: 'Alta no verão em flor; mínima durante a dormência caducifólia de inverno',
            repotSeason: 'Jul a Ago (Fim do inverno, logo antes do despertar das gemas)',
            repotCycleMonths: 24,
            substrate: '60% Caqueira / 30% Casca de Pinus / 10% Pedrisco',
            pruningGuide: 'Admirado tanto na fase sem folhas no inverno (exibindo ramificação fina e tronco marmorizado rosado-canela esfoliante) quanto na explosão de panículas crespas rosa/brancas/púrpura no verão. Floresce nos ramos novos do ano: podar curto no fim do inverno!',
            wiringGuide: 'Ramos jovens quadrangulares são flexíveis; proteger o tronco liso com tubo plástico ou ráfia se usar tensores.',
            fertGuide: 'Bokashi + alto P-K na primavera e verão para sustentar as pesadas inflorescências.',
            sensitivities: 'Altamente suscetível ao oídio branco (Erysiphe australiana) em primaveras úmidas ou meia-sombra; aplicar enxofre/calda sulfocálcica de inverno.',
            references: 'NAKA, J. Y. Bonsai Techniques II; KOBAYASHI, K. Bonsai Masterclass (Sarusuberi); ADAMS, P. The Art of Flowering Bonsai.'
        },
        {
            popular: 'Jacarandá Mimoso',
            scientific: 'Jacaranda mimosifolia',
            family: 'Bignoniaceae',
            group: 'Tropical & Subtropical',
            origin: 'Noroeste da Argentina, Bolívia e Sul/Sudeste Subtropical',
            sun: 'Sol Pleno integral',
            water: 'Moderada (reduzir no inverno seco para estimular queda foliar e eventual floração azul-violácea)',
            repotSeason: 'Set a Out (Início da primavera)',
            repotCycleMonths: 24,
            substrate: '70% Caqueira / 20% Casca de Pinus / 10% Pedrisco',
            pruningGuide: 'Folhas bipinadas rendilhadas que lembram samambaias arbóreas. Tende à forte dominância apical com lançamento vertical reto sem ramificação lateral se não for podado drasticamente e desfolhado no verão.',
            wiringGuide: 'Aramar os lançamentos jovens em curvas suaves logo no início da lignificação para quebrar a rigidez vertical da espécie.',
            fertGuide: 'Bokashi moderado na primavera/verão (excesso de nitrogênio gera folhas compostas gigantescas desproporcionais).',
            sensitivities: 'Pulgões nas ponteiras jovens e quebra das raques foliares sob ventanias secas.',
            references: 'LORENZI, H. Árvores Exóticas no Brasil (Inst. Plantarum); TOMLINSON, H. The Complete Book of Bonsai.'
        },

        // --- 3. Expansão Fitotécnica de Elite: Tropicais Asiáticas, Nativas & Clássicas Mundiais ---
        {
            popular: 'Premna Microphylla',
            scientific: 'Premna microphylla (e Premna serratifolia cv. Compacta)',
            family: 'Lamiaceae',
            group: 'Tropical & Subtropical',
            origin: 'Taiwan, Sul do Japão, Leste da China e Sudeste Asiático',
            sun: 'Sol Pleno máximo (quanto mais sol direto e ventilação, menor e mais espessa torna-se a lâmina foliar)',
            water: 'Muito Alta no verão (consome água avidamente; murcha os ponteiros em poucas horas se o vaso secar sob sol forte)',
            repotSeason: 'Out a Fev (Primavera quente e verão; produz cabeleira radicular densa que exige poda anual em vasos Shohin)',
            repotCycleMonths: 12,
            substrate: '50% Caqueira fina / 30% Perlita ou Púmice / 15% Casca de Arroz Carbonizada ou Pinus / 5% Carvão',
            pruningGuide: 'Estrela absoluta do bonsai Shohin taiwanês e indonésio! Em crescimento livre tem folhas do tamanho da palma da mão, mas após 2 a 3 desfolhas totais sucessivas no verão reduz as folhas para menos de 1 cm! Cicatrização cambial ultrarrápida e madeira aromática ("musk maple") excelente para Shari e Jin.',
            wiringGuide: 'Ramos jovens são flexíveis, mas tornam-se quebradiços na inserção com o tronco ao lignificar. Vigiar o arame a cada 2–3 semanas no verão devido ao espessamento veloz.',
            fertGuide: 'Bokashi moderado no refinamento (excesso de nitrogênio agiganta as folhas de imediato); farta adubação orgânica apenas durante engorda de tronco.',
            sensitivities: 'Sensível ao frio (<10°C induz dormência e queda foliar total — reduzir rega nessa fase!), ácaros, moscas-brancas e podridão se desfolhada no frio.',
            references: 'STEVEN, R. Vision of My Soul & Mission of Transformation; LO, Min Hsuan. Bonsai Journey (Taiwan Shohin Premna); FLORA OF CHINA — Lamiaceae/Premna.'
        },
        {
            popular: 'Serissa Snow Rose',
            scientific: 'Serissa japonica \'Snow Rose\' (syn. Serissa foetida \'Snow Rose\')',
            family: 'Rubiaceae',
            group: 'Florífera & Frutífera',
            origin: 'Cultivar selecionada no Japão / Sudeste Asiático',
            sun: 'Sol Pleno (suporta muito melhor o sol pleno direto do que as cultivares variegadas, potencializando a florada)',
            water: 'Moderada e constante (manter o substrato sempre fresco com drenagem livre; nunca deixar secar a zero nem alagar)',
            repotSeason: 'Set a Nov (Primavera consolidada)',
            repotCycleMonths: 24,
            substrate: '55% Caqueira fina / 30% Casca de Pinus fina / 15% Perlita ou Carvão moído',
            pruningGuide: 'Cultivar nobre célebre pelas flores grandes e dobradas em formato de mini-rosa branca com botões levemente rosados, além de folhas verde-escuras brilhantes um pouco mais largas e entrenós naturalmente curtos. Pinçar logo após cada pico floral e eliminar brotos ladrões que nascem nas raízes/base do nebari.',
            wiringGuide: 'Ramos jovens aceitam alumínio 1.0–1.5 mm; desenvolve casca cinza-clara suberosa muito bela com a idade. Proteger ramos maduros que lascam nos nós.',
            fertGuide: 'Bokashi suave + reforço de Fósforo/Potássio na primavera e verão; biofertilizante diluído a cada 20 dias.',
            sensitivities: 'Abortamento de botões e amarelecimento foliar sob mudança abrupta de bancada ou vento frio; pulgões nos botões florais.',
            references: 'KOBAYASHI, K. Shohin & Flowering Bonsai; ADAMS, P. The Art of Flowering Bonsai; HARRINGTON, H. Bonsai4Me — Serissa Cultivars.'
        },
        {
            popular: 'Pithecellobium Dulce (Ingá-doce / Mata-fome)',
            scientific: 'Pithecellobium dulce',
            family: 'Fabaceae',
            group: 'Tropical & Subtropical',
            origin: 'México, América Central e Norte da América do Sul (consagrado na Ásia Tropical e Brasil)',
            sun: 'Sol Pleno abrasador o dia inteiro (induz brotações novas em tons rosa-bronzeados vibrantes)',
            water: 'Moderada no verão; baixa a moderada no inverno (notável resistência à estiagem após estabelecido)',
            repotSeason: 'Nov a Fev (Auge do calor de verão)',
            repotCycleMonths: 24,
            substrate: '65% Caqueira / 25% Pedrisco ou Perlita / 10% Casca de Pinus',
            pruningGuide: 'Clássico das escolas filipina, tailandesa e indonésia ("Manila Tamarind" / "Asam Belanda"): folhas bipinadas com pares de folíolos assimétricos que se fecham à noite, estípulas espinhosas e tronco cinza-claro musculoso que funde cicatrizes drásticas ("trunk chops") com velocidade espantosa. Podar constante por "clip-and-grow" a 1–2 nós.',
            wiringGuide: 'Galhos do ano são fibrosos e flexíveis para aramação com alumínio, porém munidos de espinhos curtos (aparar espinhos antes de aramar). Engrossa rápido sob sol pleno.',
            fertGuide: 'Bokashi moderado + farinha de ossos no período quente; fixadora biológica de nitrogênio.',
            sensitivities: 'Brocas de tronco em madeira morta não tratada com calda sulfocálcica, cochonilhas e queda foliar abaixo de 10°C.',
            references: 'STEVEN, R. Vision of My Soul (Asam Belanda / Pithecellobium); LORENZI, H. Árvores Exóticas no Brasil; CABI Compendium — Pithecellobium dulce.'
        },
        {
            popular: 'Ligustrum Chinês (Alfeneiro)',
            scientific: 'Ligustrum sinense (e Ligustrum japonicum / ovalifolium)',
            family: 'Oleaceae',
            group: 'Tropical & Subtropical',
            origin: 'Sul e Centro da China, Taiwan e Vietnã',
            sun: 'Sol Pleno (indispensável para folhas ovais minúsculas; em meia-sombra alonga entrenós)',
            water: 'Muito Alta (uma das espécies mais sedentas do bonsai; raízes finas consomem toda a água do vaso diariamente no calor)',
            repotSeason: 'Ago a Out (Fim do inverno e primavera)',
            repotCycleMonths: 12,
            substrate: '55% Caqueira / 30% Casca de Pinus / 15% Pedrisco ou Perlita',
            pruningGuide: 'Verdadeira escola viva de ramificação fina: emite gemas adventícias em praticamente qualquer ponto do tronco e responde em poucos dias à poda e desfolha, formando silhuetas naturais dignas de árvores seculares em tempo recorde. Remover brotos basais do colo.',
            wiringGuide: 'Ramos jovens aceitam curvas precisas, mas incham depressa; madeira morta (Uro/Shari) esculpe-se bem, porém por ser lenho branco macio exige impermeabilização periódica com calda sulfocálcica e endurecedor.',
            fertGuide: 'Bokashi regular de Setembro a Abril; reduzir nitrogênio quando a ramificação fina já estiver formada.',
            sensitivities: 'Desidratação rápida (folhas murcham de imediato, mas recuperam se regadas a tempo), cochonilhas-de-escama e podridão branca na madeira morta não tratada.',
            references: 'HARRINGTON, H. Bonsai4Me — Ligustrum Bonsai Progression; CHAN, P. Bonsai Masterclass; STEVEN, R. Mission of Transformation.'
        },
        {
            popular: 'Wrightia Religiosa (Jasmim-d\'água)',
            scientific: 'Wrightia religiosa',
            family: 'Apocynaceae',
            group: 'Florífera & Frutífera',
            origin: 'Tailândia, Vietnã, Camboja e Península Malaia',
            sun: 'Sol Pleno intenso (necessário para floração pendente ininterrupta e redução foliar)',
            water: 'Alta no verão quente; moderada a baixa no inverno (nunca manter úmida sob frio!)',
            repotSeason: 'Dez a Fev (Exclusivamente no pico do verão tropical, acima de 25°C!)',
            repotCycleMonths: 24,
            substrate: '60% Caqueira / 25% Perlita ou Púmice / 15% Casca de Pinus',
            pruningGuide: 'Reverenciada nos templos budistas do Sudeste Asiático ("Mai Chieu Thuy"): produz flores brancas estreladas pendentes com perfume idêntico ao jasmim/flor-de-laranjeira, tronco claro com lenticelas e raízes tabulares perfeitas para estilo Neagari ou Moyogi. Aceita desfolha total no verão.',
            wiringGuide: 'Exsuda látex branco ao ser podada. Galhos engrossam rápido e cicatrizam cortes com perfeição; aramar com alumínio macio sem esmagar o córtex esponjoso.',
            fertGuide: 'Bokashi + alto Fósforo e Potássio da primavera ao fim do verão.',
            sensitivities: 'Extremamente termófila: temperaturas abaixo de 12°C derrubam todas as folhas (proteger em estufa no inverno do Sul/Sudeste serrano e suspender regas excessivas).',
            references: 'STEVEN, R. Vision of My Soul (Wrightia Masterpieces); LO, M. H. Tropical Flowering Bonsai; PHAM, H. H. Flora of Vietnam.'
        },
        {
            popular: 'Ficus Nerifolia (Folha-de-Salgueiro)',
            scientific: 'Ficus nerifolia (hort. Ficus salicaria / Ficus salicifolia)',
            family: 'Moraceae',
            group: 'Tropical & Subtropical',
            origin: 'Ásia Subtropical / África Tropical (complexo F. nerifolia / F. natalensis)',
            sun: 'Sol Pleno (mantém folhas lanceoladas estreitas com apenas 2 a 4 cm de comprimento)',
            water: 'Moderada a Alta no verão; moderada no inverno',
            repotSeason: 'Nov a Fev (Calor consolidado de verão)',
            repotCycleMonths: 24,
            substrate: '60% Caqueira / 25% Casca de Pinus / 15% Pedrisco ou Perlita',
            pruningGuide: 'Considerado por muitos mestres o melhor Ficus para bonsai de proporção refinada devido às folhas naturalmente estreitas como as de um salgueiro-chorão. Desfolha total no verão multiplica os ramos secundários a ponto de criar copas densíssimas.',
            wiringGuide: 'Galhos muito flexíveis que tendem a retornar parcialmente à posição original ("memória elástica"): deixar o arame um pouco mais firme ou usar segunda aramação após 4 meses.',
            fertGuide: 'Bokashi mensal durante todo o ciclo quente.',
            sensitivities: 'Imune ao tripes enrolador de folha que ataca o F. microcarpa! Sensível apenas a ácaros em ar seco e frio abaixo de 8°C.',
            references: 'MEEKS, J. Ficus Bonsai: Willow Leaf Ficus; HAGEDORN, M. Tropical Ficus Notes; HARRINGTON, H. Bonsai4Me — Ficus nerifolia.'
        },
        {
            popular: 'Ficus Panda (Green Island)',
            scientific: 'Ficus microcarpa \'Green Island\' / \'Panda\'',
            family: 'Moraceae',
            group: 'Tropical & Subtropical',
            origin: 'Taiwan e Ilhas do Pacífico Ocidental',
            sun: 'Sol Pleno rigoroso (mantém a tonalidade verde-esmeralda viva ou dourada no \'Golden Gate\' e entrenós curtíssimos)',
            water: 'Moderada (folhas espessas subcoriáceas transpiram menos que outros fícus; evitar encharcamento contínuo)',
            repotSeason: 'Nov a Fev (Verão quente)',
            repotCycleMonths: 24,
            substrate: '60% Caqueira / 30% Pedrisco ou Púmice / 10% Casca de Pinus',
            pruningGuide: 'Folhas ovais quase circulares, espessas e brilhantes, com hábito naturalmente compacto e excelente ramificação espontânea. Ideal para estilos Shohin compactos, Balsa (Ikadabuki) e sobre rocha.',
            wiringGuide: 'Ramos mais curtos e robustos que o F. benjamina; aramar com alumínio enquanto jovens pois quebram na base se forçados quando grossos.',
            fertGuide: 'Adubação orgânica equilibrada de Outubro a Abril.',
            sensitivities: 'Cochonilhas-de-cera e manchas pretas foliares se regado à noite no frio.',
            references: 'LO, M. H. Bonsai Journey (Taiwan Ficus Cultivars); MEEKS, J. Ficus Bonsai.'
        },
        {
            popular: 'Portulacaria Afra (Jade Anã / Spekboom)',
            scientific: 'Portulacaria afra',
            family: 'Didiereaceae',
            group: 'Caudiciforme & Suculenta',
            origin: 'África do Sul (Karoo e Cabo Oriental)',
            sun: 'Sol Pleno absoluto o ano todo (induz caules castanho-avermelhados e almofadas ultracompactas)',
            water: 'Baixa a Moderada no verão (metabolismo CAM facultativo: deixar secar completamente entre regas generosas); mínima no inverno',
            repotSeason: 'Out a Fev (Plantar em substrato SECO após poda de raízes e aguardar 5 a 7 dias para a primeira rega!)',
            repotCycleMonths: 24,
            substrate: '65% Caqueira ou Púmice / 25% Pedrisco ou Perlita / 10% Carvão moído (drenagem mineral extrema)',
            pruningGuide: 'Consagrada mundialmente por Jim Little e Walter Pall como verdadeiro bonsai escultural (muito superior à Crassula ovata pela folha diminuta e ramificação fina). Podar sempre logo acima de um par de folhas: brotam exatamente 2 novos ramos opostos na direção daquele par!',
            wiringGuide: 'Aceita perfeitamente aramação com alumínio macio! Aramar quando a planta estiver levemente desidratada (antes da rega), pois ramos túrgidos cheios d\'água estalam facilmente.',
            fertGuide: 'Bokashi ou NPK balanceado mensal no verão quente.',
            sensitivities: 'Podridão fulminante por excesso de água em frio (<8°C) e cochonilhas pulverulentas nas axilas.',
            references: 'LITTLE, J. Portulacaria afra: Dwarf Jade Bonsai; PALL, W. Succulent Bonsai Artistry; SANBI PlantZAfrica — Portulacaria afra.'
        },
        {
            popular: 'Schefflera Arboricola (Cheflera-pequena)',
            scientific: 'Heptapleurum arboricola (syn. Schefflera arboricola \'Luseane\')',
            family: 'Araliaceae',
            group: 'Tropical & Subtropical',
            origin: 'Taiwan e Ilha de Hainan (Sul da China)',
            sun: 'Sol Pleno a Meia-Sombra intensa (sol pleno reduz o pecíolo e os folíolos palmados em mais de 60%)',
            water: 'Moderada (deixar secar levemente entre regas; tolera bem ambientes internos muito iluminados)',
            repotSeason: 'Nov a Fev (Verão quente)',
            repotCycleMonths: 24,
            substrate: '60% Caqueira / 25% Casca de Pinus / 15% Pedrisco',
            pruningGuide: 'Imortalizada por David Fukumoto no Havaí para estilos Banyan tropicais e Floresta (Yose-ue) com cortinas de raízes aéreas tubulares. Realizar desfolha total no verão cortando o pecíolo a 5 mm do caule para estimular brotação de múltiplas gemas e miniaturizar as folhas compostas.',
            wiringGuide: 'Pecíolos e ramos jovens podem ser aramados para horizontalizar as copas; raízes aéreas jovens podem ser guiadas dentro de canudos plásticos até o solo.',
            fertGuide: 'Orgânica moderada (excesso de N agiganta os guarda-chuvas foliares).',
            sensitivities: 'Cochonilhas-de-carapaça marrom sob os folíolos e podridão da base em solos encharcados.',
            references: 'FUKUMOTO, D. Hawaiian Banyan Style Schefflera Bonsai; STEVEN, R. Tropical Bonsai; HARRINGTON, H. Bonsai4Me.'
        },
        {
            popular: 'Murraya Paniculata (Murta-de-cheiro)',
            scientific: 'Murraya paniculata',
            family: 'Rutaceae',
            group: 'Florífera & Frutífera',
            origin: 'Sul e Sudeste Asiático à Austrália Setentrional',
            sun: 'Sol Pleno intenso',
            water: 'Moderada (boa tolerância a breves secas; exige drenagem franca)',
            repotSeason: 'Nov a Fev (Calor pleno de verão)',
            repotCycleMonths: 24,
            substrate: '65% Caqueira / 25% Casca de Pinus / 10% Carvão ou Pedrisco',
            pruningGuide: 'Cobiçada na Ásia ("Kemuning") pela casca branco-creme finamente suberosa, cerne amarelo-marfim de dureza pétrea excepcional para escultura de Shari/Jin eternos, folíolos verde-escuros brilhantes (especialmente na var. Compacta/Min-A-Min) e flores brancas com perfume intenso de jasmim-laranjeira seguidas de bagas vermelhas.',
            wiringGuide: 'Madeira extremamente rígida! Aramar muito cedo com alumínio nos brotos tenros; cuidado com recuo de veios de seiva após podas grandes (sempre deixar tira de casca ativa alimentando o ramo).',
            fertGuide: 'Bokashi + micronutrientes cítricos (Fe, Zn, Mg) e reforço de P-K na primavera/verão.',
            sensitivities: 'Psilídeo-asiático-dos-citros (Diaphorina citri), cochonilhas e intolerância a transplantes no frio.',
            references: 'STEVEN, R. Vision of My Soul (Kemuning / Murraya); LO, M. H. Bonsai Journey; LORENZI, H. Plantas Ornamentais no Brasil.'
        },
        {
            popular: 'Sageretia Theezans (Ameixeira-do-chá)',
            scientific: 'Sageretia theezans',
            family: 'Rhamnaceae',
            group: 'Tropical & Subtropical',
            origin: 'Sul da China, Taiwan, Coreia do Sul e Índia',
            sun: 'Sol Pleno matinal e luz intensa (induz folhas novas vermelho-cobre brilhantes)',
            water: 'Alta e regular (nunca deixar o torrão ressecar totalmente, sob pena de queima imediata das brotações finas)',
            repotSeason: 'Set a Nov (Primavera consolidada)',
            repotCycleMonths: 24,
            substrate: '55% Caqueira / 35% Casca de Pinus / 10% Pedrisco',
            pruningGuide: 'Clássico histórico da escola Penjing do Sul da China (Lingnan): tronco esfoliante policromático (marrom-canela, camurça e cinza-prateado como o plátano e a Stewartia) aliado a microfolhas ovais brilhantes. Responde soberbamente ao "clip-and-grow".',
            wiringGuide: 'Madeira dura que desenvolve pequenos espinhos nos ramos maduros; conduzir preferencialmente pela técnica Lingnan de poda e crescimento ou aramar brotos muito jovens.',
            fertGuide: 'Bokashi ou biofertilizante quinzenal suave da primavera ao outono.',
            sensitivities: 'Clorose em água calcária, oídio em locais sem ventilação e desidratação aguda em vasos rasos.',
            references: 'HU, Yunhua. Chinese Penjing: Miniature Trees and Landscapes; TOMLINSON, H. The Complete Book of Bonsai; NAKA, J. Y. Bonsai Techniques II.'
        },
        {
            popular: 'Pemphis Acidula (Mirtilo-de-recife)',
            scientific: 'Pemphis acidula',
            family: 'Lythraceae',
            group: 'Tropical & Subtropical',
            origin: 'Costas coralinas tropicais do Indo-Pacífico (Okinawa, Taiwan, Indonésia e Filipinas)',
            sun: 'Sol Pleno máximo e calor tropical constante',
            water: 'Muito Alta (manter sempre úmido, inclusive com bandeja de umidade/pedrisco sob o vaso no verão quente; halófita tolerante até a água salobra)',
            repotSeason: 'Dez a Fev (Somente sob calor extremo >26°C, mexendo o mínimo possível nas raízes!)',
            repotCycleMonths: 36,
            substrate: '60% Coral britado / Caqueira / 30% Areia grossa ou Púmice / 10% Carvão (aprecia pH neutro a alcalino calcário!)',
            pruningGuide: 'Lenda viva do bonsai tropical asiático ("Santigi" na Indonésia; "Mizuganpi" em Okinawa): madeira de densidade maior que a água, madeira morta natural esculpida pelo mar, casca cinza-escura rugosa e microfolhas carnosas suculentas com minúsculas flores brancas. Pinçar ponteiras continuamente; nunca podar um galho eliminando 100% do verde desse galho (ele seca o veio!).',
            wiringGuide: 'Ramos maduros partem como porcelana na base! Aramar exclusivamente brotações jovens com alumínio fino.',
            fertGuide: 'Adubação orgânica constante no calor.',
            sensitivities: 'Extrema sensibilidade ao frio (<15°C exige estufa aquecida!), morte de galho se ficar sem pontos verdes ativos e intolerância a raiz nua.',
            references: 'STEVEN, R. Vision of My Soul & Mission of Transformation (Santigi / Pemphis Masterpieces); LO, M. H. Bonsai Journey.'
        },
        {
            popular: 'Malpighia Coccigera (Azevinho-de-Singapura)',
            scientific: 'Malpighia coccigera',
            family: 'Malpighiaceae',
            group: 'Florífera & Frutífera',
            origin: 'Antilhas e Caribe (amplamente consagrada no Sudeste Asiático e Brasil)',
            sun: 'Sol Pleno a Meia-Sombra muito luminosa',
            water: 'Moderada a Alta (aprecia solo uniformemente fresco e umidade atmosférica)',
            repotSeason: 'Out a Jan (Primavera quente e verão)',
            repotCycleMonths: 24,
            substrate: '60% Caqueira fina / 30% Casca de Pinus fina / 10% Carvão moído',
            pruningGuide: 'Possui microfolhas coriáceas verde-esmeralda com margens denteadas espinhosas (idênticas a um azevinho europeu em escala 1:10!), flores delicadas rosa-claro franjadas e pequenos frutos vermelhos, além de casca suberosa precoce. Ideal para Shohin e Mame, inclusive sobre rocha.',
            wiringGuide: 'Usar luvas finas ou pinça ao aramar devido às folhinhas espinhosas; galhos jovens curvam bem com alumínio 1.0–1.5 mm.',
            fertGuide: 'Bokashi + reforço de Fósforo na primavera/verão.',
            sensitivities: 'Sensível ao frio abaixo de 10°C, nematóides em terra comum e cochonilhas.',
            references: 'STEVEN, R. Tropical Bonsai; LORENZI, H. Plantas Ornamentais no Brasil; HARRINGTON, H. Bonsai4Me — Malpighia coccigera.'
        },
        {
            popular: 'Caliandra-branca (Esponjinha-branca)',
            scientific: 'Calliandra harrissii cv. \'Alba\' / Calliandra selloi',
            family: 'Fabaceae',
            group: 'Nativa Brasileira',
            origin: 'Nativa Brasileira (Mata Atlântica e Campos Rupestres)',
            sun: 'Sol Pleno (com leve proteção nas tardes acima de 35°C para preservar os estames alvos imaculados)',
            water: 'Moderada a Alta (drenagem rápida sem retenção lamosa)',
            repotSeason: 'Set a Nov (Primavera)',
            repotCycleMonths: 24,
            substrate: '60% Caqueira / 30% Casca de Pinus / 10% Pedrisco',
            pruningGuide: 'Inflorescências globosas de estames brancos puros que contrastam com a folhagem bipinada verde-escura. Podar curto após cada florada para adensar patamares horizontais delicados.',
            wiringGuide: 'Mesma cautela das demais Calliandras: madeira rígida e quebradiça; aramar apenas ramos juvenis verdes ou tracionar gradualmente.',
            fertGuide: 'Bokashi + farinha de ossos no fim do inverno e verão.',
            sensitivities: 'Cochonilhas brancas, recuo de seiva em cortes grandes não selados e sensibilidade a geadas.',
            references: 'LORENZI, H. Árvores Brasileiras (Vol. 2); Flora e Funga do Brasil (JBRJ — Calliandra); HIDAKA, C. Bonsai Brasileiro.'
        },
        {
            popular: 'Cabeludinha (Glomerata)',
            scientific: 'Myrciaria glazioviana',
            family: 'Myrtaceae',
            group: 'Nativa Brasileira',
            origin: 'Nativa Brasileira (Mata Atlântica — RJ, MG, ES até o Sul)',
            sun: 'Sol Pleno matinal a Meia-Sombra luminosa',
            water: 'Alta (mirtácea higrófila que exige substrato fresco contínuo e boa umidade do ar)',
            repotSeason: 'Out a Jan (Primavera quente e verão)',
            repotCycleMonths: 24,
            substrate: '55% Caqueira / 35% Casca de Pinus compostada / 10% Carvão moído',
            pruningGuide: 'Parente próxima da jabuticabeira, destaca-se pelas folhas lanceoladas pilosas acuminadas, brotação nova aveludada creme-rosada e frutificação caulinar amarelo-ouro pubescente deliciosa. Aceita poda de estruturação e desfolha parcial estival para compactar entrenós.',
            wiringGuide: 'Galhos flexíveis na juventude e casca descamante fina; proteger os ramos com fita antes de aplicar alumínio.',
            fertGuide: 'Bokashi mensal + farinha de ossos e potássio orgânico da primavera ao fim do verão.',
            sensitivities: 'Queima de pontas foliares por desidratação ou vento seco e ferrugem em locais abafados.',
            references: 'LORENZI, H. et al. Frutas Brasileiras e Exóticas Cultivadas; Flora e Funga do Brasil (JBRJ — Myrciaria glazioviana).'
        },
        {
            popular: 'Grumixama (Cereja-brasileira)',
            scientific: 'Eugenia brasiliensis',
            family: 'Myrtaceae',
            group: 'Nativa Brasileira',
            origin: 'Nativa Brasileira (Endêmica da Floresta Ombrófila Densa da Mata Atlântica)',
            sun: 'Sol Pleno matinal a Meia-Sombra bem iluminada',
            water: 'Alta e regular (água de boa qualidade, preferencialmente levemente ácida)',
            repotSeason: 'Out a Jan (Calor úmido)',
            repotCycleMonths: 24,
            substrate: '55% Caqueira / 35% Casca de Pinus compostada / 10% Carvão moído',
            pruningGuide: 'Folhas obovadas coriáceas lustrosas (reduzem significativamente após podas sucessivas e corte de metade da lâmina no verão), tronco acanelado descamante e frutos negro-purpúreos coroados por sépalas persistentes. Crescimento moderado e nobre para estilos Chokkan e Moyogi.',
            wiringGuide: 'Aramar lançamentos novos logo que endurecem o tom avermelhado inicial, cuidando para não marcar o córtex.',
            fertGuide: 'Adubação orgânica rica (Bokashi) na primavera e verão.',
            sensitivities: 'Intolerante ao ressecamento completo do torrão e a geadas fortes.',
            references: 'LORENZI, H. Árvores Brasileiras (Vol. 1); CARVALHO, P. E. R. Espécies Arbóreas Brasileiras (Embrapa); Flora e Funga do Brasil (JBRJ).'
        },
        {
            popular: 'Uvaia (Uvalha)',
            scientific: 'Eugenia pyriformis',
            family: 'Myrtaceae',
            group: 'Nativa Brasileira',
            origin: 'Nativa Brasileira (Floresta Estacional Semidecidual e Mata Atlântica — SP, MG, PR, SC, RS)',
            sun: 'Sol Pleno integral (muito resistente à insolação e geadas leves)',
            water: 'Moderada a Alta (aprecia solo fresco com excelente drenagem)',
            repotSeason: 'Set a Dez (Primavera)',
            repotCycleMonths: 24,
            substrate: '60% Caqueira / 30% Casca de Pinus / 10% Pedrisco',
            pruningGuide: 'Tronco tortuoso esfoliante em placas camurça-avermelhadas, folhas lanceoladas pequenas que se reduzem admiravelmente no bonsai e frutos amarelo-ouro aveludados de aroma inconfundível. Responde com vigor à poda de ramificação e desfolha estival.',
            wiringGuide: 'Galhos jovens muito maleáveis; usar proteção sob o arame nos ramos primários já descamantes.',
            fertGuide: 'Bokashi + farinha de ossos da primavera ao outono.',
            sensitivities: 'Mosca-das-frutas nos frutos maduros e ferrugem das mirtáceas em brotos novos sob umidade abafada.',
            references: 'LORENZI, H. Árvores Brasileiras (Vol. 1); Flora e Funga do Brasil (JBRJ — Eugenia pyriformis); CARVALHO, P. E. R. Embrapa Florestas.'
        },
        {
            popular: 'Cambuí / Murta-do-campo',
            scientific: 'Myrciaria tenella (e Myrcia multiflora)',
            family: 'Myrtaceae',
            group: 'Nativa Brasileira',
            origin: 'Nativa Brasileira (Mata Atlântica, Restingas e Matas de Altitude)',
            sun: 'Sol Pleno a Meia-Sombra muito luminosa',
            water: 'Alta (raízes finas exigem substrato sempre fresco, nunca seco a zero)',
            repotSeason: 'Out a Jan (Primavera quente e verão)',
            repotCycleMonths: 24,
            substrate: '60% Caqueira fina / 30% Casca de Pinus fina / 10% Carvão moído',
            pruningGuide: 'Tesouro da flora nacional para bonsai: nasce naturalmente com microfolhas elípticas brilhantes (1 a 2 cm!), brotação avermelhada e tronco liso maculado em tons pérola, rosa e cinza que rivaliza com a famosa Stewartia monadelpha japonesa. Ideal para Hokidachi, Yose-ue (floresta) e Shohin.',
            wiringGuide: 'Ramos finíssimos e densos: priorizar "clip-and-grow" com tesoura fina e aramar apenas galhos estruturais com alumínio encapado.',
            fertGuide: 'Bokashi suave mensal durante toda a estação quente.',
            sensitivities: 'Morte súbita de raminhos finos caso passe sede em dia quente de verão.',
            references: 'LORENZI, H. Árvores Brasileiras (Vol. 2 — Myrciaria tenella); Flora e Funga do Brasil (JBRJ — Myrtaceae); HIDAKA, C. Bonsai Brasileiro.'
        },
        {
            popular: 'Espinheiro-maricá',
            scientific: 'Mimosa bimucronata',
            family: 'Fabaceae',
            group: 'Nativa Brasileira',
            origin: 'Nativa Brasileira (Sul, Sudeste e Centro-Oeste — várzeas e bordas de mata)',
            sun: 'Sol Pleno absoluto',
            water: 'Alta no verão (espécie adaptada inclusive a terrenos úmidos, mas em vaso prefere aeração franca)',
            repotSeason: 'Set a Dez (Primavera)',
            repotCycleMonths: 18,
            substrate: '60% Caqueira / 30% Casca de Pinus / 10% Pedrisco',
            pruningGuide: 'Crescimento ultrarrápido de tronco, casca fissurada rústica, acúleos defensivos e copa em guarda-sol ("estilo acácia africana" / Flat-top) com folíolos bipinados minúsculos e panículas brancas perfumadas no verão. Tolera podas severas de rebaixamento.',
            wiringGuide: 'Aparar acúleos antes de aramar; galhos engrossam muito rápido no verão (remover arames em 30 dias).',
            fertGuide: 'Adubação moderada rica em P-K; leguminosa nodulífera autossuficiente em parte do nitrogênio.',
            sensitivities: 'Retração de galhos sombreados internos — manter a copa aberta à entrada de luz solar.',
            references: 'LORENZI, H. Árvores Brasileiras (Vol. 1); CARVALHO, P. E. R. Espécies Arbóreas Brasileiras (Embrapa); Flora e Funga do Brasil (JBRJ).'
        },
        {
            popular: 'Aroeira-pimenteira (Aroeira-mansa)',
            scientific: 'Schinus terebinthifolia',
            family: 'Anacardiaceae',
            group: 'Nativa Brasileira',
            origin: 'Nativa Brasileira (Restinga ao Planalto — da Bahia ao Rio Grande do Sul)',
            sun: 'Sol Pleno integral',
            water: 'Moderada (rústica e tolerante a secas curtas; evitar excesso hídrico invernal)',
            repotSeason: 'Set a Dez (Primavera)',
            repotCycleMonths: 24,
            substrate: '65% Caqueira / 25% Casca de Pinus / 10% Pedrisco',
            pruningGuide: 'Tronco tortuoso de casca grossa fissurada escura com caráter centenário precoce, folhas compostas aromáticas e cachos de frutos rosa-vermelhos (pimenta-rosa) em exemplares femininos (espécie dioica). Realizar desfolha de verão para reduzir o número e o tamanho dos folíolos.',
            wiringGuide: 'Galhos jovens resinosos são flexíveis ao alumínio; cicatriza bem cortes selados.',
            fertGuide: 'Bokashi + reforço de Fósforo/Potássio na primavera para exemplares femininos frutificarem.',
            sensitivities: 'Psilídeo formador de pequenas galhas foliares circulares (Calophya) e sensibilidade cutânea à seiva resinosa em pessoas alérgicas.',
            references: 'LORENZI, H. Árvores Brasileiras (Vol. 1); CARVALHO, P. E. R. Espécies Arbóreas Brasileiras (Embrapa); Flora e Funga do Brasil (JBRJ).'
        },
        {
            popular: 'Guajuvira',
            scientific: 'Cordia americana (syn. Patagonula americana)',
            family: 'Cordiaceae',
            group: 'Nativa Brasileira',
            origin: 'Nativa Brasileira (Sul, Sudeste e Mato Grosso do Sul)',
            sun: 'Sol Pleno constante',
            water: 'Moderada a Alta no verão; moderada no inverno',
            repotSeason: 'Set a Nov (Primavera)',
            repotCycleMonths: 24,
            substrate: '60% Caqueira / 30% Casca de Pinus / 10% Pedrisco',
            pruningGuide: 'Consagrada pelos mestres do Sul do Brasil como uma das maiores nativas para bonsai: nebari vigoroso, casca cinza-escura rugosa, madeira nobre flexível e elástica (usada historicamente em arcos!) e redução foliar extraordinária para folhas diminutas após desfolhas sucessivas.',
            wiringGuide: 'Excepcional resistência mecânica à curvatura sem quebrar! Aceita aramação estrutural e refinamento fino.',
            fertGuide: 'Bokashi regular da primavera ao outono.',
            sensitivities: 'Pulgões e cochonilhas ocasionais na brotação nova; altíssima resistência a geadas e calor.',
            references: 'LORENZI, H. Árvores Brasileiras (Vol. 1); CARVALHO, P. E. R. Espécies Arbóreas Brasileiras (Vol. 1, Embrapa); Flora e Funga do Brasil (JBRJ).'
        },
        {
            popular: 'Sibipiruna',
            scientific: 'Cenostigma pluviosum (syn. Caesalpinia peltophoroides)',
            family: 'Fabaceae',
            group: 'Nativa Brasileira',
            origin: 'Nativa Brasileira (Mata Atlântica e Pantanal)',
            sun: 'Sol Pleno intenso',
            water: 'Moderada (drenagem eficiente; reduzir no inverno)',
            repotSeason: 'Out a Dez (Primavera aquecida)',
            repotCycleMonths: 24,
            substrate: '65% Caqueira / 25% Casca de Pinus / 10% Pedrisco',
            pruningGuide: 'Copa umbeliforme elegante com folíolos bipinados minúsculos que se fecham ao entardecer, casca acinzentada escamosa e racemos florais amarelo-ouro na primavera. Pinçar o meristema apical das raques novas para evitar folhas longas.',
            wiringGuide: 'Aramar galhos semilenhosos na primavera para imprimir movimento sinuoso aos patamares.',
            fertGuide: 'Bokashi moderado + farinha de ossos; evitar excesso de nitrogênio.',
            sensitivities: 'Cochonilhas e cigarrinhas espumantes nas axilas.',
            references: 'LORENZI, H. Árvores Brasileiras (Vol. 1); Flora e Funga do Brasil (JBRJ — Cenostigma pluviosum).'
        },
        {
            popular: 'Quaresmeira',
            scientific: 'Pleroma granulosum (syn. Tibouchina granulosa / Tibouchina mutabilis)',
            family: 'Melastomataceae',
            group: 'Nativa Brasileira',
            origin: 'Nativa Brasileira (Mata Atlântica — Serra do Mar e Sudeste)',
            sun: 'Sol Pleno (indispensável para florada roxa/bicolor abundante e redução das folhas aveludadas)',
            water: 'Alta e constante (aprecia substrato úmido, ácido-neutro e rico em aeração)',
            repotSeason: 'Set a Nov (Primavera)',
            repotCycleMonths: 18,
            substrate: '55% Caqueira / 35% Casca de Pinus compostada / 10% Perlita',
            pruningGuide: 'Folhas com nervuras curvinérveas longitudinais únicas na botânica brasileira e flores exuberantes (roxas em P. granulosum; mutáveis do branco ao rosa-violáceo em T. mutabilis, que possui folhas naturalmente menores). Podar logo após a florada; não cortar em madeira velha totalmente desprovida de gemas visíveis.',
            wiringGuide: 'Ramos jovens quadrangulares alados são quebradiços nos nós! Aramar com máxima suavidade ou conduzir por poda.',
            fertGuide: 'Bokashi + alto Fósforo/Potássio no verão para a florada da Quaresma (Fev–Abr).',
            sensitivities: 'Brocas caulinares e quebra de galhos secos sob torção.',
            references: 'LORENZI, H. Árvores Brasileiras (Vol. 1 — Tibouchina); Flora e Funga do Brasil (JBRJ — Melastomataceae/Pleroma).'
        },
        {
            popular: 'Ipê-Roxo (Ipê-Rosa)',
            scientific: 'Handroanthus impetiginosus / Handroanthus heptaphyllus',
            family: 'Bignoniaceae',
            group: 'Nativa Brasileira',
            origin: 'Nativa Brasileira (Mata Atlântica, Cerrado e Floresta Estacional)',
            sun: 'Sol Pleno absoluto',
            water: 'Moderada no verão; estresse hídrico controlado no inverno seco para induzir queda foliar e florada em buquês magenta',
            repotSeason: 'Ago a Out (Logo após a florada invernal, no despertar vegetativo)',
            repotCycleMonths: 24,
            substrate: '70% Caqueira / 20% Casca de Pinus / 10% Pedrisco',
            pruningGuide: 'Casca grossa fissurada longitudinalmente e madeira nobre densíssima resistente ao apodrecimento. Aplicar desfolha total em Dezembro/Janeiro cortando os pecíolos para duplicar a ramificação e reduzir os folíolos digitados.',
            wiringGuide: 'Aramar brotos verdes do ano; ramos lignificados exigem tracionadores com proteção de borracha.',
            fertGuide: 'Rico em Fósforo e Potássio no outono; zero nitrogênio a partir de Abril.',
            sensitivities: 'Ácaros em tempo seco e oídio foliar em outonos abafados.',
            references: 'LORENZI, H. Árvores Brasileiras (Vol. 1); CARVALHO, P. E. R. Espécies Arbóreas Brasileiras (Embrapa); Flora e Funga do Brasil (JBRJ).'
        },
        {
            popular: 'Junípero Itoigawa',
            scientific: 'Juniperus chinensis \'Itoigawa\'',
            family: 'Cupressaceae',
            group: 'Conífera Clássica',
            origin: 'Japão (Região montanhosa de Itoigawa, Província de Niigata)',
            sun: 'Sol Pleno integral (mínimo 6h diretas com excelente ventilação)',
            water: 'Moderada (permitir secagem parcial do substrato entre regas; nebulizar a copa no calor seco)',
            repotSeason: 'Ago a Set (Fim do inverno / pré-primavera no Hemisfério Sul)',
            repotCycleMonths: 36,
            substrate: '45% Akadama ou Caqueira fina / 35% Púmice / 20% Rocha Vulcânica (Kiryu/Lava)',
            pruningGuide: 'O padrão-ouro absoluto do bonsai mundial moderno (exposições Kokufu-ten e Taikan-ten): escamas finíssimas verde-esmeralda ultradensas que raramente emitem agulhas espinhosas mesmo após podas moderadas, aliadas a veios cambiais plásticos. Refinar cortando na base com tesoura fina sem decepar as pontas das escamas.',
            wiringGuide: 'Suprema maleabilidade para torções helicoidais com ráfia/fita autofusão, enxertia por encostia em troncos yamadori e contraste dramático entre Shari branco e veio vivo castanho-avermelhado.',
            fertGuide: 'Biogold / Bokashi em sachês de Setembro a Maio.',
            sensitivities: 'Ácaro-rajado em verões secos e sensibilidade radicular a substratos compactados sem oxigênio.',
            references: 'KOBAYASHI, K. Bonsai Masterclass; SUZUKI, S. Masterworks of Shimpaku Itoigawa; HAGEDORN, M. Bonsai Heresy.'
        },
        {
            popular: 'Pinheiro-de-Buda (Podocarpo / Maki)',
            scientific: 'Podocarpus macrophyllus (var. maki)',
            family: 'Podocarpaceae',
            group: 'Conífera Clássica',
            origin: 'Sul do Japão (Inumaki) e Sul da China',
            sun: 'Sol Pleno a Meia-Sombra muito iluminada (adapta-se magnificamente ao calor brasileiro)',
            water: 'Moderada (deixar secar levemente na superfície; possui nódulos radiculares simbióticos naturais — NÃO arrancá-los achando que são pragas!)',
            repotSeason: 'Set a Nov (Primavera aquecida)',
            repotCycleMonths: 36,
            substrate: '55% Caqueira / 25% Púmice ou Pedrisco / 20% Casca de Pinus',
            pruningGuide: 'Conífera subtropical perene de extrema longevidade e simbolismo espiritual na Ásia. Pinçar as velas/brotos centrais novos com os dedos ou cortar o eixo entre folhas sem cortar as folhas achatadas pela metade. A variedade \'Maki\' / \' Kishu\' tem folhas naturalmente compactas.',
            wiringGuide: 'Aramar no fim do inverno ou primavera com alumínio ou cobre; casca descama em tiras cinza-acastanhadas elegantes.',
            fertGuide: 'Bokashi moderado na primavera e outono (excesso de N alonga as folhas lineares).',
            sensitivities: 'Pulgão-do-podocarpo (Neophyllaphis podocarpi — cor violácea nas brotações novas); jamais remover as bolinhas naturais das raízes (são micorrizas/nódulos benéficos da família Podocarpaceae!).',
            references: 'NAKA, J. Y. Bonsai Techniques I & II; TOMLINSON, H. The Complete Book of Bonsai; LO, M. H. Subtropical Conifer Bonsai.'
        },
        {
            popular: 'Cipreste Hinoki (Tuia-hinoki)',
            scientific: 'Chamaecyparis obtusa (\'Nana Gracilis\' / \'Yatsubusa\')',
            family: 'Cupressaceae',
            group: 'Conífera Clássica',
            origin: 'Japão Central e Meridional',
            sun: 'Sol pleno da manhã e sombra leve filtrada nas tardes de verão escaldante',
            water: 'Alta e regular (diferente dos juníperos, o Hinoki ama umidade constante no substrato aerado e nunca tolera seca total!)',
            repotSeason: 'Ago a Set (Fim do inverno)',
            repotCycleMonths: 24,
            substrate: '50% Akadama ou Caqueira fina / 30% Púmice / 20% Casca de Pinus fina',
            pruningGuide: 'Folhagem disposta em delicados leques conchoidais verde-escuros brilhantes e casca fibrosa marrom-avermelhada sagrada nos templos japoneses. ATENÇÃO: Hinoki NÃO rebrota em madeira velha sem verde! Nunca eliminar toda a folhagem de um ramo; pinçar os leques internos voltados para baixo para manter gemas internas vivas.',
            wiringGuide: 'Aramar cada pequeno leque horizontalmente no inverno/início da primavera com cobre fino ou alumínio.',
            fertGuide: 'Bokashi suave de Setembro a Abril.',
            sensitivities: 'Amarelecimento e queda natural das escamas internas antigas no outono ("autumn shedding" normal — limpar manualmente para arejar) e morte de ramos se desidratar.',
            references: 'NAKA, J. Y. Bonsai Techniques I; LEWIS, C. Pine & Juniper/Cypress Bonsai; HAGEDORN, M. Bonsai Heresy.'
        },
        {
            popular: 'Cipreste-calvo (Pinheiro-do-brejo)',
            scientific: 'Taxodium distichum',
            family: 'Cupressaceae',
            group: 'Conífera Clássica',
            origin: 'Sudeste dos Estados Unidos (Pântanos da Flórida e Louisiana — perfeitamente aclimatado no Brasil)',
            sun: 'Sol Pleno integral o dia todo',
            water: 'Extremamente Alta no verão (pode inclusive repousar sobre bandeja rasa com lâmina d\'água nos meses escaldantes!); moderada na dormência invernal',
            repotSeason: 'Jul a Ago (Fim do inverno, logo antes do rompimento das gemas verdes)',
            repotCycleMonths: 18,
            substrate: '50% Caqueira / 35% Casca de Pinus compostada / 15% Areia grossa ou Púmice',
            pruningGuide: 'Conífera CADUCIFÓLIA espetacular: penas verde-claras suaves na primavera, coloração cobre-ferrugem deslumbrante no outono e base cônica alargada com raízes aéreas respiratórias ("joelhos" / pneumatóforos). Famosa pelo estilo Flat-Top (copa tabular de cipreste ancião). Rebrote explosivo em madeira velha após podas drásticas!',
            wiringGuide: 'Galhos engrossam muito rápido e rejeitam curvas exageradas de pinheiro: estilizar puxando galhos para baixo com ângulos agudos ou horizontais característicos dos pântanos.',
            fertGuide: 'Adubação orgânica farta da primavera ao fim do verão.',
            sensitivities: 'Queima imediata da plumagem se faltar água num único dia de verão (embora rebrote logo em seguida!).',
            references: 'VAUGHN, G. Bald Cypress Bonsai; WIGERT, E. Tropical & Bald Cypress Bonsai; NAKA, J. Y. Bonsai Techniques II.'
        },
        {
            popular: 'Zelkova Japonesa (Keyaki)',
            scientific: 'Zelkova serrata',
            family: 'Ulmaceae',
            group: 'Caducifólia & Temperada',
            origin: 'Japão, Coreia, Leste da China e Taiwan',
            sun: 'Sol Pleno com proteção leve contra vento seco extremo nas tardes de verão acima de 33°C',
            water: 'Alta na primavera/verão; moderada no outono; reduzida na dormência sem folhas',
            repotSeason: 'Jul a Ago (Fim do inverno, pré-brotação)',
            repotCycleMonths: 18,
            substrate: '55% Akadama ou Caqueira fina / 30% Púmice / 15% Casca de Pinus',
            pruningGuide: 'A árvore arquetípica mundial do estilo Vassoura (Hokidachi): tronco cinza-prateado liso com lenticelas alaranjadas, nebari radial perfeito, ramificação capilar finíssima exibida nua no inverno e folhas outonais amarelo-ouro, cobre e carmim. Pinçar brotos a 1–2 folhas continuamente na primavera e realizar desfolha parcial/total no início do verão.',
            wiringGuide: 'Conduzida 90% por poda direcional e amarração suave em feixe na juventude para abrir o leque da vassoura sem marcas de arame na casca lisa.',
            fertGuide: 'Moderada na primavera (para evitar entrenós grossos e longos) e reforçada no verão/outono.',
            sensitivities: 'Queima marginal por sais/vento quente e ácaros no verão seco.',
            references: 'KOBAYASHI, K. Bonsai Masterclass (Keyaki Hokidachi); NAKA, J. Y. Bonsai Techniques I & II; TAKAYANAGI, I. Shohin Keyaki.'
        },
        {
            popular: 'Oliveira Silvestre (Acebuche / Olea)',
            scientific: 'Olea europaea ( e subsp. europaea var. sylvestris)',
            family: 'Oleaceae',
            group: 'Tropical & Subtropical',
            origin: 'Bacia do Mediterrâneo (Espanha, Itália, Grécia e Levante)',
            sun: 'Sol Pleno máximo e calor seco/ventilado',
            water: 'Baixa a Moderada (deixar o substrato secar bem entre regas; tolera seca extrema, mas apodrece raízes sob chuva fria contínua)',
            repotSeason: 'Set a Nov (Primavera já aquecida)',
            repotCycleMonths: 36,
            substrate: '50% Púmice ou Pedrisco / 40% Caqueira / 10% Carvão ou Casca de Pinus (drenagem mineral mediterrânea, pH neutro-alcalino)',
            pruningGuide: 'A variedade silvestre (Acebuche / Ullastre, imortalizada nas Ilhas Baleares e Espanha) possui microfolhas coriáceas verde-prateadas de apenas 1–2 cm, casca profundamente craquelada milenar e madeira ultradensa perfeita para cavernas, Shari e Jin dramáticos. Brota vigorosamente até em cepos centenários sem raízes finas.',
            wiringGuide: 'Ramos jovens aceitam arame de alumínio/cobre; galhos secundários maduros são duros e pedem fresagem ou tensores.',
            fertGuide: 'Bokashi + suplementação cálcica/potássica da primavera ao outono.',
            sensitivities: 'Olho-de-pavão (Spilocaea oleagina — manchas circulares sob umidade excessiva), cochonilha-negra (Saissetia oleae) e encharcamento.',
            references: 'PALL, W. Mediterranean Yamadori & Olea sylvestris; ALBEK, M. Shohin Bonsai; HARRINGTON, H. Bonsai4Me — Olive Bonsai.'
        },
        {
            popular: 'Glicínia Japonesa (Fuji)',
            scientific: 'Wisteria floribunda (e Wisteria sinensis)',
            family: 'Fabaceae',
            group: 'Florífera & Frutífera',
            origin: 'Japão (W. floribunda — espiral horária) e China (W. sinensis — anti-horária)',
            sun: 'Sol Pleno absoluto (sem sol direto pleno não forma gemas florais!)',
            water: 'Altíssima da primavera ao verão (costuma-se manter o vaso sobre bandeja rasa com 1–2 cm de água da abertura dos botões até o verão!); moderada no outono/inverno',
            repotSeason: 'Out a Nov (Logo após a florada primaveril, ou fim de inverno se não houver botões florais)',
            repotCycleMonths: 36,
            substrate: '55% Caqueira / 35% Casca de Pinus compostada / 10% Púmice (deixar levemente enraizada no vaso estimula a floração!)',
            pruningGuide: 'Célebre pelos longos cachos pendentes perfumados lilás-violáceos. Floresce nos esporões curtos: no verão, encurtar todos os chicotes trepadores longos a 2–3 gemas repetidamente; no inverno, distinguir as gemas florais gordas das vegetativas pontiagudas.',
            wiringGuide: 'Aramar apenas para posicionar os braços pendentes longe da copa antes da abertura dos cachos.',
            fertGuide: 'ZERO nitrogênio alto! Adubar exclusivamente com alto Fósforo e Potássio (farinha de ossos + cinza/04-14-08) após a florada até o outono.',
            sensitivities: 'Excesso de nitrogênio ou transplantes anuais impedem totalmente a floração (produz apenas cipós verdes).',
            references: 'ADAMS, P. The Art of Flowering Bonsai (Wisteria); NAKA, J. Y. Bonsai Techniques II; KOBAYASHI, K. Bonsai Masterclass.'
        },
        {
            popular: 'Camélia Sasanqua',
            scientific: 'Camellia sasanqua (e Camellia japonica var. microphylla)',
            family: 'Theaceae',
            group: 'Florífera & Frutífera',
            origin: 'Sul do Japão (Kyushu, Shikoku e Okinawa)',
            sun: 'Sol pleno da manhã e meia-sombra luminosa à tarde (protege os botões florais de queimadura)',
            water: 'Moderada a Alta com água macia/ácida (mesma exigência edáfica das Azaleias Satsuki, pH 5.0–5.8)',
            repotSeason: 'Ago a Out (Logo após o término da floração de outono/inverno)',
            repotCycleMonths: 24,
            substrate: '60% Kanuma ou Caqueira ácida lavada / 25% Casca de Pinus / 15% Púmice',
            pruningGuide: 'Muito superior à Camellia japonica comum para bonsai por possuir folhas elípticas serrilhadas 3 vezes menores, tronco liso acinzentado-creme elegante, flores simples ou semidobradas perfumadas que abrem no outono/inverno e pétalas que caem individualmente (não apodrecem inteiras na árvore). Podar logo após a florada antes que diferencie os botões do ano seguinte no verão.',
            wiringGuide: 'Casca fina marca com muita facilidade! Envelopar o arame de alumínio com fita de papel e usar tracionadores acolchoados.',
            fertGuide: 'Bokashi acidófilo / torta de algodão + quelato de ferro na primavera e início do verão.',
            sensitivities: 'Clorose alcalina, cochonilhas-de-escama na face inferior das folhas e queda de botões por variação brusca de rega.',
            references: 'ADAMS, P. The Art of Flowering Bonsai; KOBAYASHI, K. Bonsai Masterclass (Tsubaki & Sasanqua); TOMLINSON, H. Complete Book of Bonsai.'
        }
    ];

    const SPECIES_DICT = SPECIES_GUIDE_DB.map((s) => ({
        popular: s.popular,
        scientific: s.scientific
    }));

    const SUBSTRATE_PRESETS = [
        '31,7% Caqueira / 31,7% Perlita / 31,6% Casca de Arroz Carbonizada / 5% Carvão',
        '60% Caqueira / 30% Pinus / 10% Pedrisco',
        '70% Caqueira / 20% Casca Pinus / 10% Carvão',
        '50% Akadama / 30% Púmice / 20% Rocha Vulcânica',
        '50% Caqueira / 40% Turfa Fibrosa / 10% Areia Grossa',
        '80% Kanuma Ácida / 20% Púmice (Azaleias)'
    ];

    const DEFAULT_BENCHES = [
        'Bancada Sol Pleno A',
        'Bancada Sol Pleno B',
        'Bancada Meia-Sombra',
        'Bancada Frutíferas',
        'Bancada Mame & Shohin',
        'Bancada Coníferas',
        'Bancada Nativas Sol Pleno',
        'Bancada Caudiciformes & Rocha'
    ];

    const STAGES = ['Muda', 'Pré-bonsai', 'Bonsai', 'Yamadori'];
    const POTS = ['Cerâmica', 'Treino', 'Escorredor/Chão', 'Laje'];

    // =========================================================================
    // 2. CALENDÁRIO SAZONAL FITOTÉCNICO DINÂMICO (HEMISFÉRIO SUL / BRASIL)
    // =========================================================================
    const SEASONAL_CALENDAR_SH = [
        {
            monthIndex: 0,
            name: 'Janeiro',
            season: 'Verão',
            seasonIcon: 'sun-medium',
            seasonBadgeCls: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
            climateNotice: 'Calor intenso, chuvas fortes frequentes e radiação UV no pico.',
            priorities: [
                'Rega rigorosa: verificar vasos menores 2x ao dia (início da manhã e fim da tarde).',
                'Pinçagem contínua de brotações apicais para conter dominância e ramificar patamares.',
                'Vigiar arames de primavera: galhos engrossam rápido e podem ficar marcados em dias.',
                'Transplante seguro apenas de espécies tropicais plenas (Ficus, Jabuticaba, Piteco, Acerola).'
            ],
            speciesInFocus: ['Jabuticaba', 'Figueira-benjamim', 'Acerola', 'Piteco', 'Fruta-dos-milagres', 'Duranta']
        },
        {
            monthIndex: 1,
            name: 'Fevereiro',
            season: 'Verão',
            seasonIcon: 'sun-medium',
            seasonBadgeCls: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
            climateNotice: 'Fim do auge do verão, umidade do ar elevada e dias longos.',
            priorities: [
                'Prevenção contra fungos foliares (ferrugem e oídio) em ambientes sem boa circulação de ar.',
                'Adubação orgânica rica em potássio e fósforo (iniciar preparação de reservas outonais).',
                'Proteção térmica das raízes: sombrear vasos pretos de plástico expostos ao sol poente.',
                'Poda de contenção em mudas e exemplares de crescimento acelerado (Amora, Caliandras, Duranta).'
            ],
            speciesInFocus: ['Primavera', 'Caliandra-rosa', 'Caliandra-vermelha', 'Amora', 'Rosa-do-deserto']
        },
        {
            monthIndex: 2,
            name: 'Março',
            season: 'Outono',
            seasonIcon: 'leaf',
            seasonBadgeCls: 'bg-orange-500/15 text-orange-300 border-orange-500/30',
            climateNotice: 'Transição climática: noites mais frescas, diminuição gradual das chuvas.',
            priorities: [
                'Momento chave para adubação rica em P e K para espessamento de troncos e nebari.',
                'Reduzir ligeiramente a frequência de regas conforme a evaporação diária diminui.',
                'Limpeza sanitária: remover folhas amarelas, ervas invasoras e restos de adubo exaurido.',
                'Planejamento de aramações estruturais de outono para leguminosas e caducifólias.'
            ],
            speciesInFocus: ['Pau-ferro', 'Tamarindo', 'Piteco-cortiçoso', 'Mexerica Ponkan', 'Limão-cravo']
        },
        {
            monthIndex: 3,
            name: 'Abril',
            season: 'Outono',
            seasonIcon: 'leaf',
            seasonBadgeCls: 'bg-orange-500/15 text-orange-300 border-orange-500/30',
            climateNotice: 'Dias amenos, noites frias e ar seco. Caducifólias começam a mudar de cor.',
            priorities: [
                'Aramação estrutural ideal: madeira madura, fluxo de seiva desacelerando.',
                'Aplicação preventiva de óleo de neem ou calda sulfocálcica muito diluída contra cochonilhas.',
                'Diminuir adubações nitrogenadas para não induzir brotações tenras que queimarão no frio.',
                'Limpeza de acículas velhas e folhas secas em juníperos e folhosas perenes.'
            ],
            speciesInFocus: ['Junípero Jacaré', 'Buxinho', 'Érica-falsa', 'Ixora', 'Serissa']
        },
        {
            monthIndex: 4,
            name: 'Maio',
            season: 'Outono',
            seasonIcon: 'leaf',
            seasonBadgeCls: 'bg-orange-500/15 text-orange-300 border-orange-500/30',
            climateNotice: 'Seca e frio se estabelecem no Sudeste/Sul. Plantas entram em dormência.',
            priorities: [
                'Suspender fertilização de caducifólias e suculentas/caudiciformes que entram em dormência.',
                'Redução drástica de rega para Rainha-do-abismo e Rosa-do-deserto (risco de podridão de tubérculo).',
                'Trabalhos em madeira morta (Jin e Shari) em Juníperos com aplicação de calda sulfocálcica pura.',
                'Ajustar rega matinal (nunca regar à noite para não manter raízes geladas de madrugada).'
            ],
            speciesInFocus: ['Rainha-do-abismo', 'Rosa-do-deserto', 'Junípero Jacaré', 'Buxinho', 'Serissa variegata']
        },
        {
            monthIndex: 5,
            name: 'Junho',
            season: 'Inverno',
            seasonIcon: 'snowflake',
            seasonBadgeCls: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
            climateNotice: 'Dias mais curtos do ano, geadas ocasionais e baixíssima umidade do ar.',
            priorities: [
                'Proteção contra geadas para tropicais delicadas (Figueiras jovens, Serissa, Ixora).',
                'Poda drástica estrutural em caducifólias totalmente desfolhadas (Amora, caducifólias clássicas).',
                'Selar todos os cortes acima de 3mm com pasta cicatrizante de alta aderência.',
                'Rega espaçada: apenas quando a superfície do substrato estiver visivelmente seca.'
            ],
            speciesInFocus: ['Amora', 'Figueira-benjamim', 'Buxinho', 'Junípero Jacaré', 'Pau-ferro']
        },
        {
            monthIndex: 6,
            name: 'Julho',
            season: 'Inverno',
            seasonIcon: 'snowflake',
            seasonBadgeCls: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
            climateNotice: 'Pico do inverno. Período clássico de repouso vegetativo profundo.',
            priorities: [
                'Início da janela de transplante para caducifólias clássicas, Buxinho e coníferas (Junípero Jacaré).',
                'Poda de raízes grossas e ancoragem sólida no vaso com arames de fixação pelo fundo.',
                'Limpeza detalhada de cascas velhas e musgos que acumulam umidade excessiva no colar da raiz.',
                'Manter vasos recém-mexidos abrigados de ventos secos e frios.'
            ],
            speciesInFocus: ['Junípero Jacaré', 'Buxinho', 'Amora', 'Pau-ferro']
        },
        {
            monthIndex: 7,
            name: 'Agosto',
            season: 'Inverno',
            seasonIcon: 'snowflake',
            seasonBadgeCls: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
            climateNotice: 'Fim de inverno, ar muito seco, gemas intumescendo anunciando brotação.',
            priorities: [
                'Janela máxima de transplante: transplantar antes que as gemas abram as primeiras folhas!',
                'Preparação de substratos (peneirar caqueira, pedrisco, cacos cerâmicos e casca de pinus).',
                'Atenção especial à hidratação em dias com umidade relativa do ar abaixo de 25%.',
                'Poda de formação em cítricos (Limão-cravo, Mexerica Ponkan) e arbustivas (Duranta).'
            ],
            speciesInFocus: ['Limão-cravo', 'Mexerica Ponkan', 'Duranta', 'Piteco-cortiçoso', 'Buxinho']
        },
        {
            monthIndex: 8,
            name: 'Setembro',
            season: 'Primavera',
            seasonIcon: 'sprout',
            seasonBadgeCls: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
            climateNotice: 'Início oficial da primavera. Explosão de brotações novas e floradas.',
            priorities: [
                'Retomada gradual da adubação orgânica (Bokashi / Torta de Mamona) assim que abrir a brotação.',
                'Pinçagem de pontas com tesoura fina ou dedos para evitar alongamento de entrenós.',
                'Transplante de nativas com brotação precoce e floríferas (Caliandras, Primavera, Pitanga).',
                'Monitoramento intensivo de pulgões e lagartas nas folhas novas.'
            ],
            speciesInFocus: ['Caliandra-rosa', 'Caliandra-vermelha', 'Primavera', 'Pitanga', 'Érica-falsa']
        },
        {
            monthIndex: 9,
            name: 'Outubro',
            season: 'Primavera',
            seasonIcon: 'sprout',
            seasonBadgeCls: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
            climateNotice: 'Calor em ascensão, chuvas de primavera começam a regularizar a umidade.',
            priorities: [
                'Adubação plena em ritmo quinzenal/mensal (Bokashi / Osmocote / Farinha de Ossos).',
                'Desfolha seletiva ou parcial em exemplares vigorosos (Acerola, Pitanga, Amora).',
                'Revisão periódica de arames aplicados no outono/inverno para não ferir o córtex.',
                'Transplante seguro de nativas e tropicais que exigem calor ativo de solo.'
            ],
            speciesInFocus: ['Pitanga', 'Acerola', 'Fruta-dos-milagres', 'Serissa variegata', 'Ixora']
        },
        {
            monthIndex: 10,
            name: 'Novembro',
            season: 'Primavera',
            seasonIcon: 'sprout',
            seasonBadgeCls: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
            climateNotice: 'Calor constante, umidade elevada, crescimento vegetativo em velocidade máxima.',
            priorities: [
                'Transplante ideal da Jabuticaba (Sabará / Híbrida) no pico de calor e umidade.',
                'Despertar pleno da Rainha-do-abismo: regar ao redor do bulbo com luminosidade abundante.',
                'Atenção ao Piteco / Tataré: responder ao crescimento rápido com podas de ramificação frequentes.',
                'Regas diárias garantidas; inspecionar drenos para evitar apodrecimento radicular.'
            ],
            speciesInFocus: ['Jabuticaba', 'Piteco', 'Tamarindo', 'Rainha-do-abismo', 'Rosa-do-deserto']
        },
        {
            monthIndex: 11,
            name: 'Dezembro',
            season: 'Verão',
            seasonIcon: 'sun-medium',
            seasonBadgeCls: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
            climateNotice: 'Solstício de Verão: dias mais longos e sol quente das 11h às 15h.',
            priorities: [
                'Manter bancadas limpas e arejadas para evitar proliferação de ácaros e cochonilhas.',
                'Adubação de manutenção em sachês protegidos contra a lavagem de chuvas torrenciais.',
                'Revisão de tensores e amarração de copas em formação.',
                'Garantir rega contínua para frutíferas em fase de formação de frutos (Jabuticaba, Pitanga, Acerola).'
            ],
            speciesInFocus: ['Figueira-benjamim', 'Acerola', 'Jabuticaba', 'Duranta', 'Caliandra-rosa']
        }
    ];

    let plants = [];
    let selectedIds = new Set();
    let filters = {
        search: '',
        species: 'ALL',
        bench: 'ALL',
        stage: 'ALL',
        statusMode: 'ALL', // ALL | OVERDUE | FERT_OVERDUE | REPOT_OVERDUE | WIRING_ALERT | NEXT_7D
        sortBy: 'URGENCY'  // URGENCY | ID | SPECIES | BENCH
    };
    let editingId = null;
    let selectedCalendarMonth = new Date().getMonth();
    let selectedCalendarYear = new Date().getFullYear();
    let currentProcedureFilter = 'ALL';
    let procedureMinScore = 70;
    let procedureOnlyTriple = false;
    let selectedProcedureDateISO = null;

    function getMonthLunarWindows(year, monthIndex) {
        const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
        const found = {
            NOVA: [], CRESCENTE: [], CHEIA: [], MINGUANTE: [],
            ranges: { NOVA: [], CRESCENTE: [], CHEIA: [], MINGUANTE: [] },
            days: []
        };
        let prevGroup = null;
        let activeSpan = null;
        for (let d = 1; d <= daysInMonth; d++) {
            const dt = new Date(year, monthIndex, d, 12, 0, 0);
            const moon = getMoonPhase(dt);
            found.days.push({
                day: d,
                phaseGroup: moon.phaseGroup,
                phaseName: moon.phaseName,
                illumination: moon.illumination
            });
            if (moon.phaseGroup !== prevGroup) {
                if (found[moon.phaseGroup]) found[moon.phaseGroup].push(d);
                if (activeSpan && found.ranges[activeSpan.grp]) {
                    found.ranges[activeSpan.grp].push(activeSpan.start === activeSpan.end ? `${activeSpan.start}` : `${activeSpan.start}–${activeSpan.end}`);
                }
                activeSpan = { grp: moon.phaseGroup, start: d, end: d };
                prevGroup = moon.phaseGroup;
            } else if (activeSpan) {
                activeSpan.end = d;
            }
        }
        if (activeSpan && found.ranges[activeSpan.grp]) {
            found.ranges[activeSpan.grp].push(activeSpan.start === activeSpan.end ? `${activeSpan.start}` : `${activeSpan.start}–${activeSpan.end}`);
        }
        return found;
    }

    // =========================================================================
    // 2.1. MOTOR FITOTÉCNICO ASTROBOTÂNICO & PROCEDIMENTO IDEAL
    // =========================================================================
    function getMoonPhase(targetDate = new Date()) {
        const refNewMoon = new Date('2000-01-06T18:14:00Z').getTime();
        const synodicMonthMs = 29.53058867 * 86400000;
        const diff = targetDate.getTime() - refNewMoon;
        const cycles = diff / synodicMonthMs;
        const phaseFraction = cycles - Math.floor(cycles);
        const moonAge = phaseFraction * 29.53058867;
        const illumination = Math.round(((1 - Math.cos(2 * Math.PI * phaseFraction)) / 2) * 100);

        let phaseName = '';
        let phaseGroup = ''; // 'NOVA', 'CRESCENTE', 'CHEIA', 'MINGUANTE'
        let sapDynamic = '';
        let badgeCls = '';
        let phaseIcon = '';

        if (moonAge < 1.84 || moonAge >= 27.69) {
            phaseName = 'Lua Nova';
            phaseGroup = 'NOVA';
            phaseIcon = 'circle';
            sapDynamic = 'Seiva concentrada nas raízes e base do tronco. Mínima sangria vascular aérea; período seguro para podas estruturais drásticas, redução de troncos e escultura de madeira morta.';
            badgeCls = 'bg-slate-800 text-slate-300 border-slate-700';
        } else if (moonAge < 7.38) {
            phaseName = 'Lua Crescente (Côncava)';
            phaseGroup = 'CRESCENTE';
            phaseIcon = 'moon';
            sapDynamic = 'Fluxo ascendente ativo. Seiva subindo com pressão positiva em direção aos ramos, nutrindo tecidos jovens; excelente para estaquia e início de alporquias.';
            badgeCls = 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
        } else if (moonAge < 9.22) {
            phaseName = 'Quarto Crescente';
            phaseGroup = 'CRESCENTE';
            phaseIcon = 'moon';
            sapDynamic = 'Pressão hidrostática vascular e atividade hormonal em rápida expansão aérea. Janela cirúrgica ideal para enxertia e alporquia acelerada.';
            badgeCls = 'bg-emerald-500/20 text-emerald-200 border-emerald-500/40';
        } else if (moonAge < 14.77) {
            phaseName = 'Gibosa Crescente';
            phaseGroup = 'CRESCENTE';
            phaseIcon = 'moon';
            sapDynamic = 'Máximo acúmulo de auxinas e carboidratos nos ramos superiores e botões florais. Alto vigor regenerativo para propagação vegetativa.';
            badgeCls = 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30';
        } else if (moonAge < 16.61) {
            phaseName = 'Lua Cheia';
            phaseGroup = 'CHEIA';
            phaseIcon = 'sun';
            sapDynamic = 'Seiva no ápice foliar, flores e frutos. Turgor celular máximo em toda a copa; excelente para nutrição orgânica de solo, mas EVITAR podas severas de ramos grossos.';
            badgeCls = 'bg-amber-500/20 text-amber-200 border-amber-500/40';
        } else if (moonAge < 22.15) {
            phaseName = 'Gibosa Minguante';
            phaseGroup = 'MINGUANTE';
            phaseIcon = 'moon';
            sapDynamic = 'Início do refluxo da seiva em direção ao sistema radicular. Copa desacelerando; transição para manipulação e poda de raízes com mínima perda de turgor.';
            badgeCls = 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30';
        } else if (moonAge < 23.99) {
            phaseName = 'Quarto Minguante';
            phaseGroup = 'MINGUANTE';
            phaseIcon = 'moon';
            sapDynamic = 'Seiva concentrando-se firmemente nas raízes e solo. Momento clássico e perfeito para poda de raízes, lavagem de torrão e transplante de evolução.';
            badgeCls = 'bg-indigo-500/20 text-indigo-200 border-indigo-500/40';
        } else {
            phaseName = 'Lua Minguante (Balsâmica)';
            phaseGroup = 'MINGUANTE';
            phaseIcon = 'moon';
            sapDynamic = 'Seiva totalmente resguardada na base do nebari e substrato. Risco quase nulo de estresse hídrico aéreo pós-transplante ou desfolha.';
            badgeCls = 'bg-slate-700/50 text-slate-300 border-slate-600';
        }

        let nextBoundaryAge = 1.84;
        let nextPhaseName = 'Lua Crescente';
        if (moonAge < 1.84) {
            nextBoundaryAge = 1.84;
            nextPhaseName = 'Lua Crescente';
        } else if (moonAge < 14.77) {
            nextBoundaryAge = 14.77;
            nextPhaseName = 'Lua Cheia';
        } else if (moonAge < 16.61) {
            nextBoundaryAge = 16.61;
            nextPhaseName = 'Lua Minguante';
        } else if (moonAge < 27.69) {
            nextBoundaryAge = 27.69;
            nextPhaseName = 'Lua Nova';
        } else {
            nextBoundaryAge = 29.53058867 + 1.84;
            nextPhaseName = 'Lua Crescente';
        }
        const daysToNextPhase = Math.max(0.5, Number((nextBoundaryAge - moonAge).toFixed(1)));

        return {
            moonAge: Number(moonAge.toFixed(1)),
            illumination,
            phaseName,
            phaseGroup,
            phaseIcon,
            sapDynamic,
            badgeCls,
            daysToNextPhase,
            nextPhaseName,
            optimalWindowDays: Math.round(daysToNextPhase)
        };
    }

    function getSeasonAndClimate(targetDate = new Date()) {
        const m = targetDate.getMonth();
        const seasons = [
            { season: 'Verão', climate: 'Calor intenso, chuvas fortes convectivas e radiação UV elevada. Evapotranspiração no pico.' },
            { season: 'Verão', climate: 'Auge térmico, noites quentes e umidade do ar elevada. Vigor vegetativo explosivo em tropicais.' },
            { season: 'Outono', climate: 'Transição climática: noites mais frescas, diminuição de chuvas e fluxo vascular desacelerando.' },
            { season: 'Outono', climate: 'Dias amenos, ar mais seco e noites frias. Madeira lignificando e consolidando reservas.' },
            { season: 'Outono', climate: 'Frio e estiagem se estabelecendo. Caducifólias e caudiciformes entrando em dormência vegetativa.' },
            { season: 'Inverno', climate: 'Dias mais curtos do ano, geadas ocasionais e baixíssima umidade. Seiva em repouso estacional profundo.' },
            { season: 'Inverno', climate: 'Pico do inverno. Período de dormência máxima, ideal para grandes cirurgias radiculares e madeira morta.' },
            { season: 'Inverno', climate: 'Fim do inverno, clima muito seco, gemas intumescendo anunciando o despertar da brotação.' },
            { season: 'Primavera', climate: 'Equinócio de primavera: explosão de brotações novas, floradas e aumento súbito do consumo hídrico.' },
            { season: 'Primavera', climate: 'Calor em ascensão e início das chuvas regulares. Solo aquecido estimulando raízes novas.' },
            { season: 'Primavera', climate: 'Clima quente e úmido constante. Momento supremo para transplantes de espécies tropicais nativas.' },
            { season: 'Verão', climate: 'Solstício de verão: dias mais longos, insolação intensa das 11h às 15h e chuvas de fim de tarde.' }
        ];
        return seasons[m] || seasons[0];
    }

    const PROCEDURES_CATALOG = [
        {
            id: 'ALPORQUIA',
            category: 'ALPORQUIA',
            categoryBadge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
            title: 'Alporquia Aérea (Air Layering)',
            subtitle: 'Propagação clonal de alta precisão aproveitando galhos grossos com conicidade',
            idealMoons: ['CRESCENTE', 'CHEIA'],
            avoidMoons: ['NOVA'],
            idealSeasons: ['Primavera', 'Verão'],
            avoidSeasons: ['Inverno'],
            suitableStages: ['Pré-bonsai', 'Bonsai', 'Yamadori'],
            speciesKeywords: ['Primavera', 'Bougainvillea', 'Jabuticaba', 'Pitanga', 'Acerola', 'Figueira', 'Ficus', 'Amora', 'Tamarindo', 'Duranta', 'Pau-ferro'],
            avoidKeywords: ['Rainha-do-abismo', 'Rosa-do-deserto', 'Érica-falsa'],
            tools: 'Canivete de enxertia afiado, pó enraizador AIB (3000-6000 ppm), musgo esfagno lavado e esterilizado, plástico filme transparente, papel alumínio e arames de amarração.',
            steps: [
                'Escolher um galho lenhoso vigoroso que já possua conicidade ou movimento interessante.',
                'Fazer dois cortes paralelos na casca, distanciados em cerca de 1,5x o diâmetro do galho.',
                'Remover completamente o anel de casca e raspar com o dorso da lâmina a camada verde (câmbio) para impedir que a ponte de seiva se refaça.',
                'Pincelar hormônio enraizador AIB na borda superior do anel (onde a seiva elaborada desce e se acumula).',
                'Umedecer o musgo esfagno (espremendo o excesso) e moldá-lo firmemente ao redor do anel.',
                'Envolver com filme plástico bem vedado e cobrir com papel alumínio (face brilhante para fora) para proteger raízes jovens do calor e luz direta.',
                'Aguardar emissão radicular (45 a 90 dias conforme a espécie) antes de desmamar a nova planta.'
            ],
            biologicalNote: 'O fluxo de seiva ascendente ativo combinado com dias longos e calor estimula acúmulo de auxinas acima do anelamento, disparando a formação de calo e raízes adventícias com taxa de sucesso superior a 90%.'
        },
        {
            id: 'ESTAQUIA',
            category: 'ESTAQUIA',
            categoryBadge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
            title: 'Estaquia Lenhosa / Semilenhosa',
            subtitle: 'Multiplicação rápida aproveitando ponteiras e podas de estruturação',
            idealMoons: ['CRESCENTE'],
            avoidMoons: ['NOVA', 'MINGUANTE'],
            idealSeasons: ['Primavera', 'Verão'],
            avoidSeasons: ['Inverno'],
            suitableStages: ['Muda', 'Pré-bonsai', 'Bonsai'],
            speciesKeywords: ['Figueira', 'Ficus', 'Duranta', 'Caliandra', 'Serissa', 'Amora', 'Érica-falsa', 'Bougainvillea', 'Ixora'],
            avoidKeywords: ['Rainha-do-abismo', 'Rosa-do-deserto', 'Junípero'],
            tools: 'Tesoura de poda fina desinfetada, hormônio AIB ou pó de canela, substrato inerte (areia grossa lavada + vermiculita 50/50), borrifador e estufa úmida.',
            steps: [
                'Cortar estacas de 10 a 15 cm com 2 a 3 nós, realizando corte em bisel (45°) logo abaixo de um nó.',
                'Retirar as folhas inferiores, mantendo apenas 2 ou 3 folhas superiores cortadas pela metade para reduzir evapotranspiração.',
                'Mergulhar a base em água e aplicar pó de hormônio enraizador AIB na ponta do bisel.',
                'Plantar em substrato inerte bem umedecido sem enterrar demais (cerca de 3 a 4 cm de profundidade).',
                'Manter sob meia-sombra protegida de vento e com umidade constante no ar (estufa plástica se necessário).'
            ],
            biologicalNote: 'A pressão positiva de seiva da Lua Crescente impulsiona o turgor das gemas axilares, prevenindo a desidratação precoce do tecido enquanto os primórdios radiculares se desenvolvem no substrato morno.'
        },
        {
            id: 'PODA_RAIZES',
            category: 'RAIZES',
            categoryBadge: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
            title: 'Poda de Raízes e Penteamento Radicular',
            subtitle: 'Renovação do sistema absorvente e estímulo ao crescimento radial do nebari',
            idealMoons: ['MINGUANTE', 'NOVA'],
            avoidMoons: ['CHEIA', 'CRESCENTE'],
            idealSeasons: ['Inverno', 'Primavera'],
            avoidSeasons: [],
            suitableStages: ['Pré-bonsai', 'Bonsai', 'Yamadori'],
            speciesKeywords: ['Buxinho', 'Junípero', 'Pau-ferro', 'Piteco', 'Fruta-dos-milagres', 'Pitanga', 'Limão-cravo', 'Mexerica', 'Jabuticaba'],
            avoidKeywords: ['Rosa-do-deserto', 'Rainha-do-abismo'],
            tools: 'Hashi ou gancho de raízes de aço, tesoura de poda pesada de raízes, borrifador com água e solução de vitamina B1 / tiamina.',
            steps: [
                'Retirar a planta do vaso soltando os arames de ancoragem pelo fundo.',
                'Pentear suavemente as raízes com o gancho, começando pelas bordas periféricas em direção ao centro do torrão.',
                'Eliminar raízes grossas pivotantes que crescem para baixo sem radicelas absorventes.',
                'Reduzir de 25% a 40% da massa radicular externa, preservando as raízes capilares finas próximas ao colo.',
                'Pulverizar solução anti-estresse (B1 / enraizador líquido) durante todo o trabalho para nunca deixar secar.',
                'Replantar com drenagem nova e ancorar firmemente com arames antes de palitar o novo substrato.'
            ],
            biologicalNote: 'Na Lua Minguante, a seiva está recolhida no sistema radicular e a copa consome o mínimo de água, minimizando o risco de colapso celular ou murcha por corte de raízes.'
        },
        {
            id: 'LAVAGEM_RAIZES',
            category: 'RAIZES',
            categoryBadge: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
            title: 'Lavagem de Raízes (Root Washing / Desmanche de Torrão)',
            subtitle: 'Substituição total de terra argilosa pesada ou compactada por substrato granular',
            idealMoons: ['MINGUANTE'],
            avoidMoons: ['CHEIA'],
            idealSeasons: ['Primavera', 'Inverno'],
            avoidSeasons: ['Verão'],
            suitableStages: ['Muda', 'Pré-bonsai', 'Yamadori'],
            speciesKeywords: ['Buxinho', 'Junípero', 'Piteco', 'Pau-ferro', 'Amora', 'Duranta', 'Jabuticaba', 'Acerola'],
            avoidKeywords: ['Bougainvillea', 'Rosa-do-deserto', 'Rainha-do-abismo'],
            tools: 'Bacia ampla com água sem cloro, mangueira com bico de jato suave (névoa/chuveirinho), hashi de bambu e pasta cicatrizante para raízes grossas.',
            steps: [
                'Mergulhar o torrão na bacia de água por 15-20 minutos para amolecer a argila compactada.',
                'Aplicar jato suave de água removendo a terra velha sem puxar ou romper as raízes capilares.',
                'Desembaraçar as raízes radialmente a partir da base do tronco (formação de nebari em estrela).',
                'Cortar raízes podres, cruzadas ou enroladas no fundo do pote antigo.',
                'Assentar no novo vaso sobre uma camada cônica de substrato granulado seco (caqueira/pinus/pedrisco).',
                'Palitar pacientemente com hashi entre todas as raízes para eliminar bolsas de ar sem compactar.'
            ],
            biologicalNote: 'Procedimento cirúrgico de alto impacto. Na Lua Minguante sob temperatura amena de primavera, a árvore metaboliza o choque sem a perda hídrica que o calor do verão provocaria em raízes nuas.'
        },
        {
            id: 'TRANSPLANTE_EVOLUCAO',
            category: 'TRANSPLANTE',
            categoryBadge: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
            title: 'Transplante de Evolução para Vaso Definitivo',
            subtitle: 'Passagem de pote de treinamento para vaso de cerâmica nobre esmaltado ou não-esmaltado',
            idealMoons: ['MINGUANTE', 'NOVA'],
            avoidMoons: ['CHEIA'],
            idealSeasons: ['Primavera', 'Verão', 'Inverno'],
            avoidSeasons: [],
            suitableStages: ['Pré-bonsai', 'Bonsai'],
            speciesKeywords: ['Jabuticaba', 'Pitanga', 'Caliandra', 'Figueira', 'Piteco', 'Pau-ferro', 'Acerola', 'Buxinho', 'Junípero', 'Tamarindo', 'Duranta'],
            avoidKeywords: [],
            tools: 'Vaso de cerâmica compatível com o estilo (oval/retangular/redondo), telas de drenagem, arames de cobre/alumínio de fixação, substrato balanceado peneirado.',
            steps: [
                'Preparar o novo vaso com telas plásticas presas nos orifícios de drenagem e passar os arames de ancoragem pelo fundo.',
                'Colocar uma camada de drenagem de pedrisco/cacos cerâmicos (1 a 2 cm).',
                'Adicionar camada inicial de substrato e posicionar a planta com a frente e inclinação corretas do estilo.',
                'Fixar a planta amarrando os arames firmemente sobre o nebari (protegendo a casca com pedaço de mangueira).',
                'Preencher com substrato granulado e palitar com hashi até o completo preenchimento de todos os vazios.',
                'Realizar primeira rega abundante por imersão ou chuveirinho até a água sair cristalina pelo dreno.',
                'Manter em local protegido de vento e sol forte direto por 15 a 20 dias.'
            ],
            biologicalNote: 'A acomodação em vaso definitivo requer ancoragem imóvel. A Lua Minguante acelera a ancoragem de novas radicelas periféricas no substrato virgem antes do próximo ciclo de brotação foliar.'
        },
        {
            id: 'TRANSPLANTE_PARCIAL',
            category: 'TRANSPLANTE',
            categoryBadge: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
            title: 'Transplante Parcial de Manutenção (Slip Potting)',
            subtitle: 'Aumento de espaço ou reposição de substrato sem desmanchar o torrão central',
            idealMoons: ['MINGUANTE', 'NOVA', 'CRESCENTE'],
            avoidMoons: [],
            idealSeasons: ['Primavera', 'Verão', 'Outono'],
            avoidSeasons: ['Inverno'],
            suitableStages: ['Muda', 'Pré-bonsai', 'Bonsai', 'Yamadori'],
            speciesKeywords: ['Bougainvillea', 'Rosa-do-deserto', 'Serissa', 'Ixora', 'Mexerica', 'Limão-cravo', 'Fruta-dos-milagres', 'Érica-falsa'],
            avoidKeywords: [],
            tools: 'Vaso ligeiramente maior (ou o mesmo limpo), substrato fresco novo, hashi e regador fino.',
            steps: [
                'Retirar o exemplar do vaso com extremo cuidado para não partir o torrão intacto.',
                'Raspar superficialmente apenas a camada externa e o fundo onde as raízes estiverem enoveladas.',
                'Reposicionar no vaso com nova camada de drenagem e substrato fértil fresco nas laterais.',
                'Palitar as bordas para preencher os espaços sem pressionar o miolo do torrão.',
                'Regar generosamente; a planta não sofre interrupção no ciclo de crescimento.'
            ],
            biologicalNote: 'Técnica perfeita para espécies sensíveis que detestam intervenção radicular agressiva (como Bougainvillea e Serissa) ou quando é necessário aliviar o esgotamento nutricional fora da época tradicional.'
        },
        {
            id: 'PODA_DRASTICA',
            category: 'PODA_DRASTICA',
            categoryBadge: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
            title: 'Poda Drástica Estrutural / Rebaixamento de Tronco',
            subtitle: 'Corte radical para criação de conicidade acentuada, eliminação de bifurcações e novo ápice',
            idealMoons: ['NOVA', 'MINGUANTE'],
            avoidMoons: ['CHEIA', 'CRESCENTE'],
            idealSeasons: ['Inverno', 'Primavera'],
            avoidSeasons: ['Verão'],
            suitableStages: ['Muda', 'Pré-bonsai', 'Yamadori'],
            speciesKeywords: ['Piteco', 'Piteco-cortiçoso', 'Acerola', 'Amora', 'Duranta', 'Pau-ferro', 'Figueira', 'Tamarindo'],
            avoidKeywords: ['Junípero', 'Buxinho', 'Rainha-do-abismo'],
            tools: 'Alicate côncavo ou esférico japonês afiado, serrote de poda fina, lâmina bisturi e pasta cicatrizante japonesa com fungicida (Top Jin M ou similar).',
            steps: [
                'Analisar a linha de tronco e identificar o broto ou ramo que assumirá a nova liderança apical.',
                'Realizar corte inclinado em bisel suave, com a parte mais alta logo acima do ramo líder selecionado.',
                'Escanear o corte com o alicate esférico para criar uma concavidade que cicatrizará plana no futuro.',
                'Selar imediatamente o corte com pasta cicatrizante de alta aderência antes que o câmbio oxide.',
                'Reduzir a rega pela metade (árvore sem copa consome muito menos água; risco de podridão radicular se encharcar).'
            ],
            biologicalNote: 'Na Lua Nova, a sangria vascular é mínima porque os tecidos aéreos estão sob pressão negativa e a seiva repousa na base. Os cortes cicatrizam mais rápido sem perda de açúcares vitais.'
        },
        {
            id: 'PODA_RAMIFICACAO',
            category: 'PODA_RAMIFICACAO',
            categoryBadge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
            title: 'Poda de Ramificação Fina, Pinçagem & Desfolha',
            subtitle: 'Manutenção da densidade dos patamares, redução do tamanho das folhas e contenção de vigor',
            idealMoons: ['MINGUANTE', 'CRESCENTE'],
            avoidMoons: [],
            idealSeasons: ['Primavera', 'Verão'],
            avoidSeasons: ['Inverno'],
            suitableStages: ['Bonsai', 'Pré-bonsai'],
            speciesKeywords: ['Érica-falsa', 'Buxinho', 'Serissa', 'Ixora', 'Pitanga', 'Caliandra', 'Junípero', 'Mexerica', 'Limão-cravo', 'Acerola'],
            avoidKeywords: ['Rainha-do-abismo', 'Rosa-do-deserto'],
            tools: 'Tesoura fina de pinçagem (Hasami), pinça de desfolha e borrifador foliar.',
            steps: [
                'Inspecionar os patamares de galhos e localizar os brotos que ultrapassam a silhueta geométrica da copa.',
                'Aguardar o broto emitir de 4 a 6 folhas e podar de volta para 1 ou 2 pares de folhas com gemas direcionadas para fora.',
                'Em coníferas (Junípero Jacaré), pinçar as pontas escamadas apenas com a ponta dos dedos, nunca com tesoura.',
                'Realizar desfolha parcial em folhas gigantes para permitir que a luz solar penetre no interior da copa.',
                'Manter fertilização rica em potássio para fortalecer os novos entrenós curtos.'
            ],
            biologicalNote: 'Estimula a quebra da dominância apical (auxina) e desperta as gemas dormentes internas (citocininas), densificando os patamares verdes sem alongar entrenós.'
        },
        {
            id: 'ARAMACAO_ESTRUTURAL',
            category: 'ESTRUTURA',
            categoryBadge: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
            title: 'Aramação e Posicionamento de Galhos',
            subtitle: 'Orientação espacial milimétrica de ramos primários e secundários com alumínio anodizado',
            idealMoons: ['MINGUANTE', 'NOVA'],
            avoidMoons: ['CHEIA'],
            idealSeasons: ['Outono', 'Inverno', 'Primavera'],
            avoidSeasons: ['Verão'],
            suitableStages: ['Pré-bonsai', 'Bonsai', 'Yamadori'],
            speciesKeywords: ['Junípero', 'Pau-ferro', 'Piteco', 'Tamarindo', 'Buxinho', 'Duranta', 'Bougainvillea'],
            avoidKeywords: ['Rosa-do-deserto', 'Rainha-do-abismo'],
            tools: 'Arames de alumínio anodizado (bitolas 1.5mm a 4.0mm), alicate corta-arame, alicate de jin e ráfia úmida para proteção de casca.',
            steps: [
                'Suspender a rega no dia anterior para que os galhos percam o excesso de turgor e fiquem flexíveis.',
                'Proteger ramos de casca lisa ou propensa a rachar envolvendo com ráfia úmida bem tensionada.',
                'Ancorar o arame firmemente em um ponto fixo (tronco ou ramo oposto em ângulo de 45°).',
                'Passar as espirais com ângulo constante de 45°, sem estrangular nem deixar folgas.',
                'Posicionar o galho com as duas mãos, usando os polegares como ponto de apoio do lado de fora da curva.',
                'Anotar data de revisão para remover o arame antes que morda a casca (verificar a cada 30-45 dias).'
            ],
            biologicalNote: 'Na Lua Minguante ou sob madeira madura de outono, o turgor das células vegetais é menor, reduzindo drasticamente o risco de fratura do galho durante a dobra e prevenindo marcas prematuras.'
        },
        {
            id: 'DESARAME_SEGURANCA',
            category: 'ESTRUTURA',
            categoryBadge: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
            title: 'Desaramamento Preventivo & Alívio de Córtex',
            subtitle: 'Remoção cirúrgica de arames antes que marquem ou estrangulem o câmbio vascular',
            idealMoons: ['MINGUANTE', 'NOVA', 'CRESCENTE', 'CHEIA'],
            avoidMoons: [],
            idealSeasons: ['Primavera', 'Verão', 'Outono', 'Inverno'],
            avoidSeasons: [],
            suitableStages: ['Muda', 'Pré-bonsai', 'Bonsai', 'Yamadori'],
            speciesKeywords: ['Amora', 'Duranta', 'Ficus', 'Figueira', 'Acerola', 'Caliandra', 'Junípero', 'Piteco'],
            avoidKeywords: [],
            tools: 'Alicate corta-arame de ponta rente (Kiri-yatto) para picotar o arame sem desenrolar e forçar o galho.',
            steps: [
                'Inspecionar todas as espirais observando se a casca começou a inchar ao redor do alumínio ou cobre.',
                'Cortar o arame a cada meia volta utilizando o alicate corta-arame de ponta arredondada, evitando desenrolar por torção.',
                'Remover os fragmentos cuidadosamente para não arranhar gemas laterais ou acículas.',
                'Avaliar se o galho manteve a angulação; se houver retorno elástico parcial, aguardar 2 semanas de repouso antes de rearamar invertendo o sentido da espiral.',
                'Limpar a data de limite de desaramamento na ficha e registrar no histórico.'
            ],
            biologicalNote: 'Na primavera e verão, a expansão cambial de espécies tropicais ocorre em poucas semanas; o corte segmentado do arame impede lesão mecânica no floema e preserva cicatrizes invisíveis.'
        },
        {
            id: 'MADEIRA_MORTA',
            category: 'ESTRUTURA',
            categoryBadge: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
            title: 'Escultura de Madeira Morta (Jin, Shari e Sabamiki)',
            subtitle: 'Envelhecimento artístico de troncos e galhos secos com aplicação de calda sulfocálcica',
            idealMoons: ['NOVA', 'MINGUANTE'],
            avoidMoons: ['CHEIA', 'CRESCENTE'],
            idealSeasons: ['Outono', 'Inverno'],
            avoidSeasons: ['Verão'],
            suitableStages: ['Bonsai', 'Pré-bonsai', 'Yamadori'],
            speciesKeywords: ['Junípero', 'Bougainvillea', 'Piteco-cortiçoso', 'Piteco', 'Buxinho', 'Pitanga'],
            avoidKeywords: ['Rainha-do-abismo', 'Rosa-do-deserto', 'Érica-falsa'],
            tools: 'Alicate de Jin, goivas de entalhe em madeira, escova de aço de latão, maçarico culinário leve e calda sulfocálcica pura com pincel pequeno.',
            steps: [
                'Identificar veios mortos e delimitar com canivete a linha viva de casca que nutre a copa.',
                'Descarnar a casca do galho com alicate de Jin puxando fibras longitudinais no sentido natural do veio.',
                'Esculpir ranhuras e fendas com goiva criando aspecto de erosão por vento e tempestades.',
                'Queimar levemente fiapos soltos com maçarico e escovar com cerdas de aço.',
                'Umedecer a madeira morta com borrifador de água e aplicar calda sulfocálcica pura com pincel sem encostar na casca viva.',
                'Deixar secar ao sol por 24 horas até adquirir tom branco-marfim característico.'
            ],
            biologicalNote: 'O ar seco e a seiva dormente do outono/inverno proporcionam a absorção perfeita da calda protetora na madeira exposta, impedindo fungos de podridão sem irritar o fluxo de câmbio ativo.'
        },
        {
            id: 'REPOUSO_CAUDICIFORME',
            category: 'ESTRUTURA',
            categoryBadge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
            title: 'Manejo de Caudiciformes & Regulação de Dormência',
            subtitle: 'Proteção de cáudice escultural, suspensão controlada de rega e prevenção de podridão',
            idealMoons: ['MINGUANTE', 'NOVA'],
            avoidMoons: ['CHEIA'],
            idealSeasons: ['Outono', 'Inverno', 'Primavera'],
            avoidSeasons: [],
            suitableStages: ['Bonsai', 'Pré-bonsai'],
            speciesKeywords: ['Rainha-do-abismo', 'Rosa-do-deserto'],
            avoidKeywords: ['Jabuticaba', 'Pitanga', 'Amora'],
            tools: 'Pincel macio, canela em pó com própolis, medidor de umidade de solo e estrado ventilado.',
            steps: [
                'Na aproximação do outono/inverno, suspender gradativamente as regas da Rainha-do-abismo e Rosa-do-deserto.',
                'Se houver perda natural das folhas da Rainha-do-abismo, manter o tubérculo em local seco e iluminado sem regar o bulbo.',
                'Inspecionar a firmeza do cáudice com leve pressão dos dedos: se estiver túrgido, não regar.',
                'Na primavera, retomar regas periféricas apenas quando as primeiras folhas aveludadas despontarem no topo.',
                'Aplicar pó de canela em eventuais microferimentos para blindagem fúngica.'
            ],
            biologicalNote: 'Caudiciformes e rupícolas necessitam de estresse hídrico sazonal para florescer e preservar suas reservas sem colapsar por fungos radiculares anaeróbicos.'
        },
        {
            id: 'DESFOLHA_TOTAL',
            category: 'DESFOLHA',
            categoryBadge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
            title: 'Desfolha Total de Verão (Redução Foliar e Ramificação Terciária)',
            subtitle: 'Técnica cirúrgica para forçar nova brotação compacta com entrenós curtos e folhas reduzidas',
            idealMoons: ['CRESCENTE', 'CHEIA'],
            avoidMoons: ['NOVA'],
            idealSeasons: ['Verão'],
            avoidSeasons: ['Inverno', 'Outono'],
            suitableStages: ['Bonsai', 'Pré-bonsai'],
            speciesKeywords: ['Amora', 'Morus', 'Ficus', 'Figueira', 'Acerola', 'Jabuticaba', 'Buxinho'],
            avoidKeywords: ['Rainha-do-abismo', 'Rosa-do-deserto', 'Junípero', 'Pinus'],
            tools: 'Tesoura de desfolha de ponta fina bem afiada, fertilizante líquido prévio e borrifador.',
            steps: [
                'Confirmar vigor impecável da planta; nunca desfolhar árvores recém-transplantadas ou debilitadas.',
                'Cortar cada folha no meio do pecíolo com a ponta da tesoura, preservando a gema axilar intacta.',
                'Deixar o toco de pecíolo secar naturalmente; ele cairá sozinho em 7 a 10 dias sem ferir o ramo.',
                'Proteger o vaso em meia-sombra ventilada por 5 dias após o corte.',
                'Reduzir as regas em 60%, pois sem folhas a árvore consome pouca água até o estouro das novas gemas.'
            ],
            biologicalNote: 'Com seiva ativa na Lua Crescente/Cheia de verão, as gemas dormentes explodem simultaneamente, dividindo a força entre dezenas de brotos que nascem com folhas 50% a 70% menores.'
        },
        {
            id: 'PINCAGEM_APICAL',
            category: 'PINCAGEM',
            categoryBadge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
            title: 'Pinçagem Apical Contínua & Condução de Brotação Fina',
            subtitle: 'Contenção cirúrgica de dominância apical para redirecionar seiva para o interior dos patamares',
            idealMoons: ['CRESCENTE', 'CHEIA'],
            avoidMoons: ['NOVA'],
            idealSeasons: ['Primavera', 'Verão'],
            avoidSeasons: ['Inverno'],
            suitableStages: ['Bonsai', 'Pré-bonsai', 'Muda'],
            speciesKeywords: ['Tataré', 'Piteco', 'Duranta', 'Caliandra', 'Serissa', 'Alecrim', 'Buxinho', 'Jabuticaba'],
            avoidKeywords: ['Rainha-do-abismo'],
            tools: 'Pinça fitotécnica japonesa de aço inox ou dedos limpos para não oxidar tecidos tenros.',
            steps: [
                'Identificar ramos novos que estão ultrapassando o perfil da copa projetada.',
                'Aguardar o broto emitir 3 a 4 pares de folíolos e remover o ápice terminal tenro com a pinça.',
                'Deixar 1 a 2 nós bem direcionados para a direção em que se deseja expandir a ramificação.',
                'Repetir a cada 15-20 dias durante a estação de crescimento ativo.'
            ],
            biologicalNote: 'A remoção do meristema apical corta temporariamente a produção de auxinas no topo, liberando as citocininas para ativar as gemas dormentes da base e manter a copa densa.'
        },
        {
            id: 'CALDA_SULFOCALCICA',
            category: 'FITOSSANIDADE',
            categoryBadge: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
            title: 'Tratamento Fitossanitário de Inverno & Proteção de Madeira Morta',
            subtitle: 'Assepsia fúngica com calda sulfocálcica, eliminação de ácaros e clareamento escultural de Jin e Shari',
            idealMoons: ['MINGUANTE', 'NOVA'],
            avoidMoons: ['CHEIA'],
            idealSeasons: ['Outono', 'Inverno'],
            avoidSeasons: ['Verão'],
            suitableStages: ['Bonsai', 'Pré-bonsai', 'Yamadori'],
            speciesKeywords: ['Junípero', 'Shimpaku', 'Buxinho', 'Jabuticaba', 'Pitanga', 'Amora', 'Pau-ferro'],
            avoidKeywords: ['Rosa-do-deserto', 'Rainha-do-abismo'],
            tools: 'Calda sulfocálcica diluída (1:30 para pulverização de copa, pura para Jin/Shari), pincel fino e plástico.',
            steps: [
                'Cobrir cuidadosamente o substrato com saco plástico para não alterar o pH da terra.',
                'Em dias nublados e frescos de inverno, pulverizar a diluição 1:30 em troncos e galhos desfolhados.',
                'Para Jin e Shari, molhar previamente a madeira morta e aplicar a calda pura com pincel fino.',
                'Aguardar 24h em local protegido para fixação do enxofre e clareamento da fibra de madeira.'
            ],
            biologicalNote: 'O enxofre e o cálcio atuam em sinergia esterilizando fungos de casca e madeira, além de petrificar a madeira morta contra podridão sem irritar o sistema radicular dormente.'
        },
        {
            id: 'ADUBACAO_FLORACAO',
            category: 'NUTRICAO',
            categoryBadge: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
            title: 'Adubação de Indução Floral (Fósforo e Potássio Reforçados)',
            subtitle: 'Nutrição específica para formação abundante de botões florais e fixação de frutinhos',
            idealMoons: ['CRESCENTE', 'CHEIA'],
            avoidMoons: ['NOVA'],
            idealSeasons: ['Inverno', 'Primavera'],
            avoidSeasons: [],
            suitableStages: ['Bonsai', 'Pré-bonsai'],
            speciesKeywords: ['Jabuticaba', 'Pitanga', 'Acerola', 'Bougainvillea', 'Primavera', 'Caliandra', 'Amora', 'Romã', 'Cereja'],
            avoidKeywords: [],
            tools: 'Farinha de osso calcinada, cinzas de madeira ou NPK 04-14-08 com micronutrientes, porta-adubos.',
            steps: [
                'Aplicar a dose recomendada na periferia do vaso, longe do contato direto com o nebari.',
                'Inserir em porta-adubos para evitar atração de pássaros e perda por lavagem de rega.',
                'Regar suavemente após a aplicação para ativar os microrganismos benéficos do solo.',
                'Manter sol pleno diário para potencializar a fotossíntese e a conversão de carboidratos florais.'
            ],
            biologicalNote: 'O balanço NPK direcionado para P e K estimula a síntese de florígeno e reduz a dominância vegetativa de brotos verdes longos, convertendo gemas foliares em gemas florais férteis.'
        },
        {
            id: 'PODA_ESTRUTURAL_INVERNO',
            category: 'PODA_DRASTICA',
            categoryBadge: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
            title: 'Poda Estrutural de Inverno & Seleção de Ramos Primários',
            subtitle: 'Cirurgia de arquitetura em dormência sem perda de seiva e com total visibilidade da ramificação',
            idealMoons: ['NOVA', 'MINGUANTE'],
            avoidMoons: ['CHEIA'],
            idealSeasons: ['Inverno'],
            avoidSeasons: ['Verão', 'Primavera'],
            suitableStages: ['Muda', 'Pré-bonsai', 'Bonsai', 'Yamadori'],
            speciesKeywords: ['Amora', 'Pau-ferro', 'Tamarindo', 'Acerola', 'Buxinho', 'Romã', 'Figueira'],
            avoidKeywords: ['Rainha-do-abismo', 'Rosa-do-deserto'],
            tools: 'Alicate côncavo reto, serrote japonês dobrável, pasta selante cicatrizante japonesa com fungicida e álcool 70%.',
            steps: [
                'Inspecionar a estrutura do tronco desfolhado sem a interferência da massa verde.',
                'Eliminar galhos que cruzam o tronco, galhos paralelos no mesmo nó e galhos direcionados para dentro da silhueta.',
                'Realizar cortes rentes e limpos com alicate côncavo para garantir cicatrização plana sem calombos.',
                'Selar imediatamente todo corte superior a 3mm com pasta cicatrizante japonesa.',
                'Suspender fertilização rica em N e manter a árvore em local protegido de geadas e ventos encanados secos.'
            ],
            biologicalNote: 'A dormência invernal sob Lua Nova mantém os vasos de xilema e floema com fluxo basal reduzido, permitindo grandes intervenções com zero perda de energia metabólica e cicatrização perfeita.'
        },
        {
            id: 'PINCAGEM_PINUS_VELAS',
            category: 'PINCAGEM',
            categoryBadge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
            title: 'Pinçagem de Velas e Brotações em Coníferas (Técnica Mekiri)',
            subtitle: 'Equilíbrio cirúrgico de vigor entre ápice dominante e ramos fracos da base em juníperos e pinheiros',
            idealMoons: ['CRESCENTE', 'CHEIA'],
            avoidMoons: ['NOVA'],
            idealSeasons: ['Primavera', 'Verão'],
            avoidSeasons: ['Inverno'],
            suitableStages: ['Bonsai', 'Pré-bonsai'],
            speciesKeywords: ['Junípero', 'Shimpaku', 'Pinus', 'Cipreste', 'Tuia'],
            avoidKeywords: ['Rosa-do-deserto', 'Rainha-do-abismo', 'Érica-falsa'],
            tools: 'Pontas dos dedos limpas (nunca usar tesoura metálica em acículas tenras para evitar pontas amarronzadas).',
            steps: [
                'Identificar as velas ou tufos de escamas que ultrapassam a densidade do patamar.',
                'Segurar a base da vela com o polegar e indicador de uma mão e quebrar suavemente o terço superior com a outra mão.',
                'Pinçar primeiro as velas mais fortes do topo da árvore; 10 dias depois, pinçar as velas médias e deixar intactas as fracas da base.',
                'Manter o exemplar sob sol pleno para induzir rebrote homogêneo e acículas compactas.',
                'Proteger as raízes de excesso hídrico durante a emissão das novas agulhas.'
            ],
            biologicalNote: 'A quebra escalonada redistribui as auxinas da copa para os galhos inferiores, equalizando a força vegetativa da conífera e evitando que a base seque por sombreamento.'
        },
        {
            id: 'DESFOLHA_PARCIAL_EQUILIBRIO',
            category: 'DESFOLHA',
            categoryBadge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
            title: 'Desfolha Parcial Seletiva para Entrada de Luz Interna',
            subtitle: 'Remoção cirúrgica de folhas gigantes do topo para nutrir brotos dormentes interiores sem estressar a planta',
            idealMoons: ['CRESCENTE', 'MINGUANTE'],
            avoidMoons: ['NOVA'],
            idealSeasons: ['Primavera', 'Verão'],
            avoidSeasons: ['Inverno'],
            suitableStages: ['Bonsai', 'Pré-bonsai'],
            speciesKeywords: ['Figueira', 'Ficus', 'Amora', 'Jabuticaba', 'Pitanga', 'Acerola', 'Piteco'],
            avoidKeywords: ['Junípero', 'Rainha-do-abismo', 'Rosa-do-deserto'],
            tools: 'Tesoura japonesa fina de desfolha (Hasami) e borrifador foliar.',
            steps: [
                'Localizar as folhas de sombra excessivamente largas nos patamares superiores que bloqueiam o sol para os ramos de dentro.',
                'Cortar a folha preservando a metade do pecíolo, sem atingir a gema da axila.',
                'Deixar intactas as folhas menores dos ramos fracos e internos.',
                'Pulverizar água fresca ao entardecer para hidratar os novos brotinhos agora expostos à luz.',
                'Observar a explosão de novas ramificações terciárias em 10 a 14 dias.'
            ],
            biologicalNote: 'A penetração da luz solar nas gemas latentes de ramos interiores ativa fitocromos e citocininas, revitalizando ramificações que morreriam por senescência natural sob sombra densa.'
        },
        {
            id: 'PODA_LIMPEZA_SANITARIA',
            category: 'PODA_RAMIFICACAO',
            categoryBadge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
            title: 'Poda Fitossanitária de Limpeza & Eliminação de Ladrões',
            subtitle: 'Remoção de galhos secos, espinhos de área de trabalho e brotações de colo (chupões de nebari)',
            idealMoons: ['MINGUANTE', 'NOVA'],
            avoidMoons: [],
            idealSeasons: ['Outono', 'Inverno', 'Primavera', 'Verão'],
            avoidSeasons: [],
            suitableStages: ['Muda', 'Pré-bonsai', 'Bonsai', 'Yamadori'],
            speciesKeywords: ['Acerola', 'Limão-cravo', 'Mexerica Ponkan', 'Caliandra', 'Duranta', 'Piteco', 'Tamarindo'],
            avoidKeywords: [],
            tools: 'Tesoura de poda fina, alicate corta-arame e pincel com solução fúngica preventiva.',
            steps: [
                'Inspecionar a base do nebari e cortar rentes quaisquer brotos ladrões que drenam a seiva do tronco principal.',
                'Remover folhas secas caídas sobre o substrato que abrigam caracóis, lesmas e fungos.',
                'Eliminar galhos secos sem câmbio verde cortando até a margem do tecido são.',
                'Desbastar espinhos afiados nas zonas onde serão passados arames ou tensores.',
                'Desinfetar as lâminas com álcool 70% entre uma planta e outra para impedir transmissão de patógenos.'
            ],
            biologicalNote: 'A assepsia mecânica elimina vetores de contaminação e garante que 100% da transpiração e nutrientes do solo fluam exclusivamente para a copa estrutural estilizada.'
        },
        {
            id: 'ENXERTIA_APROXIMACAO',
            category: 'ESTRUTURA',
            categoryBadge: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
            title: 'Enxertia de Aproximação de Ramos / Ponte Vascular',
            subtitle: 'Correção de vazios de copa e indução de raízes no nebari via fusão cambial ativa',
            idealMoons: ['CRESCENTE'],
            avoidMoons: ['NOVA'],
            idealSeasons: ['Primavera'],
            avoidSeasons: ['Inverno'],
            suitableStages: ['Pré-bonsai', 'Bonsai', 'Yamadori'],
            speciesKeywords: ['Ficus', 'Figueira', 'Jabuticaba', 'Pitanga', 'Caliandra', 'Amora', 'Piteco'],
            avoidKeywords: ['Rosa-do-deserto'],
            tools: 'Canivete cirúrgico afiado, fita parafilm, mini parafusos de latão/tachinhas e pasta cicatrizante japonesa.',
            steps: [
                'Selecionar um ramo flexível jovem da própria árvore ou muda vizinha para preencher o vazio desejado.',
                'Entalhar uma canaleta no tronco receptor expondo o câmbio vascular com precisão milimétrica.',
                'Decapar a casca do ramo doador na face de contato e encaixá-lo firmemente na canaleta.',
                'Fixar com tachinha ou parafuso de latão para garantir imobilidade absoluta contra o vento.',
                'Vedar todas as bordas com pasta cicatrizante e envolver com fita parafilm para manter umidade estéril.',
                'Aguardar fusão cambial completa (90 a 120 dias) antes de desmamar a base do ramo doador.'
            ],
            biologicalNote: 'A pressão cambial ativa durante a Lua Crescente na Primavera dispara a diferenciação acelerada de xilema e floema, consolidando a união anatômica dos dois tecidos com altíssima taxa de pegamento.'
        },
        {
            id: 'DESFOLHA_REDUCAO_VERAO',
            category: 'DESFOLHA',
            categoryBadge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
            title: 'Desfolha Total de Verão para Redução Foliar e Refinamento',
            subtitle: 'Indução da 2ª brotação com entrenós curtos e redução do limbo em até 70%',
            idealMoons: ['CHEIA', 'MINGUANTE'],
            avoidMoons: ['NOVA'],
            idealSeasons: ['Verão'],
            avoidSeasons: ['Inverno', 'Outono'],
            suitableStages: ['Bonsai'],
            speciesKeywords: ['Amora', 'Figueira', 'Ficus', 'Acerola', 'Piteco', 'Limão-cravo'],
            avoidKeywords: ['Junípero', 'Pinheiro', 'Rosa-do-deserto'],
            tools: 'Tesoura japonesa Hasami esterilizada e borrifador foliar com água fresca.',
            steps: [
                'Confirmar que a árvore goza de saúde vigorosa e recebeu adubação rica nas semanas anteriores.',
                'Cortar cada folha no terço distal do pecíolo, preservando a gema axilar dormente intacta.',
                'Manter a planta sob meia-sombra luminosa ventilada por 5 a 7 dias após a operação.',
                'Moderar a rega no substrato (sem folhas a evapotranspiração cai em 80%), borrifando os ramos ao entardecer.',
                'Acompanhar a eclosão da 2ª geração de folhas muito menores e compactas em 12 a 15 dias.'
            ],
            biologicalNote: 'O choque desfoliador na abundância térmica do Verão força o despertar sincronizado de gemas axilares adormecidas, dividindo a energia da planta em centenas de folhas miniaturizadas.'
        },
        {
            id: 'TRATAMENTO_FITOSSANITARIO_PREVENTIVO',
            category: 'FITOSSANIDADE',
            categoryBadge: 'bg-teal-500/15 text-teal-300 border-teal-500/30',
            title: 'Tratamento Fitossanitário Ecológico (Óleo de Neem & Calda)',
            subtitle: 'Blindagem preventiva contra ácaros, tripes, cochonilhas e pulgões ao entardecer',
            idealMoons: ['MINGUANTE', 'NOVA'],
            avoidMoons: ['CHEIA'],
            idealSeasons: ['Primavera', 'Verão', 'Outono'],
            avoidSeasons: [],
            suitableStages: ['Muda', 'Pré-bonsai', 'Bonsai', 'Yamadori'],
            speciesKeywords: ['Acerola', 'Pitanga', 'Jabuticaba', 'Buxinho', 'Caliandra', 'Amora', 'Duranta', 'Fruta-dos-milagres'],
            avoidKeywords: [],
            tools: 'Pulverizador de pressão prévia, emulsão de óleo de neem 1% e detergente neutro de coco.',
            steps: [
                'Preparar calda fresca na proporção de 5 ml de óleo de neem + 2 ml de sabão de coco por litro de água morna.',
                'Aplicar exclusivamente no final da tarde (após as 17h30) para evitar que o sol queime as folhas umedecidas.',
                'Cobrir face adaxial e abaxial das folhas, fendas de tronco e topo do nebari.',
                'Evitar molhar flores abertas para preservar abelhas e polinizadores naturais.',
                'Repetir a cada 15 a 21 dias na fase de crescimento ativo.'
            ],
            biologicalNote: 'A azadiractina do óleo de neem atua como regulador do crescimento de insetos mastigadores e sugadores, rompendo o ciclo de metamorfose sem causar toxidade ao tecido vegetal.'
        },
        {
            id: 'SELAMENTO_PASTA_CICATRIZANTE',
            category: 'ESTRUTURA',
            categoryBadge: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
            title: 'Selamento Hermético com Pasta Cicatrizante Japonesa',
            subtitle: 'Prevenção de retração vascular (die-back) e infecção fúngica após cortes de galhos grossos',
            idealMoons: ['NOVA', 'MINGUANTE'],
            avoidMoons: ['CHEIA'],
            idealSeasons: ['Outono', 'Inverno', 'Primavera'],
            avoidSeasons: [],
            suitableStages: ['Pré-bonsai', 'Bonsai', 'Yamadori'],
            speciesKeywords: ['Jabuticaba', 'Pitanga', 'Ipê', 'Acerola', 'Bougainvillea', 'Figueira', 'Piteco', 'Tamarindo'],
            avoidKeywords: [],
            tools: 'Alicate côncavo ou esférico japonês afiado e pasta cicatrizante japonesa (Kiyonal ou Cut Paste).',
            steps: [
                'Refinar o corte com alicate côncavo criando uma leve cavidade côncava no tronco para que o calo futuro feche nivelado.',
                'Limpar a serragem e umedecer de leve o câmbio com lâmina afiada sem esmagar o bordo da casca.',
                'Aplicar camada uniforme de pasta cicatrizante cobrindo 1 mm além do bordo do corte.',
                'Moldar com a ponta dos dedos úmidos para formar selo impermeável contra ar e água de rega.',
                'Deixar o calo cicatricial rolar sobre a pasta ao longo das estações subsequentes.'
            ],
            biologicalNote: 'O selamento estéril isola os feixes vasculares cortados da dessecação atmosférica e patógenos necróticos, permitindo que a divisão mitótica das células cambiais forme um calo circular perfeito.'
        },
        {
            id: 'ADUBACAO_FOLIAR_MICROS',
            category: 'NUTRICAO',
            categoryBadge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
            title: 'Adubação Foliar de Micronutrientes Quelatizados (Fe, Mg, B, Zn)',
            subtitle: 'Correção instantânea de clorose e reforço fotossintético via estômatos matinais',
            idealMoons: ['CRESCENTE', 'CHEIA'],
            avoidMoons: ['NOVA'],
            idealSeasons: ['Primavera', 'Verão'],
            avoidSeasons: ['Inverno'],
            suitableStages: ['Muda', 'Pré-bonsai', 'Bonsai'],
            speciesKeywords: ['Fruta-dos-milagres', 'Acerola', 'Jabuticaba', 'Pitanga', 'Amora', 'Caliandra', 'Duranta', 'Ixora'],
            avoidKeywords: ['Rosa-do-deserto', 'Rainha-do-abismo'],
            tools: 'Pulverizador manual pressurizado fino, quelato de ferro EDDHA/EDTA, sulfato de magnésio e água sem cloro.',
            steps: [
                'Dissolver a dose prescrita (1g a 2g por litro) em água descansada e desclorada.',
                'Pulverizar no início da manhã (antes das 8h30) com estômatos abertos e sem sol forte.',
                'Molhar completamente ambas as faces das folhas até o ponto de gotejamento leve.',
                'Evitar aplicar sobre flores abertas para não manchar pétalas delicadas.',
                'Repetir a cada 15 a 20 dias durante a fase de emissão foliar ativa.'
            ],
            biologicalNote: 'A absorção transcuticular e estomática de ferro e magnésio durante a Lua Crescente ativa a síntese de clorofila em até 48 horas, revertendo amarelecimento intercostal.'
        },
        {
            id: 'ESCULTURA_MADEIRA_MORTA',
            category: 'MADEIRA_MORTA',
            categoryBadge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
            title: 'Escultura de Jin & Shari e Branqueamento de Madeira Morta',
            subtitle: 'Entalhe artístico de fibras secas, prevenção de podridão e proteção mineral de longa duração',
            idealMoons: ['NOVA', 'MINGUANTE'],
            avoidMoons: ['CHEIA'],
            idealSeasons: ['Inverno', 'Outono'],
            avoidSeasons: ['Verão'],
            suitableStages: ['Pré-bonsai', 'Bonsai', 'Yamadori'],
            speciesKeywords: ['Junípero', 'Pinheiro', 'Buxinho', 'Ipê', 'Piteco', 'Amora', 'Pau-ferro'],
            avoidKeywords: ['Rosa-do-deserto', 'Rainha-do-abismo'],
            tools: 'Formões e goivas japonesas de escultura, escova de latão/nylon, maçarico fino (opcional), calda sulfocálcica concentrada e plástico de proteção para o substrato.',
            steps: [
                'Respeitar as veias vivas de fluxo de seiva (lifelines), descascando apenas galhos ou faixas totalmente secas.',
                'Seguir o sentido natural das fibras longitudinais ao desfiar Jin e Shari com alicate de madeira morta.',
                'Proteger o substrato e nebari com plástico filme para impedir que a calda caia no solo e altere o pH.',
                'Umedecer previamente a madeira morta com água pura e aplicar calda concentrada com pincel fino sem encostar na casca viva.',
                'Deixar secar ao ar livre ventilado sob sombra por 24 horas até adquirir o tom branco-marfim preservativo.'
            ],
            biologicalNote: 'Durante a dormência de Outono/Inverno sob Lua Nova ou Minguante, o fluxo cambial lateral é estável e as fibras secas petrificam com mínima interferência nas veias vivas.'
        },
        {
            id: 'DESPONTE_VELAS_PINUS',
            category: 'PINCAGEM',
            categoryBadge: 'bg-teal-500/15 text-teal-300 border-teal-500/30',
            title: 'Desponte e Seleção de Velas em Coníferas (Mekiri de Verão)',
            subtitle: 'Redução do comprimento de agulhas e multiplicação de gemas axilares secundárias',
            idealMoons: ['MINGUANTE', 'NOVA'],
            avoidMoons: ['CHEIA'],
            idealSeasons: ['Verão', 'Primavera'],
            avoidSeasons: ['Inverno'],
            suitableStages: ['Bonsai', 'Pré-bonsai'],
            speciesKeywords: ['Pinheiro', 'Pinus', 'Junípero', 'Podocarpo'],
            avoidKeywords: ['Bougainvillea', 'Jabuticaba', 'Acerola', 'Amora'],
            tools: 'Tesoura fina para desponte japonês e pinça curva para desarame e limpeza de agulhas velhas.',
            steps: [
                'Identificar o momento em que as velas de primavera terminaram de abrir as primeiras agulhas novas.',
                'Cortar na base as velas mais fortes e vigorosas do ápice e ramos externos, deixando as fracas intactas.',
                'Remover agulhas velhas de anos anteriores (Mekaki) deixando apenas 4 a 6 pares por ramete.',
                'Manter boa insolação nas gemas internas para que a segunda brotação estival nasça compacta e com agulhas curtas.',
                'Suspender adubação nitrogenada pesada nas 3 semanas seguintes ao corte.'
            ],
            biologicalNote: 'A quebra mecânica da dominância apical no início do verão redistribui a seiva para as gemas latentes basais, gerando agulhas até 60% menores no ciclo estival.'
        }
    ];

    function daysBetweenISO(fromISO, toISO) {
        if (!fromISO || !toISO) return null;
        const a = new Date(fromISO + 'T12:00:00');
        const b = new Date(toISO + 'T12:00:00');
        if (isNaN(a.getTime()) || isNaN(b.getTime())) return null;
        return Math.round((b.getTime() - a.getTime()) / 86400000);
    }

    function findSpeciesGuideMatch(plant) {
        if (!plant || !Array.isArray(SPECIES_GUIDE_DB)) return null;
        const pop = String(plant.popularName || '').toLowerCase();
        const sci = String(plant.scientificName || '').toLowerCase();
        if (!pop && !sci) return null;
        return SPECIES_GUIDE_DB.find((sp) => {
            const spPop = String(sp.popular || '').toLowerCase().split('(')[0].trim();
            const spSci = String(sp.scientific || '').toLowerCase().split('/')[0].trim();
            return (spPop && pop.includes(spPop)) || (spSci && sci.includes(spSci));
        }) || null;
    }

    function isMonthInRepotRangeText(repotText, monthIdx) {
        if (!repotText) return null;
        const abbrs = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
        const low = String(repotText).toLowerCase();
        const rangeMatch = low.match(/\b(jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)\s+a\s+(jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)\b/);
        if (rangeMatch) {
            const sIdx = abbrs.indexOf(rangeMatch[1]);
            const eIdx = abbrs.indexOf(rangeMatch[2]);
            if (sIdx >= 0 && eIdx >= 0) {
                if (sIdx <= eIdx) return monthIdx >= sIdx && monthIdx <= eIdx;
                return monthIdx >= sIdx || monthIdx <= eIdx;
            }
        }
        if (low.includes('ano todo')) return true;
        return null;
    }

    function isAerialPruneLogType(tp) {
        const low = String(tp || '').toLowerCase();
        if (!low || low.includes('raíz') || low.includes('raiz')) return false;
        return low.includes('poda') || low.includes('pinçagem') || low.includes('pinçamento') || low.includes('desfolha') || low.includes('selamento') || low.includes('desponte');
    }

    function evaluateIdealProcedures(plantsList, targetDate = new Date()) {
        const C = global.VaultCore;
        const moon = getMoonPhase(targetDate);
        const seasonInfo = getSeasonAndClimate(targetDate);
        const targetMonthIdx = targetDate.getMonth();
        const targetISO = `${targetDate.getFullYear()}-${String(targetDate.getMonth() + 1).padStart(2, '0')}-${String(targetDate.getDate()).padStart(2, '0')}`;
        const results = [];

        plantsList.forEach((plant) => {
            const m = computePlantMetrics(plant);
            const popName = (plant.popularName || '').toLowerCase();
            const sciName = (plant.scientificName || '').toLowerCase();
            const guideEntry = findSpeciesGuideMatch(plant);

            // Métricas projetadas para a data-alvo (permite simulação futura exata de +3d/+7d/+14d)
            const fertDiffAtTarget = m.nextFertIso ? daysBetweenISO(targetISO, m.nextFertIso) : m.fertDiff;
            const repotDiffAtTarget = m.nextRepotIso ? daysBetweenISO(targetISO, m.nextRepotIso) : m.repotDiff;
            const isRepotOverdueAtTarget = repotDiffAtTarget !== null && repotDiffAtTarget < 0;
            const repotLogs = (plant.logs || [])
                .filter((lg) => {
                    const low = String((lg && lg.type) || '').toLowerCase();
                    if (!lg || !lg.date || lg.date > targetISO) return false;
                    return low.includes('transplante') || low.includes('troca de vaso') || low.includes('poda de raí');
                })
                .map(lg => lg.date)
                .sort();
            const candRepotDates = [plant.lastRepot || '', repotLogs.length ? repotLogs[repotLogs.length - 1] : '']
                .filter(d => d && d <= targetISO)
                .sort();
            const effectiveRepotDate = candRepotDates.length > 0 ? candRepotDates[candRepotDates.length - 1] : '';
            const rawDaysSinceRepot = effectiveRepotDate ? daysBetweenISO(effectiveRepotDate, targetISO) : null;
            const daysSinceLastRepot = (rawDaysSinceRepot !== null && rawDaysSinceRepot >= 0) ? rawDaysSinceRepot : null;
            const isRecentlyRepotted = daysSinceLastRepot !== null && daysSinceLastRepot < 45;
            const isRecentRepot60 = daysSinceLastRepot !== null && daysSinceLastRepot < 60;
            const wiringDiffAtTarget = plant.wiringDueDate ? daysBetweenISO(targetISO, plant.wiringDueDate) : m.wiringDiff;

            PROCEDURES_CATALOG.forEach((proc) => {
                let score = 50;
                let moonDelta = 0;
                let seasonDelta = 0;
                let stageDelta = 0;
                let speciesDelta = 0;
                let historyDelta = 0;
                let potDelta = 0;

                // 1. Alinhamento Lunar
                if (proc.idealMoons.includes(moon.phaseGroup)) {
                    moonDelta = 26;
                } else if (proc.avoidMoons.includes(moon.phaseGroup)) {
                    moonDelta = -32;
                } else {
                    moonDelta = 6;
                }
                score += moonDelta;

                // 2. Alinhamento Sazonal & Climático
                if (proc.idealSeasons.includes(seasonInfo.season)) {
                    seasonDelta = 22;
                } else if (proc.avoidSeasons.includes(seasonInfo.season)) {
                    seasonDelta = -30;
                } else {
                    seasonDelta = 5;
                }
                score += seasonDelta;

                // 3. Adequação ao Estágio da Planta
                if (proc.suitableStages.includes(plant.stage)) {
                    stageDelta = 12;
                } else {
                    stageDelta = -10;
                }
                score += stageDelta;

                // 4. Afinidade Específica com a Espécie
                const isAffinity = proc.speciesKeywords.some((k) =>
                    popName.includes(k.toLowerCase()) || sciName.includes(k.toLowerCase())
                );
                const isAvoid = proc.avoidKeywords.some((k) =>
                    popName.includes(k.toLowerCase()) || sciName.includes(k.toLowerCase())
                );

                if (isAvoid) {
                    speciesDelta -= 45;
                } else if (isAffinity) {
                    speciesDelta += 22;
                }
                score += speciesDelta;

                // 5. Ajuste Fisiológico Baseado no Histórico Real & Calendário Fitotécnico
                if (proc.category === 'NUTRICAO') {
                    if (isRecentlyRepotted && proc.id !== 'ADUBACAO_FOLIAR_MICROS') {
                        // Proteção radicular: adubação sólida de solo nos primeiros 45 dias pós-transplante pode queimar radicelas novas
                        score -= 35;
                        historyDelta -= 35;
                    } else if (fertDiffAtTarget !== null && fertDiffAtTarget <= 0 && seasonInfo.season !== 'Inverno') {
                        const overdueBoost = fertDiffAtTarget < 0 ? 22 : 16;
                        score += overdueBoost;
                        historyDelta += overdueBoost;
                    }
                }
                if (proc.category === 'PODA_DRASTICA' && fertDiffAtTarget !== null && fertDiffAtTarget < -15 && seasonInfo.season !== 'Inverno') {
                    // Planta com déficit nutricional severo (>15d atrasada): recompor vigor antes de poda drástica
                    score -= 20;
                    historyDelta -= 20;
                }
                if (proc.category === 'TRANSPLANTE' || proc.category === 'RAIZES') {
                    if (isRepotOverdueAtTarget) { score += 15; historyDelta += 15; }
                    if (repotDiffAtTarget !== null && repotDiffAtTarget > (plant.repotCycleMonths * 30 - 120)) {
                        score -= 40;
                        historyDelta -= 40;
                    }
                }

                // Análise do Histórico de Podas Aéreas e Intervenções da Planta relativa à data-alvo simulada
                const pruningLogs = (plant.logs || [])
                    .filter((lg) => {
                        if (!lg || (lg.date && lg.date > targetISO)) return false;
                        return isAerialPruneLogType(lg.type);
                    })
                    .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
                const lastPruningLogDate = pruningLogs.length > 0 ? pruningLogs[0].date : '';
                const candPruneDates = [plant.lastPruning || '', lastPruningLogDate || ''].filter(d => d && d <= targetISO).sort();
                const effectivePruneDate = candPruneDates.length > 0 ? candPruneDates.pop() : null;
                const isDrasticType = (tp) => {
                    const lowT = String(tp || '').toLowerCase();
                    return lowT.includes('drástica') || lowT.includes('drastica') || lowT.includes('rebaixamento') || lowT.includes('estrutural');
                };
                const drasticPruningLog = pruningLogs.find(lg => isDrasticType(lg.type));
                const daysSinceLastDrastic = (drasticPruningLog && drasticPruningLog.date)
                    ? Math.max(0, daysBetweenISO(drasticPruningLog.date, targetISO) || 0)
                    : 999;
                const isLastPruneDrastic = daysSinceLastDrastic < 90;
                const rawPruneDiff = effectivePruneDate ? daysBetweenISO(effectivePruneDate, targetISO) : null;
                const daysSinceLastPrune = rawPruneDiff !== null ? Math.max(0, rawPruneDiff) : 999;

                if (proc.category === 'PODA_RAMIFICACAO' || proc.category === 'DESFOLHA' || proc.category === 'ESTRUTURA' || proc.category === 'PINCAGEM' || proc.category === 'PODA_DRASTICA') {
                    if (daysSinceLastPrune < 30) {
                        // Evita poda, pinçagem severa ou desfolha repetida em menos de 30 dias para preservar reservas de amido
                        score -= 35;
                        historyDelta -= 35;
                    } else if (daysSinceLastDrastic < 60 && (proc.category === 'PODA_DRASTICA' || proc.category === 'DESFOLHA')) {
                        // Proteção pós-poda drástica (<60d): consolidar brotação antes de nova intervenção radical
                        score -= 40;
                        historyDelta -= 40;
                    } else if (daysSinceLastDrastic < 60 && proc.id === 'ARAMACAO_ESTRUTURAL') {
                        // Proteção cambial pós-poda drástica (<60d): evitar torção estrutural antes de consolidar calo cicatricial
                        score -= 25;
                        historyDelta -= 25;
                    } else if (daysSinceLastPrune > 60 && daysSinceLastDrastic >= 60 && (plant.stage === 'Bonsai' || plant.stage === 'Pré-bonsai' || (plant.stage === 'Yamadori' && (daysSinceLastRepot === null || daysSinceLastRepot > 180)))) {
                        // Árvore vigorosa sem manejo recente se beneficia de refinamento apical e contenção
                        score += 18;
                        historyDelta += 18;
                    }
                }

                // Proteção Fisiológica Pós-Transplante (<45 dias): bloqueia podas drásticas, desfolha total e aramação pesada antes da ancoragem radicular
                if (isRecentlyRepotted) {
                    if (proc.category === 'PODA_DRASTICA' || proc.category === 'DESFOLHA' || proc.id === 'ARAMACAO_ESTRUTURAL') {
                        score -= 45;
                        historyDelta -= 45;
                    } else if (proc.id === 'ADUBACAO_FOLIAR_MICROS') {
                        score += 12;
                        historyDelta += 12;
                    }
                }
                const hasDoubleShockRisk = Boolean(isLastPruneDrastic && daysSinceLastDrastic < 90 && isRecentRepot60);
                if (hasDoubleShockRisk && (proc.category === 'PODA_DRASTICA' || proc.category === 'DESFOLHA' || proc.category === 'TRANSPLANTE' || proc.id === 'ARAMACAO_ESTRUTURAL')) {
                    score -= 50;
                    historyDelta -= 50;
                }
                const hasYamadoriConsolidationLock = Boolean(plant.stage === 'Yamadori' && daysSinceLastRepot !== null && daysSinceLastRepot < 180 && (proc.category === 'PODA_DRASTICA' || proc.category === 'DESFOLHA'));
                if (hasYamadoriConsolidationLock) {
                    score -= 35;
                    historyDelta -= 35;
                }

                // Especificidades botânicas finas da flora brasileira e espécies clássicas
                const addSpeciesAdj = (delta) => { score += delta; speciesDelta += delta; };
                if (popName.includes('jabuticaba') || sciName.includes('myrciaria')) {
                    if (proc.id === 'PODA_LIMPEZA_SANITARIA' || proc.id === 'PINCAGEM_APICAL') {
                        if (seasonInfo.season === 'Outono' || seasonInfo.season === 'Verão') addSpeciesAdj(22);
                    }
                    if (proc.category === 'PODA_DRASTICA' && (seasonInfo.season === 'Inverno')) {
                        addSpeciesAdj(-30); // Evitar corte pesado no frio para não estagnar gemas dormentes
                    }
                }
                if (popName.includes('pitanga') || sciName.includes('eugenia')) {
                    if (proc.category === 'PODA_RAMIFICACAO' && (moon.phaseGroup === 'CRESCENTE' || moon.phaseGroup === 'CHEIA')) {
                        addSpeciesAdj(20);
                    }
                }
                if (popName.includes('caliandra') || sciName.includes('calliandra')) {
                    if (proc.category === 'PINCAGEM' && seasonInfo.season === 'Verão') {
                        addSpeciesAdj(24); // Resposta explosiva a pinçagem contínua de ponteiras
                    }
                }
                if (popName.includes('piteco') || popName.includes('tataré') || sciName.includes('chloroleucon')) {
                    if (proc.category === 'PODA_RAMIFICACAO' || proc.category === 'ESTRUTURA') {
                        if (moon.phaseGroup === 'CRESCENTE' || moon.phaseGroup === 'MINGUANTE') addSpeciesAdj(20);
                    }
                }
                if (popName.includes('ipê') || sciName.includes('handroanthus')) {
                    if (proc.category === 'ESTRUTURA' && seasonInfo.season === 'Inverno') {
                        addSpeciesAdj(22); // Janela ideal pré-brotação de primavera
                    }
                }
                if (popName.includes('buxinho') || sciName.includes('buxus')) {
                    if (proc.category === 'PODA_RAMIFICACAO' && moon.phaseGroup === 'MINGUANTE') {
                        addSpeciesAdj(18); // Poda de contenção com mínima sangria
                    }
                }
                if (popName.includes('junípero') || popName.includes('pinheiro') || sciName.includes('juniperus')) {
                    if ((proc.id === 'PINCAGEM_PINUS_VELAS' || proc.id === 'DESPONTE_VELAS_PINUS') && (moon.phaseGroup === 'MINGUANTE' || moon.phaseGroup === 'NOVA')) {
                        addSpeciesAdj(22);
                    }
                    if (proc.category === 'MADEIRA_MORTA' && (moon.phaseGroup === 'NOVA' || moon.phaseGroup === 'MINGUANTE')) {
                        addSpeciesAdj(24); // Ideal para Jin e Shari
                    }
                }
                if (popName.includes('ficus') || popName.includes('figueira') || sciName.includes('ficus')) {
                    if (proc.category === 'DESFOLHA' && seasonInfo.season === 'Verão') {
                        addSpeciesAdj(25);
                    }
                }
                if (popName.includes('acerola') || sciName.includes('malpighia')) {
                    if (proc.id === 'ADUBACAO_FLORACAO' && (moon.phaseGroup === 'CRESCENTE' || moon.phaseGroup === 'CHEIA') && (seasonInfo.season === 'Primavera' || seasonInfo.season === 'Verão')) {
                        addSpeciesAdj(25); // Estímulo a floradas e frutificação sucessiva
                    }
                    if (proc.category === 'PINCAGEM' && seasonInfo.season === 'Verão') {
                        addSpeciesAdj(20); // Contenção de ramos ladrões e adensamento
                    }
                }
                if (popName.includes('amora') || sciName.includes('morus')) {
                    if ((proc.id === 'DESFOLHA_TOTAL' || proc.id === 'DESFOLHA_REDUCAO_VERAO') && seasonInfo.season === 'Verão' && (moon.phaseGroup === 'CRESCENTE' || moon.phaseGroup === 'CHEIA')) {
                        addSpeciesAdj(30); // Redução de folhas em até 70% e ramificação terciária vigorosa
                    }
                    if (proc.id === 'PODA_ESTRUTURAL_INVERNO' && seasonInfo.season === 'Inverno' && (moon.phaseGroup === 'NOVA' || moon.phaseGroup === 'MINGUANTE')) {
                        addSpeciesAdj(28); // Poda cirúrgica em dormência total
                    }
                }
                if (popName.includes('bougainvillea') || popName.includes('primavera') || sciName.includes('bougainvillea')) {
                    if (proc.category === 'PODA_DRASTICA' && (seasonInfo.season === 'Verão' || seasonInfo.season === 'Outono')) {
                        addSpeciesAdj(24); // Poda vigorosa pós-queda das brácteas florais
                    }
                    if (proc.id === 'LAVAGEM_RAIZES') {
                        addSpeciesAdj(-50); // Raízes frágeis: nunca lavar o torrão central de bougainvillea
                    }
                }
                if (popName.includes('érica') || popName.includes('cufea') || sciName.includes('cuphea')) {
                    if ((proc.id === 'PINCAGEM_APICAL' || proc.category === 'PODA_RAMIFICACAO') && (seasonInfo.season === 'Primavera' || seasonInfo.season === 'Verão')) {
                        addSpeciesAdj(26); // Refinamento de almofadas floridas com tesoura fina
                    }
                }
                if (popName.includes('fruta-dos-milagres') || sciName.includes('synsepalum')) {
                    if ((proc.category === 'TRANSPLANTE' || proc.category === 'RAIZES') && seasonInfo.season === 'Inverno') {
                        addSpeciesAdj(-40); // Sensível ao frio: transplantar apenas no calor com solo aquecido
                    }
                }
                if (popName.includes('acer') || popName.includes('bordo') || sciName.includes('acer')) {
                    if (proc.id === 'DESFOLHA_TOTAL' || proc.category === 'DESFOLHA') {
                        if (seasonInfo.season === 'Verão' && (moon.phaseGroup === 'CRESCENTE' || moon.phaseGroup === 'CHEIA')) {
                            addSpeciesAdj(26); // Desfolha de verão para redução foliar em Acer vigoroso
                        } else {
                            addSpeciesAdj(-30); // Evitar desfolha fora da janela de alto vigor estival
                        }
                    }
                    if (proc.id === 'PODA_ESTRUTURAL_INVERNO' && seasonInfo.season === 'Inverno') {
                        addSpeciesAdj(24); // Poda estrutural em dormência para evitar sangria de seiva
                    }
                }
                if (popName.includes('olmo') || popName.includes('ulmus') || sciName.includes('ulmus')) {
                    if ((proc.id === 'PINCAGEM_APICAL' || proc.category === 'PODA_RAMIFICACAO') && (seasonInfo.season === 'Primavera' || seasonInfo.season === 'Verão')) {
                        addSpeciesAdj(28); // Ramificação fina explosiva em Olmo com pinçagem a 2 pares de folhas
                    }
                }
                if (popName.includes('serissa') || sciName.includes('serissa')) {
                    if (proc.category === 'PODA_RAMIFICACAO' && moon.phaseGroup === 'MINGUANTE') {
                        addSpeciesAdj(22); // Poda de contenção pós-florada com cicatrização rápida
                    }
                    if (proc.id === 'LAVAGEM_RAIZES') {
                        addSpeciesAdj(-35); // Raízes finas e sensíveis a dessecação
                    }
                }
                if (popName.includes('resedá') || sciName.includes('lagerstroemia')) {
                    if (proc.category === 'PODA_DRASTICA' && (seasonInfo.season === 'Inverno' || seasonInfo.season === 'Primavera')) {
                        addSpeciesAdj(26); // Floração ocorre nos ramos novos: corte forte pré-primavera
                    }
                }
                if (popName.includes('romã') || sciName.includes('punica')) {
                    if (proc.id === 'ADUBACAO_FLORACAO' && (seasonInfo.season === 'Primavera' || seasonInfo.season === 'Verão')) {
                        addSpeciesAdj(26); // Estímulo a floradas vermelhas e frutificação persistente
                    }
                    if (proc.category === 'PODA_RAMIFICACAO' && seasonInfo.season === 'Outono') {
                        addSpeciesAdj(22); // Poda pós-frutificação com cicatrização eficiente
                    }
                }
                if (popName.includes('azaleia') || sciName.includes('rhododendron')) {
                    if (proc.category === 'PODA_DRASTICA' && seasonInfo.season === 'Primavera') {
                        addSpeciesAdj(28); // Janela cirúrgica imediata pós-queda das flores
                    }
                    if (proc.id === 'DESFOLHA_TOTAL') {
                        addSpeciesAdj(-50); // Azaleias nunca toleram desfolha total (risco de morte de galhos)
                    }
                }
                if (popName.includes('pau-ferro') || sciName.includes('libidibia') || popName.includes('guatambu')) {
                    if (proc.category === 'ESTRUTURA' && (moon.phaseGroup === 'CRESCENTE' || moon.phaseGroup === 'CHEIA')) {
                        addSpeciesAdj(20); // Madeira extremamente densa: aramação jovem e tensores de ancoragem
                    }
                    if (proc.category === 'MADEIRA_MORTA' && (moon.phaseGroup === 'NOVA' || moon.phaseGroup === 'MINGUANTE')) {
                        addSpeciesAdj(26); // Escultura de Shari e Jin em madeira nobre ultradensa
                    }
                }
                if (popName.includes('cereja') || sciName.includes('involucrata')) {
                    if (proc.category === 'PODA_RAMIFICACAO' && (seasonInfo.season === 'Primavera' || seasonInfo.season === 'Verão')) {
                        addSpeciesAdj(25); // Ramificação fina vigorosa pós-brotação em Cereja-do-Rio-Grande
                    }
                    if ((proc.category === 'TRANSPLANTE' || proc.category === 'RAIZES') && seasonInfo.season === 'Inverno') {
                        addSpeciesAdj(-35); // Sensível a frio radicular: transplantar apenas no calor úmido
                    }
                }
                if (popName.includes('jabuticaba') || sciName.includes('plinia')) {
                    if ((proc.category === 'TRANSPLANTE' || proc.category === 'RAIZES') && (moon.phaseGroup === 'MINGUANTE' || moon.phaseGroup === 'NOVA')) {
                        if (seasonInfo.season === 'Primavera' || seasonInfo.season === 'Verão') {
                            addSpeciesAdj(28); // Enraizamento rápido e vigoroso sob solo aquecido no Minguante
                        }
                    }
                    if (proc.id === 'PINCAGEM_APICAL' && (moon.phaseGroup === 'MINGUANTE')) {
                        addSpeciesAdj(22); // Contenção de entrenós longos mantendo copa globular densa
                    }
                }

                if (popName.includes('tamarindo') || sciName.includes('tamarindus')) {
                    if (proc.category === 'PINCAGEM' || proc.category === 'PODA_RAMIFICACAO') {
                        if (seasonInfo.season === 'Verão' || seasonInfo.season === 'Primavera') addSpeciesAdj(22);
                    }
                    if ((proc.category === 'TRANSPLANTE' || proc.category === 'RAIZES') && seasonInfo.season === 'Inverno') {
                        addSpeciesAdj(-40); // Sensível ao frio radicular
                    }
                }
                if (popName.includes('duranta') || popName.includes('ixora')) {
                    if ((proc.id === 'PINCAGEM_APICAL' || proc.category === 'PODA_RAMIFICACAO') && (seasonInfo.season === 'Primavera' || seasonInfo.season === 'Verão')) {
                        addSpeciesAdj(22);
                    }
                }
                if (popName.includes('limão') || popName.includes('mexerica') || sciName.includes('citrus')) {
                    if (proc.id === 'ADUBACAO_FLORACAO' && (seasonInfo.season === 'Primavera' || seasonInfo.season === 'Outono')) {
                        addSpeciesAdj(22);
                    }
                }
                if (popName.includes('rosa-do-deserto') || popName.includes('rainha-do-abismo') || sciName.includes('adenium') || sciName.includes('sinningia')) {
                    if ((proc.category === 'TRANSPLANTE' || proc.category === 'RAIZES') && seasonInfo.season === 'Inverno') {
                        addSpeciesAdj(-45); // Caudex/tubérculo em dormência invernal: risco elevado de podridão
                    }
                    if (proc.category === 'NUTRICAO' && seasonInfo.season === 'Inverno') {
                        addSpeciesAdj(-40); // Suspender adubação na dormência
                    }
                }
                if (popName.includes('premna') || sciName.includes('premna')) {
                    if (proc.category === 'DESFOLHA' && seasonInfo.season === 'Verão' && (moon.phaseGroup === 'CRESCENTE' || moon.phaseGroup === 'CHEIA')) {
                        addSpeciesAdj(30); // Redução drástica foliar para escala Shohin (<1 cm) e ramificação explosiva
                    }
                    if ((proc.category === 'TRANSPLANTE' || proc.category === 'RAIZES' || proc.category === 'DESFOLHA') && seasonInfo.season === 'Inverno') {
                        addSpeciesAdj(-42); // Espécie termófila: evitar intervenção severa na dormência fria
                    }
                }
                if (popName.includes('ligustrum') || popName.includes('alfeneiro') || sciName.includes('ligustrum')) {
                    if ((proc.id === 'PINCAGEM_APICAL' || proc.category === 'PODA_RAMIFICACAO') && (seasonInfo.season === 'Primavera' || seasonInfo.season === 'Verão')) {
                        addSpeciesAdj(28); // Resposta imediata ao clip-and-grow com brotação traseira abundante
                    }
                    if (proc.category === 'ESTAQUIA' && (seasonInfo.season === 'Primavera' || seasonInfo.season === 'Verão')) {
                        addSpeciesAdj(24);
                    }
                }
                if (popName.includes('pithecellobium') || popName.includes('ingá-doce') || sciName.includes('pithecellobium')) {
                    if ((proc.category === 'PODA_DRASTICA' || proc.category === 'PODA_RAMIFICACAO') && (seasonInfo.season === 'Primavera' || seasonInfo.season === 'Verão')) {
                        addSpeciesAdj(26); // Calogênese rápida e vigorosa em calor pleno
                    }
                    if ((proc.category === 'TRANSPLANTE' || proc.category === 'RAIZES') && seasonInfo.season === 'Inverno') {
                        addSpeciesAdj(-40);
                    }
                }
                if (popName.includes('wrightia') || popName.includes('pemphis') || sciName.includes('wrightia') || sciName.includes('pemphis')) {
                    if ((proc.category === 'TRANSPLANTE' || proc.category === 'RAIZES') && seasonInfo.season !== 'Verão') {
                        addSpeciesAdj(-38); // Exigem auge térmico de verão (>25°C) para intervenção radicular segura
                    }
                }
                if (popName.includes('portulacaria') || popName.includes('jade') || sciName.includes('portulacaria')) {
                    if (proc.id === 'LAVAGEM_RAIZES' || proc.category === 'DESFOLHA') {
                        addSpeciesAdj(-50); // Suculenta lenhosa: jamais lavar raízes para plantio úmido nem desfolhar
                    }
                    if (proc.category === 'ESTAQUIA' && (seasonInfo.season === 'Primavera' || seasonInfo.season === 'Verão')) {
                        addSpeciesAdj(26);
                    }
                }
                if (popName.includes('zelkova') || popName.includes('guajuvira') || sciName.includes('zelkova') || sciName.includes('cordia')) {
                    if ((proc.category === 'PODA_RAMIFICACAO' || proc.category === 'DESFOLHA') && (seasonInfo.season === 'Primavera' || seasonInfo.season === 'Verão')) {
                        addSpeciesAdj(26); // Refinamento capilar de copa e miniaturização foliar
                    }
                }
                if (popName.includes('oliveira') || popName.includes('acebuche') || sciName.includes('olea')) {
                    if ((proc.category === 'MADEIRA_MORTA' || proc.category === 'ESTRUTURA') && (moon.phaseGroup === 'MINGUANTE' || moon.phaseGroup === 'NOVA')) {
                        addSpeciesAdj(25); // Lenho densíssimo ideal para escultura mediterrânea de Shari e Jin
                    }
                }
                if (popName.includes('hinoki') || sciName.includes('chamaecyparis')) {
                    if (proc.category === 'PODA_DRASTICA' || proc.category === 'DESFOLHA') {
                        addSpeciesAdj(-50); // Hinoki não rebrota em madeira nua desprovida de folhagem ativa
                    }
                }

                // Cruzamento dinâmico com o Guia Botânico de 72 Espécies (SPECIES_GUIDE_DB)
                if (guideEntry) {
                    const prGuideLow = String(guideEntry.pruningGuide || '').toLowerCase();
                    const sensLow = String(guideEntry.sensitivities || '').toLowerCase();
                    if ((proc.id === 'DESFOLHA_TOTAL' || proc.id === 'DESFOLHA_REDUCAO_VERAO') &&
                        (prGuideLow.includes('nunca aplicar desfolha') || prGuideLow.includes('jamais aplicar desfolha') || prGuideLow.includes('não tolera desfolha') || prGuideLow.includes('nunca desfolhar'))) {
                        addSpeciesAdj(-45);
                    }
                    if ((proc.category === 'TRANSPLANTE' || proc.category === 'RAIZES') && seasonInfo.season === 'Inverno' &&
                        (sensLow.includes('sensível a frio') || sensLow.includes('sensível ao frio') || sensLow.includes('geadas') || String(guideEntry.repotSeason || '').toLowerCase().includes('nunca transplantar no inverno'))) {
                        addSpeciesAdj(-35);
                    }
                    if ((proc.category === 'TRANSPLANTE' || proc.category === 'RAIZES') && seasonInfo.season === 'Verão' &&
                        (popName.includes('acer') || popName.includes('bordo') || popName.includes('junípero') || popName.includes('pinheiro') || popName.includes('buxinho') || sciName.includes('acer') || sciName.includes('juniperus') || sciName.includes('pinus'))) {
                        addSpeciesAdj(-35); // Proteção de temperadas/coníferas contra estresse térmico radicular no pico do verão
                    }
                    if (proc.category === 'TRANSPLANTE' || proc.category === 'RAIZES') {
                        const inRepotWin = isMonthInRepotRangeText(guideEntry.repotSeason, targetMonthIdx);
                        if (inRepotWin === true) addSpeciesAdj(14);
                        else if (inRepotWin === false) addSpeciesAdj(-22);
                    }
                }

                if (proc.category === 'ESTRUTURA' && plant.lastStyling) {
                    const rawStyleDiff = daysBetweenISO(plant.lastStyling, targetISO);
                    const daysSinceStyle = rawStyleDiff !== null ? Math.max(0, rawStyleDiff) : 0;
                    if (daysSinceStyle > 120) { score += 10; historyDelta += 10; }
                }

                if (proc.category === 'PODA_RAMIFICACAO' && plant.stage === 'Bonsai') {
                    score += 8;
                    stageDelta += 8;
                }

                if ((proc.category === 'TRANSPLANTE' || proc.category === 'RAIZES') && isRepotOverdueAtTarget) {
                    if (moon.phaseGroup === 'MINGUANTE' || moon.phaseGroup === 'NOVA') {
                        score += 35;
                        historyDelta += 35;
                    }
                }

                if (proc.id === 'DESARAME_SEGURANCA') {
                    const styleDiffDays = plant.lastStyling ? daysBetweenISO(plant.lastStyling, targetISO) : null;
                    const fastGrower = popName.includes('ficus') || popName.includes('jabuticaba') || popName.includes('amora') || popName.includes('acerola') || popName.includes('premna') || popName.includes('ingá') || popName.includes('primavera');
                    const growthWireRisk = fastGrower && (seasonInfo.season === 'Primavera' || seasonInfo.season === 'Verão') && styleDiffDays !== null && styleDiffDays >= 45 && styleDiffDays <= 140;
                    if (wiringDiffAtTarget !== null && wiringDiffAtTarget <= 7) {
                        score += 42;
                        historyDelta += 42;
                    } else if (growthWireRisk) {
                        score += 36;
                        historyDelta += 36;
                    } else {
                        score -= 45; // Só recomendar desaramamento preventivo quando houver arame próximo do prazo
                        historyDelta -= 45;
                    }
                } else if (proc.id === 'ARAMACAO_ESTRUTURAL') {
                    if (wiringDiffAtTarget !== null && wiringDiffAtTarget <= 0) {
                        score -= 45; // Arame vencido: desarame prioritário antes de qualquer nova aramação
                        historyDelta -= 45;
                    } else if (wiringDiffAtTarget !== null && wiringDiffAtTarget <= 7) {
                        score -= 25; // Priorizar desarame antes de rearamar
                        historyDelta -= 25;
                    }
                }

                // 6. Ajuste Microclimático por Tipo de Vaso & Substrato
                const potLow = String(plant.pot || '').toLowerCase();
                const subLow = String(plant.substrate || '').toLowerCase();
                const isTrainingPot = potLow.includes('treino') || potLow.includes('escorredor') || potLow.includes('plást') || potLow.includes('plast');
                const isSlabOrShallow = potLow.includes('laje') || potLow.includes('rocha');
                const isHighDrainMineral = subLow.includes('caqueira') || subLow.includes('pedrisco') || subLow.includes('púmice') || subLow.includes('pumice') || subLow.includes('akadama');
                const isHeavyOrganic = subLow.includes('terra') || subLow.includes('húmus') || subLow.includes('humus') || subLow.includes('barro');
                if (isTrainingPot && (seasonInfo.season === 'Primavera' || seasonInfo.season === 'Verão')) {
                    if (proc.category === 'PODA_RAMIFICACAO' || proc.category === 'PINCAGEM' || proc.category === 'NUTRICAO') {
                        score += 10;
                        potDelta += 10;
                    }
                } else if (isSlabOrShallow && seasonInfo.season === 'Verão') {
                    if (proc.category === 'TRANSPLANTE' || proc.category === 'RAIZES') {
                        score -= 22;
                        potDelta -= 22;
                    } else if (proc.id === 'ADUBACAO_FOLIAR_MICROS') {
                        score += 10;
                        potDelta += 10;
                    }
                }
                if (isHighDrainMineral && proc.category === 'NUTRICAO' && (seasonInfo.season === 'Primavera' || seasonInfo.season === 'Verão')) {
                    score += 6;
                    potDelta += 6;
                } else if (isHeavyOrganic && seasonInfo.season === 'Verão' && (proc.category === 'TRANSPLANTE' || proc.category === 'FITOSSANIDADE')) {
                    score += 8;
                    potDelta += 8;
                }

                // 7. Sinergia com Agenda Fitotécnica da Planta (Intervenção Agendada próxima da data-alvo)
                let scheduleDelta = 0;
                let scheduledMatchNote = '';
                if (plant.nextInterventionDate && /^\d{4}-\d{2}-\d{2}$/.test(plant.nextInterventionDate)) {
                    const schedDiff = daysBetweenISO(targetISO, plant.nextInterventionDate);
                    const schedTypeLow = String(plant.nextInterventionType || '').toLowerCase();
                    const matchesSchedule = (
                        (proc.category === 'NUTRICAO' && schedTypeLow.includes('adub')) ||
                        ((proc.category === 'TRANSPLANTE' || proc.category === 'RAIZES') && (schedTypeLow.includes('transpl') || schedTypeLow.includes('raiz'))) ||
                        (proc.category === 'DESFOLHA' && schedTypeLow.includes('desfolh')) ||
                        (proc.category === 'PINCAGEM' && (schedTypeLow.includes('pinç') || schedTypeLow.includes('pinc'))) ||
                        ((proc.category === 'PODA_RAMIFICACAO' || proc.category === 'PODA_DRASTICA') && (schedTypeLow.includes('poda') || schedTypeLow.includes('brot') || schedTypeLow.includes('ladro') || schedTypeLow.includes('ladrõ'))) ||
                        ((proc.category === 'ESTRUTURA' || proc.category === 'MADEIRA_MORTA') && (schedTypeLow.includes('aram') || schedTypeLow.includes('jin') || schedTypeLow.includes('shari')))
                    );
                    if (matchesSchedule && schedDiff !== null && schedDiff <= 5) {
                        scheduleDelta = 12;
                        score += scheduleDelta;
                        scheduledMatchNote = ` • [Agendado p/ ${C.formatDateBR(plant.nextInterventionDate)}]`;
                    }
                }

                const finalScore = Math.max(15, Math.min(98, score));

                if (finalScore >= 70) {
                    let pruneContext = daysSinceLastPrune < 999
                        ? ` • Última poda há ${daysSinceLastPrune}d${daysSinceLastDrastic < 60 ? ` (Pós-Poda Drástica há ${daysSinceLastDrastic}d <60d)` : ''}.`
                        : ' • Sem podas recentes na copa.';
                    let repotContext = isRepotOverdueAtTarget
                        ? ' • [Transplante Atrasado: Janela Ideal]'
                        : (isRecentlyRepotted ? ` • [Pós-Transplante ${daysSinceLastRepot}d: raízes em ancoragem]` : '');
                    let moonShiftNote = moon.daysToNextPhase <= 1.5
                        ? ` • [Transição Lunar em ${moon.daysToNextPhase}d → ${moon.nextPhaseName}]`
                        : '';

                    // Alerta Astrobotânico de Sangria Vascular, Queimadura Solar e Duplo Estresse
                    let sapBleedWarning = null;
                    const isLactescentOrHighVascular = popName.includes('ficus') || popName.includes('figueira') || popName.includes('acer') || popName.includes('serissa') || popName.includes('amora') || popName.includes('primavera');
                    if (isLactescentOrHighVascular && (moon.phaseGroup === 'CHEIA' || moon.phaseGroup === 'CRESCENTE') && (proc.category === 'PODA_DRASTICA' || proc.category === 'DESFOLHA' || proc.category === 'ESTRUTURA')) {
                        sapBleedWarning = `Alerta Fitotécnico de Sangria: Espécie com pressão vascular elevada sob turgor de ${moon.phaseName}. Selar cortes imediatamente com pasta cicatrizante cúprica para impedir dessecação cambial retrógrada.`;
                    }
                    let sunburnWarning = null;
                    if (proc.category === 'DESFOLHA' && seasonInfo.season === 'Verão') {
                        sunburnWarning = 'Proteção UV Pós-Desfolha: manter sob sombrite 50% por 10–14 dias até a abertura das gemas internas para evitar escaldadura da casca.';
                    }
                    let physiologicalLockWarning = null;
                    if (hasDoubleShockRisk) {
                        physiologicalLockWarning = `Trava de Duplo Choque: poda drástica há ${daysSinceLastDrastic}d + transplante recente (${daysSinceLastRepot}d). Priorizar apenas hidratação e recuperação foliar.`;
                    } else if (hasYamadoriConsolidationLock) {
                        physiologicalLockWarning = `Yamadori em Consolidação (${daysSinceLastRepot}d pós-coleta/transplante < 180d): preservar área foliar para enraizamento antes de poda drástica ou desfolha.`;
                    }
                    let wiringTensionWarning = null;
                    if (wiringDiffAtTarget !== null && wiringDiffAtTarget <= 10 && proc.id !== 'DESARAME_SEGURANCA') {
                        wiringTensionWarning = wiringDiffAtTarget <= 0
                            ? `Alerta de Arame Vencido (${Math.abs(wiringDiffAtTarget)}d): inspecionar urgência de desarame para evitar cicatriz permanente na casca.`
                            : `Janela de Desarame Próxima (${wiringDiffAtTarget}d): monitorar espessamento cambial sob o arame.`;
                    }
                    let floweringWarning = null;
                    const isFloweringOrFruiting = popName.includes('azaleia') || popName.includes('acerola') || popName.includes('romã') || popName.includes('jabuticaba') || popName.includes('pitanga') || popName.includes('cereja') || popName.includes('primavera') || popName.includes('bougainvillea') || popName.includes('limão') || popName.includes('mexerica') || popName.includes('érica') || popName.includes('amora');
                    if (isFloweringOrFruiting && (seasonInfo.season === 'Primavera' || seasonInfo.season === 'Verão') && (proc.category === 'PODA_DRASTICA' || proc.category === 'DESFOLHA')) {
                        floweringWarning = `Ciclo Reprodutivo Ativo (${seasonInfo.season}): Espécie florífera/frutífera — preservar botões florais ou frutos em formação antes de corte drástico ou desfolha.`;
                    }

                    const isTripleConfluence = moonDelta >= 20 && seasonDelta >= 20 && speciesDelta >= 15;
                    let guideTip = null;
                    if (guideEntry) {
                        if ((proc.category === 'TRANSPLANTE' || proc.category === 'RAIZES') && guideEntry.repotSeason) {
                            guideTip = `Janela Botânica de Transplante: ${guideEntry.repotSeason}`;
                        } else if ((proc.category === 'ESTRUTURA' || proc.id === 'ARAMACAO_ESTRUTURAL') && guideEntry.wiringGuide) {
                            guideTip = guideEntry.wiringGuide;
                        } else if (guideEntry.pruningGuide) {
                            guideTip = guideEntry.pruningGuide;
                        }
                    }

                    results.push({
                        score: finalScore,
                        isTripleConfluence,
                        guideTip,
                        scoreBreakdown: {
                            moon: moonDelta,
                            season: seasonDelta,
                            stage: stageDelta,
                            species: speciesDelta,
                            history: historyDelta,
                            pot: potDelta,
                            schedule: scheduleDelta
                        },
                        procedure: proc,
                        plant,
                        metrics: m,
                        moon,
                        seasonInfo,
                        sapBleedWarning,
                        sunburnWarning,
                        physiologicalLockWarning,
                        wiringTensionWarning,
                        floweringWarning,
                        physiologyMeta: {
                            daysSinceLastPrune: daysSinceLastPrune < 999 ? daysSinceLastPrune : null,
                            daysSinceLastDrastic: daysSinceLastDrastic < 999 ? daysSinceLastDrastic : null,
                            daysSinceLastRepot,
                            wiringDiffAtTarget
                        },
                        whyNow: `${moon.phaseName} (${moon.illumination}% iluminada • ${moon.phaseGroup}) + ${seasonInfo.season}: ${proc.biologicalNote}${pruneContext}${repotContext}${scheduledMatchNote}${moonShiftNote}`
                    });
                }
            });
        });

        results.sort((a, b) => b.score - a.score);
        return results;
    }

    function findNextIdealWindows(plantId, categoryFilter = 'ALL', startISO = null, horizonDays = 30) {
        const C = global.VaultCore;
        const baseISO = startISO || C.todayISO();
        const targetPlants = plantId && plantId !== 'ALL' ? plants.filter(p => p.id === plantId) : plants;
        if (targetPlants.length === 0) return [];
        const matchesCat = (cat) => {
            if (categoryFilter === 'ALL') return true;
            if (categoryFilter === 'PODA_RAMIFICACAO') return cat === 'PODA_RAMIFICACAO' || cat === 'PINCAGEM';
            if (categoryFilter === 'ESTRUTURA') return cat === 'ESTRUTURA' || cat === 'MADEIRA_MORTA';
            if (categoryFilter === 'FITOSSANIDADE') return cat === 'FITOSSANIDADE' || cat === 'FITOSSANITARIO';
            return cat === categoryFilter;
        };
        const found = [];
        for (let offset = 1; offset <= horizonDays; offset++) {
            const dISO = C.addDaysISO(baseISO, offset);
            const dt = new Date(dISO + 'T12:00:00');
            const evals = evaluateIdealProcedures(targetPlants, dt).filter(r => matchesCat(r.procedure.category) && r.score >= 82);
            if (evals.length > 0) {
                const top = evals[0];
                if (!found.some(f => f.moonGroup === top.moon.phaseGroup && f.procTitle === top.procedure.title)) {
                    found.push({
                        dateISO: dISO,
                        offset,
                        score: top.score,
                        moonGroup: top.moon.phaseGroup,
                        moonName: top.moon.phaseName,
                        procTitle: top.procedure.title,
                        plantName: top.plant.popularName,
                        plantId: top.plant.id
                    });
                }
                if (found.length >= 3) break;
            }
        }
        return found;
    }

    // =========================================================================
    // 3. MODELO DE DADOS & PERSISTÊNCIA
    // =========================================================================
    // 3. INICIALIZADOR DAS 23 ESPÉCIES DO ACERVO PESSOAL
    // =========================================================================
    function createInitialPlants() {
        const C = global.VaultCore;
        const t = C.todayISO();
        return [
            {
                id: 'B-001',
                popularName: 'Acerola',
                scientificName: 'Malpighia emarginata',
                bench: 'Bancada Frutíferas',
                stage: 'Bonsai',
                pot: 'Cerâmica',
                substrate: '50% Caqueira / 30% Casca Pinus / 20% Pedrisco',
                lastFertilization: C.addDaysISO(t, -20),
                fertCycleDays: 30,
                lastRepot: C.addMonthsISO(t, -14),
                repotCycleMonths: 24,
                lastStyling: C.addDaysISO(t, -45),
                wiringDueDate: '',
                nextInterventionDate: C.addDaysISO(t, 10),
                nextInterventionType: 'Poda de contenção de brotos longos e adubação rica em P/K',
                notes: 'Excelente resposta à poda. Manter sol pleno para estimular botões florais e frutificação.',
                logs: [
                    { date: C.addDaysISO(t, -20), type: 'Adubação (+30d)', detail: 'Bokashi + Farinha de ossos' },
                    { date: C.addDaysISO(t, -45), type: 'Poda de Manutenção / Pinçagem', detail: 'Condução de patamares secundários' }
                ]
            },
            {
                id: 'B-002',
                popularName: 'Amora (Amoreira-preta)',
                scientificName: 'Morus nigra',
                bench: 'Bancada Sol Pleno A',
                stage: 'Pré-bonsai',
                pot: 'Treino',
                substrate: '50% Caqueira / 30% Casca Pinus / 20% Pedrisco',
                lastFertilization: C.addDaysISO(t, -15),
                fertCycleDays: 30,
                lastRepot: C.addMonthsISO(t, -8),
                repotCycleMonths: 12,
                lastStyling: C.addDaysISO(t, -30),
                wiringDueDate: '',
                nextInterventionDate: C.addDaysISO(t, 5),
                nextInterventionType: 'Pinçagem apical para redução do limbo foliar',
                notes: 'Crescimento explosivo. Exige rega constante e desfolha seletiva no verão para diminuir folhas.',
                logs: [
                    { date: C.addDaysISO(t, -15), type: 'Adubação (+30d)', detail: 'Adubo orgânico completo NPK' }
                ]
            },
            {
                id: 'B-003',
                popularName: 'Buxinho',
                scientificName: 'Buxus sempervirens',
                bench: 'Bancada Meia-Sombra',
                stage: 'Bonsai',
                pot: 'Cerâmica',
                substrate: '40% Caqueira / 30% Cacos Cerâmicos / 30% Terra Vegetal',
                lastFertilization: C.addDaysISO(t, -40),
                fertCycleDays: 45,
                lastRepot: C.addMonthsISO(t, -22),
                repotCycleMonths: 36,
                lastStyling: C.addDaysISO(t, -60),
                wiringDueDate: '',
                nextInterventionDate: C.addDaysISO(t, 14),
                nextInterventionType: 'Poda de detalhamento de copas densas com tesoura fina',
                notes: 'Madeira densa e crescimento lento; não desfolhar totalmente. Aramação cuidadosa com proteção.',
                logs: [
                    { date: C.addDaysISO(t, -40), type: 'Adubação (+45d)', detail: 'Torta de mamona e cinzas' }
                ]
            },
            {
                id: 'B-004',
                popularName: 'Caliandra-rosa (Esponjinha)',
                scientificName: 'Calliandra brevipes',
                bench: 'Bancada Sol Pleno A',
                stage: 'Bonsai',
                pot: 'Cerâmica',
                substrate: '60% Caqueira / 30% Casca Pinus / 10% Pedrisco',
                lastFertilization: C.addDaysISO(t, -12),
                fertCycleDays: 30,
                lastRepot: C.addMonthsISO(t, -18),
                repotCycleMonths: 24,
                lastStyling: C.addDaysISO(t, -40),
                wiringDueDate: '',
                nextInterventionDate: C.addDaysISO(t, 7),
                nextInterventionType: 'Pinçagem de ramificação fina e reforço de adubação orgânica',
                notes: 'Floração em pompons róseos. Ramos secam se podados sem gema ativa; aramar só brotos verdes.',
                logs: [
                    { date: C.addDaysISO(t, -12), type: 'Adubação (+30d)', detail: 'Osmocote 15-09-12 + Bokashi' }
                ]
            },
            {
                id: 'B-005',
                popularName: 'Caliandra-vermelha',
                scientificName: 'Calliandra tweedii',
                bench: 'Bancada Sol Pleno A',
                stage: 'Bonsai',
                pot: 'Cerâmica',
                substrate: '60% Caqueira / 30% Casca Pinus / 10% Pedrisco',
                lastFertilization: C.addDaysISO(t, -25),
                fertCycleDays: 30,
                lastRepot: C.addMonthsISO(t, -16),
                repotCycleMonths: 24,
                lastStyling: C.addDaysISO(t, -50),
                wiringDueDate: '',
                nextInterventionDate: C.addDaysISO(t, 6),
                nextInterventionType: 'Limpeza de cálices florais secos e poda direcional',
                notes: 'Exige sol pleno constante para florescer. Folhas fecham à noite e sob frio/seca.',
                logs: [
                    { date: C.addDaysISO(t, -25), type: 'Adubação (+30d)', detail: 'Adubo orgânico líquido de floração' }
                ]
            },
            {
                id: 'B-006',
                popularName: 'Duranta (Pingo-de-ouro / Violeteira)',
                scientificName: 'Duranta erecta',
                bench: 'Bancada Sol Pleno B',
                stage: 'Pré-bonsai',
                pot: 'Treino',
                substrate: '50% Caqueira / 30% Casca Pinus / 20% Pedrisco',
                lastFertilization: C.addDaysISO(t, -10),
                fertCycleDays: 30,
                lastRepot: C.addMonthsISO(t, -10),
                repotCycleMonths: 18,
                lastStyling: C.addDaysISO(t, -35),
                wiringDueDate: '',
                nextInterventionDate: C.addDaysISO(t, 12),
                nextInterventionType: 'Poda de contenção de brotação vigorosa e remoção de espinhos axilares',
                notes: 'Espinhos nos ramos juvenis. Grande flexibilidade e velocidade para formar patamares.',
                logs: [
                    { date: C.addDaysISO(t, -10), type: 'Adubação (+30d)', detail: 'Torta de mamona + Bokashi' }
                ]
            },
            {
                id: 'B-007',
                popularName: 'Érica-falsa / Cufea (Flor rosa da foto)',
                scientificName: 'Cuphea gracilis',
                bench: 'Bancada Mame & Shohin',
                stage: 'Bonsai',
                pot: 'Cerâmica',
                substrate: '50% Caqueira / 30% Casca Pinus / 20% Pedrisco',
                lastFertilization: C.addDaysISO(t, -14),
                fertCycleDays: 30,
                lastRepot: C.addMonthsISO(t, -12),
                repotCycleMonths: 18,
                lastStyling: C.addDaysISO(t, -28),
                wiringDueDate: '',
                nextInterventionDate: C.addDaysISO(t, 4),
                nextInterventionType: 'Pinçagem fina de pontas floridas para manter copa compacta',
                notes: 'Floração rosa contínua o ano todo. Substrato úmido sem encharcar; porte Shohin gracioso.',
                logs: [
                    { date: C.addDaysISO(t, -14), type: 'Adubação (+30d)', detail: 'Biofertilizante foliar diluído' }
                ]
            },
            {
                id: 'B-008',
                popularName: 'Figueira-benjamim (Fícus)',
                scientificName: 'Ficus benjamina',
                bench: 'Bancada Sol Pleno B',
                stage: 'Bonsai',
                pot: 'Cerâmica',
                substrate: '50% Caqueira / 30% Casca Pinus / 20% Pedrisco',
                lastFertilization: C.addDaysISO(t, -18),
                fertCycleDays: 30,
                lastRepot: C.addMonthsISO(t, -14),
                repotCycleMonths: 24,
                lastStyling: C.addDaysISO(t, -70),
                wiringDueDate: '',
                nextInterventionDate: C.addDaysISO(t, 8),
                nextInterventionType: 'Desfolha parcial de verão e condução de raízes aéreas',
                notes: 'Látex abundante; vigor incrível no verão tropical. Excelente fusão de troncos e raízes sobre rocha.',
                logs: [
                    { date: C.addDaysISO(t, -18), type: 'Adubação (+30d)', detail: 'Osmocote 14-14-14' }
                ]
            },
            {
                id: 'B-009',
                popularName: 'Fruta-dos-milagres',
                scientificName: 'Synsepalum dulcificum',
                bench: 'Bancada Meia-Sombra',
                stage: 'Pré-bonsai',
                pot: 'Treino',
                substrate: '50% Terra Vegetal Ácida / 30% Caqueira / 20% Casca Pinus',
                lastFertilization: C.addDaysISO(t, -35),
                fertCycleDays: 45,
                lastRepot: C.addMonthsISO(t, -20),
                repotCycleMonths: 36,
                lastStyling: C.addDaysISO(t, -80),
                wiringDueDate: '',
                nextInterventionDate: C.addDaysISO(t, 15),
                nextInterventionType: 'Aplicação de quelato de ferro e checagem de pH do substrato',
                notes: 'Exige pH ácido (4.5 a 5.8). Regar apenas com água desclorada; folhas sensíveis a calcário.',
                logs: [
                    { date: C.addDaysISO(t, -35), type: 'Adubação (+45d)', detail: 'Bokashi ácido + Quelato de Ferro' }
                ]
            },
            {
                id: 'B-010',
                popularName: 'Ixora (Mini-ixora)',
                scientificName: 'Ixora coccinea compacta',
                bench: 'Bancada Mame & Shohin',
                stage: 'Bonsai',
                pot: 'Cerâmica',
                substrate: '50% Caqueira / 30% Terra Vegetal / 20% Casca Pinus',
                lastFertilization: C.addDaysISO(t, -22),
                fertCycleDays: 30,
                lastRepot: C.addMonthsISO(t, -15),
                repotCycleMonths: 24,
                lastStyling: C.addDaysISO(t, -45),
                wiringDueDate: '',
                nextInterventionDate: C.addDaysISO(t, 9),
                nextInterventionType: 'Poda de limpeza de inflorescências exauridas e adubação P',
                notes: 'Flores em buquê denso. Proteger de ventos frios abaixo de 12°C no inverno.',
                logs: [
                    { date: C.addDaysISO(t, -22), type: 'Adubação (+30d)', detail: 'Adubo orgânico de floração rico em fósforo' }
                ]
            },
            {
                id: 'B-011',
                popularName: 'Jabuticaba (Sabará / Híbrida)',
                scientificName: 'Plinia cauliflora',
                bench: 'Bancada Frutíferas',
                stage: 'Bonsai',
                pot: 'Cerâmica',
                substrate: '60% Caqueira / 30% Casca Pinus / 10% Pedrisco',
                lastFertilization: C.addDaysISO(t, -36),
                fertCycleDays: 30,
                lastRepot: C.addMonthsISO(t, -18),
                repotCycleMonths: 24,
                lastStyling: C.addDaysISO(t, -75),
                wiringDueDate: '',
                nextInterventionDate: C.addDaysISO(t, 4),
                nextInterventionType: 'Poda de ladrões internos + Bokashi reforçado',
                notes: 'Tronco descascando uniforme com belo aspecto marmorizado; manter alta hidratação no verão.',
                logs: [
                    { date: C.addDaysISO(t, -36), type: 'Adubação (+30d)', detail: 'Osmocote 15-09-12 + Torta de mamona' },
                    { date: C.addDaysISO(t, -75), type: 'Poda de Manutenção / Pinçagem', detail: 'Seleção de patamares secundários' }
                ]
            },
            {
                id: 'B-012',
                popularName: 'Junípero Jacaré',
                scientificName: 'Juniperus horizontalis',
                bench: 'Bancada Coníferas',
                stage: 'Bonsai',
                pot: 'Cerâmica',
                substrate: '50% Akadama / 30% Púmice / 20% Rocha Vulcânica',
                lastFertilization: C.addDaysISO(t, -48),
                fertCycleDays: 45,
                lastRepot: C.addMonthsISO(t, -26),
                repotCycleMonths: 36,
                lastStyling: C.addDaysISO(t, -60),
                wiringDueDate: C.addDaysISO(t, 20),
                nextInterventionDate: C.addDaysISO(t, 11),
                nextInterventionType: 'Pinçagem de escamas com ponta dos dedos e revisão de tensores',
                notes: 'Estilo Han-Kengai (semi-cascata). Shari natural na curva principal tratado com calda sulfocálcica.',
                logs: [
                    { date: C.addDaysISO(t, -48), type: 'Adubação (+45d)', detail: 'Bokashi em sachês' },
                    { date: C.addDaysISO(t, -60), type: 'Aramação', detail: 'Aramação de galho cascata com cobre 2.0mm' }
                ]
            },
            {
                id: 'B-013',
                popularName: 'Limão-cravo (Limão-rosa)',
                scientificName: 'Citrus × limonia',
                bench: 'Bancada Frutíferas',
                stage: 'Pré-bonsai',
                pot: 'Treino',
                substrate: '50% Caqueira / 30% Casca Pinus / 20% Pedrisco',
                lastFertilization: C.addDaysISO(t, -16),
                fertCycleDays: 30,
                lastRepot: C.addMonthsISO(t, -11),
                repotCycleMonths: 24,
                lastStyling: C.addDaysISO(t, -40),
                wiringDueDate: '',
                nextInterventionDate: C.addDaysISO(t, 13),
                nextInterventionType: 'Raleio de frutos para poupar reservas e adubação com micronutrientes',
                notes: 'Frutos perfumados. Vigiar cochonilhas de carapaça; aplicar calda de óleo de neem.',
                logs: [
                    { date: C.addDaysISO(t, -16), type: 'Adubação (+30d)', detail: 'Adubo cítrico específico' }
                ]
            },
            {
                id: 'B-014',
                popularName: 'Mexerica Ponkan',
                scientificName: 'Citrus reticulata',
                bench: 'Bancada Frutíferas',
                stage: 'Bonsai',
                pot: 'Cerâmica',
                substrate: '50% Caqueira / 30% Casca Pinus / 20% Pedrisco',
                lastFertilization: C.addDaysISO(t, -24),
                fertCycleDays: 30,
                lastRepot: C.addMonthsISO(t, -19),
                repotCycleMonths: 24,
                lastStyling: C.addDaysISO(t, -55),
                wiringDueDate: '',
                nextInterventionDate: C.addDaysISO(t, 8),
                nextInterventionType: 'Pinçagem de brotos novos e adubação orgânica de outono/inverno',
                notes: 'Aroma cítrico intenso. Condução em estilo ereto informal (Moyogi) com copa cônica.',
                logs: [
                    { date: C.addDaysISO(t, -24), type: 'Adubação (+30d)', detail: 'Torta de mamona + Cinzas ricas em potássio' }
                ]
            },
            {
                id: 'B-015',
                popularName: 'Pau-ferro (Jucá)',
                scientificName: 'Libidibia ferrea',
                bench: 'Bancada Nativas Sol Pleno',
                stage: 'Bonsai',
                pot: 'Cerâmica',
                substrate: '50% Caqueira / 30% Casca Pinus / 20% Pedrisco',
                lastFertilization: C.addDaysISO(t, -26),
                fertCycleDays: 30,
                lastRepot: C.addMonthsISO(t, -17),
                repotCycleMonths: 24,
                lastStyling: C.addDaysISO(t, -85),
                wiringDueDate: '',
                nextInterventionDate: C.addDaysISO(t, 6),
                nextInterventionType: 'Poda de ramificação fina e inspeção de marcas de arame',
                notes: 'Casca descamante marmorizada verde e cinza espetacular. Folíolos fecham ao entardecer.',
                logs: [
                    { date: C.addDaysISO(t, -26), type: 'Adubação (+30d)', detail: 'Bokashi + Silicato' }
                ]
            },
            {
                id: 'B-016',
                popularName: 'Pitanga',
                scientificName: 'Eugenia uniflora',
                bench: 'Bancada Frutíferas',
                stage: 'Bonsai',
                pot: 'Cerâmica',
                substrate: '50% Caqueira / 30% Casca Pinus / 20% Pedrisco',
                lastFertilization: C.addDaysISO(t, -18),
                fertCycleDays: 30,
                lastRepot: C.addMonthsISO(t, -10),
                repotCycleMonths: 18,
                lastStyling: C.addDaysISO(t, -90),
                wiringDueDate: '',
                nextInterventionDate: C.addDaysISO(t, 16),
                nextInterventionType: 'Pinçagem de brotações avermelhadas e reforço de rega',
                notes: 'Tronco canelado com belo nebari de 12 cm. Brotações novas nascem em tom rubro intenso.',
                logs: [
                    { date: C.addDaysISO(t, -18), type: 'Adubação (+30d)', detail: 'Adubação orgânica equilibrada' }
                ]
            },
            {
                id: 'B-017',
                popularName: 'Piteco / Tataré',
                scientificName: 'Chloroleucon tortum',
                bench: 'Bancada Nativas Sol Pleno',
                stage: 'Bonsai',
                pot: 'Cerâmica',
                substrate: '60% Caqueira / 30% Casca Pinus / 10% Pedrisco',
                lastFertilization: C.addDaysISO(t, -14),
                fertCycleDays: 30,
                lastRepot: C.addMonthsISO(t, -13),
                repotCycleMonths: 24,
                lastStyling: C.addDaysISO(t, -45),
                wiringDueDate: '',
                nextInterventionDate: C.addDaysISO(t, 5),
                nextInterventionType: 'Pinçagem frequente de brotos de crescimento rápido',
                notes: 'Madeira extremamente contorcida e casca lisa em tons claros. Cicatriza cortes com facilidade.',
                logs: [
                    { date: C.addDaysISO(t, -14), type: 'Adubação (+30d)', detail: 'Torta de mamona com farinha de ossos' }
                ]
            },
            {
                id: 'B-018',
                popularName: 'Piteco-cortiçoso (Jurema-branca)',
                scientificName: 'Chloroleucon mangense',
                bench: 'Bancada Nativas Sol Pleno',
                stage: 'Bonsai',
                pot: 'Cerâmica',
                substrate: '60% Caqueira / 30% Casca Pinus / 10% Pedrisco',
                lastFertilization: C.addDaysISO(t, -28),
                fertCycleDays: 30,
                lastRepot: C.addMonthsISO(t, -16),
                repotCycleMonths: 24,
                lastStyling: C.addDaysISO(t, -65),
                wiringDueDate: '',
                nextInterventionDate: C.addDaysISO(t, 7),
                nextInterventionType: 'Limpeza de poeira e líquens da casca cortiçosa e ajuste de tensores',
                notes: 'Casca suberosa (cortiça grossa) com fissuras profundas de árvore anciã. Altíssima rusticidade.',
                logs: [
                    { date: C.addDaysISO(t, -28), type: 'Adubação (+30d)', detail: 'Bokashi fermentado tradicional' }
                ]
            },
            {
                id: 'B-019',
                popularName: 'Primavera (Buganvília)',
                scientificName: 'Bougainvillea spectabilis',
                bench: 'Bancada Sol Pleno B',
                stage: 'Bonsai',
                pot: 'Cerâmica',
                substrate: '60% Caqueira / 30% Casca Pinus / 10% Pedrisco',
                lastFertilization: C.addDaysISO(t, -27),
                fertCycleDays: 30,
                lastRepot: C.addMonthsISO(t, -15),
                repotCycleMonths: 24,
                lastStyling: C.addDaysISO(t, -50),
                wiringDueDate: '',
                nextInterventionDate: C.addDaysISO(t, 3),
                nextInterventionType: 'Estresse hídrico leve e adubação rica em fósforo para florada',
                notes: 'Brácteas magenta intensas. Raízes frágeis como giz no transplante: nunca desmanchar o torrão à força.',
                logs: [
                    { date: C.addDaysISO(t, -27), type: 'Adubação (+30d)', detail: 'Adubo rico em fósforo e potássio' }
                ]
            },
            {
                id: 'B-020',
                popularName: 'Rainha-do-abismo ("Seeninja")',
                scientificName: 'Sinningia leucotricha',
                bench: 'Bancada Caudiciformes & Rocha',
                stage: 'Bonsai',
                pot: 'Laje',
                substrate: '60% Pedrisco / 20% Cacos Cerâmicos / 20% Terra Vegetal',
                lastFertilization: C.addDaysISO(t, -42),
                fertCycleDays: 45,
                lastRepot: C.addMonthsISO(t, -24),
                repotCycleMonths: 36,
                lastStyling: C.addDaysISO(t, -90),
                wiringDueDate: '',
                nextInterventionDate: C.addDaysISO(t, 18),
                nextInterventionType: 'Inspeção do tubérculo prateado e suspensão de regas no repouso',
                notes: 'Cáudice tuberoso lanoso prateado rupícola. Montado sobre placa de ardósia natural.',
                logs: [
                    { date: C.addDaysISO(t, -42), type: 'Adubação (+45d)', detail: 'Fertilizante diluído em 1/4 da dose' }
                ]
            },
            {
                id: 'B-021',
                popularName: 'Rosa-do-deserto',
                scientificName: 'Adenium obesum',
                bench: 'Bancada Caudiciformes & Rocha',
                stage: 'Bonsai',
                pot: 'Cerâmica',
                substrate: '60% Pedrisco / 20% Cacos Cerâmicos / 20% Terra Vegetal',
                lastFertilization: C.addDaysISO(t, -32),
                fertCycleDays: 45,
                lastRepot: C.addMonthsISO(t, -18),
                repotCycleMonths: 24,
                lastStyling: C.addDaysISO(t, -40),
                wiringDueDate: '',
                nextInterventionDate: C.addDaysISO(t, 12),
                nextInterventionType: 'Poda de ramificação apical dos galhos suculentos e selamento',
                notes: 'Cáudice basal escultural largo. Substrato de secagem ultra rápida; tolerância zero a encharcamento.',
                logs: [
                    { date: C.addDaysISO(t, -32), type: 'Adubação (+45d)', detail: 'Osmocote para cactos e suculentas' }
                ]
            },
            {
                id: 'B-022',
                popularName: 'Serissa variegata (Árvore-das-mil-estrelas)',
                scientificName: 'Serissa japonica \'Variegata\'',
                bench: 'Bancada Mame & Shohin',
                stage: 'Bonsai',
                pot: 'Cerâmica',
                substrate: '50% Caqueira / 30% Casca Pinus / 20% Pedrisco',
                lastFertilization: C.addDaysISO(t, -17),
                fertCycleDays: 30,
                lastRepot: C.addMonthsISO(t, -11),
                repotCycleMonths: 18,
                lastStyling: C.addDaysISO(t, -30),
                wiringDueDate: '',
                nextInterventionDate: C.addDaysISO(t, 5),
                nextInterventionType: 'Pinçagem contínua para preservar padrão variegata e folhagem densa',
                notes: 'Flores brancas estreladas delicadas. Manter em local fixo sem oscilações bruscas de microclima.',
                logs: [
                    { date: C.addDaysISO(t, -17), type: 'Adubação (+30d)', detail: 'Bokashi suave em sachê' }
                ]
            },
            {
                id: 'B-023',
                popularName: 'Tamarindo',
                scientificName: 'Tamarindus indica',
                bench: 'Bancada Sol Pleno B',
                stage: 'Bonsai',
                pot: 'Cerâmica',
                substrate: '50% Caqueira / 30% Casca Pinus / 20% Pedrisco',
                lastFertilization: C.addDaysISO(t, -21),
                fertCycleDays: 30,
                lastRepot: C.addMonthsISO(t, -15),
                repotCycleMonths: 24,
                lastStyling: C.addDaysISO(t, -55),
                wiringDueDate: '',
                nextInterventionDate: C.addDaysISO(t, 9),
                nextInterventionType: 'Poda de seleção de ramificação alternada e aramação com ráfia',
                notes: 'Folhagem pinada leve que recolhe à noite. Tronco áspero de rápida lignificação.',
                logs: [
                    { date: C.addDaysISO(t, -21), type: 'Adubação (+30d)', detail: 'Adubação orgânica completa NPK' }
                ]
            }
        ];
    }

    function normalizePlant(p, idx) {
        const C = global.VaultCore;
        const logs = Array.isArray(p.logs) ? p.logs : (Array.isArray(p.history) ? p.history : []);
        return {
            id: String(p.id || `B-${String(idx + 1).padStart(3, '0')}`).trim(),
            popularName: String(p.popularName || 'Espécie sem nome').trim(),
            scientificName: String(p.scientificName || '').trim(),
            bench: String(p.bench || 'Geral').trim(),
            stage: STAGES.includes(p.stage) ? p.stage : 'Pré-bonsai',
            pot: POTS.includes(p.pot) ? p.pot : 'Treino',
            substrate: String(p.substrate || SUBSTRATE_PRESETS[0]).trim(),
            lastFertilization: p.lastFertilization || C.todayISO(),
            fertCycleDays: Number(p.fertCycleDays) || 30,
            lastRepot: p.lastRepot || C.todayISO(),
            repotCycleMonths: Number(p.repotCycleMonths) || 24,
            lastStyling: p.lastStyling || '',
            lastPruning: p.lastPruning || '',
            wiringDueDate: p.wiringDueDate || '',
            nextInterventionDate: p.nextInterventionDate || '',
            nextInterventionType: String(p.nextInterventionType || p.nextInterventionNote || '').trim(),
            notes: String(p.notes || '').trim(),
            logs
        };
    }

    function ensurePersonalSpeciesSeeded(interactive = false) {
        const C = global.VaultCore;
        const initial = createInitialPlants();

        // Se o acervo contiver apenas as 6 plantas iniciais de teste antigas:
        const isLegacySample = plants.length <= 6 && plants.some((p) => p.popularName.includes('Shimpaku') || p.popularName.includes('Burgeriano'));
        if (isLegacySample) {
            plants = initial;
            saveData(false);
            if (interactive) C.toast('Acervo atualizado: 23 espécies do seu acervo sincronizadas!', 'success', 2500);
            return;
        }

        let addedCount = 0;
        initial.forEach((initP) => {
            const exists = plants.some((p) => {
                const pPop = (p.popularName || '').toLowerCase();
                const iPop = (initP.popularName || '').toLowerCase();
                const pSci = (p.scientificName || '').toLowerCase();
                const iSci = (initP.scientificName || '').toLowerCase();
                return (
                    pPop === iPop ||
                    (pPop.length > 4 && iPop.includes(pPop)) ||
                    (iPop.length > 4 && pPop.includes(iPop)) ||
                    (pSci && iSci && pSci === iSci)
                );
            });
            if (!exists) {
                const newId = generateNextId();
                const copy = { ...initP, id: newId };
                plants.push(normalizePlant(copy, plants.length));
                addedCount++;
            }
        });

        if (addedCount > 0) {
            saveData(false);
            if (interactive) C.toast(`${addedCount} nova(s) espécie(s) adicionada(s) ao acervo!`, 'success', 2500);
        } else if (interactive) {
            C.toast('Todas as 23 espécies já constam no seu acervo!', 'info', 2000);
        }
    }

    function loadData() {
        const C = global.VaultCore;
        const raw = localStorage.getItem(C.STORAGE_KEYS.BONSAI);
        if (raw === null) {
            plants = createInitialPlants();
            saveData(false);
        } else {
            const parsed = C.store.get(C.STORAGE_KEYS.BONSAI, []);
            plants = Array.isArray(parsed) ? parsed.map(normalizePlant) : [];
        }
        ensurePersonalSpeciesSeeded(false);
        const validSet = new Set(plants.map((p) => p.id));
        selectedIds.forEach((id) => {
            if (!validSet.has(id)) selectedIds.delete(id);
        });
    }

    function saveData(notify = false) {
        const C = global.VaultCore;
        C.store.set(C.STORAGE_KEYS.BONSAI, plants);
        if (typeof C.updateStorageMeter === 'function') C.updateStorageMeter();
        if (notify) C.toast('Acervo de Bonsai salvo localmente.', 'success', 2000);
    }

    function computePlantMetrics(p) {
        const C = global.VaultCore;
        const nextFertIso = C.addDaysISO(p.lastFertilization, p.fertCycleDays);
        const fertDiff = C.daysDiffFromToday(nextFertIso);

        const nextRepotIso = C.addMonthsISO(p.lastRepot, p.repotCycleMonths);
        const repotDiff = C.daysDiffFromToday(nextRepotIso);

        const customDiff = p.nextInterventionDate ? C.daysDiffFromToday(p.nextInterventionDate) : null;
        const wiringDiff = p.wiringDueDate ? C.daysDiffFromToday(p.wiringDueDate) : null;

        const isFertOverdue = fertDiff !== null && fertDiff < 0;
        const isRepotOverdue = repotDiff !== null && repotDiff < 0;
        const isWiringOverdue = wiringDiff !== null && wiringDiff < 0;
        const isAnyOverdue = isFertOverdue || isRepotOverdue || isWiringOverdue || (customDiff !== null && customDiff < 0);

        const isDue7d =
            (fertDiff !== null && fertDiff >= 0 && fertDiff <= 7) ||
            (repotDiff !== null && repotDiff >= 0 && repotDiff <= 7) ||
            (wiringDiff !== null && wiringDiff >= 0 && wiringDiff <= 7) ||
            (customDiff !== null && customDiff >= 0 && customDiff <= 7);

        const urgencyScore = Math.min(
            fertDiff ?? 9999,
            repotDiff ?? 9999,
            wiringDiff ?? 9999,
            customDiff ?? 9999
        );

        return {
            nextFertIso,
            fertDiff,
            nextRepotIso,
            repotDiff,
            wiringDiff,
            customDiff,
            isFertOverdue,
            isRepotOverdue,
            isWiringOverdue,
            isAnyOverdue,
            isDue7d,
            urgencyScore
        };
    }

    function generateNextId() {
        const maxNum = plants.reduce((max, p) => {
            const m = String(p.id).match(/^B-(\d+)$/i);
            if (m) {
                const n = parseInt(m[1], 10);
                return n > max ? n : max;
            }
            return max;
        }, 0);
        return `B-${String(maxNum + 1).padStart(3, '0')}`;
    }

    function getFilteredPlants() {
        const q = filters.search.trim().toLowerCase();
        let list = plants.map((p) => ({ plant: p, m: computePlantMetrics(p) }));

        if (q) {
            list = list.filter(({ plant: p }) =>
                p.id.toLowerCase().includes(q) ||
                p.popularName.toLowerCase().includes(q) ||
                p.scientificName.toLowerCase().includes(q) ||
                p.bench.toLowerCase().includes(q) ||
                p.substrate.toLowerCase().includes(q) ||
                p.notes.toLowerCase().includes(q)
            );
        }

        if (filters.species !== 'ALL') {
            list = list.filter(({ plant: p }) => p.popularName === filters.species);
        }

        if (filters.bench !== 'ALL') {
            list = list.filter(({ plant: p }) => p.bench === filters.bench);
        }

        if (filters.stage !== 'ALL') {
            list = list.filter(({ plant: p }) => p.stage === filters.stage);
        }

        if (filters.statusMode === 'OVERDUE') {
            list = list.filter(({ m }) => m.isAnyOverdue);
        } else if (filters.statusMode === 'FERT_OVERDUE') {
            list = list.filter(({ m }) => m.isFertOverdue);
        } else if (filters.statusMode === 'REPOT_OVERDUE') {
            list = list.filter(({ m }) => m.isRepotOverdue);
        } else if (filters.statusMode === 'WIRING_ALERT') {
            list = list.filter(({ m }) => m.wiringDiff !== null && (m.isWiringOverdue || m.wiringDiff <= 7));
        } else if (filters.statusMode === 'NEXT_7D') {
            list = list.filter(({ m }) => m.isDue7d);
        } else if (filters.statusMode === 'SEASONAL_FOCUS') {
            const cal = SEASONAL_CALENDAR_SH[selectedCalendarMonth] || SEASONAL_CALENDAR_SH[new Date().getMonth()];
            list = list.filter(({ plant: p }) =>
                cal.speciesInFocus.some((sp) => p.popularName.toLowerCase().includes(sp.toLowerCase()))
            );
        } else if (filters.statusMode === 'REPOT_WINDOW') {
            const cal = SEASONAL_CALENDAR_SH[selectedCalendarMonth] || SEASONAL_CALENDAR_SH[new Date().getMonth()];
            list = list.filter(({ plant: p }) => {
                const g = findSpeciesGuideMatch(p);
                return Boolean(g && isMonthInRepotRangeText(g.repotSeason, cal.monthIndex) === true);
            });
        }

        list.sort((a, b) => {
            if (filters.sortBy === 'URGENCY') return a.m.urgencyScore - b.m.urgencyScore;
            if (filters.sortBy === 'ID') return a.plant.id.localeCompare(b.plant.id, undefined, { numeric: true });
            if (filters.sortBy === 'SPECIES') return a.plant.popularName.localeCompare(b.plant.popularName, 'pt-BR');
            if (filters.sortBy === 'BENCH') return a.plant.bench.localeCompare(b.plant.bench, 'pt-BR');
            return 0;
        });

        return list;
    }

    // =========================================================================
    // 4. AÇÕES EM LOTE (BATCH MANAGEMENT)
    // =========================================================================
    function applyBatchFertilization(cycleDays) {
        const C = global.VaultCore;
        if (selectedIds.size === 0) {
            C.toast('Nenhuma planta selecionada para adubação em lote.', 'warning');
            return;
        }
        const today = C.todayISO();
        let count = 0;
        plants.forEach((p) => {
            if (selectedIds.has(p.id)) {
                p.lastFertilization = today;
                p.fertCycleDays = cycleDays;
                p.logs.unshift({
                    date: today,
                    type: `Adubação (+${cycleDays}d)`,
                    detail: `Adubação em lote registrada hoje. Próximo alerta em +${cycleDays} dias.`
                });
                count++;
            }
        });
        saveData(false);
        renderAll();
        C.toast(`${count} planta(s) adubadas com sucesso! Próximo ciclo: +${cycleDays} dias.`, 'success');
    }

    function applyBatchRepot() {
        const C = global.VaultCore;
        if (selectedIds.size === 0) {
            C.toast('Selecione as plantas para registrar transplante.', 'warning');
            return;
        }
        const today = C.todayISO();
        let count = 0;
        plants.forEach((p) => {
            if (selectedIds.has(p.id)) {
                p.lastRepot = today;
                p.logs.unshift({
                    date: today,
                    type: 'Transplante & Raízes',
                    detail: `Transplante em lote registrado hoje. Reiniciado ciclo de ${p.repotCycleMonths} meses.`
                });
                count++;
            }
        });
        saveData(false);
        renderAll();
        C.toast(`Transplante registrado para ${count} planta(s).`, 'success');
    }

    function applyBatchPruning() {
        const C = global.VaultCore;
        if (selectedIds.size === 0) {
            C.toast('Selecione as plantas para registrar poda em lote.', 'warning');
            return;
        }
        const today = C.todayISO();
        const moon = getMoonPhase();
        let count = 0;
        let cautionCount = 0;
        plants.forEach((p) => {
            if (selectedIds.has(p.id)) {
                const m = computePlantMetrics(p);
                const repotDays = p.lastRepot ? daysBetweenISO(p.lastRepot, today) : null;
                if ((repotDays !== null && repotDays >= 0 && repotDays < 45) || (m.pruneDiff !== null && m.pruneDiff < 30)) {
                    cautionCount++;
                }
                p.lastPruning = today;
                if (!Array.isArray(p.logs)) p.logs = [];
                p.logs.unshift({
                    date: today,
                    type: 'Poda de Manutenção / Pinçagem em Lote',
                    detail: `Poda em lote registrada sob ${moon.phaseName} (${moon.illumination}% iluminada).`
                });
                count++;
            }
        });
        saveData(false);
        renderAll();
        C.toast(cautionCount > 0
            ? `Poda registrada para ${count} planta(s) (atenção: ${cautionCount} em janela recente de <30d poda ou <45d transplante).`
            : `Poda registrada para ${count} planta(s).`, cautionCount > 0 ? 'warning' : 'success', 3200);
    }

    function applyBatchSchedule(dateISO, interventionType) {
        const C = global.VaultCore;
        if (selectedIds.size === 0 || !dateISO || !interventionType) {
            C.toast('Preencha a data e o tipo de manejo para o lote.', 'warning');
            return;
        }
        let count = 0;
        plants.forEach((p) => {
            if (selectedIds.has(p.id)) {
                p.nextInterventionDate = dateISO;
                p.nextInterventionType = interventionType;
                p.logs.unshift({
                    date: C.todayISO(),
                    type: 'Agendamento em Lote',
                    detail: `Previsto para ${C.formatDateBR(dateISO)}: ${interventionType}`
                });
                count++;
            }
        });
        saveData(false);
        renderAll();
        C.toast(`Agendado para ${count} planta(s): ${interventionType} (${C.formatDateBR(dateISO)})`, 'success');
    }

    function deleteSelectedBatch() {
        const C = global.VaultCore;
        if (selectedIds.size === 0) return;
        const msg = `Excluir permanentemente as ${selectedIds.size} planta(s) selecionadas do seu acervo?`;
        if (!window.confirm(msg)) return;
        plants = plants.filter((p) => !selectedIds.has(p.id));
        const delCount = selectedIds.size;
        selectedIds.clear();
        saveData(false);
        renderAll();
        C.toast(`${delCount} exemplar(es) removido(s) do acervo.`, 'info');
    }

    function exportBonsaiCSV() {
        const C = global.VaultCore;
        const targetList = selectedIds.size > 0
            ? plants.filter((p) => selectedIds.has(p.id)).map((p) => ({ plant: p, m: computePlantMetrics(p) }))
            : getFilteredPlants();

        const headers = [
            'ID', 'Nome Popular', 'Nome Científico', 'Bancada/Setor', 'Estágio', 'Vaso', 'Substrato',
            'Última Adubação', 'Ciclo Adubação (d)', 'Próx. Adubação', 'Saldo Adubação (d)',
            'Último Transplante', 'Ciclo Transplante (m)', 'Próx. Transplante', 'Última Estilização',
            'Desarame Previsto', 'Próx. Intervenção', 'Tipo Intervenção', 'Observações'
        ];

        const rows = targetList.map(({ plant: p, m }) => [
            p.id, p.popularName, p.scientificName, p.bench, p.stage, p.pot, p.substrate,
            p.lastFertilization, p.fertCycleDays, m.nextFertIso, m.fertDiff,
            p.lastRepot, p.repotCycleMonths, m.nextRepotIso, p.lastStyling,
            p.wiringDueDate || '', p.nextInterventionDate, p.nextInterventionType, p.notes
        ]);

        C.exportCSV(`bonsai-acervo-${C.todayISO()}.csv`, headers, rows);
        C.toast(`Exportado CSV com ${rows.length} planta(s).`, 'success');
    }

    function clonePlantBatch(sourcePlant, copies) {
        const C = global.VaultCore;
        const qty = Math.max(1, Math.min(100, parseInt(copies, 10) || 1));
        const today = C.todayISO();
        for (let i = 0; i < qty; i++) {
            const newId = generateNextId();
            plants.push({
                ...JSON.parse(JSON.stringify(sourcePlant)),
                id: newId,
                logs: [
                    {
                        date: today,
                        type: 'Cadastro em Lote',
                        detail: `Clonado a partir de ${sourcePlant.id} (${sourcePlant.popularName})`
                    }
                ]
            });
        }
        saveData(false);
        renderAll();
        C.toast(`${qty} muda(s)/exemplar(es) clonados com IDs sequenciais!`, 'success');
    }

    // =========================================================================
    // 5. RENDERIZAÇÃO DE INTERFACE E SHELL
    // =========================================================================
    function formatStatusBadge(daysDiff, labelPrefix) {
        if (daysDiff === null || isNaN(daysDiff)) {
            return `<span class="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-800 text-slate-400">—</span>`;
        }
        if (daysDiff < 0) {
            return `<span class="px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-rose-500/15 text-rose-300 border border-rose-500/30">${labelPrefix ? labelPrefix + ': ' : ''}${Math.abs(daysDiff)}d atraso</span>`;
        }
        if (daysDiff === 0) {
            return `<span class="px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40">${labelPrefix ? labelPrefix + ': ' : ''}HOJE</span>`;
        }
        if (daysDiff <= 7) {
            return `<span class="px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-amber-500/15 text-amber-200 border border-amber-500/30">${labelPrefix ? labelPrefix + ': ' : ''}em ${daysDiff}d</span>`;
        }
        return `<span class="px-2 py-0.5 rounded text-[11px] font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">${labelPrefix ? labelPrefix + ': ' : ''}+${daysDiff}d</span>`;
    }

    function stageColorClass(stage) {
        switch (stage) {
            case 'Bonsai': return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
            case 'Pré-bonsai': return 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30';
            case 'Yamadori': return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
            default: return 'bg-slate-700/50 text-slate-300 border-slate-600';
        }
    }

    function mountShell() {
        const panel = document.getElementById('tab-panel-bonsai');
        if (!panel) return;

        panel.innerHTML = `
            <div class="space-y-5 pb-28">
                <!-- Cabeçalho Técnico + Ações Principais -->
                <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 bg-[#0f172a] border border-[#1e293b] rounded-xl p-4">
                    <div>
                        <div class="flex items-center gap-2">
                            <span class="px-2 py-0.5 text-[11px] font-mono uppercase tracking-wider rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">Módulo Fitotécnico</span>
                            <span class="text-xs font-mono text-slate-400">Alta Densidade • +100 Exemplares</span>
                        </div>
                        <h2 class="text-lg sm:text-xl font-bold text-slate-100 mt-1">Gestão de Acervo de Bonsai, Ciclos Nutricionais e Calendário Sazonal</h2>
                    </div>
                    <div class="flex flex-wrap items-center gap-2">
                        <button type="button" id="btn-bonsai-ai-chat" class="min-h-[44px] px-3.5 py-2 rounded-lg bg-gradient-to-r from-indigo-950/90 via-purple-950/85 to-cyan-950/90 hover:from-indigo-900 hover:to-cyan-900 border border-indigo-400/50 text-indigo-200 text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-lg shadow-indigo-950/40 transition" title="Chat em tempo real com IA Especialista no seu Acervo, Visão por Foto e Guia de 72 Espécies">
                            <i data-lucide="sparkles" class="w-4 h-4 text-amber-300"></i>
                            <span>Consultor IA</span>
                        </button>
                        <button type="button" id="btn-bonsai-ideal-procedure" class="min-h-[44px] px-3.5 py-2 rounded-lg bg-gradient-to-r from-cyan-950/90 to-emerald-950/90 hover:from-cyan-900 hover:to-emerald-900 border border-cyan-400/50 text-cyan-200 text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-lg shadow-cyan-950/40 transition" title="Diagnóstico Astrobotânico e Sazonal de Intervenções Ideais">
                            <i data-lucide="compass" class="w-4 h-4 text-cyan-300"></i>
                            <span>Procedimento Ideal</span>
                        </button>
                        <button type="button" id="btn-bonsai-prune-history" class="min-h-[44px] px-3.5 py-2 rounded-lg bg-emerald-950/50 hover:bg-emerald-900/60 border border-emerald-500/40 text-emerald-200 text-xs sm:text-sm font-semibold flex items-center gap-2 transition" title="Linha do Tempo Global de Podas e Manejos do Acervo">
                            <i data-lucide="scissors" class="w-4 h-4 text-emerald-400"></i>
                            <span>Histórico de Podas</span>
                        </button>
                        <button type="button" id="btn-bonsai-guide" class="min-h-[44px] px-3.5 py-2 rounded-lg bg-cyan-950/60 hover:bg-cyan-900/60 border border-cyan-500/40 text-cyan-200 text-xs sm:text-sm font-semibold flex items-center gap-2 transition">
                            <i data-lucide="book-open" class="w-4 h-4 text-cyan-400"></i>
                            <span>Guia Botânico (${SPECIES_GUIDE_DB.length} Espécies)</span>
                        </button>
                        <button type="button" id="btn-bonsai-new" class="min-h-[44px] px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-semibold text-sm flex items-center gap-2 transition">
                            <i data-lucide="plus-circle" class="w-4 h-4"></i>
                            <span>Nova Planta</span>
                        </button>
                        <button type="button" id="btn-bonsai-export-csv" class="min-h-[44px] px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs sm:text-sm font-medium flex items-center gap-2 transition">
                            <i data-lucide="file-spreadsheet" class="w-4 h-4 text-cyan-400"></i>
                            <span>Exportar CSV</span>
                        </button>
                    </div>
                </div>

                <!-- 4 KPIs Interativos em Tempo Real -->
                <div id="bonsai-kpi-grid" class="grid grid-cols-2 lg:grid-cols-4 gap-3"></div>

                <!-- PAINEL DINÂMICO: CALENDÁRIO SAZONAL DO HEMISFÉRIO SUL -->
                <div id="bonsai-seasonal-panel" class="bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 space-y-3">
                    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-800 pb-3">
                        <div class="flex items-center gap-2">
                            <i data-lucide="calendar" class="w-5 h-5 text-amber-400"></i>
                            <h3 class="text-sm font-bold uppercase tracking-wider text-slate-100 font-mono">Calendário Sazonal do Hemisfério Sul (Brasil)</h3>
                        </div>
                        <div class="flex items-center gap-2">
                            <span class="text-xs text-slate-400">Consultar Mês:</span>
                            <select id="seasonal-month-select" class="min-h-[38px] px-3 py-1 rounded-lg bg-[#090d16] border border-slate-700 text-xs font-mono text-cyan-300 font-semibold focus:outline-none focus:border-cyan-500">
                                ${SEASONAL_CALENDAR_SH.map((m) => `
                                    <option value="${m.monthIndex}" ${m.monthIndex === selectedCalendarMonth ? 'selected' : ''}>
                                        ${m.name} (${m.season})
                                    </option>
                                `).join('')}
                            </select>
                        </div>
                    </div>
                    <!-- Régua de 12 Chips de Meses -->
                    <div class="flex items-center gap-1 overflow-x-auto pb-1 border-t border-slate-800/80 pt-2.5">
                        ${SEASONAL_CALENDAR_SH.map((m) => `
                            <button type="button" data-month-chip="${m.monthIndex}" class="month-chip px-2.5 py-1 rounded-md text-[11px] font-mono transition whitespace-nowrap ${m.monthIndex === selectedCalendarMonth ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm' : 'bg-[#090d16] text-slate-400 hover:text-slate-200 border border-slate-800'}">
                                ${m.name.slice(0, 3)}
                            </button>
                        `).join('')}
                    </div>
                    <div id="seasonal-content-container"></div>
                </div>

                <!-- Barra de Busca Instantânea + Filtros Combináveis -->
                <div class="bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 space-y-3">
                    <div class="grid grid-cols-1 md:grid-cols-12 gap-3">
                        <div class="md:col-span-4 relative">
                            <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none"></i>
                            <input type="text" id="bonsai-search" placeholder="Buscar ID (B-001), espécie, substrato, nota..."
                                class="w-full min-h-[44px] pl-10 pr-3 py-2 rounded-lg bg-[#090d16] border border-[#1e293b] text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500">
                        </div>
                        <div class="md:col-span-3">
                            <select id="bonsai-filter-species" aria-label="Filtrar por espécie"
                                class="w-full min-h-[44px] px-3 py-2 rounded-lg bg-[#090d16] border border-[#1e293b] text-sm text-slate-200 focus:outline-none focus:border-cyan-500">
                                <option value="ALL">Todas as Espécies</option>
                            </select>
                        </div>
                        <div class="md:col-span-2">
                            <select id="bonsai-filter-bench" aria-label="Filtrar por bancada"
                                class="w-full min-h-[44px] px-3 py-2 rounded-lg bg-[#090d16] border border-[#1e293b] text-sm text-slate-200 focus:outline-none focus:border-cyan-500">
                                <option value="ALL">Todas Bancadas</option>
                            </select>
                        </div>
                        <div class="md:col-span-3 flex gap-2">
                            <select id="bonsai-filter-stage" aria-label="Filtrar por estágio"
                                class="w-1/2 min-h-[44px] px-2.5 py-2 rounded-lg bg-[#090d16] border border-[#1e293b] text-sm text-slate-200 focus:outline-none focus:border-cyan-500">
                                <option value="ALL">Estágio: Todos</option>
                                <option value="Muda">Muda</option>
                                <option value="Pré-bonsai">Pré-bonsai</option>
                                <option value="Bonsai">Bonsai</option>
                                <option value="Yamadori">Yamadori</option>
                            </select>
                            <select id="bonsai-sort-by" aria-label="Ordenar por"
                                class="w-1/2 min-h-[44px] px-2.5 py-2 rounded-lg bg-[#090d16] border border-[#1e293b] text-sm text-slate-200 focus:outline-none focus:border-cyan-500">
                                <option value="URGENCY">Ordem: Urgência</option>
                                <option value="ID">Ordem: Código ID</option>
                                <option value="SPECIES">Ordem: Espécie</option>
                                <option value="BENCH">Ordem: Bancada</option>
                            </select>
                        </div>
                    </div>

                    <!-- Chips Rápidos de Filtro + Seleção de Lote Mobile -->
                    <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
                        <div class="flex flex-wrap items-center gap-2">
                            <button type="button" data-bonsai-status-chip="ALL" class="min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold border transition">
                                Todos
                            </button>
                            <button type="button" data-bonsai-status-chip="OVERDUE" class="min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold border transition flex items-center gap-1.5">
                                <i data-lucide="flame" class="w-3.5 h-3.5 text-rose-400"></i>
                                <span>Atrasados (Geral)</span>
                            </button>
                            <button type="button" data-bonsai-status-chip="WIRING_ALERT" class="min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold border transition flex items-center gap-1.5">
                                <i data-lucide="circle-dot" class="w-3.5 h-3.5 text-cyan-400"></i>
                                <span>Alerta de Aramação</span>
                            </button>
                            <button type="button" data-bonsai-status-chip="NEXT_7D" class="min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold border transition flex items-center gap-1.5">
                                <i data-lucide="calendar-clock" class="w-3.5 h-3.5 text-amber-400"></i>
                                <span>Próximos 7 Dias</span>
                            </button>
                            <button type="button" data-bonsai-status-chip="SEASONAL_FOCUS" class="min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold border transition flex items-center gap-1.5">
                                <i data-lucide="sun-medium" class="w-3.5 h-3.5 text-emerald-400"></i>
                                <span>Foco do Mês</span>
                            </button>
                        </div>

                        <div class="flex flex-wrap items-center gap-2">
                            <button type="button" id="btn-bonsai-select-visible" class="min-h-[40px] px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-cyan-300 flex items-center gap-1.5">
                                <i data-lucide="check-square" class="w-3.5 h-3.5"></i>
                                <span>Selecionar Visíveis</span>
                            </button>
                            <button type="button" id="btn-bonsai-clear-sel" class="min-h-[40px] px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-medium text-slate-400">
                                Limpar Seleção
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Lista / Tabela Responsiva de Plantas -->
                <div id="bonsai-list-container" class="space-y-2"></div>

                <!-- Barra Flutuante de Ação em Lote (One-Handed Smartphone) -->
                <div id="bonsai-batch-bar" class="hidden fixed bottom-16 md:bottom-4 left-3 right-3 md:left-6 md:right-6 z-40 bg-slate-900/95 backdrop-blur-xl border border-cyan-500/50 rounded-2xl p-3 shadow-2xl">
                    <div class="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
                        <div class="flex items-center justify-between lg:justify-start gap-3">
                            <span id="bonsai-batch-count" class="px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-200 font-mono text-xs font-bold">0 selecionadas</span>
                            <span class="text-xs text-slate-400 hidden sm:inline">Manejo instantâneo com registro automático no histórico individual</span>
                        </div>
                        <div class="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
                            <button type="button" id="btn-batch-fert-30" class="min-h-[44px] px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition">
                                <i data-lucide="sprout" class="w-4 h-4"></i>
                                <span>Adubação Hoje (+30d)</span>
                            </button>
                            <button type="button" id="btn-batch-fert-45" class="min-h-[44px] px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition">
                                <i data-lucide="leaf" class="w-4 h-4"></i>
                                <span>Adubação Hoje (+45d)</span>
                            </button>
                            <button type="button" id="btn-batch-repot" class="min-h-[44px] px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition">
                                <i data-lucide="layers" class="w-4 h-4"></i>
                                <span>Transplante Hoje</span>
                            </button>
                            <button type="button" id="btn-batch-prune" class="min-h-[44px] px-3.5 py-2 rounded-xl bg-cyan-700 hover:bg-cyan-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition" title="Registrar Poda de Manutenção / Pinçagem em lote">
                                <i data-lucide="scissors" class="w-4 h-4"></i>
                                <span>Poda Hoje</span>
                            </button>
                            <button type="button" id="btn-batch-schedule-toggle" class="min-h-[44px] px-3 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 font-semibold text-xs flex items-center justify-center gap-1.5 transition">
                                <i data-lucide="calendar-plus" class="w-4 h-4"></i>
                                <span>Agendar Lote</span>
                            </button>
                            <button type="button" id="btn-batch-delete" class="min-h-[44px] px-3 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 font-semibold text-xs flex items-center justify-center gap-1.5 col-span-2 sm:col-span-1 transition">
                                <i data-lucide="trash-2" class="w-4 h-4"></i>
                                <span>Excluir</span>
                            </button>
                        </div>
                    </div>
                    <!-- Subbarra expansível de agendamento em lote -->
                    <div id="bonsai-batch-schedule-box" class="hidden mt-3 pt-3 border-t border-slate-800 flex flex-col sm:flex-row gap-2">
                        <input type="date" id="batch-sched-date" class="min-h-[44px] px-3 py-2 rounded-lg bg-[#090d16] border border-slate-700 text-xs font-mono text-slate-100">
                        <input type="text" id="batch-sched-type" placeholder="Ex.: Desfolha parcial, Aramação, Calda sulfocálcica..."
                            class="flex-1 min-h-[44px] px-3 py-2 rounded-lg bg-[#090d16] border border-slate-700 text-xs text-slate-100">
                        <button type="button" id="btn-batch-sched-apply" class="min-h-[44px] px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs">
                            Confirmar Agendamento
                        </button>
                    </div>
                </div>
            </div>

            <!-- MODAL DE CADASTRO / EDIÇÃO / CLONAGEM / HISTÓRICO DETALHADO -->
            <div id="bonsai-modal" class="hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 overflow-y-auto">
                <div class="bg-[#0f172a] border border-[#1e293b] rounded-2xl w-full max-w-3xl max-h-[92vh] overflow-y-auto shadow-2xl">
                    <div class="sticky top-0 z-10 bg-[#0f172a]/95 backdrop-blur border-b border-[#1e293b] px-5 py-4 flex items-center justify-between">
                        <div>
                            <h3 id="bonsai-modal-title" class="text-base sm:text-lg font-bold text-slate-100">Ficha Fitotécnica da Planta</h3>
                            <p class="text-xs text-slate-400">Campos integrados ao motor de alertas e histórico individual</p>
                        </div>
                        <button type="button" id="btn-bonsai-modal-close" class="min-h-[40px] min-w-[40px] rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center">
                            <i data-lucide="x" class="w-4 h-4"></i>
                        </button>
                    </div>

                    <form id="bonsai-form" class="p-5 space-y-4">
                        <div class="grid grid-cols-1 sm:grid-cols-12 gap-3">
                            <div class="sm:col-span-3">
                                <label class="block text-xs font-mono text-slate-400 mb-1">Código ID *</label>
                                <input type="text" id="bf-id" required class="w-full min-h-[44px] px-3 py-2 rounded-lg bg-[#090d16] border border-slate-700 font-mono text-sm text-cyan-300">
                            </div>
                            <div class="sm:col-span-5">
                                <label class="block text-xs font-mono text-slate-400 mb-1">Espécie (Nome Popular) *</label>
                                <select id="bf-popular" required class="w-full min-h-[44px] px-3 py-2 rounded-lg bg-[#090d16] border border-slate-700 text-sm text-slate-100">
                                    <option value="">Selecione uma espécie...</option>
                                </select>
                                <input type="text" id="bf-popular-custom" placeholder="Digite o nome popular da nova espécie..."
                                    class="hidden mt-2 w-full min-h-[44px] px-3 py-2 rounded-lg bg-[#090d16] border border-cyan-500/60 text-sm text-slate-100">
                            </div>
                            <div class="sm:col-span-4">
                                <label class="block text-xs font-mono text-slate-400 mb-1">Nome Científico</label>
                                <input type="text" id="bf-scientific" placeholder="Ex.: Plinia cauliflora"
                                    class="w-full min-h-[44px] px-3 py-2 rounded-lg bg-[#090d16] border border-slate-700 text-sm italic text-slate-300">
                            </div>
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div>
                                <label class="block text-xs font-mono text-slate-400 mb-1">Bancada / Setor *</label>
                                <select id="bf-bench" required class="w-full min-h-[44px] px-3 py-2 rounded-lg bg-[#090d16] border border-slate-700 text-sm text-slate-100">
                                    <option value="">Selecione uma bancada...</option>
                                </select>
                                <input type="text" id="bf-bench-custom" placeholder="Digite o nome da nova bancada..."
                                    class="hidden mt-2 w-full min-h-[44px] px-3 py-2 rounded-lg bg-[#090d16] border border-cyan-500/60 text-sm text-slate-100">
                            </div>
                            <div>
                                <label class="block text-xs font-mono text-slate-400 mb-1">Estágio Evolutivo</label>
                                <select id="bf-stage" class="w-full min-h-[44px] px-3 py-2 rounded-lg bg-[#090d16] border border-slate-700 text-sm text-slate-100">
                                    ${STAGES.map((st) => `<option value="${st}">${st}</option>`).join('')}
                                </select>
                            </div>
                            <div>
                                <label class="block text-xs font-mono text-slate-400 mb-1">Tipo de Vaso</label>
                                <select id="bf-pot" class="w-full min-h-[44px] px-3 py-2 rounded-lg bg-[#090d16] border border-slate-700 text-sm text-slate-100">
                                    ${POTS.map((pt) => `<option value="${pt}">${pt}</option>`).join('')}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label class="block text-xs font-mono text-slate-400 mb-1">Composição de Substrato</label>
                            <input type="text" id="bf-substrate" placeholder="Ex.: 60% Caqueira / 30% Pinus / 10% Pedrisco"
                                class="w-full min-h-[44px] px-3 py-2 rounded-lg bg-[#090d16] border border-slate-700 text-sm text-slate-100">
                            <div class="flex flex-wrap gap-1.5 mt-1.5">
                                ${SUBSTRATE_PRESETS.map((pr) => `<button type="button" data-sub-preset="${pr}" class="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[11px] text-slate-300 border border-slate-700">${pr}</button>`).join('')}
                            </div>
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-1">
                            <div>
                                <label class="block text-xs font-mono text-slate-400 mb-1">Última Adubação</label>
                                <input type="date" id="bf-last-fert" class="w-full min-h-[44px] px-3 py-2 rounded-lg bg-[#090d16] border border-slate-700 font-mono text-xs text-slate-100">
                            </div>
                            <div>
                                <label class="block text-xs font-mono text-slate-400 mb-1">Ciclo Adubação</label>
                                <select id="bf-fert-cycle" class="w-full min-h-[44px] px-3 py-2 rounded-lg bg-[#090d16] border border-slate-700 font-mono text-xs text-slate-100">
                                    <option value="30">A cada 30 dias</option>
                                    <option value="45">A cada 45 dias</option>
                                    <option value="15">A cada 15 dias (líquido)</option>
                                    <option value="60">A cada 60 dias (inverno)</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-xs font-mono text-slate-400 mb-1">Último Transplante</label>
                                <input type="date" id="bf-last-repot" class="w-full min-h-[44px] px-3 py-2 rounded-lg bg-[#090d16] border border-slate-700 font-mono text-xs text-slate-100">
                            </div>
                            <div>
                                <label class="block text-xs font-mono text-slate-400 mb-1">Ciclo Transplante</label>
                                <select id="bf-repot-cycle" class="w-full min-h-[44px] px-3 py-2 rounded-lg bg-[#090d16] border border-slate-700 font-mono text-xs text-slate-100">
                                    <option value="12">12 meses (1 ano)</option>
                                    <option value="18">18 meses (1,5 ano)</option>
                                    <option value="24" selected>24 meses (2 anos)</option>
                                    <option value="36">36 meses (3 anos)</option>
                                </select>
                            </div>
                        </div>

                        <!-- Seção de Poda, Aramação & Alerta de Desarme -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-[#090d16]/70 border border-slate-800/80 rounded-xl p-3">
                            <div>
                                <label class="block text-xs font-mono text-emerald-300 mb-1">Última Poda Realizada</label>
                                <input type="date" id="bf-last-pruning" class="w-full min-h-[44px] px-3 py-2 rounded-lg bg-[#090d16] border border-slate-700 font-mono text-xs text-slate-100">
                                <span class="text-[10px] text-slate-400">Poda estrutural ou pinçagem</span>
                            </div>
                            <div>
                                <label class="block text-xs font-mono text-cyan-300 mb-1">Última Aramação</label>
                                <input type="date" id="bf-last-styling" class="w-full min-h-[44px] px-3 py-2 rounded-lg bg-[#090d16] border border-slate-700 font-mono text-xs text-slate-100">
                            </div>
                            <div>
                                <label class="block text-xs font-mono text-cyan-300 mb-1">Limite de Desaramamento</label>
                                <input type="date" id="bf-wiring-due" class="w-full min-h-[44px] px-3 py-2 rounded-lg bg-[#090d16] border border-slate-700 font-mono text-xs text-slate-100">
                                <span class="text-[10px] text-slate-400">Prevenção contra marcas</span>
                            </div>
                            <div>
                                <label class="block text-xs font-mono text-amber-300 mb-1">Próx. Manejo (Data &amp; Tipo)</label>
                                <div class="grid grid-cols-2 gap-1.5">
                                    <input type="date" id="bf-next-date" class="min-h-[44px] px-2 py-1 rounded-lg bg-[#090d16] border border-slate-700 font-mono text-[11px] text-slate-100">
                                    <input type="text" id="bf-next-type" placeholder="Ex: Pinçar" class="min-h-[44px] px-2 py-1 rounded-lg bg-[#090d16] border border-slate-700 text-xs text-slate-100">
                                </div>
                            </div>
                        </div>

                        <div>
                            <label class="block text-xs font-mono text-slate-400 mb-1">Observações Fitotécnicas</label>
                            <textarea id="bf-notes" rows="2" placeholder="Vigor apical, evolução do nebari, pragas tratadas, vaso futuro..."
                                class="w-full px-3 py-2 rounded-lg bg-[#090d16] border border-slate-700 text-sm text-slate-100"></textarea>
                        </div>

                        <!-- Clonador Rápido de Lote de Mudas -->
                        <div id="bonsai-clone-panel" class="hidden bg-slate-900/80 border border-cyan-500/30 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                            <div>
                                <p class="text-xs font-semibold text-cyan-300">Clonar Planta (Lote de Mudas / Estacas)</p>
                                <p class="text-[11px] text-slate-400">Cria cópias idênticas na mesma bancada/substrato com códigos sequenciais automáticos.</p>
                            </div>
                            <div class="flex items-center gap-2">
                                <input type="number" id="bf-clone-qty" min="1" max="100" value="10"
                                    class="w-20 min-h-[40px] px-2.5 py-1 rounded-lg bg-[#090d16] border border-slate-700 font-mono text-xs text-center text-slate-100">
                                <button type="button" id="btn-bf-clone-exec" class="min-h-[40px] px-3.5 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs whitespace-nowrap">
                                    Gerar Clones
                                </button>
                            </div>
                        </div>

                        <!-- Histórico Estruturado de Manejos da Planta -->
                        <div id="bonsai-history-section" class="hidden border-t border-slate-800 pt-3 space-y-2">
                            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                <span class="text-xs font-mono uppercase tracking-wider text-slate-300 font-semibold">Histórico de Intervenções Realizadas</span>
                                <div class="flex flex-wrap items-center gap-1.5">
                                    <select id="bf-quick-log-category" class="px-2 py-1 rounded bg-[#090d16] border border-slate-700 text-xs text-cyan-300">
                                        <option value="Poda de Manutenção / Pinçagem">Poda Manutenção</option>
                                        <option value="Poda Estrutural">Poda Estrutural</option>
                                        <option value="Desfolha Parcial / Total">Desfolha Parcial / Total</option>
                                        <option value="Aramação">Aramação</option>
                                        <option value="Desaramamento">Desaramamento</option>
                                        <option value="Transplante & Raízes">Transplante</option>
                                        <option value="Adubação Orgânica">Adubação Orgânica</option>
                                        <option value="Tratamento Fitossanitário">Fitossanitário</option>
                                        <option value="Madeira Morta (Jin/Shari)">Jin/Shari</option>
                                    </select>
                                    <input type="text" id="bf-quick-log-input" placeholder="Detalhe do manejo..."
                                        class="px-2.5 py-1 rounded bg-[#090d16] border border-slate-700 text-xs text-slate-200 w-44">
                                    <button type="button" id="btn-bf-add-log" class="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs text-emerald-300 border border-slate-700">+ Log</button>
                                </div>
                            </div>
                            <!-- Chips Rápidos de Poda e Manejo Fitotécnico -->
                            <div class="flex flex-wrap items-center gap-1 text-[10px] font-mono">
                                <span class="text-slate-500">Atalhos de Poda &amp; Manejo:</span>
                                <button type="button" class="btn-quick-chip-log px-2 py-0.5 rounded bg-emerald-950/60 hover:bg-emerald-900/80 text-emerald-300 border border-emerald-800/50" data-chip-cat="Poda de Manutenção / Pinçagem" data-chip-txt="Pinçagem de brotos apicais para indução de ramificação fina">🌿 Pinçagem</button>
                                <button type="button" class="btn-quick-chip-log px-2 py-0.5 rounded bg-emerald-950/60 hover:bg-emerald-900/80 text-emerald-300 border border-emerald-800/50" data-chip-cat="Poda Estrutural" data-chip-txt="Poda estrutural de galhos concorrentes e limpeza de copa">✂️ Poda Estrutura</button>
                                <button type="button" class="btn-quick-chip-log px-2 py-0.5 rounded bg-cyan-950/60 hover:bg-cyan-900/80 text-cyan-300 border border-cyan-800/50" data-chip-cat="Transplante & Raízes" data-chip-txt="Poda de raízes e renovação do substrato drenante">🪴 Transplante</button>
                                <button type="button" class="btn-quick-chip-log px-2 py-0.5 rounded bg-amber-950/60 hover:bg-amber-900/80 text-amber-300 border border-amber-800/50" data-chip-cat="Adubação Orgânica" data-chip-txt="Adubação orgânica balanceada de liberação lenta">🌱 Adubação</button>
                                <button type="button" class="btn-quick-chip-log px-2 py-0.5 rounded bg-purple-950/60 hover:bg-purple-900/80 text-purple-300 border border-purple-800/50" data-chip-cat="Desfolha Parcial / Total" data-chip-txt="Desfolha parcial de verão para redução foliar e ramificação terciária">🍃 Desfolha</button>
                                <button type="button" class="btn-quick-chip-log px-2 py-0.5 rounded bg-indigo-950/60 hover:bg-indigo-900/80 text-indigo-300 border border-indigo-800/50" data-chip-cat="Poda Estrutural" data-chip-txt="Corte com alicate côncavo e aplicação de pasta cicatrizante japonesa">🩹 Selamento</button>
                            </div>
                            <div id="bf-logs-list" class="max-h-40 overflow-y-auto space-y-1 pr-1"></div>
                        </div>

                        <div class="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800">
                            <button type="button" id="btn-bf-delete-single" class="hidden min-h-[44px] px-4 py-2 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 text-xs font-semibold">
                                Excluir Exemplar
                            </button>
                            <div class="flex items-center gap-2 ml-auto">
                                <button type="button" id="btn-bf-cancel" class="min-h-[44px] px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm">
                                    Cancelar
                                </button>
                                <button type="submit" class="min-h-[44px] px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-sm">
                                    Salvar Ficha
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>

            <!-- MODAL DO GUIA BOTÂNICO EXPANDIDO (72 ESPÉCIES) -->
            <div id="bonsai-guide-modal" class="hidden fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 overscroll-contain">
                <div class="bg-[#0f172a] border border-[#1e293b] rounded-2xl w-full max-w-5xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
                    <div class="bg-[#0f172a] border-b border-[#1e293b] p-4 flex items-center justify-between shrink-0">
                        <div class="flex items-center gap-2.5">
                            <i data-lucide="book-open" class="w-5 h-5 text-cyan-400 shrink-0"></i>
                            <div>
                                <h3 class="text-base sm:text-lg font-bold text-slate-100">Guia Fitotécnico &amp; Botânico Avançado por Espécie</h3>
                                <p class="text-xs text-slate-400">${SPECIES_GUIDE_DB.length} Espécies Consagradas • Parâmetros Sazonais do Hemisfério Sul &amp; Literatura de Referência</p>
                            </div>
                        </div>
                        <button type="button" id="btn-guide-modal-close" class="min-h-[40px] min-w-[40px] rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center">
                            <i data-lucide="x" class="w-4 h-4"></i>
                        </button>
                    </div>

                    <div class="p-3.5 bg-[#090d16] border-b border-slate-800 shrink-0 space-y-2.5">
                        <div class="flex flex-col sm:flex-row sm:items-center gap-2">
                            <div class="relative flex-1">
                                <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none"></i>
                                <input type="text" id="guide-search-input" placeholder="Buscar espécie (ex: Premna, Serissa Snow Rose, Pithecellobium, Ligustrum, Ulmus), família, autor ou bioma..."
                                    class="w-full min-h-[44px] pl-10 pr-3 py-2 rounded-lg bg-[#0f172a] border border-slate-700 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500">
                            </div>
                            <span id="guide-results-count" class="text-xs font-mono text-cyan-300 px-2.5 py-1.5 rounded-lg bg-[#0f172a] border border-slate-800 shrink-0 text-center">${SPECIES_GUIDE_DB.length} espécies</span>
                        </div>
                        <div id="guide-group-chips" class="flex flex-wrap items-center gap-1.5">
                            <button type="button" data-guide-group="ALL" class="guide-group-btn px-2.5 py-1 rounded-lg text-xs font-semibold bg-cyan-600 text-slate-950 transition">Todas (${SPECIES_GUIDE_DB.length})</button>
                            <button type="button" data-guide-group="Nativa Brasileira" class="guide-group-btn px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition">Nativas Brasileiras</button>
                            <button type="button" data-guide-group="Tropical & Subtropical" class="guide-group-btn px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition">Tropicais &amp; Subtropicais</button>
                            <button type="button" data-guide-group="Florífera & Frutífera" class="guide-group-btn px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition">Floríferas &amp; Frutíferas</button>
                            <button type="button" data-guide-group="Conífera Clássica" class="guide-group-btn px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition">Coníferas</button>
                            <button type="button" data-guide-group="Caducifólia & Temperada" class="guide-group-btn px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition">Caducifólias</button>
                            <button type="button" data-guide-group="Caudiciforme & Suculenta" class="guide-group-btn px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition">Caudiciformes &amp; Suculentas</button>
                        </div>
                    </div>

                    <div id="guide-species-list" class="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 space-y-4"></div>
                </div>
            </div>

            <!-- MODAL DE PROCEDIMENTO IDEAL (MOTOR ASTROBOTÂNICO & SAZONAL) -->
            <div id="bonsai-procedure-modal" class="hidden fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 overscroll-contain">
                <div class="bg-[#0f172a] border border-[#1e293b] rounded-2xl w-full max-w-5xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
                    <!-- Cabeçalho Técnico -->
                    <div class="bg-[#0f172a] border-b border-[#1e293b] p-4 flex items-center justify-between shrink-0">
                        <div class="flex items-center gap-3">
                            <div class="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
                                <i data-lucide="compass" class="w-5 h-5"></i>
                            </div>
                            <div>
                                <h3 class="text-base sm:text-lg font-bold text-slate-100 flex flex-wrap items-center gap-2">
                                    <span>Motor de Decisão Fitotécnica • Procedimento Ideal</span>
                                    <span class="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-semibold">Astrobotânica & Sazonalidade</span>
                                </h3>
                                <p class="text-xs text-slate-400">Cruzamento de Estação, Clima, Fase da Lua e Fisiologia das Espécies do Seu Acervo</p>
                            </div>
                        </div>
                        <button type="button" id="btn-procedure-modal-close" class="min-h-[40px] min-w-[40px] rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition">
                            <i data-lucide="x" class="w-4 h-4"></i>
                        </button>
                    </div>

                    <!-- Área Rolável Unificada (Banner + Filtros + Recomendações) -->
                    <div id="procedure-modal-scroll" class="flex-1 min-h-0 overflow-y-auto overscroll-contain">
                        <!-- Banner Cósmico & Climático em Tempo Real -->
                        <div id="procedure-cosmic-banner" class="p-4 bg-[#090d16] border-b border-slate-800"></div>

                        <!-- Filtros Rápidos por Tipo de Procedimento -->
                        <div class="p-3 bg-[#0c1220] border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
                            <div class="flex flex-wrap items-center gap-1.5" id="procedure-filter-chips">
                                <button type="button" data-proc-filter="ALL" class="proc-filter-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-600 text-slate-950 transition">Todas as Melhores</button>
                                <button type="button" data-proc-filter="ALPORQUIA" class="proc-filter-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition">Alporquia</button>
                                <button type="button" data-proc-filter="ESTAQUIA" class="proc-filter-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition">Estaquia</button>
                                <button type="button" data-proc-filter="RAIZES" class="proc-filter-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition">Poda & Lavagem de Raízes</button>
                                <button type="button" data-proc-filter="TRANSPLANTE" class="proc-filter-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition">Transplantes</button>
                                <button type="button" data-proc-filter="PODA_DRASTICA" class="proc-filter-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition">Poda Drástica</button>
                                <button type="button" data-proc-filter="PODA_RAMIFICACAO" class="proc-filter-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition">Pinçagem & Ramificação</button>
                                <button type="button" data-proc-filter="DESFOLHA" class="proc-filter-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition">Desfolha</button>
                                <button type="button" data-proc-filter="ESTRUTURA" class="proc-filter-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition">Aramação & Jin</button>
                                <button type="button" data-proc-filter="FITOSSANIDADE" class="proc-filter-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition">Calda Sulfocálcica</button>
                                <button type="button" data-proc-filter="NUTRICAO" class="proc-filter-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition">Nutrição &amp; Floração</button>
                            </div>
                            <div class="flex items-center gap-2 shrink-0 flex-wrap">
                                <select id="procedure-score-threshold" class="px-2 py-1.5 rounded-lg bg-[#090d16] border border-slate-700 text-xs text-emerald-300 font-mono focus:outline-none focus:border-cyan-500" title="Nível mínimo de compatibilidade astrobotânica">
                                    <option value="70">Score &ge; 70% (Seguro)</option>
                                    <option value="85">Score &ge; 85% (Ótimo)</option>
                                </select>
                                <button type="button" id="btn-proc-only-triple" class="px-2.5 py-1.5 rounded-lg bg-[#090d16] border border-slate-700 text-xs font-mono text-emerald-300 transition" title="Exibir apenas recomendações com Confluência Tripla (Lua + Estação + Espécie)">✦ Só Tripla</button>
                                <select id="procedure-plant-filter" class="px-2.5 py-1.5 rounded-lg bg-[#090d16] border border-slate-700 text-xs text-cyan-300 font-mono focus:outline-none focus:border-cyan-500">
                                    <option value="ALL">Todo o Acervo</option>
                                </select>
                                <select id="procedure-stage-filter" class="px-2 py-1.5 rounded-lg bg-[#090d16] border border-slate-700 text-xs text-amber-200 font-mono focus:outline-none focus:border-cyan-500" title="Filtrar por estágio de maturação">
                                    <option value="ALL">Todos Estágios</option>
                                    <option value="Bonsai">Bonsai</option>
                                    <option value="Pré-bonsai">Pré-bonsai</option>
                                    <option value="Muda">Muda</option>
                                    <option value="Yamadori">Yamadori</option>
                                </select>
                                <select id="procedure-bench-filter" class="px-2 py-1.5 rounded-lg bg-[#090d16] border border-slate-700 text-xs text-purple-200 font-mono focus:outline-none focus:border-cyan-500" title="Filtrar por bancada">
                                    <option value="ALL">Todas Bancadas</option>
                                </select>
                                <button type="button" id="btn-export-procedures-txt" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-200 text-xs font-mono transition" title="Exportar plano de procedimentos ideais (.txt)">.TXT</button>
                                <button type="button" id="btn-export-procedures-csv" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-emerald-300 text-xs font-mono transition" title="Exportar plano de procedimentos ideais (.csv)">.CSV</button>
                                <div class="text-xs text-slate-400 font-mono" id="procedure-match-count">0 recomendações</div>
                            </div>
                        </div>

                        <!-- Cards de Recomendações Cirúrgicas -->
                        <div id="procedure-recommendations-list" class="p-4 space-y-4"></div>
                    </div>
                </div>
            </div>

            <!-- MODAL DE HISTÓRICO GLOBAL DE PODAS & MANEJOS DO ACERVO -->
            <div id="bonsai-prune-history-modal" class="hidden fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 overflow-y-auto">
                <div class="bg-[#0f172a] border border-[#1e293b] rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
                    <div class="bg-[#0f172a] border-b border-[#1e293b] p-4 flex items-center justify-between shrink-0">
                        <div class="flex items-center gap-2.5">
                            <div class="p-2 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-300">
                                <i data-lucide="scissors" class="w-5 h-5"></i>
                            </div>
                            <div>
                                <h3 class="text-base sm:text-lg font-bold text-slate-100">Histórico Global de Podas &amp; Recuperação do Acervo</h3>
                                <p class="text-xs text-slate-400">Linha do tempo cronológica de podas, pinçagens, desfolhas e status de janela fisiológica (30 dias)</p>
                            </div>
                        </div>
                        <button type="button" id="btn-prune-history-close" class="min-h-[40px] min-w-[40px] rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center">
                            <i data-lucide="x" class="w-4 h-4"></i>
                        </button>
                    </div>
                    <div class="p-3 bg-[#090d16] border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 shrink-0">
                        <div class="flex flex-wrap items-center gap-1.5" id="prune-history-filter-bar">
                            <button type="button" data-ph-filter="PRUNING" class="ph-filter-btn px-3 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-600 text-slate-950">Podas / Pinçagens</button>
                            <button type="button" data-ph-filter="STRUCTURAL" class="ph-filter-btn px-3 py-1 rounded-lg text-xs font-mono bg-slate-800 text-slate-300 border border-slate-700">Aramação / Jin</button>
                            <button type="button" data-ph-filter="RECOVERY" class="ph-filter-btn px-3 py-1 rounded-lg text-xs font-mono bg-slate-800 text-slate-300 border border-slate-700">Em Recuperação (&lt;30/60d)</button>
                            <button type="button" data-ph-filter="READY" class="ph-filter-btn px-3 py-1 rounded-lg text-xs font-mono bg-slate-800 text-slate-300 border border-slate-700">Prontas p/ Refino (&ge;60d)</button>
                            <button type="button" data-ph-filter="ALL" class="ph-filter-btn px-3 py-1 rounded-lg text-xs font-mono bg-slate-800 text-slate-300 border border-slate-700">Todos Manejos</button>
                        </div>
                        <div class="flex flex-wrap items-center gap-2">
                            <select id="prune-history-bench" class="min-h-[32px] px-2 py-1 rounded-lg bg-[#0f172a] border border-slate-700 text-xs font-mono text-purple-200 focus:outline-none" title="Filtrar por bancada">
                                <option value="ALL">Todas Bancadas</option>
                            </select>
                            <select id="prune-history-moon" class="min-h-[32px] px-2 py-1 rounded-lg bg-[#0f172a] border border-slate-700 text-xs font-mono text-cyan-200 focus:outline-none" title="Filtrar por fase lunar na data do manejo">
                                <option value="ALL">Todas Luas</option>
                                <option value="NOVA">🌑 Lua Nova</option>
                                <option value="CRESCENTE">🌓 Lua Crescente</option>
                                <option value="CHEIA">🌕 Lua Cheia</option>
                                <option value="MINGUANTE">🌗 Lua Minguante</option>
                            </select>
                            <select id="prune-history-season" class="min-h-[32px] px-2 py-1 rounded-lg bg-[#0f172a] border border-slate-700 text-xs font-mono text-emerald-200 focus:outline-none" title="Filtrar por estação do ano na data do manejo">
                                <option value="ALL">Todas Estações</option>
                                <option value="Primavera">Primavera</option>
                                <option value="Verão">Verão</option>
                                <option value="Outono">Outono</option>
                                <option value="Inverno">Inverno</option>
                            </select>
                            <select id="prune-history-period" class="min-h-[32px] px-2 py-1 rounded-lg bg-[#0f172a] border border-slate-700 text-xs font-mono text-amber-300 focus:outline-none" title="Filtrar janela temporal">
                                <option value="ALL">Todo o Histórico</option>
                                <option value="30">Últimos 30 dias</option>
                                <option value="90">Últimos 90 dias</option>
                                <option value="180">Últimos 180 dias</option>
                            </select>
                            <input type="text" id="prune-history-search" placeholder="Filtrar espécie, ID ou bancada..."
                                class="min-h-[32px] px-2.5 py-1 rounded-lg bg-[#0f172a] border border-slate-700 text-xs text-slate-200 w-40 sm:w-48 focus:outline-none focus:border-cyan-400">
                            <button type="button" id="btn-export-prune-csv" class="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-mono font-bold text-xs flex items-center gap-1.5">
                                <i data-lucide="file-spreadsheet" class="w-3.5 h-3.5"></i>
                                <span>Exportar Podas (.csv)</span>
                            </button>
                        </div>
                    </div>
                    <div id="prune-history-kpi-bar" class="px-4 py-2.5 bg-[#0b111e] border-b border-slate-800/80 grid grid-cols-3 gap-2 text-xs font-mono shrink-0"></div>
                    <div class="px-4 py-2 bg-[#090d16] border-b border-slate-800/80 flex flex-wrap items-center gap-2 text-xs shrink-0">
                        <span class="text-[11px] font-mono text-emerald-300 font-semibold shrink-0">+ Poda Rápida:</span>
                        <select id="ph-quick-plant" class="min-h-[34px] max-w-[190px] px-2 py-1 rounded-lg bg-[#0f172a] border border-slate-700 text-xs text-slate-200 font-mono"></select>
                        <select id="ph-quick-type" class="min-h-[34px] px-2 py-1 rounded-lg bg-[#0f172a] border border-slate-700 text-xs text-emerald-300 font-mono">
                            <option value="Pinçagem de Refinamento de Copa">Pinçagem de Refinamento</option>
                            <option value="Poda de Ramificação Fina">Poda de Ramificação</option>
                            <option value="Poda Drástica / Rebaixamento">Poda Drástica / Rebaixamento</option>
                            <option value="Desfolha Seletiva de Verão">Desfolha Seletiva</option>
                            <option value="Poda Fitossanitária de Limpeza">Limpeza Fitossanitária</option>
                        </select>
                        <input type="date" id="ph-quick-date" class="min-h-[34px] px-2 py-1 rounded-lg bg-[#0f172a] border border-slate-700 text-xs font-mono text-cyan-200" title="Data da poda (padrão: hoje)">
                        <input type="text" id="ph-quick-note" placeholder="Observação (opcional)..." class="flex-1 min-w-[140px] min-h-[34px] px-2.5 py-1 rounded-lg bg-[#0f172a] border border-slate-700 text-xs text-slate-200">
                        <button type="button" id="btn-ph-quick-save" class="min-h-[34px] px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs transition shrink-0">
                            Registrar Poda
                        </button>
                    </div>
                    <div id="prune-history-list-body" class="flex-1 overflow-y-auto p-4 space-y-2.5"></div>
                </div>
            </div>

            <!-- MODAL DO CONSULTOR IA FITOTÉCNICO (CHAT EM TEMPO REAL + VISÃO MULTIMODAL + MEMÓRIA PERSISTENTE) -->
            <div id="bonsai-ai-chat-modal" class="hidden fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overscroll-contain">
                <div class="bg-[#0f172a] border border-indigo-500/35 rounded-2xl w-full max-w-4xl h-[92vh] max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
                    <!-- Cabeçalho Fixo -->
                    <div class="bg-[#0f172a] border-b border-[#1e293b] px-4 py-3 flex flex-wrap items-center justify-between gap-2 shrink-0">
                        <div class="flex items-center gap-2.5 min-w-0">
                            <div class="p-2 rounded-xl bg-indigo-500/15 border border-indigo-400/35 text-amber-300 shrink-0">
                                <i data-lucide="sparkles" class="w-5 h-5"></i>
                            </div>
                            <div class="min-w-0">
                                <div class="flex flex-wrap items-center gap-2">
                                    <h3 class="text-sm sm:text-base font-bold text-slate-100 truncate">Consultor IA Fitotécnico • Acervo &amp; Aba Bonsai</h3>
                                    <span id="ai-key-status-badge" class="px-2 py-0.5 rounded text-[10px] font-mono border bg-slate-800 text-slate-300 border-slate-700">Verificando chave...</span>
                                </div>
                                <p class="text-[11px] text-slate-400 truncate">Consciência em tempo real das suas plantas, Lua de hoje, 72 espécies e diagnóstico visual por foto</p>
                            </div>
                        </div>
                        <div class="flex flex-wrap items-center gap-1.5">
                            <select id="ai-chat-plant-focus" class="min-h-[36px] max-w-[180px] sm:max-w-[220px] px-2 py-1 rounded-lg bg-[#090d16] border border-slate-700 text-xs text-cyan-300 font-mono focus:outline-none focus:border-indigo-400" title="Focar conversa em uma planta específica ou em todo o acervo">
                                <option value="ALL">Foco: Todo o Acervo</option>
                            </select>
                            <select id="ai-chat-model-select" class="min-h-[36px] px-2 py-1 rounded-lg bg-[#090d16] border border-slate-700 text-xs text-indigo-200 font-mono focus:outline-none focus:border-indigo-400" title="Modelo Gemini">
                                <option value="gemini-4-hydrogen">Gemini 4 Hydrogen (Rápido)</option>
                                <option value="gemini-3.5-flash-lite">Gemini 3.5 Flash-Lite</option>
                                <option value="gemini-4-neon">Gemini 4 Neon (Preciso)</option>
                                <option value="gemini-4-carbon">Gemini 4 Carbon (Profundo)</option>
                            </select>
                            <button type="button" id="btn-ai-toggle-key" class="min-h-[36px] px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-200 text-xs font-mono flex items-center gap-1 transition" title="Configurar Gemini API Key gratuita">
                                <i data-lucide="key-round" class="w-3.5 h-3.5"></i>
                                <span class="hidden sm:inline">API Key</span>
                            </button>
                            <button type="button" id="btn-ai-new-chat" class="min-h-[36px] px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-rose-950/60 border border-slate-700 hover:border-rose-500/40 text-slate-300 hover:text-rose-200 text-xs font-mono flex items-center gap-1 transition" title="Iniciar nova conversa limpando o histórico atual">
                                <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i>
                                <span class="hidden sm:inline">Nova Conversa</span>
                            </button>
                            <button type="button" id="btn-ai-chat-close" class="min-h-[36px] min-w-[36px] rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition" title="Fechar Consultor IA">
                                <i data-lucide="x" class="w-4 h-4"></i>
                            </button>
                        </div>
                    </div>

                    <!-- Gaveta de Configuração da Gemini API Key (LocalStorage / Zero-Backend) -->
                    <div id="ai-key-drawer" class="hidden px-4 py-3 bg-indigo-950/35 border-b border-indigo-500/30 shrink-0 space-y-2">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                            <span class="text-slate-200 font-medium">🔑 Chave Gratuita Google Gemini (salva apenas neste navegador e incluída no seu backup <code class="text-cyan-300">.json</code>):</span>
                            <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer" class="text-amber-300 hover:text-amber-200 underline font-mono text-[11px] shrink-0">Gerar API Key grátis no Google AI Studio ↗</a>
                        </div>
                        <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                            <div class="relative flex-1">
                                <input type="password" id="ai-gemini-key-input" placeholder="Cole aqui sua Gemini API Key (AIza...)"
                                    class="w-full min-h-[40px] pl-3 pr-20 py-1.5 rounded-lg bg-[#090d16] border border-slate-700 text-xs font-mono text-slate-100 focus:outline-none focus:border-indigo-400">
                                <button type="button" id="btn-ai-key-visibility" class="absolute right-2 top-1.5 px-2 py-1 rounded bg-slate-800 text-[10px] font-mono text-slate-300 hover:text-white">Mostrar</button>
                            </div>
                            <button type="button" id="btn-ai-save-key" class="min-h-[40px] px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs transition shrink-0">Salvar Chave</button>
                        </div>
                    </div>

                    <!-- Chips de Perguntas Rápidas -->
                    <div class="px-4 py-2 bg-[#090d16] border-b border-slate-800/90 flex items-center gap-1.5 overflow-x-auto shrink-0">
                        <button type="button" data-ai-quick="Analise todo o meu acervo hoje: quais plantas estão com adubação, transplante, poda ou desarame mais urgentes e o que devo priorizar agora considerando a estação e a fase da Lua de hoje?" class="shrink-0 px-2.5 py-1 rounded-lg bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-[11px] text-cyan-200 transition">📋 Prioridades de hoje</button>
                        <button type="button" data-ai-quick="Monte um cronograma prático para os próximos 7 a 14 dias cruzando as fases da Lua com as necessidades reais das plantas das minhas bancadas." class="shrink-0 px-2.5 py-1 rounded-lg bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-[11px] text-amber-200 transition">🌙 Cronograma Lunar 14d</button>
                        <button type="button" data-ai-quick="__FOCUS_AUDIT__" class="shrink-0 px-2.5 py-1 rounded-lg bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-[11px] text-emerald-200 transition">🔍 Auditar planta em foco</button>
                        <button type="button" data-ai-quick="Vou anexar a foto de um exemplar. Faça um diagnóstico fitossanitário (folhas, vigor, substrato) e sugira próximos passos de poda, aramação e estilização." class="shrink-0 px-2.5 py-1 rounded-lg bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-[11px] text-indigo-200 transition">📷 Diagnóstico / Estilização por Foto</button>
                        <button type="button" data-ai-quick="Me explique de forma prática todas as funcionalidades desta aba Bonsai (Motor Astrobotânico, Manejo em Lote, Clonagem, Histórico Global de Podas, Guia de 72 Espécies e Backup) e dicas avançadas de uso." class="shrink-0 px-2.5 py-1 rounded-lg bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-[11px] text-slate-300 transition">🧭 Guia de funções da aba</button>
                    </div>

                    <!-- Área Rolável de Mensagens -->
                    <div id="ai-chat-messages" class="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 space-y-3 bg-[#080c14]"></div>

                    <!-- Compositor Multimodal Fixo na Base -->
                    <div class="p-3 bg-[#0f172a] border-t border-[#1e293b] shrink-0 space-y-2">
                        <div id="ai-photo-preview-bar" class="hidden flex items-center justify-between gap-2 bg-[#090d16] border border-indigo-500/40 rounded-xl p-2">
                            <div class="flex items-center gap-2.5 min-w-0">
                                <img id="ai-photo-preview-img" src="" alt="Prévia da foto da planta" class="w-12 h-12 object-cover rounded-lg border border-slate-700 shrink-0">
                                <div class="min-w-0">
                                    <p id="ai-photo-preview-name" class="text-xs font-medium text-indigo-200 truncate">Foto anexada</p>
                                    <p class="text-[10px] font-mono text-slate-400">Pronta para diagnóstico visual e análise estrutural</p>
                                </div>
                            </div>
                            <button type="button" id="btn-ai-remove-photo" class="px-2.5 py-1 rounded-lg bg-rose-950/60 hover:bg-rose-900/70 border border-rose-500/40 text-rose-200 text-xs font-mono shrink-0">× Remover</button>
                        </div>

                        <div class="flex items-end gap-2">
                            <input type="file" id="ai-photo-input" accept="image/*" class="hidden">
                            <button type="button" id="btn-ai-attach-photo" class="min-h-[44px] min-w-[44px] px-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-indigo-300 flex items-center justify-center gap-1.5 transition shrink-0" title="Anexar ou tirar foto da planta (ou cole imagem com Ctrl+V)">
                                <i data-lucide="camera" class="w-4 h-4"></i>
                                <span class="hidden sm:inline text-xs font-semibold">Foto</span>
                            </button>
                            <textarea id="ai-chat-input" rows="2" placeholder="Tire dúvidas sobre qualquer planta do seu acervo, cole/anexe foto ou pergunte sobre recursos da aba..."
                                class="flex-1 min-h-[44px] max-h-32 px-3 py-2 rounded-xl bg-[#090d16] border border-slate-700 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-400 resize-y"></textarea>
                            <button type="button" id="btn-ai-send" class="min-h-[44px] px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-lg shadow-indigo-950/50 transition shrink-0">
                                <i data-lucide="send" class="w-4 h-4"></i>
                                <span>Enviar</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        bindEvents();
    }

    // =========================================================================
    // 6. RENDERIZAÇÃO DE KPIS, CALENDÁRIO SAZONAL E PLANTAS
    // =========================================================================
    function renderKPIs() {
        const grid = document.getElementById('bonsai-kpi-grid');
        if (!grid) return;

        let fertOverdue = 0;
        let repotOverdue = 0;
        let wiringAlert = 0;
        let due7d = 0;
        const stageCounts = { Muda: 0, 'Pré-bonsai': 0, Bonsai: 0, Yamadori: 0 };

        plants.forEach((p) => {
            const m = computePlantMetrics(p);
            if (m.isFertOverdue) fertOverdue++;
            if (m.isRepotOverdue) repotOverdue++;
            if (m.wiringDiff !== null && (m.isWiringOverdue || m.wiringDiff <= 7)) wiringAlert++;
            if (m.isDue7d) due7d++;
            stageCounts[p.stage] = (stageCounts[p.stage] || 0) + 1;
        });

        grid.innerHTML = `
            <button type="button" data-kpi-filter="ALL" class="text-left bg-[#0f172a] hover:bg-slate-900 border ${filters.statusMode === 'ALL' ? 'border-cyan-500/60' : 'border-[#1e293b]'} rounded-xl p-3.5 transition">
                <div class="flex items-center justify-between text-xs text-slate-400">
                    <span>Total no Acervo</span>
                    <i data-lucide="trees" class="w-4 h-4 text-emerald-400"></i>
                </div>
                <div class="text-2xl font-mono font-bold text-slate-100 mt-1">${plants.length}</div>
                <div class="text-[11px] font-mono text-slate-400 mt-1 truncate">
                    ${stageCounts['Bonsai'] || 0} Bonsai • ${stageCounts['Pré-bonsai'] || 0} Pré • ${stageCounts['Muda'] || 0} Mudas
                </div>
            </button>

            <button type="button" data-kpi-filter="FERT_OVERDUE" class="text-left bg-[#0f172a] hover:bg-slate-900 border ${filters.statusMode === 'FERT_OVERDUE' ? 'border-rose-500' : 'border-[#1e293b]'} rounded-xl p-3.5 transition">
                <div class="flex items-center justify-between text-xs text-slate-400">
                    <span>Atrasadas Adubação</span>
                    <i data-lucide="sprout" class="w-4 h-4 ${fertOverdue > 0 ? 'text-rose-400' : 'text-slate-500'}"></i>
                </div>
                <div class="text-2xl font-mono font-bold ${fertOverdue > 0 ? 'text-rose-400' : 'text-emerald-400'} mt-1">${fertOverdue}</div>
                <div class="text-[11px] text-slate-400 mt-1">Nutrição vencida (30/45 dias)</div>
            </button>

            <button type="button" data-kpi-filter="WIRING_ALERT" class="text-left bg-[#0f172a] hover:bg-slate-900 border ${filters.statusMode === 'WIRING_ALERT' ? 'border-cyan-400' : 'border-[#1e293b]'} rounded-xl p-3.5 transition">
                <div class="flex items-center justify-between text-xs text-slate-400">
                    <span>Alertas de Aramação</span>
                    <i data-lucide="circle-dot" class="w-4 h-4 ${wiringAlert > 0 ? 'text-cyan-400' : 'text-slate-500'}"></i>
                </div>
                <div class="text-2xl font-mono font-bold ${wiringAlert > 0 ? 'text-cyan-300' : 'text-slate-300'} mt-1">${wiringAlert}</div>
                <div class="text-[11px] text-slate-400 mt-1">Desaramamento para evitar marcas</div>
            </button>

            <button type="button" data-kpi-filter="NEXT_7D" class="text-left bg-[#0f172a] hover:bg-slate-900 border ${filters.statusMode === 'NEXT_7D' ? 'border-amber-500' : 'border-[#1e293b]'} rounded-xl p-3.5 transition">
                <div class="flex items-center justify-between text-xs text-slate-400">
                    <span>Janela dos 7 Dias</span>
                    <i data-lucide="bell-ring" class="w-4 h-4 text-amber-400"></i>
                </div>
                <div class="text-2xl font-mono font-bold text-amber-300 mt-1">${due7d}</div>
                <div class="text-[11px] text-slate-400 mt-1">Intervenções programadas da semana</div>
            </button>
        `;

        grid.querySelectorAll('[data-kpi-filter]').forEach((btn) => {
            btn.addEventListener('click', () => {
                filters.statusMode = btn.getAttribute('data-kpi-filter');
                renderAll();
            });
        });
    }

    function updateMonthChipsUI() {
        document.querySelectorAll('.month-chip').forEach((btn) => {
            const idx = parseInt(btn.getAttribute('data-month-chip'), 10);
            const isAct = idx === selectedCalendarMonth;
            btn.className = `month-chip px-2.5 py-1 rounded-md text-[11px] font-mono transition whitespace-nowrap ${isAct ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm' : 'bg-[#090d16] text-slate-400 hover:text-slate-200 border border-slate-800'}`;
        });
    }

    function renderSeasonalPanel() {
        const container = document.getElementById('seasonal-content-container');
        if (!container) return;
        const C = global.VaultCore;

        const cal = SEASONAL_CALENDAR_SH[selectedCalendarMonth] || SEASONAL_CALENDAR_SH[new Date().getMonth()];
        const nowDate = new Date();
        const isCurrentMonth = selectedCalendarMonth === nowDate.getMonth() && selectedCalendarYear === nowDate.getFullYear();

        // Identifica no acervo as plantas que são das espécies em foco e as que estão na janela ideal de transplante do Guia Botânico
        const focusPlantsInCollection = plants.filter((p) =>
            cal.speciesInFocus.some((sp) => p.popularName.toLowerCase().includes(sp.toLowerCase()))
        );
        const repotWindowPlants = plants.filter((p) => {
            const g = findSpeciesGuideMatch(p);
            return Boolean(g && isMonthInRepotRangeText(g.repotSeason, cal.monthIndex) === true);
        });
        const lunarWindows = getMonthLunarWindows(selectedCalendarYear, cal.monthIndex);

        // Próximas intervenções agendadas no acervo (prioriza o mês e ano selecionados no calendário)
        const monthNumStr = String(cal.monthIndex + 1).padStart(2, '0');
        const yearMonthPrefix = `${selectedCalendarYear}-${monthNumStr}`;
        const scheduledInMonth = plants.filter((p) => p.nextInterventionDate && p.nextInterventionDate.startsWith(yearMonthPrefix));
        const upcomingInterventions = (scheduledInMonth.length > 0 ? scheduledInMonth : plants.filter((p) => p.nextInterventionDate))
            .slice()
            .sort((a, b) => a.nextInterventionDate.localeCompare(b.nextInterventionDate))
            .slice(0, 3);

        // Telemetria histórica de manejos executados neste mês/ano no acervo
        let monthPruneCount = 0;
        let monthFertCount = 0;
        let monthRepotCount = 0;
        const inRecoveryCount = collectGlobalPruningTimeline('RECOVERY', '').length;
        let wiringAlertCount = 0;
        plants.forEach((pl) => {
            const pm = computePlantMetrics(pl);
            if (pm.wiringDiff !== null && pm.wiringDiff <= 7) wiringAlertCount++;
            (pl.logs || []).forEach((lg) => {
                if (!lg || !lg.date || !lg.date.startsWith(yearMonthPrefix)) return;
                const low = String(lg.type || '').toLowerCase();
                if (low.includes('adub')) monthFertCount++;
                else if (low.includes('transplante') || low.includes('raiz') || low.includes('raíz')) monthRepotCount++;
                else if (isAerialPruneLogType(lg.type)) monthPruneCount++;
            });
        });

        container.innerHTML = `
            <div class="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-3 border-b border-slate-800/80 text-xs font-mono">
                <div class="flex items-center gap-1.5">
                    <span class="text-[11px] text-slate-400 uppercase tracking-wider">Ano Astrobotânico:</span>
                    <button type="button" id="btn-cal-year-prev" class="px-2 py-0.5 rounded bg-[#090d16] hover:bg-slate-800 border border-slate-700 text-slate-300">‹</button>
                    <strong class="text-cyan-300 px-1">${selectedCalendarYear}</strong>
                    <button type="button" id="btn-cal-year-next" class="px-2 py-0.5 rounded bg-[#090d16] hover:bg-slate-800 border border-slate-700 text-slate-300">›</button>
                    ${!isCurrentMonth ? `<button type="button" id="btn-cal-jump-today" class="ml-1 px-2 py-0.5 rounded bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-500/35 text-emerald-300 text-[10px]">Voltar p/ Mês Atual</button>` : ''}
                </div>
                <div class="flex items-center gap-2 flex-wrap">
                    <span class="text-[11px] text-slate-400">${cal.name} / ${selectedCalendarYear} • <strong class="text-emerald-300">${cal.season}</strong></span>
                    ${(() => {
                        const totalP = plants.length || 1;
                        const okFert = plants.filter(pl => !computePlantMetrics(pl).isFertOverdue).length;
                        const okRepot = plants.filter(pl => !computePlantMetrics(pl).isRepotOverdue).length;
                        const fertPct = Math.round((okFert / totalP) * 100);
                        const repotPct = Math.round((okRepot / totalP) * 100);
                        return `<span class="px-2 py-0.5 rounded bg-[#090d16] border border-slate-800 text-[10px] text-slate-300" title="Saúde fitotécnica do acervo">Adubação em dia: <strong class="text-emerald-300">${fertPct}%</strong> • Transplantes em dia: <strong class="text-cyan-300">${repotPct}%</strong></span>`;
                    })()}
                    <button type="button" id="btn-export-seasonal-month" class="px-2.5 py-1 rounded-lg bg-[#090d16] hover:bg-slate-800 border border-amber-500/35 text-amber-200 text-[11px] transition" title="Baixar roteiro fitotécnico de ${cal.name}/${selectedCalendarYear} (.txt)">
                        Exportar Roteiro do Mês
                    </button>
                </div>
            </div>
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
                <div class="lg:col-span-4 bg-[#090d16] border border-slate-800 rounded-xl p-3.5 flex flex-col justify-between">
                    <div>
                        <div class="flex items-center justify-between">
                            <span class="text-xs font-mono uppercase tracking-wider text-slate-400">Estação & Mês Vigente</span>
                            ${isCurrentMonth ? '<span class="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">MÊS ATUAL</span>' : ''}
                        </div>
                        <div class="flex items-center gap-2.5 mt-2">
                            <span class="text-xl sm:text-2xl font-bold text-slate-100">${cal.name}</span>
                            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold border ${cal.seasonBadgeCls}">${cal.season}</span>
                        </div>
                        <p class="text-xs text-slate-300 mt-2 italic">${cal.climateNotice}</p>
                        ${(() => {
                            const todayMoon = getMoonPhase(nowDate);
                            const cycPct = Math.min(100, Math.round((todayMoon.moonAge / 29.53) * 100));
                            return `
                                <div class="mt-2.5 p-2 rounded-lg bg-[#0f172a] border border-slate-800 space-y-1 text-[10px] font-mono">
                                    <div class="flex items-center justify-between">
                                        <span class="text-amber-300 font-bold">${isCurrentMonth ? 'Hoje' : 'Ref. Hoje'}: ${todayMoon.phaseName} (${todayMoon.illumination}%)</span>
                                        <span class="text-cyan-300">Próx.: ${todayMoon.nextPhaseName} em +${todayMoon.daysToNextPhase}d</span>
                                    </div>
                                    <div class="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                                        <div class="h-full bg-gradient-to-r from-slate-500 via-emerald-400 to-amber-400" style="width: ${cycPct}%"></div>
                                    </div>
                                </div>
                            `;
                        })()}
                    </div>

                    <div class="mt-3 pt-3 border-t border-slate-800 space-y-2">
                        <div>
                            <span class="text-[11px] font-mono uppercase tracking-wider text-slate-400 block mb-1">Espécies em Foco (clique p/ filtrar):</span>
                            <div class="flex flex-wrap gap-1">
                                ${cal.speciesInFocus.map((sp) => `<button type="button" data-seasonal-sp="${C.esc(sp)}" class="px-2 py-0.5 rounded text-[11px] bg-slate-800 hover:bg-cyan-950/60 hover:text-cyan-200 border border-slate-700/70 text-slate-300 font-medium transition">${C.esc(sp)}</button>`).join('')}
                            </div>
                        </div>
                        <div class="pt-2 border-t border-slate-800/70 text-[10px] font-mono text-slate-400 space-y-1">
                            <div class="flex items-center justify-between gap-2">
                                <span class="text-cyan-300 font-bold uppercase tracking-wider">Janelas Lunares em ${cal.name}:</span>
                                <button type="button" data-open-lunar-iso="${C.todayISO()}" class="px-1.5 py-0.5 rounded bg-cyan-950/60 hover:bg-cyan-900/60 border border-cyan-500/35 text-cyan-200 transition">Procedimento Hoje</button>
                            </div>
                            ${[
                                { key: 'NOVA', icon: '🌑', label: 'Nova (poda drástica/jin)', cls: 'text-slate-200 border-slate-700 bg-slate-900' },
                                { key: 'CRESCENTE', icon: '🌓', label: 'Crescente (alporquia/broto)', cls: 'text-emerald-300 border-emerald-500/30 bg-emerald-950/30' },
                                { key: 'CHEIA', icon: '🌕', label: 'Cheia (adubação/foliar)', cls: 'text-amber-300 border-amber-500/30 bg-amber-950/30' },
                                { key: 'MINGUANTE', icon: '🌗', label: 'Minguante (raízes/transplante)', cls: 'text-cyan-300 border-cyan-500/30 bg-cyan-950/30' }
                            ].map((w) => {
                                const days = lunarWindows[w.key] || [];
                                const rangeText = (lunarWindows.ranges && lunarWindows.ranges[w.key] && lunarWindows.ranges[w.key].length > 0)
                                    ? lunarWindows.ranges[w.key].join(', ')
                                    : (days.join(', ') || '—');
                                const firstDay = days[0];
                                const simISO = firstDay ? `${selectedCalendarYear}-${String(cal.monthIndex + 1).padStart(2, '0')}-${String(firstDay).padStart(2, '0')}` : '';
                                return `
                                    <div class="flex items-center justify-between gap-2">
                                        <span>${w.icon} ${w.label}: <strong class="${w.cls.split(' ')[0]}">dias ${rangeText}</strong></span>
                                        ${simISO ? `<button type="button" data-open-lunar-iso="${simISO}" class="px-1.5 py-0.5 rounded border ${w.cls} hover:brightness-125 transition shrink-0">Simular dia ${firstDay}</button>` : ''}
                                    </div>
                                `;
                            }).join('')}
                            ${Array.isArray(lunarWindows.days) && lunarWindows.days.length > 0 ? `
                                <div class="pt-1.5 space-y-1.5">
                                    <div class="grid grid-cols-8 sm:grid-cols-[repeat(16,minmax(0,1fr))] gap-1">
                                        ${lunarWindows.days.map((dInfo) => {
                                            const dISO = `${selectedCalendarYear}-${monthNumStr}-${String(dInfo.day).padStart(2, '0')}`;
                                            const isToday = isCurrentMonth && dInfo.day === nowDate.getDate();
                                            const hasSched = scheduledInMonth.some(sp => sp.nextInterventionDate === dISO);
                                            const dotClr = dInfo.phaseGroup === 'NOVA' ? 'bg-slate-800/90 text-slate-300 border-slate-700'
                                                : (dInfo.phaseGroup === 'CRESCENTE' ? 'bg-emerald-950/50 text-emerald-300 border-emerald-500/30'
                                                : (dInfo.phaseGroup === 'CHEIA' ? 'bg-amber-950/50 text-amber-300 border-amber-500/35'
                                                : 'bg-cyan-950/50 text-cyan-300 border-cyan-500/30'));
                                            return `<button type="button" data-open-lunar-iso="${dISO}" title="${C.formatDateBR(dISO)} • ${C.esc(dInfo.phaseName)} (${dInfo.illumination}%)${hasSched ? ' • Há manejo agendado' : ''}" class="py-0.5 rounded border text-center font-mono text-[9px] leading-tight transition hover:brightness-125 ${dotClr} ${isToday ? 'ring-1 ring-amber-400 font-bold' : ''} ${hasSched ? 'underline decoration-amber-400' : ''}">${dInfo.day}</button>`;
                                        }).join('')}
                                    </div>
                                    <div class="flex flex-wrap items-center justify-between gap-1 text-[9px] text-slate-500">
                                        <span>Ciclo lunar de ${cal.name}: 🌑 ${(lunarWindows.NOVA || []).length}d • 🌓 ${(lunarWindows.CRESCENTE || []).length}d • 🌕 ${(lunarWindows.CHEIA || []).length}d • 🌗 ${(lunarWindows.MINGUANTE || []).length}d</span>
                                        <span class="text-amber-300/80">Sublinhado = manejo agendado</span>
                                    </div>
                                </div>
                            ` : ''}
                        </div>
                    </div>
                </div>

                <div class="lg:col-span-8 bg-[#090d16] border border-slate-800 rounded-xl p-3.5 flex flex-col justify-between">
                    <div>
                        <span class="text-xs font-mono uppercase tracking-wider text-amber-300 font-semibold block mb-2">
                            Diretrizes Fitotécnicas Prioritárias de ${cal.name}:
                        </span>
                        <ul class="space-y-1.5 text-xs text-slate-300">
                            ${cal.priorities.map((item) => `
                                <li class="flex items-start gap-2">
                                    <i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5"></i>
                                    <span>${item}</span>
                                </li>
                            `).join('')}
                        </ul>

                        <!-- Matriz Sazonal de Prontidão (5 Eixos Fitotécnicos + Telemetria do Acervo) -->
                        <div class="mt-3 pt-2.5 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-[10px] font-mono">
                            ${(() => {
                                const s = cal.season;
                                const isWarm = s === 'Primavera' || s === 'Verão';
                                const isCold = s === 'Inverno';
                                const isMild = s === 'Outono';
                                const repotCnt = plants.filter(pl => computePlantMetrics(pl).isRepotOverdue).length;
                                const fertCnt = plants.filter(pl => computePlantMetrics(pl).isFertOverdue).length;
                                const wireCnt = plants.filter(pl => { const mw = computePlantMetrics(pl).wiringDiff; return mw !== null && mw <= 7; }).length;
                                const readyPruneCnt = collectGlobalPruningTimeline('READY', '').length;
                                const firstDayFor = (grp) => (lunarWindows[grp] && lunarWindows[grp][0]) ? `Dia ${lunarWindows[grp][0]} (${grp.slice(0, 4)})` : '';
                                const axes = [
                                    { label: 'Transplante', procCat: 'TRANSPLANTE', status: s === 'Primavera' || s === 'Inverno' ? 'IDEAL' : 'CAUTELA', note: repotCnt > 0 ? `${repotCnt} p/ transpl.` : (s === 'Inverno' ? 'Caducas/Coníf.' : (isWarm ? 'Tropicais' : 'Raiz proteg.')), moonHint: firstDayFor('MINGUANTE') },
                                    { label: 'Poda Drástica', procCat: 'PODA_DRASTICA', status: isCold || s === 'Outono' ? 'IDEAL' : 'CAUTELA', note: isCold ? 'Baixa seiva' : 'Selar cortes', moonHint: firstDayFor('NOVA') },
                                    { label: 'Pinçagem', procCat: 'PODA_RAMIFICACAO', status: isWarm ? 'IDEAL' : (isMild ? 'MODERADA' : 'PAUSAR'), note: `${readyPruneCnt} prontas ≥60d`, moonHint: firstDayFor('CRESCENTE') },
                                    { label: 'Aramação', procCat: 'ESTRUTURA', status: isMild || isCold ? 'IDEAL' : 'VIGIAR', note: wireCnt > 0 ? `${wireCnt} alerta(s)` : (isWarm ? 'Engrossa rápido' : 'Casca firme'), moonHint: firstDayFor('MINGUANTE') },
                                    { label: 'Adubação', procCat: 'NUTRICAO', status: isWarm || s === 'Outono' ? 'IDEAL' : 'REDUZIR', note: fertCnt > 0 ? `${fertCnt} atrasada(s)` : (isCold ? 'Dormência' : 'NPK/Bokashi'), moonHint: firstDayFor('CHEIA') }
                                ];
                                return axes.map((ax) => {
                                    const badge = ax.status === 'IDEAL'
                                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                                        : (ax.status === 'PAUSAR' || ax.status === 'REDUZIR'
                                            ? 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                                            : 'bg-amber-500/15 text-amber-300 border-amber-500/30');
                                    return `
                                        <button type="button" data-seasonal-proc-cat="${ax.procCat}" title="Abrir Procedimento Ideal filtrado em ${ax.label}${ax.moonHint ? ` • Melhor janela lunar: ${ax.moonHint}` : ''}" class="text-left p-1.5 rounded-lg bg-[#0f172a] hover:border-cyan-500/50 border border-slate-800 transition">
                                            <div class="text-slate-400 truncate">${ax.label}</div>
                                            <div class="mt-0.5 flex items-center justify-between gap-1">
                                                <span class="inline-block px-1 py-0.2 rounded border text-[9px] font-bold ${badge}">${ax.status}</span>
                                                ${ax.moonHint ? `<span class="text-[8px] text-cyan-300/90 truncate">${ax.moonHint}</span>` : ''}
                                            </div>
                                            <div class="text-slate-500 truncate mt-0.5">${ax.note}</div>
                                        </button>
                                    `;
                                }).join('');
                            })()}
                        </div>
                    </div>

                    <div class="mt-3 pt-2.5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span class="text-slate-400">
                            Exemplares deste grupo: <strong class="text-cyan-300">${focusPlantsInCollection.length} planta(s)</strong>
                            ${repotWindowPlants.length > 0 ? ` • <strong class="text-emerald-300">${repotWindowPlants.length} em janela de transplante</strong>` : ''}
                            ${scheduledInMonth.length > 0 ? ` • <strong class="text-amber-300">${scheduledInMonth.length} agendada(s) em ${cal.name}/${selectedCalendarYear}</strong>` : ''}
                            • <span class="font-mono text-[11px] text-emerald-300" title="Manejos registrados no histórico neste mês/ano">Histórico ${cal.name}/${selectedCalendarYear}: ${monthPruneCount} podas • ${monthFertCount} adub. • ${monthRepotCount} transp.</span>
                            ${(inRecoveryCount > 0 || wiringAlertCount > 0) ? ` • <span class="font-mono text-[11px] text-amber-300">Fisiologia ativa: ${inRecoveryCount > 0 ? `<button type="button" id="btn-seasonal-open-recovery" class="underline hover:text-amber-200">${inRecoveryCount} em repouso pós-poda</button>` : '0 em repouso'} • ${wiringAlertCount} alerta(s) arame</span>` : ''}
                        </span>
                        <div class="flex flex-wrap items-center gap-3">
                            ${repotWindowPlants.length > 0 ? `
                                <button type="button" id="btn-filter-repot-window" class="text-emerald-400 hover:text-emerald-300 font-medium underline flex items-center gap-1" title="Filtrar apenas plantas cujo Guia Botânico indica transplante em ${cal.name}">
                                    <span>Ver janela transplante (${repotWindowPlants.length})</span>
                                </button>
                            ` : ''}
                            ${focusPlantsInCollection.length > 0 ? `
                                <button type="button" id="btn-filter-seasonal-focus" class="text-cyan-400 hover:text-cyan-300 font-medium underline flex items-center gap-1">
                                    <span>Filtrar exemplares na lista</span>
                                    <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                                </button>
                            ` : ''}
                        </div>
                    </div>
                    ${(() => {
                        let mineralCnt = 0;
                        let organicCnt = 0;
                        plants.forEach((pl) => {
                            const sub = String(pl.substrate || '').toLowerCase();
                            if (sub.includes('caqueira') || sub.includes('pedrisco') || sub.includes('púmice') || sub.includes('akadama') || sub.includes('perlita')) mineralCnt++;
                            else organicCnt++;
                        });
                        const regaGuide = cal.season === 'Verão'
                            ? 'Rega intensa (1–2×/dia em substrato mineral drenante; checar vasos rasos/lajes à tarde).'
                            : (cal.season === 'Inverno'
                                ? 'Rega moderada pela manhã (checar umidade a 2 cm; evitar encharcamento noturno frio).'
                                : (cal.season === 'Primavera'
                                    ? 'Rega regular diária acompanhando brotação ativa e secagem rápida de superfície.'
                                    : 'Rega equilibrada matinal; reduzir gradualmente em caducas conforme queda foliar.'));
                        return `
                            <div class="mt-2.5 pt-2 border-t border-slate-800/70 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
                                <span><strong class="text-cyan-300">Regime Hídrico (${cal.season}):</strong> ${regaGuide}</span>
                                <span class="text-slate-300">Substratos: <strong class="text-emerald-300">${mineralCnt} drenante(s)</strong> • <strong class="text-amber-300">${organicCnt} misto/orgânico(s)</strong></span>
                            </div>
                        `;
                    })()}
                    ${(() => {
                        const outOfWindowPlants = [];
                        plants.forEach((pl) => {
                            const g = findSpeciesGuideMatch(pl);
                            if (g && g.repotSeason && isMonthInRepotRangeText(g.repotSeason, cal.monthIndex) === false) {
                                outOfWindowPlants.push(pl);
                            }
                        });
                        if (outOfWindowPlants.length === 0) return '';
                        const sampleNames = outOfWindowPlants.slice(0, 4).map(p => `${p.id} (${p.popularName.split('(')[0].trim()})`).join(', ');
                        const extra = outOfWindowPlants.length > 4 ? ` +${outOfWindowPlants.length - 4}` : '';
                        return `
                            <div class="mt-2 pt-2 border-t border-slate-800/70 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-amber-300/90">
                                <span>⚠ <strong>Cautela de Transplante em ${cal.name}:</strong> ${outOfWindowPlants.length} planta(s) fora da janela radicular ideal (${C.esc(sampleNames)}${extra}).</span>
                                <button type="button" data-seasonal-proc-cat="TRANSPLANTE" class="text-cyan-300 hover:text-cyan-200 underline shrink-0">Checar no Motor Astrobotânico →</button>
                            </div>
                        `;
                    })()}
                </div>
            </div>

            <!-- Resumo Anual de Manejos & Agendamentos (12 Meses) -->
            <div class="mt-3 pt-2.5 border-t border-slate-800/80 space-y-1.5">
                <div class="flex items-center justify-between text-[10px] font-mono text-slate-400">
                    <span class="uppercase tracking-wider text-cyan-300 font-semibold">Pulso Fitotécnico Anual (${selectedCalendarYear})</span>
                    <span>Clique no mês para inspecionar</span>
                </div>
                <div class="grid grid-cols-6 sm:grid-cols-12 gap-1 text-[10px] font-mono">
                    ${SEASONAL_CALENDAR_SH.map((cm) => {
                        const mPfx = `${selectedCalendarYear}-${String(cm.monthIndex + 1).padStart(2, '0')}`;
                        let evCnt = 0;
                        let schCnt = 0;
                        plants.forEach((pl) => {
                            if (pl.nextInterventionDate && pl.nextInterventionDate.startsWith(mPfx)) schCnt++;
                            (pl.logs || []).forEach((lg) => {
                                if (lg && lg.date && lg.date.startsWith(mPfx)) evCnt++;
                            });
                        });
                        const isCurM = cm.monthIndex === selectedCalendarMonth;
                        const hasAct = evCnt > 0 || schCnt > 0;
                        return `<button type="button" data-cal-jump-month="${cm.monthIndex}" title="${cm.name}/${selectedCalendarYear}: ${evCnt} registro(s) • ${schCnt} agendado(s)" class="px-1.5 py-1 rounded border text-center transition ${isCurM ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold' : (hasAct ? 'bg-emerald-950/35 border-emerald-500/35 text-emerald-200 hover:border-cyan-400' : 'bg-[#090d16] border-slate-800 text-slate-500 hover:text-slate-300')}">
                            <div>${cm.name.slice(0, 3)}</div>
                            <div class="text-[9px] ${schCnt > 0 ? 'text-amber-300' : 'text-slate-400'}">${evCnt}${schCnt > 0 ? `+${schCnt}` : ''}</div>
                        </button>`;
                    }).join('')}
                </div>
            </div>

            <!-- Próximas Intervenções Agendadas no Acervo -->
            ${upcomingInterventions.length > 0 ? `
                <div class="mt-3 pt-3 border-t border-slate-800/80 space-y-2">
                    <div class="flex items-center justify-between">
                        <span class="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-semibold flex items-center gap-1.5">
                            <i data-lucide="calendar-clock" class="w-3.5 h-3.5"></i>
                            <span>${scheduledInMonth.length > 0 ? `Intervenções Agendadas em ${cal.name}/${selectedCalendarYear}:` : `Próximas Intervenções Agendadas do Acervo:`}</span>
                        </span>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        ${upcomingInterventions.map((up) => {
                            const diff = C.daysDiffFromToday(up.nextInterventionDate);
                            return `
                                <div class="bg-[#090d16] border border-slate-800 rounded-lg p-2.5 flex items-center justify-between gap-2 text-xs">
                                    <div class="min-w-0">
                                        <div class="flex items-center gap-1.5">
                                            <span class="font-mono text-cyan-300 font-bold">${C.esc(up.id)}</span>
                                            <span class="text-slate-200 font-medium truncate">${C.esc(up.popularName)}</span>
                                        </div>
                                        <div class="text-[11px] text-amber-300/90 truncate mt-0.5">${C.esc(up.nextInterventionType || 'Manejo agendado')}</div>
                                        <div class="text-[10px] font-mono text-slate-400">${C.formatDateBR(up.nextInterventionDate)} (${diff === 0 ? 'Hoje' : diff > 0 ? `em ${diff}d` : `atrasado ${Math.abs(diff)}d`})</div>
                                    </div>
                                    <button type="button" data-complete-intervention="${C.esc(up.id)}" title="Marcar como concluído hoje"
                                        class="px-2 py-1 rounded bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-[10px] font-mono font-bold shrink-0 transition">
                                        Concluir
                                    </button>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            ` : ''}
        `;

        const btnYearPrev = document.getElementById('btn-cal-year-prev');
        const btnYearNext = document.getElementById('btn-cal-year-next');
        const btnOpenRec = document.getElementById('btn-seasonal-open-recovery');
        if (btnOpenRec) {
            btnOpenRec.addEventListener('click', () => {
                openPruneHistoryModal();
                renderPruneHistoryModal('RECOVERY');
            });
        }

        const btnJumpToday = document.getElementById('btn-cal-jump-today');
        const btnExportMonth = document.getElementById('btn-export-seasonal-month');
        if (btnYearPrev) btnYearPrev.addEventListener('click', () => { selectedCalendarYear -= 1; renderSeasonalPanel(); });
        if (btnYearNext) btnYearNext.addEventListener('click', () => { selectedCalendarYear += 1; renderSeasonalPanel(); });
        if (btnExportMonth) {
            btnExportMonth.addEventListener('click', () => {
                const lines = [
                    `CALENDÁRIO FITOTÉCNICO ASTROBOTÂNICO — ${cal.name.toUpperCase()} / ${selectedCalendarYear} (${cal.season})`,
                    `Clima Regional (Hemisfério Sul): ${cal.climateNotice}`,
                    '='.repeat(68),
                    'JANELAS LUNARES DO MÊS:',
                    `- Lua Nova (poda drástica / madeira morta): dias ${(lunarWindows.NOVA || []).join(', ') || '—'}`,
                    `- Lua Crescente (alporquia / estaquia / brotação): dias ${(lunarWindows.CRESCENTE || []).join(', ') || '—'}`,
                    `- Lua Cheia (adubação / nutrição foliar): dias ${(lunarWindows.CHEIA || []).join(', ') || '—'}`,
                    `- Lua Minguante (poda de raízes / transplantes): dias ${(lunarWindows.MINGUANTE || []).join(', ') || '—'}`,
                    '',
                    'DIRETRIZES PRIORITÁRIAS:',
                    ...cal.priorities.map((pr, idx) => `${idx + 1}. ${pr}`),
                    '',
                    `EXEMPLARES DO ACERVO EM FOCO (${focusPlantsInCollection.length}):`,
                    ...(focusPlantsInCollection.length > 0
                        ? focusPlantsInCollection.map(fp => `- [${fp.id}] ${fp.popularName} (${fp.stage}) • Bancada: ${fp.bench}`)
                        : ['- Nenhum exemplar cadastrado das espécies em foco neste mês.']),
                    '',
                    `JANELA IDEAL DE TRANSPLANTE EM ${cal.name.toUpperCase()} (${repotWindowPlants.length}):`,
                    ...(repotWindowPlants.length > 0
                        ? repotWindowPlants.map(rp => `- [${rp.id}] ${rp.popularName} (Últ. transplante: ${rp.lastRepot ? C.formatDateBR(rp.lastRepot) : 'S/R'})`)
                        : ['- Nenhum exemplar em janela específica de transplante neste mês.']),
                    '',
                    (() => {
                        const recList = collectGlobalPruningTimeline('RECOVERY', '');
                        if (recList.length === 0) return 'REPOUSO FISIOLÓGICO PÓS-PODA: Nenhuma planta bloqueada hoje.';
                        return ['REPOUSO FISIOLÓGICO PÓS-PODA (30d/60d):', ...recList.map(rr => `- [${rr.plantId}] ${rr.popularName}: ${rr.detail}`)].join('\n');
                    })(),
                    '',
                    `TELEMETRIA DO MÊS: ${monthPruneCount} podas • ${monthFertCount} adubações • ${monthRepotCount} transplantes registrados.`
                ].join('\n');
                const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `roteiro-bonsai-${selectedCalendarYear}-${monthNumStr}.txt`;
                document.body.appendChild(a);
                a.click();
                setTimeout(() => {
                    document.body.removeChild(a);
                    URL.revokeObjectURL(url);
                }, 250);
                C.toast(`Roteiro fitotécnico de ${cal.name}/${selectedCalendarYear} exportado!`, 'success');
            });
        }
        if (btnJumpToday) btnJumpToday.addEventListener('click', () => {
            const now = new Date();
            selectedCalendarYear = now.getFullYear();
            selectedCalendarMonth = now.getMonth();
            const mSel = document.getElementById('seasonal-month-select');
            if (mSel) mSel.value = String(selectedCalendarMonth);
            updateMonthChipsUI();
            renderSeasonalPanel();
        });

        const filterBtn = document.getElementById('btn-filter-seasonal-focus');
        if (filterBtn) {
            filterBtn.addEventListener('click', () => {
                filters.statusMode = 'SEASONAL_FOCUS';
                filters.search = '';
                const sIn = document.getElementById('bonsai-search');
                if (sIn) sIn.value = '';
                renderAll();
            });
        }

        const repotWinBtn = document.getElementById('btn-filter-repot-window');
        if (repotWinBtn) {
            repotWinBtn.addEventListener('click', () => {
                filters.statusMode = 'REPOT_WINDOW';
                filters.search = '';
                const sIn = document.getElementById('bonsai-search');
                if (sIn) sIn.value = '';
                renderAll();
                C.toast(`Exibindo ${repotWindowPlants.length} planta(s) em janela ideal de transplante para ${cal.name}.`, 'info', 2200);
            });
        }

        container.querySelectorAll('[data-seasonal-sp]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const sp = btn.getAttribute('data-seasonal-sp') || '';
                filters.statusMode = 'ALL';
                filters.search = sp;
                const sIn = document.getElementById('bonsai-search');
                if (sIn) sIn.value = sp;
                renderAll();
            });
        });

        container.querySelectorAll('[data-open-lunar-iso]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const iso = btn.getAttribute('data-open-lunar-iso');
                openProcedureModal(iso);
            });
        });

        container.querySelectorAll('[data-cal-jump-month]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const mIdx = parseInt(btn.getAttribute('data-cal-jump-month'), 10);
                if (!Number.isFinite(mIdx)) return;
                selectedCalendarMonth = mIdx;
                const mSel = document.getElementById('seasonal-month-select');
                if (mSel) mSel.value = String(mIdx);
                updateMonthChipsUI();
                renderSeasonalPanel();
            });
        });

        container.querySelectorAll('[data-seasonal-proc-cat]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const cat = btn.getAttribute('data-seasonal-proc-cat') || 'ALL';
                const targetMonthISO = `${selectedCalendarYear}-${String(cal.monthIndex + 1).padStart(2, '0')}-${isCurrentMonth ? String(nowDate.getDate()).padStart(2, '0') : '15'}`;
                openProcedureModal(targetMonthISO, cat);
            });
        });

        container.querySelectorAll('[data-complete-intervention]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-complete-intervention');
                const target = plants.find(p => p.id === id);
                if (!target) return;
                const today = C.todayISO();
                const type = target.nextInterventionType || 'Intervenção agendada';
                if (!Array.isArray(target.logs)) target.logs = [];
                target.logs.unshift({
                    date: today,
                    type: type,
                    detail: 'Concluído via painel sazonal'
                });
                target.nextInterventionDate = '';
                target.nextInterventionType = '';
                saveData(false);
                renderAll();
                C.toast(`Manejo de ${target.id} (${target.popularName}) marcado como concluído.`, 'success', 2200);
            });
        });

        C.refreshIcons(container);
    }

    function renderPlantList() {
        const container = document.getElementById('bonsai-list-container');
        if (!container) return;
        const C = global.VaultCore;

        const filtered = getFilteredPlants();

        if (filtered.length === 0) {
            container.innerHTML = `
                <div class="bg-[#0f172a] border border-[#1e293b] rounded-xl p-8 text-center text-slate-400">
                    <i data-lucide="sprout" class="w-10 h-10 mx-auto text-slate-600 mb-2"></i>
                    <p class="text-sm font-medium">Nenhum exemplar corresponde aos filtros selecionados.</p>
                    <p class="text-xs text-slate-500 mt-1">Altere a busca ou redefina o chip de status para exibir plantas.</p>
                </div>
            `;
            C.refreshIcons(container);
            return;
        }

        container.innerHTML = filtered.map(({ plant: p, m }) => {
            const checked = selectedIds.has(p.id);
            const borderHighlight = m.isAnyOverdue
                ? 'border-rose-500/40 bg-rose-950/10'
                : (m.wiringDiff !== null && m.wiringDiff <= 7 ? 'border-cyan-500/40 bg-cyan-950/10' : 'border-[#1e293b] bg-[#0f172a]');

            const pPruningLogs = (p.logs || []).filter(lg => lg.type && (lg.type.toLowerCase().includes('poda') || lg.type.toLowerCase().includes('pinçagem') || lg.type.toLowerCase().includes('desfolha')));
            const derivedLastPrune = p.lastPruning || (pPruningLogs.length > 0 ? pPruningLogs[0].date : '');
            const rawPruneDiff = derivedLastPrune ? C.daysDiffFromToday(derivedLastPrune) : null;
            const pruneDiff = rawPruneDiff !== null ? Math.abs(rawPruneDiff) : null;
            const pruneBadge = pruneDiff !== null
                ? (pruneDiff < 30
                    ? `<span class="ml-1.5 px-1.5 py-0.2 rounded text-[10px] font-mono bg-amber-500/15 text-amber-300 border border-amber-500/30 not-italic" title="Janela de recuperação de amido pós-poda (30d)">⏳ Poda há ${pruneDiff}d (recup.)</span>`
                    : `<span class="ml-1.5 px-1.5 py-0.2 rounded text-[10px] font-mono bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 not-italic">✂ Poda há ${pruneDiff}d</span>`)
                : '';

            return `
                <div class="border ${borderHighlight} rounded-xl p-3 sm:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3 transition">
                    <!-- Checkbox + Identificação da Planta -->
                    <div class="flex items-start gap-3 min-w-0 flex-1">
                        <label class="pt-1 flex items-center">
                            <input type="checkbox" data-plant-check="${C.esc(p.id)}" ${checked ? 'checked' : ''}
                                class="w-5 h-5 rounded border-slate-600 bg-slate-900 text-cyan-500 focus:ring-cyan-500 cursor-pointer">
                        </label>
                        <div class="min-w-0 flex-1">
                            <div class="flex flex-wrap items-center gap-1.5">
                                <span class="font-mono text-xs font-bold text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 px-1.5 py-0.5 rounded">${C.esc(p.id)}</span>
                                <span class="px-2 py-0.5 rounded text-[11px] font-medium border ${stageColorClass(p.stage)}">${C.esc(p.stage)}</span>
                                <span class="text-[11px] font-mono text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded">${C.esc(p.bench)}</span>
                            </div>
                            <div class="font-semibold text-sm sm:text-base text-slate-100 truncate mt-1">${C.esc(p.popularName)}</div>
                            <div class="text-xs italic text-slate-400 truncate">
                                ${C.esc(p.scientificName || p.pot)} • Vaso: ${C.esc(p.pot)}
                                ${pruneBadge}
                            </div>
                        </div>
                    </div>

                    <!-- Indicadores Fitotécnicos (Adubação / Transplante / Aramação) -->
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 flex-1 text-xs">
                        <div class="bg-[#090d16]/80 border border-slate-800/90 rounded-lg p-2">
                            <div class="flex items-center justify-between gap-1">
                                <span class="text-[11px] text-slate-400">Adubação (${p.fertCycleDays}d)</span>
                                ${formatStatusBadge(m.fertDiff, '')}
                            </div>
                            <div class="font-mono text-[11px] text-slate-300 mt-1">Últ.: ${C.formatDateBR(p.lastFertilization)} → Próx.: ${C.formatDateBR(m.nextFertIso)}</div>
                        </div>

                        <div class="bg-[#090d16]/80 border border-slate-800/90 rounded-lg p-2">
                            <div class="flex items-center justify-between gap-1">
                                <span class="text-[11px] text-slate-400">Transplante (${p.repotCycleMonths}m)</span>
                                ${formatStatusBadge(m.repotDiff, '')}
                            </div>
                            <div class="font-mono text-[11px] text-slate-300 mt-1">Últ.: ${C.formatDateBR(p.lastRepot)} • ${C.esc(p.substrate.slice(0, 24))}${p.substrate.length > 24 ? '…' : ''}</div>
                        </div>

                        <div class="bg-[#090d16]/80 border border-slate-800/90 rounded-lg p-2">
                            <div class="flex items-center justify-between gap-1">
                                <span class="text-[11px] text-slate-400">Aramação / Manejo</span>
                                ${p.wiringDueDate ? formatStatusBadge(m.wiringDiff, 'Desarame') : (p.nextInterventionDate ? formatStatusBadge(m.customDiff, '') : '<span class="text-[11px] font-mono text-slate-500">Livre</span>')}
                            </div>
                            <div class="text-[11px] text-slate-300 truncate mt-1" title="${C.esc(p.nextInterventionType || p.notes)}">
                                ${C.esc(p.nextInterventionType || p.notes || 'Sem pendência específica')}
                            </div>
                        </div>
                    </div>

                    <!-- Botões Rápidos Individuais -->
                    <div class="flex items-center justify-end gap-1.5 shrink-0 pt-1 lg:pt-0 border-t lg:border-t-0 border-slate-800/80">
                        <button type="button" data-quick-prune="${C.esc(p.id)}" title="Registrar Poda de Manutenção Hoje"
                            class="min-h-[42px] px-2.5 py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/30 border border-cyan-500/30 text-cyan-300 text-xs font-semibold flex items-center gap-1 transition">
                            <i data-lucide="scissors" class="w-3.5 h-3.5"></i>
                            <span>Poda</span>
                        </button>
                        <button type="button" data-quick-fert="${C.esc(p.id)}" title="Registrar Adubação Hoje (+${p.fertCycleDays}d)"
                            class="min-h-[42px] px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/30 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-1 transition">
                            <i data-lucide="sprout" class="w-3.5 h-3.5"></i>
                            <span>+${p.fertCycleDays}d</span>
                        </button>
                        <button type="button" data-ai-plant="${C.esc(p.id)}" title="Consultar IA Especialista sobre ${C.esc(p.id)} (${C.esc(p.popularName)})"
                            class="min-h-[42px] px-2.5 py-1.5 rounded-lg bg-indigo-500/15 hover:bg-indigo-500/30 border border-indigo-400/35 text-indigo-200 text-xs font-semibold flex items-center gap-1 transition">
                            <i data-lucide="sparkles" class="w-3.5 h-3.5 text-amber-300"></i>
                            <span>IA</span>
                        </button>
                        <button type="button" data-edit-plant="${C.esc(p.id)}" title="Abrir Ficha Completa / Clonar / Histórico"
                            class="min-h-[42px] px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-medium flex items-center gap-1 transition">
                            <i data-lucide="sliders-horizontal" class="w-3.5 h-3.5 text-cyan-400"></i>
                            <span>Ficha</span>
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        // Listeners
        container.querySelectorAll('[data-plant-check]').forEach((chk) => {
            chk.addEventListener('change', (e) => {
                const id = e.target.getAttribute('data-plant-check');
                if (e.target.checked) selectedIds.add(id);
                else selectedIds.delete(id);
                renderPlantList();
            });
        });

        container.querySelectorAll('[data-quick-prune]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-quick-prune');
                const target = plants.find((item) => item.id === id);
                if (!target) return;
                const today = C.todayISO();
                const moon = getMoonPhase();
                target.lastPruning = today;
                if (!Array.isArray(target.logs)) target.logs = [];
                target.logs.unshift({
                    date: today,
                    type: 'Poda de Manutenção / Pinçagem',
                    detail: `Poda rápida registrada sob ${moon.phaseName}`
                });
                saveData(false);
                renderAll();
                C.toast(`Poda rápida registrada em ${target.id} (${target.popularName}).`, 'success', 2200);
            });
        });

        container.querySelectorAll('[data-quick-fert]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-quick-fert');
                const target = plants.find((item) => item.id === id);
                if (!target) return;
                const today = C.todayISO();
                target.lastFertilization = today;
                target.logs.unshift({
                    date: today,
                    type: `Adubação (+${target.fertCycleDays}d)`,
                    detail: 'Adubação rápida individual registrada'
                });
                saveData(false);
                renderAll();
                C.toast(`${target.id} (${target.popularName}) adubada hoje (+${target.fertCycleDays}d).`, 'success', 2200);
            });
        });

        container.querySelectorAll('[data-ai-plant]').forEach((btn) => {
            btn.addEventListener('click', () => openAiChatModal(btn.getAttribute('data-ai-plant')));
        });

        container.querySelectorAll('[data-edit-plant]').forEach((btn) => {
            btn.addEventListener('click', () => openModal(btn.getAttribute('data-edit-plant')));
        });

        updateBatchBar();
        C.refreshIcons(container);
    }

    function updateBatchBar() {
        const bar = document.getElementById('bonsai-batch-bar');
        const cnt = document.getElementById('bonsai-batch-count');
        if (!bar || !cnt) return;
        if (selectedIds.size > 0) {
            bar.classList.remove('hidden');
            cnt.textContent = `${selectedIds.size} selecionada${selectedIds.size > 1 ? 's' : ''}`;
        } else {
            bar.classList.add('hidden');
        }
    }

    // =========================================================================
    // 7. MODAL DE CADASTRO / EDIÇÃO / HISTÓRICO
    // =========================================================================
    function populateModalSpeciesSelect(selectedValue) {
        const sel = document.getElementById('bf-popular');
        const customInput = document.getElementById('bf-popular-custom');
        if (!sel) return;
        const C = global.VaultCore;
        const speciesMap = new Map();
        SPECIES_GUIDE_DB.forEach((s) => {
            if (s.popular) speciesMap.set(s.popular.toLowerCase(), s.popular);
        });
        plants.forEach((p) => {
            const name = String(p.popularName || '').trim();
            if (name && !speciesMap.has(name.toLowerCase())) {
                speciesMap.set(name.toLowerCase(), name);
            }
        });
        const cleanSelected = String(selectedValue || '').trim();
        if (cleanSelected && !speciesMap.has(cleanSelected.toLowerCase())) {
            speciesMap.set(cleanSelected.toLowerCase(), cleanSelected);
        }

        const sorted = Array.from(speciesMap.values()).sort((a, b) => a.localeCompare(b, 'pt-BR'));
        const matchedValue = cleanSelected ? (speciesMap.get(cleanSelected.toLowerCase()) || cleanSelected) : '';

        sel.innerHTML =
            `<option value="" disabled ${!matchedValue ? 'selected' : ''}>Selecione uma espécie...</option>` +
            sorted.map((sp) => `<option value="${C.esc(sp)}" ${matchedValue === sp ? 'selected' : ''}>${C.esc(sp)}</option>`).join('') +
            `<option value="__NEW__">+ Acrescentar nova espécie...</option>`;

        if (matchedValue) sel.value = matchedValue;
        if (customInput) {
            customInput.value = '';
            customInput.required = false;
            customInput.classList.add('hidden');
        }
    }

    function populateModalBenchSelect(selectedValue) {
        const sel = document.getElementById('bf-bench');
        const customInput = document.getElementById('bf-bench-custom');
        if (!sel) return;
        const C = global.VaultCore;
        const benchMap = new Map();
        DEFAULT_BENCHES.forEach((b) => benchMap.set(b.toLowerCase(), b));
        plants.forEach((p) => {
            const b = String(p.bench || '').trim();
            if (b && !benchMap.has(b.toLowerCase())) {
                benchMap.set(b.toLowerCase(), b);
            }
        });
        const cleanSelected = String(selectedValue || '').trim();
        if (cleanSelected && !benchMap.has(cleanSelected.toLowerCase())) {
            benchMap.set(cleanSelected.toLowerCase(), cleanSelected);
        }

        const sorted = Array.from(benchMap.values()).sort((a, b) => a.localeCompare(b, 'pt-BR'));
        const matchedValue = cleanSelected ? (benchMap.get(cleanSelected.toLowerCase()) || cleanSelected) : sorted[0] || '';

        sel.innerHTML =
            sorted.map((bn) => `<option value="${C.esc(bn)}" ${matchedValue === bn ? 'selected' : ''}>${C.esc(bn)}</option>`).join('') +
            `<option value="__NEW__">+ Acrescentar nova bancada...</option>`;

        if (matchedValue) sel.value = matchedValue;
        if (customInput) {
            customInput.value = '';
            customInput.required = false;
            customInput.classList.add('hidden');
        }
    }

    function openModal(plantId) {
        const modal = document.getElementById('bonsai-modal');
        if (!modal) return;
        const C = global.VaultCore;
        editingId = plantId || null;
        const existing = editingId ? plants.find((p) => p.id === editingId) : null;

        document.getElementById('bonsai-modal-title').textContent = existing
            ? `Editar Exemplar ${existing.id} — ${existing.popularName}`
            : 'Cadastrar Nova Planta no Acervo';

        document.getElementById('bf-id').value = existing ? existing.id : generateNextId();
        populateModalSpeciesSelect(existing ? existing.popularName : '');
        document.getElementById('bf-scientific').value = existing ? existing.scientificName : '';
        populateModalBenchSelect(existing ? existing.bench : 'Bancada Sol Pleno A');
        document.getElementById('bf-stage').value = existing ? existing.stage : 'Pré-bonsai';
        document.getElementById('bf-pot').value = existing ? existing.pot : 'Treino';
        document.getElementById('bf-substrate').value = existing ? existing.substrate : SUBSTRATE_PRESETS[0];
        document.getElementById('bf-last-fert').value = existing ? existing.lastFertilization : C.todayISO();
        document.getElementById('bf-fert-cycle').value = String(existing ? existing.fertCycleDays : 30);
        document.getElementById('bf-last-repot').value = existing ? existing.lastRepot : C.todayISO();
        document.getElementById('bf-repot-cycle').value = String(existing ? existing.repotCycleMonths : 24);
        document.getElementById('bf-last-pruning').value = existing ? (existing.lastPruning || '') : '';
        document.getElementById('bf-last-styling').value = existing ? existing.lastStyling : '';
        document.getElementById('bf-wiring-due').value = existing ? existing.wiringDueDate : '';
        document.getElementById('bf-next-date').value = existing ? existing.nextInterventionDate : '';
        document.getElementById('bf-next-type').value = existing ? existing.nextInterventionType : '';
        document.getElementById('bf-notes').value = existing ? existing.notes : '';

        const clonePanel = document.getElementById('bonsai-clone-panel');
        const histSection = document.getElementById('bonsai-history-section');
        const delBtn = document.getElementById('btn-bf-delete-single');

        if (existing) {
            clonePanel.classList.remove('hidden');
            histSection.classList.remove('hidden');
            delBtn.classList.remove('hidden');
            renderModalLogs(existing);
        } else {
            clonePanel.classList.add('hidden');
            histSection.classList.add('hidden');
            delBtn.classList.add('hidden');
        }

        modal.classList.remove('hidden');
        C.refreshIcons(modal);
    }

    let modalLogsFilter = 'ALL';

    function renderModalLogs(plant) {
        const listEl = document.getElementById('bf-logs-list');
        if (!listEl) return;
        const C = global.VaultCore;
        if (!plant.logs || plant.logs.length === 0) {
            listEl.innerHTML = `<p class="text-xs text-slate-500 italic">Nenhum manejo registrado ainda.</p>`;
            return;
        }

        const pruningLogs = plant.logs.filter(lg => lg.type && (lg.type.toLowerCase().includes('poda') || lg.type.toLowerCase().includes('pinçagem') || lg.type.toLowerCase().includes('desfolha')));
        const fertLogs = plant.logs.filter(lg => lg.type && lg.type.toLowerCase().includes('adubação'));
        const repotLogs = plant.logs.filter(lg => lg.type && (lg.type.toLowerCase().includes('transplante') || lg.type.toLowerCase().includes('raiz')));

        let displayedLogs = plant.logs;
        if (modalLogsFilter === 'PRUNING') displayedLogs = pruningLogs;
        else if (modalLogsFilter === 'FERT') displayedLogs = fertLogs;
        else if (modalLogsFilter === 'REPOT') displayedLogs = repotLogs;

        const summaryHtml = `
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] font-mono text-slate-400 pb-1.5 border-b border-slate-800">
                <div class="flex items-center gap-2 flex-wrap">
                    <span>Histórico: <strong>${plant.logs.length}</strong> manejos (<strong>${pruningLogs.length}</strong> podas)</span>
                    <button type="button" id="btn-modal-quick-prune" class="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30 flex items-center gap-1 font-bold transition">
                        <span>✂️</span><span>+ Registrar Poda Hoje</span>
                    </button>
                </div>
                <div class="flex items-center gap-1 flex-wrap">
                    <button type="button" data-modal-log-filter="ALL" class="px-1.5 py-0.5 rounded text-[10px] ${modalLogsFilter === 'ALL' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold' : 'text-slate-400 hover:text-slate-200'}">Todos</button>
                    <button type="button" data-modal-log-filter="PRUNING" class="px-1.5 py-0.5 rounded text-[10px] ${modalLogsFilter === 'PRUNING' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold' : 'text-slate-400 hover:text-slate-200'}">Podas (${pruningLogs.length})</button>
                    <button type="button" data-modal-log-filter="FERT" class="px-1.5 py-0.5 rounded text-[10px] ${modalLogsFilter === 'FERT' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold' : 'text-slate-400 hover:text-slate-200'}">Adubação (${fertLogs.length})</button>
                    <button type="button" data-modal-log-filter="REPOT" class="px-1.5 py-0.5 rounded text-[10px] ${modalLogsFilter === 'REPOT' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold' : 'text-slate-400 hover:text-slate-200'}">Raízes (${repotLogs.length})</button>
                </div>
            </div>
        `;

        const logsHtml = displayedLogs.length === 0
            ? `<p class="text-xs text-slate-500 italic py-1">Nenhum registro nesta categoria.</p>`
            : displayedLogs.map((lg) => {
                const isPruning = lg.type && (lg.type.toLowerCase().includes('poda') || lg.type.toLowerCase().includes('pinçagem') || lg.type.toLowerCase().includes('desfolha'));
                const isFert = lg.type && lg.type.toLowerCase().includes('adubação');
                const isRepot = lg.type && (lg.type.toLowerCase().includes('transplante') || lg.type.toLowerCase().includes('raiz'));

                let badgeHtml = '';
                if (isPruning) badgeHtml = '<span class="px-1.5 py-0.2 rounded text-[10px] font-mono bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">Poda</span>';
                else if (isFert) badgeHtml = '<span class="px-1.5 py-0.2 rounded text-[10px] font-mono bg-amber-500/15 text-amber-300 border border-amber-500/30">Adubação</span>';
                else if (isRepot) badgeHtml = '<span class="px-1.5 py-0.2 rounded text-[10px] font-mono bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">Raízes</span>';

                return `
                    <div class="flex items-center justify-between gap-2 text-xs bg-[#090d16] border border-slate-800 rounded px-2.5 py-1.5">
                        <div class="flex items-center gap-1.5 flex-wrap">
                            <span class="font-mono text-cyan-400">${C.formatDateBR(lg.date)}</span>
                            ${badgeHtml}
                            <span class="font-semibold text-slate-200">${C.esc(lg.type)}</span>
                            <span class="text-slate-400">— ${C.esc(lg.detail)}</span>
                        </div>
                    </div>
                `;
            }).join('');

        listEl.innerHTML = summaryHtml + `<div class="space-y-1 mt-1.5">${logsHtml}</div>`;

        listEl.querySelectorAll('[data-modal-log-filter]').forEach((btn) => {
            btn.addEventListener('click', () => {
                modalLogsFilter = btn.getAttribute('data-modal-log-filter');
                renderModalLogs(plant);
            });
        });

        const btnPruneNow = listEl.querySelector('#btn-modal-quick-prune');
        if (btnPruneNow) {
            btnPruneNow.addEventListener('click', () => {
                const today = C.todayISO();
                const moon = getMoonPhase();
                plant.lastPruning = today;
                if (!Array.isArray(plant.logs)) plant.logs = [];
                plant.logs.unshift({
                    date: today,
                    type: 'Poda de Manutenção / Pinçagem',
                    detail: `Poda registrada no histórico sob ${moon.phaseName}`
                });
                saveData(false);
                renderModalLogs(plant);
                renderAll();
                C.toast(`Poda registrada hoje para ${plant.id} (${plant.popularName})!`, 'success', 2200);
            });
        }
    }

    function closeModal() {
        const modal = document.getElementById('bonsai-modal');
        if (modal) modal.classList.add('hidden');
        editingId = null;
    }

    // =========================================================================
    // 8. MODAL DO GUIA BOTÂNICO EXPANDIDO
    // =========================================================================
    let selectedGuideGroup = 'ALL';

    function normalizeBotanicalSearch(str) {
        return String(str || '')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/ph/g, 'f')
            .replace(/th/g, 't')
            .replace(/lh/g, 'li')
            .replace(/y/g, 'i')
            .replace(/([a-z])\1+/g, '$1');
    }

    function getGuideGroupBadgeClass(groupName) {
        switch (groupName) {
            case 'Nativa Brasileira':
                return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
            case 'Tropical & Subtropical':
                return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
            case 'Florífera & Frutífera':
                return 'bg-pink-500/15 text-pink-300 border-pink-500/30';
            case 'Conífera Clássica':
                return 'bg-teal-500/15 text-teal-300 border-teal-500/30';
            case 'Caducifólia & Temperada':
                return 'bg-orange-500/15 text-orange-300 border-orange-500/30';
            case 'Caudiciforme & Suculenta':
                return 'bg-purple-500/15 text-purple-300 border-purple-500/30';
            default:
                return 'bg-slate-700/40 text-slate-300 border-slate-600/40';
        }
    }

    function syncGuideGroupChips() {
        document.querySelectorAll('.guide-group-btn').forEach((btn) => {
            const grp = btn.getAttribute('data-guide-group');
            if (grp === selectedGuideGroup) {
                btn.className = 'guide-group-btn px-2.5 py-1 rounded-lg text-xs font-semibold bg-cyan-600 text-slate-950 transition';
            } else {
                btn.className = 'guide-group-btn px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition';
            }
        });
    }

    function openGuideModal() {
        const modal = document.getElementById('bonsai-guide-modal');
        if (!modal) return;
        selectedGuideGroup = 'ALL';
        const searchEl = document.getElementById('guide-search-input');
        if (searchEl) searchEl.value = '';
        syncGuideGroupChips();
        renderGuideSpeciesList('');
        modal.classList.remove('hidden');
        document.body.classList.add('overflow-hidden');
        const listEl = document.getElementById('guide-species-list');
        if (listEl) listEl.scrollTop = 0;
        global.VaultCore.refreshIcons(modal);
    }

    function closeGuideModal() {
        const modal = document.getElementById('bonsai-guide-modal');
        if (modal) modal.classList.add('hidden');
        document.body.classList.remove('overflow-hidden');
    }

    function renderGuideSpeciesList(query) {
        const listEl = document.getElementById('guide-species-list');
        if (!listEl) return;
        const C = global.VaultCore;
        const rawQ = String(query !== undefined ? query : (document.getElementById('guide-search-input')?.value || '')).trim();
        const normQ = normalizeBotanicalSearch(rawQ);
        const tokens = normQ ? normQ.split(/\s+/).filter(Boolean) : [];

        const filtered = SPECIES_GUIDE_DB
            .filter((s) => {
                if (selectedGuideGroup !== 'ALL' && s.group !== selectedGuideGroup) return false;
                if (tokens.length === 0) return true;
                const haystack = normalizeBotanicalSearch(
                    `${s.popular} ${s.scientific} ${s.family} ${s.group || ''} ${s.origin} ${s.substrate} ${s.pruningGuide} ${s.fertGuide || ''} ${s.references || ''}`
                );
                return tokens.every((tk) => haystack.includes(tk));
            })
            .slice()
            .sort((a, b) => a.popular.localeCompare(b.popular, 'pt-BR'));

        const countEl = document.getElementById('guide-results-count');
        if (countEl) {
            countEl.textContent = filtered.length === SPECIES_GUIDE_DB.length
                ? `${SPECIES_GUIDE_DB.length} espécies`
                : `${filtered.length} de ${SPECIES_GUIDE_DB.length}`;
        }

        if (filtered.length === 0) {
            listEl.innerHTML = `<p class="text-center text-slate-500 py-6 text-sm">Nenhuma espécie encontrada para "${C.esc(rawQ)}" neste filtro.</p>`;
            return;
        }

        listEl.innerHTML = filtered.map((s) => `
            <div class="bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 space-y-3">
                <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-800 pb-2.5">
                    <div>
                        <div class="flex flex-wrap items-center gap-2">
                            <h4 class="text-base font-bold text-slate-100">${C.esc(s.popular)}</h4>
                            <span class="px-2 py-0.5 rounded text-[11px] font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">${C.esc(s.family)}</span>
                            ${s.group ? `<span class="px-2 py-0.5 rounded text-[10px] font-mono border ${getGuideGroupBadgeClass(s.group)}">${C.esc(s.group)}</span>` : ''}
                        </div>
                        <p class="text-xs italic text-slate-400 mt-0.5">${C.esc(s.scientific)} • ${C.esc(s.origin)}</p>
                    </div>
                    <button type="button" data-use-species="${C.esc(s.popular)}" class="min-h-[36px] px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition shrink-0">
                        <i data-lucide="plus-circle" class="w-3.5 h-3.5"></i>
                        <span>Cadastrar com estes parâmetros</span>
                    </button>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                    <div class="bg-[#090d16] border border-slate-800 rounded-lg p-2.5">
                        <span class="text-[11px] font-mono uppercase tracking-wider text-amber-300 block mb-1">Sol &amp; Rega:</span>
                        <p class="text-slate-300"><strong class="text-slate-200">Sol:</strong> ${C.esc(s.sun)}</p>
                        <p class="text-slate-300 mt-1"><strong class="text-slate-200">Rega:</strong> ${C.esc(s.water)}</p>
                    </div>

                    <div class="bg-[#090d16] border border-slate-800 rounded-lg p-2.5">
                        <span class="text-[11px] font-mono uppercase tracking-wider text-cyan-300 block mb-1">Transplante &amp; Solo:</span>
                        <p class="text-slate-300"><strong class="text-slate-200">Época:</strong> ${C.esc(s.repotSeason)} <span class="text-cyan-400 font-mono">(${s.repotCycleMonths || 24}m)</span></p>
                        <p class="text-slate-300 mt-1"><strong class="text-slate-200">Substrato:</strong> ${C.esc(s.substrate)}</p>
                    </div>

                    <div class="bg-[#090d16] border border-slate-800 rounded-lg p-2.5">
                        <span class="text-[11px] font-mono uppercase tracking-wider text-emerald-300 block mb-1">Poda &amp; Ramificação:</span>
                        <p class="text-slate-300">${C.esc(s.pruningGuide)}</p>
                    </div>
                </div>

                <div class="bg-[#090d16]/80 border border-slate-800/80 rounded-lg p-2.5 text-xs space-y-1.5">
                    ${s.fertGuide ? `<p class="text-slate-300"><strong class="text-amber-300">Nutrição &amp; Adubação:</strong> ${C.esc(s.fertGuide)}</p>` : ''}
                    <p class="text-slate-300"><strong class="text-cyan-300">Aramação &amp; Modelagem:</strong> ${C.esc(s.wiringGuide)}</p>
                    <p class="text-slate-300"><strong class="text-rose-300">Sensibilidades &amp; Fitossanidade:</strong> ${C.esc(s.sensitivities)}</p>
                    ${s.references ? `<p class="text-slate-400 pt-1 border-t border-slate-800/80 text-[11px]"><strong class="text-indigo-300 font-mono">Referências:</strong> ${C.esc(s.references)}</p>` : ''}
                </div>
            </div>
        `).join('');

        listEl.querySelectorAll('[data-use-species]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const spName = btn.getAttribute('data-use-species');
                const found = SPECIES_GUIDE_DB.find((s) => s.popular === spName);
                if (!found) return;
                closeGuideModal();
                openModal(null);
                document.getElementById('bf-popular').value = found.popular;
                document.getElementById('bf-scientific').value = found.scientific;
                document.getElementById('bf-substrate').value = found.substrate;
                document.getElementById('bf-repot-cycle').value = String(found.repotCycleMonths || 24);
                document.getElementById('bf-notes').value = `Guia Fitotécnico: ${found.pruningGuide} | Nutrição: ${found.fertGuide || ''} | Ref.: ${found.references || ''}`;
            });
        });

        C.refreshIcons(listEl);
    }

    // =========================================================================
    // 8.1. MODAL DO PROCEDIMENTO IDEAL (ASTROBOTÂNICA EM AÇÃO)
    // =========================================================================
    function openProcedureModal(initialDateISO = null, initialCategory = 'ALL') {
        const modal = document.getElementById('bonsai-procedure-modal');
        if (!modal) return;
        currentProcedureFilter = initialCategory || 'ALL';
        selectedProcedureDateISO = (initialDateISO && /^\d{4}-\d{2}-\d{2}$/.test(initialDateISO))
            ? initialDateISO
            : global.VaultCore.todayISO();
        renderProcedureModal(currentProcedureFilter);
        modal.classList.remove('hidden');
        document.body.classList.add('overflow-hidden');
        const scrollEl = document.getElementById('procedure-modal-scroll');
        if (scrollEl) scrollEl.scrollTop = 0;
        global.VaultCore.refreshIcons(modal);
    }

    function closeProcedureModal() {
        const modal = document.getElementById('bonsai-procedure-modal');
        if (modal) modal.classList.add('hidden');
        document.body.classList.remove('overflow-hidden');
    }

    function renderProcedureModal(filterCategory = 'ALL') {
        currentProcedureFilter = filterCategory;
        const C = global.VaultCore;
        const targetISO = selectedProcedureDateISO || C.todayISO();
        const today = /^\d{4}-\d{2}-\d{2}$/.test(targetISO) ? new Date(targetISO + 'T12:00:00') : new Date();
        const moon = getMoonPhase(today);
        const seasonInfo = getSeasonAndClimate(today);

        document.querySelectorAll('.proc-filter-btn').forEach((btn) => {
            const cat = btn.getAttribute('data-proc-filter');
            if (cat === filterCategory) {
                btn.className = 'proc-filter-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-600 text-slate-950 transition';
            } else {
                btn.className = 'proc-filter-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition';
            }
        });

        const bannerEl = document.getElementById('procedure-cosmic-banner');
        if (bannerEl) {
            bannerEl.innerHTML = `
                <div class="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-800/80 text-xs font-mono">
                    <div class="flex items-center gap-2 flex-wrap">
                        <span class="text-slate-400">Simular Data da Intervenção:</span>
                        <input type="date" id="proc-target-date" value="${C.esc(targetISO)}" class="px-2.5 py-1 rounded-lg bg-[#0f172a] border border-cyan-500/40 text-cyan-200 text-xs font-mono">
                        <button type="button" data-proc-date-offset="0" class="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700">Hoje</button>
                        <button type="button" data-proc-date-offset="3" class="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700">+3d</button>
                        <button type="button" data-proc-date-offset="7" class="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700">+7d</button>
                        <button type="button" data-proc-date-offset="14" class="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700">+14d</button>
                        <button type="button" id="btn-proc-next-moon" class="px-2 py-1 rounded bg-cyan-950/60 hover:bg-cyan-900/60 text-cyan-200 border border-cyan-500/35" title="Saltar para o início da próxima fase lunar">Próx. ${C.esc(moon.nextPhaseName)} (+${Math.max(1, Math.ceil(moon.daysToNextPhase))}d)</button>
                    </div>
                    <div class="flex items-center gap-1 flex-wrap">
                        ${['NOVA', 'CRESCENTE', 'CHEIA', 'MINGUANTE'].map((grp) => {
                            const grpLabels = { NOVA: '🌑 Nova', CRESCENTE: '🌓 Cresc.', CHEIA: '🌕 Cheia', MINGUANTE: '🌗 Ming.' };
                            const isCur = moon.phaseGroup === grp;
                            return `<button type="button" data-proc-jump-moongroup="${grp}" class="px-2 py-0.5 rounded text-[10px] border transition ${isCur ? 'bg-amber-500/25 text-amber-200 border-amber-400/50 font-bold' : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-700'}" title="Saltar para o próximo dia de Lua ${grp}">${grpLabels[grp]}</button>`;
                        }).join('')}
                        <span class="text-[11px] text-emerald-400 ml-1">Astrobotânica Ativa</span>
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-12 gap-3.5">
                    <div class="md:col-span-5 bg-[#0f172a] border border-[#1e293b] rounded-xl p-3.5 flex flex-col justify-between">
                        <div>
                            <div class="flex items-center justify-between">
                                <span class="text-[11px] font-mono uppercase tracking-wider text-slate-400">Fase Lunar em ${C.formatDateBR(targetISO)}</span>
                                <div class="flex items-center gap-1">
                                    <span class="px-2 py-0.5 rounded text-[10px] font-bold font-mono ${moon.badgeCls}">${moon.moonAge}d do ciclo</span>
                                    <span class="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">Janela: +${moon.optimalWindowDays}d até ${moon.nextPhaseName}</span>
                                </div>
                            </div>
                            <div class="flex items-center gap-2.5 mt-2">
                                <i data-lucide="${moon.phaseIcon}" class="w-6 h-6 text-amber-300"></i>
                                <div>
                                    <h4 class="text-base sm:text-lg font-bold text-slate-100">${moon.phaseName}</h4>
                                    <span class="text-xs text-slate-400 font-mono">${moon.illumination}% do disco iluminado</span>
                                </div>
                            </div>
                        </div>
                        <div class="mt-2.5 pt-2.5 border-t border-slate-800 space-y-2 text-xs text-slate-300">
                            <div><strong class="text-amber-300">Fisiologia Vascular:</strong> ${moon.sapDynamic}</div>
                            <div class="space-y-1">
                                <div class="flex items-center justify-between text-[10px] font-mono text-slate-400">
                                    <span>Ciclo Sinódico (${moon.moonAge}d / 29,5d)</span>
                                    <span class="text-cyan-300">${Math.round((moon.moonAge / 29.53) * 100)}% do ciclo</span>
                                </div>
                                <div class="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                                    <div class="h-full bg-gradient-to-r from-slate-500 via-emerald-400 via-amber-400 to-cyan-400" style="width: ${Math.min(100, Math.round((moon.moonAge / 29.53) * 100))}%"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="md:col-span-7 bg-[#0f172a] border border-[#1e293b] rounded-xl p-3.5 flex flex-col justify-between">
                        <div>
                            <div class="flex items-center justify-between">
                                <span class="text-[11px] font-mono uppercase tracking-wider text-slate-400">Contexto Sazonal & Agroclimático</span>
                                <span class="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">Hemisfério Sul • Brasil</span>
                            </div>
                            <div class="flex items-center gap-2.5 mt-2">
                                <i data-lucide="sun-medium" class="w-6 h-6 text-emerald-400"></i>
                                <div>
                                    <h4 class="text-base sm:text-lg font-bold text-slate-100">${seasonInfo.season} (${C.formatDateBR(targetISO)})</h4>
                                    <p class="text-xs text-slate-300 italic">${seasonInfo.climate}</p>
                                </div>
                            </div>
                        </div>
                        <div class="mt-2.5 pt-2.5 border-t border-slate-800 text-xs text-slate-300 flex items-center justify-between">
                            <span><strong class="text-cyan-300">Acervo Analisado:</strong> ${plants.length} plantas ativas</span>
                            <span class="text-slate-400">Cruzamento fisiológico multivariado</span>
                        </div>
                    </div>
                </div>

                <!-- Previsão Astrobotânica dos Próximos 14 Dias -->
                <div class="mt-3.5 pt-3 border-t border-slate-800/90 space-y-2">
                    <span class="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-semibold block">
                        Planejamento Fitotécnico das Próximas 2 Semanas (Clique para simular a janela):
                    </span>
                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        ${[3, 7, 10, 14].map((offset) => {
                            const offISO = C.addDaysISO(C.todayISO(), offset);
                            const d = new Date(offISO + 'T12:00:00');
                            const mForecast = getMoonPhase(d);
                            let reco = '';
                            if (mForecast.phaseGroup === 'CRESCENTE') reco = 'Alporquias, estaquia e brotação';
                            else if (mForecast.phaseGroup === 'CHEIA') reco = 'Turgor alto: nutrição foliar e solo';
                            else if (mForecast.phaseGroup === 'MINGUANTE') reco = 'Poda de raízes e transplantes';
                            else reco = 'Poda drástica e esculturas';
                            return `
                                <button type="button" data-proc-date-offset="${offset}" class="text-left bg-[#0f172a] hover:border-cyan-500/50 border ${targetISO === offISO ? 'border-cyan-400' : 'border-slate-800'} rounded-lg p-2.5 text-xs space-y-1 transition">
                                    <div class="flex items-center justify-between text-[10px] font-mono">
                                        <span class="text-slate-400">+${offset}d (${C.formatDateBR(offISO)})</span>
                                        <span class="px-1.5 py-0.2 rounded ${mForecast.badgeCls}">${mForecast.phaseGroup}</span>
                                    </div>
                                    <div class="font-bold text-slate-200 text-[11px] truncate">${mForecast.phaseName}</div>
                                    <div class="text-[10px] text-emerald-400 truncate">${reco}</div>
                                </button>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;

            const dateInp = document.getElementById('proc-target-date');
            if (dateInp) {
                dateInp.addEventListener('change', (e) => {
                    if (e.target.value) {
                        selectedProcedureDateISO = e.target.value;
                        renderProcedureModal(currentProcedureFilter);
                    }
                });
            }
            bannerEl.querySelectorAll('[data-proc-date-offset]').forEach((btn) => {
                btn.addEventListener('click', () => {
                    const off = parseInt(btn.getAttribute('data-proc-date-offset'), 10) || 0;
                    selectedProcedureDateISO = C.addDaysISO(C.todayISO(), off);
                    renderProcedureModal(currentProcedureFilter);
                });
            });
            const btnNextMoon = document.getElementById('btn-proc-next-moon');
            if (btnNextMoon) {
                btnNextMoon.addEventListener('click', () => {
                    const jumpDays = Math.max(1, Math.ceil(moon.daysToNextPhase));
                    selectedProcedureDateISO = C.addDaysISO(targetISO, jumpDays);
                    renderProcedureModal(currentProcedureFilter);
                });
            }
            bannerEl.querySelectorAll('[data-proc-jump-moongroup]').forEach((btn) => {
                btn.addEventListener('click', () => {
                    const wantGrp = btn.getAttribute('data-proc-jump-moongroup');
                    const baseSearch = C.todayISO();
                    for (let dOff = 0; dOff <= 30; dOff++) {
                        const isoCand = C.addDaysISO(baseSearch, dOff);
                        const gm = getMoonPhase(new Date(isoCand + 'T12:00:00'));
                        if (gm.phaseGroup === wantGrp) {
                            selectedProcedureDateISO = isoCand;
                            renderProcedureModal(currentProcedureFilter);
                            return;
                        }
                    }
                });
            });
        }

        const plantFilterSel = document.getElementById('procedure-plant-filter');
        const selectedPlantId = plantFilterSel ? plantFilterSel.value : 'ALL';
        if (plantFilterSel) {
            const optsHtml = '<option value="ALL">Todo o Acervo (' + plants.length + ')</option>' +
                plants.map((pl) => `<option value="${C.esc(pl.id)}" ${selectedPlantId === pl.id ? 'selected' : ''}>[${C.esc(pl.id)}] ${C.esc(pl.popularName)}</option>`).join('');
            plantFilterSel.innerHTML = optsHtml;
            plantFilterSel.value = plants.some(pl => pl.id === selectedPlantId) ? selectedPlantId : 'ALL';
            plantFilterSel.onchange = () => renderProcedureModal(currentProcedureFilter);
        }

        const thresholdSel = document.getElementById('procedure-score-threshold');
        if (thresholdSel) {
            thresholdSel.value = String(procedureMinScore);
            thresholdSel.onchange = () => {
                procedureMinScore = parseInt(thresholdSel.value, 10) || 70;
                renderProcedureModal(currentProcedureFilter);
            };
        }

        const btnOnlyTriple = document.getElementById('btn-proc-only-triple');
        if (btnOnlyTriple) {
            btnOnlyTriple.className = procedureOnlyTriple
                ? 'px-2.5 py-1.5 rounded-lg bg-emerald-500/25 border border-emerald-400 text-xs font-mono text-emerald-200 font-bold transition'
                : 'px-2.5 py-1.5 rounded-lg bg-[#090d16] border border-slate-700 text-xs font-mono text-emerald-300 transition';
            btnOnlyTriple.onclick = () => {
                procedureOnlyTriple = !procedureOnlyTriple;
                renderProcedureModal(currentProcedureFilter);
            };
        }

        const allMatches = evaluateIdealProcedures(plants, today);
        const matchesFilterCat = (cat) => {
            if (filterCategory === 'ALL') return true;
            if (filterCategory === 'PODA_RAMIFICACAO') return cat === 'PODA_RAMIFICACAO' || cat === 'PINCAGEM';
            if (filterCategory === 'ESTRUTURA') return cat === 'ESTRUTURA' || cat === 'MADEIRA_MORTA';
            if (filterCategory === 'FITOSSANIDADE') return cat === 'FITOSSANIDADE' || cat === 'FITOSSANITARIO';
            return cat === filterCategory;
        };
        const stageFilterSel = document.getElementById('procedure-stage-filter');
        const activeStageFilter = stageFilterSel ? stageFilterSel.value : 'ALL';
        if (stageFilterSel) {
            stageFilterSel.onchange = () => renderProcedureModal(currentProcedureFilter);
        }

        const benchFilterSel = document.getElementById('procedure-bench-filter');
        const prevBench = benchFilterSel ? benchFilterSel.value : 'ALL';
        if (benchFilterSel) {
            const benches = Array.from(new Set(plants.map(pl => pl.bench).filter(Boolean))).sort();
            benchFilterSel.innerHTML = '<option value="ALL">Todas Bancadas</option>' +
                benches.map(b => `<option value="${C.esc(b)}" ${prevBench === b ? 'selected' : ''}>${C.esc(b)}</option>`).join('');
            benchFilterSel.value = benches.includes(prevBench) ? prevBench : 'ALL';
            benchFilterSel.onchange = () => renderProcedureModal(currentProcedureFilter);
        }
        const activeBenchFilter = benchFilterSel ? benchFilterSel.value : 'ALL';

        const activePlantFilter = plantFilterSel ? plantFilterSel.value : 'ALL';
        const filtered = allMatches.filter((m) =>
            m.score >= procedureMinScore &&
            (!procedureOnlyTriple || m.isTripleConfluence) &&
            matchesFilterCat(m.procedure.category) &&
            (activePlantFilter === 'ALL' || m.plant.id === activePlantFilter) &&
            (activeStageFilter === 'ALL' || m.plant.stage === activeStageFilter) &&
            (activeBenchFilter === 'ALL' || m.plant.bench === activeBenchFilter)
        );

        const btnExportProcCsv = document.getElementById('btn-export-procedures-csv');
        if (btnExportProcCsv) {
            btnExportProcCsv.onclick = () => {
                if (filtered.length === 0) {
                    C.toast('Nenhum procedimento recomendado para exportar neste filtro.', 'warning');
                    return;
                }
                const headers = ['Score (%)', 'Confluência Tripla', 'ID Planta', 'Espécie', 'Estágio', 'Bancada', 'Procedimento', 'Categoria', 'Lua', 'Estação', 'Justificativa'];
                const rows = filtered.slice(0, 60).map((r) => [
                    r.score,
                    r.isTripleConfluence ? 'Sim' : 'Não',
                    r.plant.id,
                    r.plant.popularName,
                    r.plant.stage,
                    r.plant.bench,
                    r.procedure.title,
                    r.procedure.category,
                    r.moon.phaseName,
                    r.seasonInfo.season,
                    r.whyNow
                ]);
                C.exportCSV(`plano-fitotecnico-${targetISO}.csv`, headers, rows);
                C.toast(`Plano CSV (${Math.min(60, filtered.length)} recomendações) exportado!`, 'success');
            };
        }

        const btnExportProc = document.getElementById('btn-export-procedures-txt');
        if (btnExportProc) {
            btnExportProc.onclick = () => {
                if (filtered.length === 0) {
                    C.toast('Nenhum procedimento recomendado para exportar neste filtro.', 'warning');
                    return;
                }
                const lines = [
                    `PLANO FITOTÉCNICO ASTROBOTÂNICO — NEXUS VAULT (${C.formatDateBR(targetISO)})`,
                    `Fase Lunar: ${moon.phaseName} (${moon.illumination}% • ${moon.phaseGroup}) | Estação: ${seasonInfo.season}`,
                    `Limiar de Compatibilidade: ≥ ${procedureMinScore}% | Recomendações: ${filtered.length}`,
                    '='.repeat(68),
                    ...filtered.slice(0, 40).map((r, i) => `${i + 1}. [${r.score}%] [${r.plant.id}] ${r.plant.popularName} -> ${r.procedure.title}\n   Motivo: ${r.whyNow}`)
                ].join('\n\n');
                const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `plano-fitotecnico-${targetISO}.txt`;
                document.body.appendChild(a);
                a.click();
                setTimeout(() => {
                    document.body.removeChild(a);
                    URL.revokeObjectURL(url);
                }, 250);
                C.toast(`Plano com ${Math.min(40, filtered.length)} procedimento(s) exportado!`, 'success');
            };
        }

        const countEl = document.getElementById('procedure-match-count');
        if (countEl) {
            const uniquePlants = new Set(filtered.map(r => r.plant.id)).size;
            const tripleCnt = filtered.filter(r => r.isTripleConfluence).length;
            countEl.textContent = `${filtered.length} intervenção(ões) em ${uniquePlants} planta(s)${tripleCnt > 0 ? ` • ${tripleCnt} Confluência Tripla` : ''}`;
        }

        const listEl = document.getElementById('procedure-recommendations-list');
        if (!listEl) return;

        if (filtered.length === 0) {
            const upcomingWin = findNextIdealWindows(activePlantFilter, filterCategory, targetISO, 32);
            listEl.innerHTML = `
                <div class="p-6 text-center bg-[#090d16] border border-slate-800 rounded-xl space-y-3">
                    <i data-lucide="info" class="w-8 h-8 text-slate-500 mx-auto"></i>
                    <p class="text-sm font-semibold text-slate-300">Nenhuma intervenção com janela perfeita nesta categoria na data selecionada.</p>
                    <p class="text-xs text-slate-500">A combinação de fase lunar e estágio das plantas não atinge o limiar selecionado de ${procedureMinScore}% para esta categoria.</p>
                    ${upcomingWin.length > 0 ? `
                        <div class="pt-3 border-t border-slate-800/80 text-left max-w-2xl mx-auto space-y-2">
                            <div class="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-semibold">Próximas Janelas Ideais Detectadas (Próx. 32 dias):</div>
                            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                ${upcomingWin.map((w) => `
                                    <button type="button" data-jump-win-iso="${w.dateISO}" class="text-left p-2.5 rounded-lg bg-[#0f172a] hover:border-cyan-400 border border-slate-800 text-xs space-y-1 transition">
                                        <div class="flex items-center justify-between font-mono text-[10px]">
                                            <span class="text-cyan-300 font-bold">${C.formatDateBR(w.dateISO)} (+${w.offset}d)</span>
                                            <span class="text-emerald-300">${w.score}%</span>
                                        </div>
                                        <div class="font-semibold text-slate-200 truncate">${C.esc(w.procTitle)}</div>
                                        <div class="text-[10px] text-slate-400 truncate">${C.esc(w.moonName)} • ${C.esc(w.plantName)}</div>
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                    ` : ''}
                </div>
            `;
            listEl.querySelectorAll('[data-jump-win-iso]').forEach((btn) => {
                btn.addEventListener('click', () => {
                    selectedProcedureDateISO = btn.getAttribute('data-jump-win-iso');
                    renderProcedureModal(currentProcedureFilter);
                });
            });
            C.refreshIcons(listEl);
            return;
        }

        listEl.innerHTML = filtered.map((rec, idx) => {
            const p = rec.plant;
            const proc = rec.procedure;
            const isTop = idx === 0 && filterCategory === 'ALL';

            return `
                <div class="bg-[#0f172a] border ${isTop ? 'border-cyan-500/50 shadow-lg shadow-cyan-950/30' : 'border-[#1e293b]'} rounded-xl p-4 space-y-3.5">
                    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 border-b border-slate-800 pb-3">
                        <div class="flex items-center gap-2.5 flex-wrap">
                            <span class="px-2.5 py-1 rounded-lg text-xs font-mono font-bold ${rec.score >= 90 ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'}">
                                ${rec.score}% COMPATIBILIDADE
                            </span>
                            <span class="px-2 py-0.5 rounded text-xs font-mono border ${proc.categoryBadge}">
                                ${C.esc(proc.title)}
                            </span>
                            ${rec.isTripleConfluence ? '<span class="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-emerald-500/20 text-emerald-200 border border-emerald-400/40" title="Lua + Estação + Espécie perfeitamente alinhadas">✦ CONFLUÊNCIA TRIPLA</span>' : ''}
                            ${isTop ? '<span class="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-amber-500/20 text-amber-300 border border-amber-500/40">★ MELHOR JANELA CIRÚRGICA DE HOJE</span>' : ''}
                        </div>

                        <div class="text-xs font-mono text-slate-400">
                            Exemplar Alvo: <strong class="text-slate-100 font-semibold">[${p.id}] ${C.esc(p.popularName)}</strong>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
                        <div class="lg:col-span-4 bg-[#090d16] border border-slate-800 rounded-lg p-3 space-y-2">
                            <div class="flex items-center justify-between">
                                <span class="text-xs font-bold text-slate-100">${C.esc(p.popularName)}</span>
                                <span class="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-slate-300 font-mono">${p.stage}</span>
                            </div>
                            <p class="text-[11px] italic text-slate-400">${C.esc(p.scientificName)}</p>
                            <div class="text-xs text-slate-300 space-y-1 pt-1 border-t border-slate-800/80">
                                <p><strong class="text-slate-400">Bancada:</strong> ${C.esc(p.bench)}</p>
                                <p><strong class="text-slate-400">Vaso Atual:</strong> ${C.esc(p.pot)}</p>
                                <p><strong class="text-slate-400">Último Transplante:</strong> ${C.formatDateBR(p.lastRepot)}</p>
                                <p><strong class="text-slate-400">Última Adubação:</strong> ${C.formatDateBR(p.lastFertilization)}</p>
                                ${rec.physiologyMeta ? `
                                    <div class="flex flex-wrap gap-1 pt-1 text-[10px] font-mono">
                                        ${rec.physiologyMeta.daysSinceLastPrune !== null ? `<span class="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-emerald-300">Poda há ${rec.physiologyMeta.daysSinceLastPrune}d</span>` : ''}
                                        ${rec.physiologyMeta.daysSinceLastRepot !== null ? `<span class="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-cyan-300">Transpl. há ${rec.physiologyMeta.daysSinceLastRepot}d</span>` : ''}
                                        ${rec.physiologyMeta.wiringDiffAtTarget !== null ? `<span class="px-1.5 py-0.5 rounded bg-slate-900 border ${rec.physiologyMeta.wiringDiffAtTarget <= 7 ? 'border-amber-500/40 text-amber-300' : 'border-slate-700 text-slate-300'}">Arame: ${rec.physiologyMeta.wiringDiffAtTarget <= 0 ? `venc. ${Math.abs(rec.physiologyMeta.wiringDiffAtTarget)}d` : `${rec.physiologyMeta.wiringDiffAtTarget}d`}</span>` : ''}
                                    </div>
                                ` : ''}
                            </div>
                        </div>

                        <div class="lg:col-span-8 bg-[#090d16] border border-slate-800 rounded-lg p-3 space-y-2.5 flex flex-col justify-between">
                            <div>
                                <span class="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-semibold block mb-1">
                                    Confluência Cósmica & Biológica (Por Que Agora?):
                                </span>
                                <p class="text-xs text-slate-200 leading-relaxed">${rec.whyNow}</p>
                                ${rec.scoreBreakdown ? `
                                    <div class="flex flex-wrap gap-1.5 mt-2 text-[10px] font-mono">
                                        <span class="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-amber-300">Lua: ${rec.scoreBreakdown.moon >= 0 ? '+' : ''}${rec.scoreBreakdown.moon}</span>
                                        <span class="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-emerald-300">Estação: ${rec.scoreBreakdown.season >= 0 ? '+' : ''}${rec.scoreBreakdown.season}</span>
                                        <span class="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-cyan-300">Espécie: ${rec.scoreBreakdown.species >= 0 ? '+' : ''}${rec.scoreBreakdown.species}</span>
                                        <span class="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300">Estágio: ${rec.scoreBreakdown.stage >= 0 ? '+' : ''}${rec.scoreBreakdown.stage}</span>
                                        ${rec.scoreBreakdown.history !== 0 ? `<span class="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-purple-300">Histórico: ${rec.scoreBreakdown.history >= 0 ? '+' : ''}${rec.scoreBreakdown.history}</span>` : ''}
                                        ${rec.scoreBreakdown.pot ? `<span class="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-amber-200">Vaso/Substrato: ${rec.scoreBreakdown.pot >= 0 ? '+' : ''}${rec.scoreBreakdown.pot}</span>` : ''}
                                        ${rec.scoreBreakdown.schedule ? `<span class="px-1.5 py-0.5 rounded bg-slate-900 border border-cyan-500/40 text-cyan-200">Agenda: +${rec.scoreBreakdown.schedule}</span>` : ''}
                                    </div>
                                ` : ''}
                                ${rec.guideTip ? `
                                    <div class="mt-2 p-2.5 rounded-lg bg-cyan-950/30 border border-cyan-500/30 text-xs text-cyan-100 flex items-start gap-2">
                                        <i data-lucide="book-open" class="w-4 h-4 text-cyan-400 shrink-0 mt-0.5"></i>
                                        <span><strong class="text-cyan-300">Guia Botânico da Espécie:</strong> ${C.esc(rec.guideTip)}</span>
                                    </div>
                                ` : ''}
                                ${rec.sapBleedWarning ? `
                                    <div class="mt-2.5 p-2.5 rounded-lg bg-rose-950/40 border border-rose-500/40 text-xs text-rose-200 flex items-start gap-2">
                                        <i data-lucide="alert-triangle" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
                                        <span>${C.esc(rec.sapBleedWarning)}</span>
                                    </div>
                                ` : ''}
                                ${rec.sunburnWarning ? `
                                    <div class="mt-2 p-2.5 rounded-lg bg-amber-950/40 border border-amber-500/40 text-xs text-amber-200 flex items-start gap-2">
                                        <i data-lucide="sun" class="w-4 h-4 text-amber-400 shrink-0 mt-0.5"></i>
                                        <span>${C.esc(rec.sunburnWarning)}</span>
                                    </div>
                                ` : ''}
                                ${rec.physiologicalLockWarning ? `
                                    <div class="mt-2 p-2.5 rounded-lg bg-rose-950/50 border border-rose-500/50 text-xs text-rose-200 flex items-start gap-2">
                                        <i data-lucide="shield-alert" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
                                        <span>${C.esc(rec.physiologicalLockWarning)}</span>
                                    </div>
                                ` : ''}
                                ${rec.wiringTensionWarning ? `
                                    <div class="mt-2 p-2.5 rounded-lg bg-amber-950/35 border border-amber-500/40 text-xs text-amber-200 flex items-start gap-2">
                                        <i data-lucide="circle-dot" class="w-4 h-4 text-amber-400 shrink-0 mt-0.5"></i>
                                        <span>${C.esc(rec.wiringTensionWarning)}</span>
                                    </div>
                                ` : ''}
                                ${rec.floweringWarning ? `
                                    <div class="mt-2 p-2.5 rounded-lg bg-purple-950/35 border border-purple-500/40 text-xs text-purple-200 flex items-start gap-2">
                                        <i data-lucide="flower-2" class="w-4 h-4 text-purple-400 shrink-0 mt-0.5"></i>
                                        <span>${C.esc(rec.floweringWarning)}</span>
                                    </div>
                                ` : ''}
                            </div>

                            <div class="pt-2 border-t border-slate-800/80">
                                <span class="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-semibold block mb-1">
                                    Insumos e Ferramentas Recomendadas:
                                </span>
                                <p class="text-xs text-slate-400">${C.esc(proc.tools)}</p>
                            </div>
                        </div>
                    </div>

                    <div class="bg-[#090d16]/70 border border-slate-800/80 rounded-lg p-3 space-y-2">
                        <span class="text-[11px] font-mono uppercase tracking-wider text-emerald-300 font-semibold block">
                            Protocolo de Execução Passo a Passo:
                        </span>
                        <ol class="list-decimal list-inside space-y-1 text-xs text-slate-300 leading-relaxed">
                            ${proc.steps.map((st) => `<li>${C.esc(st)}</li>`).join('')}
                        </ol>
                    </div>

                    <div class="flex flex-wrap items-center justify-end gap-2.5 pt-2 border-t border-slate-800">
                        <button type="button" data-sched-proc="${p.id}" data-proc-title="${C.esc(proc.title)}" class="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition">
                            <i data-lucide="clock" class="w-3.5 h-3.5 text-amber-400"></i>
                            <span>${targetISO !== C.todayISO() ? `Agendar p/ ${C.formatDateBR(targetISO)}` : 'Agendar p/ +3d'}</span>
                        </button>
                        <button type="button" data-apply-proc="${p.id}" data-proc-title="${C.esc(proc.title)}" data-proc-cat="${proc.category}" class="min-h-[38px] px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-xs font-bold flex items-center gap-1.5 shadow-md transition">
                            <i data-lucide="check" class="w-4 h-4"></i>
                            <span>Registrar Execução no Histórico de ${p.id}</span>
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        listEl.querySelectorAll('[data-apply-proc]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const pId = btn.getAttribute('data-apply-proc');
                const pTitle = btn.getAttribute('data-proc-title');
                const pCat = btn.getAttribute('data-proc-cat');
                applyProcedureToPlant(pId, pTitle, pCat);
            });
        });

        listEl.querySelectorAll('[data-sched-proc]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const pId = btn.getAttribute('data-sched-proc');
                const pTitle = btn.getAttribute('data-proc-title');
                scheduleProcedureForPlant(pId, pTitle, targetISO);
            });
        });

        C.refreshIcons(listEl);
        if (bannerEl) C.refreshIcons(bannerEl);
    }

    function applyProcedureToPlant(plantId, procTitle, procCat) {
        const C = global.VaultCore;
        const target = plants.find((p) => p.id === plantId);
        if (!target) return;

        const moon = getMoonPhase();
        const seasonInfo = getSeasonAndClimate();

        if (procCat === 'TRANSPLANTE' || procCat === 'RAIZES') {
            target.lastRepot = C.todayISO();
        } else if (procCat === 'ESTRUTURA' || procCat === 'MADEIRA_MORTA') {
            target.lastStyling = C.todayISO();
            const lowTitle = String(procTitle || '').toLowerCase();
            if (lowTitle.includes('desaram')) {
                target.wiringDueDate = '';
            } else if (lowTitle.includes('arama') && !target.wiringDueDate) {
                const wireDays = (seasonInfo.season === 'Primavera' || seasonInfo.season === 'Verão') ? 45 : 90;
                target.wiringDueDate = C.addDaysISO(C.todayISO(), wireDays);
            }
        } else if (procCat === 'PODA_DRASTICA' || procCat === 'PODA_RAMIFICACAO' || procCat === 'DESFOLHA' || procCat === 'PINCAGEM') {
            target.lastPruning = C.todayISO();
        } else if (procCat === 'NUTRICAO') {
            target.lastFertilization = C.todayISO();
        }

        if (!Array.isArray(target.logs)) target.logs = [];
        target.logs.unshift({
            date: C.todayISO(),
            type: procTitle,
            detail: `Procedimento ideal executado sob alinhamento fitotécnico de ${moon.phaseName} (${seasonInfo.season}).`
        });

        saveData(false);
        renderAll();
        const procModal = document.getElementById('bonsai-procedure-modal');
        if (procModal && !procModal.classList.contains('hidden')) {
            renderProcedureModal(currentProcedureFilter);
        }
        C.toast(`Intervenção '${procTitle}' registrada com sucesso no histórico de ${target.popularName} (${target.id})!`, 'success', 3000);
    }

    function scheduleProcedureForPlant(plantId, procTitle, targetDateISO = null) {
        const C = global.VaultCore;
        const target = plants.find((p) => p.id === plantId);
        if (!target) return;

        const schedDate = (targetDateISO && targetDateISO !== C.todayISO())
            ? targetDateISO
            : C.addDaysISO(C.todayISO(), 3);
        target.nextInterventionDate = schedDate;
        target.nextInterventionType = procTitle;

        saveData(false);
        renderAll();
        renderProcedureModal(currentProcedureFilter);
        C.toast(`Intervenção '${procTitle}' agendada para ${C.formatDateBR(schedDate)} em ${target.popularName}!`, 'info', 2500);
    }

    // =========================================================================
    // 8.2. MODAL DE HISTÓRICO GLOBAL DE PODAS & RECUPERAÇÃO DO ACERVO
    // =========================================================================
    let currentPruneHistoryFilter = 'PRUNING';
    let currentPruneHistoryQuery = '';
    let currentPruneHistoryPeriodDays = 'ALL';
    let currentPruneHistoryBench = 'ALL';
    let currentPruneHistoryMoon = 'ALL';
    let currentPruneHistorySeason = 'ALL';

    function openPruneHistoryModal() {
        const modal = document.getElementById('bonsai-prune-history-modal');
        if (!modal) return;
        currentPruneHistoryFilter = 'PRUNING';
        currentPruneHistoryQuery = '';
        currentPruneHistoryBench = 'ALL';
        currentPruneHistoryMoon = 'ALL';
        const benchReset = document.getElementById('prune-history-bench');
        if (benchReset) benchReset.value = 'ALL';
        const moonReset = document.getElementById('prune-history-moon');
        if (moonReset) moonReset.value = 'ALL';
        const sInp = document.getElementById('prune-history-search');
        if (sInp) sInp.value = '';
        renderPruneHistoryModal('PRUNING');
        modal.classList.remove('hidden');
        global.VaultCore.refreshIcons(modal);
    }

    function closePruneHistoryModal() {
        const modal = document.getElementById('bonsai-prune-history-modal');
        if (modal) modal.classList.add('hidden');
    }

    function collectGlobalPruningTimeline(filterMode = 'PRUNING', searchQuery = '') {
        const C = global.VaultCore;
        const rows = [];
        const isPruningType = isAerialPruneLogType;
        const isStructuralType = (tp) => {
            const low = String(tp || '').toLowerCase();
            return low.includes('arama') || low.includes('desaram') || low.includes('jin') || low.includes('shari') || low.includes('estrutura');
        };

        if (filterMode === 'RECOVERY') {
            plants.forEach((p) => {
                const pLogs = (p.logs || [])
                    .filter(lg => isPruningType(lg.type))
                    .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
                const effDate = [p.lastPruning || '', (pLogs[0] && pLogs[0].date) || ''].filter(Boolean).sort().pop() || '';
                const latestType = (pLogs[0] && pLogs[0].type) || '';
                const isDrasticFn = (tp) => {
                    const lowT = String(tp || '').toLowerCase();
                    return lowT.includes('drástica') || lowT.includes('drastica') || lowT.includes('rebaixamento') || lowT.includes('estrutural');
                };
                const drasticLog = pLogs.find(lg => isDrasticFn(lg.type));
                const drasticRawDiff = (drasticLog && drasticLog.date) ? C.daysDiffFromToday(drasticLog.date) : null;
                const drasticDaysAgo = (drasticRawDiff !== null && drasticRawDiff <= 0) ? Math.abs(drasticRawDiff) : 999;
                const isDrastic = drasticDaysAgo < 60;
                const shieldDays = isDrastic ? 60 : 30;
                const activeRefDate = isDrastic ? drasticLog.date : effDate;
                const rawDiff = activeRefDate ? C.daysDiffFromToday(activeRefDate) : null;
                const daysAgo = (rawDiff !== null && rawDiff <= 0) ? Math.abs(rawDiff) : null;
                if (daysAgo !== null && daysAgo < shieldDays) {
                    const readyDateISO = C.addDaysISO(activeRefDate, shieldDays);
                    const readyMoon = getMoonPhase(new Date(readyDateISO + 'T12:00:00'));
                    rows.push({
                        date: activeRefDate,
                        plantId: p.id,
                        popularName: p.popularName,
                        bench: p.bench,
                        type: (isDrastic ? drasticLog.type : latestType) || 'Poda recente',
                        detail: `Em recuperação fisiológica (${daysAgo}d de ${shieldDays}d${isDrastic ? ' • Pós-Drástica' : ''} — liberada em ${C.formatDateBR(readyDateISO)} • ${readyMoon.phaseName}).`,
                        daysAgo,
                        shieldDays,
                        isDrastic
                    });
                }
            });
            rows.sort((a, b) => a.daysAgo - b.daysAgo);
        } else if (filterMode === 'READY') {
            plants.forEach((p) => {
                const pLogs = (p.logs || [])
                    .filter(lg => isPruningType(lg.type))
                    .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
                const effDate = [p.lastPruning || '', (pLogs[0] && pLogs[0].date) || ''].filter(Boolean).sort().pop() || '';
                const rawDiff = effDate ? C.daysDiffFromToday(effDate) : null;
                const daysAgo = (rawDiff !== null && rawDiff <= 0) ? Math.abs(rawDiff) : 999;
                if (daysAgo >= 60) {
                    const repotRawDiff = p.lastRepot ? C.daysDiffFromToday(p.lastRepot) : null;
                    const daysSinceRepot = (repotRawDiff !== null && repotRawDiff <= 0) ? Math.abs(repotRawDiff) : null;
                    const recentRepot = daysSinceRepot !== null && daysSinceRepot < 45;
                    rows.push({
                        date: effDate || '',
                        plantId: p.id,
                        popularName: p.popularName,
                        bench: p.bench,
                        type: effDate ? `Sem poda há ${daysAgo}d` : 'Sem histórico recente',
                        detail: recentRepot
                            ? `Transplantada há ${daysSinceRepot}d (<45d) — aguardar consolidação radicular antes de podar forte.`
                            : `Reservas recompostas (${p.stage}) — apta para pinçagem apical ou refino de copa.`,
                        isReadyForPrune: !recentRepot,
                        recentRepotDays: recentRepot ? daysSinceRepot : null,
                        daysAgo
                    });
                }
            });
            rows.sort((a, b) => b.daysAgo - a.daysAgo);
        } else {
            plants.forEach((p) => {
                (p.logs || []).forEach((lg, lgIdx) => {
                    if (filterMode === 'PRUNING' && !isPruningType(lg.type)) return;
                    if (filterMode === 'STRUCTURAL' && !isStructuralType(lg.type)) return;
                    rows.push({
                        date: lg.date || '',
                        plantId: p.id,
                        popularName: p.popularName,
                        bench: p.bench,
                        type: lg.type || 'Manejo',
                        detail: lg.detail || '',
                        logIndex: lgIdx
                    });
                });
            });
            rows.sort((a, b) => String(b.date).localeCompare(String(a.date)));
        }

        const periodDays = currentPruneHistoryPeriodDays !== 'ALL' ? parseInt(currentPruneHistoryPeriodDays, 10) : null;
        const todayISO = C.todayISO();
        const q = String(searchQuery || '').trim().toLowerCase();
        return rows.filter((r) => {
            if (currentPruneHistoryBench && currentPruneHistoryBench !== 'ALL' && r.bench !== currentPruneHistoryBench) {
                return false;
            }
            if (currentPruneHistoryMoon && currentPruneHistoryMoon !== 'ALL' && r.date && /^\d{4}-\d{2}-\d{2}$/.test(r.date)) {
                const gm = getMoonPhase(new Date(r.date + 'T12:00:00'));
                if (gm.phaseGroup !== currentPruneHistoryMoon) return false;
            }
            if (currentPruneHistorySeason && currentPruneHistorySeason !== 'ALL' && r.date && /^\d{4}-\d{2}-\d{2}$/.test(r.date)) {
                const gs = getSeasonAndClimate(new Date(r.date + 'T12:00:00'));
                if (gs.season !== currentPruneHistorySeason) return false;
            }
            if (periodDays && r.date && filterMode !== 'READY' && filterMode !== 'RECOVERY') {
                const diff = daysBetweenISO(r.date, todayISO);
                if (diff !== null && diff > periodDays) return false;
            }
            if (!q) return true;
            return r.plantId.toLowerCase().includes(q) ||
                r.popularName.toLowerCase().includes(q) ||
                r.bench.toLowerCase().includes(q) ||
                r.type.toLowerCase().includes(q) ||
                r.detail.toLowerCase().includes(q);
        });
    }

    function renderPruneHistoryModal(filterMode = 'PRUNING') {
        currentPruneHistoryFilter = filterMode;
        const C = global.VaultCore;
        const body = document.getElementById('prune-history-list-body');
        const kpiBar = document.getElementById('prune-history-kpi-bar');
        if (!body) return;

        document.querySelectorAll('.ph-filter-btn').forEach((btn) => {
            const m = btn.getAttribute('data-ph-filter');
            if (m === filterMode) {
                btn.className = 'ph-filter-btn px-3 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-600 text-slate-950';
            } else {
                btn.className = 'ph-filter-btn px-3 py-1 rounded-lg text-xs font-mono bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700';
            }
        });

        if (kpiBar) {
            const allPrunings = collectGlobalPruningTimeline('PRUNING', '');
            const inRecovery = collectGlobalPruningTimeline('RECOVERY', '');
            const readyCount = collectGlobalPruningTimeline('READY', '').length;
            const pincCount = allPrunings.filter(r => String(r.type || '').toLowerCase().includes('pinç')).length;
            const desfCount = allPrunings.filter(r => String(r.type || '').toLowerCase().includes('desfolh')).length;
            const drastCount = allPrunings.filter(r => String(r.type || '').toLowerCase().includes('drást') || String(r.type || '').toLowerCase().includes('drast') || String(r.type || '').toLowerCase().includes('estrutur')).length;
            // Intervalo médio real entre podas em plantas com >= 2 registros
            const intervalSamples = [];
            const prunesByPlant = {};
            allPrunings.forEach((r) => {
                if (!r.date) return;
                if (!prunesByPlant[r.plantId]) prunesByPlant[r.plantId] = [];
                prunesByPlant[r.plantId].push(r.date);
            });
            Object.values(prunesByPlant).forEach((dates) => {
                if (dates.length < 2) return;
                const sorted = dates.slice().sort();
                for (let i = 1; i < sorted.length; i++) {
                    const diff = daysBetweenISO(sorted[i - 1], sorted[i]);
                    if (diff !== null && diff > 0) intervalSamples.push(diff);
                }
            });
            const avgPruneInterval = intervalSamples.length > 0
                ? Math.round(intervalSamples.reduce((a, b) => a + b, 0) / intervalSamples.length)
                : null;
            const spCounts = {};
            const seasonCounts = { Primavera: 0, Verão: 0, Outono: 0, Inverno: 0 };
            let datedPruneTotal = 0;
            let lowSapPruneTotal = 0;
            allPrunings.forEach((r) => {
                const sp = String(r.popularName || '').split('(')[0].trim();
                if (sp) spCounts[sp] = (spCounts[sp] || 0) + 1;
                if (r.date && /^\d{4}-\d{2}-\d{2}$/.test(r.date)) {
                    datedPruneTotal++;
                    const dtObj = new Date(r.date + 'T12:00:00');
                    const gm = getMoonPhase(dtObj);
                    if (gm.phaseGroup === 'NOVA' || gm.phaseGroup === 'MINGUANTE') lowSapPruneTotal++;
                    const gs = getSeasonAndClimate(dtObj);
                    if (seasonCounts[gs.season] !== undefined) seasonCounts[gs.season]++;
                }
            });
            const lowSapPct = datedPruneTotal > 0 ? Math.round((lowSapPruneTotal / datedPruneTotal) * 100) : null;
            const topSpChips = Object.entries(spCounts)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 4)
                .map(([sp, cnt]) => `<button type="button" data-ph-species-chip="${C.esc(sp)}" class="px-1.5 py-0.2 rounded bg-slate-900 hover:border-cyan-500/40 border border-slate-700 text-[10px] text-cyan-200 transition">${C.esc(sp)} (${cnt})</button>`)
                .join(' ');
            kpiBar.innerHTML = `
                <div class="bg-[#090d16] border border-slate-800 rounded-lg px-3 py-1.5">
                    <span class="text-slate-400">Podas Registradas:</span> <strong class="text-emerald-300">${allPrunings.length}</strong>${avgPruneInterval !== null ? ` <span class="text-cyan-300 text-[10px]">(Intervalo méd. ${avgPruneInterval}d)</span>` : ''}
                    <div class="text-[10px] text-slate-500 mt-0.5">Pinç: ${pincCount} • Estrut: ${drastCount} • Desf: ${desfCount}${lowSapPct !== null ? ` • <span class="text-amber-300" title="Proporção de podas executadas em Lua Nova ou Minguante">Nova/Ming: ${lowSapPct}%</span>` : ''}</div>
                </div>
                <div class="bg-[#090d16] border border-slate-800 rounded-lg px-3 py-1.5">
                    <span class="text-slate-400">Em Recuperação (&lt;30/60d):</span> <strong class="text-amber-300">${inRecovery.length} planta(s)</strong>
                    <div class="text-[10px] text-slate-500 mt-0.5">Prim: ${seasonCounts.Primavera} • Ver: ${seasonCounts.Verão} • Out: ${seasonCounts.Outono} • Inv: ${seasonCounts.Inverno}</div>
                </div>
                <div class="bg-[#090d16] border border-slate-800 rounded-lg px-3 py-1.5">
                    <span class="text-slate-400">Prontas p/ Refino (&ge;60d):</span> <strong class="text-cyan-300">${readyCount} planta(s)</strong>
                    <div class="text-[10px] text-slate-500 mt-0.5">${topSpChips ? `Top: ${topSpChips}` : 'Apta p/ condução &amp; pinçagem'}</div>
                </div>
            `;
            kpiBar.querySelectorAll('[data-ph-species-chip]').forEach((btn) => {
                btn.addEventListener('click', () => {
                    const sp = btn.getAttribute('data-ph-species-chip') || '';
                    currentPruneHistoryQuery = sp;
                    const sInp = document.getElementById('prune-history-search');
                    if (sInp) sInp.value = sp;
                    renderPruneHistoryModal(currentPruneHistoryFilter);
                });
            });
        }

        const benchSelPh = document.getElementById('prune-history-bench');
        if (benchSelPh) {
            const benches = Array.from(new Set(plants.map(pl => pl.bench).filter(Boolean))).sort();
            benchSelPh.innerHTML = '<option value="ALL">Todas Bancadas</option>' +
                benches.map(b => `<option value="${C.esc(b)}" ${currentPruneHistoryBench === b ? 'selected' : ''}>${C.esc(b)}</option>`).join('');
            benchSelPh.value = benches.includes(currentPruneHistoryBench) ? currentPruneHistoryBench : 'ALL';
            benchSelPh.onchange = () => {
                currentPruneHistoryBench = benchSelPh.value || 'ALL';
                renderPruneHistoryModal(currentPruneHistoryFilter);
            };
        }

        const moonSelPh = document.getElementById('prune-history-moon');
        if (moonSelPh) {
            moonSelPh.value = currentPruneHistoryMoon || 'ALL';
            moonSelPh.onchange = () => {
                currentPruneHistoryMoon = moonSelPh.value || 'ALL';
                renderPruneHistoryModal(currentPruneHistoryFilter);
            };
        }

        const seasonSelPh = document.getElementById('prune-history-season');
        if (seasonSelPh) {
            seasonSelPh.value = currentPruneHistorySeason || 'ALL';
            seasonSelPh.onchange = () => {
                currentPruneHistorySeason = seasonSelPh.value || 'ALL';
                renderPruneHistoryModal(currentPruneHistoryFilter);
            };
        }

        const quickDateInp = document.getElementById('ph-quick-date');
        if (quickDateInp && !quickDateInp.value) {
            quickDateInp.value = C.todayISO();
        }

        const quickPlantSel = document.getElementById('ph-quick-plant');
        if (quickPlantSel) {
            const prevPid = quickPlantSel.value;
            quickPlantSel.innerHTML = plants.map(pl => `<option value="${C.esc(pl.id)}">[${C.esc(pl.id)}] ${C.esc(pl.popularName)}</option>`).join('');
            if (prevPid && plants.some(pl => pl.id === prevPid)) quickPlantSel.value = prevPid;
        }

        const btnQuickSave = document.getElementById('btn-ph-quick-save');
        if (btnQuickSave) {
            btnQuickSave.onclick = () => {
                const pid = document.getElementById('ph-quick-plant')?.value;
                const pType = document.getElementById('ph-quick-type')?.value || 'Pinçagem de Refinamento de Copa';
                const pDate = document.getElementById('ph-quick-date')?.value || C.todayISO();
                const pNoteInp = document.getElementById('ph-quick-note');
                const pNote = (pNoteInp?.value || '').trim();
                const target = plants.find(p => p.id === pid);
                if (!target) return;
                const targetDateObj = /^\d{4}-\d{2}-\d{2}$/.test(pDate) ? new Date(pDate + 'T12:00:00') : new Date();
                const moonAtDate = getMoonPhase(targetDateObj);
                const seasonAtDate = getSeasonAndClimate(targetDateObj);
                if (!target.lastPruning || pDate > target.lastPruning) {
                    target.lastPruning = pDate;
                }
                if (!Array.isArray(target.logs)) target.logs = [];
                target.logs.unshift({
                    date: pDate,
                    type: pType,
                    detail: pNote ? `${pNote} (${moonAtDate.phaseName} • ${seasonAtDate.season})` : `Registrado via Histórico Global (${moonAtDate.phaseName} • ${seasonAtDate.season}).`
                });
                if (pNoteInp) pNoteInp.value = '';
                saveData(false);
                renderAll();
                renderPruneHistoryModal(currentPruneHistoryFilter);
                const repotDiffCheck = target.lastRepot ? daysBetweenISO(target.lastRepot, pDate) : null;
                if (pType.toLowerCase().includes('drástica') && repotDiffCheck !== null && repotDiffCheck >= 0 && repotDiffCheck < 60) {
                    C.toast(`${pType} registrada! ⚠ Atenção: transplante recente há ${repotDiffCheck}d — manter sob sombra parcial e hidratação foliar.`, 'warning', 3800);
                } else {
                    C.toast(`${pType} registrada em ${target.id} (${C.formatDateBR(pDate)})!`, 'success', 2200);
                }
            };
        }

        const periodSel = document.getElementById('prune-history-period');
        if (periodSel) {
            periodSel.value = currentPruneHistoryPeriodDays;
            periodSel.onchange = () => {
                currentPruneHistoryPeriodDays = periodSel.value || 'ALL';
                renderPruneHistoryModal(currentPruneHistoryFilter);
            };
        }

        const rows = collectGlobalPruningTimeline(filterMode, currentPruneHistoryQuery);
        if (rows.length === 0) {
            body.innerHTML = `<div class="p-8 text-center text-sm text-slate-400">Nenhum registro encontrado para este filtro no histórico do acervo.</div>`;
            return;
        }
        const todayReadyISO = C.todayISO();

        body.innerHTML = rows.map((r) => {
            const targetShield = Number(r.shieldDays) || 30;
            const recPct = (filterMode === 'RECOVERY' && typeof r.daysAgo === 'number')
                ? Math.min(100, Math.round((r.daysAgo / targetShield) * 100))
                : null;
            const logMoon = (r.date && /^\d{4}-\d{2}-\d{2}$/.test(r.date)) ? getMoonPhase(new Date(r.date + 'T12:00:00')) : null;
            const nextWin = (filterMode === 'READY' && r.isReadyForPrune)
                ? (findNextIdealWindows(r.plantId, 'PODA_RAMIFICACAO', todayReadyISO, 15)[0] || null)
                : null;
            const readyPlantObj = filterMode === 'READY' ? plants.find(pl => pl.id === r.plantId) : null;
            const readyGuide = readyPlantObj ? findSpeciesGuideMatch(readyPlantObj) : null;
            return `
            <div class="bg-[#090d16] border border-slate-800 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div class="space-y-1 min-w-0 flex-1">
                    <div class="flex flex-wrap items-center gap-2 font-mono">
                        <span class="text-cyan-400 font-bold">${r.date ? C.formatDateBR(r.date) : 'Sem registro'}</span>
                        <span class="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/25 font-bold">${C.esc(r.plantId)}</span>
                        <strong class="text-slate-100 font-sans">${C.esc(r.popularName)}</strong>
                        <span class="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">${C.esc(r.type)}</span>
                        ${r.isDrastic ? `<span class="px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-300 border border-rose-500/30 text-[10px]">60d Pós-Drástica</span>` : ''}
                        ${logMoon ? `<span class="px-1.5 py-0.5 rounded text-[10px] border ${logMoon.badgeCls}" title="Fase lunar na data do manejo">${C.esc(logMoon.phaseName)}</span>` : ''}
                        ${nextWin ? `<span class="px-1.5 py-0.5 rounded text-[10px] border border-cyan-500/30 bg-cyan-950/50 text-cyan-200" title="Próxima janela astrobotânica ideal">Ideal: ${C.formatDateBR(nextWin.dateISO)} (${C.esc(nextWin.moonName)} • ${nextWin.score}pts)</span>` : ''}
                    </div>
                    <p class="text-slate-400">${C.esc(r.detail)}</p>
                    ${readyGuide && readyGuide.pruningGuide ? `<p class="text-[11px] text-cyan-300/90 italic">Guia da espécie: ${C.esc(readyGuide.pruningGuide)}</p>` : ''}
                    ${recPct !== null ? `
                        <div class="flex items-center gap-2 mt-1">
                            <div class="w-full max-w-xs h-1.5 rounded-full bg-slate-800 overflow-hidden">
                                <div class="h-full ${r.isDrastic ? 'bg-gradient-to-r from-rose-500 to-amber-400' : 'bg-gradient-to-r from-amber-500 to-emerald-400'}" style="width: ${recPct}%"></div>
                            </div>
                            <span class="text-[10px] font-mono text-slate-400">${recPct}% (${r.daysAgo}/${targetShield}d)</span>
                        </div>
                    ` : ''}
                </div>
                <div class="flex items-center gap-2 shrink-0">
                    <span class="text-[11px] font-mono text-slate-500">${C.esc(r.bench)}</span>
                    ${r.recentRepotDays !== null && r.recentRepotDays !== undefined ? `<span class="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[10px] font-mono">🌱 Raízes ${r.recentRepotDays}d (&lt;45d)</span>` : ''}
                    ${r.isReadyForPrune ? `<button type="button" data-ph-quick-prune="${C.esc(r.plantId)}" class="px-2.5 py-1 rounded bg-emerald-600/20 hover:bg-emerald-600/35 border border-emerald-500/40 text-emerald-300 text-[11px] font-mono font-bold">✂️ Registrar Pinçagem</button>` : ''}
                    <button type="button" data-ph-edit-plant="${C.esc(r.plantId)}" class="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 text-cyan-300 text-[11px] font-mono">
                        Abrir Ficha
                    </button>
                    ${typeof r.logIndex === 'number' ? `<button type="button" data-ph-edit-log="${C.esc(r.plantId)}::${r.logIndex}" title="Editar nota deste manejo" class="px-2 py-1 rounded bg-slate-800 hover:bg-cyan-950/60 border border-slate-700 text-amber-300 text-[11px] font-mono">✎</button>` : ''}
                    ${typeof r.logIndex === 'number' ? `<button type="button" data-ph-del-log="${C.esc(r.plantId)}::${r.logIndex}" title="Remover este registro de manejo" class="px-2 py-1 rounded bg-rose-950/40 hover:bg-rose-900/60 border border-rose-500/30 text-rose-300 text-[11px] font-mono">×</button>` : ''}
                </div>
            </div>
        `;
        }).join('');

        body.querySelectorAll('[data-ph-quick-prune]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const pid = btn.getAttribute('data-ph-quick-prune');
                applyProcedureToPlant(pid, 'Pinçagem de Refinamento de Copa', 'PINCAGEM');
                renderPruneHistoryModal(currentPruneHistoryFilter);
            });
        });

        body.querySelectorAll('[data-ph-edit-log]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const raw = btn.getAttribute('data-ph-edit-log') || '';
                const parts = raw.split('::');
                const pid = parts[0];
                const lIdx = parseInt(parts[1], 10);
                const pl = plants.find(x => x.id === pid);
                if (!pl || !Array.isArray(pl.logs) || !pl.logs[lIdx]) return;
                const item = pl.logs[lIdx];
                const nextDetail = window.prompt(`Editar observação de "${item.type}" (${C.formatDateBR(item.date)}):`, item.detail || '');
                if (nextDetail === null) return;
                item.detail = nextDetail.trim();
                saveData(false);
                renderAll();
                renderPruneHistoryModal(currentPruneHistoryFilter);
                C.toast(`Observação de ${pid} atualizada.`, 'success', 1800);
            });
        });

        body.querySelectorAll('[data-ph-del-log]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const raw = btn.getAttribute('data-ph-del-log') || '';
                const parts = raw.split('::');
                const pid = parts[0];
                const lIdx = parseInt(parts[1], 10);
                const pl = plants.find(x => x.id === pid);
                if (!pl || !Array.isArray(pl.logs) || !pl.logs[lIdx]) return;
                const removed = pl.logs[lIdx];
                pl.logs.splice(lIdx, 1);
                if (isAerialPruneLogType(removed && removed.type)) {
                    const remainingPrunes = pl.logs
                        .filter(lg => isAerialPruneLogType(lg && lg.type))
                        .map(lg => lg.date)
                        .filter(Boolean)
                        .sort();
                    pl.lastPruning = remainingPrunes.length > 0 ? remainingPrunes[remainingPrunes.length - 1] : '';
                }
                saveData(false);
                renderAll();
                renderPruneHistoryModal(currentPruneHistoryFilter);
                C.toast(`Registro removido do histórico de ${pid}.`, 'info', 1800);
            });
        });

        body.querySelectorAll('[data-ph-edit-plant]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const pid = btn.getAttribute('data-ph-edit-plant');
                closePruneHistoryModal();
                openModal(pid);
            });
        });
    }

    // =========================================================================
    // 8.3. CONSULTOR IA FITOTÉCNICO MULTIMODAL (GEMINI 4 + CONTEXTO VIVO + VISÃO)
    // =========================================================================
    const ALLOWED_AI_MODELS = [
        'gemini-4-hydrogen',
        'gemini-3.5-flash-lite',
        'gemini-4-neon',
        'gemini-4-carbon'
    ];

    let aiChatState = {
        model: 'gemini-4-hydrogen',
        focusedPlantId: 'ALL',
        lastInteractionId: null,
        lastInteractionModel: null,
        lastInteractionAt: 0,
        messages: []
    };

    let pendingAiPhoto = null; // { name, mimeType, apiBase64, thumbDataUrl }
    let isAiSending = false;

    function getAiChatStorageKey() {
        const C = global.VaultCore;
        return (C && C.STORAGE_KEYS && C.STORAGE_KEYS.BONSAI_CHAT) || 'dm_vault_bonsai_chat';
    }

    function loadAiChatState() {
        const C = global.VaultCore;
        const saved = C.store.get(getAiChatStorageKey(), null);
        if (saved && typeof saved === 'object') {
            aiChatState = {
                model: ALLOWED_AI_MODELS.includes(saved.model) ? saved.model : 'gemini-4-hydrogen',
                focusedPlantId: typeof saved.focusedPlantId === 'string' ? saved.focusedPlantId : 'ALL',
                lastInteractionId: typeof saved.lastInteractionId === 'string' ? saved.lastInteractionId : null,
                lastInteractionModel: typeof saved.lastInteractionModel === 'string' ? saved.lastInteractionModel : null,
                lastInteractionAt: Number(saved.lastInteractionAt) || 0,
                messages: Array.isArray(saved.messages) ? saved.messages.slice(-50) : []
            };
        } else {
            aiChatState = {
                model: 'gemini-4-hydrogen',
                focusedPlantId: 'ALL',
                lastInteractionId: null,
                lastInteractionModel: null,
                lastInteractionAt: 0,
                messages: []
            };
        }
    }

    function saveAiChatState() {
        const C = global.VaultCore;
        const trimmed = (aiChatState.messages || []).slice(-50);
        let photoCount = 0;
        for (let i = trimmed.length - 1; i >= 0; i--) {
            if (trimmed[i] && trimmed[i].thumbDataUrl) {
                photoCount++;
                if (photoCount > 12) {
                    trimmed[i] = Object.assign({}, trimmed[i], { thumbDataUrl: null, photoArchived: true });
                }
            }
        }
        aiChatState.messages = trimmed;
        C.store.set(getAiChatStorageKey(), aiChatState);
    }

    function getStoredGeminiKey() {
        const prof = global.VaultCore.store.getProfile() || {};
        return String(prof.geminiApiKey || '').trim();
    }

    function syncAiHeaderControls() {
        const C = global.VaultCore;
        const key = getStoredGeminiKey();
        const badge = document.getElementById('ai-key-status-badge');
        const keyInput = document.getElementById('ai-gemini-key-input');
        const drawer = document.getElementById('ai-key-drawer');
        const modelSel = document.getElementById('ai-chat-model-select');
        const focusSel = document.getElementById('ai-chat-plant-focus');

        if (keyInput && document.activeElement !== keyInput) {
            keyInput.value = key;
        }
        if (badge) {
            if (key) {
                badge.className = 'px-2 py-0.5 rounded text-[10px] font-mono border bg-emerald-500/15 text-emerald-300 border-emerald-500/35';
                badge.textContent = '● Chave Ativa • Tempo Real';
            } else {
                badge.className = 'px-2 py-0.5 rounded text-[10px] font-mono border bg-amber-500/20 text-amber-300 border-amber-500/40';
                badge.textContent = '⚠ Configurar API Key Grátis';
            }
        }
        if (drawer && !key) {
            drawer.classList.remove('hidden');
        }
        if (modelSel) {
            modelSel.value = ALLOWED_AI_MODELS.includes(aiChatState.model) ? aiChatState.model : 'gemini-4-hydrogen';
        }
        if (focusSel) {
            const exists = aiChatState.focusedPlantId !== 'ALL' && plants.some((p) => p.id === aiChatState.focusedPlantId);
            if (!exists) aiChatState.focusedPlantId = 'ALL';
            const sortedPlants = plants.slice().sort((a, b) => a.id.localeCompare(b.id, 'pt-BR', { numeric: true }));
            focusSel.innerHTML =
                `<option value="ALL">Foco: Todo o Acervo (${plants.length})</option>` +
                sortedPlants.map((p) => `<option value="${C.esc(p.id)}" ${aiChatState.focusedPlantId === p.id ? 'selected' : ''}>${C.esc(p.id)} — ${C.esc(p.popularName)}</option>`).join('');
        }
    }

    function openAiChatModal(focusPlantId = null) {
        const modal = document.getElementById('bonsai-ai-chat-modal');
        if (!modal) return;
        if (focusPlantId && plants.some((p) => p.id === focusPlantId)) {
            aiChatState.focusedPlantId = focusPlantId;
            saveAiChatState();
        }
        syncAiHeaderControls();
        renderAiChatMessages(true);
        modal.classList.remove('hidden');
        document.body.classList.add('overflow-hidden');
        global.VaultCore.refreshIcons(modal);
        const inp = document.getElementById('ai-chat-input');
        if (inp && getStoredGeminiKey()) {
            setTimeout(() => inp.focus(), 60);
        }
    }

    function closeAiChatModal() {
        const modal = document.getElementById('bonsai-ai-chat-modal');
        if (modal) modal.classList.add('hidden');
        document.body.classList.remove('overflow-hidden');
    }

    function formatAiMarkdownSafe(rawText) {
        const C = global.VaultCore;
        const lines = String(rawText || '').replace(/\r\n/g, '\n').split('\n');
        const htmlLines = [];
        let inList = false;

        const formatInline = (escapedLine) => escapedLine
            .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700/80 text-cyan-300 font-mono text-[11px]">$1</code>')
            .replace(/\*\*([^*]+)\*\*/g, '<strong class="text-slate-100 font-semibold">$1</strong>')
            .replace(/(^|[\s(])\*([^*]+)\*(?=[\s.,;:!?)"]|$)/g, '$1<em class="italic text-slate-200">$2</em>');

        for (let i = 0; i < lines.length; i++) {
            const raw = lines[i];
            const trimmed = raw.trim();

            if (!trimmed) {
                if (inList) {
                    htmlLines.push('</ul>');
                    inList = false;
                }
                htmlLines.push('<div class="h-2"></div>');
                continue;
            }

            if (/^#{1,4}\s+/.test(trimmed)) {
                if (inList) {
                    htmlLines.push('</ul>');
                    inList = false;
                }
                const titleTxt = formatInline(C.esc(trimmed.replace(/^#{1,4}\s+/, '')));
                htmlLines.push(`<h4 class="text-xs sm:text-sm font-bold text-cyan-300 pt-1.5">${titleTxt}</h4>`);
                continue;
            }

            if (/^([-*•]|\d+\.)\s+/.test(trimmed)) {
                if (!inList) {
                    htmlLines.push('<ul class="list-disc pl-4 space-y-1 text-slate-200">');
                    inList = true;
                }
                const itemTxt = formatInline(C.esc(trimmed.replace(/^([-*•]|\d+\.)\s+/, '')));
                htmlLines.push(`<li>${itemTxt}</li>`);
                continue;
            }

            if (inList) {
                htmlLines.push('</ul>');
                inList = false;
            }
            htmlLines.push(`<p class="leading-relaxed">${formatInline(C.esc(trimmed))}</p>`);
        }

        if (inList) htmlLines.push('</ul>');
        return htmlLines.join('');
    }

    function renderAiChatMessages(scrollToBottom = true) {
        const box = document.getElementById('ai-chat-messages');
        if (!box) return;
        const C = global.VaultCore;
        const moon = getMoonPhase();
        const season = getSeasonAndClimate();
        const focusPlant = aiChatState.focusedPlantId !== 'ALL'
            ? plants.find((p) => p.id === aiChatState.focusedPlantId)
            : null;

        if (!aiChatState.messages || aiChatState.messages.length === 0) {
            box.innerHTML = `
                <div class="bg-[#0f172a]/90 border border-indigo-500/25 rounded-2xl p-4 sm:p-5 space-y-3 text-xs text-slate-300">
                    <div class="flex items-start gap-3">
                        <div class="p-2.5 rounded-xl bg-indigo-500/15 border border-indigo-400/30 text-amber-300 shrink-0">
                            <i data-lucide="bot" class="w-5 h-5"></i>
                        </div>
                        <div class="space-y-1">
                            <h4 class="text-sm font-bold text-slate-100">Olá! Sou seu Consultor Fitotécnico de Bonsai em Tempo Real.</h4>
                            <p class="text-slate-400 leading-relaxed">
                                Estou conectado diretamente aos dados vivos das suas <strong class="text-cyan-300">${plants.length} plantas cadastradas</strong>,
                                ao contexto de hoje (<strong class="text-amber-300">${C.esc(season.season)} • ${C.esc(moon.phaseName)} ${moon.illuminationPct}%</strong>),
                                ao <strong class="text-emerald-300">Guia Botânico de ${SPECIES_GUIDE_DB.length} Espécies com Referências</strong> e a todas as ferramentas desta aba.
                            </p>
                            ${focusPlant ? `<p class="text-indigo-200 font-mono text-[11px] pt-1">🎯 Planta em foco atual: <strong>${C.esc(focusPlant.id)} — ${C.esc(focusPlant.popularName)}</strong> (${C.esc(focusPlant.bench)})</p>` : ''}
                        </div>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 text-[11px]">
                        <div class="bg-[#090d16] border border-slate-800 rounded-xl p-2.5">
                            <strong class="text-cyan-300 block mb-0.5">📊 Auditoria do Acervo</strong>
                            <span class="text-slate-400">Pergunte sobre qualquer ID (ex.: B-007), atrasos de adubação, transplante, substrato ou bancadas.</span>
                        </div>
                        <div class="bg-[#090d16] border border-slate-800 rounded-xl p-2.5">
                            <strong class="text-amber-300 block mb-0.5">📷 Visão por Foto</strong>
                            <span class="text-slate-400">Anexe ou cole (<code class="text-slate-300">Ctrl+V</code>) foto de folhas, pragas, raízes ou tronco para diagnóstico e proposta de poda/estilização.</span>
                        </div>
                        <div class="bg-[#090d16] border border-slate-800 rounded-xl p-2.5">
                            <strong class="text-emerald-300 block mb-0.5">🧭 Domínio da Aba</strong>
                            <span class="text-slate-400">Tire dúvidas sobre Manejo em Lote, Clonagem, Motor Astrobotânico, Fases da Lua e literatura técnica.</span>
                        </div>
                    </div>
                </div>
            `;
            C.refreshIcons(box);
            return;
        }

        const msgsHtml = aiChatState.messages.map((msg, idx) => {
            const isUser = msg.role === 'user';
            const timeLabel = msg.ts ? new Date(msg.ts).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '';
            if (isUser) {
                return `
                    <div class="flex justify-end">
                        <div class="max-w-[88%] sm:max-w-[78%] rounded-2xl rounded-tr-sm bg-indigo-600/25 border border-indigo-400/40 px-3.5 py-2.5 text-xs sm:text-sm text-slate-100 space-y-2">
                            ${msg.focusLabel ? `<div class="text-[10px] font-mono text-indigo-200 bg-indigo-950/70 border border-indigo-400/25 rounded px-1.5 py-0.5 inline-block">🎯 ${C.esc(msg.focusLabel)}</div>` : ''}
                            ${msg.thumbDataUrl ? `<div><img src="${C.esc(msg.thumbDataUrl)}" alt="Foto enviada" class="max-h-48 rounded-xl border border-indigo-400/30 object-contain bg-black/40"></div>` : (msg.photoArchived ? `<div class="text-[10px] font-mono text-slate-400 italic">[📷 Foto analisada neste turno]</div>` : '')}
                            <div class="whitespace-pre-wrap leading-relaxed">${C.esc(msg.text || '')}</div>
                            <div class="text-[10px] font-mono text-indigo-300/75 text-right">${C.esc(timeLabel)}</div>
                        </div>
                    </div>
                `;
            }
            return `
                <div class="flex justify-start">
                    <div class="max-w-[94%] sm:max-w-[86%] rounded-2xl rounded-tl-sm bg-[#0f172a] border border-slate-800 px-4 py-3 text-xs sm:text-sm text-slate-200 space-y-2 shadow">
                        <div class="flex items-center justify-between gap-2 border-b border-slate-800/80 pb-1.5">
                            <div class="flex items-center gap-1.5">
                                <span class="text-amber-300">✦</span>
                                <span class="font-bold text-xs text-cyan-300">Consultor Fitotécnico IA</span>
                                ${msg.model ? `<span class="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 border border-slate-700">${C.esc(msg.model)}</span>` : ''}
                            </div>
                            <div class="flex items-center gap-2">
                                <span class="text-[10px] font-mono text-slate-500">${C.esc(timeLabel)}</span>
                                <button type="button" data-ai-copy-idx="${idx}" class="px-1.5 py-0.5 rounded bg-slate-800/80 hover:bg-slate-700 text-[10px] font-mono text-slate-300 transition" title="Copiar resposta">Copiar</button>
                            </div>
                        </div>
                        <div class="space-y-1.5 text-xs sm:text-[13px] text-slate-200">${formatAiMarkdownSafe(msg.text || '')}</div>
                    </div>
                </div>
            `;
        }).join('');

        const loadingHtml = isAiSending ? `
            <div class="flex justify-start" id="ai-typing-indicator">
                <div class="rounded-2xl rounded-tl-sm bg-[#0f172a] border border-indigo-500/30 px-4 py-3 text-xs text-indigo-200 flex items-center gap-2.5">
                    <i data-lucide="loader-2" class="w-4 h-4 animate-spin text-amber-300"></i>
                    <span>Cruzando dados vivos do acervo, astrobotânica e literatura fitotécnica...</span>
                </div>
            </div>
        ` : '';

        box.innerHTML = msgsHtml + loadingHtml;

        box.querySelectorAll('[data-ai-copy-idx]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const i = parseInt(btn.getAttribute('data-ai-copy-idx'), 10);
                const m = aiChatState.messages[i];
                if (!m || !m.text) return;
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(m.text).then(() => C.toast('Resposta copiada!', 'success', 1800));
                }
            });
        });

        C.refreshIcons(box);
        if (scrollToBottom) {
            box.scrollTop = box.scrollHeight;
        }
    }

    function resizeImageToJpeg(img, maxDim, quality) {
        let w = img.naturalWidth || img.width;
        let h = img.naturalHeight || img.height;
        if (w > maxDim || h > maxDim) {
            if (w >= h) {
                h = Math.round((h * maxDim) / w);
                w = maxDim;
            } else {
                w = Math.round((w * maxDim) / h);
                h = maxDim;
            }
        }
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, w);
        canvas.height = Math.max(1, h);
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#090d16';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        return canvas.toDataURL('image/jpeg', quality);
    }

    function attachPhotoFileToAiChat(file) {
        const C = global.VaultCore;
        if (!file || !String(file.type || '').startsWith('image/')) {
            C.toast('Selecione um arquivo de imagem válido (JPG, PNG, WEBP).', 'warning');
            return;
        }
        const reader = new FileReader();
        reader.onload = (ev) => {
            const img = new Image();
            img.onload = () => {
                const fullDataUrl = resizeImageToJpeg(img, 1280, 0.84);
                const thumbDataUrl = resizeImageToJpeg(img, 360, 0.68);
                const base64Clean = fullDataUrl.split(',')[1] || '';
                pendingAiPhoto = {
                    name: file.name || 'foto-bonsai.jpg',
                    mimeType: 'image/jpeg',
                    apiBase64: base64Clean,
                    thumbDataUrl
                };
                const bar = document.getElementById('ai-photo-preview-bar');
                const previewImg = document.getElementById('ai-photo-preview-img');
                const previewName = document.getElementById('ai-photo-preview-name');
                if (previewImg) previewImg.src = thumbDataUrl;
                if (previewName) previewName.textContent = `${pendingAiPhoto.name} (${Math.round((base64Clean.length * 0.75) / 1024)} KB otimizada)`;
                if (bar) bar.classList.remove('hidden');
            };
            img.onerror = () => C.toast('Não foi possível processar a imagem selecionada.', 'error');
            img.src = String(ev.target.result || '');
        };
        reader.readAsDataURL(file);
    }

    function clearPendingAiPhoto() {
        pendingAiPhoto = null;
        const bar = document.getElementById('ai-photo-preview-bar');
        const fileInp = document.getElementById('ai-photo-input');
        if (bar) bar.classList.add('hidden');
        if (fileInp) fileInp.value = '';
    }

    function buildBonsaiSpecialistSystemPrompt(userQueryText) {
        const C = global.VaultCore;
        const todayISO = C.todayISO();
        const now = new Date();
        const moon = getMoonPhase(now);
        const seasonInfo = getSeasonAndClimate(now);
        const calMonth = SEASONAL_CALENDAR_SH[now.getMonth()] || SEASONAL_CALENDAR_SH[0];

        const overdueFert = [];
        const overdueRepot = [];
        const urgentWiring = [];
        const upcomingSched = [];

        const inventoryLines = plants.map((p) => {
            const m = computeMetrics(p);
            if (m.fertDiff !== null && m.fertDiff < 0) overdueFert.push(`${p.id} (${p.popularName}: ${Math.abs(m.fertDiff)}d atrasada)`);
            if (m.repotDiff !== null && m.repotDiff < 0) overdueRepot.push(`${p.id} (${p.popularName}: ${Math.abs(m.repotDiff)}d vencido)`);
            if (m.wiringDiff !== null && m.wiringDiff <= 7) urgentWiring.push(`${p.id} (${p.popularName}: ${m.wiringDiff < 0 ? Math.abs(m.wiringDiff) + 'd vencido' : 'faltam ' + m.wiringDiff + 'd'})`);
            if (p.nextInterventionDate) upcomingSched.push(`${p.id} em ${C.formatDateBR(p.nextInterventionDate)} (${p.nextInterventionType || 'Manejo'})`);

            const recentLogs = (p.logs || []).slice(0, 3).map((lg) => `${lg.date}: ${lg.type} (${lg.detail})`).join(' | ');
            return `- [${p.id}] ${p.popularName} (${p.scientificName || 's/ nome científ.'}) | Bancada: ${p.bench} | Estágio: ${p.stage} | Vaso: ${p.pot} | Substrato: ${p.substrate} | Últ.Adub.: ${p.lastFertilization || '-'} (ciclo ${p.fertCycleDays}d, saldo ${m.fertDiff !== null ? m.fertDiff + 'd' : '-'}) | Últ.Transp.: ${p.lastRepot || '-'} (ciclo ${p.repotCycleMonths}m, saldo ${m.repotDiff !== null ? m.repotDiff + 'd' : '-'}) | Últ.Poda: ${p.lastPruning || '-'} | Aramação: ${p.lastStyling || '-'} / Limite Desarame: ${p.wiringDueDate || 'livre'} | Próx.Manejo: ${p.nextInterventionDate ? p.nextInterventionDate + ' - ' + p.nextInterventionType : '-'} | Notas: ${p.notes || '-'}${recentLogs ? ' | Últ.Histórico: ' + recentLogs : ''}`;
        }).join('\n');

        // Dossiê detalhado da planta em foco (se selecionada)
        let focusDossier = '';
        if (aiChatState.focusedPlantId && aiChatState.focusedPlantId !== 'ALL') {
            const fp = plants.find((p) => p.id === aiChatState.focusedPlantId);
            if (fp) {
                const fullLogs = (fp.logs || []).slice(0, 15).map((lg) => `  * ${lg.date} — ${lg.type}: ${lg.detail}`).join('\n');
                focusDossier = `\n=== PLANTA ATUALMENTE EM FOCO NO CHAT ===\nID: ${fp.id} | Espécie: ${fp.popularName} (${fp.scientificName})\nBancada: ${fp.bench} | Estágio: ${fp.stage} | Vaso: ${fp.pot}\nSubstrato Atual: ${fp.substrate}\nNotas Fitotécnicas: ${fp.notes || 'Nenhuma'}\nHistórico Completo Recente:\n${fullLogs || '  * Sem registros'}\n`;
            }
        }

        // Seleciona fichas relevantes do Guia Botânico de 72 Espécies (espécies presentes no acervo + espécies citadas na pergunta)
        const normQuery = normalizeBotanicalSearch(userQueryText || '');
        const collectionNormNames = plants.map((p) => normalizeBotanicalSearch(`${p.popularName} ${p.scientificName}`));
        const matchedGuides = SPECIES_GUIDE_DB.filter((s) => {
            const nPop = normalizeBotanicalSearch(s.popular);
            const nSci = normalizeBotanicalSearch(s.scientific);
            const popFirstWord = nPop.split(/\s+/)[0];
            const sciGenus = nSci.split(/\s+/)[0];
            const inCollection = collectionNormNames.some((cn) => cn.includes(popFirstWord) || (sciGenus && cn.includes(sciGenus)));
            const inQuery = normQuery && (
                normQuery.includes(popFirstWord) ||
                (sciGenus && normQuery.includes(sciGenus))
            );
            return inCollection || inQuery;
        });

        const guidesText = matchedGuides.map((s) =>
            `• ${s.popular} (${s.scientific} — ${s.family}, ${s.group || ''}): Sol: ${s.sun} | Rega: ${s.water} | Transplante: ${s.repotSeason} (${s.repotCycleMonths}m) | Substrato ref.: ${s.substrate} | Poda: ${s.pruningGuide} | Nutrição: ${s.fertGuide} | Aramação: ${s.wiringGuide} | Sensibilidades: ${s.sensitivities} | Ref.: ${s.references || ''}`
        ).join('\n');

        const all72Index = SPECIES_GUIDE_DB.map((s) => `${s.popular} (${s.scientific})`).join('; ');

        return [
            'Você é o CONSULTOR FITOTÉCNICO MESTRE DE BONSAI do laboratório privado Nexus Vault (operando no Brasil / Hemisfério Sul, clima tropical de altitude / subtropical do Sudeste brasileiro - MG).',
            'Responda sempre em Português do Brasil, com profundidade técnica, precisão botânica, didática clara e aplicação prática direta às plantas reais do acervo do usuário.',
            'Nunca use delimitadores LaTeX ($...$); escreva fórmulas ou proporções em texto limpo.',
            '',
            '=== CONTEXTO TEMPORAL, SAZONAL E ASTROBOTÂNICO EM TEMPO REAL ===',
            `Data de Hoje: ${C.formatDateBR(todayISO)} (${todayISO}) — Mês: ${calMonth.name}`,
            `Estação (Hemisfério Sul): ${seasonInfo.season} — ${seasonInfo.climate}`,
            `Fase Lunar Hoje: ${moon.phaseName} (${moon.illuminationPct}% iluminada, dia ${moon.ageDays} do ciclo sinódico, grupo ${moon.phaseGroup})`,
            `Fisiologia da Seiva Hoje: ${moon.sapFocus}`,
            `Prioridades Sazonais do Mês (${calMonth.name}): ${(calMonth.priorities || []).join(' | ')}`,
            '',
            '=== MAPA COMPLETO DE FUNCIONALIDADES DA ABA BONSAI (VOCÊ DOMINA TODAS) ===',
            '1. KPIs Interativos no Topo: filtram em 1 clique Todo o Acervo, Adubações Críticas, Transplantes Vencidos, Alertas de Desarame (<=7 dias) e Agenda Próxima.',
            '2. Painel de Calendário Sazonal (Jan a Dez - Hemisfério Sul): mostra prioridades do mês, alertas fitossanitários, espécies do acervo em foco no mês e botões que abrem direto o simulador astrobotânico.',
            '3. Motor de Decisão Fitotécnica • Procedimento Ideal (botão "Procedimento Ideal"): cruza Estação, Clima, Fase da Lua (Nova, Crescente, Cheia, Minguante), Estágio da planta e Histórico individual (protege contra poda repetida <30d e bloqueia intervenções severas <45d pós-transplante). Permite simular qualquer data futura (Hoje, +3d, +7d, +14d ou salto para próxima fase lunar), filtrar score >=70% (Seguro) ou >=85% (Ótimo), registrar o manejo escolhido em 1 clique no histórico da planta e exportar plano em .TXT.',
            '4. Histórico Global de Podas & Recuperação (botão "Histórico de Podas"): linha do tempo cronológica de todo o acervo, barra de progresso de recuperação de amido pós-poda (30 dias), plantas prontas para refino (>=60d), botão rápido de registrar pinçagem e exportação CSV.',
            `5. Guia Botânico & Fitotécnico (${SPECIES_GUIDE_DB.length} Espécies com Literatura de Referência): filtros por grupo botânico, busca fonética inteligente e botão "Cadastrar com estes parâmetros" que já preenche uma nova planta.`,
            '6. Ficha Fitotécnica da Planta (botão "Ficha" ou "Nova Planta"): listas selecionáveis de Espécie (com opção "+ Acrescentar nova espécie...") e Bancada/Setor (com opção "+ Acrescentar nova bancada..."), presets de substrato em 1 toque (incluindo a mistura especial do usuário: "31,7% Caqueira / 31,7% Perlita / 31,6% Casca de Arroz Carbonizada / 5% Carvão"), clonador rápido de lote de mudas/estacas com IDs sequenciais automáticos e histórico individual.',
            '7. Manejo em Lote One-Handed: ao marcar checkboxes das plantas, abre a barra inferior flutuante para aplicar Adubação (+30d ou +45d), Poda em Lote, Transplante em Lote, Agendamento Futuro ou Exclusão em Lote.',
            '8. Persistência e Backup: tudo salva automaticamente em localStorage e integra o botão global "Exportar Banco (.json)" com assinatura SHA-256 do Nexus Vault.',
            '',
            '=== PROTOCOLO QUANDO O USUÁRIO ENVIAR FOTO DE UMA PLANTA ===',
            'Ao receber imagem: 1) Confirme/identifique a espécie e correlacione com a planta em foco/acervo se aplicável; 2) Avalie saúde foliar e fitossanidade (clorose férrica vs nutricional, ácaros, cochonilhas, tripes, ferrugem das mirtáceas, turgor, insolação); 3) Avalie substrato visível, vaso e nebari; 4) Proponha encaminhamento estético e técnico (poda de seleção/ramificação, aramação, frente sugerida e timing ideal conforme estação/Lua atual no Brasil).',
            '',
            '=== RESUMO DE ALERTAS ATIVOS HOJE NO ACERVO ===',
            `Total de Plantas Ativas: ${plants.length}`,
            `Adubações Atrasadas (${overdueFert.length}): ${overdueFert.join(', ') || 'Nenhuma — todas em dia'}`,
            `Transplantes Vencidos (${overdueRepot.length}): ${overdueRepot.join(', ') || 'Nenhum'}`,
            `Alertas de Desarame <=7d (${urgentWiring.length}): ${urgentWiring.join(', ') || 'Nenhum'}`,
            `Próximos Manejos Agendados (${upcomingSched.length}): ${upcomingSched.join(', ') || 'Nenhum'}`,
            focusDossier,
            '=== INVENTÁRIO COMPLETO DO ACERVO DO USUÁRIO ===',
            inventoryLines || 'Nenhuma planta cadastrada.',
            '',
            `=== ÍNDICE DAS ${SPECIES_GUIDE_DB.length} ESPÉCIES DISPONÍVEIS NO GUIA BOTÂNICO ===`,
            all72Index,
            '',
            '=== FICHAS TÉCNICAS & REFERÊNCIAS DAS ESPÉCIES DO ACERVO / CONSULTADAS ===',
            guidesText
        ].join('\n');
    }

    function buildRecentChatTranscriptForFallback() {
        const prior = (aiChatState.messages || []).slice(-10);
        if (prior.length === 0) return '';
        const lines = prior.map((m) => `${m.role === 'user' ? 'USUÁRIO' : 'CONSULTOR IA'}: ${String(m.text || '').slice(0, 1200)}`);
        return `[Memória recente da conversa salva no navegador:\n${lines.join('\n')}\n]\n\nPergunta atual do usuário:\n`;
    }

    function extractInteractionOutputText(data) {
        if (!data || typeof data !== 'object') return '';
        if (typeof data.output_text === 'string' && data.output_text.trim()) {
            return data.output_text.trim();
        }
        if (Array.isArray(data.steps)) {
            const chunks = [];
            data.steps.forEach((st) => {
                if (st && st.type === 'model_output' && Array.isArray(st.content)) {
                    st.content.forEach((c) => {
                        if (c && c.type === 'text' && typeof c.text === 'string') {
                            chunks.push(c.text);
                        }
                    });
                }
            });
            if (chunks.length > 0) return chunks.join('\n').trim();
        }
        if (Array.isArray(data.outputs)) {
            const chunks = data.outputs
                .filter((o) => o && o.type === 'text' && typeof o.text === 'string')
                .map((o) => o.text);
            if (chunks.length > 0) return chunks.join('\n').trim();
        }
        return '';
    }

    async function requestGeminiInteraction(apiKey, model, systemInstruction, userText, photoObj, prevInteractionId) {
        const endpoint = 'https://generativelanguage.googleapis.com/v1beta/interactions';
        let inputPayload;
        if (photoObj && photoObj.apiBase64) {
            inputPayload = [
                { type: 'text', text: userText },
                { type: 'image', data: photoObj.apiBase64, mime_type: photoObj.mimeType || 'image/jpeg' }
            ];
        } else {
            inputPayload = userText;
        }

        const bodyObj = {
            model,
            system_instruction: systemInstruction,
            input: inputPayload
        };
        if (prevInteractionId) {
            bodyObj.previous_interaction_id = prevInteractionId;
        }

        const resp = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-goog-api-key': apiKey,
                'Api-Revision': '2026-05-20'
            },
            body: JSON.stringify(bodyObj)
        });

        const data = await resp.json().catch(() => ({}));
        if (!resp.ok) {
            const msg = (data && data.error && data.error.message) || `HTTP ${resp.status}`;
            const err = new Error(msg);
            err.status = resp.status;
            throw err;
        }
        return data;
    }

    async function sendAiChatMessage(optionalPresetText) {
        const C = global.VaultCore;
        if (isAiSending) return;

        const apiKey = getStoredGeminiKey();
        if (!apiKey) {
            const drawer = document.getElementById('ai-key-drawer');
            const keyInp = document.getElementById('ai-gemini-key-input');
            if (drawer) drawer.classList.remove('hidden');
            if (keyInp) keyInp.focus();
            C.toast('Cole e salve sua Gemini API Key gratuita do Google AI Studio para conversar em tempo real.', 'warning', 4500);
            return;
        }

        const inputEl = document.getElementById('ai-chat-input');
        const rawText = typeof optionalPresetText === 'string'
            ? optionalPresetText.trim()
            : String(inputEl ? inputEl.value : '').trim();

        const photoSnapshot = pendingAiPhoto ? Object.assign({}, pendingAiPhoto) : null;
        if (!rawText && !photoSnapshot) {
            if (inputEl) inputEl.focus();
            return;
        }

        const effectiveUserText = rawText || 'Analise detalhadamente esta foto da planta: identifique estado fitossanitário, vigor foliar, substrato/nebari e sugira os próximos passos ideais de manejo ou estilização.';
        const focusPlant = aiChatState.focusedPlantId !== 'ALL'
            ? plants.find((p) => p.id === aiChatState.focusedPlantId)
            : null;
        const focusLabel = focusPlant ? `${focusPlant.id} — ${focusPlant.popularName}` : '';

        const systemInstruction = buildBonsaiSpecialistSystemPrompt(effectiveUserText);
        const canReuseServerTurn = Boolean(
            aiChatState.lastInteractionId &&
            aiChatState.lastInteractionModel === aiChatState.model &&
            (Date.now() - (aiChatState.lastInteractionAt || 0)) < 20 * 3600 * 1000
        );
        const fallbackPrefix = !canReuseServerTurn ? buildRecentChatTranscriptForFallback() : '';

        aiChatState.messages.push({
            role: 'user',
            text: effectiveUserText,
            focusLabel,
            thumbDataUrl: photoSnapshot ? photoSnapshot.thumbDataUrl : null,
            ts: Date.now()
        });
        saveAiChatState();

        if (inputEl && typeof optionalPresetText !== 'string') {
            inputEl.value = '';
        }
        clearPendingAiPhoto();

        isAiSending = true;
        const sendBtn = document.getElementById('btn-ai-send');
        if (sendBtn) sendBtn.disabled = true;
        renderAiChatMessages(true);

        try {
            let apiData;
            try {
                const promptToSend = focusPlant
                    ? `[Planta em foco selecionada pelo usuário: ${focusPlant.id} — ${focusPlant.popularName}]\n${fallbackPrefix}${effectiveUserText}`
                    : `${fallbackPrefix}${effectiveUserText}`;
                apiData = await requestGeminiInteraction(
                    apiKey,
                    aiChatState.model,
                    systemInstruction,
                    promptToSend,
                    photoSnapshot,
                    canReuseServerTurn ? aiChatState.lastInteractionId : null
                );
            } catch (firstErr) {
                if (canReuseServerTurn && (firstErr.status === 400 || firstErr.status === 404)) {
                    const retryTranscript = buildRecentChatTranscriptForFallback();
                    const retryPrompt = focusPlant
                        ? `[Planta em foco selecionada pelo usuário: ${focusPlant.id} — ${focusPlant.popularName}]\n${retryTranscript}${effectiveUserText}`
                        : `${retryTranscript}${effectiveUserText}`;
                    apiData = await requestGeminiInteraction(
                        apiKey,
                        aiChatState.model,
                        systemInstruction,
                        retryPrompt,
                        photoSnapshot,
                        null
                    );
                } else {
                    throw firstErr;
                }
            }

            const replyText = extractInteractionOutputText(apiData);
            if (!replyText) {
                throw new Error('A API retornou uma resposta sem texto.');
            }

            aiChatState.lastInteractionId = apiData.id || null;
            aiChatState.lastInteractionModel = aiChatState.model;
            aiChatState.lastInteractionAt = Date.now();
            aiChatState.messages.push({
                role: 'assistant',
                text: replyText,
                model: aiChatState.model,
                interactionId: apiData.id || null,
                ts: Date.now()
            });
            saveAiChatState();
        } catch (err) {
            aiChatState.messages.push({
                role: 'assistant',
                text: `⚠️ **Não foi possível concluir a consulta à API Gemini:** ${err.message || 'Erro de rede'}.\n\nVerifique se sua **API Key** do Google AI Studio está correta no botão **API Key** acima e se há conexão ativa com a internet.`,
                model: aiChatState.model,
                ts: Date.now()
            });
            saveAiChatState();
            C.toast('Falha na consulta Gemini: ' + (err.message || 'erro desconhecido'), 'error', 4500);
        } finally {
            isAiSending = false;
            if (sendBtn) sendBtn.disabled = false;
            renderAiChatMessages(true);
        }
    }

    // =========================================================================
    // 9. LISTENERS & INICIALIZAÇÃO
    // =========================================================================
    function bindEvents() {
        const C = global.VaultCore;

        const btnIdealProc = document.getElementById('btn-bonsai-ideal-procedure');
        if (btnIdealProc) {
            btnIdealProc.addEventListener('click', () => openProcedureModal(null));
        }

        // Listeners do Consultor IA Fitotécnico Multimodal
        const btnAiChatOpen = document.getElementById('btn-bonsai-ai-chat');
        if (btnAiChatOpen) {
            btnAiChatOpen.addEventListener('click', () => openAiChatModal(null));
        }
        const btnAiChatClose = document.getElementById('btn-ai-chat-close');
        if (btnAiChatClose) {
            btnAiChatClose.addEventListener('click', closeAiChatModal);
        }
        const btnAiToggleKey = document.getElementById('btn-ai-toggle-key');
        if (btnAiToggleKey) {
            btnAiToggleKey.addEventListener('click', () => {
                const drawer = document.getElementById('ai-key-drawer');
                if (drawer) drawer.classList.toggle('hidden');
            });
        }
        const btnAiKeyVis = document.getElementById('btn-ai-key-visibility');
        if (btnAiKeyVis) {
            btnAiKeyVis.addEventListener('click', () => {
                const inp = document.getElementById('ai-gemini-key-input');
                if (!inp) return;
                const isPwd = inp.type === 'password';
                inp.type = isPwd ? 'text' : 'password';
                btnAiKeyVis.textContent = isPwd ? 'Ocultar' : 'Mostrar';
            });
        }
        const btnAiSaveKey = document.getElementById('btn-ai-save-key');
        if (btnAiSaveKey) {
            btnAiSaveKey.addEventListener('click', () => {
                const inp = document.getElementById('ai-gemini-key-input');
                const val = String(inp ? inp.value : '').trim();
                C.store.updateProfile({ geminiApiKey: val });
                syncAiHeaderControls();
                if (val) {
                    const drawer = document.getElementById('ai-key-drawer');
                    if (drawer) drawer.classList.add('hidden');
                    C.toast('Gemini API Key salva localmente neste navegador!', 'success', 2600);
                } else {
                    C.toast('Chave API removida deste navegador.', 'info', 2200);
                }
            });
        }
        const aiModelSel = document.getElementById('ai-chat-model-select');
        if (aiModelSel) {
            aiModelSel.addEventListener('change', (e) => {
                const nextModel = e.target.value;
                if (ALLOWED_AI_MODELS.includes(nextModel)) {
                    aiChatState.model = nextModel;
                    aiChatState.lastInteractionId = null;
                    saveAiChatState();
                }
            });
        }
        const aiFocusSel = document.getElementById('ai-chat-plant-focus');
        if (aiFocusSel) {
            aiFocusSel.addEventListener('change', (e) => {
                aiChatState.focusedPlantId = e.target.value || 'ALL';
                saveAiChatState();
                if (aiChatState.messages.length === 0) renderAiChatMessages(false);
            });
        }
        const btnAiNewChat = document.getElementById('btn-ai-new-chat');
        if (btnAiNewChat) {
            btnAiNewChat.addEventListener('click', () => {
                if (aiChatState.messages.length > 0 && !window.confirm('Iniciar uma nova conversa? O histórico atual deste chat será limpo.')) {
                    return;
                }
                aiChatState.messages = [];
                aiChatState.lastInteractionId = null;
                aiChatState.lastInteractionModel = null;
                aiChatState.lastInteractionAt = 0;
                clearPendingAiPhoto();
                saveAiChatState();
                renderAiChatMessages(true);
                C.toast('Nova conversa iniciada com contexto atualizado do acervo.', 'info', 2000);
            });
        }
        const btnAiAttach = document.getElementById('btn-ai-attach-photo');
        const aiPhotoInp = document.getElementById('ai-photo-input');
        if (btnAiAttach && aiPhotoInp) {
            btnAiAttach.addEventListener('click', () => aiPhotoInp.click());
            aiPhotoInp.addEventListener('change', (e) => {
                const f = e.target.files && e.target.files[0];
                if (f) attachPhotoFileToAiChat(f);
            });
        }
        const btnAiRemovePhoto = document.getElementById('btn-ai-remove-photo');
        if (btnAiRemovePhoto) {
            btnAiRemovePhoto.addEventListener('click', clearPendingAiPhoto);
        }
        const aiChatInput = document.getElementById('ai-chat-input');
        if (aiChatInput) {
            aiChatInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    sendAiChatMessage();
                }
            });
            aiChatInput.addEventListener('paste', (e) => {
                const items = e.clipboardData && e.clipboardData.items;
                if (!items) return;
                for (let i = 0; i < items.length; i++) {
                    if (items[i].type && items[i].type.startsWith('image/')) {
                        const blob = items[i].getAsFile();
                        if (blob) {
                            attachPhotoFileToAiChat(blob);
                            C.toast('Imagem da área de transferência anexada ao chat!', 'info', 2000);
                        }
                        break;
                    }
                }
            });
        }
        const btnAiSend = document.getElementById('btn-ai-send');
        if (btnAiSend) {
            btnAiSend.addEventListener('click', () => sendAiChatMessage());
        }
        document.querySelectorAll('[data-ai-quick]').forEach((chip) => {
            chip.addEventListener('click', () => {
                const tpl = chip.getAttribute('data-ai-quick') || '';
                if (tpl === '__FOCUS_AUDIT__') {
                    const fp = aiChatState.focusedPlantId !== 'ALL'
                        ? plants.find((p) => p.id === aiChatState.focusedPlantId)
                        : plants[0];
                    if (fp) {
                        aiChatState.focusedPlantId = fp.id;
                        syncAiHeaderControls();
                        sendAiChatMessage(`Faça uma auditoria fitotécnica completa do exemplar ${fp.id} (${fp.popularName}): avalie o substrato atual, ciclos de adubação e transplante, histórico de manejos, compatibilidade com a estação e Lua de hoje e recomende os próximos passos.`);
                    }
                    return;
                }
                if (tpl.includes('Vou anexar a foto')) {
                    if (aiChatInput) {
                        aiChatInput.value = 'Analise a foto em anexo: faça o diagnóstico fitossanitário das folhas/substrato e sugira os próximos passos de poda, aramação e estilização.';
                        aiChatInput.focus();
                    }
                    if (aiPhotoInp && !pendingAiPhoto) aiPhotoInp.click();
                    return;
                }
                sendAiChatMessage(tpl);
            });
        });

        const btnPruneHist = document.getElementById('btn-bonsai-prune-history');
        if (btnPruneHist) {
            btnPruneHist.addEventListener('click', openPruneHistoryModal);
        }

        const btnPruneHistClose = document.getElementById('btn-prune-history-close');
        if (btnPruneHistClose) {
            btnPruneHistClose.addEventListener('click', closePruneHistoryModal);
        }

        document.querySelectorAll('.ph-filter-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                renderPruneHistoryModal(btn.getAttribute('data-ph-filter'));
            });
        });

        const btnExportPruneCsv = document.getElementById('btn-export-prune-csv');
        if (btnExportPruneCsv) {
            btnExportPruneCsv.addEventListener('click', () => {
                const rows = collectGlobalPruningTimeline(currentPruneHistoryFilter, currentPruneHistoryQuery);
                const headers = ['Data', 'Fase Lunar', 'ID', 'Espécie', 'Bancada', 'Tipo', 'Detalhe'];
                const csvRows = rows.map((r) => {
                    const lm = (r.date && /^\d{4}-\d{2}-\d{2}$/.test(r.date)) ? getMoonPhase(new Date(r.date + 'T12:00:00')).phaseName : '—';
                    return [r.date, lm, r.plantId, r.popularName, r.bench, r.type, r.detail];
                });
                C.exportCSV(`historico-podas-bonsai-${C.todayISO()}.csv`, headers, csvRows);
                C.toast('Histórico de podas exportado em CSV!', 'success');
            });
        }

        const pruneSearchInp = document.getElementById('prune-history-search');
        if (pruneSearchInp) {
            pruneSearchInp.addEventListener('input', (e) => {
                currentPruneHistoryQuery = e.target.value;
                renderPruneHistoryModal(currentPruneHistoryFilter);
            });
        }

        const btnProcClose = document.getElementById('btn-procedure-modal-close');
        if (btnProcClose) {
            btnProcClose.addEventListener('click', closeProcedureModal);
        }

        document.querySelectorAll('.proc-filter-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                const cat = btn.getAttribute('data-proc-filter');
                renderProcedureModal(cat);
            });
        });

        document.getElementById('btn-bonsai-new').addEventListener('click', () => openModal(null));
        document.getElementById('btn-bonsai-guide').addEventListener('click', openGuideModal);
        document.getElementById('btn-guide-modal-close').addEventListener('click', closeGuideModal);
        document.getElementById('btn-bonsai-export-csv').addEventListener('click', exportBonsaiCSV);

        const guideSearch = document.getElementById('guide-search-input');
        if (guideSearch) {
            guideSearch.addEventListener('input', (e) => {
                renderGuideSpeciesList(e.target.value);
            });
        }

        document.querySelectorAll('.guide-group-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                selectedGuideGroup = btn.getAttribute('data-guide-group') || 'ALL';
                syncGuideGroupChips();
                renderGuideSpeciesList(guideSearch ? guideSearch.value : '');
                const listEl = document.getElementById('guide-species-list');
                if (listEl) listEl.scrollTop = 0;
            });
        });

        const seasonSelect = document.getElementById('seasonal-month-select');
        if (seasonSelect) {
            seasonSelect.addEventListener('change', (e) => {
                selectedCalendarMonth = parseInt(e.target.value, 10);
                updateMonthChipsUI();
                renderSeasonalPanel();
            });
        }

        document.querySelectorAll('[data-month-chip]').forEach((btn) => {
            btn.addEventListener('click', () => {
                selectedCalendarMonth = parseInt(btn.getAttribute('data-month-chip'), 10);
                if (seasonSelect) seasonSelect.value = String(selectedCalendarMonth);
                updateMonthChipsUI();
                renderSeasonalPanel();
            });
        });

        document.getElementById('bonsai-search').addEventListener('input', (e) => {
            filters.search = e.target.value;
            renderPlantList();
        });

        document.getElementById('bonsai-filter-species').addEventListener('change', (e) => {
            filters.species = e.target.value;
            renderPlantList();
        });

        document.getElementById('bonsai-filter-bench').addEventListener('change', (e) => {
            filters.bench = e.target.value;
            renderPlantList();
        });

        document.getElementById('bonsai-filter-stage').addEventListener('change', (e) => {
            filters.stage = e.target.value;
            renderPlantList();
        });

        document.getElementById('bonsai-sort-by').addEventListener('change', (e) => {
            filters.sortBy = e.target.value;
            renderPlantList();
        });

        document.querySelectorAll('[data-bonsai-status-chip]').forEach((chip) => {
            chip.addEventListener('click', () => {
                filters.statusMode = chip.getAttribute('data-bonsai-status-chip');
                renderAll();
            });
        });

        document.getElementById('btn-bonsai-select-visible').addEventListener('click', () => {
            const visible = getFilteredPlants();
            visible.forEach(({ plant }) => selectedIds.add(plant.id));
            renderPlantList();
            C.toast(`${visible.length} planta(s) visível(is) selecionada(s).`, 'info', 2000);
        });

        document.getElementById('btn-bonsai-clear-sel').addEventListener('click', () => {
            selectedIds.clear();
            renderPlantList();
        });

        // Ações em lote
        document.getElementById('btn-batch-fert-30').addEventListener('click', () => applyBatchFertilization(30));
        document.getElementById('btn-batch-fert-45').addEventListener('click', () => applyBatchFertilization(45));
        document.getElementById('btn-batch-repot').addEventListener('click', applyBatchRepot);
        const btnBatchPrune = document.getElementById('btn-batch-prune');
        if (btnBatchPrune) btnBatchPrune.addEventListener('click', applyBatchPruning);
        document.getElementById('btn-batch-delete').addEventListener('click', deleteSelectedBatch);

        const schedBox = document.getElementById('bonsai-batch-schedule-box');
        document.getElementById('btn-batch-schedule-toggle').addEventListener('click', () => {
            schedBox.classList.toggle('hidden');
            const dtIn = document.getElementById('batch-sched-date');
            if (!dtIn.value) dtIn.value = C.addDaysISO(C.todayISO(), 7);
        });

        document.getElementById('btn-batch-sched-apply').addEventListener('click', () => {
            const dt = document.getElementById('batch-sched-date').value;
            const tp = document.getElementById('batch-sched-type').value.trim();
            applyBatchSchedule(dt, tp);
            schedBox.classList.add('hidden');
        });

        // Modal
        document.getElementById('btn-bonsai-modal-close').addEventListener('click', closeModal);
        document.getElementById('btn-bf-cancel').addEventListener('click', closeModal);

        document.getElementById('bf-popular').addEventListener('change', (e) => {
            const rawVal = e.target.value;
            const customInput = document.getElementById('bf-popular-custom');
            const sciInput = document.getElementById('bf-scientific');
            const subInput = document.getElementById('bf-substrate');

            if (rawVal === '__NEW__') {
                if (customInput) {
                    customInput.classList.remove('hidden');
                    customInput.required = true;
                    customInput.value = '';
                    customInput.focus();
                }
                if (!editingId && sciInput) sciInput.value = '';
                return;
            }

            if (customInput) {
                customInput.classList.add('hidden');
                customInput.required = false;
                customInput.value = '';
            }

            const val = rawVal.trim().toLowerCase();
            const found = SPECIES_GUIDE_DB.find((s) => s.popular.toLowerCase() === val);
            if (found) {
                if (sciInput) sciInput.value = found.scientific;
                if (subInput && (!subInput.value.trim() || !editingId)) subInput.value = found.substrate;
            } else {
                const existingSameSpecies = plants.find((p) => p.popularName && p.popularName.toLowerCase() === val && p.scientificName);
                if (existingSameSpecies && sciInput && (!sciInput.value.trim() || !editingId)) {
                    sciInput.value = existingSameSpecies.scientificName;
                }
            }
        });

        document.getElementById('bf-bench').addEventListener('change', (e) => {
            const customInput = document.getElementById('bf-bench-custom');
            if (!customInput) return;
            if (e.target.value === '__NEW__') {
                customInput.classList.remove('hidden');
                customInput.required = true;
                customInput.value = '';
                customInput.focus();
            } else {
                customInput.classList.add('hidden');
                customInput.required = false;
                customInput.value = '';
            }
        });

        document.querySelectorAll('[data-sub-preset]').forEach((btn) => {
            btn.addEventListener('click', () => {
                document.getElementById('bf-substrate').value = btn.getAttribute('data-sub-preset');
            });
        });

        document.getElementById('btn-bf-add-log').addEventListener('click', () => {
            if (!editingId) return;
            const target = plants.find((p) => p.id === editingId);
            const cat = document.getElementById('bf-quick-log-category').value;
            const inp = document.getElementById('bf-quick-log-input');
            if (!target || !inp.value.trim()) return;
            const logDate = C.todayISO();
            target.logs.unshift({
                date: logDate,
                type: cat,
                detail: inp.value.trim()
            });
            if (cat.toLowerCase().includes('poda') || cat.toLowerCase().includes('pinçagem') || cat.toLowerCase().includes('desfolha')) {
                target.lastPruning = logDate;
            }
            if (cat.toLowerCase().includes('transplante') || cat.toLowerCase().includes('raiz')) {
                target.lastRepot = logDate;
            }
            if (cat.toLowerCase().includes('adubação')) {
                target.lastFertilization = logDate;
            }
            inp.value = '';
            saveData(false);
            renderModalLogs(target);
        });

        document.querySelectorAll('.btn-quick-chip-log').forEach((chip) => {
            chip.addEventListener('click', () => {
                const cat = chip.getAttribute('data-chip-cat');
                const txt = chip.getAttribute('data-chip-txt');
                const catSel = document.getElementById('bf-quick-log-category');
                const inp = document.getElementById('bf-quick-log-input');
                if (catSel) catSel.value = cat;
                if (inp) {
                    inp.value = txt;
                    inp.focus();
                }
            });
        });

        document.getElementById('btn-bf-clone-exec').addEventListener('click', () => {
            if (!editingId) return;
            const src = plants.find((p) => p.id === editingId);
            const qty = document.getElementById('bf-clone-qty').value;
            if (!src) return;
            closeModal();
            clonePlantBatch(src, qty);
        });

        document.getElementById('btn-bf-delete-single').addEventListener('click', () => {
            if (!editingId) return;
            if (!window.confirm(`Excluir o exemplar ${editingId}?`)) return;
            plants = plants.filter((p) => p.id !== editingId);
            selectedIds.delete(editingId);
            saveData(false);
            closeModal();
            renderAll();
            C.toast('Exemplar excluído.', 'warning');
        });

        document.getElementById('bonsai-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const newId = document.getElementById('bf-id').value.trim();
            const conflict = plants.find((p) => p.id.toLowerCase() === newId.toLowerCase() && p.id !== editingId);
            if (conflict) {
                C.toast(`Já existe uma planta com o código ${newId}.`, 'error');
                return;
            }

            const popularSel = document.getElementById('bf-popular');
            const popularCustom = document.getElementById('bf-popular-custom');
            const resolvedPopular = popularSel.value === '__NEW__'
                ? popularCustom.value.trim()
                : popularSel.value.trim();
            if (!resolvedPopular) {
                C.toast('Informe o nome popular da espécie.', 'error');
                (popularSel.value === '__NEW__' ? popularCustom : popularSel).focus();
                return;
            }

            const benchSel = document.getElementById('bf-bench');
            const benchCustom = document.getElementById('bf-bench-custom');
            const resolvedBench = benchSel.value === '__NEW__'
                ? benchCustom.value.trim()
                : benchSel.value.trim();
            if (!resolvedBench) {
                C.toast('Informe a bancada / setor.', 'error');
                (benchSel.value === '__NEW__' ? benchCustom : benchSel).focus();
                return;
            }

            const existing = editingId ? plants.find((p) => p.id === editingId) : null;
            const record = normalizePlant({
                id: newId,
                popularName: resolvedPopular,
                scientificName: document.getElementById('bf-scientific').value,
                bench: resolvedBench,
                stage: document.getElementById('bf-stage').value,
                pot: document.getElementById('bf-pot').value,
                substrate: document.getElementById('bf-substrate').value,
                lastFertilization: document.getElementById('bf-last-fert').value,
                fertCycleDays: Number(document.getElementById('bf-fert-cycle').value),
                lastRepot: document.getElementById('bf-last-repot').value,
                repotCycleMonths: Number(document.getElementById('bf-repot-cycle').value),
                lastPruning: document.getElementById('bf-last-pruning').value,
                lastStyling: document.getElementById('bf-last-styling').value,
                wiringDueDate: document.getElementById('bf-wiring-due').value,
                nextInterventionDate: document.getElementById('bf-next-date').value,
                nextInterventionType: document.getElementById('bf-next-type').value,
                notes: document.getElementById('bf-notes').value,
                logs: existing ? existing.logs : [{ date: C.todayISO(), type: 'Cadastro Inicial', detail: 'Exemplar incluído no acervo' }]
            }, plants.length);

            if (existing) {
                const idx = plants.findIndex((p) => p.id === editingId);
                plants[idx] = record;
            } else {
                plants.unshift(record);
            }

            saveData(true);
            closeModal();
            renderAll();
        });
    }

    function syncFilterSelects() {
        const spSel = document.getElementById('bonsai-filter-species');
        const bnSel = document.getElementById('bonsai-filter-bench');
        const C = global.VaultCore;

        if (spSel) {
            const speciesSet = Array.from(new Set(plants.map((p) => p.popularName))).sort((a, b) => a.localeCompare(b, 'pt-BR'));
            if (filters.species !== 'ALL' && !speciesSet.includes(filters.species)) filters.species = 'ALL';
            spSel.innerHTML = `<option value="ALL">Todas as Espécies (${speciesSet.length})</option>` +
                speciesSet.map((s) => `<option value="${C.esc(s)}" ${filters.species === s ? 'selected' : ''}>${C.esc(s)}</option>`).join('');
        }

        if (bnSel) {
            const benchSet = Array.from(new Set(plants.map((p) => p.bench))).sort((a, b) => a.localeCompare(b, 'pt-BR'));
            if (filters.bench !== 'ALL' && !benchSet.includes(filters.bench)) filters.bench = 'ALL';
            bnSel.innerHTML = `<option value="ALL">Todas Bancadas (${benchSet.length})</option>` +
                benchSet.map((b) => `<option value="${C.esc(b)}" ${filters.bench === b ? 'selected' : ''}>${C.esc(b)}</option>`).join('');
        }
    }

    function renderAll() {
        renderKPIs();
        renderSeasonalPanel();
        syncFilterSelects();
        renderPlantList();
        global.VaultCore.refreshIcons();
    }

    function init() {
        mountShell();
        loadData();
        loadAiChatState();
        renderAll();

        window.addEventListener('vault:restored', () => {
            loadData();
            loadAiChatState();
            renderAll();
        });
    }

    global.VaultTabBonsai = { init, renderAll };
})(window);
