export default {
    props: ['image', 'current', 'total', 'hasNext', 'hasPrev'],
    methods: {
        // Garante que o link seja uma string limpa
        getSrc(path) {
            return typeof path === 'object' && path !== null ? path.src : path;
        },
        // Identifica se é vídeo local
        isVideo(path) {
            const src = this.getSrc(path);
            return src && typeof src === 'string' && src.toLowerCase().endsWith('.mp4');
        },
        // Identifica links do YouTube
        isYoutube(path) {
            const src = this.getSrc(path);
            return src && typeof src === 'string' && (src.includes('youtube.com') || src.includes('youtube-nocookie.com') || src.includes('youtu.be'));
        }
    },
    template: `
        <div class="custom-lightbox" @click.self="$emit('close')">
            <div class="lightbox-counter-top">{{ current }} / {{ total }}</div>
            <button class="btn-close-lightbox" @click="$emit('close')"><i class="fas fa-times"></i></button>
            
            <button v-if="hasPrev" class="lightbox-nav prev" @click.stop="$emit('prev')"><i class="fas fa-chevron-left"></i></button>
            
            <!-- YOUTUBE COM LOOP ATIVADO (O truque do playlist ali no final) -->
            <iframe v-if="isYoutube(image)"
                    :src="getSrc(image) + '?autoplay=1&loop=1&playlist=' + getSrc(image).split('/').pop()" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen
                    class="shadow-lg"
                    style="height: 85vh; aspect-ratio: 9/16; max-width: 90vw; border-radius: 12px; animation: zoomIn 0.3s ease; background: #000;">
            </iframe>

            <!-- VÍDEO LOCAL (Loop também ativado) -->
            <video v-else-if="isVideo(image)" 
                   :src="getSrc(image)" 
                   controls 
                   autoplay 
                   loop
                   class="shadow-lg rounded"
                   style="max-width: 90vw; max-height: 85vh; animation: zoomIn 0.3s ease;">
            </video>

            <!-- IMAGEM PADRÃO -->
            <img v-else 
                 :src="getSrc(image)" 
                 style="max-width: 90vw; max-height: 85vh; border-radius: 12px; box-shadow: 0 10px 40px rgba(0,0,0,0.8); animation: zoomIn 0.3s ease;">
            
            <button v-if="hasNext" class="lightbox-nav next" @click.stop="$emit('next')"><i class="fas fa-chevron-right"></i></button>
        </div>
    `
}