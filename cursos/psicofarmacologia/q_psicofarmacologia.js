// =========================================================================
// cursos/psicofarmacologia/q_psicofarmacologia.js
// Banco de Questões Comentadas (Quizzes de Módulo e Simulado Global)
// =========================================================================

window.QUESTIONS_DB = [
  // ===================== MÓDULO 1 =====================
  {
    id: 1,
    modulo: "Módulo 1: Sistema Nervoso Central, Sinapse e Neurotransmissão",
    nivel: "Fácil",
    enunciado: "Anatomicamente, quais estruturas compõem o Sistema Nervoso Central (SNC)?",
    opcoes: [
      "Nervos cranianos e gânglios periféricos.",
      "Encéfalo (cérebro, cerebelo e tronco encefálico) e medula espinal.",
      "Sistema nervoso simpático e parassimpático exclusivamente.",
      "Apenas o córtex pré-frontal e o hipocampo."
    ],
    correta: 1,
    explicacao: "Correta: O SNC é formado pelo encéfalo e pela medula espinal, protegidos pelas meninges, líquor, crânio e coluna vertebral."
  },
  {
    id: 2,
    modulo: "Módulo 1: Sistema Nervoso Central, Sinapse e Neurotransmissão",
    nivel: "Fácil",
    enunciado: "Na neurotransmissão química, qual evento intracelular no terminal pré-sináptico atua como gatilho imediato para a fusão das vesículas sinápticas e liberação do neurotransmissor na fenda?",
    opcoes: [
      "A entrada de íons cálcio (Ca²⁺) no terminal axônico após a chegada do potencial de ação.",
      "A saída de glicose da membrana pós-sináptica.",
      "A destruição completa da bainha de mielina.",
      "O fechamento total dos receptores de membrana."
    ],
    correta: 0,
    explicacao: "Correta: A despolarização do terminal pré-sináptico abre canais de cálcio dependentes de voltagem; o influxo de Ca²⁺ desencadeia a exocitose das vesículas na fenda sináptica."
  },
  {
    id: 3,
    modulo: "Módulo 1: Sistema Nervoso Central, Sinapse e Neurotransmissão",
    nivel: "Médio",
    enunciado: "Qual alternativa diferencia corretamente os receptores pós-sinápticos IONOTRÓPICOS dos receptores METABOTRÓPICOS?",
    opcoes: [
      "Ionotrópicos são lentos e usam proteína G; metabotrópicos são canais iônicos diretos e instantâneos.",
      "Ionotrópicos são canais iônicos acoplados diretamente ao receptor (resposta rápida); metabotrópicos atuam via proteína G e segundos mensageiros (resposta mais lenta e modulatória).",
      "Metabotrópicos existem apenas fora do sistema nervoso.",
      "Ionotrópicos nunca participam de sinapses químicas."
    ],
    correta: 1,
    explicacao: "Correta: Receptores ionotrópicos (ex.: GABA-A, NMDA) abrem canais iônicos diretamente em milissegundos, enquanto metabotrópicos (ex.: D2, 5-HT2A) ativam cascatas bioquímicas via proteína G."
  },
  {
    id: 4,
    modulo: "Módulo 1: Sistema Nervoso Central, Sinapse e Neurotransmissão",
    nivel: "Médio",
    enunciado: "Como o sinal de um neurotransmissor liberado na fenda sináptica é encerrado (inativado) fisiologicamente?",
    opcoes: [
      "Apenas pelo congelamento da fenda sináptica.",
      "Principalmente por recaptação pré-sináptica (via proteínas transportadoras), degradação enzimática ou difusão para fora da fenda.",
      "Pela destruição definitiva do neurônio pós-sináptico.",
      "O sinal nunca é encerrado após a liberação."
    ],
    correta: 1,
    explicacao: "Correta: Recaptação pré-sináptica (alvo de antidepressivos como ISRS e da cocaína) e degradação enzimática (ex.: MAO, acetilcolinesterase) são os principais mecanismos de término da transmissão sináptica."
  },
  {
    id: 5,
    modulo: "Módulo 1: Sistema Nervoso Central, Sinapse e Neurotransmissão",
    nivel: "Médio",
    enunciado: "Para que um psicofármaco administrado por via oral atinja seu alvo no cérebro, ele precisa atravessar a Barreira Hematoencefálica (BHE). Qual característica físico-química é fundamental para essa passagem?",
    opcoes: [
      "Ser uma molécula gigante e totalmente insolúvel em lipídios.",
      "Apresentar alta lipossolubilidade (afinidade por lipídios) e baixo peso molecular.",
      "Ser eliminada pelos rins antes de entrar no sangue.",
      "Não sofrer absorção gastrointestinal."
    ],
    correta: 1,
    explicacao: "Correta: A BHE é seletiva e lipofílica, exigindo que psicofármacos sejam lipossolúveis para penetrar no SNC."
  },
  {
    id: 6,
    modulo: "Módulo 1: Sistema Nervoso Central, Sinapse e Neurotransmissão",
    nivel: "Difícil",
    enunciado: "Na Farmacocinética dos psicofármacos, qual é a principal relevância clínica do sistema enzimático hepático Citocromo P450 (CYP450)?",
    opcoes: [
      "Ele produz serotonina diretamente nos núcleos da rafe.",
      "Ele é responsável pela biotransformação (metabolismo) da maioria dos psicofármacos no fígado, sendo o principal sítio de interações medicamentosas (inibição ou indução enzimática).",
      "Ele forma a bainha de mielina nos axônios do tronco encefálico.",
      "Ele atua exclusivamente como receptor pós-sináptico de dopamina."
    ],
    correta: 1,
    explicacao: "Correta: Muitos psicofármacos inibem ou induzem enzimas do CYP450, podendo elevar níveis tóxicos ou reduzir a eficácia de outros medicamentos usados simultaneamente."
  },

  // ===================== MÓDULO 2 =====================
  {
    id: 7,
    modulo: "Módulo 2: Agonistas, Antagonistas e Neurotransmissores do SNC",
    nivel: "Fácil",
    enunciado: "Na Farmacodinâmica, qual alternativa define corretamente um AGONISTA e um ANTAGONISTA?",
    opcoes: [
      "Agonista bloqueia o receptor sem ativá-lo; Antagonista gera resposta biológica máxima.",
      "Agonista possui afinidade e atividade intrínseca (ativa o receptor); Antagonista possui afinidade pelo receptor, mas atividade intrínseca zero (bloqueia a ação do agonista/neurotransmissor).",
      "Ambos destroem permanentemente o receptor celular.",
      "Antagonistas não possuem afinidade nenhuma pelos receptores."
    ],
    correta: 1,
    explicacao: "Correta: Tanto agonistas quanto antagonistas se ligam ao receptor (têm afinidade), mas apenas o agonista possui atividade intrínseca para ativá-lo."
  },
  {
    id: 8,
    modulo: "Módulo 2: Agonistas, Antagonistas e Neurotransmissores do SNC",
    nivel: "Médio",
    enunciado: "Como atua um AGONISTA PARCIAL (como o aripiprazol nos receptores D2) na modulação de um sistema de neurotransmissão?",
    opcoes: [
      "Produz sempre efeito oposto ao do neurotransmissor natural (agonismo inverso).",
      "Liga-se ao receptor gerando resposta biológica submáxima; assim, estimula quando há déficit do neurotransmissor e reduz o excesso quando há hiperatividade do agonista pleno.",
      "Não se liga a nenhum receptor específico.",
      "Bloqueia irreversivelmente todos os canais de sódio do corpo."
    ],
    correta: 1,
    explicacao: "Correta: Por ter atividade intrínseca intermediária, o agonista parcial funciona como um 'estabilizador' do sistema receptor."
  },
  {
    id: 9,
    modulo: "Módulo 2: Agonistas, Antagonistas e Neurotransmissores do SNC",
    nivel: "Fácil",
    enunciado: "Quais são, respectivamente, o principal neurotransmissor INIBITÓRIO e o principal neurotransmissor EXCITATÓRIO do Sistema Nervoso Central?",
    opcoes: [
      "Dopamina e Serotonina.",
      "GABA (Ácido Gama-Aminobutírico) e Glutamato.",
      "Acetilcolina e Noradrenalina.",
      "Adrenalina e Histamina."
    ],
    correta: 1,
    explicacao: "Correta: O GABA promove inibição neuronal (influxo de cloreto) e o Glutamato promove excitação neuronal e plasticidade sináptica (via receptores NMDA/AMPA)."
  },
  {
    id: 10,
    modulo: "Módulo 2: Agonistas, Antagonistas e Neurotransmissores do SNC",
    nivel: "Médio",
    enunciado: "Assinale a alternativa que associa corretamente os neurotransmissores monoaminérgicos aos seus respectivos núcleos principais de origem no tronco encefálico e funções:",
    opcoes: [
      "Serotonina: núcleos da rafe (humor, ansiedade, sono, impulsividade); Noradrenalina: locus coeruleus (alerta, vigília, estresse); Dopamina: ATV/substância negra (recompensa, motivação, motricidade).",
      "Dopamina: núcleos da rafe (apenas sono); Serotonina: medula espinal (apenas contração muscular).",
      "Noradrenalina: hipocampo (apenas visão); GABA: cerebelo (principal excitatório).",
      "Acetilcolina: único neurotransmissor presente no sistema límbico."
    ],
    correta: 0,
    explicacao: "Correta: Núcleos da rafe (5-HT), locus coeruleus (NA) e substância negra/ATV (DA) são os grandes centros produtores das monoaminas no tronco encefálico."
  },
  {
    id: 11,
    modulo: "Módulo 2: Agonistas, Antagonistas e Neurotransmissores do SNC",
    nivel: "Médio",
    enunciado: "Qual neurotransmissor desempenha papel central na memória e na atenção no SNC — sofrendo degeneração marcante na Doença de Alzheimer — e cujo bloqueio por certos psicofármacos provoca boca seca, visão turva e constipação?",
    opcoes: [
      "Glutamato.",
      "Acetilcolina (ACh).",
      "GABA.",
      "Dopamina."
    ],
    correta: 1,
    explicacao: "Correta: A acetilcolina atua em receptores muscarínicos e nicotínicos; seu bloqueio gera a clássica síndrome de efeitos adversos anticolinérgicos."
  },
  {
    id: 12,
    modulo: "Módulo 2: Agonistas, Antagonistas e Neurotransmissores do SNC",
    nivel: "Difícil",
    enunciado: "Na Farmacodinâmica, o que diferencia um MODULADOR ALOSTÉRICO POSITIVO de um agonista pleno direto?",
    opcoes: [
      "O modulador alostérico positivo liga-se a um sítio secundário (alostérico) do receptor e potencializa a resposta ao neurotransmissor endógeno, dependendo da presença deste para agir.",
      "O modulador alostérico positivo destrói o sítio principal de ligação do neurotransmissor.",
      "O agonista pleno não consegue ativar o receptor sozinho.",
      "Não existe nenhuma diferença funcional entre os dois."
    ],
    correta: 0,
    explicacao: "Correta: Essa dependência do neurotransmissor endógeno explica por que moduladores alostéricos (como os benzodiazepínicos no GABA-A) possuem efeito teto e maior segurança clínica."
  },

  // ===================== MÓDULO 3 =====================
  {
    id: 13,
    modulo: "Módulo 3: Antidepressivos e Teorias da Depressão",
    nivel: "Fácil",
    enunciado: "Sobre as Teorias da Depressão, o que propõe a Teoria Monoaminérgica Clássica e qual foi sua principal complementação contemporânea?",
    opcoes: [
      "A teoria clássica atribuía a depressão ao excesso de GABA; hoje atribui-se apenas à falta de água.",
      "A teoria clássica relacionava a depressão à deficiência funcional de monoaminas (serotonina, noradrenalina e dopamina); hoje é complementada pelas teorias de regulação de receptores, eixo HPA e neuroplasticidade (BDNF).",
      "A teoria clássica descartava completamente o papel do cérebro na depressão.",
      "Ambas afirmam que os antidepressivos curam a depressão em 24 horas."
    ],
    correta: 1,
    explicacao: "Correta: A hipótese monoaminérgica foi o ponto de partida histórico, hoje integrada à regulação de receptores (down-regulation) e à neuroplasticidade mediada por BDNF."
  },
  {
    id: 14,
    modulo: "Módulo 3: Antidepressivos e Teorias da Depressão",
    nivel: "Fácil",
    enunciado: "Qual é o principal mecanismo de ação dos antidepressivos ISRS (como fluoxetina, sertralina e escitalopram)?",
    opcoes: [
      "Bloqueio dos receptores dopaminérgicos D2 na via nigroestriatal.",
      "Inibição seletiva da recaptação de serotonina (bloqueio do transportador SERT), aumentando a disponibilidade de serotonina na fenda sináptica.",
      "Inibição irreversível da enzima acetilcolinesterase.",
      "Modulação alostérica direta do receptor GABA-A."
    ],
    correta: 1,
    explicacao: "Correta: Os ISRS bloqueiam seletivamente o SERT, elevando a disponibilidade sináptica de 5-HT com menos efeitos adversos cardíacos e anticolinérgicos do que os tricíclicos."
  },
  {
    id: 15,
    modulo: "Módulo 3: Antidepressivos e Teorias da Depressão",
    nivel: "Médio",
    enunciado: "Por que os antidepressivos costumam apresentar um período de latência de 2 a 4 semanas para a melhora clínica consistente, embora elevem os neurotransmissores na fenda em poucas horas?",
    opcoes: [
      "Porque o medicamento leva 3 semanas para ser absorvido pelo estômago.",
      "Porque o efeito terapêutico pleno depende de adaptações celulares mais lentas, como dessensibilização/regulação de receptores, expressão gênica de neurotrofinas (BDNF) e neuroplasticidade sináptica.",
      "Porque os antidepressivos só funcionam depois que o paciente para de tomar.",
      "Porque o fígado bloqueia o medicamento durante o primeiro mês."
    ],
    correta: 1,
    explicacao: "Correta: O aumento agudo na fenda é apenas o gatilho inicial; a remodelação de receptores e a restauração da plasticidade sináptica via BDNF levam semanas."
  },
  {
    id: 16,
    modulo: "Módulo 3: Antidepressivos e Teorias da Depressão",
    nivel: "Médio",
    enunciado: "Qual classe de antidepressivos exige restrição dietética de alimentos ricos em TIRAMINA (como queijos curados, vinhos tintos e embutidos) para evitar crise hipertensiva grave ('efeito do queijo')?",
    opcoes: [
      "ISRS (ex.: sertralina).",
      "IMAOs clássicos irreversíveis (ex.: tranilcipromina).",
      "IRSN (ex.: venlafaxina).",
      "Antidepressivos atípicos (ex.: bupropiona)."
    ],
    correta: 1,
    explicacao: "Correta: Ao inibir a MAO intestinal e hepática, os IMAOs clássicos impedem a degradação da tiramina alimentar, que desloca noradrenalina e pode causar elevação perigosa da pressão arterial."
  },
  {
    id: 17,
    modulo: "Módulo 3: Antidepressivos e Teorias da Depressão",
    nivel: "Médio",
    enunciado: "Por que os Antidepressivos Tricíclicos (como amitriptilina e imipramina) deixaram de ser a primeira escolha em pacientes com depressão e alto risco suicida?",
    opcoes: [
      "Porque não têm eficácia comprovada na depressão.",
      "Porque apresentam estreita margem de segurança com grave risco de cardiotoxicidade (arritmias fatais) em superdosagem, além de intensos efeitos anticolinérgicos e sedativos.",
      "Porque causam euforia maníaca instantânea em 100% dos pacientes.",
      "Porque não atravessam a barreira hematoencefálica."
    ],
    correta: 1,
    explicacao: "Correta: Os ADTs bloqueiam canais de sódio cardíacos e múltiplos receptores (H1, M1, alfa-1), tornando a superdosagem altamente letal em comparação aos ISRS."
  },
  {
    id: 18,
    modulo: "Módulo 3: Antidepressivos e Teorias da Depressão",
    nivel: "Difícil",
    enunciado: "Assinale a alternativa que associa corretamente os antidepressivos atípicos/duais ao seu respectivo mecanismo de ação predominante:",
    opcoes: [
      "Venlafaxina e duloxetina (IRSN): inibem recaptação de serotonina e noradrenalina; Bupropiona (IRDN): inibe recaptação de dopamina e noradrenalina.",
      "Bupropiona: inibidor seletivo de serotonina com forte sedação.",
      "Mirtazapina: inibidor irreversível da enzima MAO.",
      "Fluoxetina: antagonista dopaminérgico D2."
    ],
    correta: 0,
    explicacao: "Correta: IRSN atuam sobre 5-HT e NA; bupropiona atua sobre DA e NA (sem causar disfunção sexual); mirtazapina atua por antagonismo alfa-2 e 5-HT2/5-HT3."
  },

  // ===================== MÓDULO 4 =====================
  {
    id: 19,
    modulo: "Módulo 4: Benzodiazepínicos: Conceito, Mecanismo e Uso Racional",
    nivel: "Fácil",
    enunciado: "Qual é o principal mecanismo de ação dos Benzodiazepínicos (como diazepam, clonazepam e alprazolam) no Sistema Nervoso Central?",
    opcoes: [
      "Bloqueiam a recaptação de serotonina nos núcleos da rafe.",
      "Atuam como moduladores alostéricos positivos no receptor GABA-A, aumentando a frequência de abertura do canal de cloreto (Cl⁻) e hiperpolarizando o neurônio.",
      "Ativam diretamente receptores de glutamato NMDA.",
      "Inibem a degradação de dopamina pela enzima MAO."
    ],
    correta: 1,
    explicacao: "Correta: Os benzodiazepínicos ligam-se ao sítio alostérico do receptor GABA-A, potencializando a ação inibitória do GABA endógeno pelo aumento da frequência de abertura do canal de Cl⁻."
  },
  {
    id: 20,
    modulo: "Módulo 4: Benzodiazepínicos: Conceito, Mecanismo e Uso Racional",
    nivel: "Fácil",
    enunciado: "Além do efeito ansiolítico, quais outras propriedades farmacológicas clássicas os benzodiazepínicos apresentam?",
    opcoes: [
      "Ação antipsicótica potente e aumento do apetite.",
      "Ação hipnótica/sedativa, anticonvulsivante, relaxante muscular e amnésia anterógrada transitória.",
      "Estimulação cardíaca intensa e aumento da vigília.",
      "Ação alucinógena sobre receptores 5-HT2A."
    ],
    correta: 1,
    explicacao: "Correta: A potencialização global do sistema GABAérgico explica as 5 ações clássicas dos BZDs (ansiolítica, hipnótica, anticonvulsivante, miorrelaxante e amnésica)."
  },
  {
    id: 21,
    modulo: "Módulo 4: Benzodiazepínicos: Conceito, Mecanismo e Uso Racional",
    nivel: "Médio",
    enunciado: "Em casos de intoxicação aguda grave por superdosagem de benzodiazepínicos, qual fármaco atua como antídoto específico (antagonista competitivo do sítio benzodiazepínico no receptor GABA-A)?",
    opcoes: [
      "Naloxona.",
      "Flumazenil.",
      "Haloperidol.",
      "Fluoxetina."
    ],
    correta: 1,
    explicacao: "Correta: O flumazenil reverte especificamente os efeitos dos benzodiazepínicos no receptor GABA-A (enquanto a naloxona é o antídoto para opioides)."
  },
  {
    id: 22,
    modulo: "Módulo 4: Benzodiazepínicos: Conceito, Mecanismo e Uso Racional",
    nivel: "Médio",
    enunciado: "Por que os benzodiazepínicos são recomendados preferencialmente para uso de curto prazo (2 a 4 semanas) em transtornos de ansiedade, e não como tratamento contínuo por anos?",
    opcoes: [
      "Porque não fazem nenhum efeito na ansiedade aguda.",
      "Pelo risco elevado de desenvolvimento de tolerância, dependência física, síndrome de abstinência na retirada, prejuízo cognitivo/memória e risco de quedas em idosos.",
      "Porque provocam sintomas extrapiramidais severos como o haloperidol.",
      "Porque causam crise hipertensiva com queijo."
    ],
    correta: 1,
    explicacao: "Correta: O uso crônico de BZDs gera tolerância e dependência, além de prejudicar a consolidação da memória e aumentar quedas/delirium em idosos; o manejo de longo prazo da ansiedade baseia-se em ISRS/IRSN e psicoterapia."
  },
  {
    id: 23,
    modulo: "Módulo 4: Benzodiazepínicos: Conceito, Mecanismo e Uso Racional",
    nivel: "Médio",
    enunciado: "Qual risco grave ocorre quando um paciente combina benzodiazepínicos com bebidas alcoólicas ou analgésicos opioides?",
    opcoes: [
      "Anulação completa do efeito dos medicamentos.",
      "Sinergismo depressor no SNC com risco elevado de sedação profunda, coma e depressão respiratória potencialmente fatal.",
      "Crise maníaca e euforia sem sono.",
      "Melhora imediata da memória de trabalho."
    ],
    correta: 1,
    explicacao: "Correta: Álcool, benzodiazepínicos e opioides são depressores do SNC; sua combinação potencializa perigosamente a inibição dos centros respiratórios no tronco encefálico."
  },
  {
    id: 24,
    modulo: "Módulo 4: Benzodiazepínicos: Conceito, Mecanismo e Uso Racional",
    nivel: "Difícil",
    enunciado: "Um paciente que utiliza alprazolam (benzodiazepínico de meia-vida intermediária) diariamente há 3 anos suspende o medicamento de forma abrupta. Qual complicação clínica pode ocorrer nos dias seguintes?",
    opcoes: [
      "Nenhuma, pois benzodiazepínicos não causam síndrome de abstinência.",
      "Síndrome de abstinência caracterizada por ansiedade e insônia rebote intensas, tremores, sudorese, taquicardia e risco de crises convulsivas.",
      "Agranulocitose imediata.",
      "Melhora definitiva da ansiedade sem sintomas."
    ],
    correta: 1,
    explicacao: "Correta: A suspensão súbita de BZDs após uso prolongado provoca hiperexcitabilidade do SNC com sintomas rebote e risco convulsivo; a retirada deve ser sempre lenta e supervisionada."
  },

  // ===================== MÓDULO 5 =====================
  {
    id: 25,
    modulo: "Módulo 5: Antipsicóticos: Conceito, Vias Dopaminérgicas e Mecanismos",
    nivel: "Fácil",
    enunciado: "De acordo com a Hipótese Dopaminérgica da Esquizofrenia, em qual via dopaminérgica o bloqueio dos receptores D2 pelos antipsicóticos produz o efeito terapêutico de redução de delírios e alucinações (sintomas positivos)?",
    opcoes: [
      "Via nigroestriatal.",
      "Via mesolímbica.",
      "Via tuberoinfundibular.",
      "Via espinal motora."
    ],
    correta: 1,
    explicacao: "Correta: A hiperatividade dopaminérgica na via mesolímbica gera os sintomas positivos; o bloqueio D2 nessa via promove o efeito antipsicótico."
  },
  {
    id: 26,
    modulo: "Módulo 5: Antipsicóticos: Conceito, Vias Dopaminérgicas e Mecanismos",
    nivel: "Médio",
    enunciado: "Um paciente em uso de haloperidol (antipsicótico típico de alta potência) desenvolve rigidez muscular, tremores de repouso, acatisia e contrações musculares involuntárias (Sintomas Extrapiramidais — SEP). Esse efeito adverso decorre do bloqueio intenso de receptores D2 em qual via?",
    opcoes: [
      "Via nigroestriatal.",
      "Via tuberoinfundibular.",
      "Via mesolímbica.",
      "Via visual occipital."
    ],
    correta: 0,
    explicacao: "Correta: A via nigroestriatal regula o controle motor fino; o bloqueio D2 acima de ~80% nessa via desencadeia os Sintomas Extrapiramidais (SEP) e, cronicamente, risco de discinesia tardia."
  },
  {
    id: 27,
    modulo: "Módulo 5: Antipsicóticos: Conceito, Vias Dopaminérgicas e Mecanismos",
    nivel: "Médio",
    enunciado: "O bloqueio dos receptores dopaminérgicos D2 na via TUBEROINFUNDIBULAR por antipsicóticos provoca qual alteração endócrina característica?",
    opcoes: [
      "Queda drástica da insulina pancreática.",
      "Hiperprolactinemia (elevação da prolactina, podendo causar galactorreia, amenorreia, ginecomastia e disfunção sexual).",
      "Aumento imediato da adrenalina urinária.",
      "Bloqueio da tireoide com hipertireoidismo agudo."
    ],
    correta: 1,
    explicacao: "Correta: A dopamina na via tuberoinfundibular inibe fisiologicamente a secreção de prolactina pela hipófise; bloqueá-la remove esse freio e eleva a prolactina."
  },
  {
    id: 28,
    modulo: "Módulo 5: Antipsicóticos: Conceito, Vias Dopaminérgicas e Mecanismos",
    nivel: "Médio",
    enunciado: "Qual mecanismo farmacológico explica por que a maioria dos Antipsicóticos Atípicos (2ª geração, como olanzapina, quetiapina e risperidona) apresenta menor risco de Sintomas Extrapiramidais em comparação aos típicos?",
    opcoes: [
      "Eles não atuam em nenhum receptor de dopamina.",
      "Combinam o antagonismo dopaminérgico D2 com o antagonismo de receptores serotoninérgicos 5-HT2A, o que facilita certa liberação compensatória de dopamina na via nigroestriatal.",
      "Atuam exclusivamente aumentando o GABA no cerebelo.",
      "Inibem a enzima monoaminoxidase."
    ],
    correta: 1,
    explicacao: "Correta: O antagonismo 5-HT2A/D2 caracteriza a maioria dos atípicos, protegendo a via nigroestriatal (menos SEP) e a mesocortical (melhor tolerabilidade sobre sintomas negativos)."
  },
  {
    id: 29,
    modulo: "Módulo 5: Antipsicóticos: Conceito, Vias Dopaminérgicas e Mecanismos",
    nivel: "Fácil",
    enunciado: "Enquanto os antipsicóticos típicos de alta potência têm maior risco de efeitos motores (SEP), qual é o principal perfil de efeitos adversos exigindo monitoramento rigoroso com atípicos como OLANZAPINA e CLOZAPINA?",
    opcoes: [
      "Síndrome metabólica (ganho de peso acentuado, dislipidemia e risco de diabetes tipo 2).",
      "Crise hipertensiva por ingestão de queijo.",
      "Perda severa de peso e anorexia.",
      "Insônia refratária e agitação extrema."
    ],
    correta: 0,
    explicacao: "Correta: Olanzapina e clozapina possuem forte afinidade por receptores H1 e 5-HT2C, levando a aumento do apetite, ganho de peso e alterações metabólicas que exigem acompanhamento clínico."
  },
  {
    id: 30,
    modulo: "Módulo 5: Antipsicóticos: Conceito, Vias Dopaminérgicas e Mecanismos",
    nivel: "Difícil",
    enunciado: "Sobre a CLOZAPINA, antipsicótico atípico considerado padrão-ouro para a Esquizofrenia Refratária, qual cuidado laboratorial é obrigatório devido ao seu principal risco hematológico?",
    opcoes: [
      "Realização periódica de hemogramas para monitorar a contagem de leucócitos/neutrófilos devido ao risco de agranulocitose.",
      "Exame diário de visão de cores.",
      "Dieta sem tiramina para evitar efeito do queijo.",
      "Nenhum exame laboratorial é necessário."
    ],
    correta: 0,
    explicacao: "Correta: A clozapina é o antipsicótico de maior eficácia na esquizofrenia resistente, mas pode causar agranulocitose potencialmente fatal, exigindo monitoramento hematológico rigoroso."
  },

  // ===================== MÓDULO 6 =====================
  {
    id: 31,
    modulo: "Módulo 6: Drogas Psicotrópicas, Via Mesolímbica e Classificações",
    nivel: "Fácil",
    enunciado: "Na classificação farmacológica clássica de Chaloult (também grafado Chaillout) segundo o efeito predominante sobre o SNC, como são divididas as drogas psicotrópicas?",
    opcoes: [
      "Apenas em lícitas e ilícitas.",
      "Depressoras do SNC (psicolépticos), Estimulantes do SNC (psicoanalépticos) e Perturbadoras/Alucinógenas do SNC (psicodislépticos).",
      "Antidepressivos, antibióticos e analgésicos.",
      "Apenas em naturais e artificiais."
    ],
    correta: 1,
    explicacao: "Correta: As substâncias psicoativas classificam-se em depressoras (lentificam o SNC), estimulantes (aceleram o SNC) e perturbadoras (alteram qualitativamente a percepção/consciência)."
  },
  {
    id: 32,
    modulo: "Módulo 6: Drogas Psicotrópicas, Via Mesolímbica e Classificações",
    nivel: "Fácil",
    enunciado: "Assinale a alternativa que apresenta APENAS exemplos de drogas DEPRESSORAS do Sistema Nervoso Central:",
    opcoes: [
      "Cocaína, anfetamina, cafeína e nicotina.",
      "Álcool, benzodiazepínicos, barbitúricos, opioides (heroína/morfina) e inalantes/solventes.",
      "LSD, psilocibina, maconha e crack.",
      "Metilfenidato, ecstasy e DMT."
    ],
    correta: 1,
    explicacao: "Correta: Álcool, BZDs, barbitúricos, opioides e solventes deprimem a atividade do SNC; cocaína/anfetamina/nicotina/cafeína são estimulantes; LSD/psilocibina/maconha são perturbadoras."
  },
  {
    id: 33,
    modulo: "Módulo 6: Drogas Psicotrópicas, Via Mesolímbica e Classificações",
    nivel: "Médio",
    enunciado: "Sobre as drogas ESTIMULANTES do SNC (como cocaína, crack, anfetaminas, nicotina e cafeína), assinale a alternativa correta:",
    opcoes: [
      "O álcool é o principal representante dos estimulantes porque deixa a pessoa falante em festas.",
      "Cocaína e crack aumentam intensamente a dopamina sináptica (bloqueando sua recaptação), sendo que o crack, por ser fumado, chega em segundos ao cérebro gerando pico curto e fissura intensa.",
      "A nicotina não causa dependência física por ser uma substância lícita.",
      "Estimulantes reduzem a frequência cardíaca e provocam sono profundo imediato."
    ],
    correta: 1,
    explicacao: "Correta: A via pulmonar do crack produz absorção ultrarrápida e queda abrupta, explicando seu elevado potencial de fissura e compulsão; o álcool é depressor, não estimulante."
  },
  {
    id: 34,
    modulo: "Módulo 6: Drogas Psicotrópicas, Via Mesolímbica e Classificações",
    nivel: "Médio",
    enunciado: "Em relação às drogas PERTURBADORAS (alucinógenas) do SNC, assinale a alternativa que relaciona corretamente as substâncias aos seus mecanismos predominantes:",
    opcoes: [
      "Maconha (THC) atua em receptores endocanabinoides CB1; alucinógenos clássicos (LSD, psilocibina, DMT) atuam principalmente como agonistas serotoninérgicos 5-HT2A.",
      "LSD e psilocibina atuam bloqueando receptores opioides mu.",
      "A maconha é classificada exclusivamente como estimulante puro.",
      "Drogas perturbadoras não alteram a sensopercepção nem a noção de tempo."
    ],
    correta: 0,
    explicacao: "Correta: THC liga-se aos receptores CB1 (sistema endocanabinoide), enquanto LSD, psilocibina e DMT atuam como agonistas 5-HT2A produzindo alterações qualitativas da percepção."
  },
  {
    id: 35,
    modulo: "Módulo 6: Drogas Psicotrópicas, Via Mesolímbica e Classificações",
    nivel: "Médio",
    enunciado: "Qual foi a principal mudança estrutural trazida pelo DSM-5 em comparação à CID-10 (F10–F19) e ao DSM-IV na classificação dos transtornos relacionados ao uso de substâncias?",
    opcoes: [
      "O DSM-5 proibiu o diagnóstico de transtorno por uso de álcool.",
      "Enquanto a CID-10 separa 'Uso Nocivo' e 'Síndrome de Dependência' em categorias distintas, o DSM-5 unifica abuso e dependência em um espectro contínuo chamado 'Transtorno por Uso de Substância' (com 11 critérios, incluindo a fissura/craving).",
      "O DSM-5 passou a exigir problemas policiais/legais como único critério obrigatório.",
      "Não houve nenhuma mudança entre a CID-10 e o DSM-5."
    ],
    correta: 1,
    explicacao: "Correta: O DSM-5 adotou uma abordagem dimensional única (Transtorno por Uso de Substância), incluiu o critério de fissura (craving) e removeu o critério de problemas legais."
  },
  {
    id: 36,
    modulo: "Módulo 6: Drogas Psicotrópicas, Via Mesolímbica e Classificações",
    nivel: "Difícil",
    enunciado: "No DSM-5 / DSM-5-TR, como é classificada a gravidade do Transtorno por Uso de Substância (Leve, Moderado ou Grave) conforme o número de critérios preenchidos em um período de 12 meses?",
    opcoes: [
      "Leve: 1 critério; Moderado: 2 critérios; Grave: 3 critérios.",
      "Leve: 2 a 3 critérios; Moderado: 4 a 5 critérios; Grave: 6 ou mais critérios.",
      "Leve: 5 critérios; Moderado: 8 critérios; Grave: todos os 11 critérios obrigatoriamente.",
      "A gravidade depende exclusivamente da substância ser lícita ou ilícita."
    ],
    correta: 1,
    explicacao: "Correta: No DSM-5, preencher 2–3 critérios em 12 meses classifica o TUS como Leve; 4–5 critérios como Moderado; e 6 ou mais critérios como Grave."
  },

  // ===================== QUESTÕES COMPLEMENTARES (ROTEIRO 2) =====================
  {
    id: 37,
    modulo: "Módulo 4: Benzodiazepínicos: Conceito, Mecanismo e Uso Racional",
    nivel: "Médio",
    enunciado: "Em relação ao contexto clínico de indicação dos benzodiazepínicos no manejo da ansiedade (Elisabetsky et al., 2021), assinale a alternativa correta:",
    opcoes: [
      "Devem ser usados continuamente por toda a vida para eliminar qualquer forma de ansiedade cotidiana fisiológica.",
      "São indicados em contextos delimitados — como alívio rápido de crises agudas/ataques de pânico, ansiedade situacional intensa ou terapia-ponte de curto prazo (2 a 4 semanas) enquanto antidepressivos ISRS/IRSN iniciam seu efeito.",
      "Substituem completamente a psicoterapia e os ISRS no tratamento crônico do Transtorno de Ansiedade Generalizada.",
      "Demoram de 4 a 6 semanas para produzir qualquer alívio ansioso."
    ],
    correta: 1,
    explicacao: "Correta: Pelo início rápido de ação e pelo risco de tolerância/dependência no uso prolongado, os BZDs têm indicação preferencial em crises agudas ou como ponte temporária até a resposta dos antidepressivos de primeira linha."
  },
  {
    id: 38,
    modulo: "Módulo 4: Benzodiazepínicos: Conceito, Mecanismo e Uso Racional",
    nivel: "Médio",
    enunciado: "Dentre os principais representantes dos benzodiazepínicos (como diazepam, clonazepam, alprazolam, lorazepam, bromazepam e midazolam), qual conjunto descreve corretamente seus efeitos colaterais motores e cognitivos mais relevantes?",
    opcoes: [
      "Galactorreia, parkinsonismo rígido, discinesia tardia e aumento de prolactina.",
      "Crise hipertensiva alimentar por tiramina e perda severa de apetite.",
      "Sedação/sonolência diurna, lentificação psicomotora, ataxia (incoordenação motora), fala arrastada (disartria), amnésia anterógrada, quedas em idosos e eventual reação paradoxal.",
      "Alucinações visuais coloridas, sinestesia e midríase extrema."
    ],
    correta: 2,
    explicacao: "Correta: Como potencializam difusamente o sistema inibitório GABAérgico no SNC, os benzodiazepínicos produzem sedação, ataxia, disartria, prejuízo de memória recente (amnésia anterógrada) e risco elevado de quedas e delirium em idosos."
  },
  {
    id: 39,
    modulo: "Módulo 5: Antipsicóticos: Conceito, Vias Dopaminérgicas e Mecanismos",
    nivel: "Médio",
    enunciado: "Os antipsicóticos típicos (especialmente os de baixa potência, como a clorpromazina) produzem efeitos colaterais importantes mediados por OUTROS neurotransmissores além da dopamina. Assinale a associação correta entre receptor bloqueado e efeito adverso:",
    opcoes: [
      "Bloqueio M1: hipotensão ortostática; Bloqueio H1: boca seca; Bloqueio Alfa-1: apenas alucinações.",
      "Bloqueio Muscarínico M1 (acetilcolina): boca seca, visão turva, constipação e retenção urinária; Bloqueio Histamínico H1: sedação e ganho de peso; Bloqueio Alfa-1 adrenérgico: hipotensão postural/tontura.",
      "Bloqueio GABA-A: parkinsonismo; Bloqueio NMDA: galactorreia.",
      "Os antipsicóticos típicos são totalmente seletivos para D2 e não afetam outros sistemas de neurotransmissores."
    ],
    correta: 1,
    explicacao: "Correta: O perfil farmacológico 'sujo' (pouco seletivo) dos típicos de baixa potência bloqueia M1 (efeitos anticolinérgicos), H1 (sedação/ganho de peso) e alfa-1 adrenérgico (hipotensão ortostática e risco de síncope)."
  },
  {
    id: 40,
    modulo: "Módulo 5: Antipsicóticos: Conceito, Vias Dopaminérgicas e Mecanismos",
    nivel: "Difícil",
    enunciado: "Quanto aos efeitos colaterais estritamente DOPAMINÉRGICOS dos antipsicóticos típicos, assinale a correlação correta entre a via cerebral bloqueada e o efeito adverso resultante:",
    opcoes: [
      "Via nigroestriatal: Sintomas Extrapiramidais (distonia, acatisia, parkinsonismo, discinesia tardia); Via tuberoinfundibular: hiperprolactinemia; Via mesocortical: piora de sintomas negativos e cognitivos.",
      "Via mesolímbica: hiperprolactinemia; Via tuberoinfundibular: parkinsonismo; Via nigroestriatal: melhora de delírios.",
      "Via mesocortical: redução completa da prolactina; Via nigroestriatal: melhora da coordenação motora.",
      "Apenas a via mesolímbica possui receptores D2 sensíveis a antipsicóticos típicos."
    ],
    correta: 0,
    explicacao: "Correta: O bloqueio D2 na via mesolímbica é terapêutico, mas o bloqueio simultâneo nas outras três vias dopaminérgicas gera SEP (nigroestriatal), hiperprolactinemia (tuberoinfundibular) e síndrome deficitária secundária/piora de sintomas negativos (mesocortical)."
  },
  {
    id: 41,
    modulo: "Módulo 5: Antipsicóticos: Conceito, Vias Dopaminérgicas e Mecanismos",
    nivel: "Difícil",
    enunciado: "Como o mecanismo de antagonismo combinado 5-HT2A / D2 dos antipsicóticos atípicos explica seu papel diferenciado no manejo dos SINTOMAS POSITIVOS e dos SINTOMAS NEGATIVOS da Esquizofrenia?",
    opcoes: [
      "Eles eliminam completamente toda a dopamina do córtex pré-frontal, piorando os sintomas negativos para tratar os positivos.",
      "O bloqueio D2 predominante na via mesolímbica controla os sintomas positivos, enquanto o bloqueio dos receptores serotoninérgicos 5-HT2A na via mesocortical desinibe (aumenta) a liberação de dopamina no córtex pré-frontal, favorecendo o manejo dos sintomas negativos e cognitivos.",
      "Eles bloqueiam exclusivamente receptores 5-HT2A sem nenhuma interação com receptores dopaminérgicos D2.",
      "Eles tratam apenas sintomas negativos e são ineficazes contra delírios e alucinações."
    ],
    correta: 1,
    explicacao: "Correta: Como a serotonina agindo em 5-HT2A normalmente freia a liberação de dopamina nas vias mesocortical e nigroestriatal, o bloqueio 5-HT2A aumenta a dopamina no córtex pré-frontal (ajudando sintomas negativos) e no estriado (reduzindo SEP), mantendo o controle dos positivos na via mesolímbica."
  },
  {
    id: 42,
    modulo: "Módulo 5: Antipsicóticos: Conceito, Vias Dopaminérgicas e Mecanismos",
    nivel: "Médio",
    enunciado: "Sobre as indicações terapêuticas e os efeitos adversos específicos dos antipsicóticos atípicos (2ª geração), assinale a alternativa correta:",
    opcoes: [
      "São indicados exclusivamente na esquizofrenia e nunca utilizados no Transtorno Bipolar ou na depressão resistente.",
      "Estão livres de qualquer efeito colateral metabólico, endócrino ou sedativo.",
      "Além da esquizofrenia, têm indicações no Transtorno Bipolar e potencialização antidepressiva; seus principais colaterais incluem ganho de peso/síndrome metabólica (bloqueio H1 e 5-HT2C, marcante em olanzapina/clozapina), hiperprolactinemia (mais comum com risperidona) e risco de agranulocitose com clozapina.",
      "Todos os atípicos causam mais parkinsonismo e discinesia tardia do que o haloperidol."
    ],
    correta: 2,
    explicacao: "Correta: Os atípicos possuem amplo espectro de indicações clínicas, mas exigem vigilância de perfil metabólico (especialmente olanzapina e clozapina), prolactina (risperidona/paliperidona) e hemograma (clozapina)."
  },
  {
    id: 43,
    modulo: "Módulo 6: Drogas Psicotrópicas, Via Mesolímbica e Classificações",
    nivel: "Médio",
    enunciado: "De acordo com a classificação das drogas psicotrópicas prevista por Chaloult (Chaillout) conforme sua atuação no SNC, assinale a alternativa que associa corretamente cada classe aos seus representantes:",
    opcoes: [
      "Psicolépticos (depressoras): cocaína e LSD; Psicoanalépticos (estimulantes): álcool e morfina; Psicodislépticos (perturbadoras): diazepam.",
      "Psicolépticos (depressoras): álcool, benzodiazepínicos, opioides e inalantes; Psicoanalépticos (estimulantes): cocaína, crack, anfetaminas, nicotina e cafeína; Psicodislépticos (perturbadoras): maconha (THC), LSD, psilocibina, DMT e cetamina.",
      "Psicolépticos: apenas café e chá; Psicoanalépticos: apenas maconha; Psicodislépticos: apenas tabaco.",
      "A classificação de Chaloult divide as drogas exclusivamente em legais e ilegais."
    ],
    correta: 1,
    explicacao: "Correta: A classificação farmacológica de Chaloult (Chaillout) agrupa as drogas pelo efeito predominante no SNC: depressoras (psicolépticos), estimulantes (psicoanalépticos) e perturbadoras/alucinógenas (psicodislépticos)."
  },
  {
    id: 44,
    modulo: "Módulo 6: Drogas Psicotrópicas, Via Mesolímbica e Classificações",
    nivel: "Médio",
    enunciado: "Qual é o papel da via dopaminérgica mesolímbica nos efeitos reforçadores e motivacionais envolvidos no uso e abuso de drogas?",
    opcoes: [
      "A ativação da projeção da Área Tegmental Ventral (ATV) ao Núcleo Accumbens provoca liberação rápida e suprafisiológica de dopamina, gerando reforço positivo, aprendizado associativo de pistas e saliência motivacional (impulso de busca/fissura).",
      "A via mesolímbica atua apenas no controle motor fino dos dedos e não participa da dependência.",
      "Apenas drogas estimulantes ativam a via mesolímbica; álcool e opioides nunca elevam dopamina no Núcleo Accumbens.",
      "A liberação de dopamina no Núcleo Accumbens inibe a motivação e impede que a pessoa volte a usar a droga."
    ],
    correta: 0,
    explicacao: "Correta: Quase todas as drogas de abuso convergem aumentando a liberação de dopamina na via mesolímbica (ATV → Núcleo Accumbens), sinalizando valor motivacional extremo e reforçando a repetição do comportamento de uso."
  },
  {
    id: 45,
    modulo: "Módulo 6: Drogas Psicotrópicas, Via Mesolímbica e Classificações",
    nivel: "Difícil",
    enunciado: "No uso crônico de substâncias de abuso, quais neuroadaptações na via mesolímbica e no córtex pré-frontal explicam a perda de controle e a compulsão pelo uso?",
    opcoes: [
      "Aumento permanente de receptores D2 com hipersensibilidade extrema a prazeres simples do cotidiano.",
      "Fortalecimento progressivo do córtex pré-frontal, aumentando o autocontrole a cada episódio de uso.",
      "Regulação negativa (down-regulation) de receptores D2 no estriado (gerando anedonia frente a recompensas naturais) e hipofrontalidade (queda do controle inibitório), levando à transição do reforço positivo para o reforço negativo (uso para aliviar a disforia/abstinência).",
      "Desaparecimento total da memória associada aos ambientes onde a droga era consumida."
    ],
    correta: 2,
    explicacao: "Correta: Com a superestimulação repetida, o cérebro reduz a sensibilidade dopaminérgica (down-regulation de D2) e perde controle inibitório pré-frontal, fazendo o usuário consumir cada vez mais para aliviar o mal-estar da falta (reforço negativo)."
  },
  {
    id: 46,
    modulo: "Módulo 6: Drogas Psicotrópicas, Via Mesolímbica e Classificações",
    nivel: "Médio",
    enunciado: "Qual mecanismo de neurotransmissão explica diretamente o surgimento de PSICOSE INDUZIDA por drogas excitatórias como a cocaína e o crack?",
    opcoes: [
      "Bloqueio irreversível dos receptores GABA-A na medula espinal.",
      "Inibição direta do transportador pré-sináptico de recaptação de dopamina (DAT), provocando acúmulo maciço de dopamina na fenda sináptica e hiperestimulação dos receptores D2 na via mesolímbica.",
      "Redução drástica da dopamina na via mesolímbica com aumento exclusivo de melatonina.",
      "Bloqueio dos receptores D2 pós-sinápticos de forma idêntica ao haloperidol."
    ],
    correta: 1,
    explicacao: "Correta: Ao bloquear o DAT, a cocaína impede a recaptação de dopamina, gerando um estado hiperdopaminérgico intenso nos receptores D2 mesolímbicos — mecanismo que reproduz sintomas positivos da esquizofrenia (delírios persecutórios e alucinações)."
  },
  {
    id: 47,
    modulo: "Módulo 6: Drogas Psicotrópicas, Via Mesolímbica e Classificações",
    nivel: "Difícil",
    enunciado: "Comparando duas drogas estimulantes capazes de induzir quadros psicóticos paranoides — cocaína e anfetaminas/metanfetamina — qual é a diferença fundamental em seus mecanismos de ação sobre o terminal dopaminérgico?",
    opcoes: [
      "A cocaína atua apenas na serotonina e as anfetaminas apenas na acetilcolina.",
      "A cocaína age bloqueando o transportador DAT (impedindo a recaptação da dopamina já liberada), enquanto as anfetaminas, além de inibir a recaptação, entram no neurônio, deslocam dopamina das vesículas e invertem o DAT promovendo liberação ativa na fenda.",
      "As anfetaminas bloqueiam receptores D2 e a cocaína bloqueia receptores 5-HT2A.",
      "Não existe nenhuma diferença farmacológica entre o mecanismo da cocaína e o das anfetaminas."
    ],
    correta: 1,
    explicacao: "Correta: Ambas geram hiperdopaminergia mesolímbica intensa capaz de precipitar psicose, mas a cocaína é um bloqueador puro de recaptação (DAT/NET/SERT), enquanto as anfetaminas promovem também liberação ativa e reversão do transportador."
  },
  {
    id: 48,
    modulo: "Módulo 6: Drogas Psicotrópicas, Via Mesolímbica e Classificações",
    nivel: "Difícil",
    enunciado: "Além da hiperdopaminergia induzida por estimulantes (cocaína/anfetaminas), quais outros mecanismos de neurotransmissão estão associados a quadros psicóticos ou alucinatórios induzidos por substâncias perturbadoras?",
    opcoes: [
      "Antagonismo de receptores glutamatérgicos NMDA (cetamina e PCP), agonismo de receptores serotoninérgicos 5-HT2A (LSD, psilocibina, DMT) e ativação intensa de receptores canabinoides CB1 (altas doses de THC em indivíduos vulneráveis).",
      "Apenas a inibição de receptores de adenosina pela cafeína em doses baixas.",
      "Exclusivamente o bloqueio da enzima acetilcolinesterase pelo álcool.",
      "Somente o antagonismo de receptores opioides pela naloxona."
    ],
    correta: 0,
    explicacao: "Correta: A psicose induzida por substâncias pode emergir por múltiplas vias além da dopamina (DAT/D2): hipofunção NMDA (cetamina/PCP), hiperativação 5-HT2A (alucinógenos clássicos) e modulação CB1 (THC em altas doses/vulnerabilidade)."
  }
];
