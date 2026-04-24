export default {
    name: 'FooterSection',
    template: `
        <section class="section-slide bg-dark-theme d-flex align-items-center justify-content-center position-relative overflow-hidden">
            
            <div class="position-absolute top-0 start-0 w-100 h-100" style="pointer-events: none; background-image: radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px); background-size: 30px 30px;">
                <div class="position-absolute w-100 h-100 border border-success rounded-circle animate-pulse" style="top: -50vh; left: -50vw; opacity: 0.1; transform: scale(1.5);"></div>
            </div>

            <div class="container text-center position-relative z-index-10">
                
                <div class="logos-wrapper mx-auto mb-5" data-aos="zoom-in" data-aos-duration="1000">
                    <img src="./assets/img/logo-proposito.png" alt="Propósito Digital" class="base-logo">
                    <img src="./assets/img/tropical_logo.svg" alt="Tropical on Rails" class="overlay-logo">
                </div>

                <div data-aos="fade-up">
                    <span class="text-success small mb-2 d-block font-monospace animate-blink"><i class="fas fa-satellite-dish me-2"></i>LOG_OFF_SEQUENCE_INITIATED</span>
                    <h2 class="display-4 fw-900 mb-3 text-white text-uppercase ls-1">Dossiê Encerrado.</h2>
                    <p class="lead text-white-50 mx-auto mb-5" style="max-width: 650px; font-size: 1rem; line-height: 1.8;">
                        Estamos gratos pela oportunidade de compartilhar essa imersão em São Paulo com a <strong>Propósito Digital</strong>. Juntos, absorvemos novidades do ecossistema Rails, fortalecemos laços e trouxemos bagagem técnica valiosa. O código continua!
                    </p>
                </div>

                <div class="contacts-panel p-4 mt-2" data-aos="fade-up" data-aos-delay="200">
                    <div class="row row-cols-1 row-cols-md-3 g-3 justify-content-center">
                        
                        <div class="col d-flex">
                            <div class="person-node">
                                <div class="font-monospace node-role">DEVELOPER</div>
                                <div class="node-name">Renato Santos</div>
                                <div class="d-flex gap-2">
                                    <a href="https://www.linkedin.com/in/renatosantos-ror/" target="_blank" class="compact-link linkedin" title="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                                    <a href="https://github.com/renatosantos-proposito" target="_blank" class="compact-link github" title="GitHub"><i class="fab fa-github"></i></a>
                                </div>
                            </div>
                        </div>

                        <div class="col d-flex">
                            <div class="person-node">
                                <div class="font-monospace node-role">DEVELOPER</div>
                                <div class="node-name">Thiago Soares</div>
                                <div class="d-flex gap-2">
                                    <a href="https://www.linkedin.com/in/thiago-soares-de-melo-734304128/" target="_blank" class="compact-link linkedin" title="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                                    <a href="https://github.com/teago19" target="_blank" class="compact-link github" title="GitHub"><i class="fab fa-github"></i></a>
                                </div>
                            </div>
                        </div>

                        <div class="col d-flex">
                            <div class="person-node developer-node">
                                <div class="font-monospace node-role text-success">DEVELOPER</div>
                                <div class="node-name">Lucas Vitor</div>
                                <div class="d-flex gap-2 flex-wrap justify-content-center">
                                    <a href="https://lucasact4.github.io/" target="_blank" class="compact-link portfolio" title="Portfólio"><i class="fas fa-globe"></i></a>
                                    <a href="https://www.linkedin.com/in/lucasact4/" target="_blank" class="compact-link linkedin" title="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                                    <a href="https://github.com/lucasact4" target="_blank" class="compact-link github" title="GitHub"><i class="fab fa-github"></i></a>
                                    <a href="https://www.instagram.com/lucasact4" target="_blank" class="compact-link instagram" title="Instagram"><i class="fab fa-instagram"></i></a>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
                
                <footer class="text-white-50 font-monospace small border-top border-secondary border-opacity-10 pt-4 mt-5 w-75 mx-auto d-flex justify-content-between align-items-center flex-wrap gap-3">
                    <div>SYS.ARCHITECT: <span class="text-white">lucasact4</span></div>
                    <div class="text-white-50">
                        Desenvolvido com <i class="fa-solid fa-heart text-danger animate-pulse mx-1"></i> por lucasact4 • 2026
                    </div>
                    <div>BUILD: <span class="text-success">SP_TRIP.1.0</span></div>
                </footer>

            </div>
        </section>
    `
}