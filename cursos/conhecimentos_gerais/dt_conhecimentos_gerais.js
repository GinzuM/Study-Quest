// =========================================================================
// cursos/conhecimentos_gerais/dt_conhecimentos_gerais.js
// =========================================================================

window.DT_MODULES = [
  {
    "id": 1,
    "modulo": "Módulo 1",
    "titulo": "Avanços na Inteligência Artificial",
    "topicos": [
      {
        "subtopico": "IA Generativa, LLMs e Agentes Autônomos",
        "resumo": "Evolução de modelos preditivos para modelos generativos multimodais e sistemas capazes de executar tarefas em etapas.",
        "explicacao": "Os avanços recentes em Inteligência Artificial concentram-se na <strong>IA Generativa</strong> e nos <strong>Grandes Modelos de Linguagem (LLMs)</strong>, capazes de produzir texto, código, imagens, áudio e vídeo a partir de linguagem natural. A fronteira mais recente envolve <strong>modelos multimodais</strong> (que processam texto, imagem e voz simultaneamente) e <strong>agentes de IA</strong>, que planejam etapas, consultam ferramentas externas e automatizam fluxos de trabalho.",
        "pontosChave": [
          "IA Generativa cria conteúdo novo com base em padrões estatísticos aprendidos em grandes volumes de dados.",
          "Alucinação é o fenômeno em que o modelo gera informações plausíveis na forma, mas factualmente incorretas.",
          "Deepfakes utilizam redes neurais para sintetizar rostos e vozes realistas, gerando riscos de desinformação e fraudes."
        ],
        "exemplo": "Uso de modelos de IA no apoio à triagem médica por imagem, transcrição automática de prontuários e programação assistida.",
        "alerta": "Em provas, diferencie automação baseada em regras fixas (software tradicional) de aprendizado de máquina e IA generativa (baseada em probabilidade e treinamento em dados)."
      },
      {
        "subtopico": "Regulação, Ética, Direitos Autorais e Impactos no Trabalho",
        "resumo": "Debates globais sobre governança de IA, vieses algorítmicos, propriedade intelectual e requalificação profissional.",
        "explicacao": "A adoção acelerada da IA impulsionou marcos regulatórios como o <strong>AI Act da União Europeia</strong> (que classifica sistemas por nível de risco) e projetos de regulação no Brasil. Os principais pontos de tensão envolvem <strong>vieses algorítmicos</strong> (reprodução de discriminações presentes nos dados de treino), uso de obras protegidas por direitos autorais sem autorização, consumo energético de data centers e transformação de ocupações cognitivas e operacionais.",
        "pontosChave": [
          "AI Act (União Europeia): pioneiro na classificação de sistemas de IA por risco (inaceitável, alto, limitado e mínimo).",
          "Viés algorítmico: ocorre quando dados históricos enviesados levam a decisões discriminatórias em crédito, recrutamento ou segurança.",
          "Sustentabilidade: treinamento e operação de grandes modelos demandam alto consumo de eletricidade e água para resfriamento de data centers."
        ],
        "alerta": "A regulação de IA busca equilibrar inovação tecnológica com proteção de direitos fundamentais, privacidade e transparência."
      }
    ],
    "flashcards": [
      {
        "frente": "O que é \"alucinação\" em Grandes Modelos de Linguagem (LLMs)?",
        "verso": "É a geração de respostas linguisticamente coerentes e confiantes, mas factualmente falsas ou inventadas pelo modelo."
      },
      {
        "frente": "Qual é o princípio central do AI Act da União Europeia?",
        "verso": "Classificar e regular sistemas de Inteligência Artificial conforme o nível de risco (inaceitável, alto, limitado e mínimo) aos direitos fundamentais e à segurança."
      },
      {
        "frente": "Por que sistemas de IA podem reproduzir discriminação (viés algorítmico)?",
        "verso": "Porque são treinados em bases de dados históricas que carregam desigualdades e padrões discriminatórios presentes na sociedade."
      },
      {
        "frente": "O que diferencia um agente autônomo de IA de um chatbot generativo simples?",
        "verso": "O agente planeja etapas, aciona ferramentas externas e executa fluxos de trabalho completos, não se limitando a responder um único prompt."
      },
      {
        "frente": "Quais são dois grandes riscos externos associados à expansão da IA generativa?",
        "verso": "Desinformação e fraudes via deepfakes, disputas de direitos autorais e alto consumo de energia elétrica e água em data centers."
      }
    ]
  },
  {
    "id": 2,
    "modulo": "Módulo 2",
    "titulo": "Aprovação na ONU de Correções no Mapa-Múndi",
    "topicos": [
      {
        "subtopico": "Distorções da Projeção de Mercator e Críticas Geopolíticas",
        "resumo": "Como a projeção cartográfica clássica distorce áreas e reforça percepções eurocêntricas de tamanho territorial.",
        "explicacao": "Toda representação da Terra esférica em um plano gera distorções. A <strong>Projeção de Mercator</strong> (criada em 1569 para navegação marítima) preserva ângulos e formas locais, mas amplia drasticamente as áreas próximas aos polos e reduz proporcionalmente regiões equatoriais. Como efeito, a Groenlândia aparece com tamanho semelhante ao da África, embora a África seja cerca de 14 vezes maior em área real.",
        "pontosChave": [
          "Projeção de Mercator: conforme (preserva ângulos), mas distorce fortemente as áreas em altas latitudes.",
          "Projeções equivalentes (como Gall-Peters e Equal Earth): preservam a proporção real das áreas dos continentes.",
          "Cartografia não é neutra: a escolha da projeção e da centralização influencia a percepção política e cultural do mundo."
        ],
        "exemplo": "Na projeção de Mercator, a Europa e a América do Norte parecem proporcionalmente muito maiores do que a África e a América do Sul.",
        "alerta": "Nenhuma projeção plana elimina todas as distorções ao mesmo tempo (forma, área e distância); a escolha depende da finalidade do mapa."
      },
      {
        "subtopico": "Iniciativas na ONU e Padronização Cartográfica",
        "resumo": "Movimentos internacionais e resoluções técnicas para adotar projeções mais fiéis às áreas reais, especialmente do Sul Global.",
        "explicacao": "Debates no âmbito de organismos da ONU e iniciativas diplomáticas (incluindo campanhas lideradas por países africanos, como o movimento <em>Correct The Map</em>, apoiado pela União Africana) pressionam instituições internacionais, escolas e meios de comunicação a substituírem Mercator por projeções de área igual, como a <strong>Equal Earth</strong>. Além das projeções, a ONU mantém comitês técnicos (como o UN-GGIM) para padronização de nomes geográficos, fronteiras reconhecidas e dados geoespaciais.",
        "pontosChave": [
          "Equal Earth (2018): projeção pseudocilíndrica de área igual que mantém proporções reais com menor deformação visual que Gall-Peters.",
          "Reivindicação do Sul Global: corrigir a sub-representação visual da África, América Latina e Ásia em materiais oficiais e educacionais.",
          "UN-GGIM: comitê da ONU voltado à gestão global de informações geoespaciais e padronização cartográfica."
        ],
        "alerta": "Questões de atualidades costumam conectar a correção do mapa-múndi ao conceito de eurocentrismo cartográfico e à valorização geopolítica da África e do Sul Global."
      }
    ],
    "flashcards": [
      {
        "frente": "Qual é a principal distorção da Projeção de Mercator?",
        "verso": "Amplia excessivamente as áreas próximas aos polos (como Groenlândia e Europa) e reduz proporcionalmente regiões equatoriais (como a África)."
      },
      {
        "frente": "Qual projeção moderna é defendida para substituir Mercator preservando áreas reais?",
        "verso": "A projeção Equal Earth, que mantém a proporção real das áreas com menor deformação visual que Gall-Peters."
      },
      {
        "frente": "Qual a diferença entre uma projeção conforme e uma projeção equivalente?",
        "verso": "A conforme preserva ângulos e formas locais (ex.: Mercator); a equivalente preserva a proporção real das áreas dos territórios (ex.: Equal Earth e Gall-Peters)."
      },
      {
        "frente": "Por que a escolha de uma projeção cartográfica é considerada uma decisão geopolítica?",
        "verso": "Porque nenhuma projeção plana elimina todas as distorções, e superdimensionar o Hemisfério Norte reforça percepções eurocêntricas em detrimento do Sul Global."
      },
      {
        "frente": "Qual é o papel do comitê UN-GGIM da ONU na cartografia global?",
        "verso": "Padronizar dados geoespaciais, nomes geográficos e referências cartográficas entre países e organismos internacionais."
      }
    ]
  },
  {
    "id": 3,
    "modulo": "Módulo 3",
    "titulo": "Proibição e Restrições às Bets no Brasil",
    "topicos": [
      {
        "subtopico": "Regulamentação, Bloqueio de Sites Irregulares e Ações no STF",
        "resumo": "Diferença entre bets regulamentadas e ilegais, bloqueios da Anatel/Fazenda e debates jurídicos sobre proibição.",
        "explicacao": "Após a legalização das apostas de quota fixa (Lei nº 13.756/2018) e sua regulamentação posterior (Lei nº 14.790/2023), o mercado brasileiro passou por um processo de filtragem rigorosa conduzido pela <strong>Secretaria de Prêmios e Apostas (SPA)</strong> do Ministério da Fazenda. Plataformas que não solicitaram autorização passaram a ser bloqueadas no país com apoio da <strong>Anatel</strong>. Paralelamente, ações no <strong>STF</strong> (como ADIs movidas pela CNC e pela PGR) passaram a questionar a constitucionalidade da lei, discutindo restrições severas ou eventual proibição.",
        "pontosChave": [
          "Lei nº 14.790/2023: regulamentou tributação, licenciamento (domínio .bet.br) e regras de operação das apostas online.",
          "Bloqueio de irregulares: sites sem pedido de autorização ou fora das normas foram tirados do ar no Brasil.",
          "Medidas do STF: determinou regras imediatas para impedir o uso de recursos de programas sociais (como Bolsa Família e BPC) em apostas e restringir publicidade voltada a crianças e adolescentes."
        ],
        "exemplo": "Determinação para proibir cartão de crédito como meio de pagamento em apostas e bloquear o acesso de menores de 18 anos.",
        "alerta": "Atenção à pegadinha de prova: o Brasil não aprovou uma lei única extinguindo todas as bets, mas impôs bloqueio em massa de sites ilegais, restrições rigorosas (como veto ao uso de benefícios sociais) e abriu julgamento no STF sobre a constitucionalidade do setor."
      },
      {
        "subtopico": "Impactos Socioeconômicos, Endividamento e Saúde Mental",
        "resumo": "Consequências financeiras nas famílias, desvio de consumo no varejo e transtorno do jogo (ludopatia).",
        "explicacao": "Estudos do Banco Central e de entidades do varejo apontaram forte transferência de renda familiar para plataformas de apostas, contribuindo para <strong>inadimplência</strong>, queda no consumo de itens essenciais e comprometimento da renda de beneficiários de programas assistenciais. Na área da saúde, o uso compulsivo está associado ao <strong>Transtorno do Jogo (ludopatia)</strong>, reconhecido pela OMS e pelo DSM-5, exigindo políticas de prevenção e atendimento no SUS.",
        "pontosChave": [
          "Ludopatia (Transtorno do Jogo): dependência comportamental caracterizada pela perda de controle sobre o ato de apostar.",
          "Impacto econômico: drenagem de recursos do orçamento doméstico e do comércio varejista.",
          "Publicidade e influenciadores: foco de investigações (como CPI das Bets) sobre propaganda enganosa e promessas de ganho fácil."
        ],
        "alerta": "Relacione o tema tanto à economia (endividamento e lavagem de dinheiro) quanto à saúde pública (dependência comportamental)."
      }
    ],
    "flashcards": [
      {
        "frente": "Qual lei regulamentou as apostas esportivas de quota fixa (bets) no Brasil em 2023?",
        "verso": "A Lei nº 14.790/2023, que estabeleceu regras de licenciamento, domínio .bet.br, tributação e fiscalização pela SPA/Fazenda."
      },
      {
        "frente": "Que restrição emergencial o STF determinou sobre programas sociais e bets?",
        "verso": "Impedir o uso de recursos de benefícios assistenciais (como Bolsa Família e BPC) em apostas online e restringir publicidade dirigida a menores."
      },
      {
        "frente": "O Brasil proibiu todas as bets por lei ou adotou filtragem regulatória?",
        "verso": "Adotou filtragem: bloqueou sites irregulares via Anatel/Fazenda, proibiu cartão de crédito e menores, enquanto o STF julga ações sobre a constitucionalidade do setor."
      },
      {
        "frente": "O que é ludopatia (Transtorno do Jogo)?",
        "verso": "Dependência comportamental reconhecida pela OMS e pelo DSM-5 caracterizada pela perda de controle sobre o ato de apostar, gerando prejuízos financeiros e sociais."
      },
      {
        "frente": "Qual impacto econômico levou entidades do varejo e o Banco Central a alertar sobre as bets?",
        "verso": "Forte transferência de renda das famílias para apostas, elevando o endividamento, a inadimplência e reduzindo o consumo de bens essenciais."
      }
    ]
  },
  {
    "id": 4,
    "modulo": "Módulo 4",
    "titulo": "El Niño Extremo e Desastres Climáticos no Sul do Brasil",
    "topicos": [
      {
        "subtopico": "Fenômeno El Niño, Aquecimento Global e Bloqueio Atmosférico",
        "resumo": "Como o aquecimento anormal do Pacífico se somou às mudanças climáticas e gerou chuvas extremas no Sul.",
        "explicacao": "O <strong>El Niño</strong> é um fenômeno climático natural caracterizado pelo aquecimento anormal das águas superficiais do Oceano Pacífico Equatorial. No Brasil, seu padrão típico provoca <strong>seca severa no Norte e Nordeste</strong> e <strong>chuvas acima da média na Região Sul</strong>. No ciclo 2023–2024, um El Niño de forte intensidade somou-se ao aquecimento global recorde dos oceanos e a um <strong>bloqueio atmosférico</strong> sobre o Centro-Oeste e Sudeste, que represou frentes frias e umidade amazônica sobre o Rio Grande do Sul.",
        "pontosChave": [
          "El Niño: aquecimento do Pacífico Equatorial -> excesso de chuvas no Sul e estiagem no Norte/Nordeste.",
          "La Niña (fenômeno oposto): resfriamento do Pacífico Equatorial -> tendência de seca no Sul e chuvas no Norte/Nordeste.",
          "Bloqueio atmosférico: massa de ar quente e seca no centro do país impediu o avanço das frentes frias, concentrando tempestades no RS."
        ],
        "exemplo": "Em maio de 2024, o volume de chuva em poucos dias no Rio Grande do Sul superou a média histórica de vários meses, elevando o Lago Guaíba a níveis recordes.",
        "alerta": "O El Niño é um fenômeno natural, mas estudos científicos de atribuição apontam que as mudanças climáticas causadas pela ação humana intensificaram a frequência e a gravidade das chuvas extremas."
      },
      {
        "subtopico": "Tragédia no Rio Grande do Sul e Adaptação Climática",
        "resumo": "Consequências urbanas, infraestrutura de contenção, refugiados climáticos e planejamento preventivo.",
        "explicacao": "As enchentes históricas no Rio Grande do Sul atingiram mais de 90% dos municípios do estado, deixando centenas de milhares de desalojados, destruindo rodovias, pontes, lavouras e o aeroporto internacional de Porto Alegre. O episódio expôs falhas na manutenção de sistemas de proteção contra cheias (diques e casas de bombas), ocupação de áreas de várzea e a urgência de políticas de <strong>adaptação climática</strong> e defesa civil preventiva.",
        "pontosChave": [
          "Bacia do Guaíba e rios Taquari, Jacuí, Sinos e Caí concentraram o escoamento das chuvas da Serra Gaúcha.",
          "Impacto econômico: prejuízos na agropecuária (como arroz e proteína animal), indústria e logística estadual.",
          "Adaptação climática: obras de drenagem, sistemas de alerta precoce, planos diretores resilientes e proteção de matas ciliares."
        ],
        "alerta": "Diferencie mitigação climática (reduzir emissões de gases de efeito estufa) de adaptação climática (preparar cidades e populações para eventos extremos já inevitáveis)."
      }
    ],
    "flashcards": [
      {
        "frente": "Qual é o efeito típico do El Niño nas regiões Sul e Norte/Nordeste do Brasil?",
        "verso": "Aumento expressivo das chuvas no Sul e intensificação da seca/estiagem no Norte e parte do Nordeste."
      },
      {
        "frente": "Qual é a diferença física entre El Niño e La Niña?",
        "verso": "El Niño é o aquecimento anormal das águas do Pacífico Equatorial; La Niña é o resfriamento anormal dessa mesma região, invertendo os padrões de chuva."
      },
      {
        "frente": "O que foi o bloqueio atmosférico que agravou as enchentes no RS em maio de 2024?",
        "verso": "Uma massa de ar quente e seca estacionada no Centro-Oeste/Sudeste que impediu o avanço das frentes frias, concentrando tempestades sobre o Rio Grande do Sul."
      },
      {
        "frente": "Qual a diferença entre mitigação climática e adaptação climática?",
        "verso": "Mitigação busca reduzir emissões de gases de efeito estufa; adaptação prepara cidades, infraestrutura (diques, drenagem) e populações para eventos extremos."
      },
      {
        "frente": "Por que a tragédia no RS evidenciou falhas estruturais além do volume de chuva?",
        "verso": "Pela falta de manutenção em diques e casas de bombas, ocupação de áreas de várzea e necessidade de sistemas de alerta e defesa civil preventiva."
      }
    ]
  },
  {
    "id": 5,
    "modulo": "Módulo 5",
    "titulo": "Decisão da Justiça sobre a Revolta da Chibata",
    "topicos": [
      {
        "subtopico": "Contexto Histórico da Revolta da Chibata (1910)",
        "resumo": "O levante dos marinheiros liderado por João Cândido contra castigos físicos herdados da escravidão.",
        "explicacao": "Em novembro de 1910, no Rio de Janeiro (então capital federal), cerca de 2.400 marinheiros — em sua maioria negros e mestiços — assumiram o controle dos principais navios de guerra da Marinha brasileira (como os encouraçados <em>Minas Geraes</em> e <em>São Paulo</em>). Liderados por <strong>João Cândido Felisberto</strong> (o \"Almirante Negro\"), exigiam o fim dos castigos corporais (chibatadas), melhoria da alimentação e revisão da jornada de trabalho. Embora o governo tenha abolido a chibata e prometido anistia, dias depois reprimiu os revoltosos com prisões, expulsões, mortes na Ilha das Cobras e deportações para a Amazônia.",
        "pontosChave": [
          "Data e local: novembro de 1910, Baía de Guanabara (Rio de Janeiro), durante a Primeira República (governo Hermes da Fonseca).",
          "Estopim: aplicação de 250 chibatadas no marinheiro Marcelino Rodrigues Menezes.",
          "Desfecho: abolição legal dos castigos físicos, mas quebra da anistia com dura repressão aos marinheiros."
        ],
        "alerta": "A Revolta da Chibata é um marco da luta antirracista e por direitos humanos no Brasil pós-abolição (1888)."
      },
      {
        "subtopico": "Decisão Judicial, Anistia e Reconhecimento de Direitos",
        "resumo": "Desdobramentos recentes na Justiça envolvendo memória histórica, reparação e o papel da Marinha.",
        "explicacao": "Ao longo dos anos, movimentos sociais, familiares e parlamentares buscaram o reconhecimento oficial de João Cândido como <strong>Herói da Pátria</strong> (Livro dos Heróis e Heroínas da Pátria) e a reparação histórica aos marinheiros expulsos e perseguidos. Decisões judiciais recentes e embates jurídicos voltaram a colocar o episódio em destaque — incluindo ações civis públicas e disputas sobre pedidos de desculpas oficiais, inscrição de João Cândido no Panteão da Pátria e responsabilidade do Estado pelas violações cometidas contra os revoltosos após a promessa de anistia de 1910.",
        "pontosChave": [
          "Anistia política (Lei nº 11.756/2008): concedeu anistia post mortem a João Cândido e aos participantes, sem efeitos financeiros retroativos.",
          "Debate jurídico e institucional: envolve justiça de transição, direito à memória e à verdade, e resistência histórica de setores militares ao reconhecimento de lideranças de motim.",
          "Tema recorrente em provas: conexão entre herança escravocrata na República Velha e reparação histórica contemporânea."
        ],
        "alerta": "Em questões de conhecimentos gerais, observe o contraste entre a disciplina militar alegada historicamente e a violação de direitos humanos praticada contra os marinheiros."
      }
    ],
    "flashcards": [
      {
        "frente": "Quem liderou a Revolta da Chibata em 1910 e qual era a exigência principal?",
        "verso": "João Cândido Felisberto (o \"Almirante Negro\"); a principal exigência era abolir os castigos corporais (chibatadas) na Marinha brasileira."
      },
      {
        "frente": "Qual foi o estopim imediato da Revolta da Chibata em novembro de 1910?",
        "verso": "A condenação do marinheiro Marcelino Rodrigues Menezes a 250 chibatadas a bordo do encouraçado Minas Geraes."
      },
      {
        "frente": "O que aconteceu com os marinheiros após a promessa de anistia do governo em 1910?",
        "verso": "A anistia foi descumprida: houve expulsões, prisões, mortes por asfixia/tortura na Ilha das Cobras e deportações para trabalhos forçados na Amazônia."
      },
      {
        "frente": "O que estabeleceu a Lei nº 11.756/2008 em relação à Revolta da Chibata?",
        "verso": "Concedeu anistia política post mortem a João Cândido e aos participantes do movimento, sem efeitos financeiros retroativos."
      },
      {
        "frente": "Por que a Revolta da Chibata voltou ao debate na Justiça brasileira?",
        "verso": "Por ações e disputas jurídicas envolvendo memória histórica, pedido oficial de reparação do Estado pelas violações pós-anistia e inscrição de João Cândido como Herói da Pátria."
      }
    ]
  },
  {
    "id": 6,
    "modulo": "Módulo 6",
    "titulo": "Protestos na Europa contra o Aumento do Custo de Vida",
    "topicos": [
      {
        "subtopico": "Causas Econômicas: Inflação, Energia, Habitação e Juros",
        "resumo": "Fatores que reduziram o poder de compra europeu e desencadearam greves e manifestações em massa.",
        "explicacao": "Nos últimos anos, diversos países europeus (como França, Alemanha, Reino Unido, Espanha, Portugal e Itália) registraram ondas de protestos e greves de trabalhadores, estudantes e agricultores. A crise do custo de vida resultou da combinação entre os efeitos pós-pandemia nas cadeias globais, a <strong>crise energética</strong> agravada pela Guerra na Ucrânia (alta do gás e da eletricidade), o encarecimento de alimentos e o agravamento da <strong>crise habitacional</strong> (aluguéis disparados em grandes capitais, intensificados pelo turismo de massa e especulação imobiliária).",
        "pontosChave": [
          "Choque energético: redução da dependência do gás russo elevou custos de aquecimento, transporte e produção industrial.",
          "Crise de moradia: protestos frequentes em cidades como Lisboa, Madri, Barcelona e Paris contra aluguéis incompatíveis com os salários locais.",
          "Greves setoriais: paralisações em transportes, saúde pública, educação e setor agrícola exigindo reajuste salarial acima da inflação."
        ],
        "exemplo": "Manifestações de agricultores europeus com tratores bloqueando rodovias em Bruxelas, Paris e Berlim contra custos de combustível, regras ambientais rígidas e concorrência externa.",
        "alerta": "Não reduza os protestos europeus a uma única causa: eles combinam inflação, energia, crise imobiliária e insatisfação com reformas trabalhistas/previdenciárias."
      },
      {
        "subtopico": "Repercussões Políticas e Polarização na União Europeia",
        "resumo": "Desgaste de governos tradicionais, avanço de partidos populistas e debates sobre o Estado de Bem-Estar Social.",
        "explicacao": "A perda do poder de compra alimentou forte desgaste político de partidos tradicionais de centro-esquerda e centro-direita, impulsionando o crescimento de forças <strong>populistas e de extrema direita</strong> em eleições nacionais e no Parlamento Europeu. Ao mesmo tempo, o debate econômico gira em torno de como preservar o <strong>Estado de Bem-Estar Social</strong> europeu diante do envelhecimento populacional, do aumento dos gastos com defesa e das metas de transição energética (Pacto Ecológico Europeu).",
        "pontosChave": [
          "Efeito político: insatisfação econômica fortalece discursos eurocéticos e anti-imigração em vários países-membros.",
          "Tensão na transição verde: agricultores e trabalhadores questionam custos imediatos de medidas ambientais sem compensação financeira.",
          "Pressão fiscal: governos enfrentam dilema entre cortar gastos públicos ou ampliar subsídios para conter a revolta social."
        ],
        "alerta": "Em provas, associe a crise do custo de vida na Europa às mudanças no mapa eleitoral europeu e aos conflitos sobre o Pacto Ecológico (Green Deal)."
      }
    ],
    "flashcards": [
      {
        "frente": "Quais fatores econômicos dispararam a crise do custo de vida na Europa?",
        "verso": "Choque energético agravado pela Guerra na Ucrânia, inflação de alimentos, salários defasados e disparo dos aluguéis nas grandes capitais."
      },
      {
        "frente": "Por que agricultores europeus bloquearam rodovias com tratores em vários países?",
        "verso": "Contra o aumento nos custos de combustível e produção, concorrência de importados mais baratos e regras ambientais do Pacto Ecológico sem compensação."
      },
      {
        "frente": "O que alimentou os protestos por moradia em capitais como Lisboa, Madri e Paris?",
        "verso": "Aluguéis incompatíveis com a renda local, impulsionados por especulação imobiliária e pressão do turismo de massa."
      },
      {
        "frente": "Qual foi a principal consequência política da perda do poder de compra na União Europeia?",
        "verso": "Desgaste de partidos tradicionais e avanço eleitoral de forças populistas, eurocéticas e de extrema direita em eleições nacionais e no Parlamento Europeu."
      },
      {
        "frente": "Qual dilema fiscal os governos europeus enfrentam diante desses protestos?",
        "verso": "Equilibrar a preservação do Estado de Bem-Estar Social e subsídios à população com o aumento de gastos em defesa, envelhecimento populacional e transição verde."
      }
    ]
  }
];
