// Основные функции сайта

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    console.log('Сайт "АнтиСтресс-Экзамен" загружен!');
    
    // Инициализация графиков
    initCharts();
    
    // Инициализация табов
    initTabs();
    
    // Инициализация модального окна
    initModal();
    
    // Инициализация плавной прокрутки
    initSmoothScroll();
    
    // Инициализация кнопки "Наверх"
    initBackToTop();
    
    // Загрузка данных из Google Sheets (если настроено)
    // loadGoogleSheetsData();
    
    // Установка текущей даты
    setCurrentDate();
});

// Инициализация графиков
function initCharts() {
    // Данные для демонстрации
    const surveyData = {
        stressLevels: {
            labels: ['Очень сильный', 'Сильный', 'Умеренный', 'Слабый/нет'],
            data: [45, 40, 12, 3],
            colors: ['#ff6b6b', '#ffa726', '#42a5f5', '#66bb6a']
        },
        causes: {
            labels: ['Ожидания родителей', 'Не поступить в вуз', 'Неуверенность в знаниях', 'Нехватка времени', 'Страх предмета'],
            data: [72, 68, 65, 58, 45],
            colors: ['#5c6bc0', '#26a69a', '#ffca28', '#ff7043', '#ab47bc']
        },
        methods: {
            labels: ['Знают техники', 'Не знают техник'],
            data: [30, 70],
            colors: ['#66bb6a', '#ef5350']
        },
        effectiveness: {
            labels: ['Дыхание 4-7-8', 'Мышечная релаксация', 'Медитация', 'Физические упражнения', 'Планирование времени'],
            data: [85, 78, 65, 72, 68],
            colors: ['#5c6bc0', '#26a69a', '#ffca28', '#ff7043', '#ab47bc']
        }
    };
    
    // Создание диаграмм
    createPieChart('stressLevelChart', surveyData.stressLevels);
    createBarChart('causesChart', surveyData.causes, true);
    createDoughnutChart('methodsChart', surveyData.methods);
    createLineChart('effectivenessChart', surveyData.effectiveness);
}

// Создание круговой диаграммы
function createPieChart(canvasId, data) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    return new Chart(ctx, {
        type: 'pie',
        data: {
            labels: data.labels,
            datasets: [{
                data: data.data,
                backgroundColor: data.colors,
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

// Создание столбчатой диаграммы
function createBarChart(canvasId, data, horizontal = false) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    return new Chart(ctx, {
        type: 'bar',
        data: {
            labels: data.labels,
            datasets: [{
                label: '% учащихся',
                data: data.data,
                backgroundColor: data.colors,
                borderWidth: 1
            }]
        },
        options: {
            indexAxis: horizontal ? 'y' : 'x',
            responsive: true,
            scales: {
                x: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                },
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

// Создание кольцевой диаграммы
function createDoughnutChart(canvasId, data) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    return new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: data.labels,
            datasets: [{
                data: data.data,
                backgroundColor: data.colors,
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            cutout: '70%',
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// Создание линейной диаграммы
function createLineChart(canvasId, data) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    return new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.labels,
            datasets: [{
                label: 'Эффективность (%)',
                data: data.data,
                borderColor: '#5c6bc0',
                backgroundColor: 'rgba(92, 107, 192, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.3
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    });
}

// Инициализация табов
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('onclick').match(/'([^']+)'/)[1];
            
            // Убираем активный класс у всех кнопок
            tabButtons.forEach(btn => btn.classList.remove('active'));
            // Скрываем все содержимое табов
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Активируем текущую кнопку
            this.classList.add('active');
            // Показываем соответствующее содержимое
            document.getElementById(tabId).classList.add('active');
        });
    });
}

// Открытие таба по ID
function openTab(tabId) {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    // Убираем активный класс у всех кнопок
    tabButtons.forEach(btn => btn.classList.remove('active'));
    // Скрываем все содержимое табов
    tabContents.forEach(content => content.classList.remove('active'));
    
    // Активируем нужную кнопку
    document.querySelector(`.tab-btn[onclick*="${tabId}"]`).classList.add('active');
    // Показываем соответствующее содержимое
    document.getElementById(tabId).classList.add('active');
}

// Инициализация модального окна
function initModal() {
    const modal = document.getElementById('downloadModal');
    const closeBtn = document.querySelector('.close-modal');
    const cancelBtn = document.getElementById('cancelDownload');
    
    if (!modal) return;
    
    // Закрытие модального окна
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    cancelBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    // Закрытие при клике вне окна
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Инициализация плавной прокрутки
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Закрываем меню на мобильном (если есть)
                const mainNav = document.querySelector('.main-nav');
                if (mainNav && mainNav.classList.contains('active')) {
                    mainNav.classList.remove('active');
                }
                
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Инициализация кнопки "Наверх"
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    if (!backToTopBtn) return;
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopBtn.style.display = 'flex';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });
    
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Загрузка данных из Google Sheets
function loadGoogleSheetsData() {
    // Здесь должен быть код для загрузки данных из Google Sheets
    // Пример URL для веб-приложения Google Apps Script
    const scriptUrl = 'ВАШ_URL_GOOGLE_APPS_SCRIPT';
    
    fetch(scriptUrl)
        .then(response => response.json())
        .then(data => {
            console.log('Данные из Google Sheets:', data);
            updateChartsWithRealData(data);
        })
        .catch(error => {
            console.error('Ошибка загрузки данных:', error);
        });
}

// Обновление графиков реальными данными
function updateChartsWithRealData(data) {
    // Обновление графиков на основе реальных данных
    // Реализуйте в зависимости от структуры данных
}

// Установка текущей даты
function setCurrentDate() {
    const now = new Date();
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    const dateString = now.toLocaleDateString('ru-RU', options);
    
    const updateElements = document.querySelectorAll('#updateTime');
    updateElements.forEach(element => {
        if (element.textContent === 'Сегодня') {
            element.textContent = dateString;
        }
    });
}

// Функции для буклета

// Плавная прокрутка к разделам буклета
document.querySelectorAll('.nav-btn[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
});

// Функция поделиться буклетом
function shareBooklet() {
    if (navigator.share) {
        navigator.share({
            title: 'Буклет «На экзамен без волнения»',
            text: 'Практичные советы для подготовки к экзаменам без стресса',
            url: window.location.href
        })
        .then(() => console.log('Успешно поделились'))
        .catch((error) => console.log('Ошибка при использовании Web Share API:', error));
    } else {
        // Альтернатива для браузеров без поддержки Web Share API
        const shareUrl = `https://wa.me/?text=Посмотри%20этот%20полезный%20буклет%20по%20борьбе%20со%20стрессом:%20${encodeURIComponent(window.location.href)}`;
        window.open(shareUrl, '_blank');
    }
}

// Печать буклета
function printBooklet() {
    const printContent = document.querySelector('.booklet-content').innerHTML;
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
            <head>
                <title>Буклет «На экзамен без волнения»</title>
                <style>
                    body { font-family: Arial, sans-serif; line-height: 1.6; padding: 20px; }
                    .booklet-section { margin-bottom: 40px; break-inside: avoid; }
                    .tip-card { border: 1px solid #ddd; padding: 15px; margin-bottom: 20px; border-radius: 10px; }
                    h1, h2, h3 { color: #2c3e50; }
                    @media print {
                        .no-print { display: none; }
                        .booklet-section { break-inside: avoid; }
                    }
                </style>
            </head>
            <body>
                <h1>Буклет «На экзамен без волнения»</h1>
                ${printContent}
                <p class="no-print">Советы подготовлены Паластровой Юлией, МАОУ СОШ №63 г. Тюмень</p>
            </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
    printWindow.close();
}

// Скачивание шаблонов
function downloadTemplate(templateType) {
    const modal = document.getElementById('downloadModal');
    const confirmBtn = document.getElementById('confirmDownload');
    
    modal.style.display = 'flex';
    
    // Обработчик для кнопки подтверждения
    confirmBtn.onclick = function() {
        let fileName, fileUrl;
        
        switch(templateType) {
            case 'weekly':
                fileName = 'недельный_планировщик.pdf';
                fileUrl = '#'; // Замените на реальный URL
                break;
            case 'checklist':
                fileName = 'чек_лист_подготовки.pdf';
                fileUrl = '#'; // Замените на реальный URL
                break;
            case 'repetition':
                fileName = 'план_повторения.pdf';
                fileUrl = '#'; // Замените на реальный URL
                break;
            default:
                fileName = 'шаблон.pdf';
                fileUrl = '#';
        }
        
        // Создание ссылки для скачивания
        const link = document.createElement('a');
        link.href = fileUrl;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        modal.style.display = 'none';
    };
}

// Обновление данных
function loadRealData() {
    const btn = document.querySelector('.btn-refresh');
    const updateTime = document.getElementById('updateTime');
    
    // Визуальная обратная связь
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Обновление...';
    btn.disabled = true;
    
    // Имитация загрузки данных
    setTimeout(() => {
        const now = new Date();
        const options = { 
            hour: '2-digit', 
            minute: '2-digit',
            second: '2-digit'
        };
        const timeString = now.toLocaleTimeString('ru-RU', options);
        
        updateTime.textContent = `сегодня в ${timeString}`;
        
        btn.innerHTML = '<i class="fas fa-sync-alt"></i> Обновить данные';
        btn.disabled = false;
        
        // Показать уведомление
        showNotification('Данные успешно обновлены!', 'success');
    }, 1500);
}

// Показать уведомление
function showNotification(message, type = 'info') {
    // Создаем элемент уведомления
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Стили для уведомления
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#2ecc71' : '#3498db'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 1001;
        animation: slideIn 0.3s, fadeOut 0.3s 2.7s;
    `;
    
    // Добавляем анимации
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Удаляем уведомление через 3 секунды
    setTimeout(() => {
        notification.remove();
        style.remove();
    }, 3000);
}

// Подсветка активного раздела при прокрутке
function highlightActiveSection() {
    const sections = document.querySelectorAll('.booklet-section');
    const navButtons = document.querySelectorAll('.nav-btn[href^="#"]');
    
    let currentSection = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 150)) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navButtons.forEach(button => {
        button.classList.remove('active');
        if (button.getAttribute('href') === `#${currentSection}`) {
            button.classList.add('active');
        }
    });
}

// Добавляем событие прокрутки для подсветки
window.addEventListener('scroll', highlightActiveSection);

// Загрузка данных из Google Forms (через Google Sheets)
// Эта функция требует настройки Google Apps Script
async function loadFormResponses() {
    try {
        // Замените на URL вашего Google Apps Script веб-приложения
        const scriptUrl = 'ВАШ_URL_GOOGLE_APPS_SCRIPT_WEB_APP';
        
        const response = await fetch(scriptUrl);
        const data = await response.json();
        
        // Обновление статистики на сайте
        updateStatistics(data);
        
    } catch (error) {
        console.error('Ошибка загрузки данных:', error);
        // Используем демо-данные в случае ошибки
        useDemoData();
    }
}

// Обновление статистики на основе данных
function updateStatistics(data) {
    // Реализуйте обновление статистики на сайте
    // в зависимости от структуры ваших данных
    console.log('Обновление статистики:', data);
}

// Использование демо-данных
function useDemoData() {
    console.log('Используются демо-данные');
    // Можно добавить визуальный индикатор, что данные демонстрационные
}

// Автоматическое обновление данных каждые 5 минут
setInterval(loadRealData, 5 * 60 * 1000);