export default {
    name: 'LayoutStreaming',
    props: ['data'],
    template: `
        <div class="container h-100 d-flex align-items-center justify-content-center">
            <div class="streaming-card-wrapper w-100" data-aos="fade-up">
                
                <div class="streaming-bg">
                    <img :src="data.fotoPrincipal" alt="Background" class="bg-img">
                    <div class="bg-overlay"></div>
                </div>

                <div class="streaming-content row g-0 align-items-center">
                    
                    <div class="col-lg-7 p-5 text-white position-relative z-index-10">
                        
                        <button class="btn btn-dark border-secondary bg-opacity-50 mb-3 px-3 py-2 fw-bold ls-1 text-uppercase rounded-pill d-flex align-items-center gap-2 hover-scale"
                                @click="$emit('open-playlist')">
                            <i class="fas fa-play-circle text-danger"></i>
                            <span>Ouvir Playlist</span>
                        </button>
                        
                        <h2 class="display-4 fw-900 mb-3 text-shadow">{{ data.titulo }}</h2>
                        <h4 class="h5 fw-light text-white-50 mb-4">{{ data.subtitulo }}</h4>
                        
                        <div class="streaming-desc mb-5">
                            <p class="lead" v-html="data.resumo"></p>
                        </div>

                        <button class="btn btn-danger btn-lg rounded-pill px-5 py-3 fw-bold shadow-lg hover-scale"
                                @click="$emit('open-story')">
                            <i class="fas fa-th-large me-2"></i> Explorar Coleção
                        </button>
                    </div>

                    <div class="col-lg-5 d-none d-lg-flex justify-content-start align-items-center position-relative h-100">
                        <div class="poster-stack">
                            <div class="poster-card p-1" style="--d: 1; --r: -5deg; background-image: url('./assets/img/assistir/hxh.jpg');"></div>
                            <div class="poster-card p-2" style="--d: 2; --r: 3deg; background-image: url('./assets/img/assistir/interestelar.png');"></div> <div class="poster-card p-3" style="--d: 3; --r: 8deg; background-image: url('./assets/img/assistir/frieren.jpg');"></div>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    `
}