document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.querySelector('.sidebar');
    const channelsPanel = document.querySelector('.channels-panel');
    const newChatBtn = document.getElementById('newChatBtn');
    const newChatModal = document.getElementById('newChatModal');
    const closeNewChatModal = document.getElementById('closeNewChatModal');
    const messageInput = document.getElementById('messageInput');
    const sendMessageBtn = document.getElementById('sendMessageBtn');
    const messagesContainer = document.getElementById('messagesContainer');
    const meetingPanel = document.getElementById('meetingPanel');
    const closeMeetingBtn = document.getElementById('closeMeetingBtn');
    const toggleMic = document.getElementById('toggleMic');
    const toggleVideo = document.getElementById('toggleVideo');
    const toggleScreenShare = document.getElementById('toggleScreenShare');
    const endCall = document.getElementById('endCall');
    const localVideo = document.getElementById('localVideo');
    const remoteVideo = document.getElementById('remoteVideo');
    
    // Toggle sidebar on small screens
    sidebarToggle.addEventListener('click', function() {
        sidebar.classList.toggle('collapsed');
    });
    
    // Toggle channels panel on small screens
    if (window.innerWidth < 992) {
        sidebarToggle.addEventListener('click', function() {
            channelsPanel.classList.toggle('active');
        });
    }
    
    // New chat modal
    newChatBtn.addEventListener('click', function() {
        newChatModal.classList.add('active');
    });
    
    closeNewChatModal.addEventListener('click', function() {
        newChatModal.classList.remove('active');
    });
    
    // Close modal when clicking outside
    newChatModal.addEventListener('click', function(e) {
        if (e.target === newChatModal) {
            newChatModal.classList.remove('active');
        }
    });
    
    // Send message functionality
    function sendMessage() {
        const messageText = messageInput.value.trim();
        if (messageText) {
            const now = new Date();
            const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            
            const messageElement = document.createElement('div');
            messageElement.className = 'message sent';
            messageElement.innerHTML = `
                <div class="message-content">
                    <div class="message-info">
                        <span class="message-sender">You</span>
                        <span class="message-time">${timeString}</span>
                    </div>
                    <p>${messageText}</p>
                </div>
            `;
            
            messagesContainer.appendChild(messageElement);
            messageInput.value = '';
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
            
            // Simulate received message after a delay
            setTimeout(() => {
                const responses = [
                    "Thanks for your message!",
                    "I'll get back to you soon.",
                    "Let me check that for you.",
                    "Great point! Let's discuss this further.",
                    "I agree with your suggestion."
                ];
                const randomResponse = responses[Math.floor(Math.random() * responses.length)];
                
                const receivedMessage = document.createElement('div');
                receivedMessage.className = 'message received';
                receivedMessage.innerHTML = `
                    <img src="https://via.placeholder.com/40" alt="User" class="message-avatar">
                    <div class="message-content">
                        <div class="message-info">
                            <span class="message-sender">Sarah Johnson</span>
                            <span class="message-time">${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                        <p>${randomResponse}</p>
                    </div>
                `;
                
                messagesContainer.appendChild(receivedMessage);
                messagesContainer.scrollTop = messagesContainer.scrollHeight;
            }, 1000 + Math.random() * 2000);
        }
    }
    
    sendMessageBtn.addEventListener('click', sendMessage);
    
    messageInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // Video call functionality
    document.querySelectorAll('.action-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.querySelector('.fa-video')) {
                startVideoCall();
            } else if (this.querySelector('.fa-phone-alt')) {
                startVoiceCall();
            } else if (this.querySelector('.fa-desktop')) {
                startScreenSharing();
            }
        });
    });
    
    function startVideoCall() {
        meetingPanel.classList.add('active');
        
        // Simulate video streams (in a real app, you would use WebRTC)
        navigator.mediaDevices.getUserMedia({ video: true, audio: true })
            .then(stream => {
                localVideo.srcObject = stream;
                
                // Simulate remote video after a delay
                setTimeout(() => {
                    // In a real app, this would be the remote stream
                    // For demo, we'll just use a placeholder
                    remoteVideo.src = 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4';
                    remoteVideo.play();
                }, 1500);
            })
            .catch(err => {
                console.error('Error accessing media devices:', err);
                alert('Could not access camera/microphone. Please check permissions.');
            });
    }
    
    function startVoiceCall() {
        meetingPanel.classList.add('active');
        remoteVideo.style.display = 'none';
        
        navigator.mediaDevices.getUserMedia({ audio: true })
            .then(stream => {
                localVideo.srcObject = stream;
            })
            .catch(err => {
                console.error('Error accessing microphone:', err);
                alert('Could not access microphone. Please check permissions.');
            });
    }
    
    function startScreenSharing() {
        meetingPanel.classList.add('active');
        
        navigator.mediaDevices.getDisplayMedia({ video: true })
            .then(stream => {
                remoteVideo.srcObject = stream;
                remoteVideo.style.display = 'block';
            })
            .catch(err => {
                console.error('Error sharing screen:', err);
                alert('Could not share screen. Please check permissions.');
            });
    }
    
    closeMeetingBtn.addEventListener('click', endCurrentCall);
    endCall.addEventListener('click', endCurrentCall);
    
    function endCurrentCall() {
        meetingPanel.classList.remove('active');
        
        // Stop all tracks
        if (localVideo.srcObject) {
            localVideo.srcObject.getTracks().forEach(track => track.stop());
            localVideo.srcObject = null;
        }
        
        if (remoteVideo.srcObject) {
            remoteVideo.srcObject.getTracks().forEach(track => track.stop());
            remoteVideo.srcObject = null;
        } else if (remoteVideo.src) {
            remoteVideo.pause();
            remoteVideo.removeAttribute('src');
        }
        
        remoteVideo.style.display = 'block';
    }
    
    // Toggle mic/video during call
    let isMicMuted = false;
    let isVideoOff = false;
    
    toggleMic.addEventListener('click', function() {
        isMicMuted = !isMicMuted;
        if (localVideo.srcObject) {
            localVideo.srcObject.getAudioTracks().forEach(track => {
                track.enabled = !isMicMuted;
            });
        }
        this.classList.toggle('muted', isMicMuted);
        this.innerHTML = isMicMuted ? '<i class="fas fa-microphone-slash"></i>' : '<i class="fas fa-microphone"></i>';
    });
    
    toggleVideo.addEventListener('click', function() {
        isVideoOff = !isVideoOff;
        if (localVideo.srcObject) {
            localVideo.srcObject.getVideoTracks().forEach(track => {
                track.enabled = !isVideoOff;
            });
        }
        this.classList.toggle('off', isVideoOff);
        this.innerHTML = isVideoOff ? '<i class="fas fa-video-slash"></i>' : '<i class="fas fa-video"></i>';
    });
    
    // Channel click handler
    document.querySelectorAll('.channel').forEach(channel => {
        channel.addEventListener('click', function() {
            document.querySelector('.channel.active')?.classList.remove('active');
            this.classList.add('active');
            
            // Update chat header
            const chatHeader = document.querySelector('.chat-info');
            chatHeader.querySelector('h3').textContent = this.querySelector('.channel-info h3').textContent;
            
            // Simulate loading messages
            messagesContainer.innerHTML = `
                <div class="message-date">Today</div>
                <div class="message received">
                    <img src="https://via.placeholder.com/40" alt="User" class="message-avatar">
                    <div class="message-content">
                        <div class="message-info">
                            <span class="message-sender">${this.querySelector('.channel-info h3').textContent}</span>
                            <span class="message-time">Just now</span>
                        </div>
                        <p>Welcome to the chat!</p>
                    </div>
                </div>
            `;
            
            // Clear unread count
            this.querySelector('.unread-count')?.remove();
        });
    });
    
    // Initialize with first channel active
    document.querySelector('.channel').click();
    
    // Auto-scroll messages to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
});