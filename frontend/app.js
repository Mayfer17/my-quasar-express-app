// app.js
document.addEventListener('DOMContentLoaded', function() {
    const baseUrl = 'http://localhost:3000';
    
    // Elements
    const studentInfoDiv = document.getElementById('student-info');
    const datetimeInfoDiv = document.getElementById('datetime-info');
    const systemInfoDiv = document.getElementById('system-info');
    const allInfoDiv = document.getElementById('all-info');
    const statusDiv = document.getElementById('status');
    const loadingDiv = document.getElementById('loading');
    
    // Fetch data from backend
    async function fetchData(endpoint) {
        try {
            showLoading(true);
            const response = await fetch(`${baseUrl}${endpoint}`);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            showLoading(false);
            return data;
        } catch (error) {
            showLoading(false);
            showError(`Error fetching data: ${error.message}`);
            return null;
        }
    }
    
    // Display student info
    async function displayStudentInfo() {
        const data = await fetchData('/api/student');
        
        if (data && data.success) {
            const student = data.data;
            studentInfoDiv.innerHTML = `
                <div class="info-card">
                    <h3>📚 ข้อมูลนักศึกษา</h3>
                    <p><strong>ชื่อ:</strong> ${student.firstName}</p>
                    <p><strong>นามสกุล:</strong> ${student.lastName}</p>
                    <p><strong>รหัสนักศึกษา:</strong> ${student.studentId}</p>
                    <p><strong>คณะ:</strong> ${student.faculty}</p>
                    <p><strong>มหาวิทยาลัย:</strong> ${student.university}</p>
                    <p class="timestamp">อัปเดต: ${new Date(data.timestamp).toLocaleString('th-TH')}</p>
                </div>
            `;
        }
    }
    
    // Display datetime
    async function displayDateTime() {
        const data = await fetchData('/api/datetime');
        
        if (data && data.success) {
            datetimeInfoDiv.innerHTML = `
                <div class="info-card">
                    <h3>🕒 วันที่และเวลา</h3>
                    <p><strong>เวลาปัจจุบัน:</strong> ${data.data.datetime}</p>
                    <p><strong>ISO Format:</strong> ${data.data.iso}</p>
                </div>
            `;
        }
    }
    
    // Display system info
    async function displaySystemInfo() {
        const data = await fetchData('/api/system');
        
        if (data && data.success) {
            const system = data.data;
            // Convert bytes to MB
            const memoryUsage = {
                rss: (system.memoryUsage.rss / 1024 / 1024).toFixed(2),
                heapTotal: (system.memoryUsage.heapTotal / 1024 / 1024).toFixed(2),
                heapUsed: (system.memoryUsage.heapUsed / 1024 / 1024).toFixed(2)
            };
            
            systemInfoDiv.innerHTML = `
                <div class="info-card">
                    <h3>💻 ข้อมูลระบบ</h3>
                    <p><strong>แพลตฟอร์ม:</strong> ${system.platform}</p>
                    <p><strong>Node.js เวอร์ชัน:</strong> ${system.nodeVersion}</p>
                    <h4>การใช้หน่วยความจำ:</h4>
                    <p><strong>RSS:</strong> ${memoryUsage.rss} MB</p>
                    <p><strong>Heap Total:</strong> ${memoryUsage.heapTotal} MB</p>
                    <p><strong>Heap Used:</strong> ${memoryUsage.heapUsed} MB</p>
                </div>
            `;
        }
    }
    
    // Display all info
    async function displayAllInfo() {
        const data = await fetchData('/api/all');
        
        if (data && data.success) {
            const allData = data.data;
            allInfoDiv.innerHTML = `
                <div class="info-card">
                    <h3>📊 ข้อมูลทั้งหมด</h3>
                    <div class="all-info-section">
                        <h4>ข้อมูลนักศึกษา:</h4>
                        <p>${allData.student.firstName} ${allData.student.lastName} (${allData.student.studentId})</p>
                    </div>
                    <div class="all-info-section">
                        <h4>วันที่และเวลา:</h4>
                        <p>${allData.datetime}</p>
                    </div>
                    <div class="all-info-section">
                        <h4>ข้อมูลระบบ:</h4>
                        <p>${allData.system.platform} | Node.js ${allData.system.nodeVersion}</p>
                    </div>
                </div>
            `;
        }
    }
    
    // Check backend status
    async function checkBackendStatus() {
        try {
            const response = await fetch(`${baseUrl}/health`);
            if (response.ok) {
                statusDiv.innerHTML = '<span class="status-connected">✅ Connected to Backend</span>';
                return true;
            }
        } catch (error) {
            statusDiv.innerHTML = '<span class="status-disconnected">❌ Backend Connection Failed</span>';
            return false;
        }
    }
    
    // Show loading indicator
    function showLoading(show) {
        loadingDiv.style.display = show ? 'block' : 'none';
    }
    
    // Show error message
    function showError(message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        document.body.appendChild(errorDiv);
        
        setTimeout(() => {
            errorDiv.remove();
        }, 5000);
    }
    
    // Initialize
    async function init() {
        const isConnected = await checkBackendStatus();
        
        if (isConnected) {
            await Promise.all([
                displayStudentInfo(),
                displayDateTime(),
                displaySystemInfo(),
                displayAllInfo()
            ]);
        }
        
        // Auto-refresh every 30 seconds
        setInterval(async () => {
            await checkBackendStatus();
            await displayDateTime();
            await displaySystemInfo();
        }, 30000);
    }
    
    // Start the application
    init();
});