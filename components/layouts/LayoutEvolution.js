export default {
    name: 'LayoutEvolution',
    props: ['data', 'todasAsFotos'],
    template: `
        <div class="container h-100 py-5 position-relative">
            
            <div v-if="data.techIcons" class="cyber-floating-icons">
                <i v-for="n in 35" 
                   :key="n" 
                   :class="data.techIcons[n % data.techIcons.length]" 
                   :style="'--delay: ' + ((n * 2.3) % 15) + 's; --pos: ' + ((n * 17) % 100) + '%; --dur: ' + (15 + (n % 20)) + 's; --size: ' + (1.5 + (n % 4)) + 'rem;'">
                </i>
            </div>

            <div class="row h-100 align-items-center justify-content-center cyber-tropical-wrapper">
                <div class="col-lg-10" data-aos="zoom-in">
                    
                    <div class="text-center mb-4">
                        <span class="badge px-4 py-2 border border-success text-success mb-3 font-monospace" style="background: rgba(0, 255, 65, 0.1); box-shadow: 0 0 10px rgba(0,255,65,0.2);">
                            <i class="fas fa-terminal me-2 animate-blink"></i> INIT_DAY_{{ data.diaEvento || '00' }}
                        </span>
                        <h2 class="display-4 fw-900 text-uppercase ls-2 mb-1 text-white text-shadow">{{ data.titulo }}</h2>
                        <p class="text-white-50 mx-auto lead font-monospace" style="max-width: 600px; font-size: 0.9rem;">
                            // {{ data.subtitulo }}
                        </p>
                    </div>

                    <div class="cyber-badge-card mb-0">
                        <div class="hero-bg-wrapper">
                            <img :src="data.fotoPrincipal" alt="Credencial Tropical">
                        </div>

                        <div class="badge-content">
                            <div class="mb-5 text-center">
                                <img src="./assets/img/tropical_logo.svg" style="width: 100px; opacity: 0.9; filter: drop-shadow(0 0 15px rgba(255, 112, 67, 0.8));">
                                <div class="mt-3 font-monospace text-success small">ACCESS_GRANTED: VIP_ATTENDEE</div>
                            </div>

                            <div class="d-flex flex-column flex-md-row justify-content-center gap-3 w-100 px-3" style="max-width: 800px;">
                                
                                <button class="btn btn-cyber-green rounded-pill px-4 py-3 fw-bold flex-grow-1" 
                                        @click="$emit('open-doc')">
                                    <i class="fas fa-code me-2"></i> Documentação
                                </button>

                                <button class="btn btn-cyber-red rounded-pill px-4 py-3 fw-bold flex-grow-1" 
                                        @click="$emit('open-story')">
                                    <i class="fas fa-folder-open me-2"></i> Relatório de Logs
                                </button>

                                <button class="btn btn-cyber-orange rounded-pill px-4 py-3 fw-bold flex-grow-1" 
                                        @click="$emit('open-gallery')">
                                    <i class="fas fa-database me-2"></i> Assets ({{ todasAsFotos.length }})
                                </button>

                            </div>
                        </div>

                        <div class="position-absolute bottom-0 w-100 p-3 d-flex justify-content-between align-items-center" style="background: rgba(0,0,0,0.8); border-top: 1px solid rgba(0,255,65,0.3); z-index: 10;">
                            <div class="d-flex align-items-center text-success small font-monospace">
                                <i class="fas fa-network-wired me-2 animate-blink"></i>
                                <span>TROPICAL_NETWORK_CONNECTED</span>
                            </div>
                            <div class="d-flex gap-3 text-white-50 opacity-50">
                                <i class="fab fa-github fa-lg"></i>
                                <i class="fas fa-gem fa-lg"></i>
                            </div>
                        </div>
                    </div>

                    <div class="tropical-terminal-window mx-auto" data-aos="fade-up" data-aos-delay="300" style="max-width: 850px; margin-top: 40px;">
                        <div class="terminal-header">
                            <div class="mac-btns">
                                <span class="close"></span><span class="min"></span><span class="max"></span>
                            </div>
                            <div class="terminal-title">lucas@act4: ~/tropical_on_rails/day_{{ data.diaEvento || '00' }}</div>
                        </div>
                        <div class="terminal-body">
                            <div>
                                <span class="prompt-user">lucas@act4</span><span class="text-white">:</span><span class="prompt-path">~/tropical_on_rails/day_{{ data.diaEvento || '00' }}</span><span class="prompt-char">$</span>
                                <span class="text-white">cat overview.md</span>
                            </div>
                            <div class="mt-2 typewriter-text">
                                {{ data.resumo }}
                            </div>
                            <div class="mt-3">
                                <span class="prompt-user">lucas@act4</span><span class="text-white">:</span><span class="prompt-path">~/tropical_on_rails/day_{{ data.diaEvento || '00' }}</span><span class="prompt-char">$</span>
                                <span class="animate-blink text-success">_</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    `
}