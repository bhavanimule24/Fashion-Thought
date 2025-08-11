class NetworkPage {
    constructor() {
        this.currentTab = 'connections';
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadConnections();
        this.loadInvitations();
        this.loadSuggestions();
    }

    setupEventListeners() {
        // Tab switching
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchTab(e));
        });

        // Auth modal
        document.getElementById('userMenu').addEventListener('click', () => this.showAuthModal());
        document.getElementById('closeAuthModal').addEventListener('click', () => this.hideAuthModal());

        // Search functionality
        document.getElementById('searchInput').addEventListener('input', (e) => this.handleSearch(e));
    }

    switchTab(e) {
        const tabName = e.currentTarget.dataset.tab;
        
        // Update active tab button
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        e.currentTarget.classList.add('active');
        
        // Update active tab content
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
        document.getElementById(tabName).classList.add('active');
        
        this.currentTab = tabName;
    }

    loadConnections() {
        const connectionsGrid = document.getElementById('connectionsGrid');
        const connections = this.getConnectionsData();
        
        connectionsGrid.innerHTML = connections.map(connection => this.createConnectionCard(connection)).join('');
    }

    loadInvitations() {
        const invitationsList = document.getElementById('invitationsList');
        const invitations = this.getInvitationsData();
        
        invitationsList.innerHTML = invitations.map(invitation => this.createInvitationCard(invitation)).join('');
    }

    loadSuggestions() {
        const suggestionsGrid = document.getElementById('suggestionsGrid');
        const suggestions = this.getSuggestionsData();
        
        suggestionsGrid.innerHTML = suggestions.map(suggestion => this.createSuggestionCard(suggestion)).join('');
    }

    createConnectionCard(connection) {
        return `
            <div class="connection-card">
                <div class="connection-header">
                    <img src="${connection.avatar}" alt="${connection.name}" class="connection-avatar">
                    <div class="connection-info">
                        <h4>${connection.name}</h4>
                        <p class="connection-title">${connection.title}</p>
                        <p class="connection-company">${connection.company}</p>
                        <p class="connection-location"><i class="fas fa-map-marker-alt"></i> ${connection.location}</p>
                    </div>
                </div>
                <div class="connection-actions">
                    <button class="btn-primary btn-sm" onclick="networkPage.sendMessage('${connection.id}')">
                        <i class="fas fa-comment"></i> Message
                    </button>
                    <button class="btn-secondary btn-sm" onclick="networkPage.viewProfile('${connection.id}')">
                        <i class="fas fa-eye"></i> View
                    </button>
                </div>
            </div>
        `;
    }

    createInvitationCard(invitation) {
        return `
            <div class="invitation-card">
                <div class="invitation-header">
                    <img src="${invitation.avatar}" alt="${invitation.name}" class="invitation-avatar">
                    <div class="invitation-info">
                        <h4>${invitation.name}</h4>
                        <p class="invitation-title">${invitation.title}</p>
                        <p class="invitation-company">${invitation.company}</p>
                        <p class="invitation-location"><i class="fas fa-map-marker-alt"></i> ${invitation.location}</p>
                        <p class="invitation-mutual">${invitation.mutualConnections} mutual connections</p>
                    </div>
                </div>
                <div class="invitation-actions">
                    <button class="btn-primary btn-sm" onclick="networkPage.acceptInvitation('${invitation.id}')">
                        <i class="fas fa-check"></i> Accept
                    </button>
                    <button class="btn-secondary btn-sm" onclick="networkPage.ignoreInvitation('${invitation.id}')">
                        <i class="fas fa-times"></i> Ignore
                    </button>
                </div>
            </div>
        `;
    }

    createSuggestionCard(suggestion) {
        return `
            <div class="suggestion-card">
                <div class="suggestion-header">
                    <img src="${suggestion.avatar}" alt="${suggestion.name}" class="suggestion-avatar">
                    <div class="suggestion-info">
                        <h4>${suggestion.name}</h4>
                        <p class="suggestion-title">${suggestion.title}</p>
                        <p class="suggestion-company">${suggestion.company}</p>
                        <p class="suggestion-location"><i class="fas fa-map-marker-alt"></i> ${suggestion.location}</p>
                        <p class="suggestion-mutual">${suggestion.mutualConnections} mutual connections</p>
                    </div>
                </div>
                <div class="suggestion-actions">
                    <button class="btn-primary btn-sm" onclick="networkPage.sendInvitation('${suggestion.id}')">
                        <i class="fas fa-user-plus"></i> Connect
                    </button>
                    <button class="btn-secondary btn-sm" onclick="networkPage.viewProfile('${suggestion.id}')">
                        <i class="fas fa-eye"></i> View
                    </button>
                </div>
            </div>
        `;
    }

    getConnectionsData() {
        return [
            {
                id: '1',
                name: 'Sarah Chen',
                title: 'Senior Fashion Designer',
                company: 'Vogue International',
                location: 'New York, NY',
                avatar: 'https://via.placeholder.com/60x60/ff6b6b/ffffff?text=SC'
            },
            {
                id: '2',
                name: 'Marcus Rodriguez',
                title: 'Creative Director',
                company: 'Style House',
                location: 'Los Angeles, CA',
                avatar: 'https://via.placeholder.com/60x60/4ecdc4/ffffff?text=MR'
            },
            {
                id: '3',
                name: 'Emma Thompson',
                title: 'Fashion Illustrator',
                company: 'Design Studio Pro',
                location: 'London, UK',
                avatar: 'https://via.placeholder.com/60x60/45b7d1/ffffff?text=ET'
            },
            {
                id: '4',
                name: 'David Kim',
                title: 'Textile Designer',
                company: 'Fabric Innovations',
                location: 'Seoul, South Korea',
                avatar: 'https://via.placeholder.com/60x60/96ceb4/ffffff?text=DK'
            },
            {
                id: '5',
                name: 'Lisa Wang',
                title: 'Fashion Photographer',
                company: 'Lens & Style',
                location: 'Paris, France',
                avatar: 'https://via.placeholder.com/60x60/feca57/ffffff?text=LW'
            },
            {
                id: '6',
                name: 'Alex Johnson',
                title: 'Pattern Maker',
                company: 'Precision Patterns',
                location: 'Milan, Italy',
                avatar: 'https://via.placeholder.com/60x60/ff9ff3/ffffff?text=AJ'
            }
        ];
    }

    getInvitationsData() {
        return [
            {
                id: 'inv1',
                name: 'Priya Sharma',
                title: 'Fashion Stylist',
                company: 'Trendsetter Studio',
                location: 'Mumbai, India',
                mutualConnections: 12,
                avatar: 'https://via.placeholder.com/60x60/ff6b6b/ffffff?text=PS'
            },
            {
                id: 'inv2',
                name: 'Carlos Mendez',
                title: 'Fashion Buyer',
                company: 'Retail Fashion Co.',
                location: 'Barcelona, Spain',
                mutualConnections: 8,
                avatar: 'https://via.placeholder.com/60x60/4ecdc4/ffffff?text=CM'
            },
            {
                id: 'inv3',
                name: 'Sophie Anderson',
                title: 'Fashion Marketing Manager',
                company: 'Brand Dynamics',
                location: 'Melbourne, Australia',
                mutualConnections: 15,
                avatar: 'https://via.placeholder.com/60x60/45b7d1/ffffff?text=SA'
            }
        ];
    }

    getSuggestionsData() {
        return [
            {
                id: 'sug1',
                name: 'Rahul Patel',
                title: 'Fashion Designer',
                company: 'Ethnic Wear Studio',
                location: 'Delhi, India',
                mutualConnections: 5,
                avatar: 'https://via.placeholder.com/60x60/ff6b6b/ffffff?text=RP'
            },
            {
                id: 'sug2',
                name: 'Maria Garcia',
                title: 'Fashion Consultant',
                company: 'Style Advisory',
                location: 'Madrid, Spain',
                mutualConnections: 7,
                avatar: 'https://via.placeholder.com/60x60/4ecdc4/ffffff?text=MG'
            },
            {
                id: 'sug3',
                name: 'James Wilson',
                title: 'Fashion Editor',
                company: 'Fashion Magazine',
                location: 'Toronto, Canada',
                mutualConnections: 9,
                avatar: 'https://via.placeholder.com/60x60/45b7d1/ffffff?text=JW'
            },
            {
                id: 'sug4',
                name: 'Anita Desai',
                title: 'Textile Artist',
                company: 'Artisan Textiles',
                location: 'Ahmedabad, India',
                mutualConnections: 3,
                avatar: 'https://via.placeholder.com/60x60/96ceb4/ffffff?text=AD'
            },
            {
                id: 'sug5',
                name: 'Roberto Silva',
                title: 'Fashion Photographer',
                company: 'Studio Light',
                location: 'São Paulo, Brazil',
                mutualConnections: 11,
                avatar: 'https://via.placeholder.com/60x60/feca57/ffffff?text=RS'
            },
            {
                id: 'sug6',
                name: 'Yuki Tanaka',
                title: 'Fashion Illustrator',
                company: 'Design Japan',
                location: 'Tokyo, Japan',
                mutualConnections: 6,
                avatar: 'https://via.placeholder.com/60x60/ff9ff3/ffffff?text=YT'
            }
        ];
    }

    // Action methods
    sendMessage(userId) {
        this.showNotification(`Message feature coming soon for user ${userId}!`, 'info');
    }

    viewProfile(userId) {
        this.showNotification(`Profile view feature coming soon for user ${userId}!`, 'info');
    }

    acceptInvitation(invitationId) {
        this.showNotification(`Invitation accepted!`, 'success');
        // Remove the invitation from the list
        const invitationCard = document.querySelector(`[onclick*="${invitationId}"]`).closest('.invitation-card');
        invitationCard.remove();
    }

    ignoreInvitation(invitationId) {
        this.showNotification(`Invitation ignored.`, 'info');
        // Remove the invitation from the list
        const invitationCard = document.querySelector(`[onclick*="${invitationId}"]`).closest('.invitation-card');
        invitationCard.remove();
    }

    sendInvitation(userId) {
        this.showNotification(`Connection invitation sent!`, 'success');
    }

    handleSearch(e) {
        const searchTerm = e.target.value.toLowerCase();
        const currentTab = this.currentTab;
        
        if (currentTab === 'connections') {
            this.filterConnections(searchTerm);
        } else if (currentTab === 'invitations') {
            this.filterInvitations(searchTerm);
        } else if (currentTab === 'suggestions') {
            this.filterSuggestions(searchTerm);
        }
    }

    filterConnections(searchTerm) {
        const connections = document.querySelectorAll('.connection-card');
        connections.forEach(card => {
            const name = card.querySelector('h4').textContent.toLowerCase();
            const title = card.querySelector('.connection-title').textContent.toLowerCase();
            const company = card.querySelector('.connection-company').textContent.toLowerCase();
            
            if (name.includes(searchTerm) || title.includes(searchTerm) || company.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    filterInvitations(searchTerm) {
        const invitations = document.querySelectorAll('.invitation-card');
        invitations.forEach(card => {
            const name = card.querySelector('h4').textContent.toLowerCase();
            const title = card.querySelector('.invitation-title').textContent.toLowerCase();
            const company = card.querySelector('.invitation-company').textContent.toLowerCase();
            
            if (name.includes(searchTerm) || title.includes(searchTerm) || company.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    filterSuggestions(searchTerm) {
        const suggestions = document.querySelectorAll('.suggestion-card');
        suggestions.forEach(card => {
            const name = card.querySelector('h4').textContent.toLowerCase();
            const title = card.querySelector('.suggestion-title').textContent.toLowerCase();
            const company = card.querySelector('.suggestion-company').textContent.toLowerCase();
            
            if (name.includes(searchTerm) || title.includes(searchTerm) || company.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    showAuthModal() {
        document.getElementById('authModal').style.display = 'flex';
    }

    hideAuthModal() {
        document.getElementById('authModal').style.display = 'none';
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button onclick="this.parentElement.remove()">&times;</button>
        `;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 3000);
    }
}

// Initialize the network page
const networkPage = new NetworkPage(); 