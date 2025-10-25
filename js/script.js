// Menu toggle para mobile
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.navbar ul');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ✅ NOVO: Máscara de Telefone
const phoneMask = IMask(document.getElementById('phone'), {
    mask: '(00) 00000-0000'
});

// ✅ ATUALIZADO: Formulário de contato com loading
const contactForm = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // ✅ NOVO: Loading no botão
    const submitBtn = contactForm.querySelector('.btn-submit');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviando...';
    
    // Enviar formulário via EmailJS
    emailjs.sendForm('service_yem3w4o', 'template_f33i8ma', contactForm)
        .then(function(response) {
            console.log('Sucesso!', response.status, response.text);
            
            // Restaurar botão
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
            
            // Mostrar mensagem de sucesso
            successMessage.classList.add('show');
            
            // Limpar formulário
            contactForm.reset();
            
            // Esconder mensagem após 5 segundos
            setTimeout(() => {
                successMessage.classList.remove('show');
            }, 5000);
        }, function(error) {
            console.error('Erro ao enviar:', error);
            
            // Restaurar botão
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
            
            alert('Erro ao enviar mensagem. Por favor, tente novamente ou entre em contato pelo WhatsApp.');
        });
});

// Smooth scroll para links de navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Destacar link ativo na navegação
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            document.querySelectorAll('.navbar a').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.style.color = 'var(--color-accent)';
                } else {
                    link.style.color = '';
                }
            });
        }
    });
});
