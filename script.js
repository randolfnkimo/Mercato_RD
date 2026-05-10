// --- CONFIGURATION RÉSEAU ---
// Remplace impérativement cette URL par celle fournie par ton Google Apps Script (finissant par /exec)
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbw20StTOxWlmNK-nPtLBLwmlhuIPrVV0gGJB0Sih8jwTa52tirQBjJob9zR436V82Gg/exec";

// --- BASE DE DONNÉES GLOBALE DES COLLABORATEURS ---
const employees = [
    // DIRECTION & MANAGEMENT
    { id: 'dir-1', name: 'Guillaume LECLERE', job: 'Directeur R&D', type: 'dir' },
    { id: 'dir-2', name: 'Guillaume BERETTA', job: 'Chef de Centre SW', type: 'dir' },
    { id: 'dir-3', name: 'Gilles ROBIN', job: 'Chef de Centre HW', type: 'dir' },
    { id: 'dir-4', name: 'Massimiliano PRIULLA', job: 'Chef de Centre V&V', type: 'dir' },
    { id: 'dir-5', name: 'Maximilien BONAMARTE', job: 'Chef de Projet DFM', type: 'dir' },
    { id: 'dir-6', name: 'Elodie NGUYEN', job: 'Chef de Projet xO / Smart', type: 'dir' },
    { id: 'dir-7', name: 'Thomas LEGER', job: 'Chef de Projet Hôpital', type: 'dir' },
    { id: 'dir-8', name: 'Lucien QUENNEHEN', job: 'Chef de Projet Urgences', type: 'dir' },

    // SYSTEME
    { id: 'sys-1', name: 'Norbert SALLES', job: 'Archi. Sûreté de Fonct.', type: 'sys' },
    { id: 'sys-2', name: 'Mathieu ROUSSILLOT', job: 'Architecte Système', type: 'sys' },
    { id: 'sys-3', name: 'Benoit DAVID', job: 'Architecte Système', type: 'sys' },
    { id: 'sys-4', name: 'Cyril LHUILLERY', job: 'Tech. Conception Syst.', type: 'sys' },
    { id: 'sys-5', name: 'Erwan KOVACIC', job: 'Ingé. Conception Syst.', type: 'sys' },
    { id: 'sys-6', name: 'Clara DANAYS', job: 'Ingé. Conception Syst.', type: 'sys' },
    { id: 'sys-7', name: 'Randolf NKIMO', job: 'Ingé. Conception Syst.', type: 'sys' },
    
    // Profils mystères Système modifiables à la volée
    { id: 'sys-myst-1', name: '', job: 'Ingé. Conception Syst. (Mystère)', type: 'sys', isMystery: true, placeholder: 'Nom Mystère 1...' },
    { id: 'sys-myst-2', name: '', job: 'Ingé. Conception Syst. (Mystère)', type: 'sys', isMystery: true, placeholder: 'Nom Mystère 2...' },
    
    // LOGICIEL (SW)
    { id: 'sw-1', name: 'Thomas DELHAYE', job: 'Archi. Logiciel Emb.', type: 'sw' },
    { id: 'sw-2', name: 'J-P COURCENET', job: 'Archi. Logiciel Emb.', type: 'sw' },
    { id: 'sw-3', name: 'Valérie PATEAU', job: 'Archi. Logiciel Emb.', type: 'sw' },
    { id: 'sw-4', name: 'Valentin DELYS', job: 'Resp. de lot Logiciel', type: 'sw' },
    { id: 'sw-5', name: 'Gautier BAUDRY', job: 'Ingé. Senior SW', type: 'sw' },
    { id: 'sw-6', name: 'Florian BLIN', job: 'Ingé. Senior SW', type: 'sw' },
    { id: 'sw-7', name: 'Giulio DAVY', job: 'Ingé. Conception SW', type: 'sw' },
    { id: 'sw-8', name: 'Rahul HARI', job: 'Ingé. Conception SW', type: 'sw' },
    { id: 'sw-9', name: 'Merzak KHORSI', job: 'Ingé. Conception SW', type: 'sw' },
    { id: 'sw-10', name: 'Lacina BERTHE', job: 'Ingé. Conception SW', type: 'sw' },

    // Profil mystère SW modifiable à la volée
    { id: 'sw-myst-1', name: '', job: 'Ingé. Conception SW (Mystère)', type: 'sw', isMystery: true, placeholder: 'Nom Mystère SW...' },

    // HARDWARE (HW)
    { id: 'hw-1', name: 'Julien LOPEZ', job: 'Architecte Mécanique', type: 'hw' },
    { id: 'hw-2', name: 'Simon JAMET', job: 'Ingénieur Senior Méca.', type: 'hw' },
    { id: 'hw-3', name: 'Philippe RUDNIANYN', job: 'Tech. Conception Méca.', type: 'hw' },
    { id: 'hw-4', name: 'Nicolas LEBATTEUR', job: 'Tech. Conception Méca.', type: 'hw' },
    { id: 'hw-5', name: 'Aravinthraj MOHANARAJ', job: 'Ingé. Conception Méca.', type: 'hw' },
    { id: 'hw-6', name: 'Hervé AUBRY', job: 'Ingénieur Mécanique', type: 'hw' },
    { id: 'hw-7', name: 'Taraq BECHIKHI', job: 'Architecte Elec.', type: 'hw' },
    { id: 'hw-8', name: 'Nicolas CELTON', job: 'Architecte Elec.', type: 'hw' },
    { id: 'hw-9', name: 'Solenn LE GALL', job: 'Ingé. Conception Elec.', type: 'hw' },

    // V&V ET PROTOTYPAGE
    { id: 'vv-1', name: 'Morteza ASADOLLAHI', job: 'Ingénieur d\'essai', type: 'vv' },
    { id: 'vv-2', name: 'Tianomeny RAMAN.', job: 'Ingénieur d\'essai', type: 'vv' },
    { id: 'vv-3', name: 'Pierre-Yves ESNAULT', job: 'Ingénieur d\'essai', type: 'vv' },
    { id: 'vv-4', name: 'Clémence NORMAND', job: 'Ingénieur d\'essai', type: 'vv' },
    { id: 'vv-5', name: 'Gregory TARDIEU', job: 'Ingénieur d\'essai', type: 'vv' },
    { id: 'vv-6', name: 'Marius URZE', job: 'Ingénieur d\'essai', type: 'vv' },
    { id: 'vv-7', name: 'Christophe JOLYS', job: 'Ingénieur d\'essai', type: 'vv' },
    { id: 'vv-8', name: 'Otmane DKHISSENE', job: 'Ingénieur d\'essai', type: 'vv' },
    { id: 'vv-9', name: 'Mourad ZBIDI', job: 'Prototypiste', type: 'vv' },
    { id: 'vv-10', name: 'François GILLES', job: 'Technicien d\'essai', type: 'vv' }
];

// --- SOLUTION OFFICIELLE (CIBLE DE CORRECTION) ---
const OFFICIAL_SOLUTION = {
    'slot-dir': 'dir-1',             // Guillaume LECLERE -> Dir R&D
    'slot-rtie': 'dir-3',            // Gilles ROBIN -> RTIE
    'slot-lead-hopital': 'dir-7',    // Thomas LEGER -> Lead Hôpital
    'slot-lead-urgences': 'dir-8',   // Lucien QUENNEHEN -> Lead Urgences
    'slot-lead-dfm': 'dir-5',        // Maximilien BONAMARTE -> Lead DFM
    'slot-lead-vv': 'dir-4',         // Massimiliano PRIULLA -> Lead V&V
    
    // Ventilation Hôpital
    'h-elec-arc': 'hw-8',            // Nicolas CELTON 
    'h-meca-arc': 'hw-6',            // Hervé AUBRY
    'h-meca-ing': 'hw-5',            // Aravinthraj MOHANARAJ
    'h-sw-ing': 'sw-7',              // Giulio DAVY
    'h-sw-ingsen': 'sw-6',           // Florian BLIN 
    'h-sw-resplot': 'sw-4',          // Valentin DELYS
    'h-syst-ing1': 'sys-4',          // Cyril LHUILLERY
    'h-syst-ing2': 'sys-myst-1',     // Mystère 1 attendu à l'hôpital
    'h-syst-ing3': 'sys-myst-2',     // Mystère 2 attendu à l'hôpital
    
    // Ventilation Urgences
    'u-elec-arc': 'hw-7',            // Taraq BECHIKHI
    'u-meca-arc': 'hw-1',            // Julien LOPEZ 
    'u-meca-tech': 'hw-4',           // Nicolas LEBATTEUR
    'u-sw-arc1': 'sw-1',             // Thomas DELHAYE
    'u-sw-arc2': 'sw-2',             // J-P COURCENET
    'u-sw-ingsen': 'sw-5',           // Gautier BAUDRY
    'u-sw-ing1': 'sw-8',             // Rahul HARI
    'u-sw-ing2': 'sw-9',             // Merzak KHORSI
    'u-sw-ing3': 'sw-10',            // Lacina BERTHE
    'u-sw-ing4': 'sw-myst-1',        // Mystère SW attendu aux urgences
    'u-syst-ing1': 'sys-5',          // Erwan KOVACIC
    'u-syst-ing2': 'sys-6',          // Clara DANAYS
    'u-syst-ing3': 'sys-7',          // Randolf NKIMO

    // DFM / VIPR
    'd-elec-ing': 'hw-9',            // Solenn LE GALL
    'd-meca-arc': 'hw-2',            // Simon JAMET
    'd-meca-ing': 'hw-3',            // Philippe RUDNIANYN
    'd-sw-arc': 'sw-3',              // Valérie PATEAU

    // Transverse V&V / Prototypage
    'vv-proto': 'vv-9',              // Mourad ZBIDI
    'vv-syst-arc': 'sys-2',          // Mathieu ROUSSILLOT
    'vv-syst-arcsdf': 'sys-1',       // Norbert SALLES
    'vv-tech': 'vv-10',              // François GILLES
    'vv-ing1': 'vv-1',               // Morteza
    'vv-ing2': 'vv-2',               // Tianomeny
    'vv-ing3': 'vv-3',               // Pierre-Yves
    'vv-ing4': 'vv-4'                // Clémence
};

let currentUserEmail = null;
let currentUserName = null;

// --- INITIALISATION DES ÉVÉNEMENTS ---
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    
    // Gestionnaire de connexion
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        currentUserName = document.getElementById('pseudo').value.trim();
        currentUserEmail = document.getElementById('email').value.trim().toLowerCase();

        localStorage.setItem(`orga_user_name_${currentUserEmail}`, currentUserName);

        document.getElementById('display-user').textContent = `Connecté : ${currentUserName}`;
        document.getElementById('login-screen').classList.add('hidden');
        document.getElementById('game-screen').classList.remove('hidden');

        initBoard(); 
        await loadGameFromServer(); 
    });

    // Déconnexion (Recharge la page)
    document.getElementById('logout-btn').addEventListener('click', () => {
        location.reload();
    });

    // Ouverture du classement
    document.getElementById('btn-show-scores').addEventListener('click', () => {
        buildScoresTable();
        document.getElementById('leaderboard-modal').classList.remove('hidden');
    });

    // Fermeture du classement
    document.getElementById('close-leaderboard').addEventListener('click', () => {
        document.getElementById('leaderboard-modal').classList.add('hidden');
    });

    // Active le Drag & Drop global
    setupDragAndDrop();
});

// --- RÈGLES DE PONDÉRATION DES SCORES ---
function getMatchWeight(employee, slotId) {
    if (!employee) return 0;
    const isManagerSlot = slotId.includes('lead') || slotId.includes('dir');
    
    // 1. Déplacement très attendu (Faible pondération)
    if (employee.type === 'dir' && isManagerSlot) return 10;
    if (slotId.includes('arc') && employee.job.toLowerCase().includes('archi')) return 10;
    
    // 2. Déplacement audacieux / Reconversion (Forte pondération)
    if (slotId.includes('syst') && employee.type !== 'sys') return 60; 
    if (slotId.includes('sw') && employee.type !== 'sw') return 60;    
    if (isManagerSlot && employee.type !== 'dir') return 60;           
    
    // 3. Déplacement Standard
    return 25;
}

// Calcule le score global d'une grille
function calculateTotalScore(state) {
    let total = 0;
    for (let slotId in OFFICIAL_SOLUTION) {
        if (state[slotId] === OFFICIAL_SOLUTION[slotId]) {
            const emp = employees.find(e => e.id === state[slotId]);
            total += getMatchWeight(emp, slotId);
        }
    }
    return total;
}

// --- LOGIQUE D'AFFICHAGE DU PLATEAU ---
function initBoard() {
    const poolZone = document.getElementById('pool-zone');
    poolZone.innerHTML = '';

    // Remet à zéro toutes les boîtes cibles
    document.querySelectorAll('.slot-box').forEach(slot => {
        const originalText = slot.getAttribute('data-label') || slot.querySelector('.slot-label')?.textContent || '';
        slot.setAttribute('data-label', originalText);
        slot.innerHTML = `<span class="slot-label">${originalText}</span>`;
        slot.classList.remove('has-card');
    });
    document.querySelectorAll('.mini-zone').forEach(z => z.innerHTML = '');

    // Génère toutes les cartes de la réserve
    employees.forEach(emp => {
        const card = document.createElement('div');
        card.className = `employee-card ${emp.type}`;
        card.draggable = true;
        card.id = emp.id;
        
        if (emp.isMystery) {
            const savedName = localStorage.getItem(`orga_myst_name_${currentUserEmail}_${emp.id}`) || '';
            card.innerHTML = `
                <div class="emp-name">
                    🕵️ <input type="text" class="mystery-input" value="${savedName}" placeholder="${emp.placeholder}">
                </div>
                <div class="emp-job">${emp.job}</div>
            `;

            const inputField = card.querySelector('.mystery-input');

            // Empêche de glisser la carte lorsqu'on clique pour écrire dedans
            inputField.addEventListener('mousedown', (e) => {
                e.stopPropagation();
                card.draggable = false;
            });
            
            inputField.addEventListener('blur', () => {
                card.draggable = true;
            });

            // Sauvegarde le nom tapé en direct et pousse au serveur
            inputField.addEventListener('input', (e) => {
                localStorage.setItem(`orga_myst_name_${currentUserEmail}_${emp.id}`, e.target.value.trim());
                saveGameState();
            });

        } else {
            card.innerHTML = `
                <div class="emp-name">${emp.name}</div>
                <div class="emp-job">${emp.job}</div>
            `;
        }
        
        card.addEventListener('dragstart', (e) => {
            if (!card.draggable) return;
            e.dataTransfer.setData('text/plain', emp.id);
            setTimeout(() => card.style.opacity = '0.4', 0);
        });

        card.addEventListener('dragend', () => {
            card.style.opacity = '1';
        });

        poolZone.appendChild(card);
    });
}

function cleanEmptySlots() {
    document.querySelectorAll('.slot-box').forEach(slot => {
        if (!slot.querySelector('.employee-card')) {
            slot.classList.remove('has-card');
        } else {
            slot.classList.add('has-card');
        }
    });
}

// --- GESTION DU DRAG & DROP ---
function setupDragAndDrop() {
    const allTargets = document.querySelectorAll('.slot-box, .generic-zone');

    allTargets.forEach(target => {
        target.addEventListener('dragover', (e) => {
            e.preventDefault();
            target.classList.add('dragover');
        });

        target.addEventListener('dragleave', () => {
            target.classList.remove('dragover');
        });

        target.addEventListener('drop', (e) => {
            e.preventDefault();
            target.classList.remove('dragover');
            
            const cardId = e.dataTransfer.getData('text/plain');
            const draggedCard = document.getElementById(cardId);
            const poolZone = document.getElementById('pool-zone');

            if (!draggedCard) return;

            // Logique de remplacement si le créneau individuel est déjà occupé
            if (target.classList.contains('slot-box')) {
                const existingCard = target.querySelector('.employee-card');
                if (existingCard && existingCard !== draggedCard) {
                    poolZone.appendChild(existingCard);
                }
                target.appendChild(draggedCard);
                target.classList.add('has-card');
            } else {
                target.appendChild(draggedCard);
            }

            cleanEmptySlots();
            saveGameState(); // Envoi automatique au backend
        });
    });
}

// --- SYNCHRONISATION CLOUD (GOOGLE SHEETS API) ---

// Envoi des données (Écriture)
async function saveGameState() {
    if (!currentUserEmail || APPS_SCRIPT_URL.includes("ICI")) return;

    const state = {};
    document.querySelectorAll('.slot-box').forEach(slot => {
        const card = slot.querySelector('.employee-card');
        if (card) state[slot.id] = card.id;
    });

    const mystNames = {
        'sys-myst-1': localStorage.getItem(`orga_myst_name_${currentUserEmail}_sys-myst-1`) || "",
        'sys-myst-2': localStorage.getItem(`orga_myst_name_${currentUserEmail}_sys-myst-2`) || "",
        'sw-myst-1': localStorage.getItem(`orga_myst_name_${currentUserEmail}_sw-myst-1`) || ""
    };

    const payload = {
        email: currentUserEmail,
        pseudo: currentUserName,
        score: calculateTotalScore(state),
        gameData: JSON.stringify(state),
        mysteres: JSON.stringify(mystNames)
    };

    // Requête POST en mode no-cors
    fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
}

// Récupération de la sauvegarde du joueur au lancement (Lecture)
async function loadGameFromServer() {
    if (APPS_SCRIPT_URL.includes("ICI")) return;
    try {
        const res = await fetch(APPS_SCRIPT_URL);
        const data = await res.json();
        const userSave = data.find(d => d.Email.toLowerCase() === currentUserEmail);

        if (userSave) {
            const state = JSON.parse(userSave.GameData);
            const mysts = JSON.parse(userSave.Mysteres);
            
            // Restaure les noms mystères
            for (let id in mysts) {
                if (mysts[id]) {
                    localStorage.setItem(`orga_myst_name_${currentUserEmail}_${id}`, mysts[id]);
                    const input = document.querySelector(`#${id} .mystery-input`);
                    if (input) input.value = mysts[id];
                }
            }
            // Restaure les positions des cartes
            for (let slotId in state) {
                const slot = document.getElementById(slotId);
                const card = document.getElementById(state[slotId]);
                if (slot && card) {
                    slot.appendChild(card);
                    slot.classList.add('has-card');
                }
            }
            cleanEmptySlots();
        }
    } catch (e) { 
        console.warn("Impossible de charger les données Cloud, passage en mode local."); 
    }
}

// Génération du tableau partagé des scores
async function buildScoresTable() {
    const tbody = document.getElementById('leaderboard-tbody');
    tbody.innerHTML = '<tr><td colspan="3" style="text-align:center;">Chargement du classement partagé...</td></tr>';
    
    if (APPS_SCRIPT_URL.includes("ICI")) {
        tbody.innerHTML = '<tr><td colspan="3" style="text-align:center; color:red;">Erreur : APPS_SCRIPT_URL non configurée.</td></tr>';
        return;
    }

    try {
        const res = await fetch(APPS_SCRIPT_URL);
        const data = await res.json();
        
        // Tri décroissant selon le score
        data.sort((a, b) => b.Score - a.Score);
        
        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="3" style="text-align:center;">Aucune partie enregistrée pour le moment.</td></tr>';
            return;
        }

        tbody.innerHTML = data.map((user, i) => {
            let medal = i === 0 ? '🥇' : (i === 1 ? '🥈' : (i === 2 ? '🥉' : `${i + 1}.`));
            const dateStr = new Date(user.Timestamp).toLocaleDateString();
            return `
                <tr>
                    <td style="font-weight:bold;">${medal}</td>
                    <td style="font-weight:600;">${user.Pseudo} <span style="font-size:0.75rem; color:#94a3b8;">(${dateStr})</span></td>
                    <td style="color:#2563eb; font-weight:bold;">${user.Score} pts</td>
                </tr>
            `;
        }).join('');

    } catch (e) { 
        tbody.innerHTML = '<tr><td colspan="3" style="text-align:center; color:red;">Erreur de connexion avec Google Sheets.</td></tr>'; 
    }
}