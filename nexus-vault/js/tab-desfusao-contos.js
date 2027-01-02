/**
 * NEXUS VAULT — Abas 3 e 4:
 *   • Aba 3: Protocolo Pessoal de Desfusão e Tomada de Decisão (Rigor Comportamental)
 *   • Aba 4: Gerador Estruturado de Cenas Terapêuticas e Contos Noturnos (+ Amber Reader & Gemini Local)
 *
 * REGRA DE SIGILO ESTRITO: Zero nomes próprios fixos no código-fonte. Rótulos familiares residem
 * exclusivamente no LocalStorage local do navegador do usuário (`dm_vault_profile`).
 */
(function (global) {
    'use strict';

    // =========================================================================
    // ABA 3 — PROTOCOLO DE DESFUSÃO COGNITIVA E TOMADA DE DECISÃO ESTRATÉGICA
    // =========================================================================
    let desfusaoHistory = [];
    let sighTimerHandle = null;
    let editingRecordId = null;
    let desfusaoUnloadBound = false;

    async function copyPlainTextOfflineSafe(txt) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            try {
                await navigator.clipboard.writeText(txt);
                return true;
            } catch (_) {}
        }
        try {
            const ta = document.createElement('textarea');
            ta.value = txt;
            ta.style.position = 'fixed';
            ta.style.left = '-9999px';
            document.body.appendChild(ta);
            ta.select();
            const ok = document.execCommand('copy');
            document.body.removeChild(ta);
            return Boolean(ok);
        } catch (_) {
            return false;
        }
    }

    function syncEditModeUI() {
        const submitBtn = document.getElementById('btn-df-submit-verdict');
        const submitLbl = document.getElementById('btn-df-submit-label');
        const cancelBtn = document.getElementById('btn-df-cancel-edit');
        const isEditing = Boolean(editingRecordId);
        if (submitLbl) submitLbl.textContent = isEditing ? 'Atualizar Veredito 24h' : 'Registrar Veredito 24h';
        if (submitBtn) {
            submitBtn.classList.toggle('bg-cyan-500', isEditing);
            submitBtn.classList.toggle('hover:bg-cyan-400', isEditing);
            submitBtn.classList.toggle('bg-emerald-600', !isEditing);
            submitBtn.classList.toggle('hover:bg-emerald-500', !isEditing);
        }
        if (cancelBtn) cancelBtn.classList.toggle('hidden', !isEditing);
    }

    function loadDesfusaoHistory() {
        const C = global.VaultCore;
        const arr = C.store.get(C.STORAGE_KEYS.DESFUSAO, []);
        desfusaoHistory = Array.isArray(arr) ? arr : [];
    }

    function saveDesfusaoDraft() {
        const C = global.VaultCore;
        if (!C || !C.store) return;
        const draftKey = (C.STORAGE_KEYS && C.STORAGE_KEYS.DESFUSAO_DRAFT) || 'dm_vault_desfusao_draft';
        const draft = {};
        const draftInputs = ['df-trigger-category', 'df-core-value', 'df-act-technique', 'df-strict-fact', 'df-emotional-reading', 'df-impulsive-text', 'df-strategic-text', 'df-do-action', 'df-dont-action', 'df-history-filter', 'df-history-distortion-filter', 'df-history-search'];
        draftInputs.forEach((k) => {
            const inp = document.getElementById(k);
            if (inp) draft[k] = inp.value;
        });
        draft.editingRecordId = editingRecordId || null;
        draft.savedAt = new Date().toISOString();
        const sliders = ['df-autonomic-slider', 'df-autonomic-post-slider', 'df-loss-slider', 'df-esc-slider', 'df-effort-slider', 'df-gain-slider'];
        sliders.forEach((k) => {
            const s = document.getElementById(k);
            if (s) draft[k] = s.value;
        });
        const dists = [];
        document.querySelectorAll('#df-distortions-chips input:checked').forEach((c) => dists.push(c.value));
        draft.distortions = dists;
        const checks = {};
        ['df-chk-routine', 'df-chk-shield', 'df-chk-warmth', 'df-chk-documentation'].forEach((chkId) => {
            const el = document.getElementById(chkId);
            if (el) checks[chkId] = el.checked;
        });
        draft.checks = checks;
        try {
            C.store.set(draftKey, draft);
            if (typeof C.updateStorageMeter === 'function') C.updateStorageMeter();
            const badge = document.getElementById('df-draft-status-badge');
            if (badge) {
                let kbStr = '';
                try {
                    const hRaw = localStorage.getItem(C.STORAGE_KEYS.DESFUSAO) || '';
                    kbStr = ` • ${(new Blob([hRaw]).size / 1024).toFixed(1)} KB`;
                } catch (_) {}
                badge.textContent = `✓ Rascunho salvo ${new Date().toLocaleTimeString('pt-BR')}${kbStr}`;
            }
        } catch (_) {
            const badge = document.getElementById('df-draft-status-badge');
            if (badge) badge.textContent = '⚠ Limite LocalStorage atingido';
        }
    }

    function saveDesfusaoHistory() {
        const C = global.VaultCore;
        try {
            if (C && C.store) {
                C.store.set(C.STORAGE_KEYS.DESFUSAO, desfusaoHistory);
                if (typeof C.updateStorageMeter === 'function') C.updateStorageMeter();
            }
        } catch (err) {
            console.error('[Desfusao] Erro ao salvar histórico no LocalStorage:', err);
            if (C && C.toast) C.toast('Aviso: espaço local limitado ao gravar histórico. Exporte em JSON.', 'warning', 3500);
        }
    }

    function getNeutralChildRef() {
        const prof = global.VaultCore.store.getProfile();
        const label = String(prof.childLabel || '').trim();
        return label || 'Criança / Ambiente Familiar';
    }

    function getAutonomicStatus(level) {
        const lv = Number(level) || 5;
        if (lv <= 3) {
            return {
                badge: '1–3 • Ventral Vagal (Córtex Ativo • Comunicação Social • Engajamento Seguro)',
                cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
                latency: 'Deliberação liberada com clareza executiva e regulação autonômica íntegra.'
            };
        }
        if (lv <= 6) {
            return {
                badge: '4–6 • Alerta Simpático (Luta/Fuga • Respiração Rápida • Delay de 60m Recomendado)',
                cls: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
                latency: 'Recomendado intervalo de 60 min e respiração fisiológica antes de responder.'
            };
        }
        return {
            badge: '7–10 • Dorsal Vagal / Amigdaliano (Hiperativação • MORATÓRIA DE 24h OBRIGATÓRIA)',
            cls: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
            latency: 'MORATÓRIA OBRIGATÓRIA DE 12h A 24h: Nenhuma mensagem, ligação ou decisão irreversível agora.'
        };
    }

    function mountDesfusaoShell() {
        if (sighTimerHandle) {
            clearInterval(sighTimerHandle);
            sighTimerHandle = null;
        }
        const panel = document.getElementById('tab-panel-desfusao');
        if (!panel) return;
        const C = global.VaultCore;
        const prof = C.store.getProfile();

        panel.innerHTML = `
            <div class="space-y-5 pb-20">
                <!-- Cabeçalho + Configuração Local de Referência Familiar (100% LocalStorage) -->
                <div class="bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
                    <div>
                        <div class="flex items-center gap-2">
                            <span class="px-2 py-0.5 text-[11px] font-mono uppercase tracking-wider rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">Rigor Comportamental & Estoico</span>
                            <span class="text-xs font-mono text-slate-400">Uso Rápido de Bolso</span>
                        </div>
                        <h2 class="text-lg sm:text-xl font-bold text-slate-100 mt-1">Protocolo de Desfusão Cognitiva, Trade-offs e Veredito 24h</h2>
                        <div class="flex items-center gap-2 mt-1.5 flex-wrap">
                            <span id="df-draft-status-badge" class="px-2 py-0.5 rounded text-[10px] font-mono text-cyan-300 bg-cyan-950/40 border border-cyan-500/30">✓ Rascunho salvo no LocalStorage</span>
                            <button type="button" id="btn-df-clear-draft" class="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition" title="Limpar rascunho atual e iniciar novo registro em branco">
                                Limpar Rascunho
                            </button>
                        </div>
                    </div>

                    <div class="flex flex-wrap items-center gap-2 bg-[#090d16] border border-slate-800 rounded-xl px-3 py-2">
                        <i data-lucide="shield-check" class="w-4 h-4 text-emerald-400 shrink-0"></i>
                        <label for="df-profile-label" class="text-xs text-slate-400 whitespace-nowrap">Ref. de Proteção Local:</label>
                        <input type="text" id="df-profile-label" value="${C.esc(prof.childLabel || '')}"
                            placeholder="Criança / Ambiente Familiar"
                            class="min-h-[36px] px-2.5 py-1 rounded bg-slate-900 border border-slate-700 text-xs text-emerald-300 font-medium w-48 focus:outline-none focus:border-emerald-500">
                    </div>
                </div>

                <!-- Banner Dinâmico de Moratória 24h Ativa -->
                <div id="df-active-moratorium-banner" class="hidden bg-amber-950/35 border border-amber-500/40 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono"></div>

                <form id="desfusao-form" class="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    <!-- Coluna Esquerda: Clivagem Fenomenológica + Trade-offs -->
                    <div class="lg:col-span-7 space-y-4">
                        <!-- Etapa 1: Fato vs Leitura Emocional -->
                        <div class="bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 space-y-3">
                            <div class="flex items-center justify-between">
                                <h3 class="text-sm font-bold font-mono uppercase tracking-wider text-cyan-300">1. Clivagem Fenomenológica</h3>
                                <span class="text-[11px] text-slate-400">Separar dado observável de fusão verbal</span>
                            </div>

                            <!-- Atalhos Rápidos para Cenários Frequentes de Tensão -->
                            <div class="p-2.5 rounded-lg bg-[#090d16] border border-slate-800 flex flex-wrap items-center justify-between gap-2">
                                <div class="flex items-center gap-1.5 text-xs font-mono text-cyan-300">
                                    <i data-lucide="sparkles" class="w-3.5 h-3.5 text-cyan-400"></i>
                                    <span class="font-bold">Cenários Rápidos de Tensão Relacional:</span>
                                </div>
                                <div class="flex flex-wrap gap-1">
                                    <button type="button" data-df-preset="ironia" class="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 border border-slate-700 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition">Provocação Velada</button>
                                    <button type="button" data-df-preset="urgencia" class="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 border border-slate-700 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition">Urgência Fabricada</button>
                                    <button type="button" data-df-preset="ruptura" class="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 border border-slate-700 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition">Ruptura de Combinado</button>
                                    <button type="button" data-df-preset="defesa" class="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 border border-slate-700 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition">Defesa de Imagem</button>
                                    <button type="button" data-df-preset="critica" class="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 border border-slate-700 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition">Crítica Pública</button>
                                    <button type="button" data-df-preset="manipulacao" class="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 border border-slate-700 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition">Vitimização Alheia</button>
                                    <button type="button" data-df-preset="limite" class="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 border border-slate-700 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition">Limite de Agenda</button>
                                    <button type="button" data-df-preset="autocritica" class="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 border border-slate-700 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition">Autocrítica</button>
                                </div>
                            </div>

                            <!-- Domínio do Gatilho, Valor Guia ACT & Técnica de Desfusão -->
                            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                                <div>
                                    <label for="df-trigger-category" class="block text-[11px] font-mono text-slate-400 mb-1">Domínio do Gatilho</label>
                                    <select id="df-trigger-category" class="w-full min-h-[38px] px-2.5 py-1.5 rounded-lg bg-[#090d16] border border-slate-700 text-slate-200 focus:border-cyan-500">
                                        <option value="Relacional">Relacional / Comunicação</option>
                                        <option value="Familiar">Ambiente Familiar / Parentalidade</option>
                                        <option value="Clínico">Clínico / Profissional</option>
                                        <option value="Financeiro">Financeiro / Decisão Estratégica</option>
                                        <option value="Existencial">Existencial / Autocuidado</option>
                                    </select>
                                </div>
                                <div>
                                    <label for="df-core-value" class="block text-[11px] font-mono text-slate-400 mb-1">Valor Guia ACT / Virtude</label>
                                    <select id="df-core-value" class="w-full min-h-[38px] px-2.5 py-1.5 rounded-lg bg-[#090d16] border border-slate-700 text-emerald-300 focus:border-emerald-500">
                                        <option value="Serenidade & Presença">Serenidade &amp; Presença</option>
                                        <option value="Proteção do Ambiente Familiar">Proteção do Ambiente Familiar</option>
                                        <option value="Integridade & Rigor Técnico">Integridade &amp; Rigor Técnico</option>
                                        <option value="Sobriedade & Silêncio Deliberado">Sobriedade &amp; Silêncio Deliberado</option>
                                        <option value="Autonomia & Longo Prazo">Autonomia &amp; Longo Prazo</option>
                                    </select>
                                </div>
                                <div>
                                    <label for="df-act-technique" class="block text-[11px] font-mono text-slate-400 mb-1">Técnica de Desfusão ACT</label>
                                    <select id="df-act-technique" class="w-full min-h-[38px] px-2.5 py-1.5 rounded-lg bg-[#090d16] border border-slate-700 text-cyan-300 focus:border-cyan-500">
                                        <option value="Rotulagem Verbal ACT">Rotulagem Verbal ("Estou notando...")</option>
                                        <option value="Eu-Contexto (Céu & Nuvens)">Eu-Contexto (Céu &amp; Nuvens)</option>
                                        <option value="Folhas no Riacho">Folhas no Riacho</option>
                                        <option value="Rádio Mental / Obrigado Mente">Rádio Mental / Obrigado, Mente</option>
                                        <option value="Perspectiva Temporal 6m/5a">Perspectiva Temporal (6m / 5a)</option>
                                        <option value="Silêncio Deliberado Estoico">Silêncio Deliberado Estoico</option>
                                    </select>
                                </div>
                            </div>

                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label class="block text-xs font-semibold text-slate-300 mb-1">Fato Objetivo Estrito *</label>
                                    <textarea id="df-strict-fact" rows="3" required
                                        placeholder="O que uma câmera registraria sem adjetivos, suposições de intenção ou leituras mentais?"
                                        class="w-full p-2.5 rounded-lg bg-[#090d16] border border-slate-700 text-xs sm:text-sm text-slate-100 focus:border-cyan-500"></textarea>
                                </div>
                                <div>
                                    <div class="flex items-center justify-between mb-1">
                                        <label class="block text-xs font-semibold text-slate-300">Leitura Emocional / Impulso Reativo *</label>
                                        <div class="flex items-center gap-1">
                                            <button type="button" id="btn-df-apply-defusion" class="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/25 transition" title="Rotulação Cognitiva ACT">
                                                Rótulo
                                            </button>
                                            <button type="button" id="btn-df-defusion-sky" class="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-500/25 transition" title="Eu-Contexto: Eu sou o céu; o pensamento é nuvem">
                                                Céu &amp; Nuvens
                                            </button>
                                            <button type="button" id="btn-df-defusion-stream" class="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/25 transition" title="Folhas no Riacho: Deixar passar sem apego">
                                                Riacho
                                            </button>
                                            <button type="button" id="btn-df-defusion-time" class="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30 hover:bg-amber-500/25 transition" title="Perspectiva Temporal 6 meses / 5 anos">
                                                Tempo 6m/5a
                                            </button>
                                        </div>
                                    </div>
                                    <textarea id="df-emotional-reading" rows="3" required
                                        placeholder="Qual narrativa de afronta, urgência de retrucar ou controle imediato apareceu?"
                                        class="w-full p-2.5 rounded-lg bg-[#090d16] border border-slate-700 text-xs sm:text-sm text-amber-100 focus:border-amber-500"></textarea>
                                    <div class="flex flex-wrap gap-1 mt-1.5" id="df-quick-chips-container">
                                        <button type="button" data-df-quick-chip="Estou notando a narrativa de que " class="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-300 hover:border-cyan-500/40 transition">"Estou notando a narrativa..."</button>
                                        <button type="button" data-df-quick-chip="Acolho a sensação física de aperto sem transformá-la em ação impulsiva." class="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-300 hover:border-cyan-500/40 transition">"Acolho sem impulso..."</button>
                                        <button type="button" data-df-quick-chip="O silêncio deliberado e a não-reação são minha maior autoridade e soberania." class="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-300 hover:border-cyan-500/40 transition">"Silêncio é soberania..."</button>
                                        <button type="button" data-df-quick-chip="Sou a consciência calma que observa a emoção, e não a própria emoção passageira." class="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 border border-slate-800 text-slate-400 hover:text-emerald-300 hover:border-emerald-500/40 transition">"Sou quem observa..."</button>
                                        <button type="button" data-df-quick-chip="Esta urgência imediata é apenas química corporal transitória, não uma ordem de verdade." class="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 border border-slate-800 text-slate-400 hover:text-amber-300 hover:border-amber-500/40 transition">"Química corporal..."</button>
                                    </div>
                                </div>
                            </div>

                            <!-- Auditoria de Distorções Cognitivas Rápidas (Beck + ACT) -->
                            <div class="space-y-1.5 pt-1 border-t border-slate-800/80">
                                <span class="text-[11px] font-semibold text-slate-300 block font-mono">Distorções Cognitivas em Jogo (Selecione as ativas):</span>
                                <div class="flex flex-wrap gap-1.5" id="df-distortions-chips">
                                    <label class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#090d16] border border-slate-800 text-[11px] text-slate-300 hover:border-slate-600 cursor-pointer">
                                        <input type="checkbox" value="Leitura Mental" class="w-3.5 h-3.5 rounded text-amber-500 bg-slate-900 border-slate-700">
                                        <span>Leitura Mental</span>
                                    </label>
                                    <label class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#090d16] border border-slate-800 text-[11px] text-slate-300 hover:border-slate-600 cursor-pointer">
                                        <input type="checkbox" value="Catastrofização" class="w-3.5 h-3.5 rounded text-amber-500 bg-slate-900 border-slate-700">
                                        <span>Catastrofização</span>
                                    </label>
                                    <label class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#090d16] border border-slate-800 text-[11px] text-slate-300 hover:border-slate-600 cursor-pointer">
                                        <input type="checkbox" value="Tudo ou Nada" class="w-3.5 h-3.5 rounded text-amber-500 bg-slate-900 border-slate-700">
                                        <span>Tudo ou Nada</span>
                                    </label>
                                    <label class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#090d16] border border-slate-800 text-[11px] text-slate-300 hover:border-slate-600 cursor-pointer">
                                        <input type="checkbox" value="Raciocínio Emocional" class="w-3.5 h-3.5 rounded text-amber-500 bg-slate-900 border-slate-700">
                                        <span>Raciocínio Emocional</span>
                                    </label>
                                    <label class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#090d16] border border-slate-800 text-[11px] text-slate-300 hover:border-slate-600 cursor-pointer">
                                        <input type="checkbox" value='Imperativo ("Deveria")' class="w-3.5 h-3.5 rounded text-amber-500 bg-slate-900 border-slate-700">
                                        <span>Imperativo ("Deveria")</span>
                                    </label>
                                    <label class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#090d16] border border-slate-800 text-[11px] text-slate-300 hover:border-slate-600 cursor-pointer">
                                        <input type="checkbox" value="Personalização" class="w-3.5 h-3.5 rounded text-amber-500 bg-slate-900 border-slate-700">
                                        <span>Personalização</span>
                                    </label>
                                    <label class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#090d16] border border-slate-800 text-[11px] text-slate-300 hover:border-slate-600 cursor-pointer">
                                        <input type="checkbox" value="Desqualificação do Positivo" class="w-3.5 h-3.5 rounded text-amber-500 bg-slate-900 border-slate-700">
                                        <span>Desqualificação do Positivo</span>
                                    </label>
                                    <label class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#090d16] border border-slate-800 text-[11px] text-slate-300 hover:border-slate-600 cursor-pointer">
                                        <input type="checkbox" value="Rotulação Global" class="w-3.5 h-3.5 rounded text-amber-500 bg-slate-900 border-slate-700">
                                        <span>Rotulação Global</span>
                                    </label>
                                    <label class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#090d16] border border-slate-800 text-[11px] text-slate-300 hover:border-slate-600 cursor-pointer">
                                        <input type="checkbox" value="Filtro Negativo" class="w-3.5 h-3.5 rounded text-amber-500 bg-slate-900 border-slate-700">
                                        <span>Filtro Negativo</span>
                                    </label>
                                </div>
                            </div>

                            <!-- Âncora Estoica da Dicotomia do Controle -->
                            <div class="p-2.5 rounded-lg bg-cyan-950/20 border border-cyan-500/20 text-xs text-slate-300 flex items-start gap-2">
                                <i data-lucide="compass" class="w-4 h-4 text-cyan-400 shrink-0 mt-0.5"></i>
                                <div>
                                    <span class="font-bold text-cyan-300 font-mono">Dicotomia do Controle (Epicteto):</span>
                                    <span> O que o outro faz, fala ou sente está fora do seu controle. O que você diz, como responde e se protege a estabilidade familiar é 100% sua responsabilidade.</span>
                                </div>
                            </div>

                            <!-- As 3 Perguntas Socráticas de Blindagem Pré-Decisão -->
                            <div class="p-3 rounded-lg bg-amber-950/20 border border-amber-500/30 text-xs space-y-1.5">
                                <div class="flex items-center gap-2 text-amber-300 font-mono font-bold text-[11px] uppercase tracking-wider">
                                    <i data-lucide="help-circle" class="w-4 h-4 text-amber-400"></i>
                                    <span>Blindagem Socrática Pré-Decisão:</span>
                                </div>
                                <ul class="space-y-1 text-slate-300 text-[11px]">
                                    <li>• <strong>1. Perspectiva Temporal:</strong> Isso terá qualquer relevância real na sua vida daqui a 6 meses?</li>
                                    <li>• <strong>2. Ecologia Afetiva:</strong> Reagir agora alimenta a escalada ou constrói paz para quem você ama?</li>
                                    <li>• <strong>3. Soberania:</strong> Qual resposta (ou silêncio deliberado) fará você se orgulhar de si mesmo amanhã?</li>
                                </ul>
                            </div>

                            <!-- Slider de Ativação Fisiológica -->
                            <div class="bg-[#090d16] border border-slate-800 rounded-xl p-3 space-y-2">
                                <div class="flex flex-wrap items-center justify-between gap-2">
                                    <label for="df-autonomic-slider" class="text-xs font-mono text-slate-300">
                                        Ativação Fisiológica / Autonômica Atual: <strong id="df-autonomic-val" class="text-cyan-300 text-sm">5/10</strong>
                                    </label>
                                    <div class="flex items-center gap-1.5 flex-wrap">
                                        <button type="button" id="btn-df-sigh-timer" class="px-2.5 py-1 rounded-lg bg-cyan-950/70 hover:bg-cyan-900/80 border border-cyan-500/30 text-[11px] font-mono text-cyan-200 transition">
                                            Suspiro Fisiológico (30s)
                                        </button>
                                        <button type="button" id="btn-df-90s-timer" class="px-2.5 py-1 rounded-lg bg-amber-950/60 hover:bg-amber-900/70 border border-amber-500/30 text-[11px] font-mono text-amber-200 transition" title="Regra dos 90s: dissipação neuroquímica da descarga simpática sem alimentar a ruminação">
                                            Regra dos 90s
                                        </button>
                                        <span id="df-autonomic-badge" class="px-2 py-0.5 rounded text-[11px] font-mono border"></span>
                                    </div>
                                </div>
                                <input type="range" id="df-autonomic-slider" min="1" max="10" value="5" class="w-full accent-cyan-400 cursor-pointer">
                                <p id="df-autonomic-hint" class="text-[11px] text-slate-400"></p>
                                <div class="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-800/70">
                                    <label for="df-autonomic-post-slider" class="text-[11px] font-mono text-slate-400">
                                        Ativação Pós-Regulação (após 30s/90s): <strong id="df-autonomic-post-val" class="text-emerald-300">5/10</strong>
                                        <span id="df-autonomic-delta-badge" class="ml-1 text-[10px] font-mono text-cyan-300"></span>
                                    </label>
                                    <input type="range" id="df-autonomic-post-slider" min="1" max="10" value="5" class="w-40 accent-emerald-400 cursor-pointer">
                                </div>
                                <div id="df-sigh-panel" class="hidden pt-2 border-t border-slate-800/80 space-y-1.5">
                                    <div class="flex items-center justify-between text-[11px] font-mono">
                                        <span id="df-sigh-phase" class="text-cyan-300">Inspire duplo pelo nariz...</span>
                                        <span id="df-sigh-timer-sec" class="text-slate-400">30s</span>
                                    </div>
                                    <div class="w-full h-1.5 rounded-full bg-slate-900 overflow-hidden">
                                        <div id="df-sigh-progress" class="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-300" style="width: 0%;"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Etapa 2: Matriz de Trade-offs e Custo de Oportunidade -->
                        <div class="bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 space-y-3">
                            <h3 class="text-sm font-bold font-mono uppercase tracking-wider text-amber-300">2. Análise de Trade-offs & Custo de Oportunidade</h3>

                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <!-- Cenário A: Reação Impulsiva -->
                                <div class="bg-rose-950/15 border border-rose-500/25 rounded-xl p-3 space-y-2.5">
                                    <div class="text-xs font-bold text-rose-300 flex items-center gap-1.5">
                                        <i data-lucide="zap-off" class="w-4 h-4"></i>
                                        <span>Cenário A: Reagir Impulsivamente</span>
                                    </div>
                                    <textarea id="df-impulsive-text" rows="2"
                                        placeholder="Se eu reagir no impulso, o que perco em paz mental, tempo clínico e foco?"
                                        class="w-full p-2 rounded bg-[#090d16] border border-slate-800 text-xs text-slate-200"></textarea>

                                    <div>
                                        <div class="flex justify-between text-[11px] font-mono text-slate-400">
                                            <span>Perda de Paz & Foco</span>
                                            <span id="df-loss-val" class="text-rose-300 font-bold">8/10</span>
                                        </div>
                                        <input type="range" id="df-loss-slider" min="0" max="10" value="8" class="w-full accent-rose-500">
                                    </div>

                                    <div>
                                        <div class="flex justify-between text-[11px] font-mono text-slate-400">
                                            <span>Risco de Escalada / Ruído Futuro</span>
                                            <span id="df-esc-val" class="text-rose-300 font-bold">8/10</span>
                                        </div>
                                        <input type="range" id="df-esc-slider" min="0" max="10" value="8" class="w-full accent-rose-500">
                                    </div>
                                </div>

                                <!-- Cenário B: Intervenção Estratégica / Silêncio -->
                                <div class="bg-emerald-950/15 border border-emerald-500/25 rounded-xl p-3 space-y-2.5">
                                    <div class="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                                        <i data-lucide="compass" class="w-4 h-4"></i>
                                        <span>Cenário B: Estratégia / Silêncio Deliberado</span>
                                    </div>
                                    <textarea id="df-strategic-text" rows="2"
                                        placeholder="Qual o desconforto curto agora vs. o ganho composto em soberania e estabilidade?"
                                        class="w-full p-2 rounded bg-[#090d16] border border-slate-800 text-xs text-slate-200"></textarea>

                                    <div>
                                        <div class="flex justify-between text-[11px] font-mono text-slate-400">
                                            <span>Custo Imediato de Autocontrole</span>
                                            <span id="df-effort-val" class="text-amber-300 font-bold">4/10</span>
                                        </div>
                                        <input type="range" id="df-effort-slider" min="0" max="10" value="4" class="w-full accent-amber-400">
                                    </div>

                                    <div>
                                        <div class="flex justify-between text-[11px] font-mono text-slate-400">
                                            <span>Ganho Composto (30–90 dias)</span>
                                            <span id="df-gain-val" class="text-emerald-300 font-bold">9/10</span>
                                        </div>
                                        <input type="range" id="df-gain-slider" min="0" max="10" value="9" class="w-full accent-emerald-400">
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Coluna Direita: Proteção Ambiental Infantil + Veredito Operacional 24h -->
                    <div class="lg:col-span-5 space-y-4">
                        <!-- Etapa 3: Filtro de Proteção Ambiental / Familiar -->
                        <div class="bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 space-y-3">
                            <div class="flex items-center justify-between gap-2">
                                <h3 class="text-sm font-bold font-mono uppercase tracking-wider text-emerald-300">
                                    3. Filtro de Proteção: <span id="df-dynamic-child-title" class="text-cyan-300">${C.esc(getNeutralChildRef())}</span>
                                </h3>
                            </div>
                            <p class="text-xs text-slate-400">A conduta escolhida deve passar pelos 4 critérios de preservação da ecologia afetiva:</p>

                            <div class="space-y-2 text-xs text-slate-200">
                                <label class="flex items-center gap-2.5 p-2 rounded-lg bg-[#090d16] border border-slate-800 cursor-pointer">
                                    <input type="checkbox" id="df-chk-routine" checked class="w-4 h-4 rounded text-emerald-500 bg-slate-900 border-slate-600">
                                    <span>Preserva integralmente rotina, horários e qualidade do sono?</span>
                                </label>
                                <label class="flex items-center gap-2.5 p-2 rounded-lg bg-[#090d16] border border-slate-800 cursor-pointer">
                                    <input type="checkbox" id="df-chk-shield" checked class="w-4 h-4 rounded text-emerald-500 bg-slate-900 border-slate-600">
                                    <span>Evita qualquer exposição a tensão verbal, pressa ou ruído relacional?</span>
                                </label>
                                <label class="flex items-center gap-2.5 p-2 rounded-lg bg-[#090d16] border border-slate-800 cursor-pointer">
                                    <input type="checkbox" id="df-chk-warmth" checked class="w-4 h-4 rounded text-emerald-500 bg-slate-900 border-slate-600">
                                    <span>Mantém previsibilidade afetiva e presença regulada do adulto?</span>
                                </label>
                                <label class="flex items-center gap-2.5 p-2 rounded-lg bg-[#090d16] border border-slate-800 cursor-pointer">
                                    <input type="checkbox" id="df-chk-documentation" checked class="w-4 h-4 rounded text-emerald-500 bg-slate-900 border-slate-600">
                                    <span>Comunicação externa restrita ao estritamente objetivo, breve e documentável?</span>
                                </label>
                            </div>
                        </div>

                        <!-- Etapa 4: Score Estratégico & Veredito 24h -->
                        <div class="bg-[#0f172a] border border-cyan-500/30 rounded-xl p-4 space-y-3">
                            <div class="flex items-center justify-between">
                                <h3 class="text-sm font-bold font-mono uppercase tracking-wider text-slate-100">4. Veredito Operacional (24h)</h3>
                                <span id="df-net-score-badge" class="px-2.5 py-1 rounded-full font-mono text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"></span>
                            </div>

                            <div id="df-verdict-readiness-alert" class="rounded-lg px-3 py-2 text-[11px] font-mono border"></div>

                            <div>
                                <label class="block text-xs font-semibold text-emerald-300 mb-1">O que FAREI nas próximas 24h (Ação Deliberada) *</label>
                                <input type="text" id="df-do-action" required
                                    placeholder="Ex.: Responder apenas o ponto objetivo em 2 linhas amanhã às 10h e focar no estudo."
                                    class="w-full min-h-[42px] px-3 py-2 rounded-lg bg-[#090d16] border border-slate-700 text-xs sm:text-sm text-slate-100">
                            </div>

                            <div>
                                <label class="block text-xs font-semibold text-rose-300 mb-1">O que NÃO FAREI nas próximas 24h (Impulso Vetado) *</label>
                                <input type="text" id="df-dont-action" required
                                    placeholder="Ex.: Zero justificativas longas, zero ironia e zero checagem repetitiva de mensagens."
                                    class="w-full min-h-[42px] px-3 py-2 rounded-lg bg-[#090d16] border border-slate-700 text-xs sm:text-sm text-slate-100">
                            </div>

                            <div class="flex flex-wrap items-center gap-2 pt-1">
                                <button type="submit" id="btn-df-submit-verdict" class="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition">
                                    <i data-lucide="save" class="w-4 h-4"></i>
                                    <span id="btn-df-submit-label">Registrar Veredito 24h</span>
                                </button>
                                <button type="button" id="btn-df-cancel-edit" class="hidden min-h-[44px] px-3 py-2 rounded-xl bg-cyan-950/70 hover:bg-cyan-900/80 border border-cyan-500/40 text-xs text-cyan-200 font-semibold transition" title="Sair do modo edição e gravar como novo registro">
                                    Salvar c/ Novo
                                </button>
                                <button type="button" id="btn-df-copy-draft" class="min-h-[44px] px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-emerald-300 flex items-center gap-1.5 transition" title="Copiar síntese imediata do rascunho atual (sem precisar registrar antes)">
                                    <i data-lucide="clipboard-check" class="w-4 h-4 text-emerald-400"></i>
                                    <span>Copiar Rascunho</span>
                                </button>
                                <button type="button" id="btn-df-copy-biff" class="min-h-[44px] px-3 py-2 rounded-xl bg-cyan-950/70 hover:bg-cyan-900/80 border border-cyan-500/30 text-xs text-cyan-200 flex items-center gap-1.5 transition" title="Copiar modelo de resposta BIFF (Breve, Informativo, Amigável, Firme)">
                                    <i data-lucide="copy" class="w-4 h-4 text-cyan-300"></i>
                                    <span>Copiar Script BIFF</span>
                                </button>
                                <button type="button" id="btn-df-reset-form" class="min-h-[44px] px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-400 hover:text-slate-200 flex items-center gap-1.5 transition" title="Limpar formulário e iniciar novo protocolo de deliberação">
                                    <i data-lucide="rotate-ccw" class="w-4 h-4 text-cyan-400"></i>
                                    <span>Novo</span>
                                </button>
                                <button type="button" id="btn-df-export-csv" class="min-h-[44px] px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-slate-200 flex items-center gap-1.5" title="Exportar histórico em CSV">
                                    <i data-lucide="file-spreadsheet" class="w-4 h-4 text-cyan-400"></i>
                                    <span>CSV</span>
                                </button>
                                <button type="button" id="btn-df-export-json" class="min-h-[44px] px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-slate-200 flex items-center gap-1.5" title="Exportar histórico em JSON">
                                    <i data-lucide="file-json" class="w-4 h-4 text-emerald-400"></i>
                                    <span>JSON</span>
                                </button>
                                <button type="button" id="btn-df-export-md" class="min-h-[44px] px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-slate-200 flex items-center gap-1.5" title="Exportar histórico em Markdown">
                                    <i data-lucide="file-text" class="w-4 h-4 text-amber-400"></i>
                                    <span>MD</span>
                                </button>
                                <button type="button" id="btn-df-import-json" class="min-h-[44px] px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-slate-200 flex items-center gap-1.5" title="Importar histórico JSON">
                                    <i data-lucide="upload" class="w-4 h-4 text-cyan-400"></i>
                                    <span>Importar</span>
                                </button>
                                <input type="file" id="input-df-import-json" accept=".json,application/json" class="hidden">
                            </div>
                        </div>
                    </div>
                </form>

                <!-- Histórico Local de Deliberações -->
                <div class="bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 space-y-3">
                    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
                        <div class="flex items-center gap-2">
                            <h3 class="text-sm font-bold font-mono uppercase tracking-wider text-slate-200">Histórico Local de Vereditos Registrados</h3>
                            <span id="df-history-count" class="text-xs font-mono text-cyan-300 font-semibold">0 registros</span>
                        </div>
                        <div class="flex flex-wrap items-center gap-2">
                            <select id="df-history-filter" class="min-h-[34px] px-2.5 py-1 rounded-lg bg-[#090d16] border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-cyan-400">
                                <option value="ALL">Todos os Domínios</option>
                                <option value="MORATORIA">Moratória 24h Ativa</option>
                                <option value="PENDING_24H">Pendentes Revisão 24h</option>
                                <option value="Relacional">Relacional</option>
                                <option value="Familiar">Familiar</option>
                                <option value="Clínico">Clínico</option>
                                <option value="Financeiro">Financeiro</option>
                                <option value="Existencial">Existencial</option>
                            </select>
                            <select id="df-history-distortion-filter" class="min-h-[34px] px-2.5 py-1 rounded-lg bg-[#090d16] border border-slate-700 text-xs text-rose-200 focus:outline-none focus:border-cyan-400" title="Filtrar por distorção cognitiva">
                                <option value="ALL">Todas as Distorções</option>
                                <option value="Leitura Mental">Leitura Mental</option>
                                <option value="Catastrofização">Catastrofização</option>
                                <option value="Tudo ou Nada">Tudo ou Nada</option>
                                <option value="Raciocínio Emocional">Raciocínio Emocional</option>
                                <option value='Imperativo ("Deveria")'>Imperativo ("Deveria")</option>
                                <option value="Personalização">Personalização</option>
                                <option value="Desqualificação do Positivo">Desqualificação do Positivo</option>
                                <option value="Rotulação Global">Rotulação Global</option>
                                <option value="Filtro Negativo">Filtro Negativo</option>
                            </select>
                            <input type="text" id="df-history-search" placeholder="Buscar no histórico..."
                                class="min-h-[34px] px-3 py-1 rounded-lg bg-[#090d16] border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-cyan-400 w-full sm:w-52">
                        </div>
                    </div>

                    <!-- Métricas Rápidas do Histórico -->
                    <div id="df-history-metrics-bar" class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono"></div>
                    <div id="df-distortion-analytics" class="hidden bg-[#090d16] border border-slate-800 rounded-lg p-3 space-y-2 text-[11px] font-mono"></div>

                    <div id="df-history-list" class="space-y-2"></div>
                </div>
            </div>
        `;

        bindDesfusaoEvents();
        updateDesfusaoLiveMetrics();
        renderDesfusaoHistory(document.getElementById('df-history-search')?.value || '');
    }

    function updateDesfusaoLiveMetrics() {
        const autoLv = Number(document.getElementById('df-autonomic-slider').value);
        const postEl = document.getElementById('df-autonomic-post-slider');
        const postLv = postEl ? Number(postEl.value) : autoLv;
        const loss = Number(document.getElementById('df-loss-slider').value);
        const esc = Number(document.getElementById('df-esc-slider').value);
        const effort = Number(document.getElementById('df-effort-slider').value);
        const gain = Number(document.getElementById('df-gain-slider').value);

        document.getElementById('df-autonomic-val').textContent = `${autoLv}/10`;
        const postValEl = document.getElementById('df-autonomic-post-val');
        const deltaEl = document.getElementById('df-autonomic-delta-badge');
        if (postValEl) postValEl.textContent = `${postLv}/10`;
        if (deltaEl) {
            const delta = postLv - autoLv;
            deltaEl.textContent = delta < 0 ? `(Δ ${delta} • Regulado)` : (delta > 0 ? `(Δ +${delta})` : '');
        }
        document.getElementById('df-loss-val').textContent = `${loss}/10`;
        document.getElementById('df-esc-val').textContent = `${esc}/10`;
        document.getElementById('df-effort-val').textContent = `${effort}/10`;
        document.getElementById('df-gain-val').textContent = `${gain}/10`;

        const st = getAutonomicStatus(autoLv);
        const badgeEl = document.getElementById('df-autonomic-badge');
        badgeEl.textContent = st.badge;
        badgeEl.className = `px-2 py-0.5 rounded text-[11px] font-mono border ${st.cls}`;
        document.getElementById('df-autonomic-hint').textContent = st.latency;

        const netAdvantage = (gain + loss + esc) - effort;
        const strategicRoi = gain - effort;
        const netBadge = document.getElementById('df-net-score-badge');
        netBadge.textContent = `Vantagem: ${netAdvantage >= 0 ? '+' : ''}${netAdvantage} pts • ROI (G−E): ${strategicRoi >= 0 ? '+' : ''}${strategicRoi}`;

        const readinessEl = document.getElementById('df-verdict-readiness-alert');
        if (readinessEl) {
            const checkIds = ['df-chk-routine', 'df-chk-shield', 'df-chk-warmth', 'df-chk-documentation'];
            const checksOk = checkIds.reduce((cnt, id) => cnt + (document.getElementById(id)?.checked ? 1 : 0), 0);
            const hasFact = Boolean((document.getElementById('df-strict-fact')?.value || '').trim());
            const hasEmo = Boolean((document.getElementById('df-emotional-reading')?.value || '').trim());
            const hasDo = Boolean((document.getElementById('df-do-action')?.value || '').trim());
            const hasDont = Boolean((document.getElementById('df-dont-action')?.value || '').trim());
            const distChecked = Array.from(document.querySelectorAll('#df-distortions-chips input:checked')).map(c => c.value);
            const distCount = distChecked.length;
            const clarityPct = Math.round(((hasFact ? 30 : 0) + (hasEmo ? 25 : 0) + (hasDo ? 20 : 0) + (hasDont ? 15 : 0) + (distCount > 0 ? 10 : 0)));
            const fusionRiskIndex = Math.max(0, Math.min(100, Math.round((autoLv * 5) + (distCount * 6) + ((loss + esc) * 1.2) - (Math.max(0, autoLv - postLv) * 4))));
            const flexibilityIdx = Math.max(0, Math.min(100, Math.round((checksOk * 10) + (clarityPct * 0.35) + ((10 - postLv) * 2.5) + Math.max(0, Math.min(10, netAdvantage)))));
            let actHint = '';
            if (distChecked.includes('Catastrofização')) actHint = ' • Sugestão ACT: Perspectiva Temporal 6m/5a';
            else if (distChecked.includes('Raciocínio Emocional')) actHint = ' • Sugestão ACT: Regra dos 90s + Folhas no Riacho';
            else if (distChecked.includes('Leitura Mental') || distChecked.includes('Personalização')) actHint = ' • Sugestão ACT: Eu-Contexto (Céu & Nuvens)';
            const btnSighEl = document.getElementById('btn-df-sigh-timer');
            const btn90sEl = document.getElementById('btn-df-90s-timer');
            if (btnSighEl) btnSighEl.classList.toggle('ring-2', autoLv >= 7 && postLv >= 7);
            if (btn90sEl) btn90sEl.classList.toggle('ring-2', autoLv >= 7 && postLv >= 7);
            if (postLv >= 7) {
                readinessEl.className = 'rounded-lg px-3 py-2 text-[11px] font-mono border bg-rose-950/35 border-rose-500/40 text-rose-200';
                readinessEl.textContent = `⚠ Risco Fusão ${fusionRiskIndex}/100 • IFP ${flexibilityIdx}% • Ativação pós-pausa elevada (${postLv}/10) • Moratória 24h recomendada (${checksOk}/4 proteção • Clareza ${clarityPct}%)${actHint}.`;
            } else if (checksOk < 4) {
                readinessEl.className = 'rounded-lg px-3 py-2 text-[11px] font-mono border bg-amber-950/35 border-amber-500/40 text-amber-200';
                readinessEl.textContent = `⚠ Risco Fusão ${fusionRiskIndex}/100 • IFP ${flexibilityIdx}% • Proteção Familiar parcial (${checksOk}/4 critérios) • Clareza ${clarityPct}%${actHint}.`;
            } else if (netAdvantage <= 0) {
                readinessEl.className = 'rounded-lg px-3 py-2 text-[11px] font-mono border bg-amber-950/30 border-amber-500/35 text-amber-200';
                readinessEl.textContent = `⚖ Risco Fusão ${fusionRiskIndex}/100 • IFP ${flexibilityIdx}% • Saldo estratégico neutro/negativo (${netAdvantage} pts) • Clareza ${clarityPct}%${actHint}.`;
            } else {
                readinessEl.className = 'rounded-lg px-3 py-2 text-[11px] font-mono border bg-emerald-950/30 border-emerald-500/35 text-emerald-300';
                readinessEl.textContent = `✓ Prontidão Executiva: IFP ${flexibilityIdx}% • Risco Fusão ${fusionRiskIndex}/100 • Regulação ${postLv}/10 • Blindagem 4/4 • Vantagem +${netAdvantage} pts • Clareza ${clarityPct}%${actHint}.`;
            }
        }
    }

    function renderDesfusaoHistory(filterText = '', categoryFilter = null) {
        const listEl = document.getElementById('df-history-list');
        const cntEl = document.getElementById('df-history-count');
        const metricsEl = document.getElementById('df-history-metrics-bar');
        if (!listEl || !cntEl) return;
        const C = global.VaultCore;
        const activeCatFilter = categoryFilter !== null
            ? categoryFilter
            : (document.getElementById('df-history-filter') ? document.getElementById('df-history-filter').value : 'ALL');

        const totalCount = desfusaoHistory.length;
        cntEl.textContent = `${totalCount} registro${totalCount === 1 ? '' : 's'}`;

        const nowBannerMs = Date.now();
        const activeMoratoriums = desfusaoHistory.filter((item) =>
            Number.isFinite(Number(item.moratoriumUntilMs)) && Number(item.moratoriumUntilMs) > nowBannerMs
        );
        const morBanner = document.getElementById('df-active-moratorium-banner');
        if (morBanner) {
            if (activeMoratoriums.length === 0) {
                morBanner.classList.add('hidden');
                morBanner.innerHTML = '';
            } else {
                const topM = activeMoratoriums[0];
                const remH = Math.max(1, Math.ceil((Number(topM.moratoriumUntilMs) - nowBannerMs) / 3600000));
                morBanner.classList.remove('hidden');
                morBanner.innerHTML = `
                    <div class="space-y-0.5">
                        <div class="text-amber-300 font-bold">⏳ MORATÓRIA ESTRATÉGICA 24h ATIVA (${activeMoratoriums.length} registro${activeMoratoriums.length > 1 ? 's' : ''} • ~${remH}h restantes)</div>
                        <div class="text-slate-300 font-sans">Veto ativo: <strong class="text-rose-300">${C.esc(topM.dontAction || 'Aguardar regulação antes de responder')}</strong></div>
                    </div>
                    <div class="flex items-center gap-2 shrink-0">
                        <button type="button" id="btn-df-filter-moratoria" class="px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 transition">Filtrar Moratórias</button>
                        <button type="button" id="btn-df-close-top-moratoria" class="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-200 transition" title="Encerrar moratória mais recente após regulação">Concluir</button>
                    </div>
                `;
                const btnFm = document.getElementById('btn-df-filter-moratoria');
                if (btnFm) {
                    btnFm.addEventListener('click', () => {
                        const sel = document.getElementById('df-history-filter');
                        if (sel) sel.value = 'MORATORIA';
                        renderDesfusaoHistory(document.getElementById('df-history-search')?.value || '', 'MORATORIA');
                    });
                }
                const btnCm = document.getElementById('btn-df-close-top-moratoria');
                if (btnCm) {
                    btnCm.addEventListener('click', () => {
                        topM.moratoriumUntilMs = nowBannerMs - 1000;
                        saveDesfusaoHistory();
                        renderDesfusaoHistory(document.getElementById('df-history-search')?.value || '');
                        C.toast('Moratória 24h marcada como concluída.', 'success', 1800);
                    });
                }
            }
        }

        if (metricsEl) {
            if (totalCount === 0) {
                metricsEl.innerHTML = '';
            } else {
                const sumAuto = desfusaoHistory.reduce((acc, i) => acc + (Number(i.autonomicLevel) || 5), 0);
                const avgAuto = (sumAuto / totalCount).toFixed(1);
                const regSamples = desfusaoHistory.filter(i => i.postAutonomicLevel !== undefined && i.postAutonomicLevel !== null && i.postAutonomicLevel !== '' && Number.isFinite(Number(i.postAutonomicLevel)));
                const avgDeltaReg = regSamples.length > 0
                    ? (regSamples.reduce((acc, i) => acc + (Number(i.postAutonomicLevel) - (Number(i.autonomicLevel) || 5)), 0) / regSamples.length)
                    : 0;
                const regDownCount = regSamples.filter(i => Number(i.postAutonomicLevel) < (Number(i.autonomicLevel) || 5)).length;
                const regDownPct = regSamples.length > 0 ? Math.round((regDownCount / regSamples.length) * 100) : null;
                const passedFull = desfusaoHistory.filter(i => (i.checksPassed || 0) >= 3).length;
                const shieldRate = Math.round((passedFull / totalCount) * 100);
                const reviewed = desfusaoHistory.filter(i => i.outcomeStatus === 'EFICAZ' || i.outcomeStatus === 'AJUSTE');
                const effectiveCount = reviewed.filter(i => i.outcomeStatus === 'EFICAZ').length;
                const effLabel = reviewed.length > 0 ? `${Math.round((effectiveCount / reviewed.length) * 100)}% (${effectiveCount}/${reviewed.length})` : 'Pendente revisão';
                const distFreq = {};
                desfusaoHistory.forEach((it) => {
                    (Array.isArray(it.distortions) ? it.distortions : []).forEach((d) => {
                        distFreq[d] = (distFreq[d] || 0) + 1;
                    });
                });
                const topDist = Object.entries(distFreq).sort((a, b) => b[1] - a[1])[0];
                const topDistLabel = topDist ? `${topDist[0]} (${topDist[1]}×)` : 'Sem recorrência';
                const catFreq = {};
                desfusaoHistory.forEach((it) => {
                    const cat = it.triggerCategory || 'Relacional';
                    catFreq[cat] = (catFreq[cat] || 0) + 1;
                });
                const topCat = Object.entries(catFreq).sort((a, b) => b[1] - a[1])[0];
                const topCatLabel = topCat ? `${topCat[0]} (${topCat[1]}×)` : '—';
                const sumAdv = desfusaoHistory.reduce((acc, i) => acc + (Number(i.netAdvantage) || 0), 0);
                const avgAdv = (sumAdv / totalCount).toFixed(1);
                const pendingReviewCount = desfusaoHistory.filter(i => !i.outcomeStatus && (!i.createdAtMs || (nowBannerMs - Number(i.createdAtMs)) >= 86400000)).length;
                metricsEl.innerHTML = `
                    <div class="bg-[#090d16] border border-slate-800 rounded-lg p-2 text-center">
                        <div class="text-[10px] text-slate-400">Vereditos Registrados</div>
                        <div class="text-sm font-bold text-cyan-300">${totalCount} <span class="text-[10px] font-normal text-amber-300">(Saldo méd. ${Number(avgAdv) >= 0 ? '+' : ''}${avgAdv})</span></div>
                        <div class="text-[9px] text-slate-500 truncate mt-0.5">Domínio: ${C.esc(topCatLabel)}</div>
                    </div>
                    <div class="bg-[#090d16] border border-slate-800 rounded-lg p-2 text-center">
                        <div class="text-[10px] text-slate-400">Ativação Média</div>
                        <div class="text-sm font-bold text-amber-300">${avgAuto}/10</div>
                        <div class="text-[9px] text-cyan-300/80 mt-0.5">Δ Regulação: ${avgDeltaReg <= 0 ? '' : '+'}${avgDeltaReg.toFixed(1)} pts${regDownPct !== null ? ` • ${regDownPct}% ↓` : ''}</div>
                    </div>
                    <div class="bg-[#090d16] border border-slate-800 rounded-lg p-2 text-center">
                        <div class="text-[10px] text-slate-400">Blindagem Familiar</div>
                        <div class="text-sm font-bold text-emerald-300">${shieldRate}% preservada</div>
                        <div class="text-[9px] text-amber-300/80 mt-0.5">${pendingReviewCount > 0 ? `<button type="button" id="btn-df-jump-pending24" class="underline hover:text-amber-200">${pendingReviewCount} pendente(s) rev. 24h</button>` : 'Revisões em dia'}</div>
                    </div>
                    <div class="bg-[#090d16] border border-slate-800 rounded-lg p-2 text-center">
                        <div class="text-[10px] text-slate-400">Eficácia Pós-24h</div>
                        <div class="text-sm font-bold text-purple-300">${effLabel}</div>
                        <div class="text-[9px] text-slate-500 truncate mt-0.5" title="Distorção mais recorrente">Padrão: ${C.esc(topDistLabel)}</div>
                    </div>
                `;
                const btnJumpPend = document.getElementById('btn-df-jump-pending24');
                if (btnJumpPend) {
                    btnJumpPend.addEventListener('click', () => {
                        const sel = document.getElementById('df-history-filter');
                        if (sel) sel.value = 'PENDING_24H';
                        renderDesfusaoHistory(document.getElementById('df-history-search')?.value || '', 'PENDING_24H');
                    });
                }
            }
        }

        const distAnalyticsEl = document.getElementById('df-distortion-analytics');
        if (distAnalyticsEl) {
            if (totalCount < 2) {
                distAnalyticsEl.classList.add('hidden');
                distAnalyticsEl.innerHTML = '';
            } else {
                const distCounts = {};
                desfusaoHistory.forEach((it) => {
                    (Array.isArray(it.distortions) ? it.distortions : []).forEach((d) => {
                        distCounts[d] = (distCounts[d] || 0) + 1;
                    });
                });
                const topEntries = Object.entries(distCounts).sort((a, b) => b[1] - a[1]).slice(0, 4);
                const recent5 = desfusaoHistory.slice(0, 5);
                const olderSlice = desfusaoHistory.slice(5);
                const avgAutoRecent5 = recent5.length > 0 ? (recent5.reduce((a, i) => a + (Number(i.autonomicLevel) || 5), 0) / recent5.length) : null;
                const avgAutoOlder = olderSlice.length > 0 ? (olderSlice.reduce((a, i) => a + (Number(i.autonomicLevel) || 5), 0) / olderSlice.length) : null;
                const trendAutoDelta = (avgAutoRecent5 !== null && avgAutoOlder !== null) ? (avgAutoRecent5 - avgAutoOlder) : null;
                const domainStats = {};
                desfusaoHistory.forEach((it) => {
                    const dom = it.triggerCategory || 'Relacional';
                    if (!domainStats[dom]) domainStats[dom] = { count: 0, sumDelta: 0, regCount: 0, effOk: 0, reviewed: 0 };
                    domainStats[dom].count += 1;
                    if (it.postAutonomicLevel !== undefined && it.postAutonomicLevel !== null && Number.isFinite(Number(it.postAutonomicLevel))) {
                        domainStats[dom].sumDelta += (Number(it.postAutonomicLevel) - (Number(it.autonomicLevel) || 5));
                        domainStats[dom].regCount += 1;
                    }
                    if (it.outcomeStatus === 'EFICAZ' || it.outcomeStatus === 'AJUSTE') {
                        domainStats[dom].reviewed += 1;
                        if (it.outcomeStatus === 'EFICAZ') domainStats[dom].effOk += 1;
                    }
                });
                const domainEntries = Object.entries(domainStats).sort((a, b) => b[1].count - a[1].count).slice(0, 4);
                const regSamplesAll = desfusaoHistory.filter(i => i.postAutonomicLevel !== undefined && i.postAutonomicLevel !== null && Number.isFinite(Number(i.postAutonomicLevel)));
                const regReducedCount = regSamplesAll.filter(i => Number(i.postAutonomicLevel) < (Number(i.autonomicLevel) || 5)).length;
                const regSuccessPct = regSamplesAll.length > 0 ? Math.round((regReducedCount / regSamplesAll.length) * 100) : null;
                const valFreq = {};
                const actTechStats = {};
                desfusaoHistory.forEach((it) => {
                    const v = String(it.coreValue || '').trim();
                    if (v) valFreq[v] = (valFreq[v] || 0) + 1;
                    const tech = String(it.actTechnique || 'Rotulagem Verbal ACT').trim();
                    if (!actTechStats[tech]) actTechStats[tech] = { count: 0, sumDelta: 0, regCount: 0, effOk: 0, reviewed: 0 };
                    actTechStats[tech].count += 1;
                    if (it.postAutonomicLevel !== undefined && it.postAutonomicLevel !== null && Number.isFinite(Number(it.postAutonomicLevel))) {
                        actTechStats[tech].sumDelta += (Number(it.postAutonomicLevel) - (Number(it.autonomicLevel) || 5));
                        actTechStats[tech].regCount += 1;
                    }
                    if (it.outcomeStatus === 'EFICAZ' || it.outcomeStatus === 'AJUSTE') {
                        actTechStats[tech].reviewed += 1;
                        if (it.outcomeStatus === 'EFICAZ') actTechStats[tech].effOk += 1;
                    }
                });
                const topCoreEntry = Object.entries(valFreq).sort((a, b) => b[1] - a[1])[0];
                const actTechEntries = Object.entries(actTechStats).sort((a, b) => b[1].count - a[1].count).slice(0, 4);
                if (topEntries.length === 0 && domainEntries.length === 0) {
                    distAnalyticsEl.classList.add('hidden');
                    distAnalyticsEl.innerHTML = '';
                } else {
                    const maxFreq = topEntries.length > 0 ? topEntries[0][1] : 1;
                    distAnalyticsEl.classList.remove('hidden');
                    distAnalyticsEl.innerHTML = `
                        ${topEntries.length > 0 ? `
                            <div class="flex items-center justify-between text-slate-400">
                                <span class="uppercase tracking-wider text-[10px]">Mapa Longitudinal de Distorções Recorrentes</span>
                                <span class="text-[10px] text-cyan-300">Clique p/ filtrar</span>
                            </div>
                            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                                ${topEntries.map(([name, cnt]) => {
                                    const wPct = Math.max(12, Math.round((cnt / maxFreq) * 100));
                                    return `
                                        <button type="button" data-df-pick-dist="${C.esc(name)}" class="text-left p-2 rounded bg-[#0f172a] hover:border-rose-500/40 border border-slate-800 space-y-1 transition">
                                            <div class="flex justify-between text-[10px]">
                                                <span class="text-rose-200 truncate">${C.esc(name)}</span>
                                                <strong class="text-slate-300">${cnt}×</strong>
                                            </div>
                                            <div class="w-full h-1 rounded-full bg-slate-800 overflow-hidden">
                                                <div class="h-full bg-rose-400" style="width: ${wPct}%"></div>
                                            </div>
                                        </button>
                                    `;
                                }).join('')}
                            </div>
                        ` : ''}
                        ${domainEntries.length > 0 ? `
                            <div class="flex flex-wrap items-center justify-between gap-1.5 pt-1.5 border-t border-slate-800/80">
                                <div class="flex flex-wrap items-center gap-1.5">
                                    <span class="text-[10px] text-slate-400 uppercase tracking-wider mr-1">Regulação por Domínio:</span>
                                    ${domainEntries.map(([dom, st]) => {
                                        const avgD = st.regCount > 0 ? (st.sumDelta / st.regCount).toFixed(1) : null;
                                        const effP = st.reviewed > 0 ? `${Math.round((st.effOk / st.reviewed) * 100)}% eficaz` : '';
                                        return `<button type="button" data-df-pick-dom="${C.esc(dom)}" class="px-2 py-0.5 rounded bg-[#0f172a] hover:border-cyan-500/40 border border-slate-800 text-[10px] text-cyan-200 transition">${C.esc(dom)} (${st.count}×${avgD !== null ? ` • Δ ${Number(avgD) > 0 ? '+' : ''}${avgD}` : ''}${effP ? ` • ${effP}` : ''})</button>`;
                                    }).join('')}
                                </div>
                                ${trendAutoDelta !== null ? `<span class="text-[10px] font-mono ${trendAutoDelta <= 0 ? 'text-emerald-300' : 'text-amber-300'}" title="Ativação média dos últimos 5 registros vs anteriores">Tendência (5 últimos): ${trendAutoDelta <= 0 ? '' : '+'}${trendAutoDelta.toFixed(1)} pts</span>` : ''}
                            </div>
                        ` : ''}
                        ${(regSuccessPct !== null || topCoreEntry) ? `
                            <div class="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-slate-800/80 text-[10px] font-mono">
                                ${regSuccessPct !== null ? `<span class="text-emerald-300">Desaceleração Autonômica Efetiva: <strong>${regSuccessPct}%</strong> (${regReducedCount}/${regSamplesAll.length} sessões com queda)</span>` : '<span></span>'}
                                <div class="flex items-center gap-2 flex-wrap">
                                    ${topCoreEntry ? `<span class="text-amber-200">Valor Guia Dominante: <strong>${C.esc(topCoreEntry[0])}</strong> (${topCoreEntry[1]}×)</span>` : ''}
                                    <button type="button" id="btn-df-copy-analytics" class="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 text-cyan-200 transition" title="Copiar resumo estatístico de regulação e distorções">Copiar Síntese</button>
                                </div>
                            </div>
                        ` : ''}
                        ${actTechEntries.length > 0 ? `
                            <div class="flex flex-wrap items-center gap-1.5 pt-1.5 border-t border-slate-800/80 text-[10px] font-mono">
                                <span class="text-slate-400 uppercase tracking-wider mr-1">Técnicas ACT (clique p/ aplicar):</span>
                                ${actTechEntries.map(([tech, st]) => {
                                    const avgD = st.regCount > 0 ? (st.sumDelta / st.regCount).toFixed(1) : null;
                                    const effP = st.reviewed > 0 ? `${Math.round((st.effOk / st.reviewed) * 100)}% eficaz` : '';
                                    return `<button type="button" data-df-pick-tech="${C.esc(tech)}" class="px-2 py-0.5 rounded bg-[#0f172a] hover:border-indigo-400/50 border border-indigo-500/25 text-indigo-200 transition">${C.esc(tech)} (${st.count}×${avgD !== null ? ` • Δ ${Number(avgD) > 0 ? '+' : ''}${avgD}` : ''}${effP ? ` • ${effP}` : ''})</button>`;
                                }).join('')}
                            </div>
                        ` : ''}
                        ${(() => {
                            const lastN = desfusaoHistory.slice(0, 12).slice().reverse();
                            if (lastN.length < 2) return '';
                            const w = 520, h = 76, padL = 26, padR = 14, padT = 10, padB = 16;
                            const plotW = w - padL - padR, plotH = h - padT - padB;
                            const getX = (i) => padL + (i / Math.max(1, lastN.length - 1)) * plotW;
                            const getY = (v) => padT + plotH - ((Math.max(1, Math.min(10, v)) - 1) / 9) * plotH;
                            const prePts = lastN.map((it, i) => `${getX(i).toFixed(1)},${getY(Number(it.autonomicLevel) || 5).toFixed(1)}`).join(' ');
                            const postPts = lastN.map((it, i) => `${getX(i).toFixed(1)},${getY(it.postAutonomicLevel !== undefined ? Number(it.postAutonomicLevel) : (Number(it.autonomicLevel) || 5)).toFixed(1)}`).join(' ');
                            const y7 = getY(7);
                            return `
                                <div class="pt-1.5 border-t border-slate-800/80 space-y-1">
                                    <div class="flex flex-wrap items-center justify-between text-[10px] text-slate-400">
                                        <span>Curva Autonômica (Últimos ${lastN.length} Protocolos)</span>
                                        <span class="flex items-center gap-2"><span class="text-amber-300">━━ Inicial</span> <span class="text-emerald-300">━━ Pós-Regulação</span> <span class="text-rose-400/80">- - Limiar 7/10</span></span>
                                    </div>
                                    <svg viewBox="0 0 ${w} ${h}" class="w-full h-16 select-none" role="img" aria-label="Tendência autonômica longitudinal">
                                        <line x1="${padL}" y1="${y7.toFixed(1)}" x2="${w - padR}" y2="${y7.toFixed(1)}" stroke="#f43f5e" stroke-width="1" stroke-dasharray="3 3" stroke-opacity="0.45"/>
                                        <text x="4" y="${y7 + 3}" fill="#fb7185" font-family="JetBrains Mono, monospace" font-size="8">7</text>
                                        <text x="4" y="${getY(1) + 2}" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="8">1</text>
                                        <polyline points="${prePts}" fill="none" stroke="#fbbf24" stroke-width="1.8" stroke-opacity="0.85"/>
                                        <polyline points="${postPts}" fill="none" stroke="#34d399" stroke-width="2"/>
                                    </svg>
                                </div>
                            `;
                        })()}
                    `;
                    distAnalyticsEl.querySelectorAll('[data-df-pick-dist]').forEach((btn) => {
                        btn.addEventListener('click', () => {
                            const dName = btn.getAttribute('data-df-pick-dist');
                            const dSel = document.getElementById('df-history-distortion-filter');
                            if (dSel) dSel.value = dName;
                            saveDesfusaoDraft();
                            renderDesfusaoHistory(document.getElementById('df-history-search')?.value || '');
                        });
                    });
                    distAnalyticsEl.querySelectorAll('[data-df-pick-dom]').forEach((btn) => {
                        btn.addEventListener('click', () => {
                            const domName = btn.getAttribute('data-df-pick-dom');
                            const fSel = document.getElementById('df-history-filter');
                            if (fSel) fSel.value = domName;
                            saveDesfusaoDraft();
                            renderDesfusaoHistory(document.getElementById('df-history-search')?.value || '', domName);
                        });
                    });
                    distAnalyticsEl.querySelectorAll('[data-df-pick-tech]').forEach((btn) => {
                        btn.addEventListener('click', () => {
                            const techName = btn.getAttribute('data-df-pick-tech');
                            const tSel = document.getElementById('df-act-technique');
                            if (tSel && techName) {
                                tSel.value = techName;
                                saveDesfusaoDraft();
                                C.toast(`Técnica ACT "${techName}" selecionada no protocolo.`, 'info', 1600);
                            }
                        });
                    });
                    const btnCopyAnalytics = document.getElementById('btn-df-copy-analytics');
                    if (btnCopyAnalytics) {
                        btnCopyAnalytics.addEventListener('click', async () => {
                            const avgPre = (desfusaoHistory.reduce((acc, i) => acc + (Number(i.autonomicLevel) || 5), 0) / totalCount).toFixed(1);
                            const sumAdvAll = desfusaoHistory.reduce((acc, i) => acc + (Number(i.netAdvantage) || 0), 0);
                            const topTech = actTechEntries[0];
                            const summary = [
                                `📊 ANÁLISE LONGITUDINAL DE DESFUSÃO & REGULAÇÃO (${totalCount} protocolos)`,
                                `• Ativação Inicial Média: ${avgPre}/10`,
                                regSuccessPct !== null ? `• Taxa de Desaceleração Efetiva: ${regSuccessPct}% (${regReducedCount}/${regSamplesAll.length})` : null,
                                `• Saldo Estratégico Médio: ${(sumAdvAll / totalCount) >= 0 ? '+' : ''}${(sumAdvAll / totalCount).toFixed(1)} pts`,
                                topCoreEntry ? `• Valor Guia Dominante: ${topCoreEntry[0]} (${topCoreEntry[1]}×)` : null,
                                topTech ? `• Técnica ACT Mais Usada: ${topTech[0]} (${topTech[1].count}×)` : null,
                                topEntries.length > 0 ? `• Distorções Recorrentes: ${topEntries.map(([k, v]) => `${k} (${v}×)`).join(', ')}` : null
                            ].filter(Boolean).join('\n');
                            const ok = await copyPlainTextOfflineSafe(summary);
                            C.toast(ok ? 'Resumo analítico longitudinal copiado!' : 'Falha ao copiar resumo.', ok ? 'success' : 'error');
                        });
                    }
                }
            }
        }

        if (totalCount === 0) {
            listEl.innerHTML = `<p class="text-xs text-slate-500 italic py-2">Nenhum protocolo salvo ainda neste dispositivo.</p>`;
            return;
        }

        const q = String(filterText || '').toLowerCase().trim();
        const activeDistFilter = document.getElementById('df-history-distortion-filter')?.value || 'ALL';
        const nowMs = Date.now();
        const filtered = desfusaoHistory.filter((item) => {
            if (activeCatFilter === 'MORATORIA') {
                if (!(Number.isFinite(Number(item.moratoriumUntilMs)) && Number(item.moratoriumUntilMs) > nowMs)) return false;
            } else if (activeCatFilter === 'PENDING_24H') {
                if (item.outcomeStatus || (item.createdAtMs && (nowMs - Number(item.createdAtMs)) < 86400000)) return false;
            } else if (activeCatFilter && activeCatFilter !== 'ALL') {
                if ((item.triggerCategory || 'Relacional') !== activeCatFilter) return false;
            }
            if (activeDistFilter && activeDistFilter !== 'ALL') {
                const dists = Array.isArray(item.distortions) ? item.distortions : [];
                if (!dists.includes(activeDistFilter)) return false;
            }
            if (!q) return true;
            return (
                (item.strictFact && item.strictFact.toLowerCase().includes(q)) ||
                (item.emotionalReading && item.emotionalReading.toLowerCase().includes(q)) ||
                (item.doAction && item.doAction.toLowerCase().includes(q)) ||
                (item.dontAction && item.dontAction.toLowerCase().includes(q)) ||
                (item.coreValue && item.coreValue.toLowerCase().includes(q)) ||
                (item.actTechnique && item.actTechnique.toLowerCase().includes(q)) ||
                (item.triggerCategory && item.triggerCategory.toLowerCase().includes(q)) ||
                (item.date && item.date.includes(q))
            );
        });

        if (filtered.length === 0) {
            listEl.innerHTML = `<div class="flex flex-wrap items-center justify-between gap-2 py-2"><p class="text-xs text-slate-500 italic">Nenhum veredito encontrado para este filtro.</p><button type="button" id="btn-df-clear-hist-filter" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-mono text-cyan-300">Limpar Filtros</button></div>`;
            const btnClrFilt = document.getElementById('btn-df-clear-hist-filter');
            if (btnClrFilt) {
                btnClrFilt.addEventListener('click', () => {
                    const sel = document.getElementById('df-history-filter');
                    const distSel = document.getElementById('df-history-distortion-filter');
                    const inp = document.getElementById('df-history-search');
                    if (sel) sel.value = 'ALL';
                    if (distSel) distSel.value = 'ALL';
                    if (inp) inp.value = '';
                    renderDesfusaoHistory('', 'ALL');
                });
            }
            return;
        }

        listEl.innerHTML = filtered.map((item) => {
            const hasMoratorium = Number.isFinite(Number(item.moratoriumUntilMs)) && Number(item.moratoriumUntilMs) > 0;
            const moratoriumActive = hasMoratorium && Number(item.moratoriumUntilMs) > nowMs;
            const remHours = moratoriumActive ? Math.max(1, Math.ceil((Number(item.moratoriumUntilMs) - nowMs) / 3600000)) : 0;
            const advNum = Number(item.netAdvantage || 0);
            const advLabel = advNum >= 0 ? `+${advNum}` : `${advNum}`;
            return `
            <div class="bg-[#090d16] border border-slate-800 rounded-xl p-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div class="space-y-1 min-w-0">
                    <div class="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                        <span class="text-cyan-400">${C.formatDateBR(item.date)} ${C.esc(item.time || '')}</span>
                        ${item.triggerCategory ? `<span class="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/25 text-cyan-300">${C.esc(item.triggerCategory)}</span>` : ''}
                        ${item.coreValue ? `<span class="px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/25 text-purple-300">${C.esc(item.coreValue)}</span>` : ''}
                        ${item.actTechnique ? `<span class="px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/25 text-indigo-300">${C.esc(item.actTechnique)}</span>` : ''}
                        <span class="px-2 py-0.5 rounded bg-slate-800 text-slate-300">Ativação: ${item.autonomicLevel}/10${item.postAutonomicLevel !== undefined && item.postAutonomicLevel !== item.autonomicLevel ? ` → ${item.postAutonomicLevel}/10` : ''}</span>
                        <span class="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300">Proteção: ${item.checksPassed}/4</span>
                        <span class="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300">Saldo: ${advLabel}</span>
                        ${hasMoratorium ? (moratoriumActive
                            ? `<span class="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/30 text-amber-200">Moratória 24h ativa (~${remHours}h)</span>`
                            : `<span class="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">Janela 24h concluída</span>`) : ''}
                        ${item.outcomeStatus === 'EFICAZ' ? `<span class="px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/40 text-emerald-200">✓ Desfecho Eficaz</span>` : ''}
                        ${item.outcomeStatus === 'AJUSTE' ? `<span class="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-amber-200">↺ Requer Ajuste</span>` : ''}
                        ${Array.isArray(item.distortions) && item.distortions.length > 0 ? `
                            <span class="px-2 py-0.5 rounded bg-rose-500/15 text-rose-300">Distorções: ${item.distortions.map(C.esc).join(', ')}</span>
                        ` : ''}
                    </div>
                    <p class="text-xs text-slate-300"><strong>Fato:</strong> ${C.esc(item.strictFact)}</p>
                    <p class="text-xs text-emerald-300"><strong>FAREI (24h):</strong> ${C.esc(item.doAction)}</p>
                    <p class="text-xs text-rose-300"><strong>VETADO (24h):</strong> ${C.esc(item.dontAction)}</p>
                    ${item.post24hNote ? `<p class="text-[11px] text-purple-300 italic"><strong>Aprendizado Pós-24h:</strong> ${C.esc(item.post24hNote)}</p>` : ''}
                    <div id="df-inline-note-box-${C.esc(item.id)}" class="hidden pt-1.5 flex flex-wrap items-center gap-1.5">
                        <input type="text" id="df-inline-note-input-${C.esc(item.id)}" value="${C.esc(item.post24hNote || '')}" placeholder="Registrar aprendizado objetivo após 24h..."
                            class="flex-1 min-w-[200px] px-2.5 py-1 rounded bg-[#0f172a] border border-purple-500/40 text-xs text-slate-100 focus:outline-none">
                        <button type="button" data-df-save-note="${C.esc(item.id)}" class="px-2.5 py-1 rounded bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold">Salvar Nota</button>
                    </div>
                </div>
                <div class="flex items-center gap-1.5 self-end md:self-center shrink-0 flex-wrap justify-end">
                    ${moratoriumActive ? `
                        <button type="button" data-df-close-moratorium="${C.esc(item.id)}" class="min-h-[38px] px-2.5 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-xs font-mono" title="Encerrar moratória antecipadamente após regulação">
                            Encerrar 24h
                        </button>
                    ` : ''}
                    <button type="button" data-df-note="${C.esc(item.id)}" class="min-h-[38px] px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-purple-200 text-xs font-mono" title="Registrar nota de aprendizado pós-24h">
                        Nota
                    </button>
                    <button type="button" data-df-outcome="${C.esc(item.id)}" class="min-h-[38px] px-2.5 py-1.5 rounded-lg bg-purple-950/50 hover:bg-purple-900/60 border border-purple-700/50 text-purple-300 text-xs font-mono" title="Alternar avaliação de desfecho pós-24h (Eficaz / Ajuste)">
                        ${item.outcomeStatus === 'EFICAZ' ? '✓ Eficaz' : (item.outcomeStatus === 'AJUSTE' ? '↺ Ajuste' : 'Avaliar 24h')}
                    </button>
                    <button type="button" data-df-quick-copy="${C.esc(item.id)}" class="min-h-[38px] px-2.5 py-1.5 rounded-lg bg-emerald-950/50 hover:bg-emerald-900/60 border border-emerald-700/50 text-emerald-300 text-xs font-mono" title="Copiar síntese rápida de 3 linhas (Fato, Ação e Vetos)">
                        Síntese
                    </button>
                    <button type="button" data-df-load="${C.esc(item.id)}" class="min-h-[38px] px-2.5 py-1.5 rounded-lg bg-cyan-950/40 hover:bg-cyan-900/60 border border-cyan-700/50 text-cyan-300 text-xs font-mono" title="Carregar dados deste veredito no formulário">
                        Carregar
                    </button>
                    <button type="button" data-df-copy="${C.esc(item.id)}" class="min-h-[38px] px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white text-xs font-mono">
                        MD
                    </button>
                    <button type="button" data-df-del="${C.esc(item.id)}" class="min-h-[38px] px-2.5 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs">
                        Excluir
                    </button>
                </div>
            </div>
        `;
        }).join('');

        listEl.querySelectorAll('[data-df-load]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-df-load');
                const target = desfusaoHistory.find((x) => x.id === id);
                if (!target) return;

                const setVal = (elmId, val) => {
                    const el = document.getElementById(elmId);
                    if (el && val !== undefined) el.value = val;
                };

                setVal('df-trigger-category', target.triggerCategory || 'Relacional');
                setVal('df-core-value', target.coreValue || 'Serenidade & Presença');
                setVal('df-act-technique', target.actTechnique || 'Rotulagem Verbal ACT');
                setVal('df-strict-fact', target.strictFact || '');
                setVal('df-emotional-reading', target.emotionalReading || '');
                setVal('df-impulsive-text', target.impulsiveReaction ?? target.impulsiveNotes ?? '');
                setVal('df-strategic-text', target.strategicIntervention ?? target.strategicNotes ?? '');
                setVal('df-do-action', target.doAction || '');
                setVal('df-dont-action', target.dontAction || '');

                if (target.autonomicLevel !== undefined) {
                    setVal('df-autonomic-slider', target.autonomicLevel);
                    setVal('df-autonomic-post-slider', target.postAutonomicLevel !== undefined ? target.postAutonomicLevel : target.autonomicLevel);
                }
                if (target.tradeOffs) {
                    if (target.tradeOffs.loss !== undefined) setVal('df-loss-slider', target.tradeOffs.loss);
                    if (target.tradeOffs.escalation !== undefined) setVal('df-esc-slider', target.tradeOffs.escalation);
                    if (target.tradeOffs.effort !== undefined) setVal('df-effort-slider', target.tradeOffs.effort);
                    if (target.tradeOffs.gain !== undefined) setVal('df-gain-slider', target.tradeOffs.gain);
                }
                if (target.checks && typeof target.checks === 'object') {
                    ['df-chk-routine', 'df-chk-shield', 'df-chk-warmth', 'df-chk-documentation'].forEach((chkId) => {
                        const chkEl = document.getElementById(chkId);
                        if (chkEl && typeof target.checks[chkId] === 'boolean') {
                            chkEl.checked = target.checks[chkId];
                        }
                    });
                }

                const dists = Array.isArray(target.distortions) ? target.distortions : [];
                document.querySelectorAll('#df-distortions-chips input').forEach((chk) => {
                    chk.checked = dists.includes(chk.value);
                });

                editingRecordId = target.id;
                syncEditModeUI();
                updateDesfusaoLiveMetrics();
                saveDesfusaoDraft();

                const f = document.getElementById('desfusao-form');
                if (f) f.scrollIntoView({ behavior: 'smooth', block: 'start' });
                C.toast('Protocolo carregado em modo de edição (ou clique "Salvar c/ Novo").', 'info');
            });
        });

        listEl.querySelectorAll('[data-df-quick-copy]').forEach((btn) => {
            btn.addEventListener('click', async () => {
                const id = btn.getAttribute('data-df-quick-copy');
                const target = desfusaoHistory.find((x) => x.id === id);
                if (!target) return;
                const quickText = [
                    `📋 Veredito 24h (${C.formatDateBR(target.date)}):`,
                    `• FATO: ${target.strictFact}`,
                    `• FAREI: ${target.doAction}`,
                    `• NÃO FAREI (VETADO): ${target.dontAction}`
                ].join('\n');
                const ok = await copyPlainTextOfflineSafe(quickText);
                C.toast(ok ? 'Síntese de 3 linhas copiada para a área de transferência!' : 'Não foi possível copiar automaticamente.', ok ? 'success' : 'error');
            });
        });

        listEl.querySelectorAll('[data-df-copy]').forEach((btn) => {
            btn.addEventListener('click', async () => {
                const id = btn.getAttribute('data-df-copy');
                const target = desfusaoHistory.find((x) => x.id === id);
                if (!target) return;
                const postLv = target.postAutonomicLevel !== undefined ? target.postAutonomicLevel : target.autonomicLevel;
                const advVal = Number(target.netAdvantage || 0);
                const md = [
                    `### Veredito 24h • ${C.formatDateBR(target.date)} ${target.time || ''}`,
                    `- **Domínio / Valor Guia:** ${target.triggerCategory || 'Relacional'} • ${target.coreValue || 'Serenidade & Presença'}`,
                    `- **Ativação Autonômica:** ${target.autonomicLevel}/10 → Pós-Regulação: ${postLv}/10`,
                    `- **Saldo Estratégico:** ${advVal >= 0 ? `+${advVal}` : advVal} pts • **Proteção:** ${target.checksPassed || 0}/4`,
                    `- **Fato Objetivo:** ${target.strictFact}`,
                    `- **Leitura Emocional:** ${target.emotionalReading}`,
                    `- **Distorções:** ${Array.isArray(target.distortions) && target.distortions.length ? target.distortions.join(', ') : 'Nenhuma'}`,
                    `- **O QUE FAREI (24h):** ${target.doAction}`,
                    `- **O QUE NÃO FAREI (24h):** ${target.dontAction}`,
                    target.outcomeStatus ? `- **Desfecho 24h:** ${target.outcomeStatus}` : null,
                    target.post24hNote ? `- **Aprendizado Pós-24h:** ${target.post24hNote}` : null
                ].filter(Boolean).join('\n');
                const ok = await copyPlainTextOfflineSafe(md);
                C.toast(ok ? 'Veredito copiado em Markdown para a área de transferência!' : 'Não foi possível copiar automaticamente.', ok ? 'success' : 'error');
            });
        });

        listEl.querySelectorAll('[data-df-note]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-df-note');
                const box = document.getElementById(`df-inline-note-box-${id}`);
                const inp = document.getElementById(`df-inline-note-input-${id}`);
                if (!box) return;
                box.classList.toggle('hidden');
                if (!box.classList.contains('hidden') && inp) inp.focus();
            });
        });

        listEl.querySelectorAll('[data-df-save-note]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-df-save-note');
                const target = desfusaoHistory.find((x) => x.id === id);
                const inp = document.getElementById(`df-inline-note-input-${id}`);
                if (!target || !inp) return;
                target.post24hNote = inp.value.trim();
                saveDesfusaoHistory();
                renderDesfusaoHistory(
                    document.getElementById('df-history-search') ? document.getElementById('df-history-search').value : '',
                    document.getElementById('df-history-filter') ? document.getElementById('df-history-filter').value : 'ALL'
                );
                C.toast('Nota de aprendizado salva no LocalStorage.', 'success', 1600);
            });
        });

        listEl.querySelectorAll('[data-df-outcome]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-df-outcome');
                const target = desfusaoHistory.find((x) => x.id === id);
                if (!target) return;
                if (!target.outcomeStatus) target.outcomeStatus = 'EFICAZ';
                else if (target.outcomeStatus === 'EFICAZ') target.outcomeStatus = 'AJUSTE';
                else delete target.outcomeStatus;
                saveDesfusaoHistory();
                renderDesfusaoHistory(
                    document.getElementById('df-history-search') ? document.getElementById('df-history-search').value : '',
                    document.getElementById('df-history-filter') ? document.getElementById('df-history-filter').value : 'ALL'
                );
                C.toast('Desfecho pós-24h atualizado no LocalStorage.', 'success', 1600);
            });
        });

        listEl.querySelectorAll('[data-df-close-moratorium]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-df-close-moratorium');
                const target = desfusaoHistory.find((x) => x.id === id);
                if (!target) return;
                target.moratoriumUntilMs = Date.now() - 1000;
                saveDesfusaoHistory();
                renderDesfusaoHistory(
                    document.getElementById('df-history-search') ? document.getElementById('df-history-search').value : '',
                    document.getElementById('df-history-filter') ? document.getElementById('df-history-filter').value : 'ALL'
                );
                C.toast('Moratória 24h encerrada após regulação.', 'success', 1800);
            });
        });

        listEl.querySelectorAll('[data-df-del]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-df-del');
                if (!window.confirm('Excluir este veredito do histórico local?')) return;
                if (editingRecordId === id) {
                    editingRecordId = null;
                    syncEditModeUI();
                }
                desfusaoHistory = desfusaoHistory.filter((x) => x.id !== id);
                saveDesfusaoHistory();
                renderDesfusaoHistory(
                    document.getElementById('df-history-search') ? document.getElementById('df-history-search').value : '',
                    document.getElementById('df-history-filter') ? document.getElementById('df-history-filter').value : 'ALL'
                );
                C.toast('Veredito removido do histórico.', 'info', 1600);
            });
        });
    }

    function bindDesfusaoEvents() {
        const C = global.VaultCore;

        const searchInp = document.getElementById('df-history-search');
        if (searchInp) {
            searchInp.addEventListener('input', (e) => {
                saveDesfusaoDraft();
                renderDesfusaoHistory(e.target.value);
            });
        }
        const filterSel = document.getElementById('df-history-filter');
        if (filterSel) {
            filterSel.addEventListener('change', () => {
                saveDesfusaoDraft();
                renderDesfusaoHistory(searchInp ? searchInp.value : '', filterSel.value);
            });
        }
        const distFilterSel = document.getElementById('df-history-distortion-filter');
        if (distFilterSel) {
            distFilterSel.addEventListener('change', () => {
                saveDesfusaoDraft();
                renderDesfusaoHistory(searchInp ? searchInp.value : '');
            });
        }

        const DF_PRESETS = {
            ironia: {
                category: 'Relacional',
                coreValue: 'Sobriedade & Silêncio Deliberado',
                actTechnique: 'Silêncio Deliberado Estoico',
                fact: 'Mensagem recebida com frase ambígua e emoji irônico sobre horário/combinado anterior.',
                reading: 'Estou notando a narrativa de afronta e a urgência visceral de responder ponto a ponto com sarcasmo superior para me defender.',
                distortions: ['Leitura Mental', 'Personalização'],
                autonomic: 7,
                loss: 9,
                esc: 9,
                effort: 5,
                gain: 9,
                impulsive: 'Responder imediatamente com ironia retrucando o ataque e provando meu ponto.',
                strategic: 'Silêncio deliberado de 24h. Responder apenas amanhã de forma estritamente factual e neutra.',
                doAction: 'Aguardar 24h em silêncio; responder amanhã às 10h em 1 frase neutra sobre o fato.',
                dontAction: 'Zero respostas emotivas agora, zero justificativas longas e zero desabafos com terceiros.'
            },
            urgencia: {
                category: 'Familiar',
                coreValue: 'Proteção do Ambiente Familiar',
                actTechnique: 'Rotulagem Verbal ACT',
                fact: 'Notificação com demanda de resposta urgente fora do horário comercial para questão não emergencial.',
                reading: 'Estou notando o impulso de interromper meu descanso para responder na hora por medo de parecer omisso ou culpado.',
                distortions: ['Catastrofização', 'Imperativo ("Deveria")'],
                autonomic: 6,
                loss: 8,
                esc: 7,
                effort: 4,
                gain: 8,
                impulsive: 'Parar o que estou fazendo, ficar agitado e redigir resposta rápida sob estresse.',
                strategic: 'Preservar a tranquilidade da casa e responder no próximo expediente comercial com clareza.',
                doAction: 'Silenciar a notificação e responder no horário comercial de amanhã com serenidade.',
                dontAction: 'Zero digitação apressada sob ativação fisiológica alta à noite.'
            },
            ruptura: {
                category: 'Relacional',
                coreValue: 'Autonomia & Longo Prazo',
                actTechnique: 'Perspectiva Temporal 6m/5a',
                fact: 'Alteração unilateral ou cancelamento imprevisto de compromisso sem aviso prévio adequado.',
                reading: 'Estou notando a narrativa de desrespeito ao meu tempo e o desejo de reclamar para exigir retratação.',
                distortions: ['Tudo ou Nada', 'Raciocínio Emocional'],
                autonomic: 6,
                loss: 8,
                esc: 8,
                effort: 4,
                gain: 9,
                impulsive: 'Enviar mensagens indignadas cobrando consideração e reclamando da falta de compromisso.',
                strategic: 'Registro documental neutro ("Entendido, compromisso cancelado") e redirecionamento do tempo para produção própria.',
                doAction: 'Confirmar o cancelamento em 4 palavras neutras e aproveitar o tempo livre para estudo e autocuidado.',
                dontAction: 'Zero bate-boca sobre consideração ou justiça.'
            },
            defesa: {
                category: 'Clínico',
                coreValue: 'Integridade & Rigor Técnico',
                actTechnique: 'Eu-Contexto (Céu & Nuvens)',
                fact: 'Crítica ou comentário indireto questionando uma decisão ou conduta clínica/pessoal.',
                reading: 'Estou notando o impulso de escrever um texto longo explicando minuciosamente minhas intenções para ser compreendido.',
                distortions: ['Personalização', 'Leitura Mental'],
                autonomic: 5,
                loss: 7,
                esc: 6,
                effort: 4,
                gain: 9,
                impulsive: 'Escrever 5 parágrafos de justificativa para provar que minhas razões estavam certas.',
                strategic: 'Sustentar o incômodo da incompreensão alheia. Deixar a consistência dos resultados falar por si.',
                doAction: 'Manter a conduta correta em silêncio e focar nos pacientes e na família.',
                dontAction: 'Zero textões de justificativa ou tentativas de convencer quem já tem opinião formada.'
            },
            critica: {
                category: 'Relacional',
                coreValue: 'Sobriedade & Silêncio Deliberado',
                actTechnique: 'Silêncio Deliberado Estoico',
                fact: 'Comentário sarcástico ou juízo de valor infundado expressado em ambiente de grupo ou mensagem indireta.',
                reading: 'Estou notando a narrativa de ataque à minha dignidade e o ímpeto combativo de retrucar com superioridade.',
                distortions: ['Personalização', 'Catastrofização'],
                autonomic: 7,
                loss: 9,
                esc: 9,
                effort: 5,
                gain: 10,
                impulsive: 'Retrucar desmontando o argumento com frieza mordaz.',
                strategic: 'Não morder a isca. O ataque não me define; a reação desregulada sim definiria meu nível de maturidade.',
                doAction: 'Ignorar olimpicamente a provocação e manter o foco nas prioridades reais.',
                dontAction: 'Zero embates públicos, zero respostas sarcásticas e zero alimentar polêmicas.'
            },
            manipulacao: {
                category: 'Familiar',
                coreValue: 'Proteção do Ambiente Familiar',
                actTechnique: 'Rádio Mental / Obrigado Mente',
                fact: 'Discurso de vitimização com chantagem emocional velada para induzir culpa e concessão imediata.',
                reading: 'Estou notando o nó no estômago da culpa fabricada e o impulso de ceder aos limites para apaziguar o desconforto alheio.',
                distortions: ['Raciocínio Emocional', 'Imperativo ("Deveria")'],
                autonomic: 6,
                loss: 8,
                esc: 8,
                effort: 5,
                gain: 9,
                impulsive: 'Ceder imediatamente ao limite estabelecido para acabar logo com o clima pesado.',
                strategic: 'Firmeza compassiva e limites inegociáveis. Sentimento de culpa não é evidência de erro.',
                doAction: 'Reiterar o combinado prévio em tom neutro e cordial sem abrir brechas.',
                dontAction: 'Zero concessões por culpa e zero debates circulares intermináveis.'
            },
            limite: {
                category: 'Clínico',
                coreValue: 'Serenidade & Presença',
                actTechnique: 'Perspectiva Temporal 6m/5a',
                fact: 'Pedido de encaixe ou demanda extra fora da janela planejada quando a semana já está no limite de carga cognitiva.',
                reading: 'Estou notando o medo de decepcionar e o impulso automático de dizer "sim" sacrificando meu descanso e qualidade clínica.',
                distortions: ['Imperativo ("Deveria")', 'Catastrofização'],
                autonomic: 5,
                loss: 8,
                esc: 7,
                effort: 4,
                gain: 9,
                impulsive: 'Aceitar o encaixe na hora por culpa e passar a semana exausto e irritado.',
                strategic: 'Dizer "não" com cordialidade e clareza protege a qualidade dos atendimentos já agendados e a presença em casa.',
                doAction: 'Recusar educadamente oferecendo a próxima janela real disponível na agenda da semana seguinte.',
                dontAction: 'Zero desculpas inventadas e zero sobrecarga impulsiva da agenda.'
            },
            autocritica: {
                category: 'Existencial',
                coreValue: 'Serenidade & Presença',
                actTechnique: 'Folhas no Riacho',
                fact: 'Pequena falha operacional ou imprevisto técnico pontual durante o dia de trabalho.',
                reading: 'Estou notando a narrativa autocrítica de que "eu deveria ter previsto tudo perfeitamente" e o peso desproporcional de cobrança.',
                distortions: ['Tudo ou Nada', 'Filtro Negativo', 'Imperativo ("Deveria")'],
                autonomic: 6,
                loss: 7,
                esc: 6,
                effort: 3,
                gain: 9,
                impulsive: 'Ruminar o erro por horas à noite e tentar compensar trabalhando até tarde.',
                strategic: 'Autocompaixão rigorosa: registrar a melhoria técnica objetiva para o sistema e encerrar o expediente no horário.',
                doAction: 'Anotar 1 ajuste de processo em 2 minutos e fechar o computador para viver a noite com leveza.',
                dontAction: 'Zero ruminação punitiva e zero invasão do horário familiar.'
            }
        };

        document.querySelectorAll('[data-df-preset]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const pKey = btn.getAttribute('data-df-preset');
                const preset = DF_PRESETS[pKey];
                if (!preset) return;
                const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
                setVal('df-strict-fact', preset.fact);
                setVal('df-emotional-reading', preset.reading);
                setVal('df-impulsive-text', preset.impulsive);
                setVal('df-strategic-text', preset.strategic);
                setVal('df-do-action', preset.doAction);
                setVal('df-dont-action', preset.dontAction);
                setVal('df-autonomic-slider', preset.autonomic);
                setVal('df-autonomic-post-slider', preset.autonomic);
                if (preset.category) setVal('df-trigger-category', preset.category);
                if (preset.coreValue) setVal('df-core-value', preset.coreValue);
                if (preset.actTechnique) setVal('df-act-technique', preset.actTechnique);
                setVal('df-loss-slider', preset.loss);
                setVal('df-esc-slider', preset.esc);
                setVal('df-effort-slider', preset.effort);
                setVal('df-gain-slider', preset.gain);

                document.querySelectorAll('#df-distortions-chips input').forEach((chk) => {
                    chk.checked = preset.distortions.includes(chk.value);
                });

                saveDesfusaoDraft();
                updateDesfusaoLiveMetrics();
                C.toast(`Cenário '${btn.textContent.trim()}' carregado para deliberação!`, 'info');
            });
        });

        let activeTimerKind = null;
        const btnSigh = document.getElementById('btn-df-sigh-timer');
        const btn90s = document.getElementById('btn-df-90s-timer');
        const runAutonomicTimer = (kind, totalSec) => {
            const panel = document.getElementById('df-sigh-panel');
            const phaseEl = document.getElementById('df-sigh-phase');
            const secEl = document.getElementById('df-sigh-timer-sec');
            const progEl = document.getElementById('df-sigh-progress');
            if (sighTimerHandle && activeTimerKind === kind) {
                clearInterval(sighTimerHandle);
                sighTimerHandle = null;
                activeTimerKind = null;
                if (btnSigh) btnSigh.textContent = 'Suspiro Fisiológico (30s)';
                if (btn90s) btn90s.textContent = 'Regra dos 90s';
                if (panel) panel.classList.add('hidden');
                return;
            }
            if (sighTimerHandle) {
                clearInterval(sighTimerHandle);
                sighTimerHandle = null;
            }
            activeTimerKind = kind;
            let elapsed = 0;
            if (panel) panel.classList.remove('hidden');
            if (btnSigh) btnSigh.textContent = kind === 'sigh' ? 'Parar Suspiro (30s)' : 'Suspiro Fisiológico (30s)';
            if (btn90s) btn90s.textContent = kind === '90s' ? 'Parar 90s' : 'Regra dos 90s';
            const tick = () => {
                const rem = Math.max(0, totalSec - elapsed);
                let phaseText = '';
                if (kind === 'sigh') {
                    const cyclePos = elapsed % 10;
                    phaseText = '1/2 Inspiração nasal profunda...';
                    if (cyclePos >= 2 && cyclePos < 3.5) phaseText = '2/2 Segunda puxada curta nasal (expande alvéolos)...';
                    else if (cyclePos >= 3.5) phaseText = 'Exalação lenta e contínua pela boca (tônus vagal)...';
                } else {
                    if (elapsed < 30) phaseText = 'Onda simpática (0–30s): apenas observe a sensação corporal sem julgar nem digitar...';
                    else if (elapsed < 60) phaseText = 'Metabolização (30–60s): solte os ombros e o maxilar; a química está decaindo...';
                    else phaseText = 'Reacoplamento pré-frontal (60–90s): clareza executiva retornando sem alimentar a narrativa...';
                }
                if (phaseEl) phaseEl.textContent = phaseText;
                if (secEl) secEl.textContent = `${rem}s`;
                if (progEl) progEl.style.width = `${Math.min(100, Math.round((elapsed / totalSec) * 100))}%`;
                if (elapsed >= totalSec) {
                    clearInterval(sighTimerHandle);
                    sighTimerHandle = null;
                    activeTimerKind = null;
                    if (btnSigh) btnSigh.textContent = 'Suspiro Fisiológico (30s)';
                    if (btn90s) btn90s.textContent = 'Regra dos 90s';
                    if (phaseEl) phaseEl.textContent = 'Ciclo concluído. Reavalie sua ativação antes de deliberar.';
                    C.toast(kind === 'sigh' ? 'Ciclo de Suspiro Fisiológico concluído.' : 'Ciclo de 90s concluído: onda neuroquímica dissipada.', 'success');
                    return;
                }
                elapsed += 1;
            };
            tick();
            sighTimerHandle = setInterval(tick, 1000);
        };
        if (btnSigh) btnSigh.addEventListener('click', () => runAutonomicTimer('sigh', 30));
        if (btn90s) btn90s.addEventListener('click', () => runAutonomicTimer('90s', 90));

        const btnCopyDraft = document.getElementById('btn-df-copy-draft');
        if (btnCopyDraft) {
            btnCopyDraft.addEventListener('click', async () => {
                const fact = (document.getElementById('df-strict-fact')?.value || '').trim();
                const emo = (document.getElementById('df-emotional-reading')?.value || '').trim();
                const doAct = (document.getElementById('df-do-action')?.value || '').trim();
                const dontAct = (document.getElementById('df-dont-action')?.value || '').trim();
                const autoLv = Number(document.getElementById('df-autonomic-slider')?.value || 5);
                const postLv = Number(document.getElementById('df-autonomic-post-slider')?.value || autoLv);
                const draftText = [
                    `📋 Protocolo de Desfusão & Veredito 24h (${C.formatDateBR(C.todayISO())}):`,
                    `• Ativação: ${autoLv}/10 → Pós-Regulação: ${postLv}/10`,
                    `• FATO: ${fact || '—'}`,
                    emo ? `• LEITURA (Desfusionada): ${emo}` : null,
                    `• FAREI (24h): ${doAct || '—'}`,
                    `• NÃO FAREI (VETADO): ${dontAct || '—'}`
                ].filter(Boolean).join('\n');
                const ok = await copyPlainTextOfflineSafe(draftText);
                C.toast(ok ? 'Síntese do rascunho atual copiada!' : 'Não foi possível copiar automaticamente.', ok ? 'success' : 'error');
            });
        }

        const btnCopyBiff = document.getElementById('btn-df-copy-biff');
        if (btnCopyBiff) {
            btnCopyBiff.addEventListener('click', async () => {
                const fact = (document.getElementById('df-strict-fact')?.value || '').trim();
                const doAct = (document.getElementById('df-do-action')?.value || '').trim();
                const childRef = getNeutralChildRef();
                const biffText = [
                    `Olá. Sobre ${fact || 'os combinados recentes'}:`,
                    `Para manter a rotina e o bem-estar de ${childRef}, seguirei com o seguinte encaminhamento: ${doAct || '[definir ação objetiva em 24h]'}.`,
                    `Fico à disposição para ajustes práticos de horário ou logística pelo canal combinado. Obrigado.`
                ].join('\n');
                const ok = await copyPlainTextOfflineSafe(biffText);
                C.toast(ok ? 'Modelo BIFF (Breve, Informativo, Amigável, Firme) copiado.' : 'Não foi possível copiar automaticamente.', ok ? 'success' : 'error');
            });
        }

        document.querySelectorAll('[data-df-quick-chip]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const phrase = btn.getAttribute('data-df-quick-chip');
                const emoArea = document.getElementById('df-emotional-reading');
                if (emoArea) {
                    if (!emoArea.value.trim()) {
                        emoArea.value = phrase;
                    } else if (!emoArea.value.includes(phrase)) {
                        emoArea.value = phrase + ' ' + emoArea.value.trim();
                    }
                    emoArea.focus();
                    saveDesfusaoDraft();
                    updateDesfusaoLiveMetrics();
                }
            });
        });

        const labelInput = document.getElementById('df-profile-label');
        labelInput.addEventListener('input', (e) => {
            const val = e.target.value;
            C.store.updateProfile({ childLabel: val });
            document.getElementById('df-dynamic-child-title').textContent = getNeutralChildRef();
            const storyChildIn = document.getElementById('ct-child-name');
            if (storyChildIn && document.activeElement !== storyChildIn) {
                storyChildIn.value = val;
            }
        });

        const btnDefuse = document.getElementById('btn-df-apply-defusion');
        if (btnDefuse) {
            btnDefuse.addEventListener('click', () => {
                const emoArea = document.getElementById('df-emotional-reading');
                let current = emoArea.value.trim();
                if (!current) {
                    current = 'tenho que resolver ou rebater isso imediatamente';
                }
                if (!current.startsWith('Estou notando o pensamento de que')) {
                    emoArea.value = `Estou notando o pensamento de que "${current}"... mas pensamentos são eventos cognitivos transitórios, não ordens motoras.`;
                }
                const techEl = document.getElementById('df-act-technique');
                if (techEl) techEl.value = 'Rotulagem Verbal ACT';
                saveDesfusaoDraft();
                updateDesfusaoLiveMetrics();
                C.toast('Desfusão ACT (Rótulo Mental) aplicada.', 'info');
            });
        }

        const btnDefuseSky = document.getElementById('btn-df-defusion-sky');
        if (btnDefuseSky) {
            btnDefuseSky.addEventListener('click', () => {
                const emoArea = document.getElementById('df-emotional-reading');
                let current = emoArea.value.trim();
                if (!current) current = 'preciso reagir a esta afronta ou urgência';
                emoArea.value = `Percebo que a mente está gerando o pensamento de "${current}". Sou o céu imenso que acolhe tudo; este pensamento é só uma nuvem cinza passageira que não define minha essência nem minha ação.`;
                const techEl = document.getElementById('df-act-technique');
                if (techEl) techEl.value = 'Eu-Contexto (Céu & Nuvens)';
                saveDesfusaoDraft();
                updateDesfusaoLiveMetrics();
                C.toast('Metáfora do Céu & Nuvens (Eu-Contexto) aplicada.', 'info');
            });
        }

        const btnDefuseStream = document.getElementById('btn-df-defusion-stream');
        if (btnDefuseStream) {
            btnDefuseStream.addEventListener('click', () => {
                const emoArea = document.getElementById('df-emotional-reading');
                let current = emoArea.value.trim();
                if (!current) current = 'preciso controlar o que estão pensando';
                emoArea.value = `Coloco o pensamento "${current}" em uma folha pousada sobre a água do riacho. Apenas observo a folha navegar rio abaixo ao ritmo da respiração calma, sem me apegar nem tentar empurrá-la.`;
                const techEl = document.getElementById('df-act-technique');
                if (techEl) techEl.value = 'Folhas no Riacho';
                saveDesfusaoDraft();
                updateDesfusaoLiveMetrics();
                C.toast('Metáfora de Folhas no Riacho (Desfusão) aplicada.', 'info');
            });
        }

        const btnDefuseTime = document.getElementById('btn-df-defusion-time');
        if (btnDefuseTime) {
            btnDefuseTime.addEventListener('click', () => {
                const emoArea = document.getElementById('df-emotional-reading');
                let current = emoArea.value.trim();
                if (!current) current = 'isto define tudo agora e exige resposta imediata';
                emoArea.value = `Olho para o evento "${current}" a partir da minha versão serena daqui a 6 meses e a 5 anos: este ruído imediato perde proporção, enquanto a proteção da paz familiar e da minha integridade permanece.`;
                const techEl = document.getElementById('df-act-technique');
                if (techEl) techEl.value = 'Perspectiva Temporal 6m/5a';
                saveDesfusaoDraft();
                updateDesfusaoLiveMetrics();
                C.toast('Perspectiva Temporal (6m/5a) aplicada.', 'info');
            });
        }

        let dfSliderDraftDebounce = null;
        ['df-autonomic-slider', 'df-autonomic-post-slider', 'df-loss-slider', 'df-esc-slider', 'df-effort-slider', 'df-gain-slider'].forEach((id) => {
            const slEl = document.getElementById(id);
            if (slEl) {
                slEl.addEventListener('input', () => {
                    updateDesfusaoLiveMetrics();
                    if (dfSliderDraftDebounce) clearTimeout(dfSliderDraftDebounce);
                    dfSliderDraftDebounce = setTimeout(saveDesfusaoDraft, 220);
                });
                slEl.addEventListener('change', saveDesfusaoDraft);
            }
        });

        document.getElementById('desfusao-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const autoLv = Number(document.getElementById('df-autonomic-slider').value);
            const postEl = document.getElementById('df-autonomic-post-slider');
            const postLv = postEl ? Number(postEl.value) : autoLv;
            const loss = Number(document.getElementById('df-loss-slider').value);
            const esc = Number(document.getElementById('df-esc-slider').value);
            const effort = Number(document.getElementById('df-effort-slider').value);
            const gain = Number(document.getElementById('df-gain-slider').value);
            const checkIds = ['df-chk-routine', 'df-chk-shield', 'df-chk-warmth', 'df-chk-documentation'];
            const checkMap = {};
            let checks = 0;
            checkIds.forEach((chkId) => {
                const el = document.getElementById(chkId);
                const ok = Boolean(el && el.checked);
                checkMap[chkId] = ok;
                if (ok) checks += 1;
            });
            const distortions = Array.from(document.querySelectorAll('#df-distortions-chips input:checked'))
                .map((el) => el.value);

            const impulsiveText = document.getElementById('df-impulsive-text').value.trim();
            const strategicText = document.getElementById('df-strategic-text').value.trim();
            const now = new Date();
            const nowMs = now.getTime();
            const record = {
                id: 'DF-' + nowMs,
                date: C.todayISO(),
                time: now.toTimeString().slice(0, 5),
                createdAtMs: nowMs,
                moratoriumUntilMs: autoLv >= 7 ? nowMs + 86400000 : null,
                triggerCategory: document.getElementById('df-trigger-category')?.value || 'Relacional',
                coreValue: document.getElementById('df-core-value')?.value || 'Serenidade & Presença',
                actTechnique: document.getElementById('df-act-technique')?.value || 'Rotulagem Verbal ACT',
                strictFact: document.getElementById('df-strict-fact').value.trim(),
                emotionalReading: document.getElementById('df-emotional-reading').value.trim(),
                distortions,
                autonomicLevel: autoLv,
                postAutonomicLevel: postLv,
                autonomicDelta: postLv - autoLv,
                impulsiveReaction: impulsiveText,
                strategicIntervention: strategicText,
                impulsiveNotes: impulsiveText,
                strategicNotes: strategicText,
                tradeOffs: { loss, escalation: esc, effort, gain },
                netAdvantage: (gain + loss + esc) - effort,
                checksPassed: checks,
                checks: checkMap,
                doAction: document.getElementById('df-do-action').value.trim(),
                dontAction: document.getElementById('df-dont-action').value.trim()
            };

            const existingIdx = editingRecordId ? desfusaoHistory.findIndex(x => x.id === editingRecordId) : -1;
            const wasUpdate = existingIdx >= 0;
            if (wasUpdate) {
                const prev = desfusaoHistory[existingIdx];
                desfusaoHistory[existingIdx] = Object.assign({}, prev, record, {
                    id: prev.id,
                    date: prev.date,
                    time: prev.time,
                    createdAtMs: prev.createdAtMs,
                    moratoriumUntilMs: (prev.moratoriumUntilMs !== null && prev.moratoriumUntilMs !== undefined) ? prev.moratoriumUntilMs : record.moratoriumUntilMs
                });
            } else {
                desfusaoHistory.unshift(record);
            }
            editingRecordId = null;
            syncEditModeUI();
            saveDesfusaoHistory();
            e.target.reset();
            document.querySelectorAll('#df-distortions-chips input').forEach((el) => { el.checked = false; });
            document.getElementById('df-chk-routine').checked = true;
            document.getElementById('df-chk-shield').checked = true;
            document.getElementById('df-chk-warmth').checked = true;
            document.getElementById('df-chk-documentation').checked = true;
            updateDesfusaoLiveMetrics();
            renderDesfusaoHistory();
            C.store.remove(C.STORAGE_KEYS.DESFUSAO_DRAFT || 'dm_vault_desfusao_draft');
            const badge = document.getElementById('df-draft-status-badge');
            if (badge) badge.textContent = wasUpdate ? '✓ Veredito atualizado • Novo rascunho pronto' : '✓ Veredito salvo • Novo rascunho pronto';
            C.toast(wasUpdate
                ? 'Veredito existente atualizado no histórico local.'
                : (autoLv >= 7
                    ? 'Veredito gravado com Moratória Estratégica de 24h ativa (ativação ≥ 7).'
                    : 'Veredito operacional de 24h gravado com sucesso.'), 'success');
        });

        const btnCancelEdit = document.getElementById('btn-df-cancel-edit');
        if (btnCancelEdit) {
            btnCancelEdit.addEventListener('click', () => {
                editingRecordId = null;
                syncEditModeUI();
                C.toast('Modo edição desativado: ao salvar será criado um novo registro.', 'info', 2000);
            });
        }

        // Auto-save de rascunho de desfusão integral (textos, seletores, sliders, distorções e checks)
        const DRAFT_KEY = (C && C.STORAGE_KEYS && C.STORAGE_KEYS.DESFUSAO_DRAFT) || 'dm_vault_desfusao_draft';

        const btnClearDraft = document.getElementById('btn-df-clear-draft');
        if (btnClearDraft) {
            btnClearDraft.addEventListener('click', () => {
                if (!confirm('Deseja limpar todos os campos do rascunho atual para iniciar um novo registro?')) return;
                C.store.remove(DRAFT_KEY);
                const form = document.getElementById('desfusao-form');
                if (form) form.reset();
                const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
                setVal('df-autonomic-slider', 5);
                setVal('df-autonomic-post-slider', 5);
                setVal('df-loss-slider', 8);
                setVal('df-esc-slider', 8);
                setVal('df-effort-slider', 4);
                setVal('df-gain-slider', 9);
                document.querySelectorAll('#df-distortions-chips input').forEach(c => c.checked = false);
                ['df-chk-routine', 'df-chk-shield', 'df-chk-warmth', 'df-chk-documentation'].forEach((chkId) => {
                    const el = document.getElementById(chkId);
                    if (el) el.checked = true;
                });
                editingRecordId = null;
                syncEditModeUI();
                updateDesfusaoLiveMetrics();
                const badge = document.getElementById('df-draft-status-badge');
                if (badge) badge.textContent = 'Rascunho limpo';
                C.toast('Rascunho resetado com sucesso.', 'info', 1500);
            });
        }

        function restoreDesfusaoDraft() {
            const savedDraft = C.store.get(DRAFT_KEY, null);
            if (!savedDraft || typeof savedDraft !== 'object') return;
            const draftInputs = ['df-trigger-category', 'df-core-value', 'df-act-technique', 'df-strict-fact', 'df-emotional-reading', 'df-impulsive-text', 'df-strategic-text', 'df-do-action', 'df-dont-action', 'df-history-filter', 'df-history-distortion-filter', 'df-history-search'];
            draftInputs.forEach((k) => {
                if (savedDraft[k] !== undefined && savedDraft[k] !== '') {
                    const el = document.getElementById(k);
                    if (el) el.value = savedDraft[k];
                }
            });
            if (savedDraft.editingRecordId && desfusaoHistory.some(x => x.id === savedDraft.editingRecordId)) {
                editingRecordId = savedDraft.editingRecordId;
                syncEditModeUI();
            }
            const sliders = ['df-autonomic-slider', 'df-autonomic-post-slider', 'df-loss-slider', 'df-esc-slider', 'df-effort-slider', 'df-gain-slider'];
            sliders.forEach((k) => {
                if (savedDraft[k] !== undefined) {
                    const el = document.getElementById(k);
                    if (el) el.value = savedDraft[k];
                }
            });
            if (Array.isArray(savedDraft.distortions)) {
                document.querySelectorAll('#df-distortions-chips input').forEach((chk) => {
                    chk.checked = savedDraft.distortions.includes(chk.value);
                });
            }
            if (savedDraft.checks && typeof savedDraft.checks === 'object') {
                Object.keys(savedDraft.checks).forEach((chkId) => {
                    const el = document.getElementById(chkId);
                    if (el) el.checked = Boolean(savedDraft.checks[chkId]);
                });
            }
            updateDesfusaoLiveMetrics();
            const badge = document.getElementById('df-draft-status-badge');
            const hasRestoredText = Boolean(
                (savedDraft['df-strict-fact'] && savedDraft['df-strict-fact'].trim()) ||
                (savedDraft['df-emotional-reading'] && savedDraft['df-emotional-reading'].trim()) ||
                (savedDraft['df-do-action'] && savedDraft['df-do-action'].trim())
            );
            if (badge && hasRestoredText) {
                const timeTxt = savedDraft.savedAt
                    ? new Date(savedDraft.savedAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
                    : 'local';
                badge.textContent = `✓ Rascunho restaurado (${timeTxt})`;
            }
        }

        const draftInputs = ['df-trigger-category', 'df-core-value', 'df-act-technique', 'df-strict-fact', 'df-emotional-reading', 'df-impulsive-text', 'df-strategic-text', 'df-do-action', 'df-dont-action', 'df-history-filter', 'df-history-distortion-filter', 'df-history-search'];
        draftInputs.forEach((id) => {
            const el = document.getElementById(id);
            if (el) {
                el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', () => {
                    saveDesfusaoDraft();
                    if (!id.startsWith('df-history-')) updateDesfusaoLiveMetrics();
                });
            }
        });

        const draftSliders = ['df-autonomic-slider', 'df-autonomic-post-slider', 'df-loss-slider', 'df-esc-slider', 'df-effort-slider', 'df-gain-slider'];
        draftSliders.forEach((id) => {
            const el = document.getElementById(id);
            if (el) {
                el.addEventListener('input', saveDesfusaoDraft);
            }
        });

        document.querySelectorAll('#df-distortions-chips input').forEach((el) => {
            el.addEventListener('change', () => {
                saveDesfusaoDraft();
                updateDesfusaoLiveMetrics();
            });
        });

        ['df-chk-routine', 'df-chk-shield', 'df-chk-warmth', 'df-chk-documentation'].forEach((chkId) => {
            const el = document.getElementById(chkId);
            if (el) {
                el.addEventListener('change', () => {
                    saveDesfusaoDraft();
                    updateDesfusaoLiveMetrics();
                });
            }
        });

        restoreDesfusaoDraft();

        if (!desfusaoUnloadBound) {
            desfusaoUnloadBound = true;
            window.addEventListener('beforeunload', saveDesfusaoDraft);
            window.addEventListener('pagehide', saveDesfusaoDraft);
            window.addEventListener('storage', (ev) => {
                if (!C || !C.STORAGE_KEYS) return;
                if (ev.key === C.STORAGE_KEYS.DESFUSAO) {
                    loadDesfusaoHistory();
                    renderDesfusaoHistory(document.getElementById('df-history-search')?.value || '');
                } else if (ev.key === (C.STORAGE_KEYS.DESFUSAO_DRAFT || 'dm_vault_desfusao_draft')) {
                    const activeTag = document.activeElement && document.activeElement.tagName;
                    if (activeTag !== 'INPUT' && activeTag !== 'TEXTAREA' && activeTag !== 'SELECT') {
                        restoreDesfusaoDraft();
                    }
                }
            });
            document.addEventListener('visibilitychange', () => {
                if (document.visibilityState === 'hidden') {
                    saveDesfusaoDraft();
                }
            });
            document.addEventListener('keydown', (ev) => {
                const panel = document.getElementById('tab-panel-desfusao');
                if (!panel || panel.classList.contains('hidden')) return;
                if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 's') {
                    ev.preventDefault();
                    saveDesfusaoDraft();
                    C.toast('Rascunho de desfusão salvo no LocalStorage.', 'success', 1500);
                } else if ((ev.ctrlKey || ev.metaKey) && ev.key === 'Enter') {
                    const formEl = document.getElementById('desfusao-form');
                    if (formEl && typeof formEl.requestSubmit === 'function') {
                        ev.preventDefault();
                        formEl.requestSubmit();
                    }
                } else if (ev.altKey && ev.key.toLowerCase() === 'r') {
                    ev.preventDefault();
                    document.getElementById('btn-df-sigh-timer')?.click();
                }
            });
        }

        const btnResetForm = document.getElementById('btn-df-reset-form');
        if (btnResetForm) {
            btnResetForm.addEventListener('click', () => {
                const formEl = document.getElementById('desfusao-form');
                if (formEl) formEl.reset();
                const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
                setVal('df-autonomic-slider', 5);
                setVal('df-autonomic-post-slider', 5);
                setVal('df-loss-slider', 8);
                setVal('df-esc-slider', 8);
                setVal('df-effort-slider', 4);
                setVal('df-gain-slider', 9);
                document.querySelectorAll('#df-distortions-chips input').forEach((chk) => { chk.checked = false; });
                const setChk = (id, b) => { const el = document.getElementById(id); if (el) el.checked = b; };
                setChk('df-chk-routine', true);
                setChk('df-chk-shield', true);
                setChk('df-chk-warmth', true);
                setChk('df-chk-documentation', true);
                C.store.remove(DRAFT_KEY);
                editingRecordId = null;
                syncEditModeUI();
                const badge = document.getElementById('df-draft-status-badge');
                if (badge) badge.textContent = 'Rascunho limpo';
                updateDesfusaoLiveMetrics();
                C.toast('Formulário limpo para um novo protocolo.', 'info', 2000);
            });
        }

        document.getElementById('btn-df-export-csv').addEventListener('click', () => {
            const headers = ['Data', 'Hora', 'Domínio', 'Valor Guia', 'Técnica ACT', 'Ativação Pré (1-10)', 'Ativação Pós (1-10)', 'Proteção (0-4)', 'Saldo Estratégico', 'Desfecho 24h', 'Distorções', 'Fato Estrito', 'Leitura Reativa', 'Farei (24h)', 'Não Farei (24h)', 'Aprendizado Pós-24h'];
            const rows = desfusaoHistory.map((r) => [
                r.date, r.time, r.triggerCategory || 'Relacional', r.coreValue || '—', r.actTechnique || 'Rotulagem Verbal ACT',
                r.autonomicLevel, r.postAutonomicLevel !== undefined ? r.postAutonomicLevel : r.autonomicLevel,
                r.checksPassed, r.netAdvantage, r.outcomeStatus || 'Pendente',
                (r.distortions || []).join('; '),
                r.strictFact, r.emotionalReading, r.doAction, r.dontAction, r.post24hNote || ''
            ]);
            C.exportCSV(`protocolos-desfusao-${C.todayISO()}.csv`, headers, rows);
            C.toast('Histórico de desfusão exportado em CSV.', 'success');
        });

        const btnExportJson = document.getElementById('btn-df-export-json');
        if (btnExportJson) {
            btnExportJson.addEventListener('click', () => {
                C.exportJSON(`protocolos-desfusao-${C.todayISO()}.json`, {
                    exportDate: new Date().toISOString(),
                    totalRecords: desfusaoHistory.length,
                    history: desfusaoHistory
                });
                C.toast('Histórico de desfusão exportado em JSON.', 'success');
            });
        }

        const btnImportJson = document.getElementById('btn-df-import-json');
        const inpImportJson = document.getElementById('input-df-import-json');
        if (btnImportJson && inpImportJson) {
            btnImportJson.addEventListener('click', () => inpImportJson.click());
            inpImportJson.addEventListener('change', (ev) => {
                const file = ev.target.files && ev.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = (e) => {
                    try {
                        const parsed = JSON.parse(String(e.target.result || ''));
                        const arr = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.history) ? parsed.history : null);
                        if (!arr) throw new Error('JSON sem lista de protocolos.');
                        let added = 0;
                        arr.forEach((item, idx) => {
                            if (item && item.strictFact && !desfusaoHistory.some(ex => ex.id === item.id)) {
                                const normItem = Object.assign({}, item, {
                                    id: item.id || ('DF-IMP-' + Date.now() + '-' + idx),
                                    createdAtMs: Number(item.createdAtMs) || (item.date ? new Date(item.date + 'T12:00:00').getTime() : Date.now())
                                });
                                desfusaoHistory.push(normItem);
                                added++;
                            }
                        });
                        desfusaoHistory.sort((a, b) => (Number(b.createdAtMs) || 0) - (Number(a.createdAtMs) || 0));
                        saveDesfusaoHistory();
                        renderDesfusaoHistory();
                        C.toast(`${added} veredito(s) importado(s) para o histórico local.`, 'success');
                    } catch (err) {
                        C.toast('Erro ao importar histórico: ' + err.message, 'error');
                    }
                };
                reader.readAsText(file, 'utf-8');
                inpImportJson.value = '';
            });
        }

        const btnExportMd = document.getElementById('btn-df-export-md');
        if (btnExportMd) {
            btnExportMd.addEventListener('click', () => {
                if (desfusaoHistory.length === 0) {
                    C.toast('Nenhum veredito para exportar.', 'info');
                    return;
                }
                const sections = desfusaoHistory.map((item, idx) => {
                    const advVal = Number(item.netAdvantage || 0);
                    const advStr = advVal >= 0 ? `+${advVal}` : `${advVal}`;
                    const postLv = item.postAutonomicLevel !== undefined ? item.postAutonomicLevel : item.autonomicLevel;
                    return [
                        `## ${idx + 1}. Veredito 24h • ${C.formatDateBR(item.date)} ${item.time || ''}`,
                        `- **Domínio / Valor Guia:** ${item.triggerCategory || 'Relacional'} • ${item.coreValue || 'Serenidade & Presença'}`,
                        `- **Ativação Autonômica:** ${item.autonomicLevel}/10 → Pós-Regulação: ${postLv}/10`,
                        `- **Filtro de Proteção Familiar:** ${item.checksPassed}/4 critérios`,
                        `- **Saldo Estratégico:** ${advStr} pts`,
                        `- **Distorções Identificadas:** ${(item.distortions || []).join(', ') || 'Nenhuma'}`,
                        item.outcomeStatus ? `- **Desfecho Pós-24h:** ${item.outcomeStatus}` : null,
                        `\n### Fato Objetivo Estrito:`,
                        `> ${item.strictFact || '—'}`,
                        `\n### Narrativa Reativa / Leitura Emocional:`,
                        `> ${item.emotionalReading || '—'}`,
                        `\n### Resolução Operacional:`,
                        `- **O QUE FAREI (24h):** ${item.doAction}`,
                        `- **O QUE NÃO FAREI (24h):** ${item.dontAction}`,
                        item.post24hNote ? `\n### Aprendizado Pós-24h:\n> ${item.post24hNote}` : null,
                        `\n---`
                    ].filter(Boolean).join('\n');
                });

                const fullDoc = [
                    `# Histórico Consolidado de Deliberação Estratégica & Desfusão ACT`,
                    `*Exportado em: ${new Date().toLocaleString('pt-BR')} • Total de Registros: ${desfusaoHistory.length}*`,
                    `\n---\n`,
                    ...sections
                ].join('\n\n');

                const blob = new Blob([fullDoc], { type: 'text/markdown;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `protocolos-desfusao-${C.todayISO()}.md`;
                document.body.appendChild(a);
                a.click();
                setTimeout(() => {
                    document.body.removeChild(a);
                    URL.revokeObjectURL(url);
                }, 250);
                C.toast('Histórico exportado em Markdown com sucesso!', 'success');
            });
        }
    }

    // =========================================================================
    // ABA 4 — GERADOR ESTRUTURADO DE CENAS TERAPÊUTICAS E CONTOS NOTURNOS
    // =========================================================================
    const STORY_THEMES = {
        frustracao: {
            label: '1. Frustração (Quando algo sai diferente do plano)',
            defaultMetaphor: 'A semente de ipê-dourado que precisou descansar na terra macia quando a chuva atrasou, descobrindo que raízes calmas florescem mais fortes.',
            defaultQuestion: 'Qual foi uma coisinha que hoje pareceu difícil, mas que o seu coração aprendeu a esperar com calma?',
            challengeAct: 'tentou construir uma ponte de gravetos brilhantes, mas uma brisa travessa soprou três vezes e desmontou o caminho bem no meio da brincadeira. O peito ficou apertado e as mãozinhas quiseram desistir na mesma hora.',
            breathCue: 'inspirou sentindo o cheiro doce da mata por quatro tempos lentos… e soprou devagarinho como quem embala uma folha pousando na água.'
        },
        espera: {
            label: '2. Espera & Paciência (O tempo orgânico das coisas boas)',
            defaultMetaphor: 'O casulo dourado na galhada silenciosa, que não pode ser aberto com pressa porque cada minuto quietinho pinta mais uma cor nas asas.',
            defaultQuestion: 'O que será gostoso imaginar crescendo devagarinho enquanto a gente descansa esta noite?',
            challengeAct: 'queria muito ver a flor-da-noite abrir suas pétalas prateadas imediatamente, batendo o pezinho no chão macio porque esperar parecia demorar um século inteiro.',
            breathCue: 'pôs a mão na barriga morna, puxou o ar bem mansinho contando um, dois, três… e soltou num suspiro comprido e tranquilo.'
        },
        coragem: {
            label: '3. Coragem Diante do Novo (Passos pequenos e seguros)',
            defaultMetaphor: 'A lanterninha do coração: ela não precisa iluminar a floresta inteira de uma vez, só precisa clarear o próximo passinho bem diante dos pés.',
            defaultQuestion: 'Onde você sente morar a sua lanterninha de coragem quando dá um passo novo?',
            challengeAct: 'chegou diante de uma trilha nova onde as árvores faziam sombras compridas e sons diferentes. Mesmo com curiosidade, deu meio passo para trás sentindo um friozinho na barriga.',
            breathCue: 'encheu o peito de ar fresco como um guardião tranquilo e soltou devagar, percebendo que os pés estavam firmes e seguros.'
        },
        separacao: {
            label: '4. Separação / Transição de Rotina (O Fio Dourado Invisível)',
            defaultMetaphor: 'O fio invisível de luz dourada que liga dois corações que se amam: ele estica por qualquer distância sem nunca arrebentar e sempre traz de volta o abraço.',
            defaultQuestion: 'Se você tocar o seu peito agora, consegue sentir o quentinho do nosso fio dourado guardado aí dentro?',
            challengeAct: 'precisava atravessar para uma clareira diferente na manhã seguinte e sentiu saudade adiantada, querendo guardar todo o carinho dentro do bolso para não faltar.',
            breathCue: 'abraçou os próprios ombros bem macio, puxou o ar sentindo o carinho guardado no peito e soprou suave como uma canção de ninar.'
        },
        raiva: {
            label: '5. Raiva & Vulcão Interno (Sopro que esfria a brasa)',
            defaultMetaphor: 'A pedrinha vulcânica que fica quente demais quando se assusta, mas que ao mergulhar no riacho da respiração longa se transforma num cristal liso e fresquinho.',
            defaultQuestion: 'Como o seu corpo fica gostoso e levinho depois que o vulcãozinho esfria e vira brisa?',
            challengeAct: 'sentiu uma onda muito quente subir da barriga até as bochechas quando nada saía do seu jeito, como se um pequeno vulcão quisesse soltar faíscas para todo lado.',
            breathCue: 'soprou comprido e suave pela boca três vezes seguidas, vendo cada faísca quente virar poeira prateada de estrelas.'
        },
        medo_escuro: {
            label: '6. Medo do Escuro (A noite como cobertor protetor)',
            defaultMetaphor: 'A noite é apenas o cobertor azul-marinho da natureza: ela apaga as luzes fortes só para as estrelas e os sonhos bonitos conseguirem aparecer.',
            defaultQuestion: 'Qual estrela mansa vai cuidar do seu sono enquanto os seus olhinhos descansam?',
            challengeAct: 'olhou para os cantinhos sombreados quando o sol se escondeu e imaginou formas estranhas nas folhas, querendo que o dia nunca terminasse.',
            breathCue: 'fechou os olhos por um segundo, ouviu a música calma da própria respiração lenta e sentiu o escuro macio abraçar o descanso.'
        },
        ciume_partilha: {
            label: '7. Ciúme / Partilha Afetiva (O coração que estica sem dividir)',
            defaultMetaphor: 'A luz de uma vela carinhosa: quando ela acende outra vela vizinha, o seu próprio fogo não diminui; pelo contrário, o quarto todo fica duas vezes mais quentinho e iluminado.',
            defaultQuestion: 'Como o amor cresce ainda mais quando a gente descobre que cabe todo mundo no mesmo abraço?',
            challengeAct: 'viu os carinhos serem divididos com outro bichinho na clareira e sentiu um aperto cinzento no peito, como se o seu cantinho estivesse ficando pequeno.',
            breathCue: 'puxou o ar enchendo o peito até sentir que o coração é uma casa gigante sem portas trancadas, soltando o ar com um sorriso sereno.'
        },
        perfeccionismo: {
            label: '8. Perfeccionismo & Medo de Errar (O rascunho de asas)',
            defaultMetaphor: 'A borboleta que começou com asas pequeninas e dobradas: nenhuma flor no jardim pergunta se uma pétala entortou no vento, porque a beleza está na vida dançando.',
            defaultQuestion: 'O que o seu coração sentiu de bom quando você se deu conta de que tentar já é uma vitória linda?',
            challengeAct: 'apagou o desenho de terra três vezes seguidas porque uma linha não ficou reta como queria, com vontade de rasgar a folha e não brincar mais.',
            breathCue: 'soltou as mãos bem moles ao lado do corpo, respirou fundo deixando a perfeição ir embora e acolheu o desenho com ternura.'
        },
        hiperatividade_sono: {
            label: '9. Desaceleração & Energia no Fim do Dia (O motorzinho do vagalume)',
            defaultMetaphor: 'O vagalume que correu o dia todo acendendo e apagando sua luzinha dourada, mas que para conseguir brilhar amanhã precisa pousar suave na folha de orvalho e apagar o motor.',
            defaultQuestion: 'Se o seu corpinho fosse um barquinho chegando na beira da praia, onde ele mais gosta de encostar para relaxar?',
            challengeAct: 'sentia as perninhas e os pensamentos pulando sem parar de um galho para o outro, como se a noite fosse dia e o descanso não pudesse chegar.',
            breathCue: 'deitou a cabeça no travesseiro, inspirou contando os pezinhos relaxando… soltou o ar sentindo a gravidade puxar o corpo num abraço fofo.'
        },
        tristeza_acolhida: {
            label: '10. Tristeza & Saudade Suave (A nuvenzinha de chuva boa)',
            defaultMetaphor: 'A nuvenzinha cinza que chora gotas mansas sobre a terra: depois que a chuva passa devagar, a terra fica perfumada e brotam sementinhas de alegria nova.',
            defaultQuestion: 'Você sabe que não tem problema nenhum ficar quietinho e com vontade de chorar um pouco no colinho seguro?',
            challengeAct: 'perdeu uma folhinha dourada especial trazida pelo vento e sentiu uma vontade quieta de não falar com ninguém, com o peito nublado de chuva.',
            breathCue: 'deixou um suspiro quentinho sair devagarzinho, recebendo um afago nas costas e sentindo a dorzinha virar carinho guardado.'
        },
        adaptacao_escola: {
            label: '11. Adaptação & Pertencimento (O voo e a volta para o ninho)',
            defaultMetaphor: 'O passarinho que sai do ninho para explorar galhos novos: ele voa pelo céu azul, faz amigos passarinhos e quando a tarde cai, o ninho acolhedor continua exatamente no mesmo lugar.',
            defaultQuestion: 'Qual foi uma brincadeira ou descoberta diferente que você viu hoje enquanto esteve fora do ninho?',
            challengeAct: 'ficou na porta da nova escolinha da floresta vendo todos os animais diferentes e sentiu vontade de correr de volta para os braços protetores da manhã.',
            breathCue: 'respirou fundo sentindo a coragem nas patinhas, tocou o coração para lembrar que o ninho espera por ele ao entardecer, e deu dois passos firmes.'
        },
        generosidade_desapego: {
            label: '12. Apego & Partilha de Brinquedos (O riacho que corre)',
            defaultMetaphor: 'O riacho transparente que deixa a água correr: a água fica sempre doce e pura porque viaja livre, enquanto poça parada e fechada fica turva.',
            defaultQuestion: 'Como é gostoso ver a alegria no rostinho de um amigo quando a gente empresta algo com amor?',
            challengeAct: 'segurou bem forte o barquinho de casca de noz quando outro bichinho se aproximou para ver, com medo de perder seu brinquedo favorito.',
            breathCue: 'olhou nos olhos gentis do amiguinho, respirou fundo sentindo paz e estendeu a mãozinha aberta com um gesto dócil.'
        }
    };

    const STORY_SCENARIOS = {
        cerrado: {
            label: 'Cerrado & Animais Brasileiros',
            opening: 'Quando o sol alaranjado se escondeu atrás das chapadas silenciosas do Cerrado, o vento morno passou penteando o capim-dourado e espalhando perfume de flor de pequi.',
            guide: 'um Lobo-Guará de passos macios e olhar muito calmo, amigo de uma corujinha-buraqueira sonolenta',
            closing: 'Nas veredas cristalinas, os buritis balançavam devagarinho, o Lobo-Guará se enroscou na relva macia e todo o Cerrado respirou num silêncio doce e profundo.'
        },
        pantanal: {
            label: 'Pantanal & Floresta das Águas Calmas',
            opening: 'À beira de uma baía espelhada do Pantanal onde vitórias-régias flutuavam como berços verdes gigantes, pequenas gotas de orvalho começavam a brilhar sob o luar prateado.',
            guide: 'uma Lontra gentil de pelo aveludado e um tuiuiú sábio de bico longo que sabia o momento exato de fechar as asas e dormir',
            closing: 'A água morna continuou cantando baixinho entre os camalotes, embalando cada peixinho e cada garça num sono sereno até o amanhecer.'
        },
        mata_atlantica: {
            label: 'Mata Atlântica & Mico-Leão Dourado',
            opening: 'Entre bromélias orvalhadas e orquídeas perfumadas nas encostas da Serra do Mar, os vaga-lumes acendiam pequenas lanternas douradas enquanto a brisa da tardinha trazia frescor de terra úmida.',
            guide: 'um pequeno Mico-Leão Dourado de pelo macio e uma preguiçinha de três dedos que conhecia a arte de não ter pressa nenhuma',
            closing: 'As folhas compridas das samambaias formaram um teto verde protetor, guardando o sono de todos os bichinhos com ternura e abrigo absoluto.'
        },
        amazonia: {
            label: 'Floresta Amazônica & Rio Manso',
            opening: 'Debaixo das copas majestosas de sumaúmas milenares, onde o grande rio corria como um espelho de prata escura, o canto de uma juriti sonolenta ecoava mansinho pelas margens.',
            guide: 'um Boto-Rosa brincalhão que agora descansava na água rasa e um Bicho-Preguiça sereno com sorriso acolhedor',
            closing: 'O murmúrio das águas profundas e o aroma gostoso de castanheira embalaram a clareira inteira num repouso seguro e tranquilo.'
        },
        caatinga: {
            label: 'Caatinga Serenada & Tatu-Bola Paciente',
            opening: 'Ao cair da noite no sertão, quando o calor forte do dia deu lugar a uma brisa deliciosa e fresca, os mandacarus abriram suas flores brancas sob uma abóbada de estrelas brilhantes.',
            guide: 'um Tatu-Bola de passos cuidadosos que sabia como se encolher feito bolinha para descansar em segurança total',
            closing: 'O luar iluminou as pedras acolhedoras da serra, e o silêncio manso do sertão envolveu cada toca num calorzinho de paz e abrigo.'
        },
        estrelas: {
            label: 'Viagem pelas Estrelas & Cruzeiro do Sul',
            opening: 'Lá no alto, onde as nuvens parecem travesseiros de algodão morno, um barquinho de madeira encantada deslizava silenciosamente pelo céu azul-profundo.',
            guide: 'a Estrela-Guia do Cruzeiro do Sul e uma pequena Lua crescente de sorriso acolhedor',
            closing: 'O barquinho ancorou numa nuvem macia e silenciosa, coberto por um lençol de poeira estelar morna que convidava os olhos a pesarem devagar.'
        }
    };

    let savedStories = [];
    let currentComposedStory = { title: '', text: '', question: '', theme: '', scenario: '', source: 'Modular Offline' };
    let amberFontSizeRem = 1.25;

    // =========================================================================
    // SINTETIZADOR ACÚSTICO WEB AUDIO API (RELAXAMENTO PRÉ-SONO 100% OFFLINE)
    // =========================================================================
    let audioCtx = null;
    let soundSourceNode = null;
    let soundGainNode = null;
    let isRelaxAudioPlaying = false;

    function getOrCreateAudioContext() {
        if (!audioCtx) {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            audioCtx = new AudioContextClass();
        }
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        return audioCtx;
    }

    function startRelaxationAudio(mode = 'brown') {
        const ctx = getOrCreateAudioContext();
        stopRelaxationAudio();

        const bufferSize = ctx.sampleRate * 2;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);

        if (mode === 'brown') {
            // Ruído Marrom Profundo (Brown Noise com filtro integrador)
            let lastOut = 0.0;
            for (let i = 0; i < bufferSize; i++) {
                const white = Math.random() * 2 - 1;
                output[i] = (lastOut + (0.02 * white)) / 1.02;
                lastOut = output[i];
                output[i] *= 3.5;
            }
        } else if (mode === 'rain') {
            // Chuva Mansa na Mata (Ruído Rosa com modulação estocástica)
            let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
            for (let i = 0; i < bufferSize; i++) {
                const white = Math.random() * 2 - 1;
                b0 = 0.99886 * b0 + white * 0.0555179;
                b1 = 0.99332 * b1 + white * 0.0750759;
                b2 = 0.96900 * b2 + white * 0.1538520;
                b3 = 0.86650 * b3 + white * 0.3104856;
                b4 = 0.55000 * b4 + white * 0.5329522;
                b5 = -0.7616 * b5 - white * 0.0168980;
                output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
                b6 = white * 0.115926;
            }
        } else {
            // Ondas Suaves da Noite (modulação senoidal lenta de baixa frequência)
            let lastOut = 0.0;
            for (let i = 0; i < bufferSize; i++) {
                const white = Math.random() * 2 - 1;
                output[i] = (lastOut + (0.02 * white)) / 1.02;
                lastOut = output[i];
                const waveMod = Math.sin((i / bufferSize) * Math.PI * 4) * 0.35 + 0.65;
                output[i] *= waveMod * 3.0;
            }
        }

        const source = ctx.createBufferSource();
        source.buffer = noiseBuffer;
        source.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = mode === 'brown' ? 320 : (mode === 'rain' ? 800 : 420);

        soundGainNode = ctx.createGain();
        const volSlider = document.getElementById('audio-volume-slider');
        const volVal = volSlider ? parseInt(volSlider.value, 10) / 100 : 0.3;
        soundGainNode.gain.setValueAtTime(volVal * 0.22, ctx.currentTime);

        source.connect(filter);
        filter.connect(soundGainNode);
        soundGainNode.connect(ctx.destination);

        source.start();
        soundSourceNode = source;
        isRelaxAudioPlaying = true;
        updateAudioControlsUI(true);
    }

    function stopRelaxationAudio() {
        if (soundSourceNode) {
            try { soundSourceNode.stop(); soundSourceNode.disconnect(); } catch (_) {}
            soundSourceNode = null;
        }
        isRelaxAudioPlaying = false;
        updateAudioControlsUI(false);
    }

    function setRelaxationVolume(valPercent) {
        if (!soundGainNode || !audioCtx) return;
        const norm = Math.max(0, Math.min(1, valPercent / 100));
        soundGainNode.gain.setValueAtTime(norm * 0.22, audioCtx.currentTime);
    }

    function updateAudioControlsUI(playing) {
        const icon = document.getElementById('audio-play-icon');
        const label = document.getElementById('audio-play-label');
        if (icon) icon.textContent = playing ? '■' : '▶';
        if (label) label.textContent = playing ? 'Pausar Som' : 'Áudio Relaxante';
    }

    // =========================================================================
    // PALETAS TÉRMICAS LOW-BLUE-LIGHT DO LEITOR NOTURNO
    // =========================================================================
    const AMBER_PALETTES = {
        amber: {
            bg: '#110b06',
            text: '#f5d5a3',
            title: '#fbdca8',
            boxBg: '#1b1209',
            boxBorder: 'rgba(146, 64, 14, 0.4)'
        },
        red: {
            bg: '#0c0402',
            text: '#fca5a5',
            title: '#f87171',
            boxBg: '#180806',
            boxBorder: 'rgba(185, 28, 28, 0.4)'
        },
        sage: {
            bg: '#07100b',
            text: '#bbf7d0',
            title: '#86efac',
            boxBg: '#0c1a11',
            boxBorder: 'rgba(5, 150, 105, 0.4)'
        },
        dark: {
            bg: '#020617',
            text: '#cbd5e1',
            title: '#f1f5f9',
            boxBg: '#0f172a',
            boxBorder: 'rgba(51, 65, 85, 0.6)'
        }
    };

    function applyAmberThermalPalette(themeKey) {
        const pal = AMBER_PALETTES[themeKey] || AMBER_PALETTES.amber;
        const reader = document.getElementById('amber-night-reader');
        const title = document.getElementById('amber-reader-title');
        const body = document.getElementById('amber-reader-body');
        const qBox = document.getElementById('amber-reader-question-box');
        const qText = document.getElementById('amber-reader-question');

        if (reader) reader.style.backgroundColor = pal.bg;
        if (title) title.style.color = pal.title;
        if (body) body.style.color = pal.text;
        if (qBox) {
            qBox.style.backgroundColor = pal.boxBg;
            qBox.style.borderColor = pal.boxBorder;
        }
        if (qText) qText.style.color = pal.title;
    }

    function loadStories() {
        const C = global.VaultCore;
        const arr = C.store.get(C.STORAGE_KEYS.CONTOS, []);
        savedStories = Array.isArray(arr) ? arr : [];
    }

    function saveStories() {
        const C = global.VaultCore;
        C.store.set(C.STORAGE_KEYS.CONTOS, savedStories);
    }

    function composeModularStory(params) {
        const th = STORY_THEMES[params.themeKey] || STORY_THEMES.frustracao;
        const sc = STORY_SCENARIOS[params.scenarioKey] || STORY_SCENARIOS.cerrado;
        const protagonist = params.childName ? params.childName : 'pequeno(a) viajante';
        const ageNum = Number(params.childAge) || 5;

        const paceNote = ageNum <= 4
            ? 'Cada palavra soava redonda, curtinha e mansa como um balanço devagar.'
            : 'O silêncio gostoso da noite deixava cada pensamento desacelerar sem nenhuma pressa.';

        const title = `${params.childName ? params.childName + ' e ' : 'O Segredo d'}o Descanso em ${sc.label.split('&')[0].trim()}`;

        const act1 = `${sc.opening} ${paceNote} Ali caminhava ${protagonist}, sentindo a grama macia sob os pés e observando as primeiras luzes suaves do entardecer.`;
        const act2 = `Mais cedo naquele dia, ${protagonist} ${th.challengeAct}`;
        const act3 = `Foi então que se aproximou ${sc.guide}. Com voz baixinha e acolhedora, mostrou um segredo da natureza: "${params.metaphor}". Juntos, praticaram a pausa mágica: ${protagonist} ${th.breathCue} Pouco a pouco, os ombros soltaram todo o peso e o coração encontrou um ritmo quentinho e seguro.`;
        const act4 = `${sc.closing} Agora, com as pálpebras ficando pesadas, calmas e protegidas, só restava o aconchego do travesseiro e a certeza de que amanhã será um dia gentil.`;

        const fullText = `${act1}\n\n${act2}\n\n${act3}\n\n${act4}`;

        return {
            title,
            text: fullText,
            question: params.question,
            theme: th.label,
            scenario: sc.label,
            source: 'Motor Modular Offline'
        };
    }

    function buildStructuredGeminiPrompt(params) {
        const th = STORY_THEMES[params.themeKey] || STORY_THEMES.frustracao;
        const sc = STORY_SCENARIOS[params.scenarioKey] || STORY_SCENARIOS.cerrado;
        const who = params.childName ? `Protagonista/Referência: ${params.childName} (${params.childAge} anos)` : `Criança de ${params.childAge} anos`;

        return [
            'Atue como um escritor de literatura infantil terapêutica e neuropsicólogo do desenvolvimento infantil.',
            `Escreva um CONTO NOTURNO DE INDUÇÃO AO SONO E REGULAÇÃO EMOCIONAL para ${who}.`,
            '',
            'PARÂMETROS CLÍNICOS E NARRATIVOS:',
            `- Tema Emocional do Dia: ${th.label}`,
            `- Cenário / Arquétipo: ${sc.label}`,
            `- Metáfora Comportamental Central: ${params.metaphor}`,
            `- Pergunta Final de Conexão Afetiva (sussurrada antes de dormir): "${params.question}"`,
            '',
            'ESTRUTURA OBRIGATÓRIA EM 4 ATOS FLUIDOS (sem subtítulos técnicos no texto):',
            '1. Ambientação sensorial serena, cores quentes de entardecer/noite, redução gradual de estímulos.',
            '2. Breve desafio emocional acolhido sem julgamento nem moralismo.',
            '3. Encontro com a metáfora viva e uma microprática respiratória lúdica embutida na cena.',
            '4. Desfecho hipnótico suave (ritmo lento, relaxamento muscular progressivo sutil) encerrando com a pergunta reflexiva final.',
            '',
            'Tom: poético, brasileiro, seguro, afetuoso, adequado para leitura em voz baixa na hora de dormir (350 a 500 palavras).'
        ].join('\n');
    }

    async function generateWithGeminiLocal() {
        const C = global.VaultCore;
        const keyInput = document.getElementById('ct-gemini-key');
        const apiKey = (keyInput ? keyInput.value : '').trim();

        if (!apiKey) {
            C.toast('Insira sua Gemini API Key local (salva apenas neste navegador) para usar a geração IA.', 'warning', 4200);
            return;
        }

        C.store.updateProfile({ geminiApiKey: apiKey });
        const params = collectStoryParams();
        const prompt = buildStructuredGeminiPrompt(params);
        const btn = document.getElementById('btn-ct-gemini-run');
        const origHtml = btn.innerHTML;

        try {
            btn.disabled = true;
            btn.innerHTML = `<i data-lucide="loader-2" class="w-4 h-4 animate-spin"></i><span>Tecendo conto inédito...</span>`;
            C.refreshIcons(btn);

            const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
            const resp = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{ role: 'user', parts: [{ text: prompt }] }],
                    generationConfig: {
                        temperature: 0.78,
                        maxOutputTokens: 1400
                    }
                })
            });

            if (!resp.ok) {
                const errData = await resp.json().catch(() => ({}));
                throw new Error((errData.error && errData.error.message) || `HTTP ${resp.status}`);
            }

            const data = await resp.json();
            const generatedText = (
                data.candidates &&
                data.candidates[0] &&
                data.candidates[0].content &&
                data.candidates[0].content.parts &&
                data.candidates[0].content.parts.map((p) => p.text || '').join('\n')
            ) || '';

            if (!generatedText.trim()) {
                throw new Error('Resposta vazia da API Gemini.');
            }

            const sc = STORY_SCENARIOS[params.scenarioKey] || STORY_SCENARIOS.cerrado;
            const th = STORY_THEMES[params.themeKey] || STORY_THEMES.frustracao;

            currentComposedStory = {
                title: `Conto Inédito — ${sc.label}`,
                text: generatedText.trim(),
                question: params.question,
                theme: th.label,
                scenario: sc.label,
                source: 'Gemini 2.5 Flash (Client-Side)'
            };

            renderStoryOutput();
            C.toast('Conto inédito gerado via Gemini 2.5 Flash!', 'success');
        } catch (err) {
            C.toast('Erro na chamada Gemini API: ' + err.message, 'error', 5000);
        } finally {
            btn.disabled = false;
            btn.innerHTML = origHtml;
            C.refreshIcons(btn);
        }
    }

    function collectStoryParams() {
        return {
            childName: document.getElementById('ct-child-name').value.trim(),
            childAge: Number(document.getElementById('ct-child-age').value) || 5,
            themeKey: document.getElementById('ct-theme').value,
            scenarioKey: document.getElementById('ct-scenario').value,
            metaphor: document.getElementById('ct-metaphor').value.trim(),
            question: document.getElementById('ct-question').value.trim()
        };
    }

    function updateModularAndPrompt() {
        const params = collectStoryParams();
        currentComposedStory = composeModularStory(params);
        const promptArea = document.getElementById('ct-prompt-output');
        if (promptArea) {
            promptArea.value = buildStructuredGeminiPrompt(params);
        }
        renderStoryOutput();
    }

    function renderStoryOutput() {
        const C = global.VaultCore;
        const titleEl = document.getElementById('ct-story-title');
        const badgeEl = document.getElementById('ct-story-source-badge');
        const bodyEl = document.getElementById('ct-story-body');
        const qEl = document.getElementById('ct-story-question');

        if (!titleEl || !bodyEl) return;
        titleEl.textContent = currentComposedStory.title;
        badgeEl.textContent = currentComposedStory.source;

        const paragraphs = currentComposedStory.text
            .split(/\n\s*\n/)
            .map((p) => p.trim())
            .filter(Boolean);

        bodyEl.innerHTML = paragraphs
            .map((p) => `<p class="leading-relaxed text-amber-100/90 text-sm sm:text-base">${C.esc(p)}</p>`)
            .join('');

        qEl.textContent = currentComposedStory.question;
    }

    function openAmberNightReader(storyObj) {
        const overlay = document.getElementById('amber-night-reader');
        if (!overlay) return;
        const C = global.VaultCore;
        const target = storyObj || currentComposedStory;

        document.getElementById('amber-reader-title').textContent = target.title;
        const body = document.getElementById('amber-reader-body');
        body.style.fontSize = `${amberFontSizeRem}rem`;
        body.innerHTML = target.text
            .split(/\n\s*\n/)
            .filter(Boolean)
            .map((p) => `<p class="mb-5 leading-[1.85]">${C.esc(p.trim())}</p>`)
            .join('');

        document.getElementById('amber-reader-question').textContent = target.question || '';
        overlay.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    function closeAmberNightReader() {
        const overlay = document.getElementById('amber-night-reader');
        if (overlay) overlay.classList.add('hidden');
        document.body.style.overflow = '';
        stopRelaxationAudio();
    }

    function renderSavedStoriesLibrary() {
        const listEl = document.getElementById('ct-library-list');
        const cntEl = document.getElementById('ct-library-count');
        if (!listEl || !cntEl) return;
        const C = global.VaultCore;

        cntEl.textContent = `${savedStories.length} conto${savedStories.length === 1 ? '' : 's'} salvo${savedStories.length === 1 ? '' : 's'}`;
        if (savedStories.length === 0) {
            listEl.innerHTML = `<p class="text-xs text-slate-500 italic py-2">Sua biblioteca local está vazia. Clique em "Favoritar na Biblioteca" para guardar contos especiais.</p>`;
            return;
        }

        listEl.innerHTML = savedStories.map((st) => `
            <div class="bg-[#090d16] border border-slate-800 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div class="min-w-0">
                    <div class="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                        <span class="text-amber-300">${C.formatDateBR(st.date)}</span>
                        <span class="px-2 py-0.5 rounded bg-slate-800 text-slate-300">${C.esc(st.theme)}</span>
                        <span class="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300">${C.esc(st.source)}</span>
                    </div>
                    <h4 class="text-sm font-bold text-amber-100 mt-1 truncate">${C.esc(st.title)}</h4>
                    <p class="text-xs text-slate-400 truncate mt-0.5">${C.esc(st.text.slice(0, 110))}…</p>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                    <button type="button" data-lib-read="${C.esc(st.id)}" class="min-h-[38px] px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-xs font-semibold">
                        Modo Âmbar
                    </button>
                    <button type="button" data-lib-del="${C.esc(st.id)}" class="min-h-[38px] px-2.5 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs">
                        Excluir
                    </button>
                </div>
            </div>
        `).join('');

        listEl.querySelectorAll('[data-lib-read]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const found = savedStories.find((s) => s.id === btn.getAttribute('data-lib-read'));
                if (found) {
                    currentComposedStory = found;
                    renderStoryOutput();
                    openAmberNightReader(found);
                }
            });
        });

        listEl.querySelectorAll('[data-lib-del]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-lib-del');
                savedStories = savedStories.filter((s) => s.id !== id);
                saveStories();
                renderSavedStoriesLibrary();
            });
        });
    }

    function mountContosShell() {
        const panel = document.getElementById('tab-panel-contos');
        if (!panel) return;
        const C = global.VaultCore;
        const prof = C.store.getProfile();
        const initTheme = STORY_THEMES.frustracao;

        panel.innerHTML = `
            <div class="space-y-5 pb-20">
                <div class="bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
                    <div>
                        <div class="flex items-center gap-2">
                            <span class="px-2 py-0.5 text-[11px] font-mono uppercase tracking-wider rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">Co-Regulação Afetiva & Sono</span>
                            <span class="text-xs font-mono text-slate-400">4 Atos + Leitor Âmbar Low-Blue-Light</span>
                        </div>
                        <h2 class="text-lg sm:text-xl font-bold text-slate-100 mt-1">Gerador Estruturado de Cenas Terapêuticas & Contos Noturnos</h2>
                    </div>
                    <button type="button" id="btn-ct-open-amber" class="min-h-[44px] px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm flex items-center gap-2 transition">
                        <i data-lucide="moon-star" class="w-4 h-4"></i>
                        <span>Tela Cheia de Leitura Noturna Âmbar</span>
                    </button>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    <!-- Parâmetros Narrativos -->
                    <div class="lg:col-span-5 bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 space-y-3">
                        <h3 class="text-sm font-bold font-mono uppercase tracking-wider text-amber-300">Parâmetros da Cena Noturna</h3>

                        <div class="grid grid-cols-3 gap-2">
                            <div class="col-span-2">
                                <label class="block text-xs font-mono text-slate-400 mb-1">Nome / Apelido Opcional (Local)</label>
                                <input type="text" id="ct-child-name" value="${C.esc(prof.childLabel || '')}"
                                    placeholder="Pequeno(a) Explorador(a)"
                                    class="w-full min-h-[42px] px-3 py-2 rounded-lg bg-[#090d16] border border-slate-700 text-xs sm:text-sm text-amber-100">
                            </div>
                            <div>
                                <label class="block text-xs font-mono text-slate-400 mb-1">Idade</label>
                                <input type="number" id="ct-child-age" min="2" max="12" value="${Number(prof.childAge) || 5}"
                                    class="w-full min-h-[42px] px-3 py-2 rounded-lg bg-[#090d16] border border-slate-700 font-mono text-sm text-slate-100">
                            </div>
                        </div>

                        <div>
                            <label class="block text-xs font-mono text-slate-400 mb-1">Tema Emocional do Dia</label>
                            <select id="ct-theme" class="w-full min-h-[42px] px-3 py-2 rounded-lg bg-[#090d16] border border-slate-700 text-xs sm:text-sm text-slate-100">
                                ${Object.entries(STORY_THEMES).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join('')}
                            </select>
                        </div>

                        <div>
                            <label class="block text-xs font-mono text-slate-400 mb-1">Arquétipo / Cenário</label>
                            <select id="ct-scenario" class="w-full min-h-[42px] px-3 py-2 rounded-lg bg-[#090d16] border border-slate-700 text-xs sm:text-sm text-slate-100">
                                ${Object.entries(STORY_SCENARIOS).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join('')}
                            </select>
                        </div>

                        <div>
                            <label class="block text-xs font-mono text-slate-400 mb-1">Metáfora Comportamental Desejada</label>
                            <textarea id="ct-metaphor" rows="3"
                                class="w-full p-2.5 rounded-lg bg-[#090d16] border border-slate-700 text-xs text-slate-200">${C.esc(initTheme.defaultMetaphor)}</textarea>
                        </div>

                        <div>
                            <label class="block text-xs font-mono text-slate-400 mb-1">Pergunta Reflexiva Suave para Dormir</label>
                            <textarea id="ct-question" rows="2"
                                class="w-full p-2.5 rounded-lg bg-[#090d16] border border-slate-700 text-xs text-amber-200">${C.esc(initTheme.defaultQuestion)}</textarea>
                        </div>

                        <button type="button" id="btn-ct-recompose" class="w-full min-h-[44px] px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-100 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2">
                            <i data-lucide="sparkles" class="w-4 h-4 text-amber-400"></i>
                            <span>Atualizar Conto Modular & Prompt</span>
                        </button>
                    </div>

                    <!-- Saída Dupla: Conto Base 4 Atos + Prompt / Gemini API Local -->
                    <div class="lg:col-span-7 space-y-4">
                        <!-- Saída 1: Conto Completo Pronto para Leitura -->
                        <div class="bg-[#14100c] border border-amber-500/30 rounded-xl p-5 space-y-4 shadow-xl">
                            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-amber-500/20 pb-3">
                                <div>
                                    <span id="ct-story-source-badge" class="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/15 text-amber-300 border border-amber-500/30">Motor Modular Offline</span>
                                    <h3 id="ct-story-title" class="text-base sm:text-lg font-bold text-amber-200 mt-1"></h3>
                                </div>
                                <div class="flex items-center gap-2">
                                    <button type="button" id="btn-ct-save-fav" class="min-h-[38px] px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-xs font-semibold flex items-center gap-1.5">
                                        <i data-lucide="bookmark-plus" class="w-3.5 h-3.5"></i>
                                        <span>Favoritar na Biblioteca</span>
                                    </button>
                                </div>
                            </div>

                            <div id="ct-story-body" class="space-y-3 font-serif"></div>

                            <div class="bg-amber-950/30 border border-amber-500/30 rounded-xl p-3.5">
                                <span class="text-[11px] font-mono uppercase tracking-wider text-amber-400 block mb-1">Pergunta Sussurrada de Conexão Final</span>
                                <p id="ct-story-question" class="text-sm italic text-amber-100"></p>
                            </div>
                        </div>

                        <!-- Saída 2: Prompt Estruturado + Integração Opcional Gemini API Client-Side -->
                        <div class="bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 space-y-3">
                            <div class="flex flex-wrap items-center justify-between gap-2">
                                <h3 class="text-xs sm:text-sm font-bold font-mono uppercase tracking-wider text-cyan-300">Prompt Clínico-Literário & Geração Gemini API Opcional</h3>
                                <button type="button" id="btn-ct-copy-prompt" class="min-h-[36px] px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-cyan-300 flex items-center gap-1.5">
                                    <i data-lucide="copy" class="w-3.5 h-3.5"></i>
                                    <span>Copiar Prompt</span>
                                </button>
                            </div>

                            <textarea id="ct-prompt-output" rows="4" readonly
                                class="w-full p-2.5 rounded-lg bg-[#090d16] border border-slate-800 font-mono text-[11px] text-slate-300"></textarea>

                            <div class="grid grid-cols-1 sm:grid-cols-12 gap-2 pt-1">
                                <div class="sm:col-span-7">
                                    <input type="password" id="ct-gemini-key" value="${C.esc(prof.geminiApiKey || '')}"
                                        autocomplete="off"
                                        placeholder="Gemini API Key opcional (salva só no LocalStorage)..."
                                        class="w-full min-h-[42px] px-3 py-2 rounded-lg bg-[#090d16] border border-slate-700 font-mono text-xs text-slate-200">
                                </div>
                                <div class="sm:col-span-5 flex gap-2">
                                    <button type="button" id="btn-ct-gemini-run" class="flex-1 min-h-[42px] px-3 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition">
                                        <i data-lucide="wand-2" class="w-4 h-4"></i>
                                        <span>Gerar via Gemini 2.5</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Biblioteca Local de Contos Favoritos -->
                <div class="bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 space-y-3">
                    <div class="flex items-center justify-between">
                        <h3 class="text-sm font-bold font-mono uppercase tracking-wider text-slate-200">Biblioteca Local de Contos Favoritos</h3>
                        <span id="ct-library-count" class="text-xs font-mono text-slate-400">0 contos salvos</span>
                    </div>
                    <div id="ct-library-list" class="space-y-2"></div>
                </div>
            </div>
        `;

        bindContosEvents();
        updateModularAndPrompt();
        renderSavedStoriesLibrary();
    }

    function bindContosEvents() {
        const C = global.VaultCore;

        document.getElementById('ct-child-name').addEventListener('input', (e) => {
            const val = e.target.value;
            C.store.updateProfile({ childLabel: val });
            const dfIn = document.getElementById('df-profile-label');
            if (dfIn && document.activeElement !== dfIn) {
                dfIn.value = val;
                const titleEl = document.getElementById('df-dynamic-child-title');
                if (titleEl) titleEl.textContent = getNeutralChildRef();
            }
            updateModularAndPrompt();
        });

        document.getElementById('ct-child-age').addEventListener('change', (e) => {
            C.store.updateProfile({ childAge: Number(e.target.value) || 5 });
            updateModularAndPrompt();
        });

        document.getElementById('ct-theme').addEventListener('change', (e) => {
            const th = STORY_THEMES[e.target.value];
            if (th) {
                document.getElementById('ct-metaphor').value = th.defaultMetaphor;
                document.getElementById('ct-question').value = th.defaultQuestion;
            }
            updateModularAndPrompt();
        });

        document.getElementById('ct-scenario').addEventListener('change', updateModularAndPrompt);
        document.getElementById('ct-metaphor').addEventListener('input', updateModularAndPrompt);
        document.getElementById('ct-question').addEventListener('input', updateModularAndPrompt);
        document.getElementById('btn-ct-recompose').addEventListener('click', updateModularAndPrompt);

        document.getElementById('btn-ct-copy-prompt').addEventListener('click', () => {
            const txt = document.getElementById('ct-prompt-output').value;
            navigator.clipboard.writeText(txt).then(() => {
                C.toast('Prompt estruturado copiado para a área de transferência.', 'success');
            });
        });

        document.getElementById('btn-ct-gemini-run').addEventListener('click', generateWithGeminiLocal);

        document.getElementById('btn-ct-save-fav').addEventListener('click', () => {
            const entry = {
                id: 'CT-' + Date.now(),
                date: C.todayISO(),
                ...currentComposedStory
            };
            savedStories.unshift(entry);
            saveStories();
            renderSavedStoriesLibrary();
            C.toast('Conto salvo na Biblioteca Local!', 'success');
        });

        document.getElementById('btn-ct-open-amber').addEventListener('click', () => openAmberNightReader(currentComposedStory));

        // Controles do Overlay de Leitura Noturna Âmbar
        const btnCloseAmber = document.getElementById('btn-amber-close');
        const btnFontUp = document.getElementById('btn-amber-font-up');
        const btnFontDown = document.getElementById('btn-amber-font-down');

        if (btnCloseAmber) btnCloseAmber.addEventListener('click', closeAmberNightReader);
        if (btnFontUp) {
            btnFontUp.addEventListener('click', () => {
                amberFontSizeRem = Math.min(2.0, amberFontSizeRem + 0.15);
                document.getElementById('amber-reader-body').style.fontSize = `${amberFontSizeRem}rem`;
            });
        }
        if (btnFontDown) {
            btnFontDown.addEventListener('click', () => {
                amberFontSizeRem = Math.max(0.95, amberFontSizeRem - 0.15);
                document.getElementById('amber-reader-body').style.fontSize = `${amberFontSizeRem}rem`;
            });
        }

        // Paletas Térmicas Low-Blue-Light
        document.querySelectorAll('[data-amber-theme]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const themeKey = btn.getAttribute('data-amber-theme');
                applyAmberThermalPalette(themeKey);
            });
        });

        // Áudio Relaxante Pré-Sono Web Audio
        const btnAudioToggle = document.getElementById('btn-audio-toggle');
        const audioModeSelect = document.getElementById('audio-mode-select');
        const audioVolSlider = document.getElementById('audio-volume-slider');

        if (btnAudioToggle) {
            btnAudioToggle.addEventListener('click', () => {
                if (isRelaxAudioPlaying) {
                    stopRelaxationAudio();
                } else {
                    const mode = audioModeSelect ? audioModeSelect.value : 'brown';
                    startRelaxationAudio(mode);
                }
            });
        }

        if (audioModeSelect) {
            audioModeSelect.addEventListener('change', () => {
                if (isRelaxAudioPlaying) {
                    startRelaxationAudio(audioModeSelect.value);
                }
            });
        }

        if (audioVolSlider) {
            audioVolSlider.addEventListener('input', (e) => {
                setRelaxationVolume(parseInt(e.target.value, 10));
            });
        }
    }

    function init() {
        loadDesfusaoHistory();
        mountDesfusaoShell();
        if (!global.VaultTabContos) {
            loadStories();
            mountContosShell();
        }

        window.addEventListener('vault:restored', () => {
            loadDesfusaoHistory();
            mountDesfusaoShell();
            if (!global.VaultTabContos) {
                loadStories();
                mountContosShell();
            }
            global.VaultCore.refreshIcons();
        });
    }

    global.VaultTabDesfusaoContos = { init };
    global.VaultTabDesfusao = { init: () => { loadDesfusaoHistory(); mountDesfusaoShell(); } };
})(window);
