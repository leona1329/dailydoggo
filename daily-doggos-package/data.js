// Current user's dog
const currentUser = {
    name: "Lizi",
    breed: "Jack Russell Terrier",
    emoji: "🐕",
    age: 6,
    birthday: new Date(2019, 11, 1),
    color: "tan with brown spots",
    weight: "7 kg",
    personality: ["energetic", "curious", "loyal"],
    favoriteFood: "chicken treats",
    favoriteActivity: "running",
    posts: 0,
    followers: 0
};

const dogs = [
    {
        name: "Lizi",
        breed: "Jack Russell Terrier",
        emoji: "🐕",
        age: 6,
        birthday: new Date(2019, 11, 1),
        color: "tan with brown spots",
        weight: "7 kg",
        personality: ["energetic", "curious", "loyal"],
        favoriteFood: "chicken treats",
        favoriteActivity: "running",
        post: "Had so much fun running around the garden today! These little legs don't get tired!",
        hasImage: true,
        imageEmoji: "🏃"
    },
    {
        name: "Buddy",
        breed: "Golden Retriever",
        emoji: "🐕",
        age: 5,
        birthday: new Date(2020, 3, 15),
        color: "golden",
        weight: "32 kg",
        personality: ["friendly", "playful", "gentle"],
        favoriteFood: "salmon",
        favoriteActivity: "swimming",
        post: "Spent the whole day at the park playing fetch! Best day ever!",
        hasImage: true,
        imageEmoji: "🎾"
    },
    {
        name: "Luna",
        breed: "Husky",
        emoji: "🐺",
        age: 4,
        birthday: new Date(2021, 0, 10),
        color: "white and gray",
        weight: "25 kg",
        personality: ["intelligent", "independent", "vocal"],
        favoriteFood: "beef",
        favoriteActivity: "running in snow",
        post: "Snow is here! This is my favorite playground!",
        hasImage: true,
        imageEmoji: "❄️"
    },
    {
        name: "Charlie",
        breed: "Beagle",
        emoji: "🐶",
        age: 3,
        birthday: new Date(2022, 5, 20),
        color: "tri-color",
        weight: "13 kg",
        personality: ["curious", "determined", "merry"],
        favoriteFood: "peanut butter",
        favoriteActivity: "sniffing",
        post: "Found some interesting scents around the neighborhood today. Detective work is fun!",
        hasImage: true,
        imageEmoji: "👃"
    },
    {
        name: "Bella",
        breed: "Poodle",
        emoji: "🐩",
        age: 7,
        birthday: new Date(2018, 8, 5),
        color: "white",
        weight: "6 kg",
        personality: ["intelligent", "elegant", "affectionate"],
        favoriteFood: "turkey",
        favoriteActivity: "showing off",
        post: "Just got groomed and feeling fabulous! Time for a selfie!",
        hasImage: true,
        imageEmoji: "✨"
    },
    {
        name: "Max",
        breed: "German Shepherd",
        emoji: "🐕‍🦺",
        age: 8,
        birthday: new Date(2017, 2, 12),
        color: "black and tan",
        weight: "35 kg",
        personality: ["confident", "courageous", "reliable"],
        favoriteFood: "beef jerky",
        favoriteActivity: "protecting",
        post: "Guarding the house all day is so boring. When will my owner come home to play with me?",
        hasImage: false,
        imageEmoji: "😴"
    },
    {
        name: "Daisy",
        breed: "Corgi",
        emoji: "🐾",
        age: 2,
        birthday: new Date(2023, 6, 25),
        color: "red and white",
        weight: "12 kg",
        personality: ["bold", "affectionate", "playful"],
        favoriteFood: "carrots",
        favoriteActivity: "shopping",
        post: "Went shopping with my owner for hours today. My little paws are so tired!",
        hasImage: true,
        imageEmoji: "🛍️"
    },
    {
        name: "Rocky",
        breed: "Bulldog",
        emoji: "🦴",
        age: 4,
        birthday: new Date(2021, 10, 8),
        color: "brindle",
        weight: "23 kg",
        personality: ["stubborn", "affectionate", "calm"],
        favoriteFood: "pork",
        favoriteActivity: "napping",
        post: "Too boring at home today... just lying on the couch sleeping.",
        hasImage: false,
        imageEmoji: "💤"
    },
    {
        name: "Milo",
        breed: "Dachshund",
        emoji: "🌭",
        age: 5,
        birthday: new Date(2020, 1, 14),
        color: "black and tan",
        weight: "5 kg",
        personality: ["clever", "bold", "funny"],
        favoriteFood: "hot dogs (of course!)",
        favoriteActivity: "burrowing",
        post: "My body is really special! Check out my new selfie!",
        hasImage: true,
        imageEmoji: "📸"
    },
    {
        name: "Sophie",
        breed: "Pug",
        emoji: "🦮",
        age: 3,
        birthday: new Date(2022, 9, 30),
        color: "fawn",
        weight: "8 kg",
        personality: ["charming", "playful", "loving"],
        favoriteFood: "sweet potato",
        favoriteActivity: "socializing",
        post: "Owner took me to the dog park today! Met so many new friends!",
        hasImage: true,
        imageEmoji: "👥"
    },
    {
        name: "Duke",
        breed: "Labrador",
        emoji: "🏊",
        age: 6,
        birthday: new Date(2019, 4, 17),
        color: "chocolate",
        weight: "36 kg",
        personality: ["even-tempered", "enthusiastic", "faithful"],
        favoriteFood: "fish",
        favoriteActivity: "swimming",
        post: "Had a swim in the river today. Swimming is the best thing in the world!",
        hasImage: true,
        imageEmoji: "🌊"
    }
];

let allPosts = [];
let currentChat = null;
let conversations = {};
let dogDatabase = {};

// Build dog database for quick lookup
function buildDogDatabase() {
    dogs.forEach(dog => {
        dogDatabase[dog.name] = dog;
    });
}

// Initialize conversations
function initializeConversations() {
    dogs.forEach(dog => {
        conversations[dog.name] = [
            { sender: dog.name, text: "Hey! How are you doing?", type: "received" },
            { sender: currentUser.name, text: "Hi! Great to hear from you!", type: "sent" }
        ];
    });
}

// Initialize posts with dogs' initial posts
function initializePosts() {
    allPosts = dogs.map(dog => ({
        ...dog,
        timestamp: new Date(Date.now() - Math.random() * 86400000),
        likes: Math.floor(Math.random() * 1000),
        liked: false,
        comments: Math.floor(Math.random() * 100),
        shares: Math.floor(Math.random() * 50)
    }));
    renderPosts();
}

// Render posts to the page
function renderPosts() {
    const container = document.getElementById('postsContainer');
    container.innerHTML = '';

    allPosts.forEach((post, index) => {
        const postDiv = document.createElement('div');
        postDiv.className = 'post';

        const timeStr = formatTime(post.timestamp);

        postDiv.innerHTML = `
            <div class="post-header">
                <div class="post-avatar" onclick="viewProfile('${post.name}')" title="Click to view profile">${post.emoji}</div>
                <div class="post-content">
                    <div class="post-author">
                        <strong onclick="viewProfile('${post.name}')" style="cursor: pointer;">${post.name}</strong>
                        <span class="breed">${post.breed}</span>
                        <span class="age">${post.age}y</span>
                    </div>
                    <div class="post-time">${timeStr}</div>
                    <div class="post-text">${post.post}</div>
                    ${post.image ? `<div class="post-image"><img src="${post.image}" alt="${post.name} photo" style="max-width:100%; height:auto; border-radius:6px;"/></div>` : (post.hasImage ? `<div class="post-image">${post.imageEmoji}</div>` : '')}
                    <div class="post-actions">
                        <button class="post-action ${post.liked ? 'liked' : ''}" onclick="toggleLike(${index})">❤️ <span>${post.likes}</span></button>
                        <button class="post-action">💬 <span>${post.comments}</span></button>
                        <button class="post-action" onclick="toggleShare(${index})">🔄 <span>${post.shares}</span></button>
                    </div>
                </div>
            </div>
        `;

        container.appendChild(postDiv);
    });
}

// Format time
function formatTime(date) {
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    
    return date.toLocaleDateString('en-US');
}

// Toggle like
function toggleLike(postIndex) {
    const post = allPosts[postIndex];
    if (post.liked) {
        post.liked = false;
        post.likes--;
    } else {
        post.liked = true;
        post.likes++;
    }
    renderPosts();
}

// Toggle share
function toggleShare(postIndex) {
    const post = allPosts[postIndex];
    post.shares++;
    renderPosts();
}

// Update composer avatar to show current user
function updateComposerAvatar() {
    const composerAvatar = document.getElementById('composerAvatar');
    if (composerAvatar) {
        composerAvatar.textContent = currentUser.emoji;
    }
}

// Add new post
function addNewPost() {
    const textarea = document.getElementById('newPostText');
    const text = textarea.value.trim();

    if (!text) {
        alert('🐕 Please write something to share with the dog community!');
        return;
    }

    const newPost = {
        ...currentUser,
        post: text,
        hasImage: false,
        imageEmoji: '',
        image: null,
        timestamp: new Date(),
        likes: 0,
        liked: false,
        comments: 0,
        shares: 0
    };

    allPosts.unshift(newPost);
    currentUser.posts++;
    textarea.value = '';
    
    console.log('New post created:', newPost);
    renderPosts();
    
    // Show success message
    textarea.placeholder = '✓ Post published! 🎉';
    setTimeout(() => {
        textarea.placeholder = 'Share what\'s happening today...';
    }, 2000);
}

// Show page
function showPage(pageName) {
    console.log('showPage called with:', pageName);
    
    try {
        // Hide all pages
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        console.log('All pages hidden');
        
        // Update sidebar buttons
        document.querySelectorAll('.left-sidebar button').forEach(btn => {
            btn.classList.remove('active');
        });
        console.log('Sidebar buttons deactivated');
        
        // Show selected page
        const pageId = pageName + '-page';
        const page = document.getElementById(pageId);
        console.log('Looking for page with id:', pageId, '- found:', !!page);
        
        if (page) {
            page.classList.add('active');
            console.log('Page ' + pageName + ' activated');
        } else {
            console.warn('Page not found: ' + pageId);
        }
        
        // Update sidebar
        const sidebarBtn = document.querySelector(`.left-sidebar button[onclick="showPage('${pageName}')"]`);
        if (sidebarBtn) {
            sidebarBtn.classList.add('active');
            console.log('Sidebar button activated for:', pageName);
        }
    } catch (error) {
        console.error('Error in showPage:', error);
    }
    
    if (pageName === 'messages') {
        renderFriendsList();
    } else if (pageName === 'profile') {
        updateProfilePage();
    }
}

// Render friends list for messages
function renderFriendsList() {
    const container = document.getElementById('friendsList');
    container.innerHTML = '<h3 style="padding: 1rem; border-bottom: 1px solid #e5dfd2; color: #5c5550;">Friends</h3>';
    
    const friendsHtml = dogs.map((dog, index) => `
        <div class="friend-item ${currentChat === dog.name ? 'active' : ''}" onclick="selectChat('${dog.name}', ${index})">
            <div class="friend-avatar">${dog.emoji}</div>
            <div class="friend-info">
                <div class="friend-name">${dog.name}</div>
                <div class="friend-status">${dog.breed}</div>
            </div>
        </div>
    `).join('');
    
    container.innerHTML += friendsHtml;
}

// Select chat
function selectChat(dogName, index) {
    currentChat = dogName;
    renderFriendsList();
    renderChatMessages(dogName);
}

// Render chat messages
function renderChatMessages(dogName) {
    const dog = dogs.find(d => d.name === dogName);
    const header = document.getElementById('chatHeader');
    header.innerHTML = `<strong>${dog.name}</strong> • ${dog.breed} • ${dog.age}y`;
    
    const messagesContainer = document.getElementById('chatMessages');
    messagesContainer.innerHTML = '';
    
    const convo = conversations[dogName] || [];
    convo.forEach(msg => {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${msg.type}`;
        msgDiv.innerHTML = `<div class="message-content">${msg.text}</div>`;
        messagesContainer.appendChild(msgDiv);
    });
    
    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Send message
function sendMessage() {
    if (!currentChat) {
        alert('Please select a friend to chat with');
        return;
    }
    
    const input = document.getElementById('messageInput');
    const text = input.value.trim();
    
    if (!text) return;
    
    conversations[currentChat].push({
        sender: currentUser.name,
        text: text,
        type: 'sent'
    });
    
    input.value = '';
    renderChatMessages(currentChat);
    
    // Simulate response
    setTimeout(() => {
        const responses = [
            "That's awesome! 🎉",
            "Haha, I love that! 😄",
            "Tell me more!",
            "That's so cool! 🐾",
            "I totally agree!",
            "You're the best! 💕"
        ];
        
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        conversations[currentChat].push({
            sender: currentChat,
            text: randomResponse,
            type: 'received'
        });
        
        renderChatMessages(currentChat);
    }, 500);
}

// View profile
function viewProfile(dogName) {
    const dog = dogDatabase[dogName] || dogs.find(d => d.name === dogName);
    if (dog) {
        // Update profile page with selected dog's info
        document.getElementById('profileAvatar').textContent = dog.emoji;
        document.getElementById('profileName').textContent = dog.name;
        document.getElementById('profileBreed').textContent = dog.breed;
        document.getElementById('profileAge').textContent = dog.age + ' years old';
        document.getElementById('profileColor').textContent = dog.color;
        document.getElementById('profileWeight').textContent = dog.weight;
        document.getElementById('profileFavoriteFood').textContent = dog.favoriteFood;
        document.getElementById('profileFavoriteActivity').textContent = dog.favoriteActivity;
        document.getElementById('profilePersonality').textContent = dog.personality.join(', ');
        
        const birthDate = new Date(dog.birthday);
        document.getElementById('profileBirthday').textContent = birthDate.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
        
        const dogPosts = allPosts.filter(p => p.name === dog.name).length;
        document.getElementById('profilePosts').textContent = dogPosts;
        document.getElementById('profileFollowers').textContent = Math.floor(Math.random() * 5000);
        
        showPage('profile');
    }
}

// Update profile page with current user
function updateProfilePage() {
    document.getElementById('profileAvatar').textContent = currentUser.emoji;
    document.getElementById('profileName').textContent = currentUser.name;
    document.getElementById('profileBreed').textContent = currentUser.breed;
    document.getElementById('profileAge').textContent = currentUser.age + ' years old';
    document.getElementById('profileColor').textContent = currentUser.color;
    document.getElementById('profileWeight').textContent = currentUser.weight;
    document.getElementById('profileFavoriteFood').textContent = currentUser.favoriteFood;
    document.getElementById('profileFavoriteActivity').textContent = currentUser.favoriteActivity;
    document.getElementById('profilePersonality').textContent = currentUser.personality.join(', ');
    
    const birthDate = new Date(currentUser.birthday);
    document.getElementById('profileBirthday').textContent = birthDate.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
    
    document.getElementById('profilePosts').textContent = currentUser.posts;
    document.getElementById('profileFollowers').textContent = Math.floor(Math.random() * 5000);
    
    // Display profile photo for Lizi
    const photoContainer = document.getElementById('profilePhoto');
    if (currentUser.name === 'Lizi') {
        photoContainer.innerHTML = '<img src="photo/lizi.jpg" alt="Lizi" />';
    } else {
        photoContainer.innerHTML = '';
    }
}

// Global error handler
window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOMContentLoaded fired');
    
    buildDogDatabase();
    console.log('Dog database built');
    
    initializeConversations();
    console.log('Conversations initialized');
    
    initializePosts();
    console.log('Posts initialized');
    
    updateProfilePage();
    console.log('Profile page updated');
    
    // Initialize login page elements
    setTimeout(() => {
        initializeLoginPage();
        console.log('Login page initialized');
    }, 0);
});

// Login functionality
function initializeLoginPage() {
    const dogSelectContainer = document.getElementById('dogSelect');
    dogs.forEach(dog => {
        const dogBtn = document.createElement('div');
        dogBtn.className = 'dog-option';
        dogBtn.textContent = dog.emoji;
        dogBtn.title = dog.name;
        dogBtn.onclick = () => selectDog(dog.name);
        dogSelectContainer.appendChild(dogBtn);
    });
}

function selectDog(dogName) {
    const selectedDog = dogs.find(d => d.name === dogName);
    if (selectedDog) {
        // Update current user
        currentUser.name = selectedDog.name;
        currentUser.breed = selectedDog.breed;
        currentUser.emoji = selectedDog.emoji;
        currentUser.age = selectedDog.age;
        currentUser.birthday = selectedDog.birthday;
        currentUser.color = selectedDog.color;
        currentUser.weight = selectedDog.weight;
        currentUser.personality = selectedDog.personality;
        currentUser.favoriteFood = selectedDog.favoriteFood;
        currentUser.favoriteActivity = selectedDog.favoriteActivity;
        
        // Close login page
        loginSuccess();
    }
}

function handleLogin(event) {
    event.preventDefault();
    console.log('Login button clicked');
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    console.log('Username:', username, 'Password:', password);
    
    // Find dog by username
    const dog = dogs.find(d => d.name.toLowerCase() === username.toLowerCase());
    
    if (!dog) {
        console.log('Dog not found');
        showLoginError('Dog not found! Try selecting a dog below.');
        return;
    }
    
    console.log('Found dog:', dog.name);
    
    if (password !== dog.name.toLowerCase()) {
        console.log('Password mismatch');
        showLoginError('Incorrect password! (Hint: It\'s the dog\'s name in lowercase)');
        return;
    }
    
    console.log('Login successful for', dog.name);
    
    // Login successful
    currentUser.name = dog.name;
    currentUser.breed = dog.breed;
    currentUser.emoji = dog.emoji;
    currentUser.age = dog.age;
    currentUser.birthday = dog.birthday;
    currentUser.color = dog.color;
    currentUser.weight = dog.weight;
    currentUser.personality = dog.personality;
    currentUser.favoriteFood = dog.favoriteFood;
    currentUser.favoriteActivity = dog.favoriteActivity;
    
    loginSuccess();
}

function showLoginError(message) {
    const errorDiv = document.getElementById('login-error');
    errorDiv.textContent = message;
    errorDiv.classList.add('show');
    setTimeout(() => {
        errorDiv.classList.remove('show');
    }, 3000);
}

function loginSuccess() {
    console.log('loginSuccess called');
    
    try {
        const loginPage = document.getElementById('login-page');
        console.log('Login page element found:', !!loginPage);
        
        if (loginPage) {
            console.log('Current classes:', loginPage.className);
            loginPage.classList.remove('show');
            console.log('Removed show class, new classes:', loginPage.className);
        }
        
        updateProfilePage();
        console.log('Profile updated');
        
        updateComposerAvatar();
        console.log('Composer avatar updated');
        
        showPage('home');
        console.log('Home page shown');
        
        console.log('Login successful - all steps completed');
    } catch (error) {
        console.error('Error in loginSuccess:', error);
    }
}

function logout() {
    // Clear current user
    currentUser.name = "Guest";
    
    // Show login page
    document.getElementById('login-page').classList.add('show');
    
    // Clear form
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
    document.getElementById('login-error').classList.remove('show');
}