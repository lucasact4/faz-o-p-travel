export default {
    name: 'LayoutLifestyle',
    props: ['data', 'todasAsFotos'],
    template: `
        <div class="container py-5">
            <div class="genetics-urban-panel" data-aos="zoom-in">
                
                <i class="fas fa-dna lab-overlay-icon dna"></i>
                <i class="fas fa-atom lab-overlay-icon atom"></i>

                <div class="row align-items-center position-relative" style="z-index: 2;">
                    
                    <div class="col-lg-5 mb-5 mb-lg-0">
                        <div class="mb-4 d-flex align-items-center gap-2">
                            <span class="text-danger animate-pulse"><i class="fas fa-microscope"></i></span>
                            <span class="font-monospace text-white-50 small" style="letter-spacing: 2px;">SEQUENCE_ANALYSIS_02</span>
                        </div>
                        
                        <h2 class="display-4 fw-900 text-white mb-2">{{ data.titulo }}</h2>
                        <h4 class="h6 font-monospace text-danger mb-4" style="letter-spacing: 4px; text-transform: uppercase;">
                            {{ data.subtitulo }} // LOG.{{ data.ano }}
                        </h4>
                        
                        <div class="lead text-white-50 mb-5" style="line-height: 1.8; font-size: 1rem; border-left: 1px solid rgba($primary-color, 0.3); padding-left: 20px;">
                            {{ data.resumo }}
                        </div>

                        <div class="d-flex flex-wrap gap-3">
                            
                            <!-- Botão Principal Corrigido (Fundo colorido, texto branco e destaque) -->
                            <button class="btn px-4 py-2 fw-bold text-white shadow-lg d-flex align-items-center transition-all" 
                                    style="background: #c4303e; border: 1px solid #ff7043; letter-spacing: 0.5px;" 
                                    @click="$emit('open-story')"
                                    onmouseover="this.style.filter='brightness(1.2)'" 
                                    onmouseout="this.style.filter='brightness(1)'">
                                <i class="fas fa-terminal me-2"></i> Abrir Log de Campo
                            </button>
                            
                            <!-- Botão de Assets Original (Intacto) -->
                            <button class="btn btn-outline-secondary rounded-pill px-4 fw-bold shadow-sm" 
                                    style="font-size: 0.75rem; border-style: dashed;"
                                    @click="$emit('open-gallery')">
                                <i class="fas fa-dna me-2"></i> Sequência de Assets
                            </button>
                            
                        </div>
                    </div>

                    <div class="col-lg-7">
                        <div class="specimen-composition" data-aos="fade-left">
                            
                            <div class="specimen-card shadow-lg" @click="$emit('open-lightbox', './assets/img/day_2/thiago_e_renato_laboratorio.jpg')">
                                <div class="specimen-id">ID: GENESIS_LAB_01</div>
                                <img src="./assets/img/day_2/thiago_e_renato_laboratorio.jpg" alt="Lab Genesis">
                            </div>

                            <div class="specimen-card shadow-lg" @click="$emit('open-lightbox', './assets/img/day_2/avenina_paulista_3.jpg')">
                                <div class="specimen-id">ID: URBAN_SCAN_02</div>
                                <img src="./assets/img/day_2/avenina_paulista_3.jpg" alt="Avenida Paulista">
                            </div>

                            <div class="specimen-card shadow-lg" @click="$emit('open-lightbox', './assets/img/day_2/thiago_ramen.jpg')">
                                <div class="specimen-id">ID: GASTRO_SEQ_03</div>
                                <img src="./assets/img/day_2/thiago_ramen.jpg" alt="Thiago Ramen">
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    `
}