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
  features = [
    { icon: '🧑‍🤝‍🧑', title: 'Pilgrim Management', desc: 'Manage 500+ yatris with registration, QR ID badges, and real-time check-in across all checkpoints.', color: '#1e94a4' },
    { icon: '💰', title: 'Finance Ledger', desc: 'Full income & expense tracking with department-wise budgets, volunteer advance system, and PDF receipts.', color: '#6366f1' },
    { icon: '🏨', title: 'Ashram & Hotels', desc: 'Room allocation, occupancy tracking, and stay management for accommodation across multiple hotels.', color: '#10b981' },
    { icon: '🚌', title: 'Transit & Buses', desc: 'Bus seat allocation, vehicle tracking, and real-time transport management for pilgrimage routes.', color: '#f59e0b' },
    { icon: '📷', title: 'QR Check-in Scanner', desc: 'Instant QR code scanning for bus boarding, darshan entry, prasadam distribution, and more.', color: '#8b5cf6' },
    { icon: '🤖', title: 'AI Voice Assistant', desc: 'Voice-enabled AI chatbot for instant answers, pilgrim info lookup, and operations support.', color: '#ec4899' },
    { icon: '📢', title: 'Announcements', desc: 'Real-time broadcast system for urgent alerts, schedule updates, and group communications.', color: '#ea580c' },
    { icon: '🌐', title: 'Multi-Language', desc: 'Full support for English, Marathi, Kannada, and Hindi — serving devotees in their native language.', color: '#14b8a6' },
    { icon: '📱', title: 'Mobile PWA', desc: 'Installable progressive web app with offline support, works like a native app on any device.', color: '#64748b' },
  ];

  techStack = [
    { name: 'Angular 17', icon: '🅰️', color: 'rgba(221,0,49,0.15)', border: 'rgba(221,0,49,0.3)', text: '#dd0031' },
    { name: 'TypeScript', icon: '📘', color: 'rgba(49,120,198,0.15)', border: 'rgba(49,120,198,0.3)', text: '#3178c6' },
    { name: 'REST API', icon: '🔌', color: 'rgba(16,185,129,0.15)', border: 'rgba(16,185,129,0.3)', text: '#059669' },
    { name: 'PWA Ready', icon: '📲', color: 'rgba(99,102,241,0.15)', border: 'rgba(99,102,241,0.3)', text: '#4f46e5' },
    { name: 'Multi-lang', icon: '🌐', color: 'rgba(30,148,164,0.15)', border: 'rgba(30,148,164,0.3)', text: '#0b7989' },
    { name: 'QR Scanning', icon: '📷', color: 'rgba(245,158,11,0.15)', border: 'rgba(245,158,11,0.3)', text: '#d97706' },
    { name: 'Offline Sync', icon: '🔄', color: 'rgba(236,72,153,0.15)', border: 'rgba(236,72,153,0.3)', text: '#db2777' },
    { name: 'PDF Reports', icon: '📄', color: 'rgba(139,92,246,0.15)', border: 'rgba(139,92,246,0.3)', text: '#7c3aed' },
  ];

  stats = [
    { value: '500+', label: 'Yatris Managed', icon: '🧑‍🤝‍🧑', color: '#1e94a4' },
    { value: '6', label: 'Departments', icon: '🏢', color: '#6366f1' },
    { value: '4', label: 'Languages', icon: '🌐', color: '#10b981' },
    { value: '99%', label: 'Uptime', icon: '⚡', color: '#f59e0b' },
  ];
}
