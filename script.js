// Função para alternar o acordeão (tool-card)
function toggleAccordion(header) {
    const content = header.nextElementSibling;
    const icon = header.querySelector('.tool-card-icon');

    // Fecha todos os outros acordeões (opcional, mas mantém a página limpa)
    document.querySelectorAll('.tool-card-header').forEach(h => {
        if (h !== header && h.classList.contains('active')) {
            h.classList.remove('active');
            h.nextElementSibling.classList.remove('open');
            h.querySelector('.tool-card-icon').style.transform = 'rotate(0deg)';
        }
    });

    // Abre/Fecha o acordeão clicado
    header.classList.toggle('active');
    content.classList.toggle('open');
    icon.style.transform = header.classList.contains('active') ? 'rotate(180deg)' : 'rotate(0deg)';
}

/* ================================
   BARRA LATERAL - CATEGORIA ATIVA
================================ */

const categoryLinks = document.querySelectorAll(".category-rail-link");

const categorySections = document.querySelectorAll(
    ".content-body section[id]"
);

function atualizarCategoriaAtiva() {
    let secaoAtual = "";

    categorySections.forEach((section) => {
        const sectionTop = section.offsetTop - 200;

        if (window.scrollY >= sectionTop) {
            secaoAtual = section.id;
        }
    });

    categoryLinks.forEach((link) => {
        link.classList.remove("active");

        if (link.dataset.section === secaoAtual) {
            link.classList.add("active");
        }
    });

    const chatsSection = document.querySelector("#chats");

    if (chatsSection) {
        const chatsPosition = chatsSection.offsetTop - 200;

        if (window.scrollY >= chatsPosition) {
            document.querySelector(".category-rail").classList.add("visible");
        } else {
            document.querySelector(".category-rail").classList.remove("visible");
        }
    }
}

window.addEventListener("scroll", atualizarCategoriaAtiva);

categoryLinks.forEach((link) => {
    link.addEventListener("click", function (event) {
        event.preventDefault();

        const targetId = this.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            const offset = 120;

            const elementPosition =
                targetSection.getBoundingClientRect().top + window.scrollY;

            const offsetPosition = elementPosition - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }

        categoryLinks.forEach((item) => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});

atualizarCategoriaAtiva();

// Anexa event listeners para todos os cabeçalhos de acordeão
document.querySelectorAll('.tool-card-header').forEach(header => {
    header.addEventListener('click', function () {
        toggleAccordion(this);
    });
});

// Função para rolagem suave dos cards de navegação
document.querySelectorAll('.nav-cards-grid .nav-card').forEach(card => {
    card.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
            // Ajuste para o navbar fixo (70px)
            const offset = 110;
            const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
            const offsetPosition = elementPosition - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

function rolarParaIntroducao() {
    const destino = document.getElementById('introducao');
    const inicio = window.scrollY;

    const navbar = document.querySelector('.navbar');
    const alturaNavbar = navbar ? navbar.offsetHeight : 0;

    const fim = destino.getBoundingClientRect().top
        + window.scrollY
        - alturaNavbar
        - 20;

    const distancia = fim - inicio;
    const duracao = 1;
    let tempoInicial = null;

    function animar(tempoAtual) {
        if (!tempoInicial) tempoInicial = tempoAtual;

        const progresso = Math.min(
            (tempoAtual - tempoInicial) / duracao,
            1
        );

        const suavizacao = progresso < 0.5
            ? 4 * progresso * progresso * progresso
            : 1 - Math.pow(-2 * progresso + 2, 3) / 2;

        window.scrollTo(
            0,
            inicio + distancia * suavizacao
        );

        if (progresso < 1) {
            requestAnimationFrame(animar);
        }
    }

    requestAnimationFrame(animar);
}

// Adiciona o script para o botão "Voltar ao Topo" (Back to Top)
// Nota: O script original do index.html já tem um botão de scroll-to-top,
// mas o CSS e a lógica do guia.html são diferentes. Vamos usar a lógica
// do guia.html e o CSS que foi movido para styles.css.

// Criação do botão (se já não existir um com a mesma lógica)
if (!document.querySelector('.back-to-top')) {
    const backToTopButton = document.createElement('button');
    backToTopButton.className = 'back-to-top';
    backToTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopButton.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
    document.body.appendChild(backToTopButton);

    window.onscroll = function () {
        // Usa document.documentElement.scrollTop para maior compatibilidade
        if (document.documentElement.scrollTop > 200) {
            backToTopButton.classList.add('visible');
        } else {
            backToTopButton.classList.remove('visible');
        }
    };
}
