/**
 * =========================================================================
 * 👰🤵 CUSTOMER EVENT CONFIGURATION (PANDUAN KONFIGURASI PELANGGAN)
 * =========================================================================
 * 
 * Edit this ONE file for every customer/event!
 * All pages (Cover, Guestbook, Live Selfie Camera, Photobooth Studio,
 * Live Wall, and Admin Dashboard) will automatically update with these details.
 * 
 * =========================================================================
 */

export const EVENT_CONFIG = {
  // 1. Couple or Event Main Names (e.g. 'Atif & Isma', 'Aiman & Dahlia')
  title: 'Ismasari & Atif',

  // 2. Event Type / Subtitle (Displayed above the main couple name)
  eventType: {
    en: 'Engagement Celebration', // e.g. 'Wedding Celebration', 'Reception Ceremony'
    ms: 'Majlis Pertunangan',      // e.g. 'Majlis Perkahwinan', 'Majlis Kesyukuran'
  },

  // 3. Event Date
  date: {
    en: '26 December 2026',
    ms: '26 Disember 2026',
    numeric: '26.12.2026',        // Used in photobooth strip taglines & stamps
  },

  // 4. Event Venue / Location
  venue: 'OneTwoKL',

  // 5. Social Media Hashtag
  hashtag: '#AtifoundIsma',

  // 5b. Cover Welcome Quote (Displayed on the main landing page)
  welcomeMessage: {
    en: "Thank you for being part of our special day! Leave us a little wish and share the pictures you've captured today. We'd love to keep these little moments close and look back on them someday. So happy to have you as part of our memories. 🤍",
    ms: 'Terima kasih kerana menjadi sebahagian daripada hari istimewa kami! Tinggalkan sedikit ucapan dan kongsikan gambar-gambar yang telah anda rakamkan hari ini. Kami ingin menyimpan setiap detik kecil ini sebagai kenangan untuk dikenang suatu hari nanti. Kami sangat gembira kerana anda turut menjadi sebahagian daripada kenangan indah kami. 🤍',
  },

  // 6. Photobooth Studio Strip Customization
  photobooth: {
    // Couple names printed on the photobooth strips (e.g. 'Atif & Isma', 'Fikri & Alya')
    // If left blank or omitted, it automatically uses EVENT_CONFIG.title
    coupleNames: 'Ismasari & Atif',

    // Date printed on photobooth strips (e.g. '26.12.2026' or '26 Dec 2026')
    // If left blank or omitted, it automatically uses EVENT_CONFIG.date.numeric
    date: '26.12.2026',

    // Tagline / Subtitle printed on photobooth strips
    tagline: 'The Engagement of',
  },

  // 6b. Live Selfie Camera Customization (9:16 Story Frames & 30s Video)
  selfie: {
    // Default selected 9:16 frame when opening Selfie Camera:
    // 'wds01' | 'royal-lace' | 'editorial-vogue' | 'botanical-monogram' | 'retro-cam' | 'polaroid-chin' | 'none'
    defaultFrame: 'wds01',

    // Couple names printed on 9:16 selfie frames (falls back to photobooth.coupleNames or title)
    coupleNames: 'Ismasari & Atif',

    // Header subtitle printed on 9:16 selfie frames (e.g. 'The Engagement of', 'The Wedding of')
    tagline: 'The Engagement of',

    // Full date printed on 9:16 selfie frames (falls back to date.en)
    date: '26 December 2026',

    // Top-left status badge inside the Selfie Camera (leave blank for auto EN/BM translation)
    badgeText: '',

    // Enable 30-second video recording mode alongside Photo mode
    allowVideo: true,
  },

  // 7. Cover Photos (Save new photos in /public/assets/img/ folder)
  images: {
    // Couple portrait avatar (circular photo on front page cover)
    avatar: '/assets/img/Atif-Isma-Welcome.webp?v=2',
    // Background venue image (full-bleed cinematic cover photo)
    background: '/assets/img/arman-farah-venue.webp',
  },

  // 8. Supabase Cloud Database (For Live Wall & Online Guestbook)
  supabase: {
    // TIP: You can use ONE single Supabase project across ALL your customers!
    url:
      process.env.NEXT_PUBLIC_SUPABASE_URL ||
      'https://msrdrslqdgqvbdpvfvgi.supabase.co',
    anonKey:
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1zcmRyc2xxZGdxdmJkcHZmdmdpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI0MTI0NzgsImV4cCI6MjEwNzk4ODQ3OH0.sJvuIyvNUzNjYOASNKFAsnVAB-BbheLXGduGc0GA4qg',
    // Unique ID for this customer so wishes never mix with other events
    eventId: 'atif-isma', // e.g. 'aiman-dahlia', 'sarah-daniel'
  },

  // 9. Google Drive Photo Storage
  googleDrive: {
    // Deployed Web App URL from script.google.com
    scriptUrl:
      process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL ||
      'https://script.google.com/macros/s/AKfycbxmqBSEM_3emvagMiClkb9yN1VNalC7joWLkYymvi8fk14xq1SexXeeIs2JS88zX27-/exec',
    // Direct link to the customer's Google Drive folder (or Folder ID) for the Host Admin button
    folderUrl:
      'https://drive.google.com/drive/folders/1NJYY2_pMBltZC2ynqJpWiScl-1JoTFft?usp=drive_link',
  },

  // 10. Host Admin PIN (Default PIN for /admin moderation page)
  adminPin: '0306',

  // 11. Photo Upload Limit (Total allowed across Gallery, Selfie & Photobooth)
  // Set to 500 or any custom number. Change anytime!
  photoUploadLimit: 5000,

  // 12. Two-Stage Event Link Expiry
  // Stage 1 (uploadOpenDays): Closes new photo/selfie/photobooth/wish uploads, keeps Live Wall & Admin open.
  // Stage 2 (viewOpenDays): Closes the entire public guestbook & Live Wall after 60 days.
  expiry: {
    enabled: true,
    eventDateISO: '2026-12-26', // YYYY-MM-DD (counts from 23:59 MYT on event day)
    uploadOpenDays: 30,         // Close new guest uploads 30 days after event
    viewOpenDays: 60,           // Close entire public link 60 days after event
  },
};
