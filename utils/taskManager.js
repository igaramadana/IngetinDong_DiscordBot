const fs = require('fs');
const path = require('path');
const config = require('../config/config');

const TASKS_FILE = path.join(__dirname, '..', 'data', 'tasks.json');

class TaskManager {
    constructor() {
        this.ensureDataDirectory();
        this.tasks = this.loadTasks();
    }

    ensureDataDirectory() {
        const dataDir = path.join(__dirname, '..', 'data');
        if (!fs.existsSync(dataDir)) {
            fs.mkdirSync(dataDir, { recursive: true });
        }
    }

    loadTasks() {
        try {
            if (fs.existsSync(TASKS_FILE)) {
                const data = fs.readFileSync(TASKS_FILE, 'utf8');
                return JSON.parse(data);
            }
        } catch (err) {
            console.error('Error loading tasks:', err);
        }
        return [];
    }

    saveTasks() {
        try {
            fs.writeFileSync(TASKS_FILE, JSON.stringify(this.tasks, null, 2));
            return true;
        } catch (err) {
            console.error('Error saving tasks:', err);
            return false;
        }
    }

    getAllTasks() {
        return this.tasks;
    }

    getActiveTasks() {
        return this.tasks.filter(t => !t.selesai);
    }

    getTaskById(id) {
        return this.tasks.find(t => t.id === id);
    }

    addTask(taskData) {
        const newTask = {
            id: this.tasks.length > 0 ? Math.max(...this.tasks.map(t => t.id)) + 1 : 1,
            ...taskData,
            selesai: false,
            reminded24h: false,
            reminded1h: false
        };
        
        this.tasks.push(newTask);
        this.saveTasks();
        return newTask;
    }

    updateTask(id, updates) {
        const index = this.tasks.findIndex(t => t.id === id);
        if (index === -1) return null;

        this.tasks[index] = {
            ...this.tasks[index],
            ...updates
        };
        
        this.saveTasks();
        return this.tasks[index];
    }

    deleteTask(id) {
        const index = this.tasks.findIndex(t => t.id === id);
        if (index === -1) return null;

        const deletedTask = this.tasks[index];
        this.tasks.splice(index, 1);
        this.saveTasks();
        return deletedTask;
    }

    markAsCompleted(id) {
        return this.updateTask(id, { selesai: true });
    }

    getExpiredTasks() {
        const now = new Date();
        return this.tasks.filter(t => !t.selesai && new Date(t.deadline) < now);
    }

    deleteExpiredTasks() {
        const expired = this.getExpiredTasks();
        expired.forEach(task => {
            this.deleteTask(task.id);
        });
        return expired;
    }
}

module.exports = new TaskManager();