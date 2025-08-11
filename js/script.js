// HashBR - JavaScript Functionality

// DOM Elements
const navToggle = document.getElementById('nav-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');

// Data for Airdrops
const airdropsData = [
    {
        id: 1,
        title: "Arbitrum Odyssey",
        description: "Complete tarefas na rede Arbitrum para ganhar NFTs e possíveis tokens",
        category: "layer2",
        status: "active",
        difficulty: "Médio",
        reward: "NFT + Tokens",
        link: "https://arbitrum.io",
        image: "images/ZQhsBfrFCbES.jpg"
    },
    {
        id: 2,
        title: "Polygon zkEVM Airdrop",
        description: "Use a nova zkEVM do Polygon para ser elegível ao airdrop",
        category: "layer2",
        status: "active",
        difficulty: "Fácil",
        reward: "MATIC",
        link: "https://polygon.technology",
        image: "images/HMkjqpci15df.jpg"
    },
    {
        id: 3,
        title: "Uniswap V4 Testnet",
        description: "Teste a nova versão do Uniswap na testnet",
        category: "defi",
        status: "coming",
        difficulty: "Médio",
        reward: "UNI",
        link: "https://uniswap.org",
        image: "images/ucH7vcaHUuO4.jpg"
    },
    {
        id: 4,
        title: "Immutable X Gaming",
        description: "Jogue games na plataforma Immutable X",
        category: "gaming",
        status: "active",
        difficulty: "Fácil",
        reward: "IMX",
        link: "https://immutable.com",
        image: "images/6FIRrxCCco43.jpg"
    },
    {
        id: 5,
        title: "OpenSea Pro Beta",
        description: "Use a nova versão profissional do OpenSea",
        category: "nft",
        status: "active",
        difficulty: "Fácil",
        reward: "NFT",
        link: "https://opensea.io",
        image: "images/wroVgUk6Ixcf.jpg"
    },
    {
        id: 6,
        title: "Compound V3 Lending",
        description: "Faça empréstimos na nova versão do Compound",
        category: "defi",
        status: "active",
        difficulty: "Difícil",
        reward: "COMP",
        link: "https://compound.finance",
        image: "images/akDISShgz2X3.png"
    }
];

// Data for Blog Posts
const blogData = [
    {
        id: 1,
        title: "As 6 Principais Tendências Web3 para 2025",
        excerpt: "Descubra as tendências que vão moldar o futuro da Web3 e como se preparar para elas.",
        category: "web3",
        date: "2025-01-08",
        image: "images/wroVgUk6Ixcf.jpg",
        content: "O mundo Web3 está em constante evolução..."
    },
    {
        id: 2,
        title: "História Completa do Ethereum",
        excerpt: "Uma jornada pela evolução da segunda maior criptomoeda do mundo.",
        category: "ethereum",
        date: "2025-01-05",
        image: "images/akDISShgz2X3.png",
        content: "O Ethereum foi criado por Vitalik Buterin..."
    },
    {
        id: 3,
        title: "Guia Completo de DeFi para Iniciantes",
        excerpt: "Aprenda tudo sobre finanças descentralizadas e como começar.",
        category: "defi",
        date: "2025-01-03",
        image: "images/HMkjqpci15df.jpg",
        content: "DeFi, ou Finanças Descentralizadas..."
    },
    {
        id: 4,
        title: "Bitcoin: Análise Técnica e Perspectivas",
        excerpt: "Análise detalhada do Bitcoin e suas perspectivas para 2025.",
        category: "bitcoin",
        date: "2025-01-01",
        image: "images/AMxygWON4uDx.jpg",
        content: "O Bitcoin continua sendo a principal criptomoeda..."
    },
    {
        id: 5,
        title: "NFTs: O Futuro dos Ativos Digitais",
        excerpt: "Como os NFTs estão revolucionando a propriedade digital.",
        category: "nft",
        date: "2024-12-28",
        image: "images/6FIRrxCCco43.jpg",
        content: "Os NFTs representam uma nova forma de propriedade..."
    },
    {
        id: 6,
        title: "Estratégias de Trading em Criptomoedas",
        excerpt: "Técnicas e estratégias para trading de criptomoedas.",
        category: "trading",
        date: "2024-12-25",
        image: "images/0tg09gg2Lz1M.jpeg",
        content: "O trading de criptomoedas requer conhecimento..."
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeCounters();
    loadAirdrops();
    loadBlogPosts();
    initializeFilters();
    initializeSearch();
});

// Navigation functionality
function initializeNavigation() {
    // Mobile menu toggle
    navToggle.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
        
        // Animate hamburger menu
        const bars = navToggle.querySelectorAll('span');
        bars.forEach((bar, index) => {
            if (mobileMenu.classList.contains('hidden')) {
                bar.style.transform = 'rotate(0deg)';
                bar.style.opacity = '1';
            } else {
                if (index === 0) bar.style.transform = 'rotate(45deg) translate(5px, 5px)';
                if (index === 1) bar.style.opacity = '0';
                if (index === 2) bar.style.transform = 'rotate(-45deg) translate(7px, -6px)';
            }
        });
    });

    // Navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetSection = this.getAttribute('data-section');
            showSection(targetSection);
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Close mobile menu
            mobileMenu.classList.add('hidden');
        });
    });

    // Footer links
    document.querySelectorAll('footer a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetSection = this.getAttribute('href').substring(1);
            showSection(targetSection);
        });
    });
}

// Show specific section
function showSection(sectionName) {
    sections.forEach(section => {
        if (section.id === sectionName) {
            section.classList.remove('hidden');
            section.classList.add('active');
        } else {
            section.classList.add('hidden');
            section.classList.remove('active');
        }
    });

    // Update URL without page reload
    history.pushState(null, null, `#${sectionName}`);
}

// Counter animation
function initializeCounters() {
    const counters = document.querySelectorAll('[data-target]');
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    };

    // Intersection Observer for counter animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    });

    counters.forEach(counter => observer.observe(counter));
}

// Load airdrops
function loadAirdrops(filter = 'all') {
    const airdropsGrid = document.getElementById('airdrops-grid');
    if (!airdropsGrid) return;

    const filteredAirdrops = filter === 'all' 
        ? airdropsData 
        : airdropsData.filter(airdrop => airdrop.category === filter);

    airdropsGrid.innerHTML = filteredAirdrops.map(airdrop => `
        <div class="bg-dark-card rounded-xl overflow-hidden hover:transform hover:scale-105 transition-all duration-300 border border-dark-border hover:border-crypto-orange">
            <img src="${airdrop.image}" alt="${airdrop.title}" class="w-full h-48 object-cover">
            <div class="p-6">
                <div class="flex justify-between items-start mb-3">
                    <h3 class="text-xl font-semibold">${airdrop.title}</h3>
                    <span class="text-sm px-2 py-1 rounded-full ${getStatusClass(airdrop.status)}">
                        ${getStatusText(airdrop.status)}
                    </span>
                </div>
                <p class="text-gray-400 mb-4">${airdrop.description}</p>
                <div class="flex justify-between items-center mb-4">
                    <span class="text-sm text-gray-500">Dificuldade: ${airdrop.difficulty}</span>
                    <span class="text-sm text-crypto-orange font-semibold">${airdrop.reward}</span>
                </div>
                <a href="${airdrop.link}" target="_blank" class="block w-full text-center px-4 py-2 bg-gradient-to-r from-crypto-orange to-yellow-500 text-black font-semibold rounded-lg hover:shadow-lg transition-all duration-300">
                    Participar
                </a>
            </div>
        </div>
    `).join('');
}

// Load blog posts
function loadBlogPosts(category = 'all', searchTerm = '') {
    const blogGrid = document.getElementById('blog-grid');
    if (!blogGrid) return;

    let filteredPosts = category === 'all' 
        ? blogData 
        : blogData.filter(post => post.category === category);

    if (searchTerm) {
        filteredPosts = filteredPosts.filter(post => 
            post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

    blogGrid.innerHTML = filteredPosts.map(post => `
        <article class="bg-dark-card rounded-xl overflow-hidden hover:transform hover:scale-105 transition-all duration-300 border border-dark-border">
            <img src="${post.image}" alt="${post.title}" class="w-full h-48 object-cover">
            <div class="p-6">
                <span class="inline-block px-3 py-1 bg-crypto-blue text-white text-sm font-semibold rounded-full mb-3">
                    ${getCategoryName(post.category)}
                </span>
                <h3 class="text-xl font-semibold mb-3">${post.title}</h3>
                <p class="text-gray-400 mb-4">${post.excerpt}</p>
                <div class="flex justify-between items-center">
                    <span class="text-sm text-gray-500">${formatDate(post.date)}</span>
                    <button class="text-crypto-orange hover:text-yellow-500 transition-colors duration-300 font-semibold">
                        Ler Mais
                    </button>
                </div>
            </div>
        </article>
    `).join('');
}

// Initialize filters
function initializeFilters() {
    // Airdrop filters
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active filter
            filterBtns.forEach(b => {
                b.classList.remove('active', 'bg-crypto-orange', 'text-black');
                b.classList.add('bg-dark-card', 'text-white');
            });
            this.classList.add('active', 'bg-crypto-orange', 'text-black');
            this.classList.remove('bg-dark-card', 'text-white');
            
            // Load filtered airdrops
            loadAirdrops(filter);
        });
    });

    // Blog category filters
    const categoryBtns = document.querySelectorAll('.category-btn');
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // Update active category
            categoryBtns.forEach(b => {
                b.classList.remove('active', 'bg-crypto-blue');
                b.classList.add('bg-dark-card');
            });
            this.classList.add('active', 'bg-crypto-blue');
            this.classList.remove('bg-dark-card');
            
            // Load filtered blog posts
            loadBlogPosts(category);
        });
    });
}

// Initialize search
function initializeSearch() {
    const searchInput = document.getElementById('blog-search');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value;
            const activeCategory = document.querySelector('.category-btn.active')?.getAttribute('data-category') || 'all';
            loadBlogPosts(activeCategory, searchTerm);
        });
    }
}

// Helper functions
function getStatusClass(status) {
    switch(status) {
        case 'active': return 'bg-green-500 text-black';
        case 'coming': return 'bg-yellow-500 text-black';
        case 'ended': return 'bg-red-500 text-white';
        default: return 'bg-gray-500 text-white';
    }
}

function getStatusText(status) {
    switch(status) {
        case 'active': return 'Ativo';
        case 'coming': return 'Em Breve';
        case 'ended': return 'Finalizado';
        default: return 'Desconhecido';
    }
}

function getCategoryName(category) {
    const categories = {
        'bitcoin': 'Bitcoin',
        'ethereum': 'Ethereum',
        'defi': 'DeFi',
        'nft': 'NFT',
        'trading': 'Trading',
        'web3': 'Web3'
    };
    return categories[category] || category;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Smooth scrolling for anchor links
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

// Handle browser back/forward buttons
window.addEventListener('popstate', function() {
    const hash = window.location.hash.substring(1) || 'home';
    showSection(hash);
});

// Initialize with home section or hash from URL
const initialSection = window.location.hash.substring(1) || 'home';
showSection(initialSection);

