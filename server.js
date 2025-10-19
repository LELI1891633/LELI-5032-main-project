import express from 'express';
import cors from 'cors';

const app = express();
const port = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.send('Hello from Mental Health App Node.js Server!');
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Server is running successfully',
    timestamp: new Date().toISOString(),
    port: port
  });
});

app.get('/api/books', (req, res) => {
  // Mock books data
  const books = [
    { id: 1, isbn: 1234, name: 'Sample Book 1', author: 'Author 1' },
    { id: 2, isbn: 2345, name: 'Sample Book 2', author: 'Author 2' },
    { id: 3, isbn: 3456, name: 'Sample Book 3', author: 'Author 3' }
  ];
  
  res.json(books);
});

app.post('/api/books', (req, res) => {
  const { isbn, name, author } = req.body;
  
  if (!isbn || !name) {
    return res.status(400).json({
      error: 'ISBN and name are required'
    });
  }
  
  const newBook = {
    id: Date.now(),
    isbn: parseInt(isbn),
    name: name,
    author: author || 'Unknown Author'
  };
  
  res.status(201).json({
    message: 'Book added successfully',
    book: newBook
  });
});

// F3: API Access - Mental Health Resources
app.get('/api/resources', (req, res) => {
  const resources = [
    {
      id: 1,
      name: "Youth Counseling Center",
      type: "Counseling Center",
      address: "123 University Ave, Campus Building A",
      phone: "(555) 123-4567",
      email: "counseling@university.edu",
      website: "https://youthcounseling.org",
      services: ["Individual Therapy", "Group Therapy", "Crisis Support"],
      hours: "Mon-Fri: 8:00 AM - 6:00 PM",
      description: "Professional counseling services for young adults dealing with anxiety, depression, and life transitions."
    },
    {
      id: 2,
      name: "University Mental Health Services",
      type: "University Service",
      address: "456 Student Center, Room 201",
      phone: "(555) 234-5678",
      email: "mentalhealth@university.edu",
      website: "https://university.edu/counseling",
      services: ["Academic Stress Management", "Career Counseling", "Study Skills"],
      hours: "Mon-Fri: 9:00 AM - 5:00 PM",
      description: "Comprehensive mental health support for students including academic stress and career guidance."
    },
    {
      id: 3,
      name: "Community Health Center",
      type: "Community Center",
      address: "789 Main Street, Downtown",
      phone: "(555) 345-6789",
      email: "info@communityhealth.org",
      website: "https://communityhealth.org",
      services: ["Family Therapy", "Substance Abuse Counseling", "Support Groups"],
      hours: "Mon-Thu: 8:00 AM - 8:00 PM, Fri: 8:00 AM - 5:00 PM",
      description: "Community-based mental health services with sliding scale fees and multilingual support."
    },
    {
      id: 4,
      name: "Crisis Hotline",
      type: "Hotline",
      address: "24/7 Phone Service",
      phone: "(555) 456-7890",
      email: "crisis@hotline.org",
      website: "https://crisishotline.org",
      services: ["24/7 Crisis Support", "Suicide Prevention", "Emergency Intervention"],
      hours: "24/7",
      description: "Round-the-clock crisis intervention and suicide prevention services."
    },
    {
      id: 5,
      name: "Youth Mental Health Foundation",
      type: "Foundation",
      address: "321 Wellness Plaza, Suite 100",
      phone: "(555) 567-8901",
      email: "info@youthmentalhealth.org",
      website: "https://youthmentalhealth.org",
      services: ["Educational Programs", "Awareness Campaigns", "Resource Library"],
      hours: "Mon-Fri: 9:00 AM - 6:00 PM",
      description: "Educational foundation focused on youth mental health awareness and prevention programs."
    },
    {
      id: 6,
      name: "Anxiety Support Group",
      type: "Support Group",
      address: "654 Community Center, Room 3",
      phone: "(555) 678-9012",
      email: "anxiety@supportgroups.org",
      website: "https://supportgroups.org/anxiety",
      services: ["Peer Support", "Group Therapy", "Coping Strategies"],
      hours: "Tue & Thu: 7:00 PM - 8:30 PM",
      description: "Peer-led support group for young adults dealing with anxiety disorders."
    },
    {
      id: 7,
      name: "Depression Recovery Center",
      type: "Recovery Center",
      address: "987 Recovery Lane",
      phone: "(555) 789-0123",
      email: "recovery@depression.org",
      website: "https://recovery.org/depression",
      services: ["Intensive Therapy", "Medication Management", "Recovery Planning"],
      hours: "Mon-Fri: 8:00 AM - 7:00 PM",
      description: "Specialized treatment center for depression with comprehensive recovery programs."
    },
    {
      id: 8,
      name: "Digital Mental Health Platform",
      type: "Online Platform",
      address: "Online Service",
      phone: "N/A",
      email: "support@digitalmentalhealth.org",
      website: "https://digitalmentalhealth.org",
      services: ["Online Therapy", "Mobile Apps", "Digital Resources"],
      hours: "24/7",
      description: "Technology-based mental health platform offering online therapy and digital wellness tools."
    },
    {
      id: 9,
      name: "Mindfulness & Meditation Center",
      type: "Wellness Center",
      address: "147 Zen Garden Way",
      phone: "(555) 890-1234",
      email: "mindfulness@wellness.org",
      website: "https://mindfulness.org",
      services: ["Meditation Classes", "Mindfulness Training", "Stress Reduction"],
      hours: "Mon-Sun: 6:00 AM - 9:00 PM",
      description: "Wellness center offering mindfulness and meditation programs for mental health."
    },
    {
      id: 10,
      name: "Art Therapy Studio",
      type: "Therapy Studio",
      address: "258 Creative Arts Building",
      phone: "(555) 901-2345",
      email: "art@therapy.org",
      website: "https://arttherapy.org",
      services: ["Art Therapy", "Creative Expression", "Healing Through Art"],
      hours: "Mon-Fri: 10:00 AM - 6:00 PM, Sat: 9:00 AM - 4:00 PM",
      description: "Creative therapy studio using art as a medium for mental health healing and expression."
    }
  ];

  res.json({
    success: true,
    count: resources.length,
    data: resources,
    timestamp: new Date().toISOString()
  });
});

// F3: API Access - Recent Check-ins
app.get('/api/checkins/recent', (req, res) => {
  const today = new Date();
  const sevenDaysAgo = new Date(today.getTime() - (7 * 24 * 60 * 60 * 1000));
  
  // Generate mock recent check-ins data
  const recentCheckins = [];
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(sevenDaysAgo.getTime() + (i * 24 * 60 * 60 * 1000));
    const dayCheckins = Math.floor(Math.random() * 5) + 1; // 1-5 check-ins per day
    
    for (let j = 0; j < dayCheckins; j++) {
      const mood = Math.floor(Math.random() * 10) + 1; // 1-10 mood scale
      const stress = Math.floor(Math.random() * 10) + 1; // 1-10 stress scale
      const energy = Math.floor(Math.random() * 10) + 1; // 1-10 energy scale
      const sleep = Math.floor(Math.random() * 4) + 6; // 6-9 hours sleep
      
      const activities = ["Exercise", "Study", "Social", "Work", "Relaxation", "Hobby"];
      const activity = activities[Math.floor(Math.random() * activities.length)];
      
      const notes = [
        "Feeling good today!",
        "Had a productive day",
        "Feeling a bit stressed",
        "Great workout session",
        "Studied hard for exams",
        "Spent time with friends",
        "Need more sleep",
        "Feeling motivated",
        "Challenging day but managed well",
        "Looking forward to weekend"
      ];
      
      recentCheckins.push({
        id: `checkin_${date.getTime()}_${j}`,
        userId: `user_${Math.floor(Math.random() * 100) + 1}`,
        date: date.toISOString().split('T')[0],
        timestamp: new Date(date.getTime() + (j * 60 * 60 * 1000)).toISOString(),
        mood: mood,
        stress: stress,
        energy: energy,
        sleep: sleep,
        activity: activity,
        notes: notes[Math.floor(Math.random() * notes.length)],
        tags: mood > 7 ? ["positive", "energetic"] : mood < 4 ? ["low", "needs-support"] : ["neutral"]
      });
    }
  }
  
  // Sort by timestamp (most recent first)
  recentCheckins.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  
  res.json({
    success: true,
    period: "last_7_days",
    count: recentCheckins.length,
    data: recentCheckins,
    summary: {
      averageMood: (recentCheckins.reduce((sum, c) => sum + c.mood, 0) / recentCheckins.length).toFixed(2),
      averageStress: (recentCheckins.reduce((sum, c) => sum + c.stress, 0) / recentCheckins.length).toFixed(2),
      averageEnergy: (recentCheckins.reduce((sum, c) => sum + c.energy, 0) / recentCheckins.length).toFixed(2),
      averageSleep: (recentCheckins.reduce((sum, c) => sum + c.sleep, 0) / recentCheckins.length).toFixed(2),
      totalCheckins: recentCheckins.length
    },
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Something went wrong!'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found'
  });
});

app.listen(port, () => {
  console.log(`🚀 Server is running on port ${port}`);
  console.log(`📱 Health check: http://localhost:${port}/api/health`);
  console.log(`📚 Books API: http://localhost:${port}/api/books`);
  console.log(`🏥 Mental Health Resources API: http://localhost:${port}/api/resources`);
  console.log(`📊 Recent Check-ins API: http://localhost:${port}/api/checkins/recent`);
});
