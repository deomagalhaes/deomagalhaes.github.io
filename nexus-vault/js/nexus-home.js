/**
 * NEXUS VAULT — Obsidian & Ouro Editorial Home Bento Dashboard & Shell UX
 * Controla: Bento Grid Briefing (Home), Sidebar Lateral Retrátil, Drawer Mobile e Breadcrumb.
 */
(function (global) {
    'use strict';

    const TAB_META = {
        home: { group: 'Início', title: 'Briefing Executivo' },
        psicometria: { group: 'Clínica', title: 'Estação Psicométrica' },
        agenda: { group: 'Clínica', title: 'Sessões & Faturamento' },
        bonsai: { group: 'Vida Pessoal', title: 'Acervo Bonsai' },
        viola: { group: 'Vida Pessoal', title: 'Viola Cebolão & Violão' },
        desfusao: { group: 'Vida Pessoal', title: 'Desfusão & Decisão 24h' },
        contos: { group: 'Vida Pessoal', title: 'Contos Noturnos' },
        independencia: { group: 'Gestão', title: 'Independência Clínica' }
    };

    function getGreeting() {
        const h = new Date().getHours();
        if (h < 12) return 'Bom dia';
        if (h < 18) return 'Boa tarde';
        return 'Boa noite';
    }

    function getFormattedDatePT() {
        const str = new Date().toLocaleDateString('pt-BR', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    function getLiveClock() {
        return new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    }

    function updateTopbarBreadcrumb(tabId) {
        const meta = TAB_META[tabId] || TAB_META.home;
        const grpEl = document.getElementById('vault-active-group');
        const titleEl = document.getElementById('vault-active-title');
        if (grpEl) grpEl.textContent = meta.group;
        if (titleEl) titleEl.textContent = meta.title;
    }

    function collectTelemetry() {
        const VC = global.VaultCore;
        if (!VC) return null;
        const { store, STORAGE_KEYS, addDaysISO, addMonthsISO, daysDiffFromToday } = VC;

        // 1. Psicometria
        const psy = store.get(STORAGE_KEYS.PSICOMETRIA, {}) || {};
        const psyCases = Array.isArray(psy.cases) ? psy.cases : [];
        const activeCase = psyCases.find((c) => c.id === psy.activeCaseId) || psyCases[0] || null;

        // 2. Bonsai
        const bonsaiRaw = store.get(STORAGE_KEYS.BONSAI, {}) || {};
        const plants = Array.isArray(bonsaiRaw) ? bonsaiRaw : (Array.isArray(bonsaiRaw.plants) ? bonsaiRaw.plants : []);
        let fertLate = 0;
        let repotLate = 0;
        plants.forEach((p) => {
            if (p.lastFertilization && p.fertCycleDays) {
                const due = addDaysISO(p.lastFertilization, Number(p.fertCycleDays) || 30);
                if (daysDiffFromToday(due) < 0) fertLate++;
            }
            if (p.lastRepot && p.repotCycleMonths) {
                const dueR = addMonthsISO(p.lastRepot, Number(p.repotCycleMonths) || 24);
                if (daysDiffFromToday(dueR) < 0) repotLate++;
            }
        });

        // 3. Agenda
        const agenda = store.get(STORAGE_KEYS.AGENDA, {}) || {};
        const agendaEvents = Array.isArray(agenda.events) ? agenda.events : [];
        const agendaManual = Array.isArray(agenda.manualSessions) ? agenda.manualSessions : [];
        const patientsCfgCount = agenda.patientsConfig ? Object.keys(agenda.patientsConfig).length : 0;
        const todayStr = VC.todayISO();
        const todayCount = agendaEvents.filter((ev) => {
            const dt = String(ev.start || ev.date || '');
            return dt.startsWith(todayStr);
        }).length + agendaManual.filter((m) => String(m.date || '').startsWith(todayStr)).length;

        // 4. Desfusão
        const desfusao = store.get(STORAGE_KEYS.DESFUSAO, []);
        const desfusaoArr = Array.isArray(desfusao) ? desfusao : (Array.isArray(desfusao.entries) ? desfusao.entries : []);
        const lastDesfusao = desfusaoArr[0] || null;

        // 5. Contos
        const contos = store.get(STORAGE_KEYS.CONTOS, []);
        const savedStories = Array.isArray(contos) ? contos.length : (contos && Array.isArray(contos.savedStories) ? contos.savedStories.length : 0);

        // 6. Independência Clínica
        const ind = store.get(STORAGE_KEYS.INDEPENDENCIA, {}) || {};
        const patrimony = Number(ind.currentPatrimony) || 0;
        const weeklySess = Number(ind.weeklySessions) || 0;

        // 7. Viola
        const viola = store.get(STORAGE_KEYS.VIOLA, {}) || {};
        const violaSessions = Array.isArray(viola.sessions) ? viola.sessions.length : (Array.isArray(viola.practiceLog) ? viola.practiceLog.length : 0);

        // 8. Storage & Backup
        const stats = store.getStorageStats();
        const meta = VC.getMeta();

        return {
            psyCasesCount: psyCases.length,
            activeCaseLabel: activeCase ? (activeCase.code || activeCase.label || 'Protocolo ativo') : 'Nenhum protocolo aberto',
            plantsCount: plants.length,
            fertLate,
            repotLate,
            agendaTotal: agendaEvents.length + agendaManual.length,
            todayCount,
            patientsCfgCount,
            desfusaoCount: desfusaoArr.length,
            lastDesfusaoText: lastDesfusao && (lastDesfusao.decision || lastDesfusao.action)
                ? (lastDesfusao.decision || lastDesfusao.action)
                : 'Nenhuma decisão registrada ainda',
            savedStories,
            patrimony,
            weeklySess,
            violaSessions,
            stats,
            meta
        };
    }

    function renderHomeBento() {
        const panel = document.getElementById('tab-panel-home');
        const VC = global.VaultCore;
        if (!panel || !VC) return;

        const t = collectTelemetry();
        if (!t) return;
        const esc = VC.esc;

        const backupLabel = t.meta.lastBackupAt
            ? `${new Date(t.meta.lastBackupAt).toLocaleString('pt-BR')} (${t.meta.lastBackupSizeKB || t.stats.vaultKB} KB)`
            : 'Nenhum backup exportado neste navegador';
        const autoLockOn = t.meta.autoLockEnabled !== false;
        const bonsaiAlert = t.fertLate + t.repotLate > 0;

        panel.innerHTML = `
            <div class="space-y-6">
                <!-- HERO EDITORIAL HEADER -->
                <div class="obs-card rounded-3xl p-6 sm:p-8 relative overflow-hidden">
                    <div class="absolute top-0 inset-x-12 h-px bg-gradient-to-r from-transparent via-[#d4a359]/50 to-transparent"></div>
                    <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                        <div class="space-y-2">
                            <div class="flex flex-wrap items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.22em] text-[#d4a359]">
                                <span>${esc(getFormattedDatePT())}</span>
                                <span class="text-white/20">•</span>
                                <span id="home-live-clock" class="text-[#e9c98d]">${esc(getLiveClock())}</span>
                            </div>
                            <h1 class="font-editorial text-4xl sm:text-5xl font-semibold text-[#f4f1ea] tracking-tight leading-[1.08]">
                                ${esc(getGreeting())}, <span class="italic text-[#e9c98d]">Deo</span>.
                            </h1>
                            <p class="text-sm text-[#a39e95] max-w-xl leading-relaxed">
                                Seu enclave privado está sincronizado localmente. Selecione um módulo abaixo ou pressione <kbd class="px-1.5 py-0.5 rounded bg-white/[0.05] border border-white/10 font-mono text-[11px] text-[#e9c98d]">Ctrl+K</kbd> para navegar instantaneamente.
                            </p>
                        </div>

                        <div class="flex flex-wrap items-center gap-2.5">
                            <button type="button" data-bento-go="psicometria" data-bento-sub="laudo"
                                class="min-h-[42px] px-4 py-2 rounded-xl obs-btn-gold text-xs flex items-center gap-2">
                                <i data-lucide="file-spreadsheet" class="w-4 h-4"></i>
                                <span>Compositor de Laudo</span>
                            </button>
                            <button type="button" data-bento-go="agenda"
                                class="min-h-[42px] px-4 py-2 rounded-xl obs-btn-ghost text-xs font-medium flex items-center gap-2">
                                <i data-lucide="calendar-check-2" class="w-4 h-4 text-[#8eb4cb]"></i>
                                <span>Abrir Agenda</span>
                            </button>
                            <button type="button" id="home-btn-backup"
                                class="min-h-[42px] px-4 py-2 rounded-xl obs-btn-ghost text-xs font-medium flex items-center gap-2">
                                <i data-lucide="download-cloud" class="w-4 h-4 text-[#d4a359]"></i>
                                <span>Exportar .json</span>
                            </button>
                        </div>
                    </div>
                </div>

                <!-- BENTO ROW 1: CLÍNICA & PATRIMÔNIO (12 COLUNAS) -->
                <div class="grid grid-cols-1 md:grid-cols-12 gap-4">
                    <!-- Agenda & Honorários (5 cols) -->
                    <button type="button" data-bento-go="agenda"
                        class="md:col-span-5 obs-card obs-card-interactive rounded-2xl p-5 text-left flex flex-col justify-between gap-4 group">
                        <div class="flex items-center justify-between w-full">
                            <span class="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#8eb4cb]">
                                <i data-lucide="calendar-check-2" class="w-4 h-4"></i>
                                <span>Sessões &amp; Agenda</span>
                            </span>
                            <span class="px-2 py-0.5 rounded-full text-[10px] font-mono bg-white/[0.04] border border-white/10 text-[#a39e95] group-hover:border-[#d4a359]/40 group-hover:text-[#e9c98d] transition">Alt+7</span>
                        </div>
                        <div class="space-y-1">
                            <div class="flex items-baseline gap-2.5">
                                <span class="font-editorial text-4xl font-semibold text-[#f4f1ea]">${t.todayCount}</span>
                                <span class="text-xs text-[#a39e95]">sessão(ões) hoje</span>
                            </div>
                            <div class="text-xs text-[#a39e95]">
                                <strong class="text-[#f4f1ea]">${t.agendaTotal}</strong> registros totais • <strong class="text-[#f4f1ea]">${t.patientsCfgCount}</strong> pacientes ativos
                            </div>
                        </div>
                        <div class="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-[#a39e95] group-hover:text-[#e9c98d] transition">
                            <span>Gerenciar horários, recibos e PIX</span>
                            <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
                        </div>
                    </button>

                    <!-- Estação Psicométrica (4 cols) -->
                    <button type="button" data-bento-go="psicometria"
                        class="md:col-span-4 obs-card obs-card-interactive rounded-2xl p-5 text-left flex flex-col justify-between gap-4 group">
                        <div class="flex items-center justify-between w-full">
                            <span class="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#e9c98d]">
                                <i data-lucide="brain-circuit" class="w-4 h-4"></i>
                                <span>Psicometria</span>
                            </span>
                            <span class="px-2 py-0.5 rounded-full text-[10px] font-mono bg-white/[0.04] border border-white/10 text-[#a39e95] group-hover:border-[#d4a359]/40 group-hover:text-[#e9c98d] transition">Alt+1</span>
                        </div>
                        <div class="space-y-1">
                            <div class="flex items-baseline gap-2.5">
                                <span class="font-editorial text-4xl font-semibold text-[#f4f1ea]">${t.psyCasesCount}</span>
                                <span class="text-xs text-[#a39e95]">protocolos salvos</span>
                            </div>
                            <div class="text-xs text-[#a39e95] truncate">
                                Ativo: <strong class="text-[#f4f1ea]">${esc(t.activeCaseLabel)}</strong>
                            </div>
                        </div>
                        <div class="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-[#a39e95] group-hover:text-[#e9c98d] transition">
                            <span>WASI • FDT • SRS-2 • BPA-2 • RAVLT</span>
                            <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
                        </div>
                    </button>

                    <!-- Independência Clínica (3 cols) -->
                    <button type="button" data-bento-go="independencia"
                        class="md:col-span-3 obs-card obs-card-interactive rounded-2xl p-5 text-left flex flex-col justify-between gap-4 group">
                        <div class="flex items-center justify-between w-full">
                            <span class="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#5ec296]">
                                <i data-lucide="trending-up" class="w-4 h-4"></i>
                                <span>Patrimônio</span>
                            </span>
                            <span class="px-2 py-0.5 rounded-full text-[10px] font-mono bg-white/[0.04] border border-white/10 text-[#a39e95] group-hover:border-[#d4a359]/40 group-hover:text-[#e9c98d] transition">Alt+6</span>
                        </div>
                        <div class="space-y-1">
                            <div class="font-editorial text-3xl font-semibold text-[#e9c98d] truncate">${esc(VC.formatBRL(t.patrimony))}</div>
                            <div class="text-xs text-[#a39e95]">Meta: <strong class="text-[#f4f1ea]">${t.weeklySess || '—'}</strong> sessões/sem</div>
                        </div>
                        <div class="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-[#a39e95] group-hover:text-[#e9c98d] transition">
                            <span>Monte Carlo &amp; FIRE</span>
                            <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
                        </div>
                    </button>
                </div>

                <!-- BENTO ROW 2: VIDA PESSOAL & EQUILÍBRIO (12 COLUNAS) -->
                <div class="grid grid-cols-1 md:grid-cols-12 gap-4">
                    <!-- Acervo Bonsai (4 cols) -->
                    <button type="button" data-bento-go="bonsai"
                        class="md:col-span-4 obs-card obs-card-interactive rounded-2xl p-5 text-left flex flex-col justify-between gap-4 group">
                        <div class="flex items-center justify-between w-full">
                            <span class="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#5ec296]">
                                <i data-lucide="trees" class="w-4 h-4"></i>
                                <span>Acervo Bonsai</span>
                            </span>
                            <span class="px-2 py-0.5 rounded-full text-[10px] font-mono ${bonsaiAlert ? 'bg-[#d4a359]/15 text-[#e9c98d] border border-[#d4a359]/40' : 'bg-[#5ec296]/10 text-[#5ec296] border border-[#5ec296]/30'}">
                                ${bonsaiAlert ? 'Atenção' : 'Em dia'}
                            </span>
                        </div>
                        <div class="space-y-1">
                            <div class="flex items-baseline gap-2">
                                <span class="font-editorial text-4xl font-semibold text-[#f4f1ea]">${t.plantsCount}</span>
                                <span class="text-xs text-[#a39e95]">exemplares catalogados</span>
                            </div>
                            <div class="text-xs ${bonsaiAlert ? 'text-[#e9c98d]' : 'text-[#5ec296]'}">
                                ${t.fertLate} adubação(ões) • ${t.repotLate} transplante(s) pendentes
                            </div>
                        </div>
                        <div class="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-[#a39e95] group-hover:text-[#e9c98d] transition">
                            <span>Abrir bancada fitotécnica</span>
                            <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
                        </div>
                    </button>

                    <!-- Desfusão & Decisão 24h (4 cols) -->
                    <button type="button" data-bento-go="desfusao"
                        class="md:col-span-4 obs-card obs-card-interactive rounded-2xl p-5 text-left flex flex-col justify-between gap-4 group">
                        <div class="flex items-center justify-between w-full">
                            <span class="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#e09f5a]">
                                <i data-lucide="scale" class="w-4 h-4"></i>
                                <span>Desfusão &amp; Decisão</span>
                            </span>
                            <span class="px-2 py-0.5 rounded-full text-[10px] font-mono bg-white/[0.04] border border-white/10 text-[#a39e95]">Alt+4</span>
                        </div>
                        <div class="space-y-1">
                            <div class="flex items-baseline gap-2">
                                <span class="font-editorial text-4xl font-semibold text-[#f4f1ea]">${t.desfusaoCount}</span>
                                <span class="text-xs text-[#a39e95]">registros de clareza</span>
                            </div>
                            <div class="text-xs text-[#a39e95] truncate">${esc(t.lastDesfusaoText)}</div>
                        </div>
                        <div class="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-[#a39e95] group-hover:text-[#e9c98d] transition">
                            <span>Protocolo 24h &amp; matriz de trade-off</span>
                            <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
                        </div>
                    </button>

                    <!-- Contos Noturnos & Viola (4 cols split) -->
                    <div class="md:col-span-4 grid grid-rows-2 gap-4">
                        <button type="button" data-bento-go="contos"
                            class="obs-card obs-card-interactive rounded-2xl px-5 py-4 text-left flex items-center justify-between gap-3 group">
                            <div class="min-w-0">
                                <div class="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#e9c98d]">
                                    <i data-lucide="moon-star" class="w-3.5 h-3.5"></i>
                                    <span>Contos Noturnos</span>
                                </div>
                                <div class="text-xs text-[#a39e95] mt-1">
                                    <strong class="text-[#f4f1ea]">${t.savedStories}</strong> salvos • Leitor Âmbar pronto
                                </div>
                            </div>
                            <i data-lucide="arrow-up-right" class="w-4 h-4 text-[#6d6962] group-hover:text-[#e9c98d] shrink-0 transition"></i>
                        </button>

                        <button type="button" data-bento-go="viola"
                            class="obs-card obs-card-interactive rounded-2xl px-5 py-4 text-left flex items-center justify-between gap-3 group">
                            <div class="min-w-0">
                                <div class="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#d4a359]">
                                    <i data-lucide="music" class="w-3.5 h-3.5"></i>
                                    <span>Viola Cebolão &amp; Violão</span>
                                </div>
                                <div class="text-xs text-[#a39e95] mt-1">
                                    Braço canhoto, afinador &amp; metrônomo${t.violaSessions ? ` • ${t.violaSessions} treinos` : ''}
                                </div>
                            </div>
                            <i data-lucide="arrow-up-right" class="w-4 h-4 text-[#6d6962] group-hover:text-[#e9c98d] shrink-0 transition"></i>
                        </button>
                    </div>
                </div>

                <!-- BENTO ROW 3: ESTÚDIOS OCULTOS & SAÚDE DO ENCLAVE -->
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    <!-- Estúdios Ocultos (7 cols) -->
                    <div class="lg:col-span-7 obs-card rounded-2xl p-5 space-y-3.5">
                        <div class="flex items-center justify-between">
                            <span class="text-[11px] font-mono uppercase tracking-[0.2em] text-[#a39e95]">Estúdios &amp; Páginas Ocultas</span>
                            <span class="text-[10px] font-mono text-[#6d6962]">abre em nova aba ↗</span>
                        </div>
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                            <a href="/viola/" target="_blank" rel="noopener" class="px-3.5 py-2.5 rounded-xl bg-white/[0.025] hover:bg-white/[0.06] border border-white/[0.06] hover:border-[#d4a359]/40 transition flex items-center gap-2.5">
                                <i data-lucide="music" class="w-4 h-4 text-[#d4a359] shrink-0"></i>
                                <div class="min-w-0">
                                    <div class="text-xs font-semibold text-[#f4f1ea] truncate">Viola Studio</div>
                                    <div class="text-[10px] font-mono text-[#6d6962]">/viola/</div>
                                </div>
                            </a>
                            <a href="/bonsai/" target="_blank" rel="noopener" class="px-3.5 py-2.5 rounded-xl bg-white/[0.025] hover:bg-white/[0.06] border border-white/[0.06] hover:border-[#5ec296]/40 transition flex items-center gap-2.5">
                                <i data-lucide="trees" class="w-4 h-4 text-[#5ec296] shrink-0"></i>
                                <div class="min-w-0">
                                    <div class="text-xs font-semibold text-[#f4f1ea] truncate">Bonsai Hub PRO</div>
                                    <div class="text-[10px] font-mono text-[#6d6962]">/bonsai/</div>
                                </div>
                            </a>
                            <a href="/sessao/" target="_blank" rel="noopener" class="px-3.5 py-2.5 rounded-xl bg-white/[0.025] hover:bg-white/[0.06] border border-white/[0.06] hover:border-[#8eb4cb]/40 transition flex items-center gap-2.5">
                                <i data-lucide="shield-check" class="w-4 h-4 text-[#8eb4cb] shrink-0"></i>
                                <div class="min-w-0">
                                    <div class="text-xs font-semibold text-[#f4f1ea] truncate">Sessão Segura</div>
                                    <div class="text-[10px] font-mono text-[#6d6962]">/sessao/</div>
                                </div>
                            </a>
                            <a href="/social/gerador.html" target="_blank" rel="noopener" class="px-3.5 py-2.5 rounded-xl bg-white/[0.025] hover:bg-white/[0.06] border border-white/[0.06] hover:border-[#d4a359]/40 transition flex items-center gap-2.5">
                                <i data-lucide="layout-template" class="w-4 h-4 text-[#c792ea] shrink-0"></i>
                                <div class="min-w-0">
                                    <div class="text-xs font-semibold text-[#f4f1ea] truncate">Studio Carrosséis</div>
                                    <div class="text-[10px] font-mono text-[#6d6962]">/social/</div>
                                </div>
                            </a>
                            <a href="/ferramentas-clinicas/" target="_blank" rel="noopener" class="px-3.5 py-2.5 rounded-xl bg-white/[0.025] hover:bg-white/[0.06] border border-white/[0.06] hover:border-[#5ec296]/40 transition flex items-center gap-2.5">
                                <i data-lucide="stethoscope" class="w-4 h-4 text-[#5ec296] shrink-0"></i>
                                <div class="min-w-0">
                                    <div class="text-xs font-semibold text-[#f4f1ea] truncate">Ferramentas Clínicas</div>
                                    <div class="text-[10px] font-mono text-[#6d6962]">/ferramentas</div>
                                </div>
                            </a>
                            <a href="/bonsai/licenca.html" target="_blank" rel="noopener" class="px-3.5 py-2.5 rounded-xl bg-white/[0.025] hover:bg-white/[0.06] border border-white/[0.06] hover:border-[#d4a359]/40 transition flex items-center gap-2.5">
                                <i data-lucide="award" class="w-4 h-4 text-[#e9c98d] shrink-0"></i>
                                <div class="min-w-0">
                                    <div class="text-xs font-semibold text-[#f4f1ea] truncate">Licença Bonsai</div>
                                    <div class="text-[10px] font-mono text-[#6d6962]">/licenca</div>
                                </div>
                            </a>
                        </div>
                    </div>

                    <!-- Saúde do Enclave & Backup (5 cols) -->
                    <div class="lg:col-span-5 obs-card rounded-2xl p-5 flex flex-col justify-between gap-4">
                        <div class="space-y-3">
                            <div class="flex items-center justify-between">
                                <span class="text-[11px] font-mono uppercase tracking-[0.2em] text-[#a39e95]">Saúde do Enclave</span>
                                <span class="text-[10px] font-mono ${autoLockOn ? 'text-[#5ec296]' : 'text-[#e9c98d]'}">
                                    ${autoLockOn ? '● Auto-Lock 15m' : '○ Auto-Lock OFF'}
                                </span>
                            </div>
                            <div class="space-y-1.5">
                                <div class="flex items-center justify-between text-xs">
                                    <span class="text-[#a39e95]">Armazenamento Local</span>
                                    <span class="font-mono text-[#e9c98d]">${esc(t.stats.vaultKB)} KB <span class="text-[#6d6962]">(${esc(t.stats.pctQuota)}%)</span></span>
                                </div>
                                <div class="w-full h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                                    <div class="h-full bg-gradient-to-r from-[#be8b3d] to-[#e9c98d]" style="width: ${Math.max(4, parseFloat(t.stats.pctQuota))}%"></div>
                                </div>
                            </div>
                            <div class="text-[11px] text-[#a39e95] leading-relaxed">
                                Último backup: <strong class="text-[#f4f1ea] font-medium">${esc(backupLabel)}</strong>
                            </div>
                        </div>

                        <div class="flex items-center gap-2">
                            <button type="button" id="home-btn-export-2" class="flex-1 min-h-[38px] px-3 py-1.5 rounded-xl obs-btn-gold text-xs flex items-center justify-center gap-1.5">
                                <i data-lucide="download-cloud" class="w-3.5 h-3.5"></i>
                                <span>Exportar .json</span>
                            </button>
                            <button type="button" id="home-btn-import-2" class="flex-1 min-h-[38px] px-3 py-1.5 rounded-xl obs-btn-ghost text-xs font-medium flex items-center justify-center gap-1.5">
                                <i data-lucide="upload-cloud" class="w-3.5 h-3.5 text-[#d4a359]"></i>
                                <span>Importar</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Bind Bento Card Navigation
        panel.querySelectorAll('[data-bento-go]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const target = btn.getAttribute('data-bento-go');
                const sub = btn.getAttribute('data-bento-sub');
                VC.switchTab(target);
                if (sub === 'laudo') {
                    setTimeout(() => {
                        const subBtn = document.querySelector('[data-psy-subtab="laudo"]');
                        if (subBtn) subBtn.click();
                    }, 50);
                }
            });
        });

        const bindExport = (id) => {
            const el = document.getElementById(id);
            if (el) el.addEventListener('click', () => VC.exportFullDatabase());
        };
        bindExport('home-btn-backup');
        bindExport('home-btn-export-2');

        const btnImp2 = document.getElementById('home-btn-import-2');
        if (btnImp2) {
            btnImp2.addEventListener('click', () => {
                const inp = document.getElementById('input-vault-import-json');
                if (inp) inp.click();
            });
        }

        VC.refreshIcons(panel);
    }

    function initSidebarAndDrawer() {
        const VC = global.VaultCore;
        const appShell = document.getElementById('vault-app-shell');
        const btnCollapse = document.getElementById('btn-sidebar-collapse');

        if (appShell && VC) {
            const meta = VC.getMeta();
            if (meta.sidebarCollapsed) {
                appShell.classList.add('sidebar-collapsed');
            }
            if (btnCollapse) {
                btnCollapse.addEventListener('click', () => {
                    const collapsed = appShell.classList.toggle('sidebar-collapsed');
                    VC.updateMeta({ sidebarCollapsed: collapsed });
                });
            }
        }

        // Mobile Slide-Over Drawer
        const drawer = document.getElementById('vault-mobile-drawer');
        const backdrop = document.getElementById('vault-mobile-drawer-backdrop');
        const btnOpen1 = document.getElementById('btn-mobile-drawer');
        const btnOpen2 = document.getElementById('btn-mobile-more');
        const btnClose = document.getElementById('btn-close-mobile-drawer');

        const openDrawer = () => {
            if (!drawer) return;
            drawer.classList.remove('hidden');
            if (VC) VC.refreshIcons(drawer);
        };
        const closeDrawer = () => {
            if (drawer) drawer.classList.add('hidden');
        };

        if (btnOpen1) btnOpen1.addEventListener('click', openDrawer);
        if (btnOpen2) btnOpen2.addEventListener('click', openDrawer);
        if (btnClose) btnClose.addEventListener('click', closeDrawer);
        if (backdrop) backdrop.addEventListener('click', closeDrawer);

        if (drawer) {
            drawer.querySelectorAll('[data-close-drawer]').forEach((el) => {
                el.addEventListener('click', closeDrawer);
            });
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeDrawer();
        });
    }

    function init() {
        initSidebarAndDrawer();

        // Atualizar relógio do Briefing a cada 30s
        setInterval(() => {
            const clockEl = document.getElementById('home-live-clock');
            if (clockEl) clockEl.textContent = getLiveClock();
        }, 30000);

        window.addEventListener('vault:tab-changed', (e) => {
            const tab = e.detail && e.detail.tab ? e.detail.tab : 'home';
            updateTopbarBreadcrumb(tab);
            if (tab === 'home') {
                renderHomeBento();
            }
        });

        ['vault:unlocked', 'vault:updated', 'vault:restored'].forEach((evt) => {
            window.addEventListener(evt, () => {
                const homePanel = document.getElementById('tab-panel-home');
                if (homePanel && !homePanel.classList.contains('hidden')) {
                    renderHomeBento();
                }
            });
        });
    }

    global.NexusHome = {
        init,
        renderHomeBento,
        updateTopbarBreadcrumb
    };
})(window);
