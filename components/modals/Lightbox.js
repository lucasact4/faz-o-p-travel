export default {
    props: ['image', 'current', 'total', 'hasNext', 'hasPrev'],
    methods: {
        // Função para identificar se é vídeo
        isVideo(path) {
            return path && path.toLowerCase().endsWith('.mp4');
        }
    },
    template: `
        <div class="custom-lightbox" @click.self="$emit('close')">
            <div class="lightbox-counter-top">{{ current }} / {{ total }}</div>
            <button class="btn-close-lightbox" @click="$emit('close')"><i class="fas fa-times"></i></button>
            
            <button v-if="hasPrev" class="lightbox-nav prev" @click.stop="$emit('prev')"><i class="fas fa-chevron-left"></i></button>
            
            <video v-if="isVideo(image)" 
                   :src="image" 
                   controls 
                   autoplay 
                   class="shadow-lg rounded"
                   style="max-width: 90vw; max-height: 85vh;">
            </video>

            <img v-else 
                 :src="image" 
                 style="max-width: 90vw; max-height: 85vh; border-radius: 12px; box-shadow: 0 10px 40px rgba(0,0,0,0.8); animation: zoomIn 0.3s ease;">
            
            <button v-if="hasNext" class="lightbox-nav next" @click.stop="$emit('next')"><i class="fas fa-chevron-right"></i></button>
        </div>
    `
}