// Inicializa os ícones Lucide
lucide.createIcons();

// --- Configuração do Banco de Dados Local ---
const DB_KEY = 'neuro_reboot_data';
const defaultData = {
    startDate: new Date().toISOString(),
    lastCheckinDate: null,
    totalCheckins: 0,
    relapses: 0
};

let appData = JSON.parse(localStorage.getItem(DB_KEY)) || defaultData;

function saveData() {
    localStorage.setItem(DB_KEY, JSON.stringify(appData));
}

// --- Fases do Cérebro (Neurociência) ---
const brainPhases = [
    {
        maxDays: 14,
        title: "Fase 1: Desintoxicação Aguda (0-14 Dias)",
        desc: "Picos de abstinência e irritabilidade. O cérebro clama pelo vício. Sobreviva um dia de cada vez.",
        color: "text-brand-warning"
    },
    {
        maxDays: 45,
        title: "Fase 2: Flatline (15-45 Dias)",
        desc: "Apatia e baixa motivação. Seus receptores estão se recalibrando. Não desista do deserto.",
        color: "text-purple-400"
    },
    {
        maxDays: 75,
        title: "Fase 3: O Despertar (46-75 Dias)",
        desc: "A névoa mental se dissipa. Pequenos prazeres reais voltam a dar satisfação.",
        color: "text-brand"
    },
    {
        maxDays: 9999,
        title: "Fase 4: O Reboot (90+ Dias)",
        desc: "Novas vias neurais solidificadas. O córtex pré-frontal retomou o controle total.",
        color: "text-brand-success"
    }
];

// --- Funções de Lógica ---
function calculateDays() {
    const start = new Date(appData.startDate);
    start.setHours(0, 0, 0, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Math.floor(Math.abs(today - start) / (1000 * 60 * 60 * 24));
}

function isCheckinDoneToday() {
    if (!appData.lastCheckinDate) return false;
    const lastDate = new Date(appData.lastCheckinDate);
    const today = new Date();
    return lastDate.toDateString() === today.toDateString();
}

function formatDate(isoString) {
    return new Date(isoString).toLocaleDateString('pt-BR');
}

// --- Atualização da Interface ---
function updateUI() {
    const currentDays = calculateDays();
    
    // 1. Contador e Círculo
    document.getElementById('dayCounter').innerText = currentDays;
    const circle = document.getElementById('progressCircle');
    const circumference = 54 * 2 * Math.PI;
    let percent = Math.min(currentDays / 90, 1);
    circle.style.strokeDashoffset = circumference - percent * circumference;

    // 2. Fases
    let currentPhase = brainPhases.find(p => currentDays <= p.maxDays) || brainPhases[3];
    const phaseTitleEl = document.getElementById('phaseTitle');
    phaseTitleEl.innerText = currentPhase.title;
    phaseTitleEl.className = `font-bold mb-2 ${currentPhase.color}`;
    document.getElementById('phaseDesc').innerText = currentPhase.desc;

    // 3. Barra Linear
    const progressPercent = Math.min(Math.round((currentDays / 90) * 100), 100);
    document.getElementById('linearProgressBar').style.width = `${progressPercent}%`;
    document.getElementById('linearProgressText').innerText = `${progressPercent}%`;

    // 4. Seção de Check-in
    const btnCheckin = document.getElementById('btnCheckin');
    if (isCheckinDoneToday()) {
        btnCheckin.disabled = true;
        btnCheckin.className = "w-full bg-gray-800 text-gray-400 font-semibold py-3 px-4 rounded-xl cursor-not-allowed flex items-center justify-center gap-2";
        btnCheckin.innerHTML = '<i data-lucide="check" class="w-5 h-5"></i> Check-in concluído!';
    }

    // 5. Estatísticas
    document.getElementById('startDateDisplay').innerText = formatDate(appData.startDate);
    document.getElementById('totalCheckinsDisplay').innerText = appData.totalCheckins;
    document.getElementById('totalRelapsesDisplay').innerText = appData.relapses;

    lucide.createIcons();
}

// --- Ações ---
function performCheckin() {
    if (isCheckinDoneToday()) return;
    appData.lastCheckinDate = new Date().toISOString();
    appData.totalCheckins += 1;
    saveData();
    updateUI();
}

function openResetModal() {
    const modal = document.getElementById('resetModal');
    modal.classList.remove('hidden');
    setTimeout(() => {
        modal.classList.remove('opacity-0');
        document.getElementById('resetModalContent').classList.remove('scale-95');
    }, 10);
}

function closeResetModal() {
    const modal = document.getElementById('resetModal');
    modal.classList.add('opacity-0');
    setTimeout(() => modal.classList.add('hidden'), 300);
}

function confirmReset() {
    appData.startDate = new Date().toISOString();
    appData.relapses += 1;
    appData.lastCheckinDate = null;
    saveData();
    closeResetModal();
    updateUI();
}

window.onload = updateUI;