export const NAVLINKS= [
  {
    label: 'Home',
    url: '#hero'
  },
  {
    label : 'About',
    url: '#about'
  },
  {
    label : 'Works',
    url: '#work'
  },
  {
    label : 'Service',
    url: '/#service'
  },
  
]

export const PROFILE = {
  firstname : 'David',
  lastname: 'Fallert',
  get fullname() {
    return `${this.firstname} ${this.lastname}`
  },
  role : 'Plattform-Engineer',
  avatar: '/images/profile.jpg'
}

export const HERO = {
  badge: 'Available for freelance',
  headline: `Hi, ich bin ${PROFILE.fullname} und arbeite als ${PROFILE.role}`,
  subline : "Mit Begeisterung für Technik entwickle ich durchdachte Verbesserungen, die spürbaren Mehrwert für meine Kunden schaffen."
}

export const SERVICE = {
  label: 'service',
  headline: 'Custom design solutions for your requirements.',
  subline: 'I specialize in crafting user-centered solutions for businesses and individuals. Let’s create something extraordinary together.',
  services: [
    {
      name: "Web Development",
      icon: 'Scroll',
      description: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sit cum distinctio dolores!',
      thumbnails: ''
    },
    {
      name: "Mobile Development",
      icon: 'MobileProgramming',
      description: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sit cum distinctio dolores!',
      thumbnails: 'https://cdn.dribbble.com/userupload/36796487/file/original-436c64a72733941273f9fd1f4d994883.jpg?resize=752x&vertical=center'
    },
    {
      name: "UI/UX Designer",
      icon: 'PenTool2',
      description: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sit cum distinctio dolores!',
      thumbnails: ''
    },
    
  ]
}

export const WORK = {
  label: 'work',
  headline: 'Custom design solutions for your requirements.',
  subline: 'I specialize in crafting user-centered solutions for businesses and individuals. Let’s create something extraordinary together.',
  works: [
    {
      name: "CI/CD Pipelines",
      live_demo: '#',
      description: 'Stabile und skalierbare CI/CD Pipelines für Ihre Softwareprojekte.',
      thumbnails: 'cicd.jpg',
      type: 'landing page'
    },
    {
      name: "Container Plattformen",
      live_demo: '#',
      description: 'Implementierung und Verwaltung von Container Plattformen wie Kubernetes und OpenShift.',
      thumbnails: 'openshift.jpg',
      type: 'landing page'
    },
    {
      name: "IT-Automatisierung",
      live_demo: '#',
      description: 'Automatisierung von IT-Prozessen zur Steigerung der Effizienz und Reduzierung von Fehlern.',
      thumbnails: 'ansible.jpg',
      type: 'Web Design'
    },
    
  ]
}

export const ABOUT = {
  label: 'Let me introduce my self',
  introduce: [
    `Hi, mein Name ist ${PROFILE.fullname}, und ich bin begeisterter ${PROFILE.role}. Mit einer Leidenschaft für Technologie und Innovation strebe ich danach, durchdachte Lösungen zu entwickeln, die echten Mehrwert schaffen.`
    ]
}

export const CTA = {
  label: 'Let’s Build Something Great Together',
  description: 'Need a clean, functional UI? I’m here to help bring your vision to life—simple, responsive, and user-focused.'
}