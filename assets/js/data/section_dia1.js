export const sectionDia1 = {
    layout: 'biography',
    titulo: "O Desembarque em São Paulo",
    subtitulo: "Terça-feira, 07 de Abril",
    ano: "07/Abr",
    resumo: "A nossa chegada começou com horários apertados e visitas para fazer. Do Aeroporto de Recife até o Aeroporto de Congonhas.",
    
    // A foto clássica da equipe chegando em SP
    fotoPrincipal: './assets/img/day_1/equipe_em_sao_paulo.jpg', 
    
    topicos: [
        {
            titulo: "O Início (08:30h - Recife)",
            texto: "O dia começou com todos acordando e indo para o Aeroporto de Recife.",
            galeria: [
                './assets/img/day_1/aeroporto_1.jpg',
                './assets/img/day_1/aeroporto_2.jpg',
                './assets/img/day_1/aeroporto_thiago_1.jpg'
            ]
        },
        {
            titulo: "O Voo e o Famoso Aleatório",
            texto: "Minha primeira experiência real voando (Lucas). Renato ficou apreciando a vista da janela comigo, enquanto o Thiago se distraía com caça-palavras. O melhor de tudo? O Thiago acabou aparecendo no fundo da foto de um famoso que estava no mesmo voo.",
            
            // Adicionado os vídeos dentro do tópico para o ModalStory renderizar
            videos: [
                { src: 'https://www.youtube-nocookie.com/embed/y_p31dGN3RI', titulo: 'Decolagem', isYoutube: true },
                { src: 'https://www.youtube-nocookie.com/embed/HHIyvE0cFqI', titulo: 'Trajeto', isYoutube: true },
                { src: 'https://www.youtube-nocookie.com/embed/Tv-616JyD44', titulo: 'Pouso', isYoutube: true }
            ],

            galeria: [
                './assets/img/day_1/aviao_1.jpg',
                './assets/img/day_1/aviao_2.jpg',
                './assets/img/day_1/aviao_3.jpg',
                './assets/img/day_1/thiago_aviao_1.jpg',
                './assets/img/day_1/thiago_aviao_2.jpg'
            ]
        },
        {
            titulo: "A Saga do Apartamento",
            texto: "Descemos em Congonhas às 12:40h, almoçamos rápido e fizemos check-in no AP na Vila Olímpia. Thiago e Renato logo saíram para a primeira visita na Fleury (Genesis). Fiquei no AP para adiantar uns códigos e apreciei um pouco a vista.",
            galeria: [
                './assets/img/day_1/thiago_e_renato_fleury.jpeg',
                './assets/img/day_1/vista_do_apartamento.jpg'
            ]
        },
        {
            titulo: "O Perrengue Técnico",
            texto: "Trabalhando só na bateria (Lucas), notei que as tomadas do AP eram diferentes. Comprei um adaptador, mas de noite, ao ligar meu notebook, o azar bateu: meu carregador (que eu achava ser bivolt) não aguentou a tensão e queimou na hora.",
            galeria: [
                './assets/img/day_1/tomada_diferente.webp'
            ]
        },
        {
            titulo: "A Hidratação Excessiva",
            texto: "Para fechar o dia com chave de ouro, fiz um pedido no iFood (Lucas). Por falta de atenção na descrição, acabei comprando OITO garrafas de 1,5L de água... só que TODAS COM GÁS. Começou aí o desafio de beber 12 litros de puro gás."
        }
    ],

    // Mantidos para a "Film Strip" principal
    videosDestaque: [
        { src: 'https://www.youtube-nocookie.com/embed/y_p31dGN3RI', titulo: 'Decolagem', isYoutube: true },
        { src: 'https://www.youtube-nocookie.com/embed/HHIyvE0cFqI', titulo: 'Trajeto', isYoutube: true },
        { src: 'https://www.youtube-nocookie.com/embed/Tv-616JyD44', titulo: 'Pouso', isYoutube: true }
    ],

    // Para o ModalGallery capturar os iframes
    galeriaExtra: [
        'https://www.youtube-nocookie.com/embed/y_p31dGN3RI',
        'https://www.youtube-nocookie.com/embed/HHIyvE0cFqI',
        'https://www.youtube-nocookie.com/embed/Tv-616JyD44'
    ]
};