export const sectionDia5 = {
    layout: 'achievements',
    titulo: "Fim da Missão: O Retorno",
    subtitulo: "Madrugada e Sábado, 11 de Abril",
    ano: "11/Abr",
    customBgColor: "#0a0a0c", // Fundo escuro para manter a imersão
    resumo: "A transição de uma sexta-feira em São Paulo para o sábado de despedida. Uma madrugada agitada na capital paulista, a clássica prova do crime da água com gás e o voo de volta para casa com a bagagem cheia de conhecimento.",

    // Foto do aeroporto como capa do "Debriefing"
    fotoPrincipal: './assets/img/day_5/aeroporto_congonhas.jpg', 

    chapters: [
        {
            titulo: "Sextou: A Madrugada Paulista",
            icon: "fas fa-moon",
            texto: `
                <p>A sexta-feira se estendeu em uma noite muito bem aproveitada. Enquanto Renato reencontrava antigas amigas, eu jantei com minha prima e seu namorado. Depois, fui curtir a vibe incrível da Boate Tokyo.</p>
                <p>O checkpoint final da madrugada foi: juntamos a galera e fomos direto para o Méqui 1000 na Avenida Paulista. O surpreendente foi a estamina no dia seguinte: na manhã de sábado, ainda tive disposição para ver um outro amigo e um café da manhã excelente antes de me despedir de São Paulo.</p>
            `,
            fotos: [
                './assets/img/day_5/eu_na_tokyo.jpg',
                './assets/img/day_5/tokyo_1.jpg',
                './assets/img/day_5/tokyo_2.jpg',
                './assets/img/day_5/eu_minha_prima_e_seu_namorado.jpg',
                './assets/img/day_5/renato_e_amiga_1.jpeg',
                './assets/img/day_5/renato_e_amiga_2.jpeg',
                './assets/img/day_5/mequi_1000.jpg',
                './assets/img/day_5/eu_e_amigos_mequi_1000.jpg',
                './assets/img/day_5/eu_e_mais_amigos.jpg'
            ]
        },
        {
            titulo: "A Prova do Crime",
            icon: "fas fa-tint",
            texto: `
                <p>Lembra das 8 garrafas de 1,5L de água com gás compradas por engano no primeiro dia? Aqui está o registro oficial do nosso maior desafio paralelo da viagem.</p>
                <p>Tiramos essa foto para provar: sobrou apenas UMA garrafa cheia (a do Thiago). Renato e eu conseguimos a proeza de beber os outros quase 11 litros de puro gás ao longo dos dias. Sobrevivemos.</p>
            `,
            fotos: [
                './assets/img/day_5/agua_com_gas.jpg'
            ]
        },
        {
            titulo: "O Voo de Volta",
            icon: "fas fa-plane-departure",
            texto: `
                <p>Manhã de sábado, hora de dar tchau. Fomos para Congonhas, embarcamos às 12:40h e voamos de volta para casa, chegando em Recife às 16:10h.</p>
                <p>O cansaço físico era real, mas a sensação de dever cumprido era infinitamente maior. Trouxemos uma bagagem técnica gigantesca para aplicar na Propósito Digital e memórias que vão durar para sempre.</p>
            `,
            fotos: [
                './assets/img/day_5/aeroporto_congonhas.jpg',
                './assets/img/day_5/voando.jpg',
                './assets/img/day_5/janela_do_aviao_voando.jpg',
                './assets/img/day_5/aeroporto_janela_aviao.jpg'
            ],
            // Vídeo convertido para o Embed do YouTube Shorts!
            videos: [
                { 
                    src: 'https://www.youtube-nocookie.com/embed/wlD-lvwF_Vo', 
                    titulo: "Pouso em Recife", 
                    isYoutube: true 
                }
            ]
        }
    ],

    // Adicionado para caso você acione o ModalGallery neste dia
    galeriaExtra: [
        'https://www.youtube-nocookie.com/embed/wlD-lvwF_Vo'
    ]
};