// --- Lógica do Sistema de Slides ---

        // Seleciona todos os slides e os botões
        const slides = document.querySelectorAll('.slide');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        
        // Define o slide inicial
        let currentSlide = 0;

        // Função para mostrar o slide correto
        function showSlide(index) {
            // Esconde todos os slides
            slides.forEach((slide, i) => {
                slide.classList.remove('active');
            });

            // Mostra o slide no índice 'index'
            slides[index].classList.add('active');

            // Atualiza o índice atual
            currentSlide = index;

            // Atualiza o estado dos botões
            updateNavButtons();
        }

        // Função para atualizar os botões "Anterior/Próximo"
        function updateNavButtons() {
            // Desabilita "Anterior" se estiver no primeiro slide
            prevBtn.disabled = (currentSlide === 0);
            
            // Desabilita "Próximo" se estiver no último slide
            nextBtn.disabled = (currentSlide === slides.length - 1);
        }

        // Event Listeners para os botões
        nextBtn.addEventListener('click', () => {
            if (currentSlide < slides.length - 1) {
                showSlide(currentSlide + 1);
            }
        });

        prevBtn.addEventListener('click', () => {
            if (currentSlide > 0) {
                showSlide(currentSlide - 1);
            }
        });

        // Event Listeners para setas do teclado (bônus!)
        document.addEventListener('keydown', (event) => {
            if (event.key === 'ArrowRight' || event.key === ' ') {
                nextBtn.click(); // Simula clique no "Próximo"
            } else if (event.key === 'ArrowLeft') {
                prevBtn.click(); // Simula clique no "Anterior"
            }
        });

        showSlide(currentSlide); // Mostra o slide inicial