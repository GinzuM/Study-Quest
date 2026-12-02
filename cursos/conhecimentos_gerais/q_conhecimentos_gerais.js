// =========================================================================
// cursos/conhecimentos_gerais/q_conhecimentos_gerais.js
// =========================================================================

window.QUESTIONS_DB = [
  {
    "id": 1,
    "modulo": "Módulo 1 - Avanços na Inteligência Artificial",
    "nivel": "Básico",
    "enunciado": "No contexto dos Grandes Modelos de Linguagem (LLMs) e da IA Generativa, o que caracteriza o fenômeno conhecido como \"alucinação\"?",
    "opcoes": [
      "A falha completa do servidor durante o treinamento da rede neural.",
      "A geração de respostas linguisticamente coerentes e confiantes, porém factualmente falsas ou inventadas.",
      "A capacidade do modelo de processar simultaneamente texto, áudio e vídeo em tempo real.",
      "O bloqueio automático de prompts que violam direitos autorais."
    ],
    "correta": 1,
    "explicacao": "A alucinação ocorre porque LLMs geram texto por probabilidade estatística de tokens, podendo produzir informações plausíveis na forma, mas incorretas ou inexistentes na realidade."
  },
  {
    "id": 2,
    "modulo": "Módulo 1 - Avanços na Inteligência Artificial",
    "nivel": "Intermediário",
    "enunciado": "O AI Act aprovado pela União Europeia tornou-se referência internacional na regulação de Inteligência Artificial por adotar qual abordagem central?",
    "opcoes": [
      "Proibição integral de modelos de código aberto em território europeu.",
      "Autorregulação voluntária exclusiva pelas empresas de tecnologia, sem sanções legais.",
      "Classificação dos sistemas de IA por níveis de risco aos direitos fundamentais e à segurança.",
      "Substituição obrigatória de auditorias humanas por agentes autônomos de fiscalização."
    ],
    "correta": 2,
    "explicacao": "O AI Act estrutura a regulação em categorias de risco (inaceitável, alto, limitado e mínimo), impondo proibições ou exigências rigorosas de transparência e governança conforme o impacto potencial."
  },
  {
    "id": 3,
    "modulo": "Módulo 1 - Avanços na Inteligência Artificial",
    "nivel": "Intermediário",
    "enunciado": "Sobre os impactos éticos e socioambientais da rápida expansão da IA Generativa, assinale a alternativa correta:",
    "opcoes": [
      "Modelos treinados em grandes volumes de dados eliminam automaticamente preconceitos humanos.",
      "O treinamento e a operação de grandes modelos demandam baixo consumo energético em comparação a softwares tradicionais.",
      "Vieses algorítmicos podem reproduzir discriminações presentes nos dados históricos de treino, exigindo auditoria e governança.",
      "Deepfakes restringem-se à edição de texto e não oferecem risco à integridade informacional."
    ],
    "correta": 2,
    "explicacao": "Sistemas de IA aprendem padrões dos dados fornecidos; se as bases históricas contêm desigualdades, o modelo tende a reproduzi-las. Além disso, data centers de IA consomem grandes volumes de energia elétrica e água."
  },
  {
    "id": 4,
    "modulo": "Módulo 2 - Aprovação na ONU de Correções no Mapa-Múndi",
    "nivel": "Básico",
    "enunciado": "Qual é a principal crítica dirigida à Projeção de Mercator no debate internacional sobre correções no mapa-múndi?",
    "opcoes": [
      "Ela impede o uso de coordenadas geográficas de latitude e longitude.",
      "Ela amplia excessivamente áreas próximas aos polos e reduz proporcionalmente continentes equatoriais, como a África.",
      "Ela posiciona o Oceano Pacífico no centro do mapa, ocultando a Europa.",
      "Ela distorce exclusivamente os ângulos de navegação, mas mantém todas as áreas em escala exata."
    ],
    "correta": 1,
    "explicacao": "A Projeção de Mercator (1569) é conforme (preserva ângulos para navegação), mas distorce drasticamente as áreas em altas latitudes, fazendo a Groenlândia parecer comparável à África, que é cerca de 14 vezes maior."
  },
  {
    "id": 5,
    "modulo": "Módulo 2 - Aprovação na ONU de Correções no Mapa-Múndi",
    "nivel": "Intermediário",
    "enunciado": "Qual projeção cartográfica moderna tem sido defendida em iniciativas ligadas à ONU e à União Africana para representar de forma mais fiel a área real dos continentes?",
    "opcoes": [
      "Projeção de Mercator Clássica.",
      "Projeção Equal Earth.",
      "Projeção Azimutal Polar.",
      "Projeção Cônica de Albers exclusiva para o Hemisfério Norte."
    ],
    "correta": 1,
    "explicacao": "Criada em 2018, a projeção Equal Earth é equivalente (preserva a proporção real das áreas) e oferece uma aparência visual mais equilibrada do que projeções equivalentes mais antigas, como Gall-Peters."
  },
  {
    "id": 6,
    "modulo": "Módulo 2 - Aprovação na ONU de Correções no Mapa-Múndi",
    "nivel": "Intermediário",
    "enunciado": "Do ponto de vista cartográfico e geopolítico, por que a escolha de uma projeção para o mapa-múndi não é considerada neutra?",
    "opcoes": [
      "Porque nenhuma projeção plana elimina simultaneamente todas as distorções, e a escolha visual influencia a percepção política de importância dos territórios.",
      "Porque apenas mapas impressos em papel sofrem distorções geométricas, ao contrário dos mapas digitais.",
      "Porque a ONU proíbe o uso de projeções equivalentes em escolas públicas.",
      "Porque projeções equivalentes aumentam artificialmente o tamanho da Europa para fins didáticos."
    ],
    "correta": 0,
    "explicacao": "Projetar uma esfera em um plano sempre gera algum compromisso entre forma, área e distância. Adotar Mercator em materiais didáticos e oficiais reforça uma percepção eurocêntrica ao superdimensionar o Norte Global."
  },
  {
    "id": 7,
    "modulo": "Módulo 3 - Proibição e Restrições às Bets no Brasil",
    "nivel": "Básico",
    "enunciado": "Qual é o cenário jurídico-regulatório das plataformas de apostas online (bets) no Brasil após a Lei nº 14.790/2023 e as ações no STF?",
    "opcoes": [
      "O Congresso aprovou a proibição total e definitiva de todas as apostas esportivas no país em 2023.",
      "As apostas passaram a operar sem qualquer tributação ou exigência de autorização federal.",
      "Houve regulamentação com exigência de licenciamento, bloqueio de sites irregulares pela Anatel/Fazenda e medidas do STF restringindo o uso de benefícios sociais.",
      "Apenas bancos públicos foram autorizados a operar casas de apostas esportivas."
    ],
    "correta": 2,
    "explicacao": "A Lei nº 14.790/2023 regulamentou o setor sob fiscalização da Secretaria de Prêmios e Apostas (SPA). Sites sem autorização foram bloqueados e o STF impôs restrições emergenciais enquanto analisa a constitucionalidade da lei."
  },
  {
    "id": 8,
    "modulo": "Módulo 3 - Proibição e Restrições às Bets no Brasil",
    "nivel": "Intermediário",
    "enunciado": "Entre as medidas cautelares determinadas pelo STF em relação às apostas online no Brasil, destaca-se:",
    "opcoes": [
      "A liberação do uso de cartão de crédito parcelado para estimular a arrecadação tributária.",
      "A determinação para impedir o uso de recursos de programas sociais (como Bolsa Família e BPC) em apostas e restringir publicidade voltada a menores.",
      "A dispensa de verificação de idade para apostas abaixo de cem reais.",
      "A transferência da fiscalização das bets exclusivamente para os municípios."
    ],
    "correta": 1,
    "explicacao": "O STF determinou providências imediatas para barrar o uso de recursos de programas assistenciais em apostas e coibir a exposição publicitária dirigida a crianças e adolescentes."
  },
  {
    "id": 9,
    "modulo": "Módulo 3 - Proibição e Restrições às Bets no Brasil",
    "nivel": "Básico",
    "enunciado": "Na área da saúde mental, o padrão compulsivo e persistente de apostar, com perda de controle e prejuízos financeiros e sociais, é classificado como:",
    "opcoes": [
      "Transtorno de Déficit de Atenção.",
      "Transtorno do Jogo (ludopatia).",
      "Transtorno de Estresse Pós-Traumático.",
      "Síndrome de Burnout."
    ],
    "correta": 1,
    "explicacao": "O Transtorno do Jogo (ludopatia) é uma dependência comportamental reconhecida pela OMS e pelo DSM-5, sendo uma das principais preocupações de saúde pública associadas à expansão das bets."
  },
  {
    "id": 10,
    "modulo": "Módulo 4 - El Niño Extremo e Desastres Climáticos no Sul do Brasil",
    "nivel": "Básico",
    "enunciado": "Qual é o padrão climático típico provocado pelo fenômeno El Niño no território brasileiro?",
    "opcoes": [
      "Seca severa na Região Sul e chuvas torrenciais no sertão nordestino.",
      "Excesso de chuvas na Região Sul e tendência de estiagem mais intensa no Norte e parte do Nordeste.",
      "Resfriamento acentuado do Oceano Atlântico Sul com ausência de frentes frias.",
      "Neve constante no Centro-Oeste e redução das temperaturas médias globais."
    ],
    "correta": 1,
    "explicacao": "O El Niño corresponde ao aquecimento anormal das águas do Pacífico Equatorial, alterando a circulação atmosférica e elevando o volume de chuvas no Sul do Brasil enquanto reduz precipitações no Norte e Nordeste."
  },
  {
    "id": 11,
    "modulo": "Módulo 4 - El Niño Extremo e Desastres Climáticos no Sul do Brasil",
    "nivel": "Intermediário",
    "enunciado": "Além da influência do El Niño e do aquecimento global, qual fator meteorológico específico agravou as enchentes históricas no Rio Grande do Sul em 2024?",
    "opcoes": [
      "A formação de um bloqueio atmosférico no centro do país, que represou frentes frias e umidade sobre o território gaúcho.",
      "Um terremoto submarino no Oceano Atlântico que gerou ondas de grande altitude.",
      "O congelamento repentino da Bacia do Guaíba durante o outono.",
      "A reversão completa da corrente marítima do Golfo no Hemisfério Norte."
    ],
    "correta": 0,
    "explicacao": "Uma massa de ar quente e seca estacionada sobre o Centro-Oeste e Sudeste atuou como bloqueio atmosférico, impedindo o avanço das frentes frias e concentrando chuvas extremas sobre o Rio Grande do Sul."
  },
  {
    "id": 12,
    "modulo": "Módulo 4 - El Niño Extremo e Desastres Climáticos no Sul do Brasil",
    "nivel": "Intermediário",
    "enunciado": "No debate sobre resposta a desastres climáticos extremos, qual é a diferença entre mitigação e adaptação climática?",
    "opcoes": [
      "Mitigação é a reconstrução de pontes; adaptação é o corte de emissões de carbono.",
      "Mitigação busca reduzir as emissões de gases de efeito estufa; adaptação prepara cidades, infraestrutura e populações para enfrentar eventos extremos.",
      "Ambos os termos referem-se exclusivamente à atuação da Defesa Civil após uma enchente.",
      "Adaptação só se aplica a países insulares, enquanto mitigação aplica-se a áreas urbanas."
    ],
    "correta": 1,
    "explicacao": "Mitigação atua nas causas do aquecimento global (reduzindo emissões); adaptação atua nos efeitos já inevitáveis (drenagem, diques, alertas precoces e planejamento urbano resiliente)."
  },
  {
    "id": 13,
    "modulo": "Módulo 5 - Decisão da Justiça sobre a Revolta da Chibata",
    "nivel": "Básico",
    "enunciado": "Ocorrida em novembro de 1910 no Rio de Janeiro, a Revolta da Chibata foi liderada por João Cândido Felisberto com qual reivindicação central?",
    "opcoes": [
      "A restauração da monarquia parlamentarista no Brasil.",
      "O fim dos castigos corporais (chibatadas) e a melhoria das condições de trabalho dos marinheiros.",
      "A entrada imediata do Brasil na Primeira Guerra Mundial.",
      "A transferência da capital federal do Rio de Janeiro para o interior do país."
    ],
    "correta": 1,
    "explicacao": "Marinheiros majoritariamente negros e mestiços assumiram encouraçados na Baía de Guanabara exigindo a abolição dos castigos físicos herdados do período escravocrata, além de melhor alimentação e jornada."
  },
  {
    "id": 14,
    "modulo": "Módulo 5 - Decisão da Justiça sobre a Revolta da Chibata",
    "nivel": "Intermediário",
    "enunciado": "Qual foi o desfecho imediato da Revolta da Chibata após o governo federal prometer anistia aos marinheiros?",
    "opcoes": [
      "Os marinheiros foram promovidos a oficiais e receberam indenização integral em 1911.",
      "A anistia foi descumprida: houve repressão severa, expulsões, prisões, mortes na Ilha das Cobras e deportações para a Amazônia.",
      "A Marinha foi dissolvida e substituída por uma guarda civil portuária.",
      "João Cândido foi nomeado Ministro da Marinha pelo presidente Hermes da Fonseca."
    ],
    "correta": 1,
    "explicacao": "Embora a chibata tenha sido abolida, o governo quebrou a promessa de anistia dias depois, perseguindo, prendendo, torturando e expulsando centenas de marinheiros."
  },
  {
    "id": 15,
    "modulo": "Módulo 5 - Decisão da Justiça sobre a Revolta da Chibata",
    "nivel": "Intermediário",
    "enunciado": "Por que a Revolta da Chibata voltou ao debate jurídico e institucional no Brasil contemporâneo?",
    "opcoes": [
      "Devido a ações judiciais e discussões sobre reparação histórica, direito à memória, pedido de desculpas estatal e reconhecimento de João Cândido como Herói da Pátria.",
      "Porque a Constituição de 1988 restabeleceu castigos físicos em navios de guerra.",
      "Por causa da privatização dos encouraçados Minas Geraes e São Paulo.",
      "Porque a Lei nº 11.756/2008 anulou a abolição dos castigos corporais."
    ],
    "correta": 0,
    "explicacao": "O tema envolve justiça de transição, memória histórica e responsabilidade do Estado pelas violações cometidas contra os marinheiros após a quebra da anistia de 1910."
  },
  {
    "id": 16,
    "modulo": "Módulo 6 - Protestos na Europa contra o Aumento do Custo de Vida",
    "nivel": "Básico",
    "enunciado": "Quais fatores econômicos combinaram-se para desencadear as ondas de protestos e greves contra o custo de vida em diversos países europeus?",
    "opcoes": [
      "Queda abrupta dos preços de imóveis e deflação prolongada de alimentos.",
      "Choque energético agravado pela Guerra na Ucrânia, inflação de itens básicos, estagnação salarial e crise habitacional.",
      "Fim completo do euro como moeda comum em todos os países da União Europeia.",
      "Excesso de oferta de mão de obra agrícola com redução dos custos de combustível."
    ],
    "correta": 1,
    "explicacao": "A perda do poder de compra na Europa foi impulsionada pelo encarecimento da energia e de alimentos, somado ao disparo dos aluguéis em grandes capitais e à defasagem dos salários frente à inflação."
  },
  {
    "id": 17,
    "modulo": "Módulo 6 - Protestos na Europa contra o Aumento do Custo de Vida",
    "nivel": "Intermediário",
    "enunciado": "Nos protestos que bloquearam rodovias em países como França, Alemanha e Bélgica, qual foi uma das principais pautas dos agricultores europeus?",
    "opcoes": [
      "A ampliação imediata de impostos sobre o diesel agrícola.",
      "A crítica ao aumento dos custos de produção, à concorrência de importados mais baratos e a exigências ambientais sem compensação financeira.",
      "O fim de todos os subsídios agrícolas da União Europeia.",
      "A substituição da agricultura europeia exclusivamente por importações da Ásia."
    ],
    "correta": 1,
    "explicacao": "Agricultores protestaram contra a pressão de custos (combustível e insumos), regras ambientais do Pacto Ecológico Europeu percebidas como onerosas e a entrada de produtos estrangeiros com menor custo regulatório."
  },
  {
    "id": 18,
    "modulo": "Módulo 6 - Protestos na Europa contra o Aumento do Custo de Vida",
    "nivel": "Intermediário",
    "enunciado": "Qual tem sido uma das principais consequências políticas da crise do custo de vida na União Europeia?",
    "opcoes": [
      "O desaparecimento completo de partidos populistas no Parlamento Europeu.",
      "O desgaste de partidos tradicionais e o avanço eleitoral de forças populistas e de extrema direita em diversos países-membros.",
      "A unificação de todos os sistemas previdenciários europeus em um único orçamento nacional.",
      "O encerramento das greves sindicais em setores de transporte e saúde."
    ],
    "correta": 1,
    "explicacao": "A insatisfação com a perda do poder de compra e a pressão sobre serviços públicos desgastou governos tradicionais e fortaleceu discursos populistas e eurocéticos em eleições nacionais e europeias."
  },
  {
    "id": 19,
    "modulo": "Módulo 1 - Avanços na Inteligência Artificial",
    "nivel": "Intermediário",
    "enunciado": "Qual característica diferencia os chamados \"agentes autônomos de IA\" de chatbots generativos convencionais?",
    "opcoes": [
      "Funcionam exclusivamente sem conexão com a internet ou bases de dados.",
      "Operam apenas por regras fixas programadas manualmente, sem aprendizado de máquina.",
      "Planejam etapas sequenciais, acionam ferramentas externas e executam fluxos de trabalho completos.",
      "Eliminam completamente a necessidade de validação humana em sistemas críticos."
    ],
    "correta": 2,
    "explicacao": "Agentes de IA combinam modelos de linguagem com planejamento em etapas e integração a ferramentas externas para executar tarefas de ponta a ponta, indo além da resposta a um único prompt."
  },
  {
    "id": 20,
    "modulo": "Módulo 1 - Avanços na Inteligência Artificial",
    "nivel": "Avançado",
    "enunciado": "No debate jurídico sobre treinamento de modelos de IA Generativa, qual é uma das principais controvérsias envolvendo propriedade intelectual?",
    "opcoes": [
      "O uso de grandes acervos de textos, imagens e músicas protegidos por direitos autorais no treinamento sem autorização prévia dos autores.",
      "A proibição internacional de utilizar IA para programação de software.",
      "A obrigatoriedade de registrar cada resposta gerada por IA como patente industrial.",
      "O impedimento técnico de modelos multimodais processarem voz e imagem simultaneamente."
    ],
    "correta": 0,
    "explicacao": "Empresas de mídia, artistas e escritores questionam judicialmente a coleta em massa de obras protegidas para treinar modelos comerciais sem licenciamento ou remuneração."
  },
  {
    "id": 21,
    "modulo": "Módulo 2 - Aprovação na ONU de Correções no Mapa-Múndi",
    "nivel": "Básico",
    "enunciado": "Na cartografia, qual é a diferença técnica entre uma projeção conforme e uma projeção equivalente?",
    "opcoes": [
      "A conforme representa apenas oceanos; a equivalente representa apenas continentes.",
      "A conforme preserva ângulos e formas locais; a equivalente preserva a proporção real das áreas dos territórios.",
      "A conforme elimina todas as distorções geométricas; a equivalente mantém apenas a distância exata entre polos.",
      "A conforme é usada exclusivamente pela ONU; a equivalente é restrita à navegação marítima."
    ],
    "correta": 1,
    "explicacao": "Projeções conformes (como Mercator) preservam ângulos e distorcem áreas; projeções equivalentes (como Equal Earth e Gall-Peters) mantêm a proporção real das áreas."
  },
  {
    "id": 22,
    "modulo": "Módulo 2 - Aprovação na ONU de Correções no Mapa-Múndi",
    "nivel": "Intermediário",
    "enunciado": "Qual organismo técnico da ONU atua na padronização global de dados geoespaciais e referências cartográficas entre os países-membros?",
    "opcoes": [
      "Conselho de Segurança da ONU.",
      "Tribunal Internacional de Justiça de Haia.",
      "Organização Mundial do Comércio (OMC).",
      "Comitê de Especialistas em Gestão Global de Informações Geoespaciais (UN-GGIM)."
    ],
    "correta": 3,
    "explicacao": "O UN-GGIM coordena padrões técnicos internacionais de dados geoespaciais e cartografia, em diálogo com demandas diplomáticas como as campanhas apoiadas pela União Africana."
  },
  {
    "id": 23,
    "modulo": "Módulo 3 - Proibição e Restrições às Bets no Brasil",
    "nivel": "Básico",
    "enunciado": "Qual órgão do Ministério da Fazenda passou a coordenar a autorização, a fiscalização e o encaminhamento de bloqueios de sites irregulares de apostas no Brasil?",
    "opcoes": [
      "Secretaria de Prêmios e Apostas (SPA), em articulação com a Anatel para o bloqueio de domínios irregulares.",
      "Instituto Brasileiro de Geografia e Estatística (IBGE).",
      "Comissão de Valores Mobiliários (CVM), de forma exclusiva.",
      "Tribunal Superior Eleitoral (TSE)."
    ],
    "correta": 0,
    "explicacao": "A Secretaria de Prêmios e Apostas (SPA) regula o licenciamento e o uso do domínio .bet.br, acionando a Anatel para tirar do ar operadoras não autorizadas."
  },
  {
    "id": 24,
    "modulo": "Módulo 3 - Proibição e Restrições às Bets no Brasil",
    "nivel": "Intermediário",
    "enunciado": "Em relação aos meios de pagamento e à publicidade no mercado regulamentado de bets no Brasil, qual restrição passou a ser exigida para conter o superendividamento?",
    "opcoes": [
      "Obrigatoriedade de pagamento exclusivo em dinheiro físico em casas lotéricas.",
      "Autorização para influenciadores prometerem retorno financeiro garantido em redes sociais.",
      "Proibição do uso de cartão de crédito para apostas e restrição rigorosa à publicidade direcionada a menores de 18 anos.",
      "Liberação de apostas para adolescentes a partir de 14 anos mediante cadastro simples."
    ],
    "correta": 2,
    "explicacao": "As normas vetam cartão de crédito e acesso a menores de 18 anos, enquanto investigações como a CPI das Bets apuram propaganda enganosa e promessas de ganho fácil."
  },
  {
    "id": 25,
    "modulo": "Módulo 4 - El Niño Extremo e Desastres Climáticos no Sul do Brasil",
    "nivel": "Básico",
    "enunciado": "Qual é a principal diferença física entre os fenômenos climáticos El Niño e La Niña?",
    "opcoes": [
      "El Niño ocorre no Oceano Atlântico Sul; La Niña ocorre no Oceano Índico.",
      "El Niño caracteriza-se pelo aquecimento anormal das águas do Pacífico Equatorial; La Niña corresponde ao resfriamento anormal dessa mesma região.",
      "El Niño provoca exclusivamente ondas de frio polar; La Niña provoca apenas furacões no Mediterrâneo.",
      "El Niño é um fenômeno exclusivamente artificial; La Niña é resultado do derretimento das geleiras andinas."
    ],
    "correta": 1,
    "explicacao": "Ambos compõem o ciclo ENOS no Oceano Pacífico Equatorial: o aquecimento (El Niño) tende a aumentar chuvas no Sul do Brasil, enquanto o resfriamento (La Niña) tende a gerar estiagem na região."
  },
  {
    "id": 26,
    "modulo": "Módulo 4 - El Niño Extremo e Desastres Climáticos no Sul do Brasil",
    "nivel": "Avançado",
    "enunciado": "Além do volume excepcional de chuvas na Serra Gaúcha e na Bacia do Guaíba, quais vulnerabilidades urbanas ficaram expostas na tragédia de 2024 no Rio Grande do Sul?",
    "opcoes": [
      "Ausência total de rios perenes na Região Metropolitana de Porto Alegre.",
      "Excesso de áreas de mata ciliar preservadas impedindo o escoamento das águas.",
      "Subdimensionamento exclusivo das rodovias federais do Nordeste brasileiro.",
      "Falhas de manutenção em sistemas de proteção contra cheias (diques e casas de bombas) e ocupação histórica de áreas de várzea."
    ],
    "correta": 3,
    "explicacao": "A tragédia combinou extremo climático com falhas de manutenção nos sistemas antienchente, impermeabilização do solo e ocupação urbana em planícies de inundação."
  },
  {
    "id": 27,
    "modulo": "Módulo 5 - Decisão da Justiça sobre a Revolta da Chibata",
    "nivel": "Básico",
    "enunciado": "Qual episódio funcionou como estopim imediato para a deflagração da Revolta da Chibata em novembro de 1910?",
    "opcoes": [
      "A condenação do marinheiro Marcelino Rodrigues Menezes a 250 chibatadas a bordo do encouraçado Minas Geraes.",
      "A decretação da Lei Áurea pelo governo imperial no Rio de Janeiro.",
      "O fechamento do Congresso Nacional durante o Estado Novo.",
      "O afundamento de navios mercantes brasileiros durante a Segunda Guerra Mundial."
    ],
    "correta": 0,
    "explicacao": "A punição brutal de 250 chibatadas aplicada a Marcelino Rodrigues Menezes precipitou o levante dos marinheiros sob liderança de João Cândido durante o governo Hermes da Fonseca."
  },
  {
    "id": 28,
    "modulo": "Módulo 5 - Decisão da Justiça sobre a Revolta da Chibata",
    "nivel": "Intermediário",
    "enunciado": "O que determinou a Lei nº 11.756/2008 em relação aos participantes da Revolta da Chibata?",
    "opcoes": [
      "Revogou a abolição dos castigos físicos nas Forças Armadas brasileiras.",
      "Determinou a reintegração imediata dos navios da época ao acervo da Marinha mercante.",
      "Concedeu anistia política post mortem a João Cândido Felisberto e aos demais participantes do movimento, sem efeitos financeiros retroativos.",
      "Arquivou definitivamente todas as discussões sobre memória histórica da Primeira República."
    ],
    "correta": 2,
    "explicacao": "A Lei nº 11.756/2008 reconheceu a anistia política post mortem aos marinheiros, mas o debate sobre reparação estatal e inscrição de João Cândido no Livro dos Heróis da Pátria seguiu em disputas judiciais e institucionais."
  },
  {
    "id": 29,
    "modulo": "Módulo 6 - Protestos na Europa contra o Aumento do Custo de Vida",
    "nivel": "Básico",
    "enunciado": "Em grandes capitais europeias como Lisboa, Madri, Barcelona e Paris, qual fator agravou diretamente os protestos contra o custo de vida?",
    "opcoes": [
      "A redução drástica do turismo internacional e o excesso de imóveis gratuitos.",
      "A crise habitacional, com disparo dos aluguéis acima dos salários locais devido à especulação imobiliária e ao turismo de massa.",
      "A substituição da jornada semanal de trabalho por trabalho voluntário obrigatório.",
      "A proibição de sindicatos em todos os países da Zona do Euro."
    ],
    "correta": 1,
    "explicacao": "O encarecimento severo da moradia, pressionado por aluguéis de curta temporada e especulação imobiliária, tornou-se um dos principais focos de mobilização urbana na Europa."
  },
  {
    "id": 30,
    "modulo": "Módulo 6 - Protestos na Europa contra o Aumento do Custo de Vida",
    "nivel": "Avançado",
    "enunciado": "Que dilema estrutural os governos da União Europeia enfrentam ao tentar responder às manifestações pelo custo de vida?",
    "opcoes": [
      "Escolher entre abandonar o uso de energia elétrica ou fechar portos marítimos.",
      "Impedir a entrada de alimentos produzidos dentro da própria União Europeia.",
      "Eliminar completamente a cobrança de impostos para financiar o sistema de saúde.",
      "Conciliar a preservação do Estado de Bem-Estar Social e subsídios à população com restrições fiscais, envelhecimento populacional, gastos em defesa e metas do Pacto Ecológico Europeu."
    ],
    "correta": 3,
    "explicacao": "Os governos europeus lidam com pressões orçamentárias simultâneas (previdência, defesa, transição energética e subsídios sociais), cenário que também alimenta a polarização política no bloco."
  }
];
