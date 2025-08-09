// DOM Elements
const postInput = document.getElementById('post-input');
const postBtn = document.querySelector('.post-btn');
const postsContainer = document.querySelector('.posts-container');
const filterBtns = document.querySelectorAll('.filter-btn');

// Sample post data
const samplePosts = [
    {
        author: 'Jane Smith',
        profilePic: 'https://via.placeholder.com/40',
        timestamp: '2 hours ago',
        category: 'Innovation',
        content: 'Excited to share our new project innovation! We\'ve implemented AI-driven solutions to improve our customer service experience.',
        image: 'https://via.placeholder.com/500x300',
        likes: 24,
        comments: 8,
        isPopular: true
    },
    {
        author: 'Mike Johnson',
        profilePic: 'https://via.placeholder.com/40',
        timestamp: '4 hours ago',
        category: 'Tech Hub',
        content: 'Just solved a complex debugging issue using our new testing framework. Here are some key learnings that might help the team...',
        likes: 15,
        comments: 5,
        isPopular: false
    },
    {
        author: 'Sarah Wilson',
        profilePic: 'https://via.placeholder.com/40',
        timestamp: '1 day ago',
        category: 'Company Growth',
        content: 'Our Q4 results are in! Proud to announce we\'ve exceeded our targets by 25%. Great work everyone! ',
        likes: 89,
        comments: 12,
        isPopular: true
    }
];

// Create post HTML
function createPostHTML(post) {
    return `
        <div class="post" data-popular="${post.isPopular}">
            <div class="post-header">
                <img src="${post.profilePic}" alt="Profile" class="profile-pic">
                <div class="post-info">
                    <h4>${post.author}</h4>
                    <span class="timestamp">${post.timestamp}</span>
                </div>
                <div class="post-category">${post.category}</div>
            </div>
            <div class="post-content">
                <p>${post.content}</p>
                ${post.image ? `<img src="${post.image}" alt="Post image" class="post-image">` : ''}
            </div>
            <div class="post-actions">
                <button onclick="handleLike(this)" class="like-btn">
                    <i class="fas fa-thumbs-up"></i> Like
                </button>
                <button onclick="handleComment(this)">
                    <i class="fas fa-comment"></i> Comment
                </button>
                <button onclick="handleShare(this)">
                    <i class="fas fa-share"></i> Share
                </button>
                <button onclick="handleBookmark(this)" class="bookmark-btn">
                    <i class="far fa-bookmark"></i> Save
                </button>
            </div>
            <div class="post-stats">
                <span>${post.likes} Likes</span>
                <span>${post.comments} Comments</span>
            </div>
        </div>
    `;
}

// Add new post
function addNewPost(content) {
    const newPost = {
        author: 'John Doe',
        profilePic: 'https://via.placeholder.com/40',
        timestamp: 'Just now',
        category: 'General',
        content: content,
        likes: 0,
        comments: 0,
        isPopular: false
    };
    
    const postHTML = createPostHTML(newPost);
    postsContainer.insertAdjacentHTML('afterbegin', postHTML);
    showNotification('Post created successfully!');
}

// Event Listeners
postBtn.addEventListener('click', () => {
    const content = postInput.value.trim();
    if (content) {
        addNewPost(content);
        postInput.value = '';
    }
});

postInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        postBtn.click();
    }
});

// Filter posts
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        const filter = btn.textContent.toLowerCase();
        const posts = document.querySelectorAll('.post');
        
        posts.forEach(post => {
            if (filter === 'all posts') {
                post.style.display = 'block';
            } else if (filter === 'popular') {
                post.style.display = post.dataset.popular === 'true' ? 'block' : 'none';
            }
            // Add more filter conditions as needed
        });
    });
});

// Post actions
function handleLike(button) {
    const postStats = button.closest('.post').querySelector('.post-stats');
    const likesSpan = postStats.querySelector('span:first-child');
    let likes = parseInt(likesSpan.textContent);
    
    if (button.classList.contains('liked')) {
        likes--;
        button.classList.remove('liked');
        button.style.color = '';
    } else {
        likes++;
        button.classList.add('liked');
        button.style.color = '#66B3FF';
    }
    
    likesSpan.textContent = `${likes} Likes`;
}

function handleComment(button) {
    const post = button.closest('.post');
    // Implementation coming soon
    showNotification('Comments feature coming soon!');
}

function handleShare(button) {
    // Implementation coming soon
    showNotification('Share feature coming soon!');
}

function handleBookmark(button) {
    button.classList.toggle('bookmarked');
    const icon = button.querySelector('i');
    if (button.classList.contains('bookmarked')) {
        icon.classList.replace('far', 'fas');
        showNotification('Post saved to bookmarks!');
    } else {
        icon.classList.replace('fas', 'far');
        showNotification('Post removed from bookmarks!');
    }
}

// Notifications system
function showNotification(message) {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <i class="fas fa-info-circle"></i>
        <span>${message}</span>
    `;
    
    // Add to document
    document.body.appendChild(notification);
    
    // Add show class for animation
    setTimeout(() => notification.classList.add('show'), 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Initialize
window.addEventListener('DOMContentLoaded', function() {
    // Initialize sample posts
    samplePosts.forEach(post => {
        const postHTML = createPostHTML(post);
        postsContainer.insertAdjacentHTML('beforeend', postHTML);
    });

    // Search functionality
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');
    const searchTime = document.getElementById('search-time');
    const resultCount = document.getElementById('result-count');

    if (searchInput) {
        searchInput.addEventListener('keyup', debounce(handleSearch, 300));
    }

    // Tooltips
    const tooltips = document.querySelectorAll('.tooltip');
    tooltips.forEach(tooltip => {
        tooltip.addEventListener('mouseenter', showTooltip);
        tooltip.addEventListener('mouseleave', hideTooltip);
    });
});

// Story creation
document.querySelector('.create-story').addEventListener('click', () => {
    showNotification('Story creation coming soon!');
});

// Search functionality
const searchInput = document.querySelector('.search-bar input');
searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const posts = document.querySelectorAll('.post');
    
    posts.forEach(post => {
        const content = post.querySelector('.post-content p').textContent.toLowerCase();
        const author = post.querySelector('.post-info h4').textContent.toLowerCase();
        const category = post.querySelector('.post-category').textContent.toLowerCase();
        
        if (content.includes(query) || author.includes(query) || category.includes(query)) {
            post.style.display = 'block';
        } else {
            post.style.display = 'none';
        }
    });
});
