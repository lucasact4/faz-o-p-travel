export default {
    name: 'ModalGallery',
    props: ['images', 'show'],
    emits: ['close', 'open-lightbox'],
    methods: {
        // Função para identificar se é vídeo
        isVideo(path) {
            return path && path.toLowerCase().endsWith('.mp4');
        }
    },
    template: `
        <Teleport to="body">
            <div v-if="show" class="story-modal-backdrop" @click.self="$emit('close')">
                <div class="story-modal-card" style="max-width: 1100px; width: 95%;">
                    <div class="story-header d-flex justify-content-between align-items-center">
                        <div>
                            <small><i class="fas fa-folder-open me-2"></i>DATABASE_IMG_STORAGE</small>
                            <h3 class="mb-0">Galeria Completa</h3>
                        </div>
                        <div class="d-flex align-items-center gap-3">
                            <span class="badge rounded-pill border border-secondary text-white-50 px-3 py-2" style="font-family: monospace;">
                                FILES: {{ images.length }}
                            </span>
                            <button class="btn-close-custom" @click="$emit('close')"><i class="fas fa-times"></i></button>
                        </div>
                    </div>
                    <div class="story-body bg-dark-grid custom-scroll" style="max-height: 80vh;">
                        <div class="gallery-grid">
                            <div v-for="(img, idx) in images" :key="idx" 
                                 class="gallery-grid-item" 
                                 @click="$emit('open-lightbox', img)">
                                
                                <video v-if="isVideo(img)" 
                                       :src="img" 
                                       muted 
                                       class="w-100 h-100 object-fit-cover">
                                </video>

                                <img v-else :src="img" loading="lazy" class="w-100 h-100 object-fit-cover">
                                
                                <div class="overlay">
                                    <i :class="isVideo(img) ? 'fas fa-play' : 'fas fa-search-plus'"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Teleport>
    `
}