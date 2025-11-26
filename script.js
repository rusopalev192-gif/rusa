document.addEventListener('DOMContentLoaded', function() {
    initThemeChanger();
    initGallery();
    initAccordion();
    initProgressBar();
    initAnimatedTitle();
});

function initThemeChanger() {
    const changeThemeBtn = document.getElementById('changeThemeBtn');
    const body = document.body;
    
    const themes = [
        'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
        'linear-gradient(135deg, #8360c3 0%, #2ebf91 100%)',
        'linear-gradient(135deg, #eb3349 0%, #f45c43 100%)'
    ];
    
    let currentTheme = 0;
    
    changeThemeBtn.addEventListener('click', function() {
        currentTheme = (currentTheme + 1) % themes.length;
        body.style.background = themes[currentTheme];
    });
}

function initGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    const searchInput = document.getElementById('searchInput');
    const shuffleBtn = document.getElementById('shuffleBtn');
    const galleryItems = Array.from(galleryGrid.children);
    
    // Поиск по галерее
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        
        galleryItems.forEach(item => {
            const itemName = item.getAttribute('data-name').toLowerCase();
            if (itemName.includes(searchTerm)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
    
    // Перемешивание элементов галереи
    shuffleBtn.addEventListener('click', function() {
        // Простой способ перемешать
        const shuffled = galleryItems.sort(() => Math.random() - 0.5);
        
        // Очищаем и добавляем обратно в перемешанном порядке
        galleryGrid.innerHTML = '';
        shuffled.forEach(item => {
            galleryGrid.appendChild(item);
        });
    });
}

function initAccordion() {
    const accordionItems = document.querySelectorAll('.accordion-item');
    
    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        const content = item.querySelector('.accordion-content');
        const icon = item.querySelector('.accordion-icon');
        
        header.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Закрываем все элементы
            accordionItems.forEach(accItem => {
                accItem.classList.remove('active');
                accItem.querySelector('.accordion-content').style.maxHeight = null;
                accItem.querySelector('.accordion-icon').textContent = '+';
            });
            
            // Открываем текущий элемент, если он был закрыт
            if (!isActive) {
                item.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
                icon.textContent = '−';
            }
        });
    });
}

function initProgressBar() {
    const progressFill = document.getElementById('progressFill');
    const progressUp = document.getElementById('progressUp');
    const progressDown = document.getElementById('progressDown');
    
    let progress = 0;
    
    function updateProgress() {
        progressFill.style.width = progress + '%';
        progressFill.textContent = progress + '%';
    }
    
    progressUp.addEventListener('click', function() {
        if (progress < 100) {
            progress += 10;
            updateProgress();
        }
    });
    
    progressDown.addEventListener('click', function() {
        if (progress > 0) {
            progress -= 10;
            updateProgress();
        }
    });
    
    updateProgress();
}

function initAnimatedTitle() {
    const heroTitle = document.getElementById('heroTitle');
    const texts = [
        'Добро пожаловать!',
        'Изучаем веб-разработку',
        'Создаем интерактивность'
    ];
    let currentIndex = 0;
    
    function changeTitle() {
        heroTitle.style.opacity = '0';
        heroTitle.style.transform = 'translateY(-20px)';
        
        setTimeout(() => {
            currentIndex = (currentIndex + 1) % texts.length;
            heroTitle.textContent = texts[currentIndex];
            heroTitle.style.opacity = '1';
            heroTitle.style.transform = 'translateY(0)';
        }, 300);
    }
    
    // Меняем заголовок каждые 3 секунды
    setInterval(changeTitle, 3000);
}