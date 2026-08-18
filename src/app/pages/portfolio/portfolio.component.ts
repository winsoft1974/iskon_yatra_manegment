import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './portfolio.component.html'
})
export class PortfolioComponent {
  // Sandbox Interactive Mockup Tab State
  activeSandboxTab: 'dashboard' | 'yatris' | 'finance' | 'scanner' | 'ai' = 'dashboard';

  // Feature Category Filter State
  activeCategory: string = 'all';

  // Selected Feature Modal State
  selectedFeature: any = null;

  categories = [
    { id: 'all', label: '🌟 All Features', icon: '✨' },
    { id: 'pilgrims', label: '👥 Pilgrim Management', icon: '🧑‍🤝‍🧑' },
    { id: 'finance', label: '💰 Finance & Ledger', icon: '💸' },
    { id: 'logistics', label: '🚌 Lodging & Transit', icon: '🏨' },
    { id: 'ai', label: '🤖 AI & Automation', icon: '⚡' },
  ];

  features = [
    {
      id: 'yatri-mgmt',
      category: 'pilgrims',
      icon: '🧑‍🤝‍🧑',
      title: 'Pilgrim Registration & QR Badges',
      desc: 'Complete registration, group tagging, medical history, and instant QR E-Pass badge generation for 500+ yatris.',
      longDesc: 'Allows single or bulk Excel import of yatris with instant group linking. Generates official PDF Yatra Badges with QR codes used across all check-in points during the pilgrimage.',
      metrics: '500+ Yatris · < 2s Badge Gen · Bulk Excel Import',
      color: '#1e94a4'
    },
    {
      id: 'finance-ledger',
      category: 'finance',
      icon: '💰',
      title: 'Department Income & Expense Ledger',
      desc: 'Real-time financial tracking with department budgets, volunteer cash advances, and automated expense category reports.',
      longDesc: 'Complete double-entry style pilgrimage ledger. Incharges submit expenses with receipt attachments, Kas Authority approves entries, and automated financial summaries calculate per-devotee yatra cost.',
      metrics: '100% Cashless Audit · 6 Dept Budgets · PDF Receipts',
      color: '#6366f1'
    },
    {
      id: 'ashram-stay',
      category: 'logistics',
      icon: '🏨',
      title: 'Ashram & Hotel Room Allocation',
      desc: 'Room inventory, occupancy tracking, and bed allocation across multiple hotels and ashrams with family grouping.',
      longDesc: 'Visual room allocation matrix preventing double booking. Tracks check-in/check-out status, room capacities, and special accommodation requests for senior yatris.',
      metrics: 'Multi-Hotel Matrix · Family Grouping · Live Occupancy',
      color: '#10b981'
    },
    {
      id: 'transit-buses',
      category: 'logistics',
      icon: '🚌',
      title: 'Transit Vehicles & Bus Seat Chart',
      desc: 'Bus fleet management, seat matrix mapping, vehicle route tracking, and driver contact directory.',
      longDesc: 'Interactive bus seating layout mapping every yatri to their assigned seat. Real-time boarding status tracking for departure and arrival during yatra movements.',
      metrics: 'Interactive Seat Map · Fleet Tracking · Driver Hotline',
      color: '#f59e0b'
    },
    {
      id: 'qr-scanner',
      category: 'pilgrims',
      icon: '📷',
      title: 'Mobile QR Check-in & Attendance',
      desc: 'Instant QR scanner for bus boarding, prasadam meals, darshan entry, and room entry using smartphone camera.',
      longDesc: 'Works directly in any mobile browser without app store download. Volunteers scan badges in < 0.5s with instant audio-visual confirmation and duplicate entry prevention.',
      metrics: '< 0.5s Scan Speed · Mobile Camera · Offline Queue',
      color: '#8b5cf6'
    },
    {
      id: 'ai-helper',
      category: 'ai',
      icon: '🤖',
      title: 'AI Voice & Text Yatra Assistant',
      desc: 'Voice-enabled AI chatbot providing instant answers to yatris and volunteers regarding rooms, buses, and schedules.',
      longDesc: 'Powered by speech-to-text in English, Marathi, Hindi, and Kannada. Devotees can ask "Which bus is mine?" or "Where is meal served?" and get instant spoken responses.',
      metrics: '4 Languages · Voice Ready · Instant Lookups',
      color: '#ec4899'
    },
    {
      id: 'broadcast-center',
      category: 'ai',
      icon: '📢',
      title: 'Emergency Broadcast & WhatsApp Notice',
      desc: 'One-touch WhatsApp E-Pass messaging and instant push announcements to all volunteers and coordinators.',
      longDesc: 'Send urgent schedule updates, darshan timings, or lost-and-found alerts to all yatri mobile numbers with single-click WhatsApp integration.',
      metrics: '1-Click WhatsApp · Priority Alerts · Instant Broadcast',
      color: '#ea580c'
    },
    {
      id: 'multi-lang',
      category: 'ai',
      icon: '🌐',
      title: 'Multi-Language UI (4 Languages)',
      desc: 'Full localization in English, Marathi, Kannada, and Hindi for seamless accessibility by all devotees.',
      longDesc: 'Instant dynamic translation of all menus, forms, buttons, and notifications. Devotees and volunteers interact in their comfortable native language.',
      metrics: 'English · Marathi · Kannada · Hindi',
      color: '#14b8a6'
    },
    {
      id: 'pwa-offline',
      category: 'pilgrims',
      icon: '📱',
      title: 'Offline-First Progressive Web App',
      desc: 'Installable mobile web app with offline queue sync, working seamlessly even in remote holy places with weak network.',
      longDesc: 'Built with PWA standards and service worker caching. All check-in entries made offline are queued locally and automatically synchronized when network resumes.',
      metrics: 'Installable PWA · Offline Queue · Auto-Sync',
      color: '#64748b'
    }
  ];

  workflowSteps = [
    { step: '01', title: 'Registration & Excel Import', desc: 'Yatris register online or are imported via bulk Excel sheet with group tagging.', icon: '📝', color: '#1e94a4' },
    { step: '02', title: 'QR Badge Generation', desc: 'System automatically issues official Yatra E-Pass with QR code and emergency details.', icon: '🎫', color: '#6366f1' },
    { step: '03', title: 'Multi-Dept Allocation', desc: 'Hotels, rooms, bus seats, and service departments assigned seamlessly.', icon: '🏢', color: '#10b981' },
    { step: '04', title: 'Real-time Mobile Check-in', desc: 'Volunteers scan QR badges at bus stops, hotels, and prasadam halls in < 0.5s.', icon: '📷', color: '#f59e0b' },
    { step: '05', title: 'Financial & Ledger Audit', desc: 'Real-time income/expense ledger tracking with department cash balances and reports.', icon: '📊', color: '#8b5cf6' }
  ];

  caseStudies = [
    {
      title: 'Vrindavan Dham Yatra 2026',
      location: 'Vrindavan & Mathura, UP',
      yatris: '650+ Devotees',
      highlight: '100% Cashless Ledger & Instant Bus Seat Boarding',
      tags: ['14 Transit Buses', '6 Ashrams', 'Zero Attendance Loss'],
      icon: '🛕',
      gradient: 'linear-gradient(135deg, rgba(30,148,164,0.15) 0%, rgba(5,150,105,0.15) 100%)'
    },
    {
      title: 'Jagannath Puri Pilgrimage',
      location: 'Puri & Konark, Odisha',
      yatris: '480 Devotees',
      highlight: 'Offline PWA QR Check-in during Network Outages',
      tags: ['8 Hotels', 'PWA Offline Sync', 'Medical Tracker'],
      icon: '🚩',
      gradient: 'linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(139,92,246,0.15) 100%)'
    },
    {
      title: 'Mayapur Sri Dham Parikrama',
      location: 'Nabadwip Mayapur, WB',
      yatris: '850+ Devotees',
      highlight: 'AI Voice Helper in 4 Languages for Senior Devotees',
      tags: ['4 Languages', 'AI Voice Assistant', 'Prasadam Tracking'],
      icon: '🌸',
      gradient: 'linear-gradient(135deg, rgba(245,158,11,0.15) 0%, rgba(234,88,12,0.15) 100%)'
    }
  ];

  techStack = [
    { name: 'Angular 17', icon: '🅰️', category: 'Frontend Core', desc: 'Standalone Components, RxJS Signals', color: 'rgba(221,0,49,0.12)', border: 'rgba(221,0,49,0.3)', text: '#dd0031' },
    { name: 'TypeScript 5', icon: '📘', category: 'Language', desc: 'Type-safe domain data models', color: 'rgba(49,120,198,0.12)', border: 'rgba(49,120,198,0.3)', text: '#3178c6' },
    { name: 'REST API', icon: '🔌', category: 'Backend Integration', desc: 'Fast JSON endpoint API service', color: 'rgba(16,185,129,0.12)', border: 'rgba(16,185,129,0.3)', text: '#059669' },
    { name: 'PWA & Service Worker', icon: '📲', category: 'Mobile App', desc: 'Offline queue, installable app', color: 'rgba(99,102,241,0.12)', border: 'rgba(99,102,241,0.3)', text: '#4f46e5' },
    { name: 'QR Code Engine', icon: '📷', category: 'Scan & Badge', desc: 'jsQR + QRCode canvas generator', color: 'rgba(245,158,11,0.12)', border: 'rgba(245,158,11,0.3)', text: '#d97706' },
    { name: 'Web Speech API', icon: '🎙️', category: 'AI Assistant', desc: 'Speech recognition & synthesis', color: 'rgba(236,72,153,0.12)', border: 'rgba(236,72,153,0.3)', text: '#db2777' },
    { name: 'Multi-Lang Engine', icon: '🌐', category: 'Localization', desc: '4 languages dynamic dictionary', color: 'rgba(30,148,164,0.12)', border: 'rgba(30,148,164,0.3)', text: '#0b7989' },
    { name: 'jsPDF & AutoTable', icon: '📄', category: 'Reporting', desc: 'E-Pass & ledger PDF exports', color: 'rgba(139,92,246,0.12)', border: 'rgba(139,92,246,0.3)', text: '#7c3aed' },
  ];

  stats = [
    { value: '500+', label: 'Yatris Managed', icon: '🧑‍🤝‍🧑', color: '#1e94a4' },
    { value: '6', label: 'Departments', icon: '🏢', color: '#6366f1' },
    { value: '4', label: 'Languages', icon: '🌐', color: '#10b981' },
    { value: '99.9%', label: 'Uptime & Sync', icon: '⚡', color: '#f59e0b' },
  ];

  get filteredFeatures() {
    if (this.activeCategory === 'all') return this.features;
    return this.features.filter(f => f.category === this.activeCategory);
  }

  setCategory(catId: string) {
    this.activeCategory = catId;
  }

  openFeatureModal(feature: any) {
    this.selectedFeature = feature;
  }

  closeFeatureModal() {
    this.selectedFeature = null;
  }

  // Interactive AI Voice Demo State in Portfolio
  aiDemoInput = '';
  aiDemoReply = '';
  aiDemoActive = false;

  runAiDemoPrompt(promptText: string) {
    this.aiDemoInput = promptText;
    this.aiDemoActive = true;
    
    // Simulate AI response
    setTimeout(() => {
      if (promptText.includes('room') || promptText.includes('hotel')) {
        this.aiDemoReply = '🏨 Your room allocation is Room #304 in Hotel Govinda Palace (3rd Floor). Incharge: Ramesh Das (+91 98230 11223).';
      } else if (promptText.includes('bus') || promptText.includes('seat')) {
        this.aiDemoReply = '🚌 You are assigned to Bus #2 (Seat 14A). Bus departs at 6:00 AM from Ashram Gate.';
      } else if (promptText.includes('prasadam') || promptText.includes('meal')) {
        this.aiDemoReply = '🍽️ Afternoon Prasadam is served in Dining Hall B from 1:00 PM to 2:30 PM.';
      } else {
        this.aiDemoReply = '🙏 Hare Krishna! How can I assist your yatra experience today?';
      }
      this.aiDemoActive = false;
    }, 600);
  }
}
