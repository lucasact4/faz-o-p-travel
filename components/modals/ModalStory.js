export default {
    name: 'ModalStory',
    props: ['show', 'data'],
    emits: ['close', 'open-lightbox'],
    data() {
        return { activeChapter: 0 }
    },
    methods: {
        scrollToChapter(index) {
            this.activeChapter = index;
            const el = document.getElementById(`chapter-${index}`);
            if(el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        },
        isVideo(path) {
            return path && path.toLowerCase().endsWith('.mp4');
        }
    },
    template: `
        <Teleport to="body">
            <div v-if="show" class="story-modal-backdrop" @click.self="$emit('close')">
                
                <div class="story-modal-card" :class="{'h-100': data.layout === 'achievements'}" style="max-width: 1000px; width: 95%;">
                    
                    <div v-if="data.layout !== 'achievements'" class="story-header">
                        <div class="d-flex justify-content-between align-items-center w-100">
                            <div>
                                <small class="text-uppercase ls-2"><i class="fas fa-file-invoice me-2"></i>MISSION_REPORT_LOG // {{ data.ano }}</small>
                                <h3 class="mb-0">{{ data.titulo }}</h3>
                            </div>
                            <button class="btn-close-custom" @click="$emit('close')"><i class="fas fa-times"></i></button>
                        </div>
                    </div>
                    
                    <div v-if="data.layout !== 'achievements'" class="story-body custom-scroll" style="max-height: 80vh;">
                        
                        <div v-if="data.layout === 'biography' || data.layout === 'evolution'">
                            
                            <!-- LOOP DOS TÓPICOS (Isso você já tem) -->
                            <div v-for="(topico, index) in data.topicos" :key="index" class="mb-5 fade-in-text">
                                <div class="d-flex align-items-center mb-3">
                                    <div class="bg-danger" style="width: 4px; height: 24px; margin-right: 15px;"></div>
                                    <h4 class="text-white fw-bold mb-0">{{ topico.titulo }}</h4>
                                </div>
                                
                                <div class="story-text mb-4 ps-4 text-white-50" v-html="topico.texto"></div>
                                
                                <div v-if="topico.videos && topico.videos.length > 0" class="row g-4 mb-4 ps-4">
                                    <div v-for="(vid, vIdx) in topico.videos" :key="'yt'+vIdx" class="col-md-8 col-lg-5">
                                        <div class="video-vertical-container shadow-lg border border-success border-opacity-25 rounded overflow-hidden">
                                            
                                            <!-- Cabeçalho do Vídeo -->
                                            <div class="bg-black p-2 border-bottom border-success border-opacity-25 d-flex justify-content-between align-items-center">
                                                <small class="text-success font-monospace" style="font-size: 0.65rem;">
                                                    <i :class="vid.isYoutube ? 'fab fa-youtube' : 'fas fa-video'" class="me-1"></i> STREAM_FEED // {{ vid.titulo }}
                                                </small>
                                                <i class="fas fa-circle text-success animate-blink" style="font-size: 0.5rem;"></i>
                                            </div>
                                            
                                            <!-- Player com a altura forçada inline para não sumir -->
                                            <div class="ratio bg-black" style="--bs-aspect-ratio: 177.77%;">
                                                <!-- Se for Youtube, usa IFRAME -->
                                                <iframe v-if="vid.isYoutube" 
                                                        :src="vid.src" 
                                                        title="YouTube video player" 
                                                        frameborder="0" 
                                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                                        allowfullscreen>
                                                </iframe>
                                                
                                                <!-- Se for Local, usa VIDEO -->
                                                <video v-else controls class="w-100 h-100">
                                                    <source :src="vid.src" type="video/mp4">
                                                </video>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <!-- GALERIA DE FOTOS -->
                                <div v-if="topico.galeria" class="row g-3 ps-4">
                                    <div v-for="(img, i) in topico.galeria" :key="i" class="col-6 col-md-4">
                                        <div class="gallery-grid-item ratio ratio-16x9 shadow-sm" @click="$emit('open-lightbox', img, topico.galeria)">
                                            <video v-if="isVideo(img)" :src="img" muted class="w-100 h-100 object-fit-cover"></video>
                                            <img v-else :src="img" class="w-100 h-100 object-fit-cover">
                                            <div class="overlay"><i :class="isVideo(img) ? 'fas fa-play' : 'fas fa-search-plus'"></i></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- ========================================== -->
                            <!-- NOVO: BOTÃO DA DOCUMENTAÇÃO NO FINAL DO LOG -->
                            <!-- ========================================== -->
                            <div v-if="data.linkDocumentacao" class="mt-2 mb-5 p-4 rounded-4 border border-success border-opacity-25 text-center position-relative overflow-hidden" style="background: rgba(0,255,65,0.03);">
                                
                                <!-- Textura de fundo estilo "scan" -->
                                <div class="position-absolute top-0 start-0 w-100 h-100" style="background: repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,255,65,0.02) 10px, rgba(0,255,65,0.02) 20px); pointer-events: none;"></div>
                                
                                <div class="position-relative z-1">
                                    <h5 class="text-white font-monospace fw-bold mb-3 d-flex align-items-center justify-content-center">
                                        <i class="fas fa-database text-success me-2"></i> KNOWLEDGE_BASE_READY
                                    </h5>
                                    
                                    <p class="text-white-50 mb-4" style="font-size: 0.95rem;">
                                        Os registros técnicos adquiridos neste log foram compilados. A documentação completa pode ser acessada na base externa.
                                    </p>
                                    
                                    <a :href="data.linkDocumentacao" target="_blank" 
                                       class="btn px-4 py-3 fw-bold text-white rounded-pill d-inline-flex align-items-center transition-all text-decoration-none" 
                                       style="background: #198754; border: 1px solid #20c997; box-shadow: 0 0 15px rgba(25,135,84,0.4);"
                                       onmouseover="this.style.filter='brightness(1.2)'" 
                                       onmouseout="this.style.filter='brightness(1)'">
                                        <i class="fas fa-external-link-square-alt me-2"></i> Acessar Documentação Técnica
                                    </a>
                                </div>
                            </div>

                        </div>

                        <div v-if="data.layout === 'lifestyle'">
                            <div v-for="(cap, index) in data.capitulos" :key="index" class="mb-5 pb-5 border-bottom border-white border-opacity-10">
                                
                                <div class="d-flex align-items-center mb-4">
                                    <div class="chapter-number-badge me-3">#0{{ index + 1 }}</div>
                                    <div>
                                        <h4 class="text-white fw-bold mb-0">{{ cap.titulo }}</h4>
                                        <small class="text-danger font-monospace" style="font-size: 0.65rem;">LOG_ENTRY_VALIDATED</small>
                                    </div>
                                </div>
                                
                                <p class="story-text text-white-50 mb-4 ps-lg-5" style="border-left: 2px solid rgba(255,255,255,0.05);">
                                    {{ cap.descricao }}
                                </p>

                                <div v-if="cap.destaqueVideo" class="ps-lg-5 mb-4">
                                    <div class="video-vertical-container shadow-lg" style="max-width: 500px;">
                                        <div class="ratio ratio-16x9 bg-black rounded overflow-hidden border border-secondary border-opacity-25">
                                            <video controls class="w-100 h-100"><source :src="cap.destaqueVideo.src" type="video/mp4"></video>
                                        </div>
                                        <div class="p-2 bg-dark text-center"><small class="text-white-50 fw-bold">{{ cap.destaqueVideo.titulo }}</small></div>
                                    </div>
                                </div>
                                
                                <div class="row g-3 ps-lg-5">
                                    <div v-for="(foto, i) in cap.fotos" :key="i" class="col-6 col-sm-4 col-md-3">
                                        <div class="gallery-grid-item ratio ratio-1x1 shadow-sm" @click="$emit('open-lightbox', foto, cap.fotos)">
                                            <video v-if="isVideo(foto)" :src="foto" muted class="w-100 h-100 object-fit-cover"></video>
                                            <img v-else :src="foto" class="w-100 h-100 object-fit-cover">
                                            <div class="overlay"><i :class="isVideo(foto) ? 'fas fa-play' : 'fas fa-search-plus'"></i></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div v-if="data.midiasExtras" class="mt-5 border-top border-white border-opacity-10 pt-5">
                            <h5 class="fw-bold mb-4 text-white d-flex align-items-center">
                                <i class="fas fa-satellite text-danger me-3"></i>RASTREIO_GEOGRÁFICO
                            </h5>
                            <div class="row g-4">
                                <div v-for="(midia, idx) in data.midiasExtras" :key="idx" 
                                     :class="idx === data.midiasExtras.length - 1 ? 'col-12' : 'col-md-6'">
                                    <div class="map-card-dark shadow-lg">
                                        <div class="ratio" :class="idx === data.midiasExtras.length - 1 ? 'ratio-21x9' : 'ratio-16x9'">
                                            <iframe :src="midia.src" style="border:0; filter: invert(90%) hue-rotate(180deg) brightness(0.8);" allowfullscreen loading="lazy"></iframe>
                                        </div>
                                        <div class="p-3 bg-black text-center border-top border-white border-opacity-10">
                                            <small class="text-white-50 fw-bold font-monospace">COORDINATES: {{ midia.titulo }}</small>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div v-if="data.layout === 'achievements'" class="modal-layout-sidebar d-flex h-100 overflow-hidden rounded-4" style="background: #050505; border: 1px solid rgba(196,48,62,0.3); box-shadow: 0 0 50px rgba(0,0,0,0.9);">
                        
                        <div class="modal-sidebar custom-scroll p-0 d-none d-md-flex flex-column" style="width: 280px; background: #080808; border-right: 1px solid rgba(255,255,255,0.05);">
                            
                            <div class="p-4 border-bottom border-white border-opacity-10 position-relative overflow-hidden">
                                <div class="position-absolute top-0 start-0 w-100 h-100" style="background: repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(196,48,62,0.05) 2px, rgba(196,48,62,0.05) 4px);"></div>
                                <div class="position-relative z-1">
                                    <small class="text-danger fw-bold d-block mb-1 font-monospace"><i class="fas fa-satellite-dish me-2 animate-blink"></i>SYS.NAV_</small>
                                    <h5 class="text-white fw-bold mb-0 text-uppercase ls-1">Índice de Logs</h5>
                                </div>
                            </div>

                            <div class="py-2 flex-grow-1 custom-scroll" style="overflow-y: auto;">
                                <div v-for="(cap, idx) in data.chapters" :key="idx" 
                                     class="p-3 mx-2 my-1 cursor-pointer border border-transparent rounded transition-all position-relative overflow-hidden"
                                     :class="{'bg-danger bg-opacity-10 border-danger border-opacity-50': activeChapter === idx, 'hover-bg-dark': activeChapter !== idx}"
                                     @click="scrollToChapter(idx)">
                                    
                                    <div class="position-absolute start-0 top-0 h-100 transition-all" :class="activeChapter === idx ? 'bg-danger' : 'bg-transparent'" style="width: 3px;"></div>
                                    
                                    <div class="d-flex align-items-center justify-content-between ps-2">
                                        <div class="d-flex align-items-center gap-3">
                                            <i :class="cap.icon" :class="activeChapter === idx ? 'text-danger' : 'text-white-50'"></i>
                                            <div>
                                                <div class="small fw-bold font-monospace" :class="activeChapter === idx ? 'text-white' : 'text-white-50'" style="font-size: 0.7rem;">CHKPT_0{{ idx + 1 }}</div>
                                                <div class="text-truncate text-white-50" style="max-width: 140px; font-size: 0.8rem;">{{ cap.titulo }}</div>
                                            </div>
                                        </div>
                                        <span v-if="activeChapter === idx" class="badge bg-danger rounded-0" style="font-size: 0.5rem; letter-spacing: 1px;">ACTIVE</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="p-3 border-top border-white border-opacity-10 text-center">
                                <img src="./assets/img/tropical_logo.svg" style="width: 60px; opacity: 0.2;">
                            </div>
                        </div>

                        <div class="modal-content-area custom-scroll flex-grow-1 p-0 position-relative" style="background: #0a0a0a; overflow-y: auto;">
                            
                            <div class="position-fixed" style="inset: 0; background-image: radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px); background-size: 20px 20px; pointer-events: none; z-index: 0;"></div>

                            <div class="p-4 p-lg-5 position-relative" style="z-index: 1;">
                                <button class="btn-close-custom" @click="$emit('close')" style="position: absolute; top: 20px; right: 20px; z-index: 100;"><i class="fas fa-times"></i></button>
                                
                                <div class="mb-5 p-4 rounded-3 border border-danger border-opacity-25 position-relative overflow-hidden" style="background: rgba(196,48,62,0.03);">
                                    <div class="d-flex align-items-center justify-content-between mb-3">
                                        <small class="text-danger fw-bold font-monospace"><i class="fas fa-lock me-2"></i>FINAL_DEBRIEFING_</small>
                                        <span class="badge border border-danger text-danger font-monospace bg-dark">CONFIDENTIAL</span>
                                    </div>
                                    <h2 class="display-5 fw-900 text-white mb-3 text-uppercase ls-1">{{ data.titulo }}</h2>
                                    <div class="lead text-white-50 font-monospace" style="font-size: 0.95rem; border-left: 2px solid rgba(196,48,62,0.5); padding-left: 15px;">
                                        > {{ data.resumo }}
                                    </div>
                                </div>

                                <div class="position-relative ms-2 ms-md-4 mt-5">
                                    <div class="position-absolute start-0 top-0 h-100 bg-danger opacity-25" style="width: 2px; transform: translateX(-50%);"></div>

                                    <div v-for="(cap, idx) in data.chapters" :key="idx" :id="'chapter-' + idx" class="mb-5 position-relative ps-4 ps-md-5">
                                        
                                        <div class="position-absolute start-0 translate-middle d-flex align-items-center justify-content-center rounded-circle bg-black border border-danger" 
                                             style="width: 40px; height: 40px; top: 0; z-index: 2; box-shadow: 0 0 15px rgba(196,48,62,0.5);">
                                            <i :class="cap.icon" class="text-danger small"></i>
                                        </div>

                                        <div class="d-flex align-items-center mb-3 mt-1">
                                            <h3 class="text-white fw-bold mb-0 text-uppercase ls-1">{{ cap.titulo }}</h3>
                                        </div>
                                        
                                        <div class="story-text text-white-50 mb-4" style="line-height: 1.8; padding: 15px; background: rgba(255,255,255,0.02); border-radius: 8px; border: 1px solid rgba(255,255,255,0.05);" v-html="cap.texto"></div>
                                        
                                        <!-- ========================================== -->
                                        <!-- BLOCO DE VÍDEOS CORRIGIDO PARA ACHIEVEMENTS -->
                                        <!-- ========================================== -->
                                        <div v-if="cap.videos && cap.videos.length > 0" class="row g-4 mb-4">
                                            <div v-for="(vid, vIdx) in cap.videos" :key="vIdx" class="col-md-9 col-lg-8">
                                                <div class="video-vertical-container shadow-lg border border-danger border-opacity-25 rounded overflow-hidden position-relative">
                                                    
                                                    <!-- Cabeçalho -->
                                                    <div class="bg-black p-2 border-bottom border-danger border-opacity-25 d-flex justify-content-between align-items-center">
                                                        <small class="text-danger font-monospace" style="font-size: 0.65rem;">
                                                            <i :class="vid.isYoutube ? 'fab fa-youtube' : 'fas fa-video'" class="me-1"></i> REC_FEED // {{ vid.titulo }}
                                                        </small>
                                                        <i class="fas fa-circle text-danger animate-blink" style="font-size: 0.5rem;"></i>
                                                    </div>
                                                    
                                                    <!-- Player adaptado para Iframe/YouTube -->
                                                    <div class="ratio bg-black" style="--bs-aspect-ratio: 177.77%;">
                                                        <iframe v-if="vid.isYoutube" 
                                                                :src="vid.src" 
                                                                title="YouTube video player" 
                                                                frameborder="0" 
                                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                                                allowfullscreen>
                                                        </iframe>
                                                        <video v-else controls class="w-100 h-100">
                                                            <source :src="vid.src" type="video/mp4">
                                                        </video>
                                                    </div>
                                                    
                                                </div>
                                            </div>
                                        </div>

                                        <div v-if="cap.fotos && cap.fotos.length > 0" class="row g-3">
                                            <div v-for="(foto, fIdx) in cap.fotos" :key="fIdx" class="col-6 col-md-4 col-lg-3">
                                                <div class="gallery-grid-item ratio ratio-4x3 shadow border border-white border-opacity-10 rounded-3 overflow-hidden" @click="$emit('open-lightbox', foto, cap.fotos)">
                                                    <video v-if="isVideo(foto)" :src="foto" muted class="w-100 h-100 object-fit-cover"></video>
                                                    <img v-else :src="foto" class="w-100 h-100 object-fit-cover" style="filter: grayscale(20%); transition: filter 0.3s;" onmouseover="this.style.filter='grayscale(0%)'" onmouseout="this.style.filter='grayscale(20%)'">
                                                    <div class="overlay"><i :class="isVideo(foto) ? 'fas fa-play' : 'fas fa-search-plus'"></i></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                <div class="text-center py-5 mt-5 border-top border-white border-opacity-10">
                                    <div class="d-inline-block p-3 rounded-circle border border-danger border-opacity-50 mb-3 hover-bg-dark transition-all" style="cursor: pointer;" @click="$emit('close')">
                                        <i class="fas fa-power-off text-danger fs-3"></i>
                                    </div>
                                    <p class="font-monospace small text-white-50 animate-pulse m-0" style="letter-spacing: 2px;">CONNECTION_TERMINATED</p>
                                </div>

                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </Teleport>
    `
}