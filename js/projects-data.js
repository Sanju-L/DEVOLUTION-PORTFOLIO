/* Portfolio content. Add a project here when its real details and assets are ready. */
(() => {
  'use strict';

  window.DEVOLUTION_CATEGORIES = {
    'video-editing': 'Video Editing',
    'website-development': 'Website Development',
    'posters-thumbnails': 'Posters & Thumbnails',
    'ui-ux-design': 'UI / UX Design'
  };

  window.DEVOLUTION_PROJECTS = [
    {
      id: 'video-editing-01',
      title: 'Video Editing Sample',
      category: 'video-editing',
      tone: 'navy',
      image: 'assets/images/video-editing-cover.jpg',
      video: 'assets/videos/video-editing-sample.mp4',
      client: 'Portfolio sample',
      year: 'Not shown',
      description: 'A video-editing sample supplied for the DEVOLUTION portfolio.',
      overview: 'This supplied MP4 is included as a video-editing portfolio sample. Use the player to watch the edit.',
      output: 'MP4 video for the Video Editing service and project showcase.',
      gallery: []
    },
    {
      id: 'video-editing-02',
      title: 'Sairam College EEE Department Reel',
      category: 'video-editing',
      tone: 'navy',
      image: 'assets/images/sairam-college-eee-reel-cover.jpg',
      video: 'assets/videos/sairam-college-eee-reel.mp4',
      portrait: true,
      client: 'Sairam College EEE Department',
      year: 'Not shown',
      description: 'Reel edit for Sairam College EEE Department.',
      overview: 'A portrait event reel featuring the Sairam College EEE Department’s Pongal 2K26 celebration.',
      output: 'Edited MP4 reel.',
      gallery: []
    },
    {
      id: 'video-editing-03',
      title: 'Sairam Reel Edit for the EEE Department — International Youth Day 2025',
      category: 'video-editing',
      tone: 'navy',
      image: 'assets/images/sairam-eee-youth-day-2025-cover.jpg',
      video: 'assets/videos/sairam-eee-youth-day-2025.mp4',
      client: 'Sairam College EEE Department',
      year: '2025',
      description: 'Reel edit for Sairam College EEE Department celebrating International Youth Day 2025.',
      overview: 'A reel edit created for the Sairam College EEE Department for International Youth Day 2025.',
      output: 'Edited MP4 reel.',
      gallery: []
    },
    {
      id: 'posters-thumbnails-01',
      title: 'Kuruvi Organics Promotional Poster',
      category: 'posters-thumbnails',
      tone: 'teal',
      image: 'assets/images/kuruvi-organics-poster.png',
      video: null,
      portrait: true,
      client: 'Kuruvi Organics',
      year: 'Not shown',
      description: 'A portrait promotional poster for Kuruvi Organics, featuring Tamil branding and an organic farming theme.',
      overview: 'The poster presents Kuruvi Organics with Tamil-language branding, an organic farming illustration and Pattukottai contact details.',
      output: 'Portrait promotional poster.',
      gallery: []
    },
    {
      id: 'posters-thumbnails-02',
      title: 'ArtifexHub Digital Services Poster',
      category: 'posters-thumbnails',
      tone: 'navy',
      image: 'assets/images/artifexhub-services-poster.png',
      video: null,
      portrait: true,
      client: 'ArtifexHub',
      year: 'Not shown',
      description: 'A digital-services poster presenting ArtifexHub’s creative and technology offerings.',
      overview: 'The poster introduces ArtifexHub with the tagline “Innovate. Design. Automate.” and highlights web development, UI/UX design, branding, AI solutions, video editing and automation.',
      output: 'Portrait digital-services poster.',
      gallery: []
    },
    {
      id: 'posters-thumbnails-03',
      title: 'PRNTX & ArtifexHub Services Poster',
      category: 'posters-thumbnails',
      tone: 'orange',
      image: 'assets/images/prntx-artifexhub-poster.png',
      video: null,
      portrait: true,
      client: 'PRNTX & ArtifexHub',
      year: 'Not shown',
      description: 'A combined print-shop and digital-services poster for PRNTX and ArtifexHub.',
      overview: 'The poster lists PRNTX printing services alongside ArtifexHub video editing, website design and development, logo creation, content writing and student project support.',
      output: 'Portrait print and digital-services poster.',
      gallery: []
    },
    {
      id: 'website-development-01',
      title: 'MR Builders — Chennai Construction Website',
      category: 'website-development',
      tone: 'orange',
      image: 'assets/images/mr-builders-homepage.png',
      video: null,
      client: 'MR Builders',
      year: 'Not shown',
      description: 'A homepage concept for a Chennai construction company, highlighting residential, commercial and renovation services.',
      overview: 'The supplied homepage presents MR Builders as a Chennai construction company. Its lead message is “Building Your Dream Home in Chennai,” with residential, commercial and renovation services and a free consultation call to action.',
      brief: 'Introduce MR Builders, make its construction services easy to understand, and build confidence through clear project and client-satisfaction highlights.',
      highlights: [
        '10+ years of excellence',
        '500+ projects delivered',
        '98% client satisfaction'
      ],
      output: 'Desktop homepage reference showing the navigation, hero content, consultation call to action and company highlights.',
      gallery: [
        { src: 'assets/images/mr-builders-homepage.png', tone: 'orange', caption: 'MR Builders homepage' },
        { src: 'assets/images/mr-builders-about.png', tone: 'grey', caption: 'About MR Builders — 10+ years of building excellence' },
        { src: 'assets/images/mr-builders-services.png', tone: 'navy', caption: 'Construction and design services' },
        { src: 'assets/images/mr-builders-process.png', tone: 'teal', caption: 'MR Builders construction process' },
        { src: 'assets/images/mr-builders-portfolio.png', tone: 'orange', caption: 'MR Builders construction portfolio' }
      ]
    },
    {
      id: 'ui-ux-design-01',
      title: 'EVENTO — Event Discovery App',
      category: 'ui-ux-design',
      tone: 'navy',
      image: 'assets/images/evento-app-cover.png',
      video: null,
      galleryLayout: 'portrait',
      client: 'EVENTO',
      year: 'Not shown',
      description: 'UI/UX design for EVENTO, an event discovery and ticket-booking mobile app.',
      overview: 'EVENTO helps people discover nearby concerts, workshops, tech events and cultural events, then review event details, select tickets, complete payment and manage bookings.',
      output: 'Mobile app UI/UX screens covering event discovery, event details, ticket selection, booking, confirmation and tickets.',
      gallery: [
        { src: 'assets/images/evento-home-screen.png', tone: 'navy', caption: 'Home screen: discover events in Chennai and browse trending events' },
        { src: 'assets/images/evento-event-details.png', tone: 'navy', caption: 'Event details: review event information and book tickets' },
        { src: 'assets/images/evento-booking-confirmation.png', tone: 'teal', caption: 'Booking confirmation: view the ticket and QR code' }
      ]
    },
    {
      id: 'ui-ux-design-02',
      title: 'Innovate — Student Innovation App',
      category: 'ui-ux-design',
      tone: 'navy',
      image: 'assets/images/innovate-app-product.png',
      video: null,
      galleryLayout: 'portrait',
      client: 'UI/UX concept',
      year: 'Not shown',
      description: 'A student-focused mobile app concept for ideas, events, learning and collaboration.',
      overview: 'A student-focused concept that brings idea sharing, event discovery, career guidance, learning resources, notifications and team collaboration into one mobile experience.',
      output: 'Mobile app UI/UX screens for the home dashboard, events, idea sharing, alerts, team collaboration and career exploration.',
      gallery: [
        { src: 'assets/images/innovate-app-explore.png', tone: 'navy', caption: 'Explore career paths, learning resources and profiles' },
        { src: 'assets/images/innovate-app-home.png', tone: 'navy', caption: 'Home dashboard with streaks, leaderboard and notifications' },
        { src: 'assets/images/innovate-app-ideas.png', tone: 'teal', caption: 'Share ideas with privacy and protection options' },
        { src: 'assets/images/innovate-app-team.png', tone: 'teal', caption: 'Create a team, manage members and share an invite link' },
        { src: 'assets/images/innovate-app-alerts.png', tone: 'navy', caption: 'Notifications for streaks, badges and events' },
        { src: 'assets/images/innovate-app-events.png', tone: 'orange', caption: 'Browse upcoming events by type' }
      ]
    }
  ];
})();
