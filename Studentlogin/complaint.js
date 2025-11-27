// My Gen Complaint Box - Complaint Form JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const complaintForm = document.getElementById('complaintForm');
    const submitBtn = document.querySelector('.submit-btn');
    
    // Set loading state
    function setLoadingState(isLoading) {
        if (isLoading) {
            submitBtn.innerHTML = 'Submitting Complaint...';
            submitBtn.disabled = true;
        } else {
            submitBtn.innerHTML = 'Submit Complaint';
            submitBtn.disabled = false;
        }
    }
    
    // Show message
    function showMessage(message, type = 'info') {
        const existingMessage = document.querySelector('.message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `message message-${type}`;
        messageDiv.textContent = message;
        messageDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 5px;
            color: white;
            font-weight: bold;
            z-index: 1000;
            animation: slideIn 0.3s ease;
            max-width: 300px;
        `;
        
        const colors = {
            success: '#4CAF50',
            error: '#f44336',
            warning: '#ff9800',
            info: '#2196F3'
        };
        messageDiv.style.background = colors[type] || colors.info;
        
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            messageDiv.remove();
        }, 5000);
    }
    
    // Complaint form submission
    complaintForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const complaintType = document.getElementById('complaintType').value;
        const complaintTitle = document.getElementById('complaintTitle').value.trim();
        const complaintDescription = document.getElementById('complaintDescription').value.trim();
        const priority = document.getElementById('priority').value;
        const isAnonymous = document.getElementById('anonymous').checked;
        
        if (!complaintType || !complaintTitle || !complaintDescription || !priority) {
            showMessage('Please fill in all required fields!', 'error');
            return;
        }
        
        if (complaintDescription.length < 10) {
            showMessage('Please provide a more detailed description (at least 10 characters)', 'error');
            return;
        }
        
        setLoadingState(true);
        
        // Simulate complaint submission
        setTimeout(function() {
            showMessage('Complaint submitted successfully! Your complaint ID: PSNA' + Math.random().toString().substr(2, 6), 'success');
            
            // Reset form
            complaintForm.reset();
            
            setLoadingState(false);
            
            // Optionally redirect back to login after success
            setTimeout(function() {
                if (confirm('Complaint submitted! Would you like to submit another complaint?')) {
                    complaintForm.reset();
                } else {
                    window.location.href = 'index.html';
                }
            }, 3000);
            
        }, 2000);
    });
});