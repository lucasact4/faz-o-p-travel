// Layouts da Seção
import LayoutBiography from './layouts/LayoutBiography.js';
import LayoutEvolution from './layouts/LayoutEvolution.js';
import LayoutStreaming from './layouts/LayoutStreaming.js';
import LayoutNature from './layouts/LayoutNature.js';
import LayoutLifestyle from './layouts/LayoutLifestyle.js';
import LayoutAchievements from './layouts/LayoutAchievements.js';

// Modais Extraídos
import ModalDoc from './modals/ModalDoc.js';
import ModalStory from './modals/ModalStory.js';
import ModalPlayer from './modals/ModalPlayer.js';
import ModalGallery from './modals/ModalGallery.js';
import Lightbox from './modals/Lightbox.js';

export default {
    name: 'LifePhase',
    components: { 
        LayoutBiography, LayoutEvolution, LayoutStreaming, LayoutNature, LayoutLifestyle, LayoutAchievements,
        ModalDoc, ModalStory, ModalPlayer, ModalGallery, Lightbox
    },
    props: ['data', 'isInverted', 'isDark'],
    data() {
        return {
            showStoryModal: false,
            showFullGallery: false,
            showMusicPlayer: false,
            showDocModal: false,
            
            // Controle do Lightbox
            selectedImage: null,
            currentIndex: 0,
            currentLightboxList: []
        }
    },
    computed: {
        todasAsFotos() {
            let fotos = [];
            if (this.data.fotoPrincipal) fotos.push(this.data.fotoPrincipal);
            if (this.data.topicos) { this.data.topicos.forEach(topico => { if (topico.galeria) fotos.push(...topico.galeria); }); }
            if (this.data.colecaoVisual) { this.data.colecaoVisual.forEach(item => { if (item.img) fotos.push(item.img); }); }
            if (this.data.galeriaExtra) fotos.push(...this.data.galeriaExtra);
            if (this.data.layout === 'nature' && this.data.galeria) { fotos.push(...this.data.galeria); }
            
            // Lógica Achievements/Lifestyle
            const listaCapitulos = this.data.chapters || this.data.capitulos;
            if (listaCapitulos) {
                listaCapitulos.forEach(cap => {
                    if (cap.fotos) fotos.push(...cap.fotos);
                });
            }
            return [...new Set(fotos)];
        }
    },
    methods: {
        openLightbox(imgSrc, listaContexto) {
            this.currentLightboxList = listaContexto || this.todasAsFotos;
            this.selectedImage = imgSrc;
            this.currentIndex = this.currentLightboxList.indexOf(imgSrc);
            if (this.currentIndex === -1) this.currentIndex = 0;
        },
        closeLightbox() {
            this.selectedImage = null;
            this.currentLightboxList = [];
        },
        nextImage() {
            if (!this.selectedImage) return;
            this.currentIndex = (this.currentIndex + 1) % this.currentLightboxList.length;
            this.selectedImage = this.currentLightboxList[this.currentIndex];
        },
        prevImage() {
            if (!this.selectedImage) return;
            this.currentIndex = (this.currentIndex - 1 + this.currentLightboxList.length) % this.currentLightboxList.length;
            this.selectedImage = this.currentLightboxList[this.currentIndex];
        },
        handleKeydown(e) {
            if (!this.selectedImage) return;
            if (e.key === 'ArrowRight') this.nextImage();
            if (e.key === 'ArrowLeft') this.prevImage();
            if (e.key === 'Escape') this.closeLightbox();
        },
        openPlayer() {
            this.showMusicPlayer = true;
        },
        openChapter(index) {
            this.showStoryModal = true;
            // Espera o modal abrir (renderizar) para depois rolar
            setTimeout(() => {
                if (this.$refs.modalStory) {
                    this.$refs.modalStory.scrollToChapter(index);
                }
            }, 100);
        }
    },
    mounted() { window.addEventListener('keydown', this.handleKeydown); },
    unmounted() { window.removeEventListener('keydown', this.handleKeydown); },
    
    template: `
    <section class="section-slide d-flex align-items-center py-5 position-relative overflow-hidden" 
             :class="[
                isDark ? 'bg-dark-theme text-white' : 'bg-light-theme text-dark',
                data.customClass
             ]"
             :style="data.customBgColor ? { backgroundColor: data.customBgColor + ' !important' } : {}">
        
        <div v-if="data.layout === 'lifestyle' || data.showDnaDecor" class="bg-decorations">
             <i class="fas fa-dna decor-icon dna-1" style="--r: 15deg;"></i>
             <i class="fas fa-dna decor-icon dna-2" style="--r: -20deg;"></i>
             <i class="fas fa-microscope decor-icon lab-1" style="--r: 10deg;"></i>
             <i class="fas fa-atom decor-icon lab-2" style="--r: -10deg;"></i>
        </div>

        <div class="container position-relative" style="z-index: 1;">
            <component 
                :is="'layout-' + data.layout"
                :data="data" 
                :is-dark="isDark" 
                :todas-as-fotos="todasAsFotos"
                @open-story="showStoryModal = true"
                @open-chapter="openChapter" 
                @open-gallery="showFullGallery = true"
                @open-lightbox="(img, lista) => openLightbox(img, lista)" 
                @open-playlist="openPlayer"
                @open-doc="showDocModal = true">
            </component>
        </div>

        <modal-player 
            :show="showMusicPlayer" 
            :playlist="data.playlist" 
            @close="showMusicPlayer = false">
        </modal-player>

        <modal-story 
            ref="modalStory"
            :show="showStoryModal" 
            :data="data" 
            @close="showStoryModal = false"
            @open-lightbox="(img, lista) => openLightbox(img, lista)">
        </modal-story>

        <modal-gallery 
            :show="showFullGallery" 
            :images="todasAsFotos" 
            @close="showFullGallery = false"
            @open-lightbox="openLightbox($event, todasAsFotos)">
        </modal-gallery>

        <modal-doc 
            :show="showDocModal" 
            :url="data.linkDocumentacao" 
            @close="showDocModal = false">
        </modal-doc>

        <lightbox 
            v-if="selectedImage"
            :image="selectedImage"
            :current="currentIndex + 1"
            :total="currentLightboxList.length"
            :has-next="currentLightboxList.length > 1"
            :has-prev="currentLightboxList.length > 1"
            @close="closeLightbox"
            @next="nextImage"
            @prev="prevImage">
        </lightbox>

    </section>
    `
}