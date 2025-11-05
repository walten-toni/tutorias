document.addEventListener('DOMContentLoaded', () => {
    // 1. Funcionalidad de Acordeón (FAQ)
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.closest('.accordion-item');
            
            // Cierra otros items abiertos, si los hay
            document.querySelectorAll('.accordion-item.open').forEach(openItem => {
                if (openItem !== item) {
                    openItem.classList.remove('open');
                }
            });

            // Abre o cierra el item actual
            item.classList.toggle('open');
        });
    });

    // 2. Funcionalidad de Filtrado por Categoría
    const filterButtons = document.querySelectorAll('.filter-btn');
    const accordionItems = document.querySelectorAll('.accordion-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filterValue = button.dataset.filter;
            
            // 2.1 Actualiza el botón activo
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // 2.2 Aplica el filtro
            accordionItems.forEach(item => {
                const itemCategories = item.dataset.category.split(' ');
                
                if (filterValue === 'all' || itemCategories.includes(filterValue)) {
                    // Muestra el item
                    item.style.display = 'block';
                    // Opcional: Cierra el contenido al cambiar de filtro
                    item.classList.remove('open'); 
                } else {
                    // Oculta el item
                    item.style.display = 'none';
                }
            });
        });
    });
});