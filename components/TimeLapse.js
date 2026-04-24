export default {
    name: 'TimeLapse',
    props: ['timeline'],
    template: `
        <section class="section-slide timelapse-journey position-relative overflow-hidden">
            
            <div class="position-absolute top-0 start-0 w-100 h-100" 
                 style="background-image: radial-gradient(rgba(255,255,255,0.02) 1px, transparent 1px); background-size: 40px 40px; opacity: 0.5;">
            </div>

            <div class="container h-100 d-flex flex-column justify-content-center position-relative" style="z-index: 10;">
                
                <div class="text-center mb-5" data-aos="fade-down">
                    <span class="text-uppercase fw-bold ls-2 px-3 py-1 rounded-pill" 
                          style="background: rgba(196,48,62,0.1); color: #c4303e; border: 1px solid rgba(196,48,62,0.2); font-size: 0.8rem;">
                        Itinerário de Viagem
                    </span>
                    <h2 class="display-4 fw-900 mt-3 mb-2 text-white">Linha do Tempo</h2>
                    <p class="text-white-50 w-75 mx-auto">
                        Acompanhe o fluxo da nossa missão, desde o embarque no Recife até o retorno com a bagagem cheia de código.
                    </p>
                </div>

                <div class="row row-cols-1 row-cols-md-2 row-cols-lg-5 g-3 justify-content-center">
                    
                    <div class="col" v-for="(item, index) in timeline" :key="index" 
                         data-aos="fade-up" 
                         :data-aos-delay="index * 100">
                        
                        <div class="card travel-card h-100 border-0 p-4" 
                             @click="$parent.scrollTo(index + 2)">
                            
                            <div class="journey-number">{{ (index + 1).toString().padStart(2, '0') }}</div>

                            <div class="card-body p-0 position-relative">
                                <div class="card-icon-wrap shadow-sm">
                                    <i :class="item.icon"></i>
                                </div>
                                
                                <span class="badge travel-badge mb-3">
                                    <i class="far fa-calendar-alt me-1"></i> {{ item.ano }}
                                </span>

                                <h5 class="card-title fw-bold text-white mb-2" style="font-size: 1.1rem;">{{ item.titulo }}</h5>
                                <p class="card-text small text-white-50" style="line-height: 1.4;">{{ item.desc }}</p>
                            </div>
                            
                            <div class="mt-4 pt-3 border-top border-white border-opacity-10">
                                <span class="text-danger fw-bold text-uppercase" style="font-size: 0.65rem; letter-spacing: 1px;">
                                    Ver Detalhes <i class="fas fa-chevron-right ms-1"></i>
                                </span>
                            </div>
                        </div>

                    </div>

                </div>
            </div>
        </section>
    `
}