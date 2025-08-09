// Search functionality
document.addEventListener('DOMContentLoaded', function() {
    const searchForm = document.getElementById('search-form');
    const searchInput = document.getElementById('search-input');
    const resultsContainer = document.querySelector('.search-results-list .result-items');
    const loadingElement = document.querySelector('.loading-results');
    const noResultsElement = document.querySelector('.no-results');
    const resultsCount = document.querySelector('.results-count');
    const resultsTime = document.querySelector('.results-time');
    const categories = document.querySelectorAll('.category');

    // Initialize search if we're on the results page
    if (window.location.pathname.includes('search-results.html')) {
        const urlParams = new URLSearchParams(window.location.search);
        const query = urlParams.get('q');
        
        if (query && searchInput) {
            searchInput.value = query;
            performSearch(query);
        }

        // Handle category clicks
        categories.forEach(category => {
            category.addEventListener('click', function() {
                categories.forEach(c => c.classList.remove('active'));
                this.classList.add('active');
                if (searchInput.value.trim()) {
                    performSearch(searchInput.value.trim());
                }
            });
        });

        // Handle new searches
        if (searchForm) {
            searchForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const query = searchInput.value.trim();
                if (query) {
                    const newUrl = new URL(window.location.href);
                    newUrl.searchParams.set('q', query);
                    window.history.pushState({}, '', newUrl);
                    performSearch(query);
                }
            });
        }
    } else {
        // Main page search form
        if (searchForm) {
            searchForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const query = searchInput.value.trim();
                if (query) {
                    window.location.href = `search-results.html?q=${encodeURIComponent(query)}`;
                }
            });
        }
    }

    function performSearch(query) {
        if (!resultsContainer) return;

        // Show loading state
        loadingElement.classList.remove('hidden');
        noResultsElement.classList.add('hidden');
        resultsContainer.innerHTML = '';

        const startTime = performance.now();

        // Simulate search delay
        setTimeout(() => {
            const activeCategory = document.querySelector('.category.active');
            const categoryType = activeCategory ? activeCategory.textContent.toLowerCase() : 'all';
            
            const results = getMockResults(query, categoryType);
            displayResults(results);

            const endTime = performance.now();
            const searchTime = ((endTime - startTime) / 1000).toFixed(2);
            if (resultsTime) {
                resultsTime.textContent = `${searchTime} seconds`;
            }
        }, 500);
    }

    function getMockResults(query, category) {
        const allResults = [
            {
                type: 'person',
                title: 'John Smith',
                description: `Expert in ${query}`,
                department: 'Engineering',
                email: 'john.smith@company.com'
            },
            {
                type: 'document',
                title: `Report: ${query} Analysis`,
                description: 'Detailed analysis and findings',
                date: '2023-12-01',
                author: 'Technical Team'
            },
            {
                type: 'event',
                title: `${query} Workshop`,
                description: 'Interactive learning session',
                date: '2023-12-15',
                location: 'Main Conference Room'
            },
            {
                type: 'project',
                title: `${query} Implementation`,
                description: 'Ongoing development project',
                status: 'In Progress',
                team: 'Development Team'
            }
        ];

        return category === 'all' 
            ? allResults 
            : allResults.filter(result => result.type === category.slice(0, -1));
    }

    function displayResults(results) {
        loadingElement.classList.add('hidden');
        resultsContainer.innerHTML = '';

        if (results.length === 0) {
            noResultsElement.classList.remove('hidden');
            if (resultsCount) resultsCount.textContent = '0 results';
            return;
        }

        if (resultsCount) {
            resultsCount.textContent = `${results.length} result${results.length === 1 ? '' : 's'}`;
        }

        results.forEach(result => {
            const resultElement = createResultElement(result);
            resultsContainer.appendChild(resultElement);
        });
    }

    function createResultElement(result) {
        const div = document.createElement('div');
        div.className = 'result-item';

        let metaInfo = '';
        switch (result.type) {
            case 'person':
                metaInfo = `<div class="meta-info">
                    <i class="fas fa-building"></i> ${result.department} | 
                    <i class="fas fa-envelope"></i> ${result.email}
                </div>`;
                break;
            case 'document':
                metaInfo = `<div class="meta-info">
                    <i class="fas fa-calendar"></i> ${result.date} | 
                    <i class="fas fa-user"></i> ${result.author}
                </div>`;
                break;
            case 'event':
                metaInfo = `<div class="meta-info">
                    <i class="fas fa-calendar"></i> ${result.date} | 
                    <i class="fas fa-map-marker-alt"></i> ${result.location}
                </div>`;
                break;
            case 'project':
                metaInfo = `<div class="meta-info">
                    <i class="fas fa-info-circle"></i> ${result.status} | 
                    <i class="fas fa-users"></i> ${result.team}
                </div>`;
                break;
        }

        div.innerHTML = `
            <h3>${result.title}</h3>
            <p>${result.description}</p>
            ${metaInfo}
        `;

        return div;
    }
});
