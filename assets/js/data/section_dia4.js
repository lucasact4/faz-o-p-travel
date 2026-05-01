export const sectionDia4 = {
    layout: 'evolution', // Ativa o visual de Terminal Hacker / Credencial do Tropical
    titulo: "Sextou Paulista",
    subtitulo: "Sexta-feira, 10 de Abril",
    ano: "10/Abr",
    diaEvento: "02", // Define o INIT_DAY_02
    techIcons: ['fas fa-bug', 'fas fa-server', 'fas fa-microchip', 'fas fa-database', 'fas fa-network-wired'],
    customBgColor: "#050202", // Um fundo ligeiramente mais escuro que o Dia 3 para dar contraste
    resumo: "Segundo e último dia do Tropical on Rails. Já estávamos familiarizados com o ambiente e carimbamos o passaporte e 'Sextou' em São Paulo.",

    // Foto de destaque para a Credencial VIP do Dia 2 do evento
    fotoPrincipal: './assets/img/day_4/tropical_1.jpg', 
    
    // Mantemos o link da documentação, afinal o conhecimento continuou
    linkDocumentacao: "https://lucasact4.github.io/tropical_on_rails_documentation/",

    topicos: [
        {
            titulo: "Passaporte Carimbado",
            texto: "O segundo dia teve um ritmo diferente. Absorvemos as últimas palestras (incluindo o Fabio Akita) e garantimos o nosso passaporte do evento devidamente preenchido e carimbado.",
            
            // Transformando o tropical_video.mp4 em YouTube Embed
            videos: [
                { 
                    src: 'https://www.youtube-nocookie.com/embed/XWA6PkLiGok', 
                    titulo: "Clima do Tropical", 
                    isYoutube: true 
                }
            ],

            // Galeria limpa, só com as imagens
            galeria: [
                './assets/img/day_4/passaporte_rails.jpg',
                './assets/img/day_4/akita_tropical.jpeg'
            ]
        },
        {
            titulo: "A Equipe e a Resenha",
            texto: "Neste dia tiramos menos fotos posadas e focamos no evento. Gravamos um vídeo bem descontraído da equipe e aproveitamos o finalzinho do evento.",
            
            videos: [
                { 
                    src: 'https://www.youtube-nocookie.com/embed/ds0bLCGmSEA', 
                    titulo: "Resenha da Equipe", 
                    isYoutube: true 
                }
            ],

            galeria: [
                './assets/img/day_4/foto_equipe.jpg',
                './assets/img/day_4/equipe_no_tropical.jpg',
                './assets/img/day_4/thiago_na_cadeira.jpg',
                './assets/img/day_4/renato_no_tropical.jpeg'
            ]
        },
        {
            titulo: "Sextou",
            texto: "Terminado o evento, fomos aproveitar o final do dia, mesmo com bastante conhecimento adquirido e com o cérebro fritando de tanta informação.",
            galeria: [
                './assets/img/day_4/equipe_no_tropical_meme_1.jpg',
                './assets/img/day_4/equipe_no_tropical_meme_2.jpg',
                './assets/img/day_4/equipe_no_tropical_meme_3.jpg',
                './assets/img/day_4/equipe_no_tropical_meme_4.jpg',
                './assets/img/day_4/equipe_no_tropical_meme_5.jpg'
            ]
        }
    ],
    
    // Adicionamos os links de vídeo na galeriaExtra para que o ModalGallery consiga puxá-los!
    galeriaExtra: [
        'https://www.youtube-nocookie.com/embed/XWA6PkLiGok', // Vídeo Clima
        'https://www.youtube-nocookie.com/embed/ds0bLCGmSEA', // Vídeo Resenha
        './assets/img/day_4/tropical_1.jpg',
        './assets/img/day_4/tropical_2.jpg',
        './assets/img/day_4/tropical_3.jpg',
        './assets/img/day_4/tropical_4.jpg',
        './assets/img/day_4/tropical_5.jpg',
        './assets/img/day_4/tropical_6.jpg'
    ]
};