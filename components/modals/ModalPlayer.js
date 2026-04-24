// assets/js/components/modals/ModalPlayer.js
export default {
    name: 'ModalPlayer',
    props: ['show', 'playlist'],
    emits: ['close'],
    data() {
        return {
            currentTrack: null
        }
    },
    watch: {
        // Quando o modal abre, seleciona a primeira música automaticamente
        show(val) {
            if (val && this.playlist && this.playlist.length > 0 && !this.currentTrack) {
                this.currentTrack = this.playlist[0];
            }
        }
    },
    methods: {
        selectTrack(track) {
            this.currentTrack = track;
        }
    },
    template: `
        <Teleport to="body">
            <div v-if="show" class="story-modal-backdrop" @click.self="$emit('close')">
                <div class="story-modal-card music-player-modal">
                    <div class="story-header bg-black border-secondary">
                        <div class="d-flex align-items-center gap-3">
                            <i class="fas fa-headphones text-danger fs-3"></i>
                            <div>
                                <h4 class="mb-0 text-white">Ouvir Músicas</h4>
                                <small class="text-secondary d-flex align-items-center gap-2">Clique no <i class="fas fa-external-link-alt text-white-50"></i> para abrir a playlist.</small>
                            </div>
                        </div>
                        <button class="btn-close-custom" @click="$emit('close')"><i class="fas fa-times"></i></button>
                    </div>
                    <div class="story-body p-0 d-flex flex-column flex-lg-row h-100 overflow-hidden">
                        <div class="player-visual col-lg-8 position-relative p-0 overflow-hidden d-flex align-items-center justify-content-center" v-if="currentTrack">
                            <div class="visual-bg" :style="{ backgroundImage: 'url(' + currentTrack.thumb + ')' }"></div>
                            <div class="visual-overlay"></div>
                            <div class="visual-content text-center px-4 position-relative z-index-10">
                                <img :src="currentTrack.thumb" class="album-art shadow-lg rounded mb-4" :style="{ boxShadow: '0 10px 40px ' + currentTrack.cor + '60' }">
                                <h3 class="text-white fw-bold mb-1 text-shadow">{{ currentTrack.musica }}</h3>
                                <h5 class="text-white-50 mb-4">{{ currentTrack.artista }}</h5>
                                <a :href="currentTrack.url" target="_blank" class="btn btn-danger btn-lg rounded-pill px-5 py-3 fw-bold shadow-lg hover-scale"><i class="fas fa-play me-2"></i> Ouvir no YouTube</a>
                            </div>
                        </div>
                        <div class="player-list col-lg-4 bg-dark-theme border-start border-secondary overflow-auto custom-scroll">
                            <div class="p-3">
                                <h6 class="text-uppercase text-white-50 fw-bold mb-3 ls-1 ps-2">Fila de Reprodução</h6>
                                <div class="d-flex flex-column gap-2">
                                    <div v-for="(music, idx) in playlist" :key="idx" class="track-item p-2 rounded d-flex align-items-center gap-3 cursor-pointer position-relative" :class="{'active-track': currentTrack && currentTrack.url === music.url}" @click="selectTrack(music)">
                                        <div class="track-icon rounded-circle d-flex align-items-center justify-content-center" :style="{ backgroundColor: music.cor, width: '40px', height: '40px', flexShrink: 0 }"><i :class="music.icon" class="text-white small"></i></div>
                                        <div class="track-info overflow-hidden flex-grow-1"><div class="text-white fw-bold text-truncate" style="font-size: 0.9rem;">{{ music.musica }}</div><div class="text-white-50 small text-truncate">{{ music.artista }}</div></div>
                                        <a :href="music.url" target="_blank" @click.stop class="btn-open-playlist text-white-50 p-2 rounded-circle" title="Abrir Playlist"><i class="fas fa-external-link-alt"></i></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Teleport>
    `
}