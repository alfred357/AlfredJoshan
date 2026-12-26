import { Project } from '../types';
import daytourityCover from '../assets/images/halaman-login (1).png';
import honkaiStarRetailCover from '../assets/images/honkai-star-retail-login.png';
import kelapaWebCover from '../assets/images/Screenshot 2026-10-14 110120.png';

export const PROJECTS: Project[] = [
  {
    id: 'daytourity',
    index: '01',
    title: 'Daytourity',
    subtitle: 'Local tour-guide marketplace with 4-layer architecture, dynamic pricing, and live WebSocket itinerary negotiation.',
    category: 'Mobile & Full-Stack',
    year: '2026',
    role: 'Full-Stack & Mobile Developer',
    context: 'Mobile Marketplace Application',
    problemStatement: 'Travelers booking local guides juggle disconnected chat apps, static listings, and unclear tour pricing before agreeing on a final day itinerary.',
    solutionOverview: 'Built a Flutter mobile client backed by a four-layer NestJS service (Presentation, Service, Repository, Database) on Supabase PostgreSQL with Prisma ORM and real-time WebSocket negotiation.',
    facts: [
      { label: 'Architecture', value: '4-Layer Backend' },
      { label: 'Realtime', value: 'WebSocket Chat' },
      { label: 'Database', value: 'PostgreSQL / Prisma' },
      { label: 'Auth', value: 'Multi-Role' }
    ],
    coverImage: daytourityCover,
    coverAlt: 'Daytourity sign-in screen over a coastal rock landscape with email and password inputs',
    stack: ['Flutter', 'NestJS', 'TypeScript', 'PostgreSQL', 'Supabase', 'Prisma ORM', 'WebSocket'],
    githubUrl: 'https://github.com/alfred357/Daytourity',
    sections: [
      {
        title: '01. Four-Layer Service Architecture',
        content: 'Separated responsibilities across Presentation, Service, Repository, and Database layers in NestJS so pricing rules, booking transitions, and data access stay isolated and testable.',
        keyPoints: [
          'Multi-role authentication separating traveler and local-guide workflows',
          'Relational schema managed with Prisma ORM on Supabase PostgreSQL',
          'Dynamic tour search and pricing calculation encapsulated in the service layer'
        ]
      },
      {
        title: '02. Live Booking & Itinerary Negotiation',
        content: 'Connected travelers and guides through WebSocket channels so itinerary proposals and booking revisions update in real time inside the conversation.',
        keyPoints: [
          'Chat-based booking negotiation without leaving the tour context',
          'Real-time itinerary proposal updates synced between traveler and guide'
        ]
      }
    ]
  },
  {
    id: 'honkai-star-retail-backend',
    index: '02',
    title: 'Honkai Star Retail',
    subtitle: 'High-concurrency retail e-commerce engine with an inventory ledger and transactional REST API.',
    category: 'Backend & APIs',
    year: '2026',
    role: 'Backend & API Engineer',
    context: 'Collaborative Project with Francesco Chris Nugraha',
    problemStatement: 'Simultaneous checkouts during limited merchandise drops can oversell stock and leave orders and inventory out of sync.',
    solutionOverview: 'Engineered a concurrent retail backend combining an explicit inventory ledger for stock movements with REST endpoints for checkout and order processing.',
    facts: [
      { label: 'Core Stack', value: 'Dart & JavaScript' },
      { label: 'Stock Model', value: 'Inventory Ledger' },
      { label: 'Interface', value: 'REST API' },
      { label: 'Scope', value: 'Team Project' }
    ],
    coverImage: honkaiStarRetailCover,
    coverAlt: 'Honkai Star Retail Astral Network login interface with email, password, and Warp login button',
    stack: ['Dart', 'JavaScript', 'REST API', 'Inventory Ledger', 'Auth'],
    githubUrl: 'https://github.com/alfred357/Honkai_Star_Retail',
    sections: [
      {
        title: '01. Inventory Ledger & Transaction Flow',
        content: 'Tracked stock changes through a dedicated inventory ledger so every checkout, restock, and cancellation leaves an auditable record rather than mutating counters blindly.',
        keyPoints: [
          'Structured order and stock transitions to guard against overselling under concurrent requests',
          'REST API endpoints separating catalog browsing, cart transactions, and stock administration'
        ]
      },
      {
        title: '02. Authentication & Access Control',
        content: 'Implemented authenticated session flows separating customer purchasing endpoints from inventory management operations.',
        keyPoints: [
          'Role-aware route protection for store management actions',
          'Payload validation and centralized error responses across transaction routes'
        ]
      }
    ]
  },
  {
    id: 'kelapaweb',
    index: '03',
    title: 'KelapaWeb (Palm AI)',
    subtitle: 'Oil palm fruit ripeness classifier powered by a TensorFlow/Keras CNN model in a Streamlit web app.',
    category: 'Machine Learning',
    year: '2025',
    role: 'ML & Web App Developer',
    context: 'Computer Vision Classification Tool',
    problemStatement: 'Manual visual grading of oil palm fruit bunches in the field is inconsistent across workers and slows down harvest sorting.',
    solutionOverview: 'Built a Streamlit web interface that accepts fruit photos and runs a trained Keras convolutional neural network (CNN) to classify ripeness from color and skin texture.',
    facts: [
      { label: 'Model', value: 'TensorFlow / Keras CNN' },
      { label: 'Interface', value: 'Streamlit Web App' },
      { label: 'Classes', value: 'Unripe / Ripe / Overripe' },
      { label: 'Language', value: 'Python' }
    ],
    coverImage: kelapaWebCover,
    coverAlt: 'Palm AI Streamlit application showing usage guide and CNN ripeness detection overview',
    stack: ['Python', 'Streamlit', 'TensorFlow', 'Keras', 'CNN'],
    githubUrl: 'https://github.com/joshanrichard230-pixel/Kelapaweb',
    sections: [
      {
        title: '01. Image Classification Pipeline',
        content: 'Trained and integrated a Keras convolutional neural network to inspect color and surface texture patterns from close-up oil palm bunch photographs.',
        keyPoints: [
          'Classifies uploaded images into ripeness stages automatically in seconds',
          'Provides clear photo-framing guidance inside the UI to keep prediction quality reliable'
        ]
      },
      {
        title: '02. Field-Ready Streamlit Interface',
        content: 'Wrapped model inference in a two-view Streamlit layout (usage guide and upload-to-detect mode) so non-technical users can test fruit images directly in a browser.',
        keyPoints: [
          'Simple Browse Files workflow with immediate classification output',
          'Live system status indicator and Bahasa Indonesia operator guidance'
        ]
      }
    ]
  }
];
