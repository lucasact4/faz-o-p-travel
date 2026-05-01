export default {
    name: 'LayoutBiography',
    props: ['data', 'isInverted', 'isDark', 'todasAsFotos'],
    template: `
        <div class="container py-4">
            <div class="dossier-panel p-4 p-lg-5 position-relative" data-aos="zoom-in">
                
                <div class="position-absolute top-0 end-0 p-4 opacity-10" style="pointer-events: none;">
                    <i class="fas fa-plane-arrival fa-5x text-white"></i>
                </div>

                <div class="row align-items-center" :class="{'flex-row-reverse': isInverted}">
                    
                    <div class="col-lg-6 mb-5 mb-lg-0 position-relative" style="z-index: 10;">
                        <div class="d-flex flex-wrap align-items-center mb-4 gap-3">
                            <span class="boarding-pass-badge">
                                <i class="fas fa-ticket-alt me-2"></i> FLIGHT_LOG: {{ data.ano }}
                            </span>
                            <span class="status-indicator font-monospace text-success fw-bold">
                                <span class="fas fa-circle text-success me-1 animate-blink" style="font-size: 0.5rem;"></span> ARRIVED_SP
                            </span>
                        </div>
                        
                        <h2 class="display-5 fw-900 mb-3 text-white text-uppercase ls-1" style="text-shadow: 0 5px 15px rgba(0,0,0,0.8);">
                            {{ data.titulo }}
                        </h2>
                        
                        <h4 class="h5 fw-light mb-4 font-monospace" style="color: #ff7043; border-left: 3px solid #c4303e; padding-left: 12px;">
                            > {{ data.subtitulo }}
                        </h4>
                        
                        <div class="logbook-text mb-5 text-white-50" style="font-size: 1.1rem;" v-html="data.resumo"></div>
                        
                        <button class="btn btn-lg rounded-pill px-4 py-3 fw-bold shadow-lg hover-scale text-white" 
                                style="background: linear-gradient(45deg, #c4303e, #ff7043); border: none;"
                                @click="$emit('open-story')">
                            <i class="fas fa-folder-open me-2"></i> Abrir Dossiê Completo
                        </button>
                    </div>

                    <div class="col-lg-6 position-relative" style="z-index: 10;">
                        
                        <div class="evidence-main mx-auto mb-5" style="max-width: 90%;" data-aos="fade-left" @click="$emit('open-lightbox', data.fotoPrincipal)">
                            <div class="evidence-tape"></div>
                            <img :src="data.fotoPrincipal" class="evidence-img">
                            <div class="top-secret-stamp">CONFIDENTIAL</div>
                        </div>
                        
                        <div class="d-flex flex-column align-items-center gap-4" data-aos="fade-up" data-aos-delay="200">
                            
                            <!-- ROLO DE FILME (Atualizado para YouTube Shorts e MP4) -->
                            <div v-if="data.videosDestaque && data.videosDestaque.length > 0" class="film-strip shadow-lg">
                                <div v-for="(video, idx) in data.videosDestaque" 
                                    :key="'vid'+idx" 
                                    class="film-frame bg-black position-relative"
                                    @click="$emit('open-lightbox', video.src, data.videosDestaque.map(v => v.src))">
                                    
                                    <!-- Se for Youtube (Miniatura Iframe Oculta para Cliques) -->
                                    <iframe v-if="video.isYoutube" 
                                            :src="video.src + '?autoplay=1&mute=1&controls=0&rel=0&loop=1&playsinline=1&modestbranding=1&playlist=' + video.src.split('/').pop()"
                                            frameborder="0" 
                                            class="w-100 h-100 position-absolute start-0 top-0" 
                                            style="pointer-events: none; opacity: 0.6; transform: scale(1.35);">
                                    </iframe>

                                    <!-- Fallback se for MP4 local -->
                                    <video v-else :src="video.src" muted onmouseover="this.play()" onmouseout="this.pause()" class="w-100 h-100 object-fit-cover"></video>
                                    
                                    <!-- Ícone centralizado -->
                                    <div class="position-absolute top-50 start-50 translate-middle" style="pointer-events: none; z-index: 5;">
                                        <i :class="video.isYoutube ? 'fab fa-youtube text-danger' : 'fas fa-play-circle text-white'" 
                                           style="font-size: 1.5rem; text-shadow: 0 0 10px rgba(0,0,0,0.8); opacity: 0.8;"></i>
                                    </div>
                                </div>
                            </div>

                            <!-- FOTOS EXTRAS (Grid abaixo do Rolo de Filme) -->
                            <div class="video-evidence-grid shadow-lg p-2 rounded" style="background: rgba(0,0,0,0.4); border: 1px solid rgba(255,255,255,0.05); flex-wrap: wrap;">
                                <div v-for="(img, idx) in todasAsFotos.slice(1, 6)" :key="idx" 
                                     class="video-tape" 
                                     @click="$emit('open-lightbox', img)">
                                    
                                    <!-- Fallback visual caso a imagem da galeriaExtra seja um link de Youtube -->
                                    <img v-if="typeof img === 'string' && img.includes('youtube')" src="./assets/img/tropical_logo.svg" loading="lazy" style="filter: grayscale(100%) opacity(0.5); object-fit: contain; padding: 10px;">
                                    <img v-else :src="img" loading="lazy">
                                    
                                    <div class="play-overlay"><i class="fas fa-search-plus"></i></div>
                                </div>
                                
                                <div v-if="todasAsFotos.length > 6" 
                                     class="video-tape d-flex align-items-center justify-content-center"
                                     style="background: #222; min-width: 60px;"
                                     @click="$emit('open-gallery')">
                                    <span class="text-white fw-bold fs-5">+{{ todasAsFotos.length - 6 }}</span>
                                </div>
                            </div>

                        </div>

                    </div>
                </div>
            </div>
        </div>
    `
}