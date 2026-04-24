export default {
    name: 'LayoutAchievements',
    props: ['data', 'isDark'],
    emits: ['open-story', 'open-chapter'],
    template: `
        <div class="container h-100 d-flex flex-column justify-content-center py-5 position-relative" style="z-index: 2;">
            
            <div class="position-absolute top-0 start-0 w-100 h-100 overflow-hidden" style="z-index: -1; pointer-events: none;">
                <div class="neon-orb" style="top: 0%; left: 10%; background: #ff007f;"></div>
                <div class="neon-orb" style="bottom: -10%; right: 10%; background: #7000ff;"></div>
                <div class="neon-orb" style="top: 40%; left: 50%; background: #00f0ff; transform: translate(-50%, -50%); opacity: 0.15;"></div>
            </div>
            
            <div class="text-center mb-5" data-aos="fade-down">
                <span class="badge px-4 py-2 mb-3 shadow-sm text-uppercase font-monospace" style="background: rgba(255, 0, 127, 0.15); border: 1px solid #ff007f; color: #ffb3d9; letter-spacing: 2px; box-shadow: 0 0 15px rgba(255,0,127,0.3);">
                    <i class="fas fa-glass-cheers me-2 animate-blink"></i> SYSTEM_SHUTDOWN // SEXTOU_MODE
                </span>
                
                <h2 class="fw-900 mb-3 text-white display-4 text-uppercase ls-1 neon-title">{{ data.titulo }}</h2>
                <p class="text-white-50 mx-auto mb-4 lead" style="max-width: 700px; text-shadow: 0 2px 4px rgba(0,0,0,0.8);">{{ data.resumo }}</p>
                
                <button class="btn btn-lg rounded-pill px-5 py-3 fw-bold shadow-lg hover-scale party-btn" 
                        @click="$emit('open-story')">
                    <i class="fas fa-film me-2"></i> Ler Final
                </button>
            </div>

            <div class="row row-cols-1 row-cols-md-3 g-4 justify-content-center mt-2" data-aos="fade-up" data-aos-delay="200">
                
                <div v-for="(cap, index) in data.chapters" :key="index" class="col">
                    
                    <div class="achievement-card shadow-lg rounded-4 h-100 position-relative overflow-hidden d-flex flex-column party-card"
                         @click="$emit('open-chapter', index)">
                        
                        <div v-if="cap.fotos && cap.fotos.length > 0" class="position-absolute w-100 h-100 top-0 start-0"
                             :style="{ backgroundImage: 'url(' + cap.fotos[0] + ')', backgroundSize: 'cover', backgroundPosition: 'center', opacity: '0.5', filter: 'saturate(1.5) contrast(1.2)' }">
                        </div>
                        
                        <div class="position-absolute w-100 h-100 top-0 start-0" style="background: linear-gradient(to top, rgba(10,10,12,1) 15%, rgba(10,10,12,0.3) 100%); z-index: 1;"></div>
                        
                        <div class="card-body p-4 text-center d-flex flex-column align-items-center justify-content-end flex-grow-1 position-relative" style="z-index: 2;">
                            
                            <div class="icon-box-mini mb-3 d-flex align-items-center justify-content-center rounded-circle party-icon" style="width: 65px; height: 65px;">
                                <i :class="cap.icon" style="font-size: 1.8rem;"></i>
                            </div>
                            
                            <h5 class="fw-bold mb-2 text-white" style="letter-spacing: 0.5px; text-shadow: 0 2px 10px rgba(0,0,0,0.9);">{{ cap.titulo }}</h5>
                            
                            <p class="text-white-50 mb-0" style="font-size: 0.85rem; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; line-height: 1.6; text-shadow: 0 1px 3px rgba(0,0,0,0.9);">
                                {{ cap.texto.replace(/<[^>]*>?/gm, '') }}
                            </p>
                        </div>

                        <div class="card-footer text-center py-3 border-0 position-relative" style="background: rgba(0,0,0,0.7); backdrop-filter: blur(5px); z-index: 2;">
                            <span class="party-link font-monospace fw-bold" style="font-size: 0.7rem; letter-spacing: 2px;">
                                UNLOCK_MEMORY_0{{ index + 1 }} <i class="fas fa-chevron-right ms-2" style="font-size: 0.6rem;"></i>
                            </span>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    `
}