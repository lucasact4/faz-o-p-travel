import { createApp } from 'vue';

// Import Componentes
import Navigation from '../../components/Navigation.js';
import CoverSection from '../../components/CoverSection.js';
import TimeLapse from '../../components/TimeLapse.js';
import LifePhase from '../../components/LifePhase.js';
import FooterSection from '../../components/FooterSection.js';

// Import DADOS DA VIAGEM
import { sectionDia1 } from './data/section_dia1.js';
import { sectionDia2 } from './data/section_dia2.js';
import { sectionDia3 } from './data/section_dia3.js';
import { sectionDia4 } from './data/section_dia4.js';
import { sectionDia5 } from './data/section_dia5.js';

const app = createApp({
    components: {
        Navigation,
        CoverSection,
        TimeLapse,
        'life-phase': LifePhase,
        FooterSection
    },
    data() {
        return {
            currentSection: 0,
            
            // Timeline do Menu (Overview da Viagem)
            timelineResumo: [
                { ano: '07/Abr', titulo: 'O Desembarque', icon: 'fas fa-plane-arrival', desc: 'Visita a Gênesis, a saga da tomada antiga e as águas com gás.' },
                { ano: '08/Abr', titulo: 'São Paulo e Visitas', icon: 'fas fa-city', desc: 'Visita à Fleury e Conhecendo São Paulo.' },
                { ano: '09/Abr', titulo: 'Tropical (Dia 1)', icon: 'fab fa-gem', desc: 'Início do evento. Muito networking, código e aprendizado.' },
                { ano: '10/Abr', titulo: 'Tropical & Sextou', icon: 'fas fa-glass-cheers', desc: 'Encerramento do evento e um belo Sextou.' },
                { ano: '11/Abr', titulo: 'Missão Cumprida', icon: 'fas fa-check-circle', desc: 'A prova da água com gás e o retorno triunfal para Recife.' }
            ],

            // ARRAY PRINCIPAL (Montado a partir dos arquivos)
            fasesDaVida: [
                sectionDia1,
                sectionDia2,
                sectionDia3,
                sectionDia4,
                sectionDia5
            ]
        }
    },
    computed: {
        totalSections() {
            return 2 + this.fasesDaVida.length + 1;
        }
    },
    mounted() {
        AOS.init({
            once: true, 
            mirror: false 
        });
    },
    methods: {
        handleScroll(e) {
            const height = e.target.clientHeight;
            this.currentSection = Math.round(e.target.scrollTop / height);
        },
        scrollTo(index) {
            const el = document.getElementById(`section-${index}`);
            if(el) el.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

app.mount('#app');