export default {
    name: 'LayoutNature',
    props: ['data'],
    template: `
        <div class="container h-100">
            <div class="row h-100 align-items-center">
                
                <div class="col-lg-5 order-2 order-lg-1" data-aos="fade-right">
                    <div class="nature-text-content">
                        <div class="d-flex align-items-center mb-3">
                            <i class="fas fa-feather-alt text-danger fs-3 me-3"></i>
                            <h2 class="display-5 fw-bold mb-0 text-dark">{{ data.titulo }}</h2>
                        </div>
                        <h5 class="text-muted mb-4 fw-light fst-italic">{{ data.subtitulo }}</h5>
                        
                        <div class="lead text-dark mb-5" style="font-size: 1.1rem; line-height: 1.8;">
                            {{ data.history }}
                        </div>

                        <button class="btn btn-danger rounded-pill px-4 py-3 fw-bold shadow hover-scale" 
                                @click="$emit('open-story')">
                            <i class="fas fa-heart me-2"></i> Ver Fofura
                        </button>
                    </div>
                </div>

                <div class="col-lg-7 order-1 order-lg-2 mb-5 mb-lg-0" data-aos="zoom-in">
                    <div class="nature-frame position-relative mx-auto" style="transform: rotate(3deg);">
                        
                        <div class="bg-white p-3 pb-5 shadow-lg nature-card-inner" style="max-width: 500px; margin: 0 auto; border-radius: 4px;">
                            <div class="ratio ratio-4x3 overflow-hidden bg-dark position-relative group-hover-trigger border">
                                
                                <img :src="data.fotoPrincipal" class="w-100 h-100 object-fit-cover">

                                <div class="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-black bg-opacity-25 opacity-0 hover-opacity-100 transition-all cursor-pointer"
                                     @click="$emit('open-story')">
                                    <div class="text-center text-white backdrop-blur px-4 py-2 rounded-pill border border-white">
                                        <i class="fas fa-play-circle fs-1 mb-2"></i>
                                        <p class="mb-0 fw-bold small text-uppercase">Assistir Vídeos</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="mt-4 text-center">
                                <h3 class="mb-0 text-dark" style="font-family: 'Montserrat', sans-serif; letter-spacing: -1px;">{{ data.nomePet }}</h3>
                                <small class="text-muted">Do ovinho ao crescimento</small>
                            </div>
                        </div>

                        <div class="position-absolute top-0 start-100 translate-middle ms-3 mt-5 d-none d-lg-block">
                            <i class="fas fa-paw text-danger fa-3x opacity-25" style="transform: rotate(45deg);"></i>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    `
}