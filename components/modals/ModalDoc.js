export default {
    name: 'ModalDoc',
    props: ['show', 'url'],
    emits: ['close'],
    template: `
        <Teleport to="body">
            <div v-if="show" class="story-modal-backdrop" @click.self="$emit('close')" style="z-index: 1200;">
                <div class="story-modal-card" style="max-width: 1200px; width: 95%; height: 90vh;">
                    
                    <div class="story-header py-3" style="background: #111; border-bottom: 1px solid #333;">
                        <div class="d-flex justify-content-between align-items-center w-100">
                            <div class="d-flex align-items-center gap-3">
                                <div class="d-flex gap-2">
                                    <div class="rounded-circle bg-danger" style="width: 12px; height: 12px;"></div>
                                    <div class="rounded-circle bg-warning" style="width: 12px; height: 12px;"></div>
                                    <div class="rounded-circle bg-success" style="width: 12px; height: 12px;"></div>
                                </div>
                                <span class="badge bg-dark border border-secondary text-white-50 font-monospace">
                                    <i class="fas fa-lock text-success me-2"></i> {{ url }}
                                </span>
                            </div>
                            <button class="btn-close-custom" @click="$emit('close')"><i class="fas fa-times"></i></button>
                        </div>
                    </div>
                    
                    <div class="p-0 w-100 h-100 bg-white">
                        <iframe :src="url" class="w-100 h-100" style="border: none;"></iframe>
                    </div>

                </div>
            </div>
        </Teleport>
    `
}