document.addEventListener('DOMContentLoaded', async () => {
    const messageElement = document.getElementById('message');
    
    try {
        const response = await fetch('/api/hello');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        messageElement.textContent = data.message;
    } catch (error) {
        messageElement.textContent = `Error: ${error.message}`;
        messageElement.style.color = '#e74c3c';
        console.error('Failed to fetch message:', error);
    }
});
