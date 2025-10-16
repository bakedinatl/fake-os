export const fileSystem = {
  name: 'Portfolio',
  type: 'folder',
  children: [
    {
      name: 'Projects',
      type: 'folder',
      children: [
        {
          name: 'E-Commerce Platform',
          type: 'project',
          description: 'A full-stack e-commerce platform with product management, cart, and checkout.',
          tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
          url: 'https://github.com/example/ecommerce'
        },
        {
          name: 'Task Manager App',
          type: 'project',
          description: 'A collaborative task management application with real-time updates.',
          tech: ['React', 'Firebase', 'Material-UI'],
          url: 'https://github.com/example/taskmanager'
        },
        {
          name: 'Weather Dashboard',
          type: 'project',
          description: 'A weather dashboard that displays current weather and forecasts for multiple cities.',
          tech: ['React', 'OpenWeather API', 'Chart.js'],
          url: 'https://github.com/example/weather'
        }
      ]
    },
    {
      name: 'About',
      type: 'folder',
      children: [
        {
          name: 'README.md',
          type: 'project',
          description: 'Welcome to my portfolio! I\'m a full-stack developer passionate about building beautiful and functional web applications.',
          tech: ['JavaScript', 'React', 'Node.js', 'Python'],
          url: null
        },
        {
          name: 'Resume.pdf',
          type: 'project',
          description: 'My professional resume with work experience and education.',
          tech: null,
          url: null
        }
      ]
    },
    {
      name: 'Contact',
      type: 'folder',
      children: [
        {
          name: 'Email.txt',
          type: 'project',
          description: 'Email: your.email@example.com',
          tech: null,
          url: 'mailto:your.email@example.com'
        },
        {
          name: 'GitHub.url',
          type: 'project',
          description: 'Check out my GitHub profile for more projects!',
          tech: null,
          url: 'https://github.com/yourusername'
        },
        {
          name: 'LinkedIn.url',
          type: 'project',
          description: 'Connect with me on LinkedIn!',
          tech: null,
          url: 'https://linkedin.com/in/yourprofile'
        }
      ]
    }
  ]
}
