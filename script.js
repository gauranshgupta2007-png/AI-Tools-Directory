// List of categories (used for filtering)
const categories = ['Writing', 'Coding', 'Design', 'Video', 'Productivity'];

// Array of AI tools (easy to edit/add) - Now 50 tools total
const tools = [
    {
        name: "ChatGPT",
        description: "A powerful AI chatbot for generating text and answering questions.",
        category: "Writing",
        isFree: true,
        url: "https://chat.openai.com"
    },
    {
        name: "GitHub Copilot",
        description: "AI-powered code suggestions for developers.",
        category: "Coding",
        isFree: false,
        url: "https://github.com/features/copilot"
    },
    {
        name: "Midjourney",
        description: "Create stunning images from text prompts.",
        category: "Design",
        isFree: false,
        url: "https://www.midjourney.com"
    },
    {
        name: "Runway ML",
        description: "Edit videos with AI for effects and generation.",
        category: "Video",
        isFree: false,
        url: "https://runwayml.com"
    },
    {
        name: "Notion AI",
        description: "Boost productivity with AI writing and organization.",
        category: "Productivity",
        isFree: false,
        url: "https://www.notion.so/product/ai"
    },
    // New additions start here
    {
        name: "Gamma",
        description: "AI-powered presentation creator for stunning slides.",
        category: "Productivity",
        isFree: true,
        url: "https://gamma.app"
    },
    {
        name: "Blackbox",
        description: "AI coding assistant for faster development and debugging.",
        category: "Coding",
        isFree: true,
        url: "https://www.blackbox.ai"
    },
    {
        name: "Jasper",
        description: "AI writing tool for blogs, ads, and marketing copy.",
        category: "Writing",
        isFree: false,
        url: "https://www.jasper.ai"
    },
    {
        name: "Copy.ai",
        description: "Generate creative copy and content ideas instantly.",
        category: "Writing",
        isFree: true,
        url: "https://www.copy.ai"
    },
    {
        name: "Grammarly",
        description: "AI-powered writing assistant for grammar and style.",
        category: "Writing",
        isFree: true,
        url: "https://www.grammarly.com"
    },
    {
        name: "Replit",
        description: "Online IDE with AI code completion and collaboration.",
        category: "Coding",
        isFree: true,
        url: "https://replit.com"
    },
    {
        name: "Tabnine",
        description: "AI code autocomplete for multiple programming languages.",
        category: "Coding",
        isFree: true,
        url: "https://www.tabnine.com"
    },
    {
        name: "CodeWhisperer",
        description: "Amazon's AI tool for code suggestions in real-time.",
        category: "Coding",
        isFree: true,
        url: "https://aws.amazon.com/codewhisperer"
    },
    {
        name: "Canva Magic Studio",
        description: "AI design tools for images, text, and backgrounds.",
        category: "Design",
        isFree: true,
        url: "https://www.canva.com/magic-studio"
    },
    {
        name: "DALL-E",
        description: "OpenAI's image generator from text descriptions.",
        category: "Design",
        isFree: false,
        url: "https://openai.com/dall-e-2"
    },
    {
        name: "Stable Diffusion",
        description: "Open-source AI for creating and editing images.",
        category: "Design",
        isFree: true,
        url: "https://stability.ai"
    },
    {
        name: "Synthesia",
        description: "AI video creation with realistic avatars and voices.",
        category: "Video",
        isFree: false,
        url: "https://www.synthesia.io"
    },
    {
        name: "Pika Labs",
        description: "AI tool for generating and editing videos from text.",
        category: "Video",
        isFree: false,
        url: "https://www.pika.art"
    },
    {
        name: "Descript",
        description: "AI-powered video and audio editing with transcription.",
        category: "Video",
        isFree: true,
        url: "https://www.descript.com"
    },
    {
        name: "Zapier",
        description: "Automate workflows with AI integrations.",
        category: "Productivity",
        isFree: true,
        url: "https://zapier.com"
    },
    {
        name: "Todoist AI",
        description: "Smart task management with AI suggestions.",
        category: "Productivity",
        isFree: true,
        url: "https://todoist.com"
    },
    {
        name: "Writesonic",
        description: "AI content writer for articles and social media.",
        category: "Writing",
        isFree: true,
        url: "https://writesonic.com"
    },
    {
        name: "Rytr",
        description: "AI writing assistant for various content types.",
        category: "Writing",
        isFree: true,
        url: "https://rytr.me"
    },
    {
        name: "Surfer SEO",
        description: "AI tool for optimizing content for search engines.",
        category: "Writing",
        isFree: false,
        url: "https://surferseo.com"
    },
    {
        name: "Visual Studio Code Copilot",
        description: "Integrated AI coding help in VS Code.",
        category: "Coding",
        isFree: false,
        url: "https://code.visualstudio.com/docs/copilot/overview"
    },
    {
        name: "Cursor",
        description: "AI-first code editor with chat and autocomplete.",
        category: "Coding",
        isFree: true,
        url: "https://cursor.sh"
    },
    {
        name: "Codeium",
        description: "Free AI code assistant for faster coding.",
        category: "Coding",
        isFree: true,
        url: "https://codeium.com"
    },
    {
        name: "Adobe Firefly",
        description: "AI-powered design tools for images and effects.",
        category: "Design",
        isFree: true,
        url: "https://www.adobe.com/products/firefly.html"
    },
    {
        name: "Leonardo AI",
        description: "Generate and edit images with advanced AI models.",
        category: "Design",
        isFree: true,
        url: "https://leonardo.ai"
    },
    {
        name: "Artbreeder",
        description: "Blend images and create art with AI.",
        category: "Design",
        isFree: true,
        url: "https://www.artbreeder.com"
    },
    {
        name: "VEED.IO",
        description: "AI video editor with subtitles and effects.",
        category: "Video",
        isFree: true,
        url: "https://www.veed.io"
    },
    {
        name: "Lumen5",
        description: "Turn text into videos with AI narration.",
        category: "Video",
        isFree: false,
        url: "https://lumen5.com"
    },
    {
        name: "InVideo",
        description: "AI video creation platform for marketers.",
        category: "Video",
        isFree: true,
        url: "https://invideo.io"
    },
    {
        name: "Microsoft Copilot",
        description: "AI assistant for productivity across Microsoft apps.",
        category: "Productivity",
        isFree: true,
        url: "https://www.microsoft.com/en-us/microsoft-copilot"
    },
    {
        name: "Otter.ai",
        description: "AI transcription and note-taking for meetings.",
        category: "Productivity",
        isFree: true,
        url: "https://otter.ai"
    },
    {
        name: "Fireflies.ai",
        description: "AI meeting recorder and summarizer.",
        category: "Productivity",
        isFree: true,
        url: "https://fireflies.ai"
    },
    {
        name: "ContentStudio",
        description: "AI social media management and content creation.",
        category: "Writing",
        isFree: false,
        url: "https://contentstudio.io"
    },
    {
        name: "QuillBot",
        description: "AI paraphrasing and grammar tool.",
        category: "Writing",
        isFree: true,
        url: "https://quillbot.com"
    },
    {
        name: "Hemingway",
        description: "AI writing app for clear and concise text.",
        category: "Writing",
        isFree: true,
        url: "https://hemingwayapp.com"
    },
    {
        name: "PyCharm AI",
        description: "AI-assisted coding in PyCharm IDE.",
        category: "Coding",
        isFree: false,
        url: "https://www.jetbrains.com/pycharm"
    },
    {
        name: "DeepCode",
        description: "AI code review and bug detection.",
        category: "Coding",
        isFree: false,
        url: "https://www.deepcode.ai"
    },
    {
        name: "Sourcery",
        description: "AI code refactoring and improvement tool.",
        category: "Coding",
        isFree: true,
        url: "https://sourcery.ai"
    },
    {
        name: "Figma AI",
        description: "AI plugins for design in Figma.",
        category: "Design",
        isFree: true,
        url: "https://www.figma.com"
    },
    {
        name: "Uizard",
        description: "AI design tool for wireframes and prototypes.",
        category: "Design",
        isFree: true,
        url: "https://uizard.io"
    },
    {
        name: "Looka",
        description: "AI logo maker and brand design.",
        category: "Design",
        isFree: false,
        url: "https://looka.com"
    },
    {
        name: "Steve.ai",
        description: "AI video creation from scripts.",
        category: "Video",
        isFree: false,
        url: "https://www.steve.ai"
    },
    {
        name: "Animoto",
        description: "AI-powered video maker for businesses.",
        category: "Video",
        isFree: true,
        url: "https://animoto.com"
    },
    {
        name: "Powtoon",
        description: "AI animation and video creation tool.",
        category: "Video",
        isFree: true,
        url: "https://www.powtoon.com"
    },
    {
        name: "Asana AI",
        description: "AI features for project management.",
        category: "Productivity",
        isFree: true,
        url: "https://asana.com"
    },
    {
        name: "Trello AI",
        description: "Smart boards with AI task suggestions.",
        category: "Productivity",
        isFree: true,
        url: "https://trello.com"
    },
    {
        name: "Evernote AI",
        description: "AI note-taking and organization.",
        category: "Productivity",
        isFree: true,
        url: "https://evernote.com"
    }
];

// DOM elements (shortcuts to HTML parts)
const searchBar = document.getElementById('search-bar');
const categoryBtns = document.querySelectorAll('.category-btn');
const toolsGrid = document.getElementById('tools-grid');
const themeToggle = document.getElementById('theme-toggle');

// Current filter state
let currentCategory = 'all';
let currentSearch = '';

// Function to render tool cards
function renderTools() {
    toolsGrid.innerHTML = '';  // Clear existing cards
    const filteredTools = tools.filter(tool => {
        const matchesCategory = currentCategory === 'all' || tool.category === currentCategory;
        const matchesSearch = tool.name.toLowerCase().includes(currentSearch.toLowerCase()) ||
                              tool.category.toLowerCase().includes(currentSearch.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    filteredTools.forEach(tool => {
        const card = document.createElement('div');
        card.className = 'tool-card';
        card.innerHTML = `
            <h3 class="tool-name">${tool.name}</h3>
            <p class="tool-description">${tool.description}</p>
            <span class="tool-category">${tool.category}</span>
            <span class="tool-badge ${tool.isFree ? 'badge-free' : 'badge-paid'}">${tool.isFree ? 'Free' : 'Paid'}</span>
            <button class="visit-btn" onclick="window.open('${tool.url}', '_blank')">Visit Website</button>
        `;
        toolsGrid.appendChild(card);
    });
}

// Search bar event listener
searchBar.addEventListener('input', (e) => {
    currentSearch = e.target.value;
    renderTools();
});

// Category button event listeners
categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        categoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.category;
        renderTools();
    });
});

// Dark/Light mode toggle with local storage
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';  // Default to light
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);  // Save to local storage
    themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';  // Update button icon
}

// Load theme from local storage on page load
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);
themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

// Theme toggle button event listener
themeToggle.addEventListener('click', toggleTheme);

// Initial render of tools on page load
renderTools();