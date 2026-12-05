'use strict';
// Z|símbolo|nome|massa|eletroneg.|categoria|estrutura|natureza|descrição
const RAW = `
1|H|Hidrogênio|1,008|2,20|nm|di|Quase sempre combinado: água (H₂O), hidrocarbonetos e matéria orgânica; H₂ livre é raro na Terra.|Elemento mais leve e mais abundante do universo (~75% da massa da matéria comum). É o combustível das estrelas, que o fundem em hélio.
2|He|Hélio|4,0026||gn|mono|Gás natural e traços na atmosfera; formado pelo decaimento alfa de elementos radioativos.|Segundo elemento mais abundante do universo. Gás nobre muito leve, usado em balões e no resfriamento de ímãs supercondutores (hélio líquido a −269 °C).
3|Li|Lítio|6,94|0,98|am|bcc|Minerais como o espodumênio e salmouras de lagos salgados.|Metal mais leve que existe, tão pouco denso que flutua na água. É a base das baterias de íon-lítio de celulares e carros elétricos.
4|Be|Berílio|9,0122|1,57|ate|hcp|Mineral berilo, cujas variedades são a esmeralda e a água-marinha.|Metal leve e muito rígido, quase transparente aos raios X — usado em janelas de detectores e no telescópio James Webb. Seus compostos são tóxicos.
5|B|Boro|10,81|2,04|sm|b12|Bórax e ácido bórico, em depósitos de lagos secos.|Semimetal duríssimo cujos átomos se organizam em icosaedros B₁₂. Usado em vidros resistentes ao calor (borossilicato) e como absorvedor de nêutrons.
6|C|Carbono|12,011|2,55|nm|graf|Grafite e diamante nativos, CO₂ no ar, carbonatos (calcário) e em todos os seres vivos.|Base da química orgânica e da vida. Nas condições ambiente o grafite é a forma mais estável; o diamante é metaestável. Também forma grafeno, nanotubos e fulerenos.
7|N|Nitrogênio|14,007|3,04|nm|di|Livre como N₂: cerca de 78% da atmosfera.|A ligação tripla do N₂ é uma das mais fortes da química, por isso o gás é pouco reativo. Essencial em proteínas e no DNA.
8|O|Oxigênio|15,999|3,44|nm|di|Livre como O₂ (21% do ar); combinado na água e nos silicatos das rochas.|Elemento mais abundante da crosta terrestre. Também forma o ozônio (O₃), que protege a Terra da radiação ultravioleta.
9|F|Flúor|18,998|3,98|ha|di|Fluorita (CaF₂) e criolita; nunca livre.|Elemento mais eletronegativo e mais reativo da tabela. Fluoretos protegem os dentes; o teflon é um polímero de carbono e flúor.
10|Ne|Neônio|20,180||gn|mono|Traços na atmosfera (0,0018%).|Gás nobre famoso pela luz vermelho-alaranjada dos letreiros luminosos.
11|Na|Sódio|22,990|0,93|am|bcc|Halita (sal-gema, NaCl) e dissolvido na água do mar.|Metal alcalino macio (corta com faca) que reage violentamente com a água. O íon Na⁺ é essencial para a transmissão de impulsos nervosos.
12|Mg|Magnésio|24,305|1,31|ate|hcp|Dolomita, magnesita e íons na água do mar.|Metal leve usado em ligas para aviões e carros. Queima com luz branca intensa e é o átomo central da clorofila.
13|Al|Alumínio|26,982|1,61|mp|fcc|Bauxita (minério de Al₂O₃) e argilas.|Metal mais abundante da crosta terrestre. Uma fina camada de óxido o protege da corrosão. Muito reciclado.
14|Si|Silício|28,085|1,90|sm|diam|Quartzo (SiO₂), areia e silicatos — nunca livre.|Segundo elemento mais abundante da crosta. Semicondutor que é a base dos chips e das células solares.
15|P|Fósforo|30,974|2,19|nm|p4|Fosfatos minerais, como a apatita; nunca livre.|O fósforo branco (P₄) é o estado de referência padrão; o vermelho e o negro são formas mais estáveis termodinamicamente. Essencial no DNA, nos ossos e no ATP.
16|S|Enxofre|32,06|2,58|nm|s8|Enxofre nativo próximo a vulcões, sulfetos (pirita) e sulfatos (gipsita).|A forma estável é o enxofre rômbico, formado por anéis em coroa S₈. Usado na fabricação de ácido sulfúrico, o químico industrial mais produzido.
17|Cl|Cloro|35,45|3,16|ha|di|Halita (NaCl) e dissolvido na água do mar.|Gás amarelo-esverdeado e tóxico. Usado no tratamento de água, na produção de PVC e em alvejantes.
18|Ar|Argônio|39,948||gn|mono|Atmosfera (0,93%), proveniente do decaimento do ⁴⁰K.|Gás nobre mais abundante no ar. Usado como atmosfera inerte em soldagem e em lâmpadas.
19|K|Potássio|39,098|0,82|am|bcc|Silvita (KCl), feldspatos e micas.|Metal alcalino muito reativo. O íon K⁺ é essencial para o funcionamento das células; adubos são ricos em potássio.
20|Ca|Cálcio|40,078|1,00|ate|fcc|Calcário e mármore (CaCO₃), gipsita (CaSO₄·2H₂O).|Componente principal de ossos, dentes e conchas. Base do cimento e da cal.
21|Sc|Escândio|44,956|1,36|mt|hcp|Disperso em minerais raros, como a tortveitita.|Metal leve; pequenas quantidades em ligas de alumínio produzem quadros de bicicleta e tacos esportivos.
22|Ti|Titânio|47,867|1,54|mt|hcp|Ilmenita (FeTiO₃) e rutilo (TiO₂).|Leve, resistente e biocompatível: usado em próteses, implantes e aeronaves. O TiO₂ é o pigmento branco mais usado.
23|V|Vanádio|50,942|1,63|mt|bcc|Vanadinita, carnotita e petróleo.|Aumenta a dureza e a resistência do aço. Usado em baterias de fluxo para armazenar energia.
24|Cr|Cromo|51,996|1,66|mt|bcc|Cromita (FeCr₂O₄).|Dá brilho e resistência à corrosão (aço inox, cromagem). Exceção famosa da distribuição: 3d⁵ 4s¹.
25|Mn|Manganês|54,938|1,55|mt|cplx|Pirolusita (MnO₂) e nódulos no fundo do oceano.|Essencial na fabricação do aço. Sua forma estável (α-Mn) tem uma estrutura cúbica complexa com 58 átomos por célula.
26|Fe|Ferro|55,845|1,83|mt|bcc|Hematita (Fe₂O₃) e magnetita (Fe₃O₄); o Brasil é grande produtor.|Metal mais usado pela humanidade, na forma de aço. O núcleo da Terra é majoritariamente ferro. É ferromagnético e está na hemoglobina.
27|Co|Cobalto|58,933|1,88|mt|hcp|Cobaltita e associado a minérios de níquel e cobre.|Ferromagnético; usado em baterias, superligas e no pigmento azul-cobalto. Faz parte da vitamina B12.
28|Ni|Níquel|58,693|1,91|mt|fcc|Pentlandita e lateritas.|Resistente à corrosão; usado no aço inox, em moedas e baterias. Ferromagnético.
29|Cu|Cobre|63,546|1,90|mt|fcc|Cobre nativo e calcopirita (CuFeS₂).|Excelente condutor elétrico, usado em fios. Um dos primeiros metais trabalhados pelo ser humano. Exceção na distribuição: 3d¹⁰ 4s¹.
30|Zn|Zinco|65,38|1,65|mt|hcp|Esfalerita (ZnS).|Usado na galvanização do aço contra ferrugem e na liga latão (Cu + Zn). Essencial para o sistema imunológico.
31|Ga|Gálio|69,723|1,81|mp|orto|Traços na bauxita e na esfalerita.|Derrete na palma da mão (29,8 °C). GaAs e GaN são semicondutores usados em LEDs e lasers. No sólido os átomos formam pares Ga₂.
32|Ge|Germânio|72,630|2,01|sm|diam|Subproduto do refino de zinco.|Semimetal semicondutor previsto por Mendeleev como "eka-silício". Usado em fibras ópticas e óptica infravermelha.
33|As|Arsênio|74,922|2,18|sm|layer|Arsenopirita (FeAsS) e outros sulfetos.|Semimetal tóxico. O arsênio cinza (forma estável) é formado por camadas onduladas de átomos. Usado em semicondutores (GaAs).
34|Se|Selênio|78,971|2,55|nm|helix|Em minérios de cobre (subproduto).|O selênio cinza é formado por cadeias helicoidais. É fotocondutor e um micronutriente essencial.
35|Br|Bromo|79,904|2,96|ha|diliq|Brometos dissolvidos na água do mar e em salmouras.|Um dos dois únicos elementos líquidos a 25 °C: um líquido vermelho-castanho de moléculas Br₂, que evapora facilmente.
36|Kr|Criptônio|83,798|3,00|gn|mono|Traços na atmosfera.|Gás nobre usado em lâmpadas de alto desempenho e em lasers.
37|Rb|Rubídio|85,468|0,82|am|bcc|Lepidolita e polucita.|Metal alcalino que pega fogo em contato com o ar. Usado em relógios atômicos e GPS.
38|Sr|Estrôncio|87,62|0,95|ate|fcc|Celestita (SrSO₄) e estroncianita.|Seus sais dão a cor vermelha dos fogos de artifício.
39|Y|Ítrio|88,906|1,22|mt|hcp|Monazita e xenotímio (com terras-raras).|Usado em LEDs brancos, lasers (YAG) e supercondutores de alta temperatura (YBCO).
40|Zr|Zircônio|91,224|1,33|mt|hcp|Zircão (ZrSiO₄).|Muito resistente à corrosão e transparente a nêutrons: reveste o combustível de reatores nucleares.
41|Nb|Nióbio|92,906|1,6|mt|bcc|Pirocloro — o Brasil (Araxá, MG) detém cerca de 90% da produção mundial.|Supercondutor usado em ímãs de ressonância magnética e no acelerador LHC. Melhora a resistência de aços.
42|Mo|Molibdênio|95,95|2,16|mt|bcc|Molibdenita (MoS₂).|Alto ponto de fusão; usado em aços especiais. Essencial em enzimas que fixam nitrogênio.
43|Tc|Tecnécio|[98]|1,9|mt|hcp|Praticamente inexistente na natureza; obtido em reatores.|Primeiro elemento produzido artificialmente (1937). O ⁹⁹ᵐTc é o radioisótopo mais usado em diagnósticos de medicina nuclear.
44|Ru|Rutênio|101,07|2,2|mt|hcp|Em minérios de platina.|Metal do grupo da platina, usado em contatos elétricos e catalisadores.
45|Rh|Ródio|102,91|2,28|mt|fcc|Em minérios de platina.|Um dos metais mais caros do mundo; usado em catalisadores automotivos.
46|Pd|Paládio|106,42|2,20|mt|fcc|Nativo ou junto a minérios de platina e níquel.|Absorve até 900 vezes seu volume em hidrogênio. Exceção na distribuição: 4d¹⁰ (sem elétrons em 5s).
47|Ag|Prata|107,87|1,93|mt|fcc|Prata nativa e argentita (Ag₂S).|Melhor condutor elétrico e térmico entre todos os metais. Tem ação antibacteriana.
48|Cd|Cádmio|112,41|1,69|mt|hcp|Em minérios de zinco.|Tóxico; usado em baterias Ni-Cd, pigmentos e barras de controle de reatores.
49|In|Índio|114,82|1,78|mp|tet|Em minérios de zinco.|Tão macio que "grita" ao ser dobrado. O óxido de índio-estanho (ITO) é usado em telas sensíveis ao toque.
50|Sn|Estanho|118,71|1,96|mp|tet|Cassiterita (SnO₂).|O estanho branco (β, tetragonal) é estável acima de 13 °C; abaixo dele vira lentamente estanho cinza (α). Usado em soldas e no bronze.
51|Sb|Antimônio|121,76|2,05|sm|layer|Estibinita (Sb₂S₃).|Semimetal em camadas onduladas; usado em ligas de chumbo e retardantes de chama.
52|Te|Telúrio|127,60|2,1|sm|helix|Teluretos de ouro e prata.|Forma cadeias helicoidais como o selênio. Usado em painéis solares de CdTe.
53|I|Iodo|126,90|2,66|ha|dicr|Iodatos, algas marinhas e água do mar.|Sólido cinza-violeta formado por moléculas I₂, que sublima em vapor violeta. Essencial para a tireoide (sal iodado).
54|Xe|Xenônio|131,29|2,6|gn|mono|Traços na atmosfera.|Gás nobre que forma compostos (como XeF₂). Usado em faróis de carros e na propulsão iônica de satélites.
55|Cs|Césio|132,91|0,79|am|bcc|Polucita.|Metal muito reativo que funde a 28 °C. A transição do ¹³³Cs define o segundo nos relógios atômicos.
56|Ba|Bário|137,33|0,89|ate|bcc|Barita (BaSO₄).|O sulfato de bário é contraste em radiografias do sistema digestivo; sais de bário dão cor verde aos fogos.
57|La|Lantânio|138,91|1,10|la|dhcp|Monazita e bastnasita (terras-raras).|Dá nome à série dos lantanídeos. Usado em lentes de câmeras e baterias NiMH.
58|Ce|Cério|140,12|1,12|la|fcc|Monazita e bastnasita.|Lantanídeo mais abundante. Usado em pedras de isqueiro e no polimento de vidros.
59|Pr|Praseodímio|140,91|1,13|la|dhcp|Monazita e bastnasita.|Usado em ímãs permanentes e em vidros de proteção para soldadores.
60|Nd|Neodímio|144,24|1,14|la|dhcp|Monazita e bastnasita.|Ímãs de neodímio (NdFeB) são os ímãs permanentes mais fortes: motores, fones e discos rígidos.
61|Pm|Promécio|[145]||la|dhcp|Traços ínfimos em minérios de urânio.|Todos os seus isótopos são radioativos. Usado em baterias nucleares e tintas luminosas.
62|Sm|Samário|150,36|1,17|la|rhomb|Monazita e bastnasita.|Ímãs de samário-cobalto resistem a altas temperaturas.
63|Eu|Európio|151,96|1,2|la|bcc|Monazita e bastnasita.|Fluorescente: produz o vermelho e o azul em telas e as marcas de segurança das notas de euro.
64|Gd|Gadolínio|157,25|1,20|la|hcp|Monazita e bastnasita.|Usado como contraste em exames de ressonância magnética. Exceção: 4f⁷ 5d¹ 6s².
65|Tb|Térbio|158,93|1,1|la|hcp|Monazita e bastnasita.|Fósforo verde em telas e lâmpadas; usado em ligas magnetostritivas.
66|Dy|Disprósio|162,50|1,22|la|hcp|Monazita e bastnasita.|Adicionado a ímãs de neodímio para que resistam ao calor em carros elétricos.
67|Ho|Hólmio|164,93|1,23|la|hcp|Monazita e bastnasita.|Possui o maior momento magnético entre os elementos; usado em lasers médicos.
68|Er|Érbio|167,26|1,24|la|hcp|Monazita e bastnasita.|Fibras ópticas dopadas com érbio amplificam sinais da internet.
69|Tm|Túlio|168,93|1,25|la|hcp|Monazita e bastnasita.|Um dos lantanídeos mais raros; fonte de raios X portátil.
70|Yb|Itérbio|173,05|1,1|la|fcc|Monazita e bastnasita.|Usado em relógios atômicos ópticos e lasers de fibra.
71|Lu|Lutécio|174,97|1,27|la|hcp|Monazita e bastnasita.|Lantanídeo mais denso e duro; usado em detectores de PET e em radioterapia.
72|Hf|Háfnio|178,49|1,3|mt|hcp|Sempre junto ao zircônio no zircão.|Grande absorvedor de nêutrons; usado em barras de controle de reatores e em chips modernos.
73|Ta|Tântalo|180,95|1,5|mt|bcc|Columbita-tantalita (coltan).|Muito resistente à corrosão; usado em capacitores de celulares e implantes.
74|W|Tungstênio|183,84|2,36|mt|bcc|Volframita e scheelita.|Maior ponto de fusão entre os metais (3422 °C): filamentos de lâmpadas e ferramentas de corte.
75|Re|Rênio|186,21|1,9|mt|hcp|Traços em molibdenita.|Um dos elementos mais raros da crosta; usado em superligas de turbinas de avião.
76|Os|Ósmio|190,23|2,2|mt|hcp|Ligas naturais com irídio e platina.|Elemento mais denso que existe (cerca de 22,6 g/cm³).
77|Ir|Irídio|192,22|2,20|mt|fcc|Ligas naturais com ósmio e platina.|Extremamente resistente à corrosão. Uma camada rica em irídio marca o impacto do asteroide que extinguiu os dinossauros.
78|Pt|Platina|195,08|2,28|mt|fcc|Platina nativa.|Metal nobre e excelente catalisador (catalisadores automotivos). Exceção: 5d⁹ 6s¹.
79|Au|Ouro|196,97|2,54|mt|fcc|Ouro nativo em veios e aluviões.|Metal nobre que não oxida; sua cor amarela vem de efeitos relativísticos nos elétrons. Exceção: 5d¹⁰ 6s¹.
80|Hg|Mercúrio|200,59|2,00|mt|liq|Cinábrio (HgS).|Único metal líquido a 25 °C. Tóxico; era usado em termômetros e barômetros.
81|Tl|Tálio|204,38|1,62|mp|hcp|Traços em minérios de sulfetos.|Muito tóxico; já foi usado como veneno de rato.
82|Pb|Chumbo|207,2|2,33|mp|fcc|Galena (PbS).|Denso e macio; usado em baterias de carro e blindagem contra radiação. Tóxico ao sistema nervoso.
83|Bi|Bismuto|208,98|2,02|mp|layer|Bismutinita e bismuto nativo.|Quase estável (meia-vida ~2×10¹⁹ anos). Forma cristais em degraus com cores iridescentes.
84|Po|Polônio|[209]|2,0|mp|sc|Traços em minérios de urânio.|Descoberto por Marie Curie e nomeado em homenagem à Polônia. Único elemento com estrutura cúbica simples.
85|At|Astato|[210]|2,2|ha|unk|Traços ínfimos, vindos do decaimento do urânio.|Elemento natural mais raro da crosta; nunca se obteve quantidade visível. Sua forma estável é desconhecida (talvez metálica).
86|Rn|Radônio|[222]|2,2|gn|mono|Gás liberado pelo decaimento do rádio em rochas e solos.|Gás nobre radioativo; acumula-se em porões e é um risco à saúde.
87|Fr|Frâncio|[223]|0,7|am|bcc|Traços ínfimos em minérios de urânio.|Extremamente radioativo (meia-vida de 22 min). Estrutura CCC prevista, nunca observada.
88|Ra|Rádio|[226]|0,9|ate|bcc|Minérios de urânio.|Descoberto pelos Curie; brilha no escuro por radioluminescência.
89|Ac|Actínio|[227]|1,1|ac|fcc|Minérios de urânio.|Dá nome à série dos actinídeos; brilha com luz azulada.
90|Th|Tório|232,04|1,3|ac|fcc|Monazita e torianita.|Possível combustível nuclear do futuro; meia-vida de 14 bilhões de anos.
91|Pa|Protactínio|231,04|1,5|ac|tet|Minérios de urânio.|Raro e muito radioativo; pouco usado fora da pesquisa.
92|U|Urânio|238,03|1,38|ac|orto|Uraninita (pechblenda).|Elemento natural mais pesado em quantidade apreciável. O ²³⁵U é o combustível das usinas nucleares (como Angra).
93|Np|Netúnio|[237]|1,36|ac|orto|Traços em minérios de urânio.|Primeiro elemento transurânico identificado (1940).
94|Pu|Plutônio|[244]|1,28|ac|mon|Traços; produzido em reatores.|Usado em armas nucleares e, como ²³⁸Pu, em baterias de sondas espaciais. Sua forma α é monoclínica.
95|Am|Amerício|[243]|1,13|ac|dhcp|Sintético (reatores).|O ²⁴¹Am é usado em detectores de fumaça.
96|Cm|Cúrio|[247]|1,28|ac|dhcp|Sintético.|Homenageia Marie e Pierre Curie; fonte de energia em sondas espaciais.
97|Bk|Berquélio|[247]|1,3|ac|dhcp|Sintético.|Nomeado em homenagem à cidade de Berkeley (EUA).
98|Cf|Califórnio|[251]|1,3|ac|dhcp|Sintético.|Forte emissor de nêutrons; usado para iniciar reatores e detectar petróleo.
99|Es|Einstênio|[252]|1,3|ac|fcc|Sintético; descoberto nos resíduos da primeira bomba de hidrogênio.|Homenageia Albert Einstein.
100|Fm|Férmio|[257]|1,3|ac|unk|Sintético.|Homenageia Enrico Fermi. Nunca produzido em quantidade visível.
101|Md|Mendelévio|[258]|1,3|ac|unk|Sintético.|Homenageia Dmitri Mendeleev, criador da tabela periódica.
102|No|Nobélio|[259]|1,3|ac|unk|Sintético.|Homenageia Alfred Nobel.
103|Lr|Laurêncio|[266]||ac|unk|Sintético.|Homenageia Ernest Lawrence, inventor do cíclotron. Configuração prevista com 7p¹.
104|Rf|Rutherfórdio|[267]||mt|unk|Sintético (poucos átomos).|Homenageia Ernest Rutherford, descobridor do núcleo atômico.
105|Db|Dúbnio|[268]||mt|unk|Sintético (poucos átomos).|Nomeado em homenagem a Dubna (Rússia), sede de um grande laboratório nuclear.
106|Sg|Seabórgio|[269]||mt|unk|Sintético (poucos átomos).|Homenageia Glenn Seaborg, que reorganizou os actinídeos na tabela.
107|Bh|Bóhrio|[270]||mt|unk|Sintético (poucos átomos).|Homenageia Niels Bohr e seu modelo atômico.
108|Hs|Hássio|[269]||mt|unk|Sintético (poucos átomos).|Nomeado em homenagem ao estado de Hesse (Alemanha).
109|Mt|Meitnério|[278]||mt|unk|Sintético (poucos átomos).|Homenageia Lise Meitner, que explicou a fissão nuclear. Propriedades químicas previstas.
110|Ds|Darmstádio|[281]||mt|unk|Sintético (poucos átomos).|Nomeado em homenagem a Darmstadt (Alemanha). Propriedades previstas.
111|Rg|Roentgênio|[282]||mt|unk|Sintético (poucos átomos).|Homenageia Wilhelm Röntgen, descobridor dos raios X. Propriedades previstas.
112|Cn|Copernício|[285]||mt|unk|Sintético (poucos átomos).|Homenageia Nicolau Copérnico. Pode ser volátil, quase como um gás nobre.
113|Nh|Nihônio|[286]||mp|unk|Sintético (poucos átomos).|Primeiro elemento descoberto no Japão ("Nihon"). Propriedades previstas.
114|Fl|Fleróvio|[289]||mp|unk|Sintético (poucos átomos).|Homenageia o Laboratório Flerov (Rússia). Propriedades previstas.
115|Mc|Moscóvio|[290]||mp|unk|Sintético (poucos átomos).|Nomeado em homenagem à região de Moscou. Propriedades previstas.
116|Lv|Livermório|[293]||mp|unk|Sintético (poucos átomos).|Homenageia o Laboratório Lawrence Livermore (EUA). Propriedades previstas.
117|Ts|Tenesso|[294]||ha|unk|Sintético (poucos átomos).|Nomeado em homenagem ao Tennessee (EUA). Comportamento químico ainda desconhecido.
118|Og|Oganessônio|[294]||gn|unk|Sintético (poucos átomos).|Homenageia Yuri Oganessian; elemento mais pesado já produzido. Efeitos relativísticos podem torná-lo sólido.
`;

const CATS = {
  am:['Metal alcalino','--am'], ate:['Metal alcalino-terroso','--ate'], mt:['Metal de transição','--mt'],
  mp:['Outros metais','--mp'], sm:['Semimetal','--sm'], nm:['Não metal','--nm'], ha:['Halogênio','--ha'],
  gn:['Gás nobre','--gn'], la:['Lantanídeo','--la'], ac:['Actinídeo','--ac']
};
const STATES = { gas:['Gasoso','--gas'], liq:['Líquido','--liq'], sol:['Sólido','--sol'], unk:['Desconhecido','--unk'] };
const GASES = new Set(['H','He','N','O','F','Ne','Cl','Ar','Kr','Xe','Rn']);
const LIQS = new Set(['Br','Hg']);
const BOND_ORDER = {H:1,N:3,O:2,F:1,Cl:1,Br:1,I:1};

const STRUCT = {
  mono:{tag:'monoatômico', name:'Átomos isolados', txt:'Gás nobre: a camada de valência completa faz com que os átomos fiquem isolados, sem formar ligações.'},
  di:{tag:'molécula', name:'Molécula diatômica', txt:'Dois átomos unidos por ligação covalente formam uma molécula estável.'},
  diliq:{tag:'líquido', name:'Líquido molecular', txt:'Líquido formado por moléculas diatômicas unidas por forças intermoleculares fracas.'},
  dicr:{tag:'cristal molec.', name:'Cristal molecular', txt:'Sólido formado por moléculas diatômicas empilhadas em uma rede ortorrômbica.'},
  p4:{tag:'tetraedro', name:'Molécula tetraédrica', txt:'Quatro átomos nos vértices de um tetraedro, cada um ligado aos outros três.'},
  s8:{tag:'anel S₈', name:'Anel em coroa', txt:'Oito átomos em um anel dobrado em forma de coroa; os anéis se empilham no cristal.'},
  b12:{tag:'icosaedro', name:'Icosaedros B₁₂', txt:'Doze átomos nos vértices de um icosaedro; esses aglomerados se ligam formando o cristal (β-romboédrico).'},
  graf:{tag:'grafite', name:'Grafite (camadas hexagonais)', txt:'Camadas de hexágonos (grafeno) empilhadas e unidas por forças fracas — por isso o grafite risca o papel.'},
  diam:{tag:'diamante', name:'Rede tipo diamante', txt:'Cada átomo faz quatro ligações covalentes em arranjo tetraédrico (rede cúbica do diamante).'},
  bcc:{tag:'metal CCC', name:'Cúbica de corpo centrado (CCC)', txt:'Rede metálica: um átomo em cada vértice do cubo e um no centro. Os elétrons de valência ficam deslocalizados ("mar de elétrons").'},
  fcc:{tag:'metal CFC', name:'Cúbica de faces centradas (CFC)', txt:'Rede metálica compacta: átomos nos vértices e no centro de cada face do cubo. Metais CFC costumam ser muito maleáveis.'},
  hcp:{tag:'metal HC', name:'Hexagonal compacta (HC)', txt:'Rede metálica compacta com camadas hexagonais empilhadas na sequência ABAB.'},
  dhcp:{tag:'metal HC dupla', name:'Hexagonal compacta dupla', txt:'Variante hexagonal compacta com empilhamento ABAC, típica de lantanídeos e actinídeos leves.'},
  sc:{tag:'metal CS', name:'Cúbica simples (CS)', txt:'Um átomo em cada vértice do cubo. O polônio é o único elemento com essa estrutura nas condições ambiente.'},
  tet:{tag:'tetragonal', name:'Rede tetragonal', txt:'Rede metálica tetragonal de corpo centrado: como um cubo esticado em uma direção (representação simplificada).'},
  orto:{tag:'ortorrômbica', name:'Rede ortorrômbica', txt:'Célula com três eixos perpendiculares de tamanhos diferentes (representação simplificada).'},
  mon:{tag:'monoclínica', name:'Rede monoclínica', txt:'Célula com um eixo inclinado; a forma α do plutônio tem 16 átomos por célula (representação simplificada).'},
  rhomb:{tag:'romboédrica', name:'Rede romboédrica', txt:'Célula com três eixos iguais e inclinados entre si (representação simplificada).'},
  helix:{tag:'cadeias', name:'Cadeias helicoidais', txt:'Átomos ligados em longas cadeias em hélice, dispostas lado a lado em um cristal trigonal.'},
  layer:{tag:'camadas', name:'Camadas onduladas', txt:'Cada átomo se liga a três vizinhos formando camadas onduladas, empilhadas no cristal romboédrico.'},
  liq:{tag:'líquido', name:'Metal líquido', txt:'Átomos metálicos em movimento desordenado: o mercúrio é líquido a 25 °C.'},
  cplx:{tag:'cúbica compl.', name:'Cúbica complexa (α-Mn)', txt:'Rede cúbica com 58 átomos por célula; aqui, uma representação simplificada.'},
  unk:{tag:'?', name:'Forma desconhecida', txt:'Elemento produzido apenas em quantidades ínfimas (às vezes poucos átomos) e com vida curta; sua forma estável nunca foi observada.'}
};

// Alótropos: [código da geometria, rótulo, fórmula, explicação]
const ALLO = {
  6:[['graf','Grafite','C (grafite)','Forma estável nas condições ambiente: camadas de hexágonos (grafeno) unidas por forças fracas. Conduz eletricidade.'],
     ['diam','Diamante','C (diamante)','Cada carbono faz 4 ligações em arranjo tetraédrico. É o material natural mais duro, mas é metaestável: em escala geológica vira grafite.'],
     ['c60','Fulereno C₆₀','C₆₀','Molécula em forma de bola de futebol, com 12 pentágonos e 20 hexágonos. Descoberta em 1985 (Nobel de Química de 1996).']],
  8:[['di','O₂','O₂','Dioxigênio: forma estável, com ligação dupla. Compõe 21% do ar.'],
     ['o3','Ozônio (O₃)','O₃','Molécula angular (~117°) com duas ligações equivalentes por ressonância. Na estratosfera absorve a radiação ultravioleta.']],
  15:[['p4','Fósforo branco','P₄','Moléculas tetraédricas P₄ muito tensionadas: é tóxico e pega fogo espontaneamente no ar. Estado padrão de referência.'],
      ['pred','Fósforo vermelho','Pₙ (vermelho)','Unidades P₄ abertas e ligadas em cadeias (representação simplificada). Mais estável e usado nas lixas de caixas de fósforo.'],
      ['layer','Fósforo negro','Pₙ (negro)','Camadas onduladas, parecidas com o grafite: é a forma termodinamicamente mais estável e um semicondutor.']],
  16:[['s8','Enxofre rômbico','S₈','Anéis S₈ empilhados: forma estável abaixo de 95 °C.'],
      ['helix','Enxofre plástico','Sₙ (cadeias)','Obtido ao jogar enxofre fundido em água fria: longas cadeias helicoidais que deixam o material elástico.']],
  33:[['layer','Arsênio cinza','As','Forma estável e metálica, em camadas onduladas.'],
      ['p4','Arsênio amarelo','As₄','Moléculas tetraédricas As₄, como no fósforo branco. Instável: com a luz vira arsênio cinza.']],
  34:[['helix','Selênio cinza','Se','Forma estável: cadeias helicoidais. É fotocondutor.'],
      ['s8','Selênio vermelho','Se₈','Anéis Se₈ em coroa, semelhantes aos do enxofre.']],
  50:[['tet','Estanho branco (β)','Sn (β)','Forma metálica, estável acima de 13 °C.'],
      ['diam','Estanho cinza (α)','Sn (α)','Abaixo de 13 °C o estanho vira lentamente uma forma quebradiça com rede de diamante (a "peste do estanho").']],
  26:[['bcc','Ferro α','Fe (α)','Rede CCC: forma estável até 912 °C. É ferromagnético até 770 °C.'],
      ['fcc','Ferro γ (austenita)','Fe (γ)','Rede CFC, estável entre 912 °C e 1394 °C. Dissolve mais carbono: é a base do aço inoxidável austenítico.']]
};

const EL = RAW.trim().split('\n').map(l=>{
  const [z,s,n,m,en,c,st,nat,d] = l.split('|');
  const Z = +z;
  let state = GASES.has(s)?'gas':LIQS.has(s)?'liq':'sol';
  if (Z>=100) state='unk';
  const formula = ['di','diliq','dicr'].includes(st) ? s+'₂' : st==='p4' ? 'P₄' : st==='s8' ? 'S₈' : s;
  const X = (window.EXTRA||{})[Z] || {};
  return {Z,s,n,m,en,c,st,nat,d,state,formula,X};
});
const bySym = Object.fromEntries(EL.map(e=>[e.s.toLowerCase(),e]));

// ---------- utilidades ----------
const $ = id=>document.getElementById(id);
const esc = x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ic = n=>`<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const fmtN = (v,dec=1)=> v==null||isNaN(v) ? '—' : Number(v).toLocaleString('pt-BR',{maximumFractionDigits:dec});
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹';
const sup=n=>String(n).split('').map(d=>SUP[d]??'').join('');
const supA=a=>String(a).replace(/\d/g,d=>SUP[d]).replace('m','ᵐ');
function toast(msg){ const t=$('toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(toast.h); toast.h=setTimeout(()=>t.classList.remove('show'),2200); }
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const cssVar=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();

// ---------- posição na tabela ----------
function pos(Z){
  if (Z===1) return [1,1]; if (Z===2) return [18,1];
  if (Z<=10) return [Z<=4?Z-2:Z+8,2];
  if (Z<=18) return [Z<=12?Z-10:Z,3];
  if (Z<=36) return [Z-18,4];
  if (Z<=54) return [Z-36,5];
  if (Z<=56) return [Z-54,6];
  if (Z<=71) return [Z-57+3,9];
  if (Z<=86) return [Z-68,6];
  if (Z<=88) return [Z-86,7];
  if (Z<=103) return [Z-89+3,10];
  return [Z-100,7];
}
function grupoPeriodo(Z){
  const [c,r]=pos(Z);
  if (r===9) return ['3 (lantanídeos)',6];
  if (r===10) return ['3 (actinídeos)',7];
  return [c,r];
}

// ---------- distribuição eletrônica ----------
const ORDER=['1s','2s','2p','3s','3p','4s','3d','4p','5s','4d','5p','6s','4f','5d','6p','7s','5f','6d','7p'];
const CAP={s:2,p:6,d:10,f:14};
const EXC={
 24:{'4s':1,'3d':5},29:{'4s':1,'3d':10},41:{'5s':1,'4d':4},42:{'5s':1,'4d':5},44:{'5s':1,'4d':7},45:{'5s':1,'4d':8},
 46:{'5s':0,'4d':10},47:{'5s':1,'4d':10},57:{'4f':0,'5d':1},58:{'4f':1,'5d':1},64:{'4f':7,'5d':1},78:{'6s':1,'5d':9},
 79:{'6s':1,'5d':10},89:{'5f':0,'6d':1},90:{'5f':0,'6d':2},91:{'5f':2,'6d':1},92:{'5f':3,'6d':1},93:{'5f':4,'6d':1},
 96:{'5f':7,'6d':1},103:{'6d':0,'7p':1}
};
function madelung(Z){ let left=Z; const cfg=[]; for(const o of ORDER){ if(left<=0)break; const k=Math.min(CAP[o[1]],left); cfg.push([o,k]); left-=k; } return cfg; }
function config(Z){
  const cfg=madelung(Z);
  if (EXC[Z]){
    const map=Object.fromEntries(cfg);
    for(const [o,k] of Object.entries(EXC[Z])) map[o]=k;
    return ORDER.filter(o=>map[o]!==undefined && map[o]>0).map(o=>[o,map[o]]);
  }
  return cfg;
}
const L_ORDER='spdf';
const geoSort=c=>[...c].sort((a,b)=>a[0][0]-b[0][0] || L_ORDER.indexOf(a[0][1])-L_ORDER.indexOf(b[0][1]));
const NOBLES=[[2,'He'],[10,'Ne'],[18,'Ar'],[36,'Kr'],[54,'Xe'],[86,'Rn']];
function fmt(c,hl){ return c.map(([o,k],i)=>{ const t=o+sup(k); return hl&&i===c.length-1?`<span class="hl">${t}</span>`:t; }).join(' '); }
function nobleCfg(Z){
  const g2=geoSort(config(Z));
  const ng=[...NOBLES].reverse().find(([nz])=>nz<Z);
  if(!ng) return {txt:fmt(g2,false),rest:g2};
  const core=Object.fromEntries(config(ng[0]));
  const rest=g2.filter(([o,k])=>!(core[o]===k));
  return {txt:`[${ng[1]}] `+fmt(rest,false),rest};
}
function shellsOf(Z){ const sh=[]; config(Z).forEach(([o,k])=>{sh[+o[0]-1]=(sh[+o[0]-1]||0)+k;}); return sh.map(x=>x||0); }

// ---------- montar tabela ----------
const tab=$('tabela');
EL.forEach(e=>{
  const [col,row]=pos(e.Z);
  const d=document.createElement('div');
  d.className='el'; d.tabIndex=0; d.dataset.z=e.Z;
  d.style.gridColumn=col; d.style.gridRow=row;
  d.style.setProperty('--c',`var(${CATS[e.c][1]})`);
  d.style.setProperty('--st',`var(${STATES[e.state][1]})`);
  d.title=`${e.n} (${e.s})`;
  d.innerHTML=`<span class="z">${e.Z}</span><span class="s">${e.s}</span><span class="f">${e.formula}</span><span class="n">${e.n}</span><span class="t">${STRUCT[e.st].tag}</span><span class="v"></span>`;
  d.onclick=()=>abrir(e.Z);
  d.onmouseenter=d.onfocus=()=>preview(e);
  d.onkeydown=ev=>{ if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();abrir(e.Z);} };
  e.tile=d;
  tab.appendChild(d);
});
[['57–71',6],['89–103',7]].forEach(([t,r])=>{const p=document.createElement('div');p.className='ph';p.style.gridColumn=3;p.style.gridRow=r;p.textContent=t;tab.appendChild(p);});

// legenda
const leg=$('legenda');
const catKeys=Object.keys(CATS);
const active=new Set(catKeys);
catKeys.forEach(k=>{
  const s=document.createElement('span'); s.className='lcat'; s.innerHTML=`<i style="background:var(${CATS[k][1]})"></i>${CATS[k][0]}`;
  s.onclick=()=>{ if(active.size===catKeys.length){active.clear();active.add(k);} else if(active.has(k)){active.delete(k); if(!active.size)catKeys.forEach(x=>active.add(x));} else active.add(k);
    leg.querySelectorAll('.lcat').forEach((el,i)=>el.classList.toggle('dim',!active.has(catKeys[i]))); filtrar(); };
  leg.appendChild(s);
});
const ORIG_LEG=[['bb','Big Bang'],['cr','Raios cósmicos'],['lm','Estrelas de baixa massa'],['ms','Estrelas massivas (supernovas)'],['wd','Anãs brancas (supernovas Ia)'],['ns','Fusão de estrelas de nêutrons'],['ra','Decaimento radioativo'],['hs','Síntese humana']];
Object.values(STATES).forEach(([n,v])=>{ const s=document.createElement('span'); s.className='lstate'; s.innerHTML=`<i style="background:var(${v})"></i><span class="stl">${n}</span>`; leg.appendChild(s); });

const busca=$('busca');
const norm=t=>t.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
function filtrar(){
  const q=norm(busca.value.trim());
  const catMode=!document.body.classList.contains('stable') && modoCor==='cat';
  EL.forEach(e=>{
    const okQ=!q || norm(e.n).includes(q) || e.s.toLowerCase()===q || String(e.Z)===q;
    const okC=!catMode || active.has(e.c);
    e.tile.classList.toggle('faded',!(okQ&&okC));
  });
}
busca.oninput=filtrar;

// ---------- tendências ----------
const VIR=['#440154','#3b528b','#21918c','#5ec962','#fde725'];
function viridis(t){ t=Math.max(0,Math.min(1,t)); const p=t*(VIR.length-1), i=Math.min(VIR.length-2,Math.floor(p)), f=p-i;
  const a=parseInt(VIR[i].slice(1),16), b=parseInt(VIR[i+1].slice(1),16);
  const ch=s=>Math.round(((a>>s)&255)*(1-f)+((b>>s)&255)*f); return `rgb(${ch(16)},${ch(8)},${ch(0)})`; }
const enNum=e=>e.en?parseFloat(e.en.replace(',','.')):null;
const dens=e=>e.X.d==null?null:(e.X.du==='g/L'?e.X.d/1000:e.X.d);
const pred=(e,v)=>e.Z>=104?null:v;
const TR={
  r:{u:'pm',get:e=>pred(e,e.X.r),f:v=>fmtN(v,0)},
  en:{u:'(Pauling)',get:e=>pred(e,enNum(e)),f:v=>fmtN(v,2)},
  ie:{u:'kJ/mol',get:e=>pred(e,e.X.ie),f:v=>fmtN(v,0)},
  d:{u:'g/cm³ (escala log.)',get:e=>pred(e,dens(e)),log:true,f:v=>v<0.01?fmtN(v,5):fmtN(v,v<10?2:1)},
  mp:{u:'°C',get:e=>pred(e,e.X.mp),f:v=>fmtN(v,0)},
  bp:{u:'°C',get:e=>pred(e,e.X.bp),f:v=>fmtN(v,0)},
  yr:{u:'(antiguidade → recente)',get:e=>e.X.yr ?? (e.X.anc?0:null),f:v=>v===0?'Antig.':String(v),rank:true}
};
let modoCor='cat';
ORIG_LEG.forEach(([k,n])=>{ const x=document.createElement('span'); x.className='lorig'; x.innerHTML=`<i style="background:var(--o-${k})"></i>${n}`; leg.appendChild(x); });
function aplicarCor(){
  const b=document.body;
  b.classList.toggle('trend', !!TR[modoCor]);
  b.classList.toggle('temp', modoCor==='temp');
  $('tempbar').hidden = modoCor!=='temp';
  $('escala').hidden = !TR[modoCor];
  if (TR[modoCor]){
    const T=TR[modoCor];
    const vals=EL.map(e=>T.get(e)).filter(v=>v!=null&&!isNaN(v));
    const tf=v=>T.log?Math.log10(v):v;
    let sorted=[...vals].sort((a,b)=>a-b);
    const lo=tf(sorted[0]), hi=tf(sorted[sorted.length-1]);
    const known=sorted.filter(v=>v!==0);
    EL.forEach(e=>{
      const v=T.get(e);
      if(v==null||isNaN(v)){ e.tile.style.setProperty('--tv','var(--panel)'); e.tile.classList.remove('light'); e.tile.querySelector('.v').textContent='—'; return; }
      let t;
      if (T.rank){ t = v===0?0:(0.08+0.92*(known.indexOf(v)/(known.length-1||1))); }
      else t=(tf(v)-lo)/(hi-lo||1);
      e.tile.style.setProperty('--tv',viridis(t));
      e.tile.classList.toggle('light',t>0.72);
      e.tile.querySelector('.v').textContent=T.f(v);
    });
    $('smin').textContent=T.f(sorted[0]); $('smax').textContent=T.f(sorted[sorted.length-1]); $('sunit').textContent=T.u;
  }
  if (modoCor==='temp') aplicarTemp();
  else leg.querySelectorAll('.lstate .stl').forEach((s,i)=>s.textContent=Object.values(STATES)[i][0]+(document.body.classList.contains('stable')?' (25 °C)':''));
  filtrar();
}
$('cor').onchange=ev=>{ if(modo==='trend'){ modoCor=ev.target.value; aplicarCor(); if(prevEl) preview(prevEl); } store.set('prop',ev.target.value); };

// ---------- estado × temperatura ----------
function estadoEm(e,T){
  let mp=e.X.mp, bp=e.X.bp;
  if (e.s==='He') mp=-Infinity; // o hélio não solidifica a 1 atm
  if (mp==null || e.Z>=100) return 'unk';
  if (T<mp) return 'sol';
  if (bp==null) return 'unk';
  if (mp===bp) return 'gas'; // sublimação
  return T<bp?'liq':'gas';
}
const SL={sol:'sólido',liq:'líquido',gas:'gás',unk:'?'};
function aplicarTemp(){
  const T=+$('temp').value;
  $('tval').textContent=fmtN(T,0)+' °C'; $('tk').textContent='('+fmtN(T+273.15,0)+' K)';
  const cnt={sol:0,liq:0,gas:0,unk:0};
  EL.forEach(e=>{ const s=estadoEm(e,T); cnt[s]++; e.tile.style.setProperty('--tst',`var(${STATES[s][1]})`); e.tile.querySelector('.v').textContent=SL[s]; });
  $('tcount').textContent=`${cnt.sol} sólidos · ${cnt.liq} líquidos · ${cnt.gas} gasosos · ${cnt.unk} sem dados (pressão de 1 atm)`;
  leg.querySelectorAll('.lstate .stl').forEach((s,i)=>s.textContent=Object.values(STATES)[i][0]);
}
$('temp').oninput=aplicarTemp;
document.querySelectorAll('.presets button').forEach(b=>b.onclick=()=>{ $('temp').value=b.dataset.t; aplicarTemp(); });


// ---------- origem dos elementos ----------
// Fonte principal (e secundária, quando as duas contribuem de forma parecida) de cada elemento no Sistema Solar,
// nas categorias de J. A. Johnson, "Populating the periodic table: Nucleosynthesis of the elements", Science 363, 474 (2019).
// Classificação qualitativa e aproximada: a ciência ainda debate várias dessas contribuições.
const ORIGENS={
  bb:['Big Bang','--o-bb','Nos primeiros minutos após o Big Bang, o universo era quente e denso o bastante para fundir prótons e nêutrons em hidrogênio, hélio e um pouco de lítio. Nenhum elemento mais pesado se formou nessa fase.'],
  cr:['Raios cósmicos','--o-cr','Núcleos muito rápidos vindos do espaço (raios cósmicos) colidem com carbono, nitrogênio e oxigênio do gás interestelar e os quebram em núcleos menores (espalação). É assim que surgem quase todo o lítio-6, o berílio e o boro.'],
  lm:['Estrelas de baixa massa','--o-lm','Estrelas como o Sol, no fim da vida (fase de gigante vermelha), capturam nêutrons lentamente (processo s) e expulsam suas camadas externas em ventos e nebulosas planetárias, enriquecendo o espaço com carbono, nitrogênio e metais pesados como bário e chumbo.'],
  ms:['Explosão de estrelas massivas','--o-ms','Estrelas com mais de 8 massas solares fundem elementos até o ferro no núcleo. Quando o combustível acaba, o núcleo colapsa e a estrela explode como supernova, espalhando oxigênio, neônio, magnésio, silício e outros elementos.'],
  wd:['Explosão de anãs brancas','--o-wd','Uma anã branca que recebe matéria de uma estrela companheira pode ultrapassar o limite de Chandrasekhar e explodir (supernova do tipo Ia), produzindo grande parte do ferro, do níquel e do manganês.'],
  ns:['Fusão de estrelas de nêutrons','--o-ns','Quando duas estrelas de nêutrons colidem, liberam uma enorme quantidade de nêutrons que são capturados rapidamente (processo r), formando ouro, platina, európio e urânio. Em 2017 isso foi observado diretamente (ondas gravitacionais GW170817 e a quilonova associada).'],
  ra:['Decaimento radioativo','--o-ra','Elemento sem isótopos estáveis que existe na Terra porque é produzido continuamente pelo decaimento do urânio e do tório.'],
  hs:['Síntese humana','--o-hs','Não existe em quantidade apreciável na natureza: é produzido em reatores nucleares ou aceleradores de partículas.']
};
const ORIG={1:['bb'],2:['bb'],3:['lm','cr','bb'],4:['cr'],5:['cr'],6:['lm','ms'],7:['lm','ms'],8:['ms'],9:['ms','lm'],10:['ms'],11:['ms'],12:['ms'],13:['ms'],14:['ms','wd'],15:['ms'],16:['ms','wd'],17:['ms'],18:['ms','wd'],19:['ms'],20:['ms','wd'],
 21:['ms'],22:['ms','wd'],23:['wd','ms'],24:['wd','ms'],25:['wd','ms'],26:['wd','ms'],27:['ms','wd'],28:['wd','ms'],29:['ms'],30:['ms'],31:['ms','lm'],32:['ms','lm'],33:['ms','lm'],34:['ms','ns'],35:['ms','ns'],36:['ms','lm'],37:['ms','lm'],38:['lm','ms'],39:['lm'],40:['lm'],
 41:['lm'],42:['lm','ns'],43:['hs'],44:['ns','lm'],45:['ns'],46:['ns','lm'],47:['ns','lm'],48:['lm','ns'],49:['lm','ns'],50:['lm','ns'],51:['ns','lm'],52:['ns'],53:['ns'],54:['ns'],55:['ns','lm'],56:['lm'],57:['lm'],58:['lm'],59:['lm','ns'],60:['lm','ns'],
 61:['hs'],62:['ns','lm'],63:['ns'],64:['ns'],65:['ns'],66:['ns'],67:['ns'],68:['ns'],69:['ns'],70:['ns','lm'],71:['ns','lm'],72:['lm','ns'],73:['ns','lm'],74:['lm','ns'],75:['ns'],76:['ns'],77:['ns'],78:['ns'],79:['ns'],80:['lm','ns'],
 81:['lm'],82:['lm'],83:['lm','ns'],84:['ra'],85:['ra'],86:['ra'],87:['ra'],88:['ra'],89:['ra'],90:['ns'],91:['ra'],92:['ns']};
const origemDe=e=>ORIG[e.Z]||['hs'];
const ORIG_CURTO={bb:'Big Bang',cr:'Raios cósm.',lm:'Baixa massa',ms:'Supernova',wd:'Anã branca',ns:'Estr. nêutrons',ra:'Decaimento',hs:'Sintético'};
function aplicarOrigem(){
  EL.forEach(e=>{ const o=origemDe(e); e.tile.style.setProperty('--o1',`var(${ORIGENS[o[0]][1]})`); e.tile.style.setProperty('--o2',`var(${ORIGENS[o[1]||o[0]][1]})`); e.tile.querySelector('.v').textContent=ORIG_CURTO[o[0]]; });
}
function origemFicha(e){
  const o=origemDe(e);
  $('origem').innerHTML=`<div class="obar">${o.map((k,i)=>`<span style="flex:${i===0?3:o.length>2?1:2};background:var(${ORIGENS[k][1]})" title="${ORIGENS[k][0]}"></span>`).join('')}</div>
    ${o.map((k,i)=>`<div class="ocard"><div class="otit"><i style="background:var(${ORIGENS[k][1]})"></i>${ORIGENS[k][0]} <span class="muted small">${i===0?'fonte principal':'também contribui'}</span></div><p class="muted">${ORIGENS[k][2]}</p></div>`).join('')}
    <p class="muted small">Classificação aproximada da origem do ${e.n.toLowerCase()} presente no Sistema Solar, nas categorias de J. A. Johnson (<i>Science</i> 363, 474, 2019). A astrofísica ainda debate várias dessas contribuições.</p>`;
}

// ---------- modos (abas) ----------
let modo='cat';
const LBL25=on=>leg.querySelectorAll('.lstate .stl').forEach((x,i)=>x.textContent=Object.values(STATES)[i][0]+(on?' (25 °C)':''));
function setModo(m){
  modo=m;
  document.querySelectorAll('.seg button').forEach(b=>{ b.classList.toggle('on',b.dataset.m===m); b.setAttribute('aria-selected',b.dataset.m===m); });
  $('propWrap').hidden = m!=='trend';
  const st=m==='stable', og=m==='origin';
  document.body.classList.toggle('stable',st);
  document.body.classList.toggle('origin',og);
  if(st||og){ document.body.classList.remove('trend','temp'); $('tempbar').hidden=true; $('escala').hidden=true; modoCor=og?'origin':'cat'; if(st) LBL25(true); if(og) aplicarOrigem(); filtrar(); }
  else { modoCor = m==='trend' ? $('cor').value : (m==='temp'?'temp':'cat'); aplicarCor(); }
  store.set('modo',m);
  if(prevEl) preview(prevEl); else previewInicial();
  ajustarTabela();
}
document.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>setModo(b.dataset.m));

// ---------- tema claro/escuro ----------
function setTema(light){
  document.documentElement.classList.toggle('light',light);
  $('tema').innerHTML = light ? ic('moon') : ic('sun');
  $('tema').title = $('tema').ariaLabel = light ? 'Tema escuro' : 'Tema claro';
  $('bbTema').innerHTML = (light ? ic('moon') : ic('sun'))+'Tema';
  const mt=document.querySelector('meta[name=theme-color]'); if(mt) mt.content = light ? '#f6f1e7' : '#0b1020';
  store.set('tema', light?'claro':'escuro');
  if(atual){ const z=atual.Z, t=fichaTab; abrir(z,true); setTab(t); }
  if(prevEl) preview(prevEl);
}
$('tema').onclick=()=>setTema(!document.documentElement.classList.contains('light'));

// ---------- zoom da tabela ----------
const ZOOMS=[0,560,720,900];
let zi = Math.min(ZOOMS.length-1, +(store.get('zoom2') ?? 0));
const celular=()=>matchMedia('(max-width:760px)').matches;
function setZoom(i){ zi=Math.max(0,Math.min(ZOOMS.length-1,i)); store.set('zoom2',zi);
  $('zlbl').textContent = zi===0 ? 'Tamanho: ajustado à tela' : `Tamanho: ${['','médio','grande','muito grande'][zi]}`;
  ajustarTabela(); }
// faz a tabela caber na altura da janela (computador) ou na largura (celular)
function ajustarTabela(){
  const t=$('tabela'), r=document.documentElement;
  if(celular()){ t.classList.toggle('fit',zi===0); r.style.setProperty('--tw','100%'); r.style.setProperty('--tmin',ZOOMS[zi]+'px'); return; }
  t.classList.remove('fit'); r.style.setProperty('--tmin','0px');
  const top=$('tabela').getBoundingClientRect().top+window.scrollY;
  const livre=Math.max(380, innerHeight-top-14);
  const gap=4, larg=((livre-14-9*gap)/(9*1.12))*18+17*gap;
  r.style.setProperty('--tw',`min(100%, ${Math.max(760,Math.round(larg))}px)`);
}
addEventListener('resize',()=>ajustarTabela());
$('zmenos').onclick=()=>setZoom(zi-1); $('zmais').onclick=()=>setZoom(zi+1);
setZoom(zi);

// ---------- cores para daltonismo ----------
function setCB(on){ document.documentElement.classList.toggle('cb',on); ['cbBtn','cbBtn2'].forEach(id=>{ $(id).classList.toggle('on',on); $(id).setAttribute('aria-pressed',on); }); store.set('cb',on?'1':'0');
  if(atual){ const z=atual.Z, t=fichaTab; abrir(z,true); setTab(t); } if(prevEl) preview(prevEl); }
$('cbBtn').onclick=$('cbBtn2').onclick=()=>setCB(!document.documentElement.classList.contains('cb'));

// ---------- barra inferior (celular) ----------
const sheet=on=>{ document.body.classList.toggle('sheet-open',on); $('bbView').classList.toggle('on',on); };
$('bbView').onclick=()=>sheet(!document.body.classList.contains('sheet-open'));
$('sheetBg').onclick=()=>sheet(false);
$('bbBusca').onclick=()=>{ sheet(false); window.scrollTo({top:0,behavior:'smooth'}); setTimeout(()=>busca.focus(),250); };
$('bbQuiz').onclick=()=>{ sheet(false); abrirQuiz(); };
$('bbTema').onclick=()=>$('tema').onclick();

// ---------- prévia no espaço vazio ----------
function notaModo(){
  const m={cat:celular()?'Toque em um elemento para abrir a ficha; toque numa categoria da legenda para filtrar.':'Passe o mouse sobre um elemento para ver a prévia; clique numa categoria da legenda para filtrar.',
    trend:'A cor vai do roxo (menor valor) ao amarelo (maior). Troque a propriedade na barra acima da tabela.',
    temp:'Arraste a temperatura e veja quais elementos derretem ou fervem (pressão de 1 atm).',
    stable:'Cada casa mostra como o elemento existe sozinho a 25 °C e 1 atm; a cor indica o estado físico. CCC, CFC, HC e CS são redes cristalinas metálicas.',
    origin:'A cor indica a principal fonte cósmica do elemento no Sistema Solar; casas divididas têm duas fontes importantes (classificação aproximada, J. A. Johnson, Science 2019).'};
  return m[typeof modo==='undefined'?'cat':modo];
}
let prevEl=null;
function preview(e){
  prevEl=e;
  const pv=$('preview'); const cor=`var(${CATS[e.c][1]})`;
  pv.style.setProperty('--pc', document.body.classList.contains('stable') ? `var(${STATES[e.state][1]})` : cor);
  let extra;
  if (modo==='trend' && TR[modoCor]){ const v=TR[modoCor].get(e); extra=`${$('cor').selectedOptions[0].text}: <b>${v==null?'—':TR[modoCor].f(v)} ${TR[modoCor].u.split(' (')[0]}</b>`; }
  else if (modo==='temp'){ const s=estadoEm(e,+$('temp').value); extra=`A ${fmtN(+$('temp').value,0)} °C: <b>${SL[s]}</b>`; }
  else if (modo==='origin'){ const o=origemDe(e); extra=`Origem: <b>${ORIGENS[o[0]][0]}</b>${o[1]?' e '+ORIGENS[o[1]][0].toLowerCase():''}`; }
  else extra=`Forma estável: <b>${e.formula}</b> — ${STRUCT[e.st].name.toLowerCase()}`;
  pv.innerHTML=`<div class="pv-big"><span>${e.Z}</span><b>${e.s}</b><span class="pv-bn">${e.m}</span></div>
    <div class="pv-info"><div class="pv-name">${e.n}</div><div class="pv-cat">${CATS[e.c][0]} · ${STATES[e.state][0].toLowerCase()} a 25 °C</div>
    <div class="pv-cfg">${nobleCfg(e.Z).txt}</div><div class="pv-extra">${extra}</div>
    <div class="pv-facts pv-desk"><div>Massa<b>${e.m} u</b></div><div>Eletroneg.<b>${e.en||'—'}</b></div><div>Grupo · período<b>${grupoPeriodo(e.Z).join(' · ').replace(' (lantanídeos)','').replace(' (actinídeos)','')}</b></div></div></div>`;
}
function previewInicial(){
  if(window.elementoDoDia){ const e=elementoDoDia(); const pv=$('preview'); pv.style.setProperty('--pc',`var(${CATS[e.c][1]})`);
    pv.innerHTML=`<button class="pv-big pv-btn" id="pvDia" aria-label="Abrir ${e.n}"><span>${e.Z}</span><b>${e.s}</b><span class="pv-bn">${e.m}</span></button>
    <div class="pv-info"><div class="pv-day">${ic('star')} Elemento do dia</div><div class="pv-name">${e.n}</div><div class="pv-about">${e.d}</div><div class="pv-note">${notaModo()}</div></div>`;
    $('pvDia').onclick=()=>abrir(e.Z); return; }
  $('preview').style.setProperty('--pc','var(--accent)');
  $('preview').innerHTML=`<div class="pv-hint"><span class="pv-desk"><b>Passe o mouse sobre um elemento</b><br>para ver a prévia aqui. Clique para abrir a ficha com a forma em 3D, a distribuição eletrônica, o espectro e os isótopos.</span><span class="pv-mob"><b>Toque em um elemento</b><br>para abrir a ficha completa.</span></div>`;
}
previewInicial();
tab.addEventListener('mouseleave',()=>{ if(!atual){ prevEl=null; previewInicial(); } });

function setProj(on){ document.body.classList.toggle('proj',on); $('proj').classList.toggle('on',on); $('proj').setAttribute('aria-pressed',on); store.set('proj',on?'1':'0'); requestAnimationFrame(()=>ajustarTabela()); }
$('proj').onclick=()=>setProj(!document.body.classList.contains('proj'));
if (store.get('proj')==='1') setProj(true);


// ---------- fotos do elemento (Wikipédia / Wikimedia Commons) ----------
const EN_NOMES=["Hydrogen", "Helium", "Lithium", "Beryllium", "Boron", "Carbon", "Nitrogen", "Oxygen", "Fluorine", "Neon", "Sodium", "Magnesium", "Aluminium", "Silicon", "Phosphorus", "Sulfur", "Chlorine", "Argon", "Potassium", "Calcium", "Scandium", "Titanium", "Vanadium", "Chromium", "Manganese", "Iron", "Cobalt", "Nickel", "Copper", "Zinc", "Gallium", "Germanium", "Arsenic", "Selenium", "Bromine", "Krypton", "Rubidium", "Strontium", "Yttrium", "Zirconium", "Niobium", "Molybdenum", "Technetium", "Ruthenium", "Rhodium", "Palladium", "Silver", "Cadmium", "Indium", "Tin", "Antimony", "Tellurium", "Iodine", "Xenon", "Caesium", "Barium", "Lanthanum", "Cerium", "Praseodymium", "Neodymium", "Promethium", "Samarium", "Europium", "Gadolinium", "Terbium", "Dysprosium", "Holmium", "Erbium", "Thulium", "Ytterbium", "Lutetium", "Hafnium", "Tantalum", "Tungsten", "Rhenium", "Osmium", "Iridium", "Platinum", "Gold", "Mercury", "Thallium", "Lead", "Bismuth", "Polonium", "Astatine", "Radon", "Francium", "Radium", "Actinium", "Thorium", "Protactinium", "Uranium", "Neptunium", "Plutonium", "Americium", "Curium", "Berkelium", "Californium", "Einsteinium", "Fermium", "Mendelevium", "Nobelium", "Lawrencium", "Rutherfordium", "Dubnium", "Seaborgium", "Bohrium", "Hassium", "Meitnerium", "Darmstadtium", "Roentgenium", "Copernicium", "Nihonium", "Flerovium", "Moscovium", "Livermorium", "Tennessine", "Oganesson"];
const fotoCache={};
const tituloWiki=e=>e.Z===80?'Mercury (element)':EN_NOMES[e.Z-1];
const limpa=h=>{ const d=document.createElement('div'); d.innerHTML=h||''; return (d.textContent||'').replace(/\s+/g,' ').trim(); };
async function buscarFotos(e){
  if(fotoCache[e.Z]) return fotoCache[e.Z];
  const t=tituloWiki(e), base='https://en.wikipedia.org/w/api.php?format=json&formatversion=2&origin=*&redirects=1&action=query';
  const getJSON=async u=>{ const r=await fetch(u); if(!r.ok) throw new Error('HTTP '+r.status); return r.json(); };
  // 1) foto principal da página (a mesma do quadro de informações da Wikipédia)
  const pi=await getJSON(`${base}&prop=pageimages&piprop=thumbnail|name|original&pithumbsize=800&titles=${encodeURIComponent(t)}`);
  const pg=(pi.query&&pi.query.pages&&pi.query.pages[0])||{};
  const fotos=[];
  if(pg.pageimage && (pg.thumbnail||pg.original) && !/\.svg$/i.test(pg.pageimage)){
    const nome=pg.pageimage.replace(/_/g,' ');
    fotos.push({titulo:nome,url:(pg.thumbnail||pg.original).source,pagina:`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(pg.pageimage)}`,autor:'',licenca:'',principal:true});
  }
  // 2) outras fotos da página (opcional: se falhar, fica só a principal)
  try{
    const im=await getJSON(`${base}&generator=images&gimlimit=max&titles=${encodeURIComponent(t)}&prop=imageinfo&iiprop=url|extmetadata|mime&iiurlwidth=640`);
    const nomes=[EN_NOMES[e.Z-1],{Aluminium:'Aluminum',Caesium:'Cesium',Sulfur:'Sulphur'}[EN_NOMES[e.Z-1]]].filter(Boolean).map(x=>x.toLowerCase());
    const evita=/spectr|shell|orbital|diagram|map|chart|graph|structure|lattice|molecul|logo|portrait|stamp|symbol|icon|decay|abundance|periodic|table|cycle|production|flag|signature|coin/i;
    const bom=/sample|crystal|ingot|pellet|nugget|chunk|piece|metal|cube|lump|ampoule|ampul|vial|bar|rod|wire|foil|powder|bead|granul|liquid|gas|discharge|glow|native/i;
    const lista=((im.query&&im.query.pages)||[]).filter(p=>p.imageinfo&&p.imageinfo[0]&&/image\/(jpeg|png|webp)/.test(p.imageinfo[0].mime||''));
    lista.forEach(p=>{ const ii=p.imageinfo[0], m=ii.extmetadata||{}, nome=p.title.replace(/^File:/,'');
      const info={titulo:nome,url:ii.thumburl||ii.url,pagina:ii.descriptionurl||`https://commons.wikimedia.org/wiki/${encodeURIComponent(p.title)}`,autor:limpa(m.Artist&&m.Artist.value),licenca:limpa(m.LicenseShortName&&m.LicenseShortName.value)};
      const ja=fotos.find(f=>f.titulo===nome);
      if(ja){ Object.assign(ja,{autor:info.autor,licenca:info.licenca,pagina:info.pagina}); return; }
      if(nomes.some(n=>nome.toLowerCase().includes(n)) && !evita.test(nome)) fotos.push({...info,principal:false,bom:bom.test(nome)});
    });
    fotos.sort((a,b)=>(b.principal-a.principal)||((b.bom||0)-(a.bom||0)));
  }catch(err){ /* mantém só a foto principal */ }
  // 3) créditos da principal, se ainda faltarem
  const p0=fotos.find(f=>f.principal&&!f.autor);
  if(p0){ try{ const ci=await getJSON(`${base}&prop=imageinfo&iiprop=extmetadata|url&titles=${encodeURIComponent('File:'+p0.titulo)}`);
    const ii=ci.query&&ci.query.pages&&ci.query.pages[0]&&ci.query.pages[0].imageinfo&&ci.query.pages[0].imageinfo[0];
    if(ii){ const m=ii.extmetadata||{}; p0.autor=limpa(m.Artist&&m.Artist.value); p0.licenca=limpa(m.LicenseShortName&&m.LicenseShortName.value); if(ii.descriptionurl) p0.pagina=ii.descriptionurl; } }catch(err){} }
  fotos.forEach(f=>{ f.autor=f.autor||'autor no Commons'; f.licenca=f.licenca||'ver licença'; });
  fotoCache[e.Z]=fotos.slice(0,4);
  return fotoCache[e.Z];
}
async function mostrarFotos(e){
  const box=$('fotos'); if(!box) return;
  const wiki=`https://en.wikipedia.org/wiki/${encodeURIComponent(tituloWiki(e).replace(/ /g,'_'))}`;
  box.innerHTML='<div class="muted small">Carregando fotos…</div>';
  try{
    const fotos=await buscarFotos(e);
    if(atual!==e) return;
    if(!fotos.length){ box.innerHTML=`<div class="muted small">${e.Z>=99?'Elemento produzido apenas em quantidades ínfimas: não existe foto de uma amostra visível.':'Nenhuma foto adequada foi encontrada.'} <a href="${wiki}" target="_blank" rel="noopener">Ver na Wikipédia</a></div>`; return; }
    box.innerHTML=`<div class="fotos ${fotos.length===1?'um':''}">${fotos.map((f,i)=>`<figure class="${i===0?'principal':''}"><a href="${f.pagina}" target="_blank" rel="noopener"><img src="${f.url}" alt="Foto: ${esc(f.titulo.replace(/\.[a-z]+$/i,''))}" loading="lazy"></a>
      <figcaption>${esc(f.autor)} · ${esc(f.licenca)}</figcaption></figure>`).join('')}</div>
      <div class="muted small">Fotos do Wikimedia Commons (toque na imagem para ver o arquivo, o autor e a licença).</div>`;
  }catch(err){ if(atual===e) box.innerHTML=`<div class="muted small">Não foi possível carregar as fotos (${esc(err.message||'sem conexão')}). Verifique a internet e toque em <a href="#" id="fotoRe">tentar de novo</a> ou <a href="${wiki}" target="_blank" rel="noopener">veja na Wikipédia</a>.</div>`; const re=$('fotoRe'); if(re) re.onclick=ev=>{ ev.preventDefault(); delete fotoCache[e.Z]; mostrarFotos(e); }; }
}

// ---------- painel do elemento ----------
const ov=$('ov');
let atual=null, fichaTab='estrutura';
const largo=()=>matchMedia('(min-width:1100px)').matches;
function setTab(t){
  fichaTab=t;
  document.querySelectorAll('#ftabs button').forEach(b=>{ b.classList.toggle('on',b.dataset.tab===t); b.setAttribute('aria-selected',b.dataset.tab===t); });
  document.querySelectorAll('.pane').forEach(p=>p.hidden=p.dataset.pane!==t);
  if(t==='props' && atual) espectro(atual);
  if(t==='sobre' && atual) mostrarFotos(atual);
  if(t==='sobre' && atual){ const ex=window.experimentosDoElemento?experimentosDoElemento(atual.s):[]; const bx=$('exEl');
    bx.innerHTML=ex.length?`<div class="exp-mini">${ex.map(x=>`<button class="btn small" data-id="${x.id}">${ic('beaker')} ${x.t}</button>`).join('')}</div>`:'<div class="muted small">Ainda não há experimentos com este elemento.</div>';
    bx.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{ fechar(); abrirExperimento(b.dataset.id); }); }
  if(t!=='eletrons') pauParar();
}
document.querySelectorAll('#ftabs button').forEach(b=>b.onclick=()=>setTab(b.dataset.tab));
function abrir(Z, semHash){
  const e=EL[Z-1]; atual=e;
  const cor=cssVar(CATS[e.c][1]);
  $('card').style.setProperty('--c',cor);
  const [g,p]=grupoPeriodo(Z);
  $('cab').innerHTML=`
    <div class="head-top"><div class="big"><span>${Z}</span><b>${e.s}</b><span>${e.m}</span></div>
    <div><h2 id="nomeEl">${e.n}</h2><div class="catline">${CATS[e.c][0]} <button class="share" id="shareBtn">${ic('share')} Compartilhar</button></div></div></div>
    <div class="facts"><div>Número atômico<b>${Z}</b></div><div>Massa atômica<b>${e.m} u</b></div><div>Eletronegatividade<b>${e.en||'—'}</b></div>
      <div>Grupo<b>${String(g).replace(' (lantanídeos)','').replace(' (actinídeos)','')}</b></div><div>Período<b>${p}</b></div><div>Estado a 25 °C<b>${STATES[e.state][0]}</b></div></div>`;
  $('shareBtn').onclick=compartilhar;
  $('fnat').textContent=e.nat;
  $('sobre').textContent=e.d;

  // alótropos
  const al=ALLO[Z];
  const tabs=$('alotropos');
  if (al){
    tabs.innerHTML=al.map((a,i)=>`<button data-i="${i}" class="${i?'':'on'}">${a[1]}</button>`).join('');
    tabs.hidden=false;
    tabs.querySelectorAll('button').forEach(b=>b.onclick=()=>{ tabs.querySelectorAll('button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); mostrarForma(e,cor,al[+b.dataset.i]); });
    mostrarForma(e,cor,al[0]);
  } else { tabs.hidden=true; tabs.innerHTML=''; mostrarForma(e,cor,null); }

  // configuração
  const c=config(Z);
  $('cpau').innerHTML=fmt(c,true);
  $('cgeo').innerHTML=fmt(geoSort(c),false);
  const ng=nobleCfg(Z);
  $('cgn').innerHTML=ng.txt;
  const shells=shellsOf(Z);
  const LET='KLMNOPQ';
  $('cam').innerHTML=shells.map((k,i)=>`<div>${LET[i]}<b>${k}</b></div>`).join('');
  const val=shells.length;
  let note=`Camada de valência: <b>${LET[val-1]}</b> (n = ${val}) com <b>${shells[val-1]}</b> elétron(s). Subnível mais energético: <b>${c[c.length-1][0]}${sup(c[c.length-1][1])}</b>.`;
  if (EXC[Z]) note+=`<div class="note">${ic('alert')} Exceção ao diagrama de Linus Pauling: a configuração real difere da prevista pela ordem de preenchimento (subníveis semicheios ou cheios são mais estáveis).</div>`;
  if (Z>=100) note+=`<div class="note">Configuração prevista teoricamente (não confirmada experimentalmente).</div>`;
  $('cnote').innerHTML=`<div class="muted">${note}</div>`;
  pauParar(); $('pauBox').hidden=true;

  desenharBohr(shells,e.s,cor);
  $('orbs').innerHTML=ng.rest.map(([o,k])=>{
    const m=CAP[o[1]]/2; const box=Array(m).fill('');
    for(let i=0;i<k;i++){ box[i%m]+= i<m?'↑':'↓'; }
    return `<div class="orb"><div class="bx">${box.map(b=>`<span>${b}</span>`).join('')}</div><small>${o}${sup(k)}</small></div>`;
  }).join('');

  propriedades(e);
  espectro(e);
  isotopos(e);
  if(window.fichaExtra) fichaExtra(e);
  origemFicha(e);

  ov.classList.add('open');
  document.body.classList.add('panel-open');
  if(!largo()) document.body.style.overflow='hidden';
  $('card').scrollTop=0;
  setTab(fichaTab);
  preview(e);
  ajustarTabela();
  EL.forEach(x=>x.tile.classList.toggle('sel',x===e));
  if(!semHash) history.replaceState(null,'','#'+e.s);
}
function fechar(){ ov.classList.remove('open'); document.body.classList.remove('panel-open'); setTimeout(ajustarTabela,0); EL.forEach(x=>x.tile.classList.remove('sel')); document.body.style.overflow=''; pararMol(); pauParar(); history.replaceState(null,'',location.pathname+location.search); atual=null; }
$('fechar').onclick=fechar;
ov.onclick=ev=>{ if(ev.target===ov) fechar(); };
document.addEventListener('keydown',ev=>{ if(ev.key==='Escape'){ if($('qov').classList.contains('open')) fecharQuiz(); else if(ov.classList.contains('open')) fechar(); } });

async function compartilhar(){
  const url=location.origin+location.pathname+'#'+atual.s;
  const data={title:`${atual.n} (${atual.s}) — Tabela Periódica Interativa`,url};
  try{ if(navigator.share){ await navigator.share(data); return; } }catch(err){ if(err && err.name==='AbortError') return; }
  try{ await navigator.clipboard.writeText(url); toast('Link copiado: '+url); }catch(err){ prompt('Copie o link:',url); }
}

function mostrarForma(e,cor,alo){
  const code = alo ? alo[0] : e.st;
  const S=STRUCT[code]||STRUCT.unk;
  if (alo){ $('fform').textContent=alo[2]+' — '+alo[1]; $('fdesc').textContent=alo[3]; }
  else { $('fform').textContent=e.formula+' — '+S.name; $('fdesc').textContent=S.txt; }
  iniciarMol(e,cor,code);
}

// ---------- propriedades ----------
function propriedades(e){
  const X=e.X; const rows=[];
  const subl = X.mp!=null && X.mp===X.bp;
  rows.push(['Ponto de fusão', subl?`sublima a ${fmtN(X.mp)} °C`:(e.s==='He'?'não solidifica a 1 atm':(X.mp!=null?fmtN(X.mp)+' °C':'—'))]);
  rows.push(['Ponto de ebulição', subl?'—':(X.bp!=null?fmtN(X.bp)+' °C':'—')]);
  let dTxt='—';
  if (X.d!=null) dTxt = X.du==='g/L' ? `${fmtN(X.d,4)} g/L (gás, 0 °C e 1 atm)` : `${fmtN(X.d,3)} g/cm³`;
  rows.push(['Densidade',dTxt]);
  rows.push(['Raio atômico', X.r!=null?fmtN(X.r,0)+' pm':'—']);
  rows.push(['1ª energia de ionização', X.ie!=null?fmtN(X.ie,1)+' kJ/mol':'—']);
  rows.push(['Afinidade eletrônica', X.ea!=null?fmtN(X.ea,1)+' kJ/mol':'—']);
  const ano = X.yr ? String(X.yr) : (X.anc ? 'Antiguidade' : '—');
  rows.push(['Descoberta', X.by ? `${ano} — ${X.by}` : ano]);
  $('props').innerHTML=`<dl class="props">${rows.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>`+
    (e.Z>=85?'<div class="note">Para elementos muito radioativos e raros, parte desses valores são estimativas teóricas.</div>':'');
}

// ---------- espectro ----------
function wl2rgb(w){
  let r=0,g=0,b=0;
  if(w<440){r=-(w-440)/60;b=1}else if(w<490){g=(w-440)/50;b=1}else if(w<510){g=1;b=-(w-510)/20}
  else if(w<580){r=(w-510)/70;g=1}else if(w<645){r=1;g=-(w-645)/65}else r=1;
  let f = w<420?0.3+0.7*(w-380)/40 : w>700?0.3+0.7*(780-w)/80 : 1;
  f=Math.max(0.15,f);
  const c=x=>Math.round(255*Math.pow(x*f,0.8));
  return `rgb(${c(r)},${c(g)},${c(b)})`;
}
function espectro(e){
  const cv=$('spec'), ctx=cv.getContext('2d');
  const dpr=window.devicePixelRatio||1, W=cv.clientWidth||400, H=90;
  cv.width=W*dpr; cv.height=H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.fillStyle='#05060a'; ctx.fillRect(0,0,W,H);
  const W0=380, W1=800, x=w=>(w-W0)/(W1-W0)*W;
  for(let w=W0;w<=W1;w+=1){ ctx.fillStyle=wl2rgb(w); ctx.globalAlpha=.9; ctx.fillRect(x(w),H-16,W/(W1-W0)+1,8); }
  ctx.globalAlpha=1;
  const sp=(window.SPEC||{})[e.s];
  if (sp && sp.l.length){
    sp.l.forEach(([w,rel])=>{ const c=wl2rgb(w), a=0.22+0.78*Math.sqrt(rel); ctx.globalAlpha=a; ctx.shadowColor=c; ctx.shadowBlur=4+8*rel; ctx.fillStyle=c; const lw=1.2+2*rel; ctx.fillRect(x(w)-lw/2,4,lw,H-26); });
    ctx.globalAlpha=1; ctx.shadowBlur=0;
    const ord=[...sp.l].sort((a,b)=>b[1]-a[1]); const fortes=ord.filter((l,i)=>i<2||l[1]>=0.1).slice(0,6).sort((a,b)=>a[0]-b[0]);
    $('specNote').innerHTML=`Linhas mais intensas (nm): <b>${fortes.map(([w])=>fmtN(w,1)).join(' · ')}</b>. O brilho de cada linha indica sua intensidade relativa. `+
      (sp.ion?`<span class="note">Este elemento quase não tem linhas visíveis no átomo neutro; o espectro inclui linhas do íon ${e.s}⁺ (observadas em descargas elétricas).</span> `:'')+
      `Cada elemento tem um "código de barras" de luz próprio, explicado pelos saltos dos elétrons entre níveis de energia (ΔE = h·f). <span class="muted small">Fonte: NIST Handbook of Basic Atomic Spectroscopic Data.</span>`;
  } else {
    ctx.fillStyle='#9aa4b5'; ctx.font='13px system-ui'; ctx.textAlign='center'; ctx.fillText('Sem linhas visíveis catalogadas',W/2,H/2-6);
    $('specNote').textContent= e.Z>=93 ? 'Elemento sintético: não há espectro de referência na base de linhas fortes do NIST.' : 'As linhas fortes deste elemento ficam fora da faixa visível (ultravioleta ou infravermelho) ou não constam na base do NIST.';
  }
  ctx.fillStyle='rgba(255,255,255,.7)'; ctx.font='10px system-ui'; ctx.textAlign='center';
  [400,500,600,700,800].forEach(w=>ctx.fillText(w+' nm',Math.min(x(w),W-18),H-1));
}

// ---------- isótopos ----------
function isotopos(e){
  const X=e.X; let h='';
  if (X.iso && X.iso.length){
    h+=`<table class="isot"><tr><th>Isótopo natural</th><th>Abundância</th><th style="width:40%"></th></tr>`+
      X.iso.map(([A,ab])=>`<tr><td><b>${supA(A)}${e.s}</b> <span class="muted small">(${A} núcleons: ${e.Z} p + ${A-e.Z} n)</span></td><td>${fmtN(ab,ab<0.01?4:2)}%</td><td><div class="abar" style="width:${Math.max(1,ab)}%"></div></td></tr>`).join('')+`</table>`;
  }
  if (X.hl && X.hl.length){
    h+=`<table class="isot" style="margin-top:10px"><tr><th>Radioisótopo</th><th>Meia-vida</th><th>Observação</th></tr>`+
      X.hl.map(([A,t,o])=>`<tr><td><b>${supA(A)}${e.s}</b></td><td>${t}</td><td class="muted">${o}</td></tr>`).join('')+`</table>`;
  }
  if (!h){
    const A=(e.m.match(/\[(\d+)\]/)||[])[1];
    h=`<div class="muted">Nenhum isótopo estável${A?`; o isótopo mais longevo conhecido tem número de massa ${A} (${supA(A)}${e.s}).`:'.'} Elemento sintético: os núcleos se desintegram rapidamente.</div>`;
  } else if (!X.iso || !X.iso.length) h=`<div class="muted" style="margin-bottom:6px">Nenhum isótopo estável: todos são radioativos.</div>`+h;
  $('iso').innerHTML=h;
}

// ---------- modelo de Bohr ----------
function desenharBohr(shells,sym,cor){
  const svg=$('bohr'); const n=shells.length;
  const r0=26, step=(118-r0)/Math.max(n,1);
  let h=`<circle cx="130" cy="130" r="20" fill="${cor}" opacity=".9"/><text x="130" y="135" text-anchor="middle" font-size="14" font-weight="700" fill="#111">${sym}</text>`;
  shells.forEach((k,i)=>{
    const r=r0+step*(i+1);
    h+=`<circle cx="130" cy="130" r="${r}" fill="none" stroke="var(--line)" stroke-width="1"/>`;
    let dots='';
    for(let j=0;j<k;j++){ const a=2*Math.PI*j/k; dots+=`<circle cx="${130+r*Math.cos(a)}" cy="${130+r*Math.sin(a)}" r="${k>18?2.2:3}" fill="var(--electron)"/>`; }
    h+=`<g class="ring" style="animation-duration:${8+i*4}s;${i%2?'animation-direction:reverse':''}">${dots}</g>`;
  });
  svg.innerHTML=h;
}

// ---------- diagrama de Pauling animado ----------
const PAU_ROWS=[['1s'],['2s','2p'],['3s','3p','3d'],['4s','4p','4d','4f'],['5s','5p','5d','5f'],['6s','6p','6d'],['7s','7p']];
const pxy=o=>[45+L_ORDER.indexOf(o[1])*72, 28+(+o[0]-1)*44];
let pau={timer:null,step:0,plan:[],playing:false};
function pauDesenhar(fill,cur){
  let h='<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ff922b"/></marker></defs>';
  for(let k=1;k<=8;k++){ // diagonais n+l
    const cells=PAU_ROWS.flat().filter(o=>(+o[0])+L_ORDER.indexOf(o[1])===k).sort((a,b)=>L_ORDER.indexOf(b[1])-L_ORDER.indexOf(a[1]));
    if(!cells.length)continue;
    const [x1,y1]=pxy(cells[0]), [x2,y2]=pxy(cells[cells.length-1]);
    let ux=-Math.SQRT1_2, uy=Math.SQRT1_2;
    if (cells.length>1){ const L=Math.hypot(x2-x1,y2-y1); ux=(x2-x1)/L; uy=(y2-y1)/L; }
    h+=`<line x1="${x1-ux*30}" y1="${y1-uy*30}" x2="${x2+ux*34}" y2="${y2+uy*34}" stroke="#ff922b" stroke-opacity=".7" stroke-width="2.5" marker-end="url(#ah)"/>`;
  }
  PAU_ROWS.flat().forEach(o=>{
    const [x,y]=pxy(o); const k=fill[o]||0; const isCur=o===cur;
    const full=k===CAP[o[1]];
    h+=`<rect x="${x-26}" y="${y-15}" width="52" height="30" rx="7" fill="${isCur?'var(--accent)':k?(full?'var(--pfull)':'var(--ppart)'):'var(--panel2)'}" stroke="${isCur?'var(--accent)':'var(--line)'}"/>`;
    h+=`<text x="${x}" y="${y+5}" text-anchor="middle" font-size="14" font-family="ui-monospace,monospace" fill="${isCur?'#fff':k?'var(--txt)':'var(--mut)'}">${o}${k?sup(k):''}</text>`;
  });
  $('pauSvg').innerHTML=h;
}
function pauIniciar(){
  const Z=atual.Z;
  const plan=[]; let left=Z;
  for(const o of ORDER){ if(left<=0)break; const k=Math.min(CAP[o[1]],left); for(let i=1;i<=k;i++) plan.push([o,i]); left-=k; }
  pau={timer:null,step:0,plan,playing:true,fill:{}};
  $('pauBox').hidden=false; $('pauNote').innerHTML=''; $('pauPlay').innerHTML=ic('pause')+' Pausar';
  pauDesenhar({},null); $('pauCfg').innerHTML=''; $('pauCount').textContent='0';
  $('pauBox').scrollIntoView({behavior:'smooth',block:'nearest'});
  pauTick();
}
function pauTick(){
  clearTimeout(pau.timer);
  if(!pau.playing) return;
  if(pau.step>=pau.plan.length){ pauFim(); return; }
  const [o,i]=pau.plan[pau.step++]; pau.fill[o]=i;
  pauDesenhar(pau.fill,o);
  $('pauCount').textContent=pau.step;
  $('pauCfg').innerHTML=fmt(ORDER.filter(x=>pau.fill[x]).map(x=>[x,pau.fill[x]]),true);
  pau.timer=setTimeout(pauTick, 1000-(+$('pauVel').value));
}
function pauFim(){
  pau.playing=false; $('pauPlay').innerHTML=ic('play')+' Continuar';
  pauDesenhar(pau.fill,null);
  const Z=atual.Z;
  if (EXC[Z]) $('pauNote').innerHTML=`<div class="note">${ic('alert')} O diagrama prevê <b>${fmt(madelung(Z),false)}</b>, mas a configuração real (medida) é <b>${fmt(config(Z),false)}</b>.</div>`;
  else $('pauNote').innerHTML=`Pronto! Os ${Z} elétrons foram distribuídos seguindo as diagonais do diagrama.`;
}
function pauParar(){ clearTimeout(pau.timer); pau.playing=false; }
$('animPau').onclick=pauIniciar;
$('pauRe').onclick=pauIniciar;
$('pauPlay').onclick=()=>{ if(pau.step>=pau.plan.length) return pauIniciar(); pau.playing=!pau.playing; $('pauPlay').innerHTML=pau.playing?ic('pause')+' Pausar':ic('play')+' Continuar'; if(pau.playing) pauTick(); };

// ---------- geometria 3D das formas ----------
function rng(seed){ return ()=>{ seed=(seed*16807)%2147483647; return (seed-1)/2147483646; }; }
function geom(code,Z){
  const A=[], B=[], C=[];
  const add=(x,y,z)=>A.push([x,y,z])-1;
  const box=(a,b,c,o=[0,0,0])=>{
    const P=(i,j,k)=>[o[0]+i*a[0]+j*b[0]+k*c[0],o[1]+i*a[1]+j*b[1]+k*c[1],o[2]+i*a[2]+j*b[2]+k*c[2]];
    const e=[[0,0,0,1,0,0],[0,1,0,1,1,0],[0,0,1,1,0,1],[0,1,1,1,1,1],[0,0,0,0,1,0],[1,0,0,1,1,0],[0,0,1,0,1,1],[1,0,1,1,1,1],[0,0,0,0,0,1],[1,0,0,1,0,1],[0,1,0,0,1,1],[1,1,0,1,1,1]];
    e.forEach(q=>C.push([P(q[0],q[1],q[2]),P(q[3],q[4],q[5])]));
    return P;
  };
  const corners=P=>{ for(const i of[0,1])for(const j of[0,1])for(const k of[0,1]) add(...P(i,j,k)); };
  const bondByDist=(d,tol=.08,from=0)=>{ for(let i=from;i<A.length;i++)for(let j=i+1;j<A.length;j++){ const dd=Math.hypot(A[i][0]-A[j][0],A[i][1]-A[j][1],A[i][2]-A[j][2]); if(Math.abs(dd-d)<tol) B.push([i,j]); } };
  const hexLayer=(z,R)=>{ add(0,0,z); for(let k=0;k<6;k++){ const a=k*Math.PI/3; add(R*Math.cos(a),R*Math.sin(a),z); }
    for(let k=0;k<6;k++){ const a=k*Math.PI/3, b=(k+1)*Math.PI/3; C.push([[R*Math.cos(a),R*Math.sin(a),z],[R*Math.cos(b),R*Math.sin(b),z]]); } };
  const tri=(z,off)=>{ for(let k=0;k<3;k++){ const a=off+k*2*Math.PI/3; add(Math.cos(a)/Math.sqrt(3),Math.sin(a)/Math.sqrt(3),z);} };
  const molecule=(cx,cy,cz,dx,dy,dz,h=.55)=>{ const n=Math.hypot(dx,dy,dz); const i=add(cx-dx/n*h,cy-dy/n*h,cz-dz/n*h), j=add(cx+dx/n*h,cy+dy/n*h,cz+dz/n*h); B.push([i,j]); };
  const honey=(z,shift,pucker,R)=>{ const s3=Math.sqrt(3), st=A.length;
    for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){ const x=i*s3+j*s3/2, y=j*1.5; [[0,0,-pucker],[0,1,pucker]].forEach(([bx,by,bz])=>{ const X=x+bx+shift[0], Y=y+by+shift[1]; if(Math.hypot(X,Y-.5)<R) add(X,Y,z+bz); }); }
    for(let a=st;a<A.length;a++)for(let b=a+1;b<A.length;b++){ if(Math.abs(Math.hypot(A[a][0]-A[b][0],A[a][1]-A[b][1])-1)<.05) B.push([a,b]); } };
  switch(code){
    case 'mono': case 'unk': add(0,0,0); break;
    case 'di': molecule(0,0,0,1,0,0); break;
    case 'o3': { const a=117/2*Math.PI/180; add(0,.3,0); add(-Math.sin(a)*1.1,.3-Math.cos(a)*1.1,0); add(Math.sin(a)*1.1,.3-Math.cos(a)*1.1,0); B.push([0,1],[0,2]); break; }
    case 'diliq': { const r=rng(Z*7+3); const cs=[]; let guard=0; while(cs.length<7 && guard++<5000){ const p=[(r()-.5)*3.4,(r()-.5)*3.4,(r()-.5)*3.4]; if(Math.hypot(...p)<1.8 && cs.every(q=>Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])>1.45)) cs.push(p);} cs.forEach(p=>molecule(...p,r()-.5,r()-.5,r()-.5,.5)); break; }
    case 'dicr': { for(const i of[0,1])for(const j of[0,1])for(const k of[0,1]) molecule(i*1.6-.8,j*1.6-.8,k*2-1,(i+j+k)%2?1:-1,1,.3,.5); box([3.2,0,0],[0,3.2,0],[0,0,4],[-1.6,-1.6,-2]); break; }
    case 'p4': { [[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]].forEach(p=>add(...p)); for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)B.push([i,j]); break; }
    case 'pred': { // unidades P4 abertas ligadas em cadeia (simplificado)
      for(let u=0;u<3;u++){ const o=u*3.2-3.2, st=A.length;
        [[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]].forEach(p=>add(o+p[0]*.75,p[1]*.75,p[2]*.75));
        [[0,1],[0,2],[0,3],[1,2],[2,3]].forEach(([i,j])=>B.push([st+i,st+j])); // uma ligação aberta (1–3)
        if(u>0) B.push([st-3,st+2]);
      } break; }
    case 's8': { for(let k=0;k<8;k++){ const a=k*Math.PI/4; add(Math.cos(a),Math.sin(a),k%2?.38:-.38);} for(let k=0;k<8;k++)B.push([k,(k+1)%8]); break; }
    case 'b12': { const f=(1+Math.sqrt(5))/2; for(const s1 of[-1,1])for(const s2 of[-1,1]){ add(0,s1,s2*f); add(s1,s2*f,0); add(s2*f,0,s1);} bondByDist(2,.05); break; }
    case 'c60': { const f=(1+Math.sqrt(5))/2; const base=[[0,1,3*f],[1,2+f,2*f],[f,2,f*f*f]];
      const pts=new Map();
      base.forEach(b=>{ for(const sx of[-1,1])for(const sy of[-1,1])for(const sz of[-1,1]){ const v=[b[0]*sx,b[1]*sy,b[2]*sz];
        [[0,1,2],[1,2,0],[2,0,1]].forEach(([i,j,k])=>{ const p=[v[i],v[j],v[k]]; pts.set(p.map(x=>x.toFixed(4)).join(','),p); }); }});
      pts.forEach(p=>add(...p)); bondByDist(2,.05); break; }
    case 'graf': { honey(0,[0,0],0,2.9); honey(2.1,[0,1],0,2.9); break; }
    case 'layer': { const s3=Math.sqrt(3); honey(0,[0,0],.35,2.6); honey(2.3,[s3/2,.5],.35,2.6); break; }
    case 'helix': { [[0,0],[1.7,0],[.85,1.47]].forEach(([cx,cy])=>{ const st=A.length; for(let k=0;k<10;k++){ const a=k*2*Math.PI/3; add(cx+.55*Math.cos(a),cy+.55*Math.sin(a),k*.5-2.25);} for(let k=0;k<9;k++)B.push([st+k,st+k+1]); }); break; }
    case 'diam': { const P=box([1,0,0],[0,1,0],[0,0,1]); corners(P); [[.5,.5,0],[.5,.5,1],[.5,0,.5],[.5,1,.5],[0,.5,.5],[1,.5,.5]].forEach(p=>add(...p)); [[.25,.25,.25],[.75,.75,.25],[.75,.25,.75],[.25,.75,.75]].forEach(p=>add(...p)); bondByDist(Math.sqrt(3)/4,.02); break; }
    case 'sc': { corners(box([1,0,0],[0,1,0],[0,0,1])); break; }
    case 'bcc': case 'cplx': { const P=box([1,0,0],[0,1,0],[0,0,1]); corners(P); add(.5,.5,.5); if(code==='cplx'){ for(const i of[.25,.75])for(const j of[.25,.75])for(const k of[.25,.75]) add(i+(j-.5)*.15,j,k);} break; }
    case 'fcc': { const P=box([1,0,0],[0,1,0],[0,0,1]); corners(P); [[.5,.5,0],[.5,.5,1],[.5,0,.5],[.5,1,.5],[0,.5,.5],[1,.5,.5]].forEach(p=>add(...p)); break; }
    case 'tet': { const P=box([1,0,0],[0,1,0],[0,0,1.45]); corners(P); add(.5,.5,.725); break; }
    case 'orto': { const P=box([1.3,0,0],[0,1,0],[0,0,.85]); corners(P); add(.65,.5,0); add(.65,.5,.85); add(.65,0,.425); add(.65,1,.425); break; }
    case 'mon': { const P=box([1.2,0,0],[0,1,0],[.45,0,.9]); corners(P); add(.825,.5,.45); add(.6,.25,.2); add(1.05,.75,.7); break; }
    case 'rhomb': { const al=70*Math.PI/180, ca=Math.cos(al), sa=Math.sin(al); const c2=(ca-ca*ca)/sa; const v3=[ca,c2,Math.sqrt(1-ca*ca-c2*c2)];
        const P=box([1,0,0],[ca,sa,0],v3); corners(P); add(...P(.5,.5,.5)); break; }
    case 'hcp': { const c=1.633; hexLayer(0,1); hexLayer(c,1); tri(c/2,Math.PI/6); for(let k=0;k<6;k++){const a=k*Math.PI/3; C.push([[Math.cos(a),Math.sin(a),0],[Math.cos(a),Math.sin(a),c]]);} break; }
    case 'dhcp': { const c=1.633*2; hexLayer(0,1); hexLayer(c/2,1); hexLayer(c,1); tri(c/4,Math.PI/6); tri(3*c/4,Math.PI/2); for(let k=0;k<6;k++){const a=k*Math.PI/3; C.push([[Math.cos(a),Math.sin(a),0],[Math.cos(a),Math.sin(a),c]]);} break; }
    case 'liq': { const r=rng(97); let guard=0; while(A.length<18 && guard++<5000){ const p=[(r()-.5)*3.6,(r()-.5)*3.6,(r()-.5)*3.6]; if(Math.hypot(...p)<1.8 && A.every(q=>Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])>.9)) A.push(p);} break; }
    default: add(0,0,0);
  }
  const pts=A.concat(C.flat());
  const cen=[0,1,2].map(i=>pts.reduce((s,p)=>s+p[i],0)/pts.length);
  const sh=p=>[p[0]-cen[0],p[1]-cen[1],p[2]-cen[2]];
  const A2=A.map(sh), C2=C.map(([p,q])=>[sh(p),sh(q)]);
  const R=Math.max(.6,...A2.concat(C2.flat()).map(p=>Math.hypot(...p)));
  const sc=p=>p.map(v=>v/R);
  return {A:A2.map(sc),B,C:C2.map(([p,q])=>[sc(p),sc(q)])};
}
const RAD={mono:.42,unk:.42,di:.34,o3:.3,diliq:.13,dicr:.1,p4:.22,pred:.12,s8:.17,b12:.13,c60:.075,graf:.08,layer:.09,helix:.1,diam:.09,sc:.14,bcc:.14,cplx:.1,fcc:.12,tet:.13,orto:.11,mon:.11,rhomb:.13,hcp:.12,dhcp:.09,liq:.15};

let anim=null, rot={x:-.45,y:.6}, drag=null;
const cv=$('mol'), ctx=cv.getContext('2d');
function shade(hex,p){ const n=parseInt(hex.replace('#',''),16); let r=n>>16,g=(n>>8)&255,b=n&255; const f=v=>Math.round(p<0?v*(1+p):v+(255-v)*p); return `rgb(${f(r)},${f(g)},${f(b)})`; }
function iniciarMol(e,cor,code){
  pararMol();
  const G=geom(code,e.Z), r0=RAD[code]||.12, order=code==='di'?(BOND_ORDER[e.s]||1):1;
  const jit=G.A.map(()=>[Math.random()*6,Math.random()*6,Math.random()*6]);
  rot={x:-.45,y:.6};
  const reduce=window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const liquid=['liq','diliq'].includes(code);
  const draw=t=>{
    const dpr=window.devicePixelRatio||1, W=cv.clientWidth, H=cv.clientHeight;
    if(!W){ anim=requestAnimationFrame(draw); return; }
    if(cv.width!==W*dpr||cv.height!==H*dpr){cv.width=W*dpr;cv.height=H*dpr;}
    ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,W,H);
    if(!drag && !reduce) rot.y+=.006;
    const S=Math.min(W,H)*.36, cx=W/2, cy=H/2;
    const cyR=Math.cos(rot.y), syR=Math.sin(rot.y), cxR=Math.cos(rot.x), sxR=Math.sin(rot.x);
    const proj=p=>{ let [x,y,z]=p; let X=x*cyR+z*syR, Z=-x*syR+z*cyR; let Y=y*cxR-Z*sxR; Z=y*sxR+Z*cxR; const f=3/(3+Z); return [cx+X*S*f, cy-Y*S*f, Z, f]; };
    const A=G.A.map((p,i)=> liquid&&!reduce ? proj([p[0]+.04*Math.sin(t/400+jit[i][0]),p[1]+.04*Math.sin(t/430+jit[i][1]),p[2]+.04*Math.sin(t/470+jit[i][2])]) : proj(p));
    ctx.strokeStyle='rgba(150,165,190,.35)'; ctx.lineWidth=1; ctx.setLineDash([4,4]);
    G.C.forEach(([p,q])=>{ const a=proj(p), b=proj(q); ctx.beginPath(); ctx.moveTo(a[0],a[1]); ctx.lineTo(b[0],b[1]); ctx.stroke(); });
    ctx.setLineDash([]);
    const items=[];
    G.B.forEach(([i,j])=>items.push({z:(A[i][2]+A[j][2])/2+.001,f:()=>{
      const a=A[i], b=A[j], dx=b[0]-a[0], dy=b[1]-a[1], L=Math.hypot(dx,dy)||1, nx=-dy/L, ny=dx/L;
      const wBase=Math.max(2,r0*S*.32*a[3]); const n=G.B.length===1?order:1; const gap=wBase*1.6;
      ctx.strokeStyle='#cfd6e4'; ctx.lineCap='round';
      for(let k=0;k<n;k++){ const o=(k-(n-1)/2)*gap; ctx.lineWidth=n>1?wBase*.75:wBase; ctx.beginPath(); ctx.moveTo(a[0]+nx*o,a[1]+ny*o); ctx.lineTo(b[0]+nx*o,b[1]+ny*o); ctx.stroke(); }
    }}));
    A.forEach(a=>items.push({z:a[2],f:()=>{
      const r=r0*S*a[3]; const g=ctx.createRadialGradient(a[0]-r*.35,a[1]-r*.35,r*.1,a[0],a[1],r);
      g.addColorStop(0,'#ffffff'); g.addColorStop(.25,cor); g.addColorStop(1,shade(cor,-.55));
      ctx.fillStyle=g; ctx.beginPath(); ctx.arc(a[0],a[1],r,0,Math.PI*2); ctx.fill();
      if(code==='unk'){ ctx.fillStyle='#111'; ctx.font=`700 ${r}px system-ui`; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText('?',a[0],a[1]+2); }
      else if(r>26){ ctx.fillStyle='rgba(0,0,0,.65)'; ctx.font=`700 ${r*.5}px system-ui`; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(e.s,a[0],a[1]); }
    }}));
    items.sort((p,q)=>q.z-p.z).forEach(it=>it.f());
    ctx.fillStyle='rgba(180,190,210,.7)'; ctx.font='12px system-ui'; ctx.textAlign='left'; ctx.textBaseline='alphabetic';
    ctx.fillText('arraste para girar',10,H-10);
    anim=requestAnimationFrame(draw);
  };
  anim=requestAnimationFrame(draw);
}
function pararMol(){ if(anim) cancelAnimationFrame(anim); anim=null; }
cv.addEventListener('pointerdown',ev=>{ drag={x:ev.clientX,y:ev.clientY}; cv.setPointerCapture(ev.pointerId); cv.style.cursor='grabbing'; });
cv.addEventListener('pointermove',ev=>{ if(!drag)return; rot.y+=(ev.clientX-drag.x)*.01; rot.x+=(ev.clientY-drag.y)*.01; rot.x=Math.max(-1.5,Math.min(1.5,rot.x)); drag={x:ev.clientX,y:ev.clientY}; });
const solta=()=>{ drag=null; cv.style.cursor='grab'; };
cv.addEventListener('pointerup',solta); cv.addEventListener('pointercancel',solta);

// ---------- quiz ----------
const qov=$('qov');
let Q={n:0,ok:0,total:10,cur:null,usados:[]};
const shuffle=a=>{ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const pick=a=>a[Math.floor(Math.random()*a.length)];
function formaTxt(e){ const S=STRUCT[e.st]; if(e.st==='mono') return 'átomos isolados (monoatômico)'; if(['di','diliq','dicr'].includes(e.st)) return `moléculas ${e.formula}`; if(e.st==='p4') return 'moléculas tetraédricas P₄'; if(e.st==='s8') return 'anéis S₈'; return S.name.toLowerCase(); }
function novaPergunta(){
  const max=+$('qnivel').value; const pool=EL.filter(e=>e.Z<=max);
  let tipo=$('qtipo').value; if(tipo==='mix') tipo=pick(['cfg','cfg2','forma','val']);
  const livres=pool.filter(x=>!Q.usados.includes(x.Z)); const e=pick(livres.length?livres:pool); Q.usados.push(e.Z); let q,opts,ok,exp;
  const outros=(n,f)=>shuffle(pool.filter(x=>x!==e && f(x))).slice(0,n);
  if(tipo==='cfg'){
    q=`Qual elemento tem a distribuição eletrônica<div class="cfg">${fmt(config(e.Z),false)}</div>`;
    const viz=shuffle(pool.filter(x=>x!==e && Math.abs(x.Z-e.Z)<=4)).slice(0,3);
    opts=shuffle([e,...viz]).map(x=>[`${x.s} — ${x.n}`,x===e]);
    exp=`Somando os expoentes temos ${e.Z} elétrons. Em um átomo neutro, isso é igual ao número atômico: Z = ${e.Z}, o ${e.n.toLowerCase()}.`;
  } else if(tipo==='cfg2'){
    q=`Qual é a distribuição eletrônica do <b>${e.n} (${e.s}, Z = ${e.Z})</b> em notação de gás nobre?`;
    const viz=shuffle(pool.filter(x=>x!==e && Math.abs(x.Z-e.Z)<=3 && nobleCfg(x.Z).txt!==nobleCfg(e.Z).txt)).slice(0,3);
    opts=shuffle([e,...viz]).map(x=>[nobleCfg(x.Z).txt,x===e]);
    exp=`${e.n}: ${nobleCfg(e.Z).txt}${EXC[e.Z]?' (exceção ao diagrama de Pauling)':''}.`;
  } else if(tipo==='forma'){
    q=`Como o <b>${e.n} (${e.s})</b> é encontrado em sua forma mais estável, sozinho, a 25 °C?`;
    const cand=[...new Set(pool.filter(x=>x!==e).map(formaTxt))].filter(t=>t!==formaTxt(e));
    opts=shuffle([[formaTxt(e),true],...shuffle(cand).slice(0,3).map(t=>[t,false])]);
    exp=`${e.n}: ${formaTxt(e)} — ${STRUCT[e.st].txt}`;
  } else {
    const sh=shellsOf(e.Z), v=sh[sh.length-1];
    q=`Quantos elétrons o <b>${e.n} (${e.s}, Z = ${e.Z})</b> tem na camada de valência?`;
    const set=new Set([v]); while(set.size<4){ set.add(Math.max(1,v+pick([-3,-2,-1,1,2,3,4]))); }
    opts=shuffle([...set]).map(x=>[String(x),x===v]);
    exp=`Distribuição por camadas: ${sh.map((k,i)=>'KLMNOPQ'[i]+' = '+k).join(', ')}. A camada de valência é a ${'KLMNOPQ'[sh.length-1]}, com ${v} elétron(s).`;
  }
  Q.cur={e,exp};
  $('qnum').textContent=`Pergunta ${Q.n+1} de ${Q.total}`; $('qscore').textContent=`Acertos: ${Q.ok}`;
  $('qq').innerHTML=q; $('qfb').innerHTML=''; $('qnext').hidden=true;
  const box=$('qopts'); box.innerHTML='';
  opts.forEach(([t,c])=>{ const b=document.createElement('button'); b.innerHTML=t; b.dataset.ok=c?'1':''; b.onclick=()=>responder(b); box.appendChild(b); });
}
function responder(b){
  const btns=[...$('qopts').children]; if(btns.some(x=>x.disabled)) return;
  btns.forEach(x=>{ x.disabled=true; if(x.dataset.ok) x.classList.add('ok'); });
  const certo=!!b.dataset.ok; if(!certo) b.classList.add('bad'); else Q.ok++;
  Q.n++;
  $('qscore').textContent=`Acertos: ${Q.ok}`;
  $('qfb').innerHTML=`<b class="${certo?'okc':'badc'}">${certo?ic('check')+' Correto!':ic('xc')+' Não foi dessa vez.'}</b> ${Q.cur.exp} <a href="#${Q.cur.e.s}" id="qver">Ver ${Q.cur.e.n}</a>`;
  $('qver').onclick=ev=>{ ev.preventDefault(); fecharQuiz(); abrir(Q.cur.e.Z); };
  $('qnext').hidden=false; $('qnext').innerHTML = Q.n>=Q.total?'Ver resultado':'Próxima '+ic('arrow');
}
$('qnext').onclick=()=>{
  if(Q.n>=Q.total){
    const pct=Math.round(100*Q.ok/Q.total);
    $('qq').innerHTML=`<div style="font-size:1.4rem;font-weight:700">Você acertou ${Q.ok} de ${Q.total} (${pct}%)</div>`;
    $('qopts').innerHTML=''; $('qfb').innerHTML='Troque o nível ou o tipo de pergunta para um novo desafio.'; $('qnum').textContent='Fim';
    $('qnext').textContent='Jogar de novo'; $('qnext').onclick=()=>{ iniciarQuiz(); restaurarNext(); };
    return;
  }
  novaPergunta();
};
const nextHandler=$('qnext').onclick; function restaurarNext(){ $('qnext').onclick=nextHandler; }
function iniciarQuiz(){ Q={n:0,ok:0,total:10,cur:null,usados:[]}; restaurarNext(); novaPergunta(); }
function abrirQuiz(){ if(ov.classList.contains('open')) fechar(); qov.classList.add('open'); document.body.style.overflow='hidden'; iniciarQuiz(); }
function fecharQuiz(){ qov.classList.remove('open'); document.body.style.overflow=''; }
$('quizBtn').onclick=abrirQuiz; $('qfechar').onclick=fecharQuiz;
$('qDesafio').onclick=()=>{ fecharQuiz(); abrirFerramentas('desafio'); };
qov.onclick=ev=>{ if(ev.target===qov) fecharQuiz(); };
$('qnivel').onchange=iniciarQuiz; $('qtipo').onchange=iniciarQuiz;

// ---------- links por elemento (#Fe) ----------
function rotear(){
  const h=decodeURIComponent(location.hash.slice(1)).trim();
  if(!h){ if(ov.classList.contains('open')) fechar(); return; }
  if(h.toLowerCase()==='quiz'){ abrirQuiz(); return; }
  if(h.startsWith('ferramentas')){ if(window.abrirFerramentas){ window._expSub=h.split('/')[2]||null; abrirFerramentas(h.split('/')[1]); } return; }
  const e = bySym[h.toLowerCase()] || EL[(+h)-1] || EL.find(x=>norm(x.n)===norm(h));
  if(e && $('tov') && $('tov').classList.contains('open') && window.fecharFerramentas) fecharFerramentas();
  if(e && atual!==e) abrir(e.Z,true);
}
window.addEventListener('hashchange',rotear);
if(store.get('prop')) $('cor').value=store.get('prop');
setTema(document.documentElement.classList.contains('light'));
setModo(['cat','trend','temp','stable','origin'].includes(store.get('modo'))?store.get('modo'):'cat');
if(store.get('cb')==='1') setCB(true);
rotear();
ajustarTabela(); setTimeout(ajustarTabela,300); if(document.fonts) document.fonts.ready.then(ajustarTabela);

// ---------- offline (PWA) ----------
if('serviceWorker' in navigator && location.protocol==='https:') navigator.serviceWorker.register('sw.js').catch(()=>{});
