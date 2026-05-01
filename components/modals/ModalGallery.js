export default {
    name: 'ModalGallery',
    props: ['images', 'show'],
    emits: ['close', 'open-lightbox'],
    methods: {
        // Helper para lidar com strings e objetos de forma segura
        getSrc(path) {
            return typeof path === 'object' && path !== null ? path.src : path;
        },
        // Identifica vídeos locais (.mp4)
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
                            
                            <!-- GRID ITEM -->
                            <div v-for="(img, idx) in images" :key="idx" 
                                 class="gallery-grid-item bg-black position-relative overflow-hidden" 
                                 @click="$emit('open-lightbox', getSrc(img))">
                                
                                <!-- SE FOR YOUTUBE (Cria uma "miniatura" com o Iframe) -->
                                <div v-if="isYoutube(img)" class="w-100 h-100 d-flex align-items-center justify-content-center">
                                    <!-- Pointer-events: none impede o clique no player e permite abrir o Lightbox -->
                                    <iframe :src="getSrc(img) + '?controls=0&rel=0&mute=1&autoplay=1&loop=1&playsinline=1&modestbranding=1&playlist=' + getSrc(img).split('/').pop()" 
                                            frameborder="0" 
                                            class="w-100 h-100 position-absolute" 
                                            style="pointer-events: none; opacity: 0.7; transform: scale(1.35);">
                                    </iframe>
                                </div>

                                <!-- SE FOR MP4 LOCAL -->
                                <video v-else-if="isVideo(img)" 
                                       :src="getSrc(img)" 
                                       muted 
                                       class="w-100 h-100 object-fit-cover">
                                </video>

                                <!-- SE FOR IMAGEM -->
                                <img v-else :src="getSrc(img)" loading="lazy" class="w-100 h-100 object-fit-cover">
                                
                                <!-- OVERLAY DE HOVER COM ÍCONES DINÂMICOS -->
                                <div class="overlay">
                                    <i :class="isYoutube(img) ? 'fab fa-youtube text-danger' : (isVideo(img) ? 'fas fa-play' : 'fas fa-search-plus')"></i>
                                </div>
                                
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </Teleport>
    `
}