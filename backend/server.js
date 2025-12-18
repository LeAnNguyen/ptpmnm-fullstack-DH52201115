const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// Serve frontend static files
app.use(express.static(path.join(__dirname, '../frontend')));

// Database file path
const dbPath = path.join(__dirname, 'database.json');

// Initialize database if not exists
async function initDatabase() {
    try {
        await fs.access(dbPath);
        console.log('Database file exists');
    } catch {
        const initialData = {
            students: [
                { id: 1, mssv: 'DH52201115', name: 'Le An Nguyen', class: 'PTPMNM', score: 10 },
                { id: 2, mssv: 'DH52201116', name: 'Student 2', class: 'PTPMNM', score: 9 },
                { id: 3, mssv: 'DH52201117', name: 'Student 3', class: 'PTPMNM', score: 8 }
            ],
            lastUpdated: new Date().toISOString()
        };
        await fs.writeFile(dbPath, JSON.stringify(initialData, null, 2));
        console.log('Database initialized');
    }
}

// API Routes
app.get('/api/mssv', (req, res) => {
    res.json({
        mssv: 'DH52201115',
        name: 'Le An Nguyen',
        project: 'PTPMNM Fullstack - GitHub CI/CD',
        backend: 'Node.js + Express',
        database: 'JSON (simulated)',
        deploy: 'Render + GitHub Actions',
        timestamp: new Date().toISOString(),
        status: 'API is working!'
    });
});

app.get('/api/students', async (req, res) => {
    try {
        const data = await fs.readFile(dbPath, 'utf8');
        const db = JSON.parse(data);
        res.json(db.students);
    } catch (error) {
        res.status(500).json({ error: 'Database error', details: error.message });
    }
});

app.get('/api/students/:mssv', async (req, res) => {
    try {
        const data = await fs.readFile(dbPath, 'utf8');
        const db = JSON.parse(data);
        const student = db.students.find(s => s.mssv === req.params.mssv);
        
        if (student) {
            res.json(student);
        } else {
            res.status(404).json({ error: 'Student not found' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Database error', details: error.message });
    }
});

app.get('/api/health', (req, res) => {
    res.json({
        status: 'healthy',
        service: 'PTPMNM Backend API',
        student: 'DH52201115',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// Root route
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>PTPMNM Backend API</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 40px; max-width: 800px; margin: 0 auto; }
                h1 { color: #333; }
                .endpoint { background: #f5f5f5; padding: 15px; margin: 10px 0; border-radius: 5px; }
                code { background: #e9ecef; padding: 2px 5px; border-radius: 3px; }
            </style>
        </head>
        <body>
            <h1>🚀 PTPMNM Backend API</h1>
            <p><strong>MSSV:</strong> DH52201115</p>
            <p><strong>Deployed on:</strong> Render (Full Cloud)</p>
            <p><strong>CI/CD:</strong> GitHub Actions</p>
            
            <h3>Available Endpoints:</h3>
            <div class="endpoint">
                <code>GET /api/mssv</code> - Student information
            </div>
            <div class="endpoint">
                <code>GET /api/students</code> - List all students
            </div>
            <div class="endpoint">
                <code>GET /api/students/DH52201115</code> - Get specific student
            </div>
            <div class="endpoint">
                <code>GET /api/health</code> - Health check
            </div>
            
            <p><a href="/index.html">Go to Frontend</a></p>
            <p style="margin-top: 30px; color: #666;">
                This backend is automatically deployed when code is pushed to GitHub main branch.
            </p>
        </body>
        </html>
    `);
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, async () => {
    await initDatabase();
    console.log(`
    ========================================
    🚀 PTPMNM Backend Server Started!
    ========================================
    🔗 Local: http://localhost:${PORT}
    📡 API: http://localhost:${PORT}/api/mssv
    👨‍🎓 Student: DH52201115
    🗄️ Database: JSON file (simulated)
    ⚡ Uptime: ${new Date().toISOString()}
    ========================================
    `);
});