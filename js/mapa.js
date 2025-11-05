document.addEventListener('DOMContentLoaded', () => {
    // Datos de los edificios (simulando una base de datos)
    const buildingData = {
        'D': {
            letter: 'D',
            name: 'Edificio D',
            description: 'Edificio de Desarrollo e Innovación',
            schedules: {
                morning: '07:00-14:00',
                afternoon: '14:00-21:00'
            },
            classrooms: ['D101', 'D102', 'D103', 'D201', 'D202', 'D203'],
            careers: [
                'Licenciatura en Ingeniería de Software',
                'TSU en Desarrollo de Software'
            ]
        },
        'G': {
            letter: 'G',
            name: 'Edificio G',
            description: 'Edificio de Gestión',
            schedules: {
                morning: '07:00-14:00',
                afternoon: '14:00-21:00'
            },
            classrooms: ['G101', 'G102', 'G103', 'G201', 'G202'],
            careers: [
                'Licenciatura en Administración',
                'TSU en Desarrollo de Negocios',
                'TSU en Contaduría'
            ]
        },
        'K': {
            letter: 'K',
            name: 'Edificio K',
            description: 'Edificio de Ciencias Básicas',
            schedules: {
                morning: '07:00-14:00',
                afternoon: '14:00-21:00'
            },
            classrooms: ['K101', 'K102', 'K201', 'K202', 'K301'],
            careers: [
                'Ciencias de los Materiales',
                'Física Aplicada'
            ]
        },
        'P': {
            letter: 'P',
            name: 'Edificio P',
            description: 'Laboratorios de Producción',
            schedules: {
                morning: '07:00-14:00',
                afternoon: '14:00-21:00'
            },
            classrooms: ['P101A', 'P101B', 'P201', 'P202', 'P301', 'P302', 'P401'],
            careers: [
                'Ingeniería en Producción',
                'TSU en Procesos Industriales'
            ]
        },
        'M': {
            letter: 'M',
            name: 'Edificio M',
            description: 'Medios Audiovisuales y Comunicación',
            schedules: {
                morning: '07:00-14:00',
                afternoon: '14:00-21:00'
            },
            classrooms: ['M101', 'M102', 'M103', 'M201'],
            careers: [
                'Licenciatura en Diseño Gráfico',
                'TSU en Multimedia'
            ]
        }
    };

    // Elementos del DOM donde mostraremos los detalles
    const detailLetter = document.getElementById('detail-letter');
    const detailTitle = document.getElementById('detail-title');
    const detailSubtitle = document.getElementById('detail-subtitle');
    const scheduleMorning = document.getElementById('schedule-morning');
    const scheduleAfternoon = document.getElementById('schedule-afternoon');
    const detailAulas = document.getElementById('detail-aulas');
    const detailCareers = document.getElementById('detail-careers');
    const careersSection = document.getElementById('careers-section');

    // Botones de los edificios en el mapa y en la lista inferior
    const buildingMarkers = document.querySelectorAll('.building-marker');
    const buildingListItems = document.querySelectorAll('.building-list-item');

    function updateBuildingDetails(buildingId) {
        const data = buildingData[buildingId];
        if (!data) return; // Si no hay datos, no hace nada

        // Actualiza el panel de detalles
        detailLetter.textContent = data.letter;
        detailTitle.textContent = data.name;
        detailSubtitle.textContent = data.description;
        scheduleMorning.textContent = data.schedules.morning;
        scheduleAfternoon.textContent = data.schedules.afternoon;

        // Actualiza las aulas
        detailAulas.innerHTML = ''; // Limpia las aulas anteriores
        data.classrooms.forEach(aula => {
            const span = document.createElement('span');
            span.classList.add('aula-tag');
            span.textContent = aula;
            detailAulas.appendChild(span);
        });

        // Actualiza las carreras
        detailCareers.innerHTML = ''; // Limpia las carreras anteriores
        if (data.careers && data.careers.length > 0) {
            careersSection.style.display = 'block'; // Muestra la sección de carreras
            data.careers.forEach(career => {
                const li = document.createElement('li');
                li.textContent = career;
                detailCareers.appendChild(li);
            });
        } else {
            careersSection.style.display = 'none'; // Oculta si no hay carreras
        }
    }

    function setActiveBuilding(buildingId) {
        // Remueve la clase 'active' de todos los marcadores y elementos de la lista
        buildingMarkers.forEach(marker => marker.classList.remove('active'));
        buildingListItems.forEach(item => item.classList.remove('active'));

        // Añade la clase 'active' al marcador y al elemento de la lista correspondiente
        document.querySelector(`.building-marker[data-building="${buildingId}"]`).classList.add('active');
        document.querySelector(`.building-list-item[data-building="${buildingId}"]`).classList.add('active');
    }

    // Event Listeners para los marcadores del mapa
    buildingMarkers.forEach(marker => {
        marker.addEventListener('click', () => {
            const buildingId = marker.dataset.building;
            updateBuildingDetails(buildingId);
            setActiveBuilding(buildingId);
        });
    });

    // Event Listeners para los elementos de la lista inferior
    buildingListItems.forEach(item => {
        item.addEventListener('click', () => {
            const buildingId = item.dataset.building;
            updateBuildingDetails(buildingId);
            setActiveBuilding(buildingId);
        });
    });

    // Cargar los detalles del Edificio D al cargar la página por defecto
    updateBuildingDetails('D');
    setActiveBuilding('D');
});