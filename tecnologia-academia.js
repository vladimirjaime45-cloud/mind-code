
/* =========================================================
   MIND CODE — ACADEMIA DE FUNDAMENTOS DA INFORMÁTICA
   10 aulas | Teoria | Exemplos | Exercícios | Projetos | Quiz
   Integração com o sistema de XP e progresso já existente.
========================================================= */

(() => {
  'use strict';

  const aulas = [
    {
      id: 'introducao',
      icon: '🖥️',
      title: 'Introdução à informática',
      summary: 'Conheça a informática, os dados, a informação e o funcionamento básico de um computador.',
      duration: '25–35 minutos',
      objective: 'Compreender o que é informática, identificar as etapas do processamento de dados e reconhecer a sua importância no quotidiano.',
      sections: [
        {
          title: '1. O que é informática?',
          text: [
            'A informática é a área do conhecimento que estuda o tratamento automático da informação através de computadores e outros dispositivos tecnológicos. Envolve a recolha, organização, processamento, armazenamento e transmissão de dados.',
            'A palavra informática está relacionada com informação e automática. O seu objetivo é utilizar sistemas tecnológicos para executar tarefas, resolver problemas, facilitar o trabalho humano e melhorar a comunicação.',
            'A informática está presente em quase todas as áreas da sociedade: educação, saúde, comércio, indústria, agricultura, transportes, comunicação e investigação científica.'
          ]
        },
        {
          title: '2. Dados e informação',
          text: [
            'Dado é um elemento isolado que pode representar um número, uma palavra, uma imagem, um som ou outro registo. Por si só, um dado nem sempre transmite uma mensagem completa.',
            'Informação é o resultado da organização e interpretação de dados, permitindo compreender uma situação ou tomar uma decisão.',
            'Exemplo: os números 12, 15 e 18 são dados. Quando sabemos que representam as idades de três alunos, passam a fornecer informação sobre a idade dos estudantes.'
          ]
        },
        {
          title: '3. Como funciona um sistema informático?',
          text: [
            'Um sistema informático combina hardware, software, dados e utilizadores para executar determinadas tarefas. O hardware corresponde à parte física; o software contém as instruções; os dados são os elementos tratados pelo sistema.',
            'O funcionamento básico pode ser explicado através de quatro etapas: entrada, processamento, saída e armazenamento.',
            'Na entrada, o sistema recebe dados. No processamento, executa instruções. Na saída, apresenta resultados. No armazenamento, guarda os dados e resultados para utilização posterior.'
          ],
          points: [
            'Entrada: teclado, rato, microfone, câmara ou sensores.',
            'Processamento: CPU e outros componentes executam instruções.',
            'Saída: monitor, impressora, altifalante ou outro dispositivo.',
            'Armazenamento: SSD, disco rígido, pen drive ou cartão de memória.'
          ]
        },
        {
          title: '4. Importância da informática',
          text: [
            'Na educação, facilita o acesso ao conhecimento e permite utilizar plataformas de aprendizagem. Na saúde, ajuda a gerir registos e apoiar exames. No comércio, facilita pagamentos, controlo de stock e gestão de vendas.',
            'Na indústria e na engenharia, os computadores ajudam a desenhar, calcular, simular e controlar máquinas. Na agricultura, podem apoiar a monitorização das culturas e a gestão dos recursos.',
            'Apesar das vantagens, a informática também exige responsabilidade. É necessário proteger informações pessoais, verificar dados, utilizar programas confiáveis e considerar os efeitos da tecnologia sobre as pessoas.'
          ]
        }
      ],
      example: {
        title: 'Exemplo: registar uma venda numa papelaria',
        steps: [
          'Entrada: o funcionário introduz o produto e a quantidade.',
          'Processamento: o sistema consulta o preço e calcula o total.',
          'Saída: o preço aparece no ecrã e o recibo pode ser impresso.',
          'Armazenamento: a venda fica registada para consulta posterior.'
        ]
      },
      exercise: {
        prompt: 'Escolha uma atividade realizada num computador ou telemóvel e identifique as etapas do processamento da informação.',
        steps: [
          'Identifique os dados introduzidos.',
          'Explique o que o dispositivo processa.',
          'Indique o resultado apresentado.',
          'Explique que informação poderá ficar armazenada.'
        ]
      },
      project: {
        title: 'Mapa de um processo digital',
        description: 'Desenhe ou escreva um esquema simples que demonstre como um sistema informático resolve uma tarefa do quotidiano.',
        steps: [
          'Escolha uma tarefa, como enviar uma mensagem ou registar uma venda.',
          'Indique os elementos de entrada.',
          'Explique o processamento e a saída.',
          'Identifique o que precisa de ser armazenado.'
        ]
      },
      quiz: [
        {
          q: 'Qual é o principal objetivo da informática?',
          a: ['Apenas reparar computadores.', 'Tratar informações de forma automática utilizando sistemas tecnológicos.', 'Somente fabricar telemóveis.', 'Substituir todas as atividades humanas.'],
          c: 1,
          e: 'A informática permite recolher, processar, armazenar e transmitir informação através de sistemas tecnológicos.'
        },
        {
          q: 'O que é um dado?',
          a: ['Uma informação sempre completa.', 'Um elemento ou registo que pode ser tratado.', 'Um componente físico do computador.', 'Um sistema operativo.'],
          c: 1,
          e: 'Um dado é um registo isolado, que pode adquirir significado quando interpretado num contexto.'
        },
        {
          q: 'Qual é a sequência básica do processamento?',
          a: ['Saída, entrada e desligamento.', 'Entrada, processamento, saída e armazenamento.', 'Armazenamento, impressão e eliminação.', 'Internet, teclado e monitor.'],
          c: 1,
          e: 'O modelo introdutório organiza o funcionamento em entrada, processamento, saída e armazenamento.'
        },
        {
          q: 'Qual destes é um dispositivo de entrada?',
          a: ['Monitor.', 'Altifalante.', 'Teclado.', 'Projector.'],
          c: 2,
          e: 'O teclado envia dados e comandos para o computador.'
        },
        {
          q: 'Qual é uma aplicação da informática na agricultura?',
          a: ['Impedir alterações climáticas.', 'Apoiar o registo e a monitorização da produção.', 'Eliminar todas as pragas automaticamente.', 'Dispensar qualquer planeamento.'],
          c: 1,
          e: 'Sistemas informáticos podem ajudar a monitorizar culturas, registar dados e planear atividades agrícolas.'
        }
      ]
    },

    {
      id: 'historia',
      icon: '🕰️',
      title: 'História e evolução dos computadores',
      summary: 'Conheça a evolução dos instrumentos de cálculo até aos computadores e dispositivos modernos.',
      duration: '25–35 minutos',
      objective: 'Reconhecer as principais etapas da evolução dos computadores e compreender a importância dos avanços tecnológicos.',
      sections: [
        {
          title: '1. Os primeiros instrumentos de cálculo',
          text: [
            'A necessidade de contar e calcular existe desde as primeiras civilizações. Antes dos computadores, as pessoas utilizavam pedras, marcas, tabelas e instrumentos mecânicos para realizar cálculos.',
            'Um dos instrumentos mais conhecidos é o ábaco, utilizado para representar quantidades e facilitar operações matemáticas.',
            'Com o desenvolvimento da matemática, surgiram máquinas mecânicas destinadas a realizar cálculos de forma mais rápida e organizada.'
          ]
        },
        {
          title: '2. Os primeiros computadores eletrónicos',
          text: [
            'Os primeiros computadores eletrónicos eram máquinas de grandes dimensões, caras e com elevado consumo de energia. Alguns utilizavam válvulas eletrónicas para realizar operações.',
            'Estas máquinas eram utilizadas principalmente em instituições de investigação, governos, universidades e organizações que necessitavam de realizar cálculos complexos.',
            'Apesar das limitações, contribuíram para o desenvolvimento da computação moderna.'
          ]
        },
        {
          title: '3. Transístores e circuitos integrados',
          text: [
            'O desenvolvimento do transístor permitiu substituir muitas válvulas eletrónicas, tornando os circuitos mais pequenos, eficientes e confiáveis.',
            'Mais tarde, os circuitos integrados permitiram reunir vários componentes eletrónicos num único pequeno circuito.',
            'O microprocessador integrou funções centrais de processamento num chip, contribuindo para a expansão dos computadores pessoais.'
          ]
        },
        {
          title: '4. Computadores pessoais e Internet',
          text: [
            'Com a redução do tamanho e do custo dos equipamentos, os computadores começaram a chegar às casas, escolas e empresas.',
            'A expansão das redes e da Internet transformou a forma como as pessoas comunicam, estudam, trabalham e partilham informações.',
            'Posteriormente, os computadores portáteis, tablets e smartphones tornaram a tecnologia mais acessível e móvel.'
          ]
        },
        {
          title: '5. A evolução continua',
          text: [
            'Atualmente, encontramos computadores em automóveis, equipamentos médicos, máquinas industriais, sistemas de segurança e dispositivos domésticos.',
            'A robótica, a inteligência artificial, a computação em nuvem e a Internet das Coisas representam áreas importantes do desenvolvimento tecnológico.',
            'O futuro da computação dependerá também da segurança, da acessibilidade, da sustentabilidade e da utilização responsável dos recursos.'
          ]
        }
      ],
      example: {
        title: 'Exemplo: da máquina de grandes dimensões ao smartphone',
        steps: [
          'As primeiras máquinas eletrónicas ocupavam grandes espaços.',
          'Os transístores e circuitos integrados permitiram reduzir dimensões.',
          'Os microprocessadores contribuíram para os computadores pessoais.',
          'Os dispositivos móveis tornaram a computação portátil.'
        ]
      },
      exercise: {
        prompt: 'Compare um computador antigo com um computador ou telemóvel moderno.',
        steps: [
          'Compare o tamanho dos equipamentos.',
          'Compare o consumo de energia.',
          'Indique diferenças de velocidade e capacidade.',
          'Explique uma mudança provocada pela evolução tecnológica.'
        ]
      },
      project: {
        title: 'Linha do tempo da computação',
        description: 'Construa uma linha do tempo que apresente os principais momentos da evolução dos computadores.',
        steps: [
          'Inclua o ábaco e as primeiras máquinas mecânicas.',
          'Apresente a utilização de válvulas e transístores.',
          'Inclua circuitos integrados e microprocessadores.',
          'Termine com computadores atuais, Internet e inteligência artificial.'
        ]
      },
      quiz: [
        {
          q: 'Qual instrumento foi utilizado historicamente para auxiliar cálculos?',
          a: ['Roteador.', 'Ábaco.', 'Impressora.', 'Unidade SSD.'],
          c: 1,
          e: 'O ábaco é um instrumento antigo utilizado para representar quantidades e efetuar operações.'
        },
        {
          q: 'Qual era uma característica comum dos primeiros computadores eletrónicos?',
          a: ['Eram extremamente pequenos.', 'Não precisavam de energia.', 'Tinham grandes dimensões e elevado consumo.', 'Funcionavam sem instruções.'],
          c: 2,
          e: 'Muitos computadores eletrónicos iniciais eram grandes, caros e consumiam muita energia.'
        },
        {
          q: 'Qual foi uma vantagem dos transístores?',
          a: ['Aumentar o tamanho das máquinas.', 'Permitir circuitos menores e mais eficientes.', 'Eliminar o software.', 'Substituir a Internet.'],
          c: 1,
          e: 'Os transístores permitiram desenvolver circuitos mais compactos, eficientes e confiáveis.'
        },
        {
          q: 'O que contribuiu para o desenvolvimento dos computadores pessoais?',
          a: ['Aumento das dimensões.', 'Integração de componentes e redução de custos.', 'Eliminação dos microprocessadores.', 'Fim dos sistemas operativos.'],
          c: 1,
          e: 'A evolução dos componentes permitiu criar computadores menores e mais acessíveis.'
        },
        {
          q: 'O que é a computação em nuvem?',
          a: ['Utilizar apenas computadores sem Internet.', 'Aceder a serviços e recursos disponibilizados por servidores através da rede.', 'Guardar todos os dados em papel.', 'Utilizar exclusivamente discos rígidos locais.'],
          c: 1,
          e: 'A computação em nuvem disponibiliza recursos e aplicações através de servidores acessíveis pela rede.'
        }
      ]
    },

    {
      id: 'hardware',
      icon: '🧩',
      title: 'Hardware e seus componentes',
      summary: 'Identifique os componentes físicos de um computador e compreenda as suas funções.',
      duration: '30–40 minutos',
      objective: 'Distinguir os principais componentes de hardware e explicar a função de cada um.',
      sections: [
        {
          title: '1. O que é hardware?',
          text: [
            'Hardware é o conjunto de componentes físicos de um sistema informático. São as partes que podemos observar e tocar, como processadores, placas eletrónicas, teclados, monitores, cabos e conectores.',
            'O hardware necessita de software para receber instruções e executar diferentes tarefas.'
          ]
        },
        {
          title: '2. Processador (CPU)',
          text: [
            'A CPU, ou Unidade Central de Processamento, executa instruções e realiza operações fundamentais do computador.',
            'É frequentemente chamada de cérebro do computador, mas o seu funcionamento depende da comunicação com os restantes componentes.',
            'A velocidade e a eficiência de um processador dependem de diferentes características, como arquitetura, núcleos, frequência e tipo de tarefa.'
          ]
        },
        {
          title: '3. Memória RAM e armazenamento',
          text: [
            'A memória RAM guarda temporariamente os dados e as instruções que estão a ser utilizados pelo sistema. É uma memória volátil, normalmente perdendo o seu conteúdo quando o equipamento é desligado.',
            'O armazenamento, como SSD ou disco rígido, guarda ficheiros e programas mesmo depois de desligar o computador.',
            'RAM e armazenamento têm funções diferentes e não devem ser confundidos.'
          ]
        },
        {
          title: '4. Placa-mãe, GPU e fonte de alimentação',
          text: [
            'A placa-mãe liga os principais componentes e permite a comunicação entre eles.',
            'A GPU é responsável pelo processamento gráfico e pode acelerar determinadas tarefas de cálculo.',
            'A fonte de alimentação fornece energia adequada aos componentes. Os sistemas de ventilação e dissipação ajudam a controlar a temperatura.'
          ]
        },
        {
          title: '5. Periféricos',
          text: [
            'Periféricos são dispositivos ligados ao computador para permitir a entrada ou saída de informação.',
            'Teclado, rato, microfone e scanner são exemplos de dispositivos de entrada. Monitor, impressora e altifalante são exemplos de saída.',
            'Alguns periféricos, como ecrãs táteis, podem cumprir simultaneamente funções de entrada e saída.'
          ]
        }
      ],
      example: {
        title: 'Exemplo: computador utilizado para estudar',
        steps: [
          'A CPU executa o sistema e os programas.',
          'A RAM mantém os programas em utilização.',
          'O SSD guarda documentos e aplicações.',
          'O monitor apresenta os conteúdos.',
          'O teclado e o rato permitem interagir com o computador.'
        ]
      },
      exercise: {
        prompt: 'Observe um computador e identifique os seus principais componentes.',
        steps: [
          'Identifique o processador e a memória RAM através de imagens ou documentação.',
          'Descubra a função da placa-mãe.',
          'Diferencie SSD e RAM.',
          'Classifique os periféricos de entrada e saída.'
        ]
      },
      project: {
        title: 'Mapa de componentes de um computador',
        description: 'Desenhe ou construa um esquema simplificado de um computador, indicando os seus principais componentes.',
        steps: [
          'Desenhe a estrutura do computador.',
          'Identifique pelo menos seis componentes.',
          'Escreva a função de cada componente.',
          'Indique dois cuidados necessários para preservar o equipamento.'
        ]
      },
      quiz: [
        {
          q: 'O que é hardware?',
          a: ['Conjunto de programas.', 'Conjunto de componentes físicos.', 'Um sistema operativo.', 'Uma aplicação de Internet.'],
          c: 1,
          e: 'Hardware corresponde às partes físicas de um sistema informático.'
        },
        {
          q: 'Qual é a função principal da CPU?',
          a: ['Armazenar ficheiros permanentemente.', 'Executar instruções e processar operações.', 'Imprimir documentos.', 'Fornecer ligação Wi-Fi.'],
          c: 1,
          e: 'A CPU executa instruções e coordena diversas operações do sistema.'
        },
        {
          q: 'O que acontece normalmente à RAM quando o computador é desligado?',
          a: ['Guarda todos os dados permanentemente.', 'O conteúdo é perdido.', 'Transforma-se num SSD.', 'Passa a funcionar como impressora.'],
          c: 1,
          e: 'A RAM é volátil e necessita de energia para manter os dados.'
        },
        {
          q: 'Qual componente liga os principais componentes do computador?',
          a: ['Placa-mãe.', 'Rato.', 'Monitor.', 'Altifalante.'],
          c: 0,
          e: 'A placa-mãe permite a ligação e a comunicação entre vários componentes.'
        },
        {
          q: 'Qual conjunto apresenta apenas dispositivos de entrada?',
          a: ['Monitor e impressora.', 'Teclado e microfone.', 'Projector e altifalante.', 'Monitor e colunas.'],
          c: 1,
          e: 'Teclado e microfone enviam dados para o computador.'
        }
      ]
    },

    {
      id: 'software',
      icon: '💿',
      title: 'Software e tipos de programas',
      summary: 'Aprenda o que é software e conheça sistemas, aplicações, drivers e firmware.',
      duration: '25–35 minutos',
      objective: 'Explicar o conceito de software e distinguir os principais tipos de programas.',
      sections: [
        {
          title: '1. O que é software?',
          text: [
            'Software é o conjunto de programas, instruções e dados que orienta o funcionamento de um computador ou dispositivo eletrónico.',
            'Ao contrário do hardware, o software não é uma peça física. É executado pelo hardware e permite que o utilizador realize tarefas.',
            'Sistemas operativos, navegadores, editores de texto e jogos são exemplos de software.'
          ]
        },
        {
          title: '2. Software de sistema',
          text: [
            'O software de sistema controla os recursos do equipamento e fornece os serviços necessários para executar outros programas.',
            'O sistema operativo é um dos principais exemplos. Ele administra processador, memória, ficheiros, dispositivos e contas de utilizador.',
            'Existem também ferramentas de manutenção e outros componentes que apoiam o funcionamento do sistema.'
          ]
        },
        {
          title: '3. Software de aplicação',
          text: [
            'Os programas de aplicação são desenvolvidos para realizar tarefas específicas do utilizador.',
            'Existem aplicações para escrever documentos, editar imagens, comunicar, estudar, calcular, navegar na Internet e gerir atividades profissionais.',
            'Cada aplicação utiliza os recursos disponibilizados pelo sistema operativo e pelo hardware.'
          ]
        },
        {
          title: '4. Drivers e firmware',
          text: [
            'Driver é um programa que permite ao sistema operativo comunicar com determinado dispositivo, como uma impressora ou placa gráfica.',
            'Firmware é um software incorporado num dispositivo eletrónico, responsável pelo controlo de determinadas funções internas.',
            'Atualizações de drivers e firmware devem ser realizadas através de fontes confiáveis e seguindo as instruções do fabricante.'
          ]
        },
        {
          title: '5. Licenças e atualizações',
          text: [
            'Os programas podem ter diferentes licenças. Alguns são proprietários, outros são livres ou de código aberto, de acordo com as condições da respetiva licença.',
            'As atualizações podem corrigir erros, melhorar o desempenho e reforçar a segurança.',
            'É importante instalar programas de fontes confiáveis e verificar a origem dos ficheiros antes de os executar.'
          ]
        }
      ],
      example: {
        title: 'Exemplo: imprimir um documento',
        steps: [
          'O utilizador abre um editor de texto.',
          'O sistema operativo administra o ficheiro e a fila de impressão.',
          'O driver comunica com a impressora.',
          'O firmware controla as funções internas da impressora.'
        ]
      },
      exercise: {
        prompt: 'Escolha cinco programas que conhece e tente classificar cada um.',
        steps: [
          'Anote o nome de cada programa.',
          'Explique a sua finalidade.',
          'Indique se é software de sistema ou aplicação.',
          'Pesquise como obter atualizações de forma segura.'
        ]
      },
      project: {
        title: 'Ficha técnica de software',
        description: 'Crie uma ficha de apresentação de um programa que utiliza frequentemente.',
        steps: [
          'Indique o nome do programa.',
          'Explique a sua principal finalidade.',
          'Indique o sistema operativo compatível.',
          'Explique como obter atualizações seguras.'
        ]
      },
      quiz: [
        {
          q: 'O que é software?',
          a: ['A parte física do computador.', 'O conjunto de programas e instruções.', 'A fonte de alimentação.', 'O teclado.'],
          c: 1,
          e: 'Software é o conjunto de programas e instruções que orienta o funcionamento do sistema.'
        },
        {
          q: 'Qual é um exemplo de software de sistema?',
          a: ['Sistema operativo.', 'Cabo HDMI.', 'Rato.', 'Monitor.'],
          c: 0,
          e: 'O sistema operativo administra os recursos do computador e oferece serviços aos programas.'
        },
        {
          q: 'Para que serve um driver?',
          a: ['Aumentar fisicamente a RAM.', 'Permitir a comunicação entre o sistema e um dispositivo.', 'Substituir a fonte de alimentação.', 'Criar documentos automaticamente.'],
          c: 1,
          e: 'O driver permite ao sistema operativo controlar e comunicar com determinado dispositivo.'
        },
        {
          q: 'O que é firmware?',
          a: ['Um documento de texto.', 'Software incorporado num dispositivo eletrónico.', 'Uma rede social.', 'Uma pasta de ficheiros.'],
          c: 1,
          e: 'Firmware é software incorporado num equipamento para controlar funções específicas.'
        },
        {
          q: 'Qual é uma boa prática ao instalar programas?',
          a: ['Executar qualquer ficheiro recebido.', 'Desativar todas as proteções.', 'Utilizar fontes oficiais ou confiáveis.', 'Ignorar as atualizações.'],
          c: 2,
          e: 'Instalar programas de fontes confiáveis reduz os riscos de executar software malicioso.'
        }
      ]
    },

    {
      id: 'sistemas-operacionais',
      icon: '⚙️',
      title: 'Sistemas operativos',
      summary: 'Descubra como Windows, Linux, Android e outros sistemas controlam os dispositivos.',
      duration: '30–40 minutos',
      objective: 'Identificar as funções de um sistema operativo e compreender a gestão de recursos, ficheiros e utilizadores.',
      sections: [
        {
          title: '1. O que é um sistema operativo?',
          text: [
            'O sistema operativo é o software principal que administra os recursos de um computador ou dispositivo e permite executar aplicações.',
            'É responsável por criar uma ligação entre o utilizador, os programas e o hardware.',
            'Windows, Linux, macOS, Android e iOS são exemplos de sistemas operativos.'
          ]
        },
        {
          title: '2. Gestão de recursos',
          text: [
            'O sistema operativo controla a utilização do processador, da memória, do armazenamento e dos dispositivos ligados.',
            'Também administra processos, que são programas em execução. Quando abrimos várias aplicações, o sistema distribui os recursos necessários para que possam funcionar.',
            'Uma gestão adequada ajuda o equipamento a executar diferentes tarefas de forma organizada.'
          ]
        },
        {
          title: '3. Ficheiros, contas e permissões',
          text: [
            'O sistema operativo organiza ficheiros e pastas, permitindo criar, editar, mover e eliminar documentos.',
            'As contas de utilizador identificam as pessoas que utilizam o equipamento. As permissões controlam quais operações cada conta pode realizar.',
            'É importante utilizar permissões administrativas apenas quando forem necessárias.'
          ]
        },
        {
          title: '4. Interfaces gráficas e linha de comandos',
          text: [
            'A interface gráfica permite trabalhar através de janelas, ícones, menus e botões.',
            'A linha de comandos permite executar instruções escritas. No Windows existem ferramentas como PowerShell e Prompt de Comando.',
            'Ambas as interfaces podem executar diferentes tarefas, sendo cada uma mais adequada a determinados trabalhos.'
          ]
        },
        {
          title: '5. Atualizações e compatibilidade',
          text: [
            'Os sistemas operativos recebem atualizações para corrigir erros, melhorar funcionalidades e reforçar a segurança.',
            'Antes de uma atualização importante, é recomendável verificar os requisitos do equipamento e guardar cópias de segurança dos ficheiros importantes.',
            'A compatibilidade também é importante: nem todos os programas funcionam em todos os sistemas.'
          ]
        }
      ],
      example: {
        title: 'Exemplo: abrir um programa e guardar um ficheiro',
        steps: [
          'O utilizador inicia o programa.',
          'O sistema operativo carrega o programa na memória.',
          'O utilizador cria ou altera o documento.',
          'O sistema verifica as permissões e guarda o ficheiro.'
        ]
      },
      exercise: {
        prompt: 'Identifique o sistema operativo do dispositivo que utiliza.',
        steps: [
          'Descubra o nome do sistema operativo.',
          'Identifique a versão instalada.',
          'Localize a área de armazenamento.',
          'Encontre onde são realizadas as atualizações.'
        ]
      },
      project: {
        title: 'Guia de primeiros passos',
        description: 'Crie um pequeno guia para alguém que está a aprender a utilizar o sistema operativo que conhece.',
        steps: [
          'Explique como abrir e fechar programas.',
          'Mostre como criar uma pasta.',
          'Explique como guardar um documento.',
          'Inclua um conselho sobre contas e segurança.'
        ]
      },
      quiz: [
        {
          q: 'Qual é uma função central de um sistema operativo?',
          a: ['Administrar recursos e oferecer serviços aos programas.', 'Substituir todos os componentes físicos.', 'Garantir que a Internet nunca falhe.', 'Criar automaticamente todos os programas.'],
          c: 0,
          e: 'O sistema operativo administra recursos como processador, memória, armazenamento e dispositivos.'
        },
        {
          q: 'O que é um processo?',
          a: ['Uma pasta vazia.', 'Um programa em execução.', 'Um cabo de rede.', 'Uma peça do monitor.'],
          c: 1,
          e: 'Um processo corresponde a uma instância de um programa em execução.'
        },
        {
          q: 'Para que servem as permissões de utilizador?',
          a: ['Controlar o acesso a ficheiros e recursos.', 'Aumentar o tamanho do monitor.', 'Alterar a tensão elétrica.', 'Eliminar todas as palavras-passe.'],
          c: 0,
          e: 'As permissões definem quais operações uma conta pode realizar.'
        },
        {
          q: 'Qual destas ferramentas é uma linha de comandos do Windows?',
          a: ['PowerShell.', 'Papel de parede.', 'Altifalante.', 'Monitor.'],
          c: 0,
          e: 'PowerShell permite executar comandos e automatizar tarefas no Windows.'
        },
        {
          q: 'O que é recomendável antes de uma grande atualização?',
          a: ['Apagar todos os ficheiros.', 'Fazer uma cópia de segurança dos dados importantes.', 'Desativar a proteção permanentemente.', 'Desligar os componentes internos.'],
          c: 1,
          e: 'Uma cópia de segurança ajuda a recuperar os dados caso ocorra algum problema durante a atualização.'
        }
      ]
    },

    {
      id: 'arquivos-armazenamento',
      icon: '🗂️',
      title: 'Ficheiros, pastas e armazenamento',
      summary: 'Organize documentos, compreenda extensões e conheça os diferentes meios de armazenamento.',
      duration: '25–35 minutos',
      objective: 'Identificar tipos de ficheiros, criar estruturas de pastas e distinguir armazenamento de memória RAM.',
      sections: [
        {
          title: '1. Ficheiros e pastas',
          text: [
            'Um ficheiro é uma unidade que guarda informação, como documentos, imagens, áudio, vídeos ou programas.',
            'Uma pasta é utilizada para organizar ficheiros e outras pastas. Uma boa organização facilita encontrar documentos e administrar projetos.',
            'Os sistemas operativos permitem criar, copiar, mover, renomear e eliminar ficheiros e pastas.'
          ]
        },
        {
          title: '2. Nomes e extensões',
          text: [
            'O nome de um ficheiro ajuda a identificar o seu conteúdo. A extensão aparece normalmente depois do último ponto e indica o formato utilizado.',
            'Exemplos: .pdf para documentos PDF; .jpg e .png para imagens; .mp3 para áudio; .mp4 para vídeo; .txt para texto simples; .html para páginas web.',
            'A extensão não garante que o ficheiro seja seguro. É importante verificar a origem antes de abrir ficheiros desconhecidos.'
          ]
        },
        {
          title: '3. Tipos de armazenamento',
          text: [
            'O armazenamento interno inclui dispositivos como SSD e disco rígido. Estes mantêm os ficheiros mesmo quando o computador é desligado.',
            'Dispositivos removíveis, como pen drives e cartões de memória, permitem transportar ficheiros entre equipamentos.',
            'O armazenamento em nuvem utiliza servidores remotos, acessíveis através da rede, para guardar e sincronizar documentos.'
          ]
        },
        {
          title: '4. Diferença entre RAM e armazenamento',
          text: [
            'A memória RAM é utilizada temporariamente durante a execução dos programas. É uma memória volátil, cujo conteúdo normalmente desaparece quando o equipamento perde energia.',
            'O SSD e o disco rígido são dispositivos de armazenamento persistente. Permitem guardar documentos, aplicações e o sistema operativo.',
            'Ter muito espaço de armazenamento não significa necessariamente ter muita memória RAM: são recursos diferentes.'
          ]
        },
        {
          title: '5. Organização e cópias de segurança',
          text: [
            'Utilize nomes claros e pastas organizadas por assunto, disciplina ou projeto. Evite guardar todos os documentos numa única pasta sem identificação.',
            'As cópias de segurança, também chamadas backups, ajudam a recuperar ficheiros perdidos ou danificados.',
            'Para informações importantes, mantenha cópias separadas do dispositivo principal e verifique se podem ser recuperadas.'
          ]
        }
      ],
      example: {
        title: 'Exemplo: organizar um trabalho escolar',
        steps: [
          'Crie uma pasta chamada Trabalhos.',
          'Dentro dela, crie uma pasta para cada disciplina.',
          'Utilize nomes claros para os documentos.',
          'Mantenha uma cópia de segurança noutro local.'
        ]
      },
      exercise: {
        prompt: 'Organize uma pequena pasta de estudo ou projeto no seu computador.',
        steps: [
          'Crie uma pasta principal.',
          'Crie subpastas para diferentes assuntos.',
          'Renomeie alguns documentos.',
          'Identifique o formato de cinco ficheiros.'
        ]
      },
      project: {
        title: 'Estrutura digital de um projeto',
        description: 'Crie uma estrutura de pastas para organizar os materiais de um projeto pessoal.',
        steps: [
          'Crie uma pasta principal.',
          'Adicione subpastas para documentos, imagens e código.',
          'Estabeleça uma regra para nomear ficheiros.',
          'Defina como e onde fará cópias de segurança.'
        ]
      },
      quiz: [
        {
          q: 'Qual é a função principal de uma pasta?',
          a: ['Organizar ficheiros e outras pastas.', 'Executar programas automaticamente.', 'Aumentar a memória RAM.', 'Fornecer energia.'],
          c: 0,
          e: 'As pastas organizam os ficheiros e outras pastas.'
        },
        {
          q: 'O que indica normalmente a extensão .pdf?',
          a: ['Um ficheiro de áudio.', 'Um documento PDF.', 'Um ficheiro de vídeo.', 'Um dispositivo de armazenamento.'],
          c: 1,
          e: 'A extensão .pdf está associada ao formato Portable Document Format.'
        },
        {
          q: 'Qual é a diferença entre RAM e SSD?',
          a: ['São exatamente iguais.', 'A RAM é temporária e o SSD guarda dados de forma persistente.', 'A RAM é um monitor.', 'O SSD só funciona durante a impressão.'],
          c: 1,
          e: 'A RAM funciona como memória de trabalho temporária; o SSD guarda dados mesmo com o equipamento desligado.'
        },
        {
          q: 'Qual é uma boa prática de organização?',
          a: ['Guardar tudo numa única pasta.', 'Utilizar nomes claros e separar os documentos por assunto.', 'Eliminar ficheiros sem verificar.', 'Alterar todas as extensões.'],
          c: 1,
          e: 'Nomes claros e pastas organizadas facilitam encontrar e gerir documentos.'
        },
        {
          q: 'Porque devemos fazer cópias de segurança?',
          a: ['Para alterar a cor do ecrã.', 'Para reduzir o risco de perder dados.', 'Para substituir o processador.', 'Para aumentar a velocidade da Internet.'],
          c: 1,
          e: 'Backups ajudam a recuperar documentos após falhas, perdas ou eliminações acidentais.'
        }
      ]
    },

    {
      id: 'redes',
      icon: '🌐',
      title: 'Redes de computadores',
      summary: 'Entenda como computadores e outros dispositivos se conectam e partilham informações.',
      duration: '30–40 minutos',
      objective: 'Distinguir redes locais e alargadas, identificar equipamentos e compreender conceitos básicos de comunicação.',
      sections: [
        {
          title: '1. O que é uma rede?',
          text: [
            'Uma rede de computadores é um conjunto de dispositivos ligados entre si para trocar informações e partilhar recursos.',
            'Podem fazer parte de uma rede computadores, telemóveis, impressoras, servidores, câmaras e sensores.',
            'As ligações podem utilizar cabos, como Ethernet, ou tecnologias sem fios, como Wi-Fi.'
          ]
        },
        {
          title: '2. LAN e WAN',
          text: [
            'LAN significa Local Area Network, ou rede de área local. É utilizada em espaços como casas, escolas, escritórios e edifícios.',
            'WAN significa Wide Area Network, ou rede de área alargada. Permite interligar redes que estão separadas por grandes distâncias.',
            'A Internet é uma grande rede mundial que interliga inúmeras redes e dispositivos.'
          ]
        },
        {
          title: '3. Equipamentos de rede',
          text: [
            'O switch liga dispositivos dentro de uma rede local e encaminha dados para o destino adequado.',
            'O router encaminha pacotes entre redes diferentes, permitindo que uma rede local comunique com outras redes.',
            'O ponto de acesso disponibiliza conectividade Wi-Fi. Em ambientes domésticos, vários destes equipamentos podem estar reunidos num único aparelho.'
          ]
        },
        {
          title: '4. Endereço IP e comunicação',
          text: [
            'O endereço IP identifica uma interface de rede e permite que os dados sejam encaminhados para o destino correto.',
            'Existem duas versões principais: IPv4 e IPv6. Os endereços podem ser configurados manualmente ou atribuídos automaticamente.',
            'A informação é dividida em pacotes que percorrem a rede até chegar ao destino. O caminho depende da configuração e das condições da rede.'
          ]
        },
        {
          title: '5. Velocidade e latência',
          text: [
            'Largura de banda representa a capacidade de transmissão de dados por unidade de tempo.',
            'Latência é o tempo de atraso na comunicação. É especialmente importante em chamadas de vídeo, jogos online e aplicações em tempo real.',
            'Distância, obstáculos, interferências e quantidade de utilizadores podem influenciar a qualidade da ligação Wi-Fi.'
          ]
        }
      ],
      example: {
        title: 'Exemplo: rede de uma pequena escola',
        steps: [
          'Os computadores e impressoras ligam-se à rede local.',
          'O switch permite interligar equipamentos por cabo.',
          'O ponto de acesso disponibiliza Wi-Fi.',
          'O router encaminha a comunicação para a Internet.'
        ]
      },
      exercise: {
        prompt: 'Observe a rede de casa, da escola ou do trabalho e identifique os dispositivos ligados.',
        steps: [
          'Faça uma lista dos dispositivos.',
          'Identifique ligações por cabo e por Wi-Fi.',
          'Localize o router ou equipamento principal.',
          'Registe um problema de rede que já tenha observado.'
        ]
      },
      project: {
        title: 'Projeto de rede local',
        description: 'Desenhe uma rede simples para uma pequena sala de estudo.',
        steps: [
          'Inclua computadores e telemóveis.',
          'Indique o router e o ponto de acesso.',
          'Mostre quais dispositivos utilizam cabo ou Wi-Fi.',
          'Apresente duas medidas de proteção da rede.'
        ]
      },
      quiz: [
        {
          q: 'O que é uma LAN?',
          a: ['Uma rede local.', 'Uma rede mundial obrigatoriamente.', 'Um tipo de memória.', 'Um programa de desenho.'],
          c: 0,
          e: 'LAN é uma rede de área local, usada em espaços como casas e escolas.'
        },
        {
          q: 'Qual é a função típica de um router?',
          a: ['Imprimir documentos.', 'Encaminhar dados entre redes.', 'Armazenar todos os ficheiros.', 'Substituir o sistema operativo.'],
          c: 1,
          e: 'O router encaminha pacotes entre redes diferentes.'
        },
        {
          q: 'Para que serve um switch?',
          a: ['Ligar dispositivos numa rede local.', 'Aumentar a RAM.', 'Imprimir fotografias.', 'Criar documentos.'],
          c: 0,
          e: 'O switch permite interligar dispositivos dentro de uma rede local.'
        },
        {
          q: 'O que representa um endereço IP?',
          a: ['A palavra-passe do utilizador.', 'Uma identificação lógica de uma interface de rede.', 'O nome de um documento.', 'A frequência do processador.'],
          c: 1,
          e: 'O endereço IP permite identificar uma interface para encaminhamento dos dados.'
        },
        {
          q: 'O que significa latência?',
          a: ['Capacidade do disco.', 'Tempo de atraso na comunicação.', 'Quantidade de teclas.', 'Tamanho do router.'],
          c: 1,
          e: 'A latência representa o tempo que a comunicação de dados demora a percorrer um caminho.'
        }
      ]
    },

    {
      id: 'internet',
      icon: '🧭',
      title: 'Internet e navegação',
      summary: 'Conheça a Internet, a Web, os navegadores, os endereços e a pesquisa responsável.',
      duration: '25–35 minutos',
      objective: 'Distinguir Internet de Web, reconhecer partes de um endereço eletrónico e utilizar a Internet de forma consciente.',
      sections: [
        {
          title: '1. O que é a Internet?',
          text: [
            'A Internet é uma infraestrutura mundial de redes interligadas que permite a comunicação entre computadores e outros dispositivos.',
            'Através dela podemos comunicar, pesquisar, estudar, partilhar documentos, aceder a serviços e utilizar aplicações.',
            'A World Wide Web, ou simplesmente Web, é um dos serviços que funciona sobre a Internet. Por isso, Internet e Web não são exatamente a mesma coisa.'
          ]
        },
        {
          title: '2. Navegadores e motores de pesquisa',
          text: [
            'Um navegador é um programa utilizado para aceder e apresentar páginas e aplicações da Web. Chrome, Firefox, Edge e Safari são exemplos.',
            'Um motor de pesquisa é um serviço que ajuda a localizar informações na Internet. Os resultados apresentados devem ser avaliados com cuidado.',
            'Antes de utilizar uma informação, verifique a autoria, a data, a origem e a confirmação por outras fontes confiáveis.'
          ]
        },
        {
          title: '3. Endereços eletrónicos (URL)',
          text: [
            'URL significa Uniform Resource Locator. É um endereço que indica onde encontrar um recurso na Web.',
            'Uma URL pode conter protocolo, domínio, caminho e outros elementos. Por exemplo, em https://exemplo.com/aula, o protocolo é HTTPS, o domínio é exemplo.com e o caminho é /aula.',
            'É importante verificar cuidadosamente os endereços antes de introduzir informações pessoais.'
          ]
        },
        {
          title: '4. HTTP e HTTPS',
          text: [
            'HTTP é um protocolo utilizado para transferir recursos na Web.',
            'HTTPS utiliza HTTP protegido por criptografia TLS. Ajuda a proteger a comunicação entre o navegador e o servidor e permite autenticar o servidor através de certificados.',
            'HTTPS não garante que o conteúdo seja verdadeiro ou que o site seja honesto. É necessário avaliar também a origem e a finalidade da página.'
          ]
        },
        {
          title: '5. Navegação consciente',
          text: [
            'Evite descarregar ficheiros de fontes desconhecidas e desconfie de mensagens que exigem decisões urgentes.',
            'Não partilhe palavras-passe, códigos de autenticação ou dados pessoais em páginas cuja origem não consiga confirmar.',
            'Mantenha o navegador atualizado e utilize fontes confiáveis para estudar e pesquisar.'
          ]
        }
      ],
      example: {
        title: 'Exemplo: pesquisar um curso de informática',
        steps: [
          'Abra um navegador atualizado.',
          'Escreva uma pesquisa clara num motor de pesquisa.',
          'Compare os resultados e verifique quem publicou a informação.',
          'Confirme o endereço e a ligação antes de preencher formulários.'
        ]
      },
      exercise: {
        prompt: 'Escolha um endereço público conhecido e identifique os seus principais elementos.',
        steps: [
          'Identifique o protocolo.',
          'Localize o domínio.',
          'Identifique o caminho, se existir.',
          'Explique a diferença entre HTTP e HTTPS.'
        ]
      },
      project: {
        title: 'Guia de pesquisa responsável',
        description: 'Crie um pequeno guia para ensinar outra pessoa a pesquisar informações na Internet.',
        steps: [
          'Apresente três critérios para avaliar uma fonte.',
          'Explique como reconhecer o domínio.',
          'Indique dois sinais de possível fraude.',
          'Inclua uma regra para proteger dados pessoais.'
        ]
      },
      quiz: [
        {
          q: 'Qual é a diferença entre Internet e Web?',
          a: ['São exatamente a mesma coisa.', 'A Web é um serviço que utiliza a infraestrutura da Internet.', 'A Internet é apenas um navegador.', 'A Web funciona sempre sem ligação.'],
          c: 1,
          e: 'A Internet é uma infraestrutura de redes; a Web é um dos serviços que utiliza essa infraestrutura.'
        },
        {
          q: 'Para que serve um navegador?',
          a: ['Para aceder a páginas e aplicações Web.', 'Para fornecer energia ao computador.', 'Para substituir o router.', 'Para fabricar programas automaticamente.'],
          c: 0,
          e: 'O navegador acede e apresenta conteúdos e aplicações da Web.'
        },
        {
          q: 'O que representa o domínio numa URL?',
          a: ['A palavra-passe.', 'O nome que identifica um serviço ou site.', 'A resolução do monitor.', 'O tamanho do ficheiro.'],
          c: 1,
          e: 'O domínio é o nome utilizado para identificar um serviço ou site na Internet.'
        },
        {
          q: 'O que oferece HTTPS?',
          a: ['Garantia de que todo o conteúdo é verdadeiro.', 'Proteção criptográfica da comunicação e autenticação do servidor.', 'Garantia de ausência de golpes.', 'Internet gratuita.'],
          c: 1,
          e: 'HTTPS protege a comunicação com o servidor, mas não garante a legitimidade do conteúdo.'
        },
        {
          q: 'Como avaliar um resultado de pesquisa?',
          a: ['Acreditar sempre no primeiro resultado.', 'Partilhar antes de ler.', 'Verificar autoria, data e origem.', 'Introduzir a palavra-passe para desbloquear o artigo.'],
          c: 2,
          e: 'Verificar a autoria, a data e a origem ajuda a avaliar a qualidade da informação.'
        }
      ]
    },

    {
      id: 'seguranca',
      icon: '🛡️',
      title: 'Segurança digital',
      summary: 'Aprenda a proteger contas, dispositivos e informações contra fraudes e acessos indevidos.',
      duration: '30–40 minutos',
      objective: 'Identificar riscos digitais e aplicar medidas básicas para proteger dispositivos, contas e informações pessoais.',
      sections: [
        {
          title: '1. O que é segurança digital?',
          text: [
            'Segurança digital reúne práticas e ferramentas destinadas a proteger dispositivos, contas, redes e informações contra acessos indevidos, alterações, perdas e ataques.',
            'Três objetivos importantes são confidencialidade, integridade e disponibilidade.',
            'Confidencialidade significa que apenas pessoas autorizadas podem aceder aos dados. Integridade significa proteger os dados contra alterações indevidas. Disponibilidade significa manter os recursos acessíveis quando necessário.'
          ]
        },
        {
          title: '2. Palavras-passe e autenticação',
          text: [
            'Uma palavra-passe forte deve ser suficientemente longa e difícil de adivinhar. É importante utilizar palavras-passe diferentes para serviços importantes.',
            'A autenticação multifator acrescenta outra forma de confirmar a identidade, além da palavra-passe.',
            'Nunca partilhe códigos de autenticação com outras pessoas, mesmo que afirmem trabalhar para uma empresa ou serviço conhecido.'
          ]
        },
        {
          title: '3. Phishing e engenharia social',
          text: [
            'Phishing é uma tentativa de enganar uma pessoa para obter dados, dinheiro ou acesso a uma conta.',
            'Os criminosos podem utilizar mensagens falsas, páginas semelhantes às originais e pedidos urgentes para pressionar a vítima.',
            'Antes de clicar num link ou responder, verifique o remetente, o endereço e a legitimidade do pedido através de um canal independente.'
          ]
        },
        {
          title: '4. Atualizações e permissões',
          text: [
            'Manter o sistema operativo e as aplicações atualizadas ajuda a corrigir falhas de segurança.',
            'Instale programas de fontes confiáveis e verifique as permissões concedidas a aplicações, como acesso à câmara, microfone, localização e ficheiros.',
            'Evite executar ficheiros desconhecidos e não desative proteções sem compreender as consequências.'
          ]
        },
        {
          title: '5. Cópias de segurança e privacidade',
          text: [
            'Uma cópia de segurança permite recuperar ficheiros depois de uma falha, perda ou eliminação acidental.',
            'Mantenha cópias separadas do dispositivo principal e verifique se podem ser restauradas.',
            'Partilhe apenas os dados necessários e tenha cuidado ao utilizar redes e equipamentos públicos.'
          ]
        }
      ],
      example: {
        title: 'Exemplo: receber uma mensagem suspeita',
        steps: [
          'Uma mensagem afirma que a sua conta será bloqueada.',
          'A mensagem pede a palavra-passe através de um link.',
          'Não clique nem partilhe códigos.',
          'Entre no serviço através do endereço oficial e verifique a situação.'
        ]
      },
      exercise: {
        prompt: 'Faça uma revisão dos seus hábitos de segurança sem escrever ou partilhar palavras-passe reais.',
        steps: [
          'Verifique se reutiliza palavras-passe.',
          'Descubra se os serviços importantes permitem autenticação multifator.',
          'Revise permissões das aplicações.',
          'Verifique se mantém cópias de segurança.'
        ]
      },
      project: {
        title: 'Plano pessoal de segurança',
        description: 'Prepare um pequeno plano para proteger uma conta e um dispositivo.',
        steps: [
          'Defina três regras para palavras-passe.',
          'Indique três sinais de phishing.',
          'Crie uma rotina de atualização.',
          'Explique como faria uma cópia de segurança.'
        ]
      },
      quiz: [
        {
          q: 'O que é phishing?',
          a: ['Uma técnica de limpeza.', 'Uma tentativa de enganar alguém para obter dados ou dinheiro.', 'Um tipo de memória.', 'Um sistema operativo.'],
          c: 1,
          e: 'Phishing utiliza mensagens ou páginas enganosas para obter informações ou induzir ações.'
        },
        {
          q: 'Porque devemos utilizar palavras-passe diferentes?',
          a: ['Para aumentar a velocidade da Internet.', 'Para reduzir o impacto de uma eventual exposição.', 'Para aumentar o espaço do disco.', 'Para eliminar atualizações.'],
          c: 1,
          e: 'Se uma palavra-passe for exposta, palavras-passe diferentes ajudam a impedir o acesso às restantes contas.'
        },
        {
          q: 'O que é autenticação multifator?',
          a: ['Utilizar a mesma palavra-passe em vários sites.', 'Utilizar mais de uma prova de identidade.', 'Desativar todas as proteções.', 'Partilhar uma conta.'],
          c: 1,
          e: 'A autenticação multifator utiliza diferentes provas para confirmar a identidade.'
        },
        {
          q: 'O que fazer perante um pedido inesperado de código de autenticação?',
          a: ['Partilhar o código.', 'Publicar o código.', 'Não partilhar e confirmar por um canal oficial.', 'Desativar todas as proteções.'],
          c: 2,
          e: 'Os códigos de autenticação são secretos e não devem ser partilhados.'
        },
        {
          q: 'Qual é uma boa prática de backup?',
          a: ['Manter a única cópia no mesmo equipamento.', 'Nunca verificar a recuperação.', 'Manter cópias separadas e testar a recuperação.', 'Partilhar com qualquer pessoa.'],
          c: 2,
          e: 'Cópias separadas e testadas ajudam a recuperar informações importantes.'
        }
      ]
    },

    {
      id: 'manutencao',
      icon: '🔧',
      title: 'Manutenção e cuidados com computadores',
      summary: 'Aprenda cuidados preventivos, limpeza segura e diagnóstico básico de problemas.',
      duration: '30–40 minutos',
      objective: 'Adotar práticas de manutenção preventiva e reconhecer situações que exigem assistência técnica.',
      sections: [
        {
          title: '1. Manutenção preventiva',
          text: [
            'Manutenção preventiva é o conjunto de cuidados realizados regularmente para reduzir falhas e prolongar a vida útil de um equipamento.',
            'Pode incluir limpeza externa, verificação de cabos, organização de ficheiros, atualização de programas, controlo de armazenamento e cópias de segurança.',
            'A frequência dos cuidados depende do ambiente, do tipo de equipamento e das recomendações do fabricante.'
          ]
        },
        {
          title: '2. Ventilação e temperatura',
          text: [
            'Os computadores produzem calor durante o funcionamento. A ventilação permite remover esse calor e ajuda a manter temperaturas adequadas.',
            'As entradas e saídas de ar não devem ficar bloqueadas. Utilize o equipamento sobre superfícies adequadas e evite cobrir as aberturas de ventilação.',
            'Temperaturas excessivas podem provocar redução de desempenho, desligamentos e danos nos componentes.'
          ]
        },
        {
          title: '3. Limpeza e segurança física',
          text: [
            'Antes da limpeza externa, desligue o equipamento e desconecte a alimentação quando isso puder ser feito com segurança.',
            'Utilize materiais adequados e nunca aplique líquidos diretamente sobre os componentes.',
            'A manutenção interna pode exigir conhecimentos específicos. Não abra uma fonte de alimentação: ela pode conservar tensões perigosas mesmo depois de desligada. Reparações internas devem ser realizadas por pessoas qualificadas.'
          ]
        },
        {
          title: '4. Manutenção de software',
          text: [
            'Mantenha os sistemas e programas atualizados, verifique o espaço livre e elimine apenas ficheiros que tenha identificado como desnecessários.',
            'Utilize ferramentas de segurança confiáveis e evite programas desconhecidos que prometem acelerar o computador sem explicar como funcionam.',
            'Antes de procedimentos que possam afetar os dados, faça uma cópia de segurança.'
          ]
        },
        {
          title: '5. Diagnóstico básico',
          text: [
            'Quando surge um problema, comece por observar o sintoma e identificar quando começou.',
            'Verifique mensagens de erro, alterações recentes e situações em que o problema acontece. Teste uma hipótese de cada vez.',
            'Perante cheiro a queimado, bateria deformada, líquido derramado ou aquecimento extremo, interrompa a utilização quando for seguro e procure assistência técnica qualificada.'
          ]
        }
      ],
      example: {
        title: 'Exemplo: computador com lentidão',
        steps: [
          'Observe se a lentidão acontece em todos os programas.',
          'Verifique o espaço disponível e os programas em execução.',
          'Confirme se existem atualizações pendentes.',
          'Guarde o trabalho e reinicie, se for adequado.',
          'Se o problema continuar, registe os sintomas e procure assistência.'
        ]
      },
      exercise: {
        prompt: 'Faça apenas uma inspeção externa e visual de um computador. Não abra o equipamento.',
        steps: [
          'Verifique se as saídas de ar estão livres.',
          'Observe cabos e conectores.',
          'Confirme o espaço disponível no armazenamento.',
          'Verifique quando foi feita a última cópia de segurança.'
        ]
      },
      project: {
        title: 'Plano mensal de manutenção',
        description: 'Crie uma lista de cuidados que um utilizador pode realizar com segurança todos os meses.',
        steps: [
          'Defina uma rotina de atualizações.',
          'Inclua organização e verificação de espaço.',
          'Inclua uma rotina de cópias de segurança.',
          'Indique sinais que exigem assistência técnica.'
        ]
      },
      quiz: [
        {
          q: 'Qual é o objetivo da manutenção preventiva?',
          a: ['Esperar que o equipamento avarie.', 'Reduzir riscos de falha e prolongar a vida útil.', 'Apagar todos os documentos.', 'Aumentar a temperatura.'],
          c: 1,
          e: 'A manutenção preventiva procura reduzir falhas e manter os equipamentos em boas condições.'
        },
        {
          q: 'Porque devemos manter as aberturas de ventilação livres?',
          a: ['Para facilitar a circulação do ar e remover calor.', 'Para aumentar o peso.', 'Para impedir atualizações.', 'Para eliminar a RAM.'],
          c: 0,
          e: 'A circulação de ar ajuda a dissipar o calor produzido pelos componentes.'
        },
        {
          q: 'Qual é um cuidado adequado antes da limpeza externa?',
          a: ['Derramar água sobre o teclado.', 'Desligar o equipamento e desconectar a alimentação quando seguro.', 'Limpar com o computador em funcionamento.', 'Introduzir objetos metálicos nas aberturas.'],
          c: 1,
          e: 'Desligar e desconectar a alimentação, quando seguro, reduz riscos durante a limpeza.'
        },
        {
          q: 'Porque não se deve abrir uma fonte de alimentação sem qualificação?',
          a: ['Porque não contém componentes.', 'Porque pode conservar tensões perigosas.', 'Porque contém apenas papel.', 'Porque aumenta o espaço do disco.'],
          c: 1,
          e: 'Fontes de alimentação podem conservar cargas perigosas mesmo depois de desligadas.'
        },
        {
          q: 'Qual é uma boa primeira etapa para diagnosticar um problema?',
          a: ['Alterar várias configurações ao mesmo tempo.', 'Apagar todos os ficheiros.', 'Observar e registar o sintoma.', 'Desativar todas as proteções.'],
          c: 2,
          e: 'Observar e registar o sintoma ajuda a identificar causas e testar soluções com método.'
        }
      ]
    }
  ];

  /* =====================================================
     ESTADO E PROGRESSO
  ===================================================== */

  function estadoAula(id) {
    dados.aulasTecnologia ||= {};

    if (!dados.aulasTecnologia[id]) {
      dados.aulasTecnologia[id] = {
        quizPassed: false,
        quizAttempts: 0,
        bestScore: 0,
        exerciseDone: false,
        projectDone: false,
        xpAwarded: false,
        exerciseXpAwarded: false,
        projectXpAwarded: false
      };
    }

    return dados.aulasTecnologia[id];
  }

  function escapar(texto) {
    return String(texto ?? '').replace(/[&<>"']/g, char => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[char]);
  }

  function contarAprovadas() {
    return aulas.filter(aula => estadoAula(aula.id).quizPassed).length;
  }

  /* =====================================================
     CARTÕES DA ACADEMIA
  ===================================================== */

  function renderizarCartoes(filtro = '') {
    const termo = filtro.trim().toLocaleLowerCase('pt');

    const lista = aulas.filter(aula =>
      [aula.title, aula.summary, aula.objective]
        .join(' ')
        .toLocaleLowerCase('pt')
        .includes(termo)
    );

    if (!lista.length) {
      return '<div class="content-box"><p>Nenhuma aula encontrada.</p></div>';
    }

    return lista.map((aula, index) => {
      const estado = estadoAula(aula.id);

      return `
        <article class="lesson-card mc-course-card ${estado.quizPassed ? 'learned' : ''}">
          <div class="lesson-head">
            <div class="lesson-icon">${aula.icon}</div>
            <div>
              <span class="mc-lesson-number">
                AULA ${String(index + 1).padStart(2, '0')} · ${escapar(aula.duration)}
              </span>
              <h3>${escapar(aula.title)}</h3>
              <p>${escapar(aula.summary)}</p>
            </div>
          </div>

          <div class="mc-course-status">
            ${estado.quizPassed ? '✅ Questionário aprovado' : '📘 Por concluir'}
          </div>

          <button class="mc-open-lesson"
            onclick="abrirAulaTecnologia('${aula.id}')">
            ${estado.quizPassed ? 'Rever aula' : 'Abrir aula'} →
          </button>
        </article>
      `;
    }).join('');
  }

  function renderizarTrilhasAntigas(filtro = '') {
    if (typeof renderLicoes !== 'function' || typeof licoes === 'undefined') {
      return '';
    }

    const termo = filtro.trim().toLocaleLowerCase('pt');

    const encontrou = licoes.some(licao =>
      (licao[1] + ' ' + licao[2] + ' ' + licao[3])
        .toLocaleLowerCase('pt')
        .includes(termo)
    );

    if (!encontrou) {
      return '<p class="mc-muted">Nenhuma trilha complementar encontrada.</p>';
    }

    return renderLicoes(termo);
  }

  /* =====================================================
     PÁGINA PRINCIPAL DE TECNOLOGIA
  ===================================================== */

  function tecnologia() {
    atualizarMenu('tecnologia');

    const concluidas = contarAprovadas();
    const percentagem = Math.round((concluidas / aulas.length) * 100);

    document.getElementById('app').innerHTML = `
      <section class="screen">

        <div class="section-title">
          <span class="eyebrow">Academia Mind Code</span>
          <h2>💻 Tecnologia</h2>
          <p>Aprenda os fundamentos, pratique e teste os seus conhecimentos.</p>
        </div>

        <div class="mc-academy-summary">
          <div>
            <strong>${concluidas}/${aulas.length}</strong>
            <span>Aulas aprovadas</span>
          </div>

          <div>
            <div class="progress-info">
              <span>Progresso dos fundamentos</span>
              <strong>${percentagem}%</strong>
            </div>
            <div class="progress">
              <div class="progress-fill" style="width:${percentagem}%"></div>
            </div>
          </div>
        </div>

        <input
          class="search-box"
          id="buscaTecnologia"
          placeholder="🔎 Procurar uma aula..."
          oninput="filtrarTecnologiaAcademia()">

        <div class="mc-subheading">
          <div>
            <span class="eyebrow">Nível 1</span>
            <h3>Fundamentos da Informática</h3>
          </div>
          <span class="mc-muted">10 aulas completas</span>
        </div>

        <div class="lesson-grid mc-course-grid" id="mcCourseGrid">
          ${renderizarCartoes()}
        </div>

        <div class="mc-subheading mc-legacy-heading">
          <div>
            <span class="eyebrow">Biblioteca complementar</span>
            <h3>Outras trilhas de tecnologia</h3>
          </div>
          <span class="mc-muted">Conteúdos anteriores</span>
        </div>

        <div class="lesson-grid" id="mcLegacyGrid">
          ${renderizarTrilhasAntigas()}
        </div>

      </section>
    `;
  }

  function filtrarTecnologiaAcademia() {
    const input = document.getElementById('buscaTecnologia');
    if (!input) return;

    const filtro = input.value || '';

    const cursos = document.getElementById('mcCourseGrid');
    const antigas = document.getElementById('mcLegacyGrid');

    if (cursos) cursos.innerHTML = renderizarCartoes(filtro);
    if (antigas) antigas.innerHTML = renderizarTrilhasAntigas(filtro);
  }

  /* =====================================================
     ELEMENTOS DAS AULAS
  ===================================================== */

  function renderizarSecao(secao) {
    const paragrafos = secao.text
      .map(texto => `<p>${escapar(texto)}</p>`)
      .join('');

    const pontos = secao.points?.length
      ? `<ul>${secao.points.map(p => `<li>${escapar(p)}</li>`).join('')}</ul>`
      : '';

    return `
      <section class="mc-theory-section">
        <h3>${escapar(secao.title)}</h3>
        ${paragrafos}
        ${pontos}
      </section>
    `;
  }

  function renderizarLista(passos) {
    return `
      <ol class="mc-detail-list">
        ${passos.map(passo => `<li>${escapar(passo)}</li>`).join('')}
      </ol>
    `;
  }

  /* =====================================================
     QUESTIONÁRIO
  ===================================================== */

  function renderizarQuestionario(aula) {
    const estado = estadoAula(aula.id);

    const questoes = aula.quiz.map((pergunta, indice) => `
      <fieldset class="mc-question">
        <legend>
          <span>QUESTÃO ${indice + 1} DE 5</span>
          ${escapar(pergunta.q)}
        </legend>

        <div class="mc-answer-list">
          ${pergunta.a.map((resposta, opcao) => `
            <label class="mc-answer">
              <input
                type="radio"
                name="mc-${aula.id}-q${indice}"
                value="${opcao}">
              <span>${String.fromCharCode(65 + opcao)}) ${escapar(resposta)}</span>
            </label>
          `).join('')}
        </div>
      </fieldset>
    `).join('');

    return `
      <div class="mc-quiz-box" id="mcQuiz-${aula.id}">

        <div class="mc-quiz-heading">
          <div>
            <span class="eyebrow">Avaliação da aprendizagem</span>
            <h3>🧠 Teste os seus conhecimentos</h3>
          </div>
          <strong>5 perguntas</strong>
        </div>

        <p class="mc-quiz-intro">
          Escolha uma resposta em cada questão.
          Para aprovar a aula, precisa de acertar pelo menos 4 das 5 perguntas.
        </p>

        ${questoes}

        <div class="btn-area">
          <button onclick="corrigirQuestionarioTecnologia('${aula.id}')">
            Corrigir questionário
          </button>

          <button class="btn-secondary"
            onclick="limparQuestionarioTecnologia('${aula.id}')">
            Limpar respostas
          </button>
        </div>

        <div id="mcQuizResult-${aula.id}" aria-live="polite"></div>

        ${estado.quizPassed ? `
          <div class="success-box">
            🏆 Esta aula já foi aprovada.
            Pode repetir o questionário, mas a recompensa de XP é atribuída apenas uma vez.
          </div>
        ` : ''}

      </div>
    `;
  }

  /* =====================================================
     ABRIR UMA AULA
  ===================================================== */

  function abrirAulaTecnologia(id) {
    const aula = aulas.find(item => item.id === id);
    if (!aula) return;

    const estado = estadoAula(id);

    atualizarMenu('tecnologia');

    const indice = aulas.indexOf(aula);
    const proxima = aulas[indice + 1];

    document.getElementById('app').innerHTML = `
      <section class="screen mc-lesson-page">

        <button class="btn-secondary mc-back-button" onclick="tecnologia()">
          ← Voltar às aulas
        </button>

        <div class="mc-lesson-hero">
          <span class="eyebrow">Nível 1 · Fundamentos da Informática</span>

          <div class="mc-lesson-icon-large">${aula.icon}</div>

          <h2>${escapar(aula.title)}</h2>

          <p>${escapar(aula.summary)}</p>

          <span class="mc-duration">⏱ ${escapar(aula.duration)}</span>

          ${estado.quizPassed
            ? '<div class="mc-approved-label">✅ Aula aprovada</div>'
            : ''
          }
        </div>

        <div class="mc-objective">
          <strong>🎯 Objetivo da aula</strong>
          <p>${escapar(aula.objective)}</p>
        </div>

        <div class="content-box mc-theory-box">
          <span class="eyebrow">Conteúdo teórico</span>
          <h3>Vamos aprender</h3>

          ${aula.sections.map(renderizarSecao).join('')}

          <section class="mc-example">
            <h3>🔎 ${escapar(aula.example.title)}</h3>
            ${renderizarLista(aula.example.steps)}
          </section>
        </div>

        <div class="content-box mc-practice-box">
          <span class="eyebrow">Aprendizagem ativa</span>

          <section class="mc-task-section">
            <h3>✍️ Exercício prático</h3>
            <p>${escapar(aula.exercise.prompt)}</p>

            ${renderizarLista(aula.exercise.steps)}

            <button
              class="mc-task-button ${estado.exerciseDone ? 'is-done' : ''}"
              onclick="marcarAtividadeAula('${id}','exercise')">
              ${estado.exerciseDone
                ? '✅ Exercício registado'
                : 'Marcar exercício como concluído (+5 XP)'
              }
            </button>
          </section>

          <section class="mc-task-section">
            <h3>🚀 Mini-projeto: ${escapar(aula.project.title)}</h3>
            <p>${escapar(aula.project.description)}</p>

            ${renderizarLista(aula.project.steps)}

            <button
              class="mc-task-button ${estado.projectDone ? 'is-done' : ''}"
              onclick="marcarAtividadeAula('${id}','project')">
              ${estado.projectDone
                ? '✅ Mini-projeto registado'
                : 'Marcar mini-projeto como concluído (+5 XP)'
              }
            </button>
          </section>
        </div>

        ${renderizarQuestionario(aula)}

        <div class="btn-area">
          <button class="btn-secondary" onclick="tecnologia()">
            ← Todas as aulas
          </button>

          ${proxima ? `
            <button onclick="abrirAulaTecnologia('${proxima.id}')">
              Próxima aula →
            </button>
          ` : ''}
        </div>

      </section>
    `;
  }

  /* =====================================================
     REGISTAR EXERCÍCIOS E MINI-PROJETOS
  ===================================================== */

  function marcarAtividadeAula(id, tipo) {
    const estado = estadoAula(id);

    const exercicio = tipo === 'exercise';

    const chave = exercicio ? 'exerciseDone' : 'projectDone';
    const chaveXP = exercicio ? 'exerciseXpAwarded' : 'projectXpAwarded';

    if (estado[chave]) {
      mostrarToast('Esta atividade já foi registada.');
      return;
    }

    estado[chave] = true;

    if (!estado[chaveXP]) {
      estado[chaveXP] = true;
      adicionarXP(5);
    }

    salvarDados();

    mostrarToast(
      exercicio
        ? '✍️ Exercício registado! +5 XP'
        : '🚀 Mini-projeto registado! +5 XP'
    );

    abrirAulaTecnologia(id);
  }

  /* =====================================================
     CORRIGIR QUESTIONÁRIO
  ===================================================== */

  function corrigirQuestionarioTecnologia(id) {
    const aula = aulas.find(item => item.id === id);
    if (!aula) return;

    const estado = estadoAula(id);

    const respostas = aula.quiz.map((_, indice) => {
      const selecionada = document.querySelector(
        `input[name="mc-${id}-q${indice}"]:checked`
      );

      return selecionada ? Number(selecionada.value) : null;
    });

    if (respostas.some(resposta => resposta === null)) {
      mostrarToast('Responda às cinco perguntas antes de corrigir.');
      return;
    }

    const pontuacao = aula.quiz.reduce(
      (total, pergunta, indice) =>
        total + (respostas[indice] === pergunta.c ? 1 : 0),
      0
    );

    estado.quizAttempts = (estado.quizAttempts || 0) + 1;
    estado.bestScore = Math.max(estado.bestScore || 0, pontuacao);

    const aprovado = pontuacao >= 4;

    if (aprovado) {
      estado.quizPassed = true;

      dados.licoesConcluidas ||= {};
      dados.licoesConcluidas[`fundamentos-${id}`] = true;

      if (!estado.xpAwarded) {
        estado.xpAwarded = true;
        adicionarXP(25);
      }
    }

    salvarDados();

    const revisao = aula.quiz.map((pergunta, indice) => {
      const correta = respostas[indice] === pergunta.c;

      return `
        <div class="mc-review-item ${correta ? 'correct' : 'incorrect'}">
          <strong>
            ${correta ? '✅' : '❌'} Questão ${indice + 1}
          </strong>

          <p>
            <strong>Resposta correta:</strong>
            ${String.fromCharCode(65 + pergunta.c)})
            ${escapar(pergunta.a[pergunta.c])}
          </p>

          <p>${escapar(pergunta.e)}</p>
        </div>
      `;
    }).join('');

    const resultado = document.getElementById(`mcQuizResult-${id}`);

    if (resultado) {
      resultado.innerHTML = `
        <div class="mc-result-card ${aprovado ? 'passed' : 'retry'}">

          <strong>
            ${aprovado ? '🎉 Aula aprovada!' : '📘 Continue a praticar!'}
          </strong>

          <span class="mc-score">${pontuacao}/5</span>

          <p>
            ${aprovado
              ? 'Alcançou a pontuação mínima de 4 respostas certas.'
              : 'Precisa de pelo menos 4 respostas certas. Reveja o conteúdo e tente novamente.'
            }
          </p>

          <p>
            Melhor resultado: ${estado.bestScore}/5
            · Tentativas: ${estado.quizAttempts}
          </p>

          ${aprovado
            ? '<p>🏆 O seu progresso foi guardado.</p>'
            : `<button class="btn-secondary"
                onclick="limparQuestionarioTecnologia('${id}')">
                Tentar novamente
              </button>`
          }

        </div>

        <div class="mc-review">
          <h3>Correção comentada</h3>
          ${revisao}
        </div>
      `;
    }

    if (aprovado) {
      mostrarToast(
        estado.xpAwarded
          ? '🏆 Questionário aprovado! Verifique o seu XP.'
          : '🏆 Aula aprovada!'
      );
    } else {
      mostrarToast(`Acertou ${pontuacao} de 5. Reveja e tente novamente.`);
    }
  }

  function limparQuestionarioTecnologia(id) {
    const aula = aulas.find(item => item.id === id);
    if (!aula) return;

    aula.quiz.forEach((_, indice) => {
      document.querySelectorAll(
        `input[name="mc-${id}-q${indice}"]`
      ).forEach(input => {
        input.checked = false;
      });
    });

    const resultado = document.getElementById(`mcQuizResult-${id}`);

    if (resultado) resultado.innerHTML = '';
  }

  /* =====================================================
     DISPONIBILIZAR FUNÇÕES À INTERFACE
  ===================================================== */

  window.tecnologia = tecnologia;
  window.filtrarTecnologiaAcademia = filtrarTecnologiaAcademia;
  window.abrirAulaTecnologia = abrirAulaTecnologia;
  window.marcarAtividadeAula = marcarAtividadeAula;
  window.corrigirQuestionarioTecnologia = corrigirQuestionarioTecnologia;
  window.limparQuestionarioTecnologia = limparQuestionarioTecnologia;

  /* =====================================================
     ESTILO VISUAL DA ACADEMIA
  ===================================================== */

  if (!dados.aulasTecnologia) {
    dados.aulasTecnologia = {};
  }

  salvarDados();

  const estilo = document.createElement('style');

  estilo.textContent = `
    .mc-academy-summary{
      display:grid;
      grid-template-columns:180px 1fr;
      gap:18px;
      align-items:center;
      max-width:1000px;
      margin:0 auto 25px;
      padding:20px;
      border:1px solid rgba(56,168,255,.17);
      border-radius:20px;
      background:rgba(56,168,255,.055);
    }

    .mc-academy-summary>div:first-child{
      display:flex;
      flex-direction:column;
      gap:4px;
    }

    .mc-academy-summary strong{
      font-size:28px;
      color:#7dd3fc;
    }

    .mc-academy-summary span,
    .mc-muted{
      font-size:13px;
      color:#94a3b8;
    }

    .mc-subheading{
      max-width:1000px;
      margin:28px auto 16px;
      display:flex;
      justify-content:space-between;
      align-items:end;
      gap:12px;
    }

    .mc-subheading h3{
      font-size:24px;
      color:#e2e8f0;
      margin-top:5px;
    }

    .mc-course-grid{
      max-width:1000px;
      margin:0 auto;
    }

    .mc-course-card{
      cursor:default;
    }

    .mc-course-card .lesson-head{
      min-height:125px;
    }

    .mc-lesson-number{
      display:block;
      color:#7dd3fc;
      font-size:10px;
      font-weight:800;
      letter-spacing:.8px;
      margin-bottom:7px;
    }

    .mc-course-status{
      font-size:12px;
      color:#94a3b8;
      margin-top:14px;
    }

    .mc-open-lesson{
      width:100%;
      margin-top:12px;
    }

    .mc-legacy-heading{
      margin-top:42px;
    }

    .mc-back-button{
      display:block;
      margin:0 0 20px;
    }

    .mc-lesson-hero{
      text-align:center;
      max-width:900px;
      margin:0 auto 22px;
      padding:30px 20px;
      border:1px solid rgba(56,168,255,.16);
      border-radius:24px;
      background:linear-gradient(
        145deg,
        rgba(56,168,255,.08),
        rgba(124,58,237,.045)
      );
    }

    .mc-lesson-hero h2{
      font-size:clamp(27px,4vw,40px);
      margin:8px 0 12px;
      color:#eaf6ff;
    }

    .mc-lesson-hero p{
      max-width:760px;
      margin:0 auto;
      color:#cbd5e1;
      line-height:1.7;
    }

    .mc-lesson-icon-large{
      font-size:48px;
      margin:12px 0;
    }

    .mc-duration{
      display:inline-block;
      margin-top:16px;
      padding:7px 12px;
      border-radius:99px;
      background:rgba(255,255,255,.06);
      color:#bae6fd;
      font-size:12px;
    }

    .mc-approved-label{
      margin:12px auto 0;
      color:#86efac;
      font-weight:700;
    }

    .mc-objective{
      max-width:1000px;
      margin:0 auto 20px;
      padding:20px;
      border:1px solid rgba(56,168,255,.20);
      border-radius:18px;
      background:rgba(56,168,255,.07);
    }

    .mc-objective strong{
      display:block;
      color:#7dd3fc;
      margin-bottom:8px;
    }

    .mc-objective p{
      margin:0;
      color:#dbeafe;
      line-height:1.75;
    }

    .mc-theory-box,
    .mc-practice-box{
      max-width:1000px;
      margin:0 auto 20px;
    }

    .mc-theory-section{
      padding:20px 0;
      border-top:1px solid rgba(255,255,255,.08);
    }

    .mc-theory-section h3,
    .mc-example h3,
    .mc-task-section h3{
      font-size:21px;
      color:#7dd3fc;
      margin-bottom:12px;
    }

    .mc-theory-section p,
    .mc-example p,
    .mc-task-section p{
      color:#cbd5e1;
      line-height:1.8;
      margin:0 0 12px;
    }

    .mc-detail-list{
      padding-left:22px;
      margin:12px 0;
      color:#cbd5e1;
      line-height:1.8;
    }

    .mc-detail-list li{
      padding-left:4px;
      margin:5px 0;
    }

    .mc-theory-section ul{
      padding-left:22px;
      color:#cbd5e1;
      line-height:1.8;
    }

    .mc-example{
      margin-top:20px;
      padding:20px;
      border-radius:17px;
      background:rgba(56,168,255,.055);
      border:1px solid rgba(56,168,255,.13);
    }

    .mc-task-section{
      padding:22px 0;
      border-top:1px solid rgba(255,255,255,.08);
    }

    .mc-task-button{
      margin-top:12px;
      background:rgba(56,168,255,.12);
      border:1px solid rgba(56,168,255,.25);
      box-shadow:none;
    }

    .mc-task-button.is-done{
      background:rgba(34,197,94,.09);
      border-color:rgba(34,197,94,.3);
    }

    .mc-quiz-box{
      max-width:1000px;
      margin:0 auto;
      padding:26px;
      border-radius:22px;
      background:rgba(255,255,255,.045);
      border:1px solid rgba(56,168,255,.19);
    }

    .mc-quiz-heading{
      display:flex;
      justify-content:space-between;
      align-items:center;
      gap:12px;
    }

    .mc-quiz-heading h3{
      font-size:25px;
      color:#eaf6ff;
    }

    .mc-quiz-heading>strong{
      color:#7dd3fc;
      font-size:13px;
    }

    .mc-quiz-intro{
      color:#94a3b8;
      line-height:1.7;
      margin:14px 0 20px;
    }

    .mc-question{
      border:0;
      border-top:1px solid rgba(255,255,255,.09);
      padding:20px 0;
      margin:0;
      min-width:0;
    }

    .mc-question legend{
      display:block;
      width:100%;
      padding:0 0 12px;
      color:#e2e8f0;
      font-size:17px;
      font-weight:700;
      line-height:1.6;
    }

    .mc-question legend span{
      display:block;
      color:#7dd3fc;
      font-size:10px;
      letter-spacing:1px;
      margin-bottom:5px;
    }

    .mc-answer-list{
      display:grid;
      gap:9px;
    }

    .mc-answer{
      display:flex;
      align-items:flex-start;
      gap:11px;
      padding:12px 14px;
      border:1px solid rgba(255,255,255,.09);
      border-radius:13px;
      background:rgba(255,255,255,.035);
      color:#cbd5e1;
      line-height:1.55;
      cursor:pointer;
    }

    .mc-answer:hover{
      border-color:rgba(56,168,255,.35);
      background:rgba(56,168,255,.06);
    }

    .mc-answer input{
      margin-top:4px;
      accent-color:#38bdf8;
      flex-shrink:0;
    }

    .mc-result-card{
      margin-top:20px;
      padding:20px;
      border-radius:17px;
      border:1px solid rgba(239,68,68,.25);
      background:rgba(239,68,68,.06);
      color:#fecaca;
    }

    .mc-result-card.passed{
      border-color:rgba(34,197,94,.27);
      background:rgba(34,197,94,.07);
      color:#d1fae5;
    }

    .mc-result-card>strong{
      display:block;
      font-size:21px;
    }

    .mc-result-card p{
      margin:8px 0;
      color:#cbd5e1;
      line-height:1.65;
    }

    .mc-score{
      display:block;
      font-size:35px;
      font-weight:800;
      margin:5px 0;
    }

    .mc-review{
      margin-top:20px;
    }

    .mc-review h3{
      color:#7dd3fc;
      margin-bottom:12px;
    }

    .mc-review-item{
      margin:10px 0;
      padding:15px;
      border-radius:14px;
      background:rgba(255,255,255,.035);
      border:1px solid rgba(255,255,255,.08);
    }

    .mc-review-item.correct{
      border-color:rgba(34,197,94,.2);
    }

    .mc-review-item.incorrect{
      border-color:rgba(239,68,68,.2);
    }

    .mc-review-item strong{
      color:#e2e8f0;
    }

    .mc-review-item p{
      margin:7px 0 0;
      color:#cbd5e1;
      line-height:1.65;
    }

    @media(max-width:700px){
      .mc-academy-summary{
        grid-template-columns:1fr;
      }

      .mc-subheading{
        align-items:flex-start;
        flex-direction:column;
      }

      .mc-quiz-box{
        padding:20px 16px;
      }

      .mc-quiz-heading{
        align-items:flex-start;
        flex-direction:column;
      }

      .mc-lesson-hero{
        padding:24px 16px;
      }

      .mc-course-card .lesson-head{
        min-height:0;
      }
    }
  `;

  document.head.appendChild(estilo);

  // Guardar a estrutura de progresso sem apagar os dados anteriores.
  dados.aulasTecnologia ||= {};
  salvarDados();

})();