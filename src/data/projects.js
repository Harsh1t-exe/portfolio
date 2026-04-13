// Featured projects with GitHub integration
const projects = [
  {
    id: 1,
    title: "Collaborative Document Editor",
    description: "A multi-user document editor with real-time synchronization and rich text formatting",
    content: "Built a real-time collaborative document editor supporting simultaneous editing by multiple users with persistent storage and live synchronization.",
    tags: ["React", "Node.js", "MongoDB", "Socket.IO", "Quill"],
    demo: "https://docs-1-cig9.onrender.com/",
    github: "https://github.com/Harsh1t-exe/docs",
    image: "/images/project-collab.jpg",
    features: [
      "Real-time bidirectional text editing",
      "Rich text formatting with Quill",
      "Multi-user support with Socket.IO",
      "MongoDB persistent storage",
      "User presence indicators",
    ],
  },
  {
    id: 2,
    title: "Whiteboard Sharing App",
    description: "A real-time collaborative whiteboard with password-protected rooms and chat",
    content: "Built a real-time collaborative whiteboard enabling simultaneous multi-user drawing with secure password-protected rooms and live chat functionality.",
    tags: ["Node.js", "Express", "Socket.IO", "HTML5 Canvas"],
    demo: "https://whiteboardsharing.onrender.com/",
    github: "https://github.com/Harsh1t-exe/Whiteboardsharing",
    image: "/images/project-whiteboard.jpg",
    features: [
      "Real-time canvas synchronization",
      "Password-protected rooms",
      "Live chat functionality",
      "Drawing tools (pen, eraser, shapes)",
      "User session management",
    ],
  },
  {
    id: 3,
    title: "Movie Booking Platform",
    description: "Full-stack movie booking system with admin dashboard and real-time seat management",
    content: "Engineered a complete full-stack booking platform with real-time seat allocation, admin dashboard, and concurrency control for accurate seat management.",
    tags: ["React", "Node.js", "PostgreSQL", "REST APIs"],
    demo: "https://movie-booking-app-ebon.vercel.app",
    github: "https://github.com/Harsh1t-exe/movie-booking-app",
    image: "/images/project-booking.jpg",
    features: [
      "User booking interface",
      "Admin dashboard for movie management",
      "Real-time seat availability",
      "Concurrency control",
      "Payment integration ready",
    ],
  },
];

export default projects;
