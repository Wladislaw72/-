// survey.js - Логика опросника и диаграмм

// Данные для графиков (из проекта Юлии)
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

// Инициализация графиков при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    initCharts();
    loadSurveyData();
    updateParticipantCount();
    
    // Обработчик отправки формы
    document.getElementById('surveyForm').addEventListener('submit', handleFormSubmit);
});

// Создание диаграмм
function initCharts() {
    // Диаграмма 1: Уровень стресса (круговая)
    const stressCtx = document.getElementById('stressLevelChart').getContext('2d');
    new Chart(stressCtx, {
        type: 'pie',
        data: {
            labels: surveyData.stressLevels.labels,
            datasets: [{
                data: surveyData.stressLevels.data,
                backgroundColor: surveyData.stressLevels.colors,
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
    
    // Диаграмма 2: Причины стресса (горизонтальная столбчатая)
    const causesCtx = document.getElementById('causesChart').getContext('2d');
    new Chart(causesCtx, {
        type: 'bar',
        data: {
            labels: surveyData.causes.labels,
            datasets: [{
                label: '% учащихся',
                data: surveyData.causes.data,
                backgroundColor: surveyData.causes.colors,
                borderWidth: 1
            }]
        },
        options: {
            indexAxis: 'y',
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
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
    
    // Диаграмма 3: Знание методов (кольцевая)
    const methodsCtx = document.getElementById('methodsChart').getContext('2d');
    new Chart(methodsCtx, {
        type: 'doughnut',
        data: {
            labels: surveyData.methods.labels,
            datasets: [{
                data: surveyData.methods.data,
                backgroundColor: surveyData.methods.colors,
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
    
    // Диаграмма 4: Эффективность техник (линейная)
    const effectivenessCtx = document.getElementById('effectivenessChart').getContext('2d');
    new Chart(effectivenessCtx, {
        type: 'line',
        data: {
            labels: surveyData.effectiveness.labels,
            datasets: [{
                label: 'Эффективность (%)',
                data: surveyData.effectiveness.data,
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

// Логика многошаговой формы
function nextStep(step) {
    document.querySelectorAll('.form-step').forEach(step => {
        step.classList.remove('active');
    });
    document.getElementById('step' + step).classList.add('active');
}

function prevStep(step) {
    document.querySelectorAll('.form-step').forEach(step => {
        step.classList.remove('active');
    });
    document.getElementById('step' + step).classList.add('active');
}

// Обработка отправки формы
function handleFormSubmit(event) {
    event.preventDefault();
    
    // Сбор данных формы
    const formData = {
        stressLevel: document.querySelector('input[name="stressLevel"]:checked')?.value,
        causes: Array.from(document.querySelectorAll('input[name="causes"]:checked')).map(cb => cb.value),
        methods: document.querySelector('input[name="methods"]:checked')?.value,
        needResource: document.querySelector('input[name="needResource"]:checked')?.value,
        grade: document.querySelector('input[name="grade"]:checked')?.value,
        timestamp: new Date().toISOString()
    };
    
    // Сохранение в localStorage
    saveSurveyResponse(formData);
    
    // Показ результатов
    showSurveyResults(formData);
    
    // Показать экран благодарности
    document.getElementById('surveyForm').style.display = 'none';
    document.getElementById('surveyResult').style.display = 'block';
}

// Сохранение ответа в localStorage
function saveSurveyResponse(response) {
    let responses = JSON.parse(localStorage.getItem('stressSurveyResponses') || '[]');
    responses.push(response);
    localStorage.setItem('stressSurveyResponses', JSON.stringify(responses));
    updateParticipantCount();
}

// Загрузка данных опроса из localStorage
function loadSurveyData() {
    const responses = JSON.parse(localStorage.getItem('stressSurveyResponses') || '[]');
    return responses;
}

// Обновление счётчика участников
function updateParticipantCount() {
    const responses = loadSurveyData();
    document.getElementById('participantCount').textContent = responses.length;
}

// Показать персональные результаты
function showSurveyResults(formData) {
    const personalResults = document.getElementById('personalResults');
    
    // Текстовые описания для значений
    const stressLevelText = {
        'very-high': 'Очень высокий уровень стресса',
        'high': 'Высокий уровень стресса',
        'medium': 'Средний уровень стресса',
        'low': 'Низкий уровень стресса',
        'none': 'Отсутствие стресса'
    };
    
    const methodsText = {
        'none': 'Вы не знаете методов борьбы со стрессом',
        'breathing': 'Вы владеете дыхательными упражнениями',
        'sport': 'Вы используете физические упражнения',
        'meditation': 'Вы практикуете медитацию',
        'planning': 'Вы используете планирование времени'
    };
    
    const needResourceText = {
        'yes': 'Вы считаете, что ресурс по борьбе со стрессом нужен',
        'maybe': 'Вы считаете, что ресурс может пригодиться',
        'no': 'Вы считаете, что ресурс не нужен'
    };
    
    // Формируем HTML с результатами
    let html = `
        <div class="personal-stat">
            <strong>Уровень стресса:</strong> ${stressLevelText[formData.stressLevel] || 'Не указано'}
        </div>
        <div class="personal-stat">
            <strong>Основные причины:</strong> ${formData.causes.length > 0 ? formData.causes.length + ' причин выбрано' : 'Не указано'}
        </div>
        <div class="personal-stat">
            <strong>Методы борьбы:</strong> ${methodsText[formData.methods] || 'Не указано'}
        </div>
        <div class="personal-stat">
            <strong>Оценка ресурса:</strong> ${needResourceText[formData.needResource] || 'Не указано'}
        </div>
        <div class="personal-stat">
            <strong>Класс:</strong> ${formData.grade || 'Не указано'}
        </div>
    `;
    
    personalResults.innerHTML = html;
}

// Перезапуск опроса
function restartSurvey() {
    // Сброс формы
    document.getElementById('surveyForm').reset();
    document.querySelectorAll('.form-step').forEach(step => {
        step.classList.remove('active');
    });
    document.getElementById('step1').classList.add('active');
    
    // Показать форму, скрыть результаты
    document.getElementById('surveyForm').style.display = 'block';
    document.getElementById('surveyResult').style.display = 'none';
}

// Экспорт данных (для демонстрации)
function exportSurveyData() {
    const responses = loadSurveyData();
    const dataStr = JSON.stringify(responses, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'данные_опроса_стресс.json';
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
}

// Статистика по всем ответам (для учителя/администратора)
function showAllStatistics() {
    const responses = loadSurveyData();
    
    if (responses.length === 0) {
        alert('Нет данных для анализа');
        return;
    }
    
    // Анализ данных
    let stats = {
        total: responses.length,
        stressLevels: {},
        methods: {},
        needResource: {},
        grades: {}
    };
    
    responses.forEach(response => {
        // Уровень стресса
        stats.stressLevels[response.stressLevel] = (stats.stressLevels[response.stressLevel] || 0) + 1;
        
        // Методы
        stats.methods[response.methods] = (stats.methods[response.methods] || 0) + 1;
        
        // Нужен ли ресурс
        stats.needResource[response.needResource] = (stats.needResource[response.needResource] || 0) + 1;
        
        // Класс
        stats.grades[response.grade] = (stats.grades[response.grade] || 0) + 1;
    });
    
    // Показ статистики
    let statsHtml = `
        <h3>Статистика по всем ответам (${stats.total} участников)</h3>
        <p><strong>Распределение по классам:</strong></p>
        <ul>
            ${Object.entries(stats.grades).map(([grade, count]) => 
                `<li>${grade} класс: ${count} чел. (${Math.round(count/stats.total*100)}%)</li>`
            ).join('')}
        </ul>
        
        <p><strong>Нужен ли ресурс по борьбе со стрессом:</strong></p>
        <ul>
            ${Object.entries(stats.needResource).map(([type, count]) => 
                `<li>${type === 'yes' ? 'Да' : type === 'maybe' ? 'Возможно' : 'Нет'}: 
                ${count} чел. (${Math.round(count/stats.total*100)}%)</li>`
            ).join('')}
        </ul>
        
        <button onclick="exportSurveyData()" class="btn-export">
            <i class="fas fa-download"></i> Экспортировать все данные (JSON)
        </button>
    `;
    
    // Создаем модальное окно для статистики
    const modal = document.createElement('div');
    modal.className = 'stats-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Полная статистика опроса</h3>
                <button onclick="this.parentElement.parentElement.parentElement.remove()" class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                ${statsHtml}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);