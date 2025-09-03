// Application State
let currentTool = 'dashboard';
let sidebarOpen = true;
let settings = {
    urls: {
        slack: '',
        ghl: '',
        jotform: '',
        dnc: '',
        custom1: '',
        custom2: ''
    },
    autoRefresh: false,
    rememberTabs: true
};

// Default URLs for tools (you can modify these)
const defaultUrls = {
    slack: 'https://app.slack.com/client/T07QCSTGG6T/D092V6NS17T',
    ghl: 'https://app.gohighlevel.com/',
    jotform: 'https://form.jotform.com/251708282169462',
    dnc: 'https://livetransfercheck.com/Index.html?mobileNumber',
    custom1: 'https://drive.google.com/drive/folders/0AOKxm0gsuxgKUk9PVA',
    custom2: ''
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadSettings();
    initializeEventListeners();
    
    // Load last opened tool if setting is enabled
    if (settings.rememberTabs) {
        const lastTool = localStorage.getItem('lastTool') || 'dashboard';
        switchTool(lastTool);
    }
    
    // Setup auto-refresh if enabled
    if (settings.autoRefresh) {
        setInterval(refreshCurrentTool, 30 * 60 * 1000); // 30 minutes
    }
});

// Initialize event listeners
function initializeEventListeners() {
    // Navigation items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function() {
            const tool = this.getAttribute('data-tool');
            switchTool(tool);
        });
    });

    // Tool cards
    document.querySelectorAll('.tool-card').forEach(card => {
        card.addEventListener('click', function() {
            const tool = this.getAttribute('data-tool');
            switchTool(tool);
        });
    });

    // Modal close on background click
    document.getElementById('settingsModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeSettings();
        }
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + , for settings
        if ((e.ctrlKey || e.metaKey) && e.key === ',') {
            e.preventDefault();
            openSettings();
        }
        
        // Ctrl/Cmd + R for refresh
        if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
            e.preventDefault();
            refreshCurrentTool();
        }
        
        // F11 for fullscreen
        if (e.key === 'F11') {
            e.preventDefault();
            toggleFullscreen();
        }
        
        // Escape to close modals
        if (e.key === 'Escape') {
            closeSettings();
        }
    });
}

// Switch between tools
function switchTool(toolName) {
    // Update navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    const activeNavItem = document.querySelector(`.nav-item[data-tool="${toolName}"]`);
    if (activeNavItem) {
        activeNavItem.classList.add('active');
    }

    // Update content
    document.querySelectorAll('.dashboard-view, .tool-view').forEach(view => {
        view.classList.remove('active');
    });

    if (toolName === 'dashboard') {
        document.getElementById('dashboard').classList.add('active');
        document.querySelector('.page-title').textContent = 'Dashboard';
    } else {
        const toolView = document.getElementById(`${toolName}-view`);
        if (toolView) {
            toolView.classList.add('active');
            loadTool(toolName);
        }
    }

    currentTool = toolName;
    
    // Update page title
    updatePageTitle(toolName);
    
    // Save last tool if setting is enabled
    if (settings.rememberTabs) {
        localStorage.setItem('lastTool', toolName);
    }
    
    // Close sidebar on mobile after selection
    if (window.innerWidth <= 768) {
        document.querySelector('.sidebar').classList.remove('active');
    }
}

// Load tool in iframe
function loadTool(toolName) {
    const iframe = document.getElementById(`${toolName}-frame`);
    if (!iframe) return;

    const url = settings.urls[toolName] || defaultUrls[toolName];
    
    if (!url) {
        // Show configuration message
        return;
    }

    // Show loading state
    iframe.style.display = 'none';
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'loading';
    loadingDiv.textContent = 'Loading...';
    iframe.parentNode.appendChild(loadingDiv);

    // Set iframe source
    iframe.src = url;
    
    // Handle iframe load
    iframe.onload = function() {
        if (loadingDiv && loadingDiv.parentNode) {
            loadingDiv.remove();
        }
        iframe.style.display = 'block';
        
        // Additional check for successful load
        setTimeout(() => {
            if (iframe.contentWindow && iframe.style.display === 'block') {
                console.log(`${toolName} loaded successfully`);
            }
        }, 1000);
    };
    
    // Handle iframe error or refused connection
    iframe.onerror = function() {
        loadingDiv.remove();
        handleIframeError(toolName);
        console.error(`Failed to load ${toolName}`);
    };
    
    // Check for iframe blocking after a delay - only for known problematic tools
    if (toolName === 'slack' || toolName === 'ghl') {
        setTimeout(() => {
            try {
                // If iframe is still loading or blocked, show error message
                if (iframe.contentDocument === null || iframe.contentWindow.location.href === 'about:blank') {
                    loadingDiv.remove();
                    handleIframeError(toolName);
                }
            } catch (e) {
                // Cross-origin error means the iframe loaded but is blocked
                loadingDiv.remove();
                handleIframeError(toolName);
            }
        }, 5000); // Wait 5 seconds before checking
    }
}

// Update page title based on current tool
function updatePageTitle(toolName) {
    const titles = {
        dashboard: 'Dashboard',
        slack: 'Slack',
        ghl: 'GoHighLevel',
        jotform: 'Plexi BPO Application',
        dnc: 'Live Transfer Check',
        custom1: 'Google Drive',
        custom2: 'Custom Tool 2'
    };
    
    document.querySelector('.page-title').textContent = titles[toolName] || 'Dashboard';
}

// Toggle sidebar (mobile)
function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('active');
}

// Refresh current tool
function refreshCurrentTool() {
    if (currentTool === 'dashboard') {
        location.reload();
        return;
    }

    const iframe = document.getElementById(`${currentTool}-frame`);
    if (iframe) {
        // Clear the iframe and reload
        iframe.src = 'about:blank';
        setTimeout(() => {
            const url = settings.urls[currentTool] || defaultUrls[currentTool];
            if (url) {
                iframe.src = url;
                showNotification(`Refreshing ${currentTool}...`, 'info');
            }
        }, 100);
    }
    
    // Show refresh animation
    const refreshBtn = document.querySelector('.refresh-btn i');
    if (refreshBtn) {
        refreshBtn.style.animation = 'spin 1s linear';
        setTimeout(() => {
            refreshBtn.style.animation = '';
        }, 1000);
    }
}

// Toggle fullscreen
function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            console.log(`Error attempting to enable fullscreen: ${err.message}`);
        });
    } else {
        document.exitFullscreen();
    }
}

// Settings functions
function openSettings() {
    const modal = document.getElementById('settingsModal');
    modal.classList.add('active');
    
    // Populate current settings
    Object.keys(settings.urls).forEach(tool => {
        const input = document.getElementById(`${tool}-url`);
        if (input) {
            input.value = settings.urls[tool] || defaultUrls[tool] || '';
        }
    });
    
    document.getElementById('auto-refresh').checked = settings.autoRefresh;
    document.getElementById('remember-tabs').checked = settings.rememberTabs;
}

function closeSettings() {
    const modal = document.getElementById('settingsModal');
    modal.classList.remove('active');
}

function saveSettings() {
    // Save URLs
    Object.keys(settings.urls).forEach(tool => {
        const input = document.getElementById(`${tool}-url`);
        if (input) {
            settings.urls[tool] = input.value.trim();
        }
    });
    
    // Save general settings
    settings.autoRefresh = document.getElementById('auto-refresh').checked;
    settings.rememberTabs = document.getElementById('remember-tabs').checked;
    
    // Save to localStorage
    localStorage.setItem('workspaceSettings', JSON.stringify(settings));
    
    // Update tool status indicators
    updateToolStatus();
    
    // Setup auto-refresh
    if (settings.autoRefresh) {
        setInterval(refreshCurrentTool, 30 * 60 * 1000);
    }
    
    closeSettings();
    
    // Show success message
    showNotification('Settings saved successfully!', 'success');
}

// Load settings from localStorage
function loadSettings() {
    const savedSettings = localStorage.getItem('workspaceSettings');
    if (savedSettings) {
        settings = { ...settings, ...JSON.parse(savedSettings) };
    }
    updateToolStatus();
}

// Update tool status indicators
function updateToolStatus() {
    Object.keys(settings.urls).forEach(tool => {
        const hasUrl = settings.urls[tool] || defaultUrls[tool];
        const statusElements = document.querySelectorAll(`.tool-card[data-tool="${tool}"] .tool-status`);
        
        statusElements.forEach(status => {
            if (hasUrl) {
                status.className = 'tool-status online';
                status.innerHTML = '<i class="fas fa-circle"></i> Ready';
            } else {
                status.className = 'tool-status offline';
                status.innerHTML = '<i class="fas fa-circle"></i> Configure';
            }
        });
    });
}

// Open tool configuration
function openToolConfig(toolName) {
    openSettings();
    
    // Focus on the specific tool's URL input
    setTimeout(() => {
        const input = document.getElementById(`${toolName}-url`);
        if (input) {
            input.focus();
            input.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }, 100);
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 20px',
        borderRadius: '6px',
        color: 'white',
        fontSize: '14px',
        zIndex: '3000',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease'
    });
    
    // Set background color based on type
    const colors = {
        success: '#38a169',
        error: '#e53e3e',
        warning: '#d69e2e',
        info: '#3182ce'
    };
    notification.style.backgroundColor = colors[type] || colors.info;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Handle window resize
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        document.querySelector('.sidebar').classList.remove('active');
    }
});

// Handle iframe security and CORS issues
function handleIframeError(toolName) {
    const toolView = document.getElementById(`${toolName}-view`);
    if (!toolView) return;
    
    const toolNames = {
        slack: 'Slack',
        ghl: 'GoHighLevel',
        jotform: 'Plexi BPO Application',
        dnc: 'Live Transfer Check',
        custom1: 'Google Drive',
        custom2: 'Custom Tool 2'
    };
    
    const displayName = toolNames[toolName] || toolName.charAt(0).toUpperCase() + toolName.slice(1);
    
    // Special handling for Slack with multiple options
    if (toolName === 'slack') {
        toolView.innerHTML = `
            <div class="config-message">
                <i class="fab fa-slack" style="color: #4A154B; font-size: 3rem;"></i>
                <h3>Access Your Slack Workspace</h3>
                <p>Slack blocks iframe embedding for security. Choose your preferred access method:</p>
                
                <div class="slack-options" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 15px; margin: 25px 0;">
                    <div class="option-card" onclick="openSlackNewTab()" style="border: 2px solid #e2e8f0; border-radius: 8px; padding: 20px; cursor: pointer; text-align: center; transition: all 0.3s ease;">
                        <i class="fas fa-external-link-alt" style="font-size: 2rem; color: #4299e1; margin-bottom: 10px;"></i>
                        <h4 style="margin: 10px 0 5px 0;">New Tab</h4>
                        <p style="font-size: 0.9rem; color: #718096;">Open in browser tab</p>
                    </div>
                    
                    <div class="option-card" onclick="openSlackPopup()" style="border: 2px solid #e2e8f0; border-radius: 8px; padding: 20px; cursor: pointer; text-align: center; transition: all 0.3s ease;">
                        <i class="fas fa-window-restore" style="font-size: 2rem; color: #38a169; margin-bottom: 10px;"></i>
                        <h4 style="margin: 10px 0 5px 0;">Popup Window</h4>
                        <p style="font-size: 0.9rem; color: #718096;">Resizable popup window</p>
                    </div>
                    
                    <div class="option-card" onclick="openSlackDesktop()" style="border: 2px solid #e2e8f0; border-radius: 8px; padding: 20px; cursor: pointer; text-align: center; transition: all 0.3s ease;">
                        <i class="fas fa-desktop" style="font-size: 2rem; color: #9f7aea; margin-bottom: 10px;"></i>
                        <h4 style="margin: 10px 0 5px 0;">Desktop App</h4>
                        <p style="font-size: 0.9rem; color: #718096;">Launch Slack app</p>
                    </div>
                </div>
                
                <div style="margin-top: 20px;">
                    <button class="config-btn" onclick="refreshCurrentTool()" style="background: #4299e1;">
                        <i class="fas fa-sync-alt"></i> Try Again
                    </button>
                </div>
                
                <div style="margin-top: 15px; font-size: 0.9rem; color: #718096;">
                    <p><strong>Recommended:</strong> Use popup window for better integration with your workspace.</p>
                </div>
            </div>
        `;
    } else {
        // Default error handling for other tools
        toolView.innerHTML = `
            <div class="config-message">
                <i class="fas fa-exclamation-triangle" style="color: #f56565;"></i>
                <h3>Cannot Embed ${displayName}</h3>
                <p>This tool blocks iframe embedding for security reasons. You can still access it by opening in a new tab.</p>
                <div style="margin-top: 20px;">
                    <button class="config-btn" onclick="openInNewTab('${toolName}')" style="margin-right: 10px;">
                        <i class="fas fa-external-link-alt"></i> Open in New Tab
                    </button>
                    <button class="config-btn" onclick="refreshCurrentTool()" style="background: #4299e1;">
                        <i class="fas fa-sync-alt"></i> Try Again
                    </button>
                </div>
                <div style="margin-top: 15px; font-size: 0.9rem; color: #718096;">
                    <p><strong>Tip:</strong> Keep this tab open and switch between tools and the new tab as needed.</p>
                </div>
            </div>
        `;
    }
}

// Open tool in new tab
function openInNewTab(toolName) {
    const url = settings.urls[toolName] || defaultUrls[toolName];
    if (url) {
        window.open(url, '_blank');
    } else {
        openToolConfig(toolName);
    }
}

// Export settings (for backup)
function exportSettings() {
    const dataStr = JSON.stringify(settings, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'workspace-settings.json';
    link.click();
    
    URL.revokeObjectURL(url);
}

// Import settings (from backup)
function importSettings(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const importedSettings = JSON.parse(e.target.result);
            settings = { ...settings, ...importedSettings };
            localStorage.setItem('workspaceSettings', JSON.stringify(settings));
            updateToolStatus();
            showNotification('Settings imported successfully!', 'success');
        } catch (error) {
            showNotification('Error importing settings file', 'error');
        }
    };
    reader.readAsText(file);
}

// Slack-specific access functions
function openSlackNewTab() {
    const url = settings.urls.slack || defaultUrls.slack;
    window.open(url, '_blank');
    showNotification('Slack opened in new tab', 'success');
}

function openSlackPopup() {
    const url = settings.urls.slack || defaultUrls.slack;
    const popup = window.open(
        url,
        'SlackPopup',
        'width=1200,height=800,scrollbars=yes,resizable=yes,toolbar=no,menubar=no,location=no,status=no'
    );
    
    if (popup) {
        popup.focus();
        showNotification('Slack opened in popup window', 'success');
    } else {
        showNotification('Popup blocked. Please allow popups for this site.', 'warning');
    }
}

function openSlackDesktop() {
    // Try to open Slack desktop app
    const slackUrl = settings.urls.slack || defaultUrls.slack;
    
    // Extract workspace from URL for desktop app
    let workspaceId = '';
    try {
        const urlParts = slackUrl.split('/');
        const clientIndex = urlParts.indexOf('client');
        if (clientIndex !== -1 && urlParts[clientIndex + 1]) {
            workspaceId = urlParts[clientIndex + 1];
        }
    } catch (e) {
        console.log('Could not extract workspace ID');
    }
    
    // Create desktop app link
    const desktopUrl = workspaceId ? `slack://open?team=${workspaceId}` : 'slack://open';
    
    // Try to open desktop app, fallback to web
    window.location.href = desktopUrl;
    
    // Fallback to web version after a short delay
    setTimeout(() => {
        showNotification('If Slack app didn\'t open, try the popup window option', 'info');
    }, 2000);
}
