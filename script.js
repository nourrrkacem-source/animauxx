// JavaScript - Projet PawPals (Adoption d'animaux)
// Développé par nour kacem

document.addEventListener('DOMContentLoaded', function () {
    setupSoundEffect();
    setupFilterButtons();
    setupAdoptButtons();
    setupFormValidation();
    setupScrollAnimations();
});

// 1. Fonction pour jouer un effet sonore (Web Audio API) au clic sur le bouton Hero
function setupSoundEffect() {
    var soundBtn = document.getElementById('btn-sound');
    if (soundBtn) {
        soundBtn.addEventListener('click', function () {
            var AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) {
                var audioCtx = new AudioCtx();
                if (audioCtx.state === 'suspended') {
                    audioCtx.resume();
                }

                [0, 0.22].forEach(function (delay) {
                    var osc = audioCtx.createOscillator();
                    var gain = audioCtx.createGain();
                    var now = audioCtx.currentTime + delay;

                    osc.type = 'sawtooth';
                    osc.frequency.setValueAtTime(260, now);
                    osc.frequency.exponentialRampToValueAtTime(140, now + 0.12);

                    gain.gain.setValueAtTime(0.001, now);
                    gain.gain.linearRampToValueAtTime(0.25, now + 0.02);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);

                    osc.connect(gain);
                    gain.connect(audioCtx.destination);

                    osc.start(now);
                    osc.stop(now + 0.14);
                });
            }

            soundBtn.style.transform = 'scale(0.95)';
            setTimeout(function () {
                soundBtn.style.transform = 'scale(1)';
            }, 150);
        });
    }
}

// 2. Fonction de filtrage des animaux avec effet visuel
function setupFilterButtons() {
    var filterButtons = document.querySelectorAll('.filter-btn');
    var petItems = document.querySelectorAll('.pet-card-item');

    for (var i = 0; i < filterButtons.length; i++) {
        filterButtons[i].addEventListener('click', function () {
            for (var j = 0; j < filterButtons.length; j++) {
                filterButtons[j].classList.remove('active');
            }
            this.classList.add('active');

            var filterValue = this.getAttribute('data-filter');

            for (var k = 0; k < petItems.length; k++) {
                var item = petItems[k];
                var category = item.getAttribute('data-category');

                if (filterValue === 'all' || filterValue === category) {
                    item.classList.remove('hide-card');
                    item.style.display = '';
                } else {
                    item.classList.add('hide-card');
                    item.style.display = 'none';
                }
            }
        });
    }
}

// 3. Fonction pour pré-sélectionner l'animal dans le formulaire et défiler
function setupAdoptButtons() {
    var adoptBtns = document.querySelectorAll('.adopt-click-btn');
    var animalSelect = document.getElementById('animal-select');
    var adoptionSection = document.getElementById('adoption');

    for (var i = 0; i < adoptBtns.length; i++) {
        adoptBtns[i].addEventListener('click', function () {
            var petName = this.getAttribute('data-name');

            if (animalSelect) {
                animalSelect.value = petName;
            }

            if (adoptionSection) {
                adoptionSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
}

// 4. Fonction de validation et gestion de soumission du formulaire
function setupFormValidation() {
    var form = document.getElementById('form-adoption');
    var alertContainer = document.getElementById('alert-container');

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            var nomInput = document.getElementById('nom').value;
            var animalInput = document.getElementById('animal-select').value;

            if (alertContainer) {
                alertContainer.innerHTML =
                    '<div class="alert alert-success alert-dismissible fade show border-0 shadow-sm" role="alert" style="background-color: #d4edda; color: #155724;">' +
                    '<i class="fa-solid fa-circle-check me-2"></i>' +
                    '<strong>Merci ' + nomInput + ' !</strong> Votre demande d\'adoption pour <strong>' + animalInput + '</strong> a bien été reçue. Nous vous contacterons très vite !' +
                    '<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>' +
                    '</div>';
            }

            form.reset();
        });
    }
}

// 5. Animation au défilement pour les titres de section
function setupScrollAnimations() {
    var sectionTitles = document.querySelectorAll('.section-title');

    window.addEventListener('scroll', function () {
        var triggerBottom = window.innerHeight * 0.85;

        for (var i = 0; i < sectionTitles.length; i++) {
            var titleTop = sectionTitles[i].getBoundingClientRect().top;
            if (titleTop < triggerBottom) {
                sectionTitles[i].style.opacity = '1';
                sectionTitles[i].style.transform = 'translateY(0)';
            }
        }
    });
}