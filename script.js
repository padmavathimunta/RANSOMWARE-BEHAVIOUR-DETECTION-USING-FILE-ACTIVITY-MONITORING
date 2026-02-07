// Ransomware Detection System - Main Script
class RansomwareDetector {
    constructor() {
        this.isMonitoring = false;
        this.monitoringInterval = null;
        this.fileSystem = new Map(); // Simulated file system
        this.activityHistory = [];
        this.suspiciousPatterns = {
            massModification: [],
            encryptionExtensions: ['.encrypted', '.locked', '.crypt', '.crypto', '.enc'],
            ransomNotes: ['README.txt', 'DECRYPT.txt', 'HOW_TO_DECRYPT.txt', 'RECOVERY.txt'],
            rapidChanges: 0,
            massDeletes: 0
        };
        this.stats = {
            totalFiles: 0,
            suspiciousEvents: 0,
            rapidChanges: 0,
            threatLevel: 'LOW',
            attackProbability: 0,
            vectorScores: {
                massChanges: 0,
                extensions: 0,
                ransomNotes: 0,
                deletion: 0,
                systemMods: 0
            }
        };
        
        this.init();
    }

    init() {
        // Initialize DOM elements
        this.elements = {
            startBtn: document.getElementById('startBtn'),
            stopBtn: document.getElementById('stopBtn'),
            clearBtn: document.getElementById('clearBtn'),
            folderPath: document.getElementById('folderPath'),
            scanInterval: document.getElementById('scanInterval'),
            activityLog: document.getElementById('activityLog'),
            totalFiles: document.getElementById('totalFiles'),
            threatLevel: document.getElementById('threatLevel'),
            suspiciousEvents: document.getElementById('suspiciousEvents'),
            rapidChanges: document.getElementById('rapidChanges'),
            logFilter: document.getElementById('logFilter'),
            alertContainer: document.getElementById('alertContainer'),
            attackPercentage: document.getElementById('attackPercentage'),
            riskMeterFill: document.getElementById('riskMeterFill'),
            vectorMassChanges: document.getElementById('vectorMassChanges'),
            vectorExtensions: document.getElementById('vectorExtensions'),
            vectorRansomNotes: document.getElementById('vectorRansomNotes'),
            vectorDeletion: document.getElementById('vectorDeletion'),
            vectorSystemMods: document.getElementById('vectorSystemMods'),
            vectorMassChangesBar: document.getElementById('vectorMassChangesBar'),
            vectorExtensionsBar: document.getElementById('vectorExtensionsBar'),
            vectorRansomNotesBar: document.getElementById('vectorRansomNotesBar'),
            vectorDeletionBar: document.getElementById('vectorDeletionBar'),
            vectorSystemModsBar: document.getElementById('vectorSystemModsBar')
        };

        // Bind event listeners
        this.elements.startBtn.addEventListener('click', () => this.startMonitoring());
        this.elements.stopBtn.addEventListener('click', () => this.stopMonitoring());
        this.elements.clearBtn.addEventListener('click', () => this.clearLogs());
        this.elements.logFilter.addEventListener('change', () => this.filterLogs());

        // Initialize simulated file system
        this.initializeFileSystem();
        this.updateStats();
    }

    initializeFileSystem() {
        // Create a simulated file system with sample files
        const sampleFiles = [
            { name: 'document1.pdf', size: 1024, modified: Date.now() },
            { name: 'image1.jpg', size: 2048, modified: Date.now() },
            { name: 'spreadsheet.xlsx', size: 512, modified: Date.now() },
            { name: 'presentation.pptx', size: 3072, modified: Date.now() },
            { name: 'notes.txt', size: 256, modified: Date.now() }
        ];

        sampleFiles.forEach(file => {
            this.fileSystem.set(file.name, file);
        });

        this.stats.totalFiles = this.fileSystem.size;
    }

    startMonitoring() {
        if (this.isMonitoring) return;

        this.isMonitoring = true;
        this.elements.startBtn.disabled = true;
        this.elements.stopBtn.disabled = false;

        const interval = parseInt(this.elements.scanInterval.value);
        
        this.logActivity('info', `Monitoring started on: ${this.elements.folderPath.value}`);
        this.logActivity('info', `Scan interval: ${interval}ms`);

        // Start monitoring simulation
        this.monitoringInterval = setInterval(() => {
            this.scanForThreats();
        }, interval);

        // Simulate random file activities
        this.simulateFileActivity();
    }

    stopMonitoring() {
        if (!this.isMonitoring) return;

        this.isMonitoring = false;
        this.elements.startBtn.disabled = false;
        this.elements.stopBtn.disabled = true;

        if (this.monitoringInterval) {
            clearInterval(this.monitoringInterval);
            this.monitoringInterval = null;
        }

        this.logActivity('info', 'Monitoring stopped');
    }

    scanForThreats() {
        // Check for suspicious patterns
        this.checkMassModification();
        this.checkEncryptionPatterns();
        this.checkRansomNotes();
        this.updateThreatLevel();
    }

    checkMassModification() {
        const now = Date.now();
        const recentChanges = this.suspiciousPatterns.massModification.filter(
            timestamp => now - timestamp < 5000
        );

        this.suspiciousPatterns.massModification = recentChanges;

        if (recentChanges.length > 5) {
            this.stats.suspiciousEvents++;
            this.stats.rapidChanges++;
            this.logActivity('critical', `⚠️ CRITICAL: Mass file modification detected! ${recentChanges.length} files changed in 5 seconds`);
            this.showAlert('critical', 'RANSOMWARE ALERT: Mass file modification detected!');
        }
    }

    checkEncryptionPatterns() {
        for (let [filename, file] of this.fileSystem) {
            const hasEncryptionExt = this.suspiciousPatterns.encryptionExtensions.some(
                ext => filename.toLowerCase().endsWith(ext)
            );

            if (hasEncryptionExt) {
                this.stats.suspiciousEvents++;
                this.logActivity('critical', `⚠️ CRITICAL: Encryption-like extension detected: ${filename}`);
                this.showAlert('critical', `Suspicious file detected: ${filename}`);
            }
        }
    }

    checkRansomNotes() {
        for (let [filename] of this.fileSystem) {
            if (this.suspiciousPatterns.ransomNotes.includes(filename)) {
                this.stats.suspiciousEvents++;
                this.logActivity('critical', `⚠️ CRITICAL: Potential ransom note detected: ${filename}`);
                this.showAlert('critical', 'RANSOMWARE ALERT: Ransom note detected!');
            }
        }
    }

    updateThreatLevel() {
        const suspiciousCount = this.stats.suspiciousEvents;
        
        if (suspiciousCount === 0) {
            this.stats.threatLevel = 'LOW';
            this.elements.threatLevel.style.color = '#00d9ff';
        } else if (suspiciousCount < 3) {
            this.stats.threatLevel = 'MEDIUM';
            this.elements.threatLevel.style.color = '#ffd700';
        } else if (suspiciousCount < 5) {
            this.stats.threatLevel = 'HIGH';
            this.elements.threatLevel.style.color = '#ff8c00';
        } else {
            this.stats.threatLevel = 'CRITICAL';
            this.elements.threatLevel.style.color = '#ff0040';
        }

        this.updateStats();
    }

    simulateFileActivity() {
        if (!this.isMonitoring) return;

        // Simulate random file changes
        setTimeout(() => {
            if (!this.isMonitoring) return;

            const action = Math.random();
            
            if (action < 0.3) {
                this.simulateFileModification();
            } else if (action < 0.5) {
                this.simulateFileCreation();
            } else if (action < 0.6) {
                this.simulateFileDeletion();
            } else if (action < 0.65) {
                // Simulate suspicious activity (less frequent)
                this.simulateSuspiciousActivity();
            }

            // Continue simulation
            if (this.isMonitoring) {
                const delay = Math.random() * 5000 + 2000; // 2-7 seconds
                setTimeout(() => this.simulateFileActivity(), delay);
            }
        }, Math.random() * 3000 + 1000);
    }

    simulateFileModification() {
        const files = Array.from(this.fileSystem.keys());
        if (files.length === 0) return;

        const randomFile = files[Math.floor(Math.random() * files.length)];
        const file = this.fileSystem.get(randomFile);
        
        file.modified = Date.now();
        file.size = Math.floor(Math.random() * 5000) + 500;
        
        this.suspiciousPatterns.massModification.push(Date.now());
        this.logActivity('info', `File modified: ${randomFile}`);
    }

    simulateFileCreation() {
        const fileTypes = ['document', 'image', 'spreadsheet', 'video', 'data'];
        const extensions = ['.pdf', '.jpg', '.xlsx', '.mp4', '.dat'];
        
        const type = fileTypes[Math.floor(Math.random() * fileTypes.length)];
        const ext = extensions[Math.floor(Math.random() * extensions.length)];
        const filename = `${type}_${Date.now()}${ext}`;
        
        this.fileSystem.set(filename, {
            name: filename,
            size: Math.floor(Math.random() * 3000) + 500,
            modified: Date.now()
        });
        
        this.stats.totalFiles = this.fileSystem.size;
        this.logActivity('info', `File created: ${filename}`);
        this.updateStats();
    }

    simulateFileDeletion() {
        const files = Array.from(this.fileSystem.keys());
        if (files.length <= 3) return; // Keep at least 3 files

        const randomFile = files[Math.floor(Math.random() * files.length)];
        this.fileSystem.delete(randomFile);
        
        this.stats.totalFiles = this.fileSystem.size;
        this.logActivity('warning', `File deleted: ${randomFile}`);
        this.updateStats();
    }

    simulateSuspiciousActivity() {
        const activities = [
            () => {
                // Simulate mass file modification
                const count = Math.floor(Math.random() * 5) + 6;
                for (let i = 0; i < count; i++) {
                    this.suspiciousPatterns.massModification.push(Date.now());
                }
                this.logActivity('critical', `⚠️ Detected rapid file changes: ${count} files`);
            },
            () => {
                // Create encrypted file
                const filename = `important_${Date.now()}.encrypted`;
                this.fileSystem.set(filename, {
                    name: filename,
                    size: Math.floor(Math.random() * 2000),
                    modified: Date.now()
                });
                this.stats.totalFiles = this.fileSystem.size;
                this.logActivity('critical', `⚠️ Suspicious file extension detected: ${filename}`);
            },
            () => {
                // Create ransom note
                const note = this.suspiciousPatterns.ransomNotes[
                    Math.floor(Math.random() * this.suspiciousPatterns.ransomNotes.length)
                ];
                this.fileSystem.set(note, {
                    name: note,
                    size: 1024,
                    modified: Date.now()
                });
                this.stats.totalFiles = this.fileSystem.size;
                this.logActivity('critical', `⚠️ RANSOM NOTE DETECTED: ${note}`);
            }
        ];

        const randomActivity = activities[Math.floor(Math.random() * activities.length)];
        randomActivity();
    }

    logActivity(type, message) {
        const timestamp = new Date().toLocaleTimeString();
        const logEntry = document.createElement('div');
        logEntry.className = `log-entry ${type}`;
        logEntry.setAttribute('data-type', type);
        
        logEntry.innerHTML = `
            <span class="timestamp">[${timestamp}]</span>
            <span class="message">${message}</span>
        `;

        this.elements.activityLog.insertBefore(logEntry, this.elements.activityLog.firstChild);
        
        // Keep only last 100 entries
        while (this.elements.activityLog.children.length > 100) {
            this.elements.activityLog.removeChild(this.elements.activityLog.lastChild);
        }

        // Auto-scroll to top
        this.elements.activityLog.scrollTop = 0;
    }

    showAlert(type, message) {
        const alert = document.createElement('div');
        alert.className = `alert ${type}`;
        
        alert.innerHTML = `
            <span>${message}</span>
            <button class="alert-close" onclick="this.parentElement.remove()">×</button>
        `;

        this.elements.alertContainer.appendChild(alert);

        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (alert.parentElement) {
                alert.remove();
            }
        }, 5000);
    }

    updateStats() {
        this.elements.totalFiles.textContent = this.stats.totalFiles;
        this.elements.threatLevel.textContent = this.stats.threatLevel;
        this.elements.suspiciousEvents.textContent = this.stats.suspiciousEvents;
        this.elements.rapidChanges.textContent = this.stats.rapidChanges;
        
        // Calculate and display attack probability
        this.calculateAttackProbability();
        this.updateAttackProbabilityDisplay();
        this.updateVectorDisplay();
    }
    
    calculateAttackProbability() {
        // Reset vector scores
        this.stats.vectorScores = {
            massChanges: 0,
            extensions: 0,
            ransomNotes: 0,
            deletion: 0,
            systemMods: 0
        };
        
        // Mass file changes (0-30 points)
        const recentChanges = this.suspiciousPatterns.massModification.filter(
            timestamp => Date.now() - timestamp < 10000
        ).length;
        this.stats.vectorScores.massChanges = Math.min((recentChanges / 20) * 30, 30);
        
        // Suspicious extensions (0-25 points)
        let encryptedFiles = 0;
        this.fileSystem.forEach(file => {
            if (this.suspiciousPatterns.encryptionExtensions.some(ext => file.name.endsWith(ext))) {
                encryptedFiles++;
            }
        });
        this.stats.vectorScores.extensions = Math.min((encryptedFiles / 5) * 25, 25);
        
        // Ransom notes detected (0-25 points)
        let ransomNotesFound = 0;
        this.fileSystem.forEach(file => {
            if (this.suspiciousPatterns.ransomNotes.includes(file.name)) {
                ransomNotesFound++;
            }
        });
        this.stats.vectorScores.ransomNotes = Math.min((ransomNotesFound / 2) * 25, 25);
        
        // Mass deletions (0-10 points)
        this.stats.vectorScores.deletion = Math.min((this.suspiciousPatterns.massDeletes / 10) * 10, 10);
        
        // System modifications (0-10 points)
        this.stats.vectorScores.systemMods = Math.min((this.stats.rapidChanges / 5) * 10, 10);
        
        // Calculate total probability
        this.stats.attackProbability = Math.round(
            this.stats.vectorScores.massChanges +
            this.stats.vectorScores.extensions +
            this.stats.vectorScores.ransomNotes +
            this.stats.vectorScores.deletion +
            this.stats.vectorScores.systemMods
        );
        
        // Cap at 100%
        this.stats.attackProbability = Math.min(this.stats.attackProbability, 100);
    }
    
    updateAttackProbabilityDisplay() {
        const percentage = this.stats.attackProbability;
        
        // Update percentage text
        this.elements.attackPercentage.textContent = `${percentage}%`;
        
        // Update risk meter fill
        this.elements.riskMeterFill.style.width = `${percentage}%`;
        
        // Change color based on risk level
        if (percentage < 20) {
            this.elements.attackPercentage.style.color = '#00ff00';
        } else if (percentage < 40) {
            this.elements.attackPercentage.style.color = '#7fff00';
        } else if (percentage < 60) {
            this.elements.attackPercentage.style.color = '#ffff00';
        } else if (percentage < 80) {
            this.elements.attackPercentage.style.color = '#ff8c00';
        } else {
            this.elements.attackPercentage.style.color = '#ff0000';
        }
    }
    
    updateVectorDisplay() {
        // Update Mass Changes
        const massChangesPercent = Math.round((this.stats.vectorScores.massChanges / 30) * 100);
        this.elements.vectorMassChanges.textContent = `${massChangesPercent}%`;
        this.elements.vectorMassChangesBar.style.width = `${massChangesPercent}%`;
        
        // Update Extensions
        const extensionsPercent = Math.round((this.stats.vectorScores.extensions / 25) * 100);
        this.elements.vectorExtensions.textContent = `${extensionsPercent}%`;
        this.elements.vectorExtensionsBar.style.width = `${extensionsPercent}%`;
        
        // Update Ransom Notes
        const ransomNotesPercent = Math.round((this.stats.vectorScores.ransomNotes / 25) * 100);
        this.elements.vectorRansomNotes.textContent = `${ransomNotesPercent}%`;
        this.elements.vectorRansomNotesBar.style.width = `${ransomNotesPercent}%`;
        
        // Update Deletion
        const deletionPercent = Math.round((this.stats.vectorScores.deletion / 10) * 100);
        this.elements.vectorDeletion.textContent = `${deletionPercent}%`;
        this.elements.vectorDeletionBar.style.width = `${deletionPercent}%`;
        
        // Update System Mods
        const systemModsPercent = Math.round((this.stats.vectorScores.systemMods / 10) * 100);
        this.elements.vectorSystemMods.textContent = `${systemModsPercent}%`;
        this.elements.vectorSystemModsBar.style.width = `${systemModsPercent}%`;
    }

    clearLogs() {
        this.elements.activityLog.innerHTML = `
            <div class="log-entry info">
                <span class="timestamp">[--:--:--]</span>
                <span class="message">Logs cleared. System ready.</span>
            </div>
        `;
        
        // Reset stats
        this.stats.suspiciousEvents = 0;
        this.stats.rapidChanges = 0;
        this.stats.threatLevel = 'LOW';
        this.stats.attackProbability = 0;
        this.elements.threatLevel.style.color = '#00d9ff';
        this.suspiciousPatterns.massModification = [];
        this.suspiciousPatterns.massDeletes = 0;
        
        this.updateStats();
    }

    filterLogs() {
        const filter = this.elements.logFilter.value;
        const entries = this.elements.activityLog.querySelectorAll('.log-entry');

        entries.forEach(entry => {
            if (filter === 'all') {
                entry.style.display = 'block';
            } else {
                const type = entry.getAttribute('data-type');
                entry.style.display = type === filter ? 'block' : 'none';
            }
        });
    }
}

// Initialize the detector when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.detector = new RansomwareDetector();
    console.log('🛡️ Ransomware Detection System Initialized');
});