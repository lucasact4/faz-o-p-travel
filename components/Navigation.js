export default {
    name: 'Navigation',
    props: ['current', 'total'],
    template: `
        <div class="floating-nav-container">
            <div class="nav-track">
                <div 
                    v-for="(n, index) in total" 
                    :key="index"
                    class="nav-indicator"
                    :class="{ 'active': current === index }"
                    @click="$emit('navigate', index)"
                    :title="'Ir para a seção ' + index">
                </div>
            </div>
        </div>
    `
}