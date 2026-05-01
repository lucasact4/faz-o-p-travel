export const sectionDia3 = {
    layout: 'evolution',
    titulo: "O Início do Tropical",
    subtitulo: "Quinta-feira, 09 de Abril",
    ano: "09/Abr",
    diaEvento: "01", // Define o INIT_DAY_01
    techIcons: ['fas fa-gem', 'fas fa-code', 'fas fa-terminal', 'fas fa-laptop-code', 'fab fa-linux'],
    customBgColor: "#080404", // Fundo vermelho ultra escuro
    resumo: "O primeiro dia oficial de Tropical on Rails. Fomos os três juntos, devidamente credenciados. O clima estava incrível e focamos em absorver o máximo de conteúdo técnico.",

    fotoPrincipal: './assets/img/day_3/participantes_no_tropical_capa.jpg', 
    linkDocumentacao: "https://lucasact4.github.io/tropical_on_rails_documentation/",

    topicos: [
        {
            titulo: "O Ritual do Elevador",
            texto: "Tudo começa com a clássica foto no espelho do elevador. Pegamos nossos crachás, fizemos o check-in e entramos oficialmente no clima da conferência.",
            
            // Vídeo separado da galeria com o link do YouTube
            videos: [
                { 
                    src: 'https://www.youtube-nocookie.com/embed/8srUUTvhLIs', 
                    titulo: "Equipe no Elevador", 
                    isYoutube: true 
                }
            ],

            // Galeria só com as imagens
            galeria: [
                './assets/img/day_3/foto_elevador_equipe_indo evento_1.jpg',
                './assets/img/day_3/foto_elevador_equipe_indo evento_2.jpg',
                './assets/img/day_3/cracha_do_tropical.jpg',
                './assets/img/day_3/chegando_no_tropical.jpg'
            ]
        },
        {
            titulo: "Imersão e Networking",
            texto: "A fachada e o ambiente interno estavam fantásticos. Encontramos uma comunidade vibrante, tiramos fotos pelo evento e curtimos a infraestrutura.",
            galeria: [
                './assets/img/day_3/entrada_tropical.jpg',
                './assets/img/day_3/foto_da_equipe.jpg',
                './assets/img/day_3/lucas_tropical_1.jpg',
                './assets/img/day_3/renato_tropical_1.jpg',
                './assets/img/day_3/thiago_tropical_1.jpg',
                './assets/img/day_3/participantes_no_tropical.jpg'
            ]
        },
        {
            titulo: "Palestras e Código",
            texto: "Foquei em registrar os pontos que mais me chamaram a atenção: novidades do ecossistema Rails, Herb e Devcontainers. Todo esse conhecimento virou a documentação técnica que você pode acessar abaixo.",
            
            // Vídeo da palestra separado
            videos: [
                { 
                    src: 'https://www.youtube-nocookie.com/embed/68pd9IlyOEA', 
                    titulo: "Palestra Tropical", 
                    isYoutube: true 
                }
            ],

            galeria: [
                './assets/img/day_3/cadeira_do_tropical.jpg'
            ]
        }
    ],
    
    // Todos os links de vídeo inseridos aqui para o ModalGallery puxar as capas animadas!
    galeriaExtra: [
        'https://www.youtube-nocookie.com/embed/8srUUTvhLIs', // Vídeo Elevador
        'https://www.youtube-nocookie.com/embed/68pd9IlyOEA', // Vídeo Palestra
        'https://www.youtube-nocookie.com/embed/zzaWPtqgZXc', // Vídeo Prato do Lucas
        './assets/img/day_3/foto_da_equipe_meme_1.jpg',
        './assets/img/day_3/foto_da_equipe_meme_2.jpg',
        './assets/img/day_3/foto_da_equipe_meme_3.jpg',
        './assets/img/day_3/lucas_e_thiago_caminhando.jpeg',
        './assets/img/day_3/renato_e_lucas_tropical.jpg',
        './assets/img/day_3/renato_e_thiago_tropical.jpg',
        './assets/img/day_3/thiago_e_renato_indo evento.jpg',
        './assets/img/day_3/thiago_e_renato_no_tropical.jpg',
        './assets/img/day_3/tropical_1.jpg',
        './assets/img/day_3/tropical_2.jpg',
        './assets/img/day_3/tropical_3.jpg',
        './assets/img/day_3/tropical_congaz.jpg'
    ]
};