export default {
    name: 'CoverSection',
    template: `
        <section class="section-slide position-relative overflow-hidden" style="background: linear-gradient(135deg, #0f0c10 0%, #1f0b0d 50%, #170800 100%);">
            
            <div class="position-absolute" style="top: -150px; left: -100px; width: 600px; height: 600px; background: radial-gradient(circle, rgba(196,48,62,0.15) 0%, transparent 70%); z-index: 0; filter: blur(40px);"></div>
            <div class="position-absolute" style="bottom: -150px; right: -100px; width: 600px; height: 600px; background: radial-gradient(circle, rgba(255,112,67,0.1) 0%, transparent 70%); z-index: 0; filter: blur(40px);"></div>
            
            <div class="position-absolute top-0 start-0 w-100 h-100" style="background-image: radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px); background-size: 30px 30px; z-index: 0;"></div>

            <div class="position-absolute top-0 start-0 w-100 p-4 p-lg-5 d-flex justify-content-between align-items-start" style="z-index: 10;">
                
                <div data-aos="fade-down" data-aos-delay="100" class="d-flex align-items-center">
                    <img src="./assets/img/logo-proposito.png" 
                         alt="Logo Propósito" 
                         class="me-3"
                         style="height: 55px; width: auto; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.5));">
                    
                    <div style="line-height: 1;" class="d-none d-md-block">
                        <span class="text-uppercase" style="font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 1.4rem; color: #c4303e; letter-spacing: -0.5px; display: block; text-shadow: 0 2px 4px rgba(0,0,0,0.8);">
                            Propósito.Digital
                        </span>
                    </div>
                </div>

                <div data-aos="fade-down" data-aos-delay="200" class="mt-2 mt-md-0">
                    <img src="./assets/img/tropical_logo_complete.svg" 
                         alt="Tropical on Rails" 
                         style="height: 40px; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.8)); opacity: 0.9;">
                </div>
            </div>

            <div class="container h-100 d-flex align-items-center position-relative" style="z-index: 5;">
                <div class="row w-100 align-items-center">
                    
                    <div class="col-lg-7 text-center text-lg-start d-flex flex-column justify-content-center mt-5 mt-lg-0" data-aos="fade-right">
                        
                        <div class="mb-4">
                            <span class="badge rounded-pill px-3 py-2" style="background-color: rgba(255, 112, 67, 0.1); color: #ff7043; border: 1px solid rgba(255, 112, 67, 0.3); letter-spacing: 2px; font-weight: 600;">
                                <i class="fas fa-ticket-alt me-2"></i> DIÁRIO DE BORDO
                            </span>
                        </div>
                        
                        <h1 class="display-1 fw-900 text-white text-uppercase mb-2" style="font-size: clamp(3.5rem, 8vw, 6rem); letter-spacing: -2px; line-height: 0.9;">
                            MISSÃO <br>
                            <span style="background: linear-gradient(90deg, #c4303e 0%, #ff7043 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">SÃO PAULO</span>
                        </h1>

                        <h2 class="h4 fw-light mb-4" style="color: #aaa; letter-spacing: 1px;">
                            Tropical on Rails 2026
                        </h2>

                        <p class="lead mb-5 mx-auto mx-lg-0" style="max-width: 500px; color: #888; font-size: 1.15rem; line-height: 1.6;">
                            Uma viagem sobre conhecimentos, alguns desafios, <br> 
                            12 litros de <span class="text-white fw-bold">água com gás</span> e muito <span style="color: #ff7043;" class="fw-bold">Ruby on Rails</span>.
                        </p>
                        
                        <div>
                            <button class="btn btn-lg rounded-pill px-5 py-3 fw-bold text-white shadow-lg" 
                                    style="background: linear-gradient(90deg, #c4303e 0%, #ff7043 100%); border: none; transition: transform 0.3s, box-shadow 0.3s;"
                                    onmouseover="this.style.transform='translateY(-3px)'; this.style.boxShadow='0 10px 20px rgba(196, 48, 62, 0.4)';"
                                    onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 10px 15px rgba(0,0,0,0.5)';"
                                    @click="rolarParaBaixo">
                                Embarcar na Jornada <i class="fas fa-plane-departure ms-2"></i>
                            </button>
                        </div>
                    </div>

                    <div class="col-lg-5 position-relative d-none d-lg-flex align-items-center justify-content-center" data-aos="fade-left" data-aos-delay="300">
                        
                        <div class="position-absolute" style="width: 320px; height: 420px; background: rgba(255,255,255,0.02); backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.05); border-radius: 24px; transform: rotate(6deg); box-shadow: 0 30px 60px rgba(0,0,0,0.5);"></div>
                        
                        <div class="position-relative" style="z-index: 2; width: 280px; height: 380px; border-radius: 16px; overflow: hidden; border: 2px solid rgba(255, 112, 67, 0.3); box-shadow: 0 20px 40px rgba(0,0,0,0.6); transform: rotate(-3deg); transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);" 
                             onmouseover="this.style.transform='rotate(0deg) scale(1.05)'; this.style.borderColor='rgba(255, 112, 67, 0.8)';" 
                             onmouseout="this.style.transform='rotate(-3deg) scale(1)'; this.style.borderColor='rgba(255, 112, 67, 0.3)';">
                            <img src="./assets/img/logo-perfil.jpg" alt="Lucas Vitor" style="width: 100%; height: 100%; object-fit: cover;">
                        </div>

                        <img src="./assets/img/tropical_logo.svg" alt="Selo Tropical" class="position-absolute" 
                             style="width: 100px; bottom: 10px; right: -10px; z-index: 3; filter: drop-shadow(0 15px 25px rgba(0,0,0,0.8)); animation: float 6s ease-in-out infinite;">
                             
                    </div>

                </div>
            </div>

            <div class="position-absolute bottom-0 start-50 translate-middle-x mb-4 text-center" 
                 style="z-index: 5; animation: bounce 2s infinite; opacity: 0.5;">
                <small class="d-block mb-1 text-uppercase" style="font-size: 0.65rem; letter-spacing: 3px; color: #fff;">Role para embarcar</small>
                <i class="fas fa-chevron-down text-white"></i>
            </div>

        </section>
    `,
    methods: {
        rolarParaBaixo() {
            const proximaSecao = document.getElementById('section-1');
            if (proximaSecao) {
                proximaSecao.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }
}