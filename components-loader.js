// Components Loader for Motion Master
// This script loads HTML components dynamically

class ComponentLoader {
    constructor() {
        this.components = {
            'basics': 'components/basics.html',
            'comparison': 'components/comparison.html',
            'principles': 'components/principles.html',
            'tools': 'components/tools.html',
            'about': 'components/about.html'
        };
        this.loadedComponents = new Set();
    }

    async loadComponent(componentName) {
        if (this.loadedComponents.has(componentName)) {
            return;
        }

        try {
            const response = await fetch(this.components[componentName]);
            if (!response.ok) {
                throw new Error(`Failed to load component: ${componentName}`);
            }

            const html = await response.text();
            const container = document.getElementById('sections-container');

            // Create a temporary div to parse the HTML
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = html;

            // Append the section to the container
            while (tempDiv.firstChild) {
                container.appendChild(tempDiv.firstChild);
            }

            this.loadedComponents.add(componentName);
            console.log(`Component ${componentName} loaded successfully`);
        } catch (error) {
            console.error(`Error loading component ${componentName}:`, error);
        }
    }

    async loadAllComponents() {
        const loadPromises = Object.keys(this.components).map(componentName =>
            this.loadComponent(componentName)
        );

        await Promise.all(loadPromises);
        console.log('All components loaded successfully');
    }

    // Load component when user navigates to it
    loadOnNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');

        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const href = link.getAttribute('href');
                const sectionId = href.substring(1); // Remove the #

                if (this.components[sectionId]) {
                    this.loadComponent(sectionId).then(() => {
                        // Scroll to the section after loading
                        const section = document.getElementById(sectionId);
                        if (section) {
                            section.scrollIntoView({ behavior: 'smooth' });
                        }
                    });
                }
            });
        });
    }
}

// Initialize the component loader when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const loader = new ComponentLoader();

    // Load all components initially
    loader.loadAllComponents();

    // Set up navigation-based loading
    loader.loadOnNavigation();

    // Make loader globally available for debugging
    window.componentLoader = loader;
});

// Fallback: Load all components immediately if the above doesn't work
window.addEventListener('load', () => {
    if (!window.componentLoader || window.componentLoader.loadedComponents.size === 0) {
        console.log('Fallback: Loading all components immediately');
        const loader = new ComponentLoader();
        loader.loadAllComponents();
    }
});
