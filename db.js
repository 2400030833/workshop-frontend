const DB_KEY = 'skillforge_db';

const initialData = {
    users: [
        { id: '1', name: 'Admin User', email: 'admin@react.com', password: 'admin123', role: 'admin', createdAt: new Date().toISOString() },
        { id: '2', name: 'Jane Doe', email: 'jane@example.com', password: 'user123', role: 'user', createdAt: new Date().toISOString() }
    ],
    workshops: [
        { id: 'w1', title: 'UX/UI Design Fundamentals', category: 'Design', date: '2025-05-15', time: '10:00 AM', instructor: 'Sarah Jenkins', duration: '2 hours', maxSlots: 30, level: 'Beginner', status: 'upcoming', emoji: '🎨', color: 'linear-gradient(135deg,#6366f1,#8b5cf6)', description: 'Learn the principles of modern user interface design.' },
        { id: 'w2', title: 'Advanced React Patterns', category: 'Development', date: '2025-05-20', time: '02:00 PM', instructor: 'David Chen', duration: '3 hours', maxSlots: 25, level: 'Advanced', status: 'upcoming', emoji: '⚛️', color: 'linear-gradient(135deg,#14b8a6,#6366f1)', description: 'Master complex React patterns and performance optimization.' },
        { id: 'w3', title: 'Digital Marketing 101', category: 'Marketing', date: '2025-05-25', time: '11:00 AM', instructor: 'Emma Wilson', duration: '1.5 hours', maxSlots: 50, level: 'Beginner', status: 'upcoming', emoji: '📈', color: 'linear-gradient(135deg,#f59e0b,#ef4444)', description: 'Introduction to effective digital marketing strategies.' }
    ],
    registrations: [],
    currentUser: null
};

const getDB = () => {
    const data = localStorage.getItem(DB_KEY);
    if (!data) {
        localStorage.setItem(DB_KEY, JSON.stringify(initialData));
        return initialData;
    }
    return JSON.parse(data);
};

const saveDB = (data) => {
    localStorage.setItem(DB_KEY, JSON.stringify(data));
};

export const DB = {
    getUsers: () => getDB().users,
    getUserByEmail: (email) => getDB().users.find(u => u.email === email),
    addUser: (user) => {
        const db = getDB();
        const newUser = { ...user, id: Date.now().toString(), createdAt: new Date().toISOString() };
        db.users.push(newUser);
        saveDB(db);
        return newUser;
    },
    updateUser: (id, updates) => {
        const db = getDB();
        const idx = db.users.findIndex(u => u.id === id);
        if (idx !== -1) {
            db.users[idx] = { ...db.users[idx], ...updates };
            saveDB(db);
            return db.users[idx];
        }
        return null;
    },
    getWorkshops: () => getDB().workshops,
    getWorkshopById: (id) => getDB().workshops.find(w => w.id === id),
    addWorkshop: (workshop) => {
        const db = getDB();
        const newWorkshop = { ...workshop, id: 'w' + Date.now() };
        db.workshops.push(newWorkshop);
        saveDB(db);
        return newWorkshop;
    },
    updateWorkshop: (id, updates) => {
        const db = getDB();
        const idx = db.workshops.findIndex(w => w.id === id);
        if (idx !== -1) {
            db.workshops[idx] = { ...db.workshops[idx], ...updates };
            saveDB(db);
            return db.workshops[idx];
        }
        return null;
    },
    deleteWorkshop: (id) => {
        const db = getDB();
        db.workshops = db.workshops.filter(w => w.id !== id);
        db.registrations = db.registrations.filter(r => r.workshopId !== id);
        saveDB(db);
    },
    getRegistrations: () => getDB().registrations,
    getRegistrationsByUser: (userId) => getDB().registrations.filter(r => r.userId === userId),
    getRegistrationsByWorkshop: (workshopId) => getDB().registrations.filter(r => r.workshopId === workshopId),
    isRegistered: (userId, workshopId) => getDB().registrations.some(r => r.userId === userId && r.workshopId === workshopId),
    addRegistration: (reg) => {
        const db = getDB();
        const newReg = { ...reg, id: 'r' + Date.now(), registeredAt: new Date().toISOString() };
        db.registrations.push(newReg);
        saveDB(db);
        return newReg;
    },
    cancelRegistration: (userId, workshopId) => {
        const db = getDB();
        db.registrations = db.registrations.filter(r => !(r.userId === userId && r.workshopId === workshopId));
        saveDB(db);
    },
    getCurrentUser: () => getDB().currentUser,
    setCurrentUser: (user) => {
        const db = getDB();
        db.currentUser = user;
        saveDB(db);
    },
    logout: () => {
        const db = getDB();
        db.currentUser = null;
        saveDB(db);
    }
};
