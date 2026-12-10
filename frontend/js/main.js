document.addEventListener('DOMContentLoaded', () => {
    const modelSelect = document.getElementById('modelSelect');
    const statusDiv = document.getElementById('status');
    const userInput = document.getElementById('userInput');
    const sendBtn = document.getElementById('sendBtn');
    const messages = document.getElementById('messages');

    // Función para obtener modelos del backend
    async function fetchModels() {
        try {
            statusDiv.textContent = 'Estado: Conectando...';
            // Asumimos que el backend estará en el mismo dominio bajo /api
            const response = await fetch('/api/models');
            if (!response.ok) throw new Error('Error al obtener modelos');
            
            const data = await response.json();
            modelSelect.innerHTML = ''; // Limpiar opciones actuales
            
            data.models.forEach(model => {
                const option = document.createElement('option');
                option.value = model.name;
                option.textContent = model.name;
                modelSelect.appendChild(option);
            });
            
            statusDiv.textContent = 'Estado: Conectado';
        } catch (error) {
            console.error('Error:', error);
            statusDiv.textContent = 'Estado: Error de conexión';
            modelSelect.innerHTML = '<option>Error al cargar modelos</option>';
        }
    }

    // Llamar a la función al iniciar
    fetchModels();

    function addMessage(role, content) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${role}`;
        msgDiv.textContent = content;
        messages.appendChild(msgDiv);
        messages.scrollTop = messages.scrollHeight;
    }

    sendBtn.addEventListener('click', () => {
        const text = userInput.value;
        if (!text) return;
        addMessage('user', text);
        userInput.value = '';
        
        // Aquí conectaremos con el backend en la siguiente fase
        console.log('Mensaje enviado:', text);
    });
});
