import { CafeEntry, WishlistItem } from '../types';

export const INITIAL_ENTRIES: CafeEntry[] = [
  {
    id: 'entry-1',
    name: 'Monsieur Spoon Garden',
    date: '2024-05-18',
    location: 'Pantai Indah Kapuk, Jakarta',
    category: 'Dessert & Bakery',
    rating: 5,
    ratingIcon: 'heart',
    menuItems: [
      { id: 'm1', name: 'Pistachio Croissant', price: 'Rp 48.000', isEcaFavorite: true, notes: 'Eca suka banget remahannya yang crunchy!' },
      { id: 'm2', name: 'Iced Rose Latte', price: 'Rp 45.000', isEcaFavorite: false, notes: 'Wangi mawar lembut, pas sama suasana' },
      { id: 'm3', name: 'Truffle Scrambled Egg Toast', price: 'Rp 75.000', isEcaFavorite: true, notes: 'Porsinya pas buat berdua' }
    ],
    memoryNote: 'Pertama kali kita coba duduk di area outdoor-nya yang rindang. Eca ketawa gemas waktu serbuk croissant nempel di pipinya. Suasananya sejuk banget dan kita ngobrol berjam-jam tentang rencana liburan.',
    ecaReaction: 'Matanya langsung berbinar waktu suapan pertama croissant! Katanya ini pastry terenak minggu ini.',
    photos: [
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80'
    ],
    isFavorite: true,
    spendEstimate: 'Rp 200.000 - Rp 250.000',
    atmosphere: '🌿 Garden & Romantic Vibes',
    coordinates: { lat: -6.1088, lng: 106.7408 },
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 30
  },
  {
    id: 'entry-2',
    name: 'Kopi Senja Rumah Kaca',
    date: '2024-06-02',
    location: 'Dago Atas, Bandung',
    category: 'Cafe & Coffee',
    rating: 5,
    ratingIcon: 'coffee',
    menuItems: [
      { id: 'm4', name: 'Matcha Cream Cloud Latte', price: 'Rp 38.000', isEcaFavorite: true, notes: 'Matchanya rich dan creamy, favorit Eca nomor satu' },
      { id: 'm5', name: 'Caramel Cinnamon Roll', price: 'Rp 32.000', isEcaFavorite: false, notes: 'Hangat baru keluar dari oven' },
      { id: 'm6', name: 'Cold Brew Citrus', price: 'Rp 40.000', isEcaFavorite: false }
    ],
    memoryNote: 'Sore-sore pas kabut mulai turun di Dago. Eca pakai sweater rajut pastel favoritnya sambil pegang cangkir hangat. Playlist akustik yang diputar pas banget sama suasana senja kita.',
    ecaReaction: 'Senyum manis sambil bilang: "Kalo tiap sore kayak gini sama kamu, aku nggak bakal bosen."',
    photos: [
      'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=1000&q=80'
    ],
    isFavorite: true,
    spendEstimate: 'Rp 120.000',
    atmosphere: '☕ Cozy, Sejuk & Aesthetic',
    coordinates: { lat: -6.8617, lng: 107.6253 },
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 20
  },
  {
    id: 'entry-3',
    name: 'Little Tokyo Izakaya & Ramen',
    date: '2024-06-15',
    location: 'Senopati, Jakarta Selatan',
    category: 'Romantic Dinner',
    rating: 4,
    ratingIcon: 'star',
    menuItems: [
      { id: 'm7', name: 'Truffle Butter Ramen', price: 'Rp 88.000', isEcaFavorite: true, notes: 'Kuahnya creamy gurih banget' },
      { id: 'm8', name: 'Gyoza Panggang Original', price: 'Rp 42.000', isEcaFavorite: false },
      { id: 'm9', name: 'Matcha Gelato Monaka', price: 'Rp 35.000', isEcaFavorite: true }
    ],
    memoryNote: 'Dinner merayakan hari spesial kita di meja sudut berhiaskan lampion hangat. Eca sengaja pesen kuah pedas level 2 terus kepedesan tapi tetep gamau berhenti makan.',
    ecaReaction: 'Pipinya merah merona karena kuah pedas dan ketawa waktu kita rebutan gyoza terakhir.',
    photos: [
      'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=1000&q=80'
    ],
    isFavorite: false,
    spendEstimate: 'Rp 250.000 - Rp 300.000',
    atmosphere: '🏮 Warm Lanterns & Intimate',
    coordinates: { lat: -6.2363, lng: 106.8095 },
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 10
  },
  {
    id: 'entry-4',
    name: 'Tempo Gelato Prawirotaman',
    date: '2024-07-04',
    location: 'Prawirotaman, Yogyakarta',
    category: 'Dessert & Bakery',
    rating: 5,
    ratingIcon: 'cake',
    menuItems: [
      { id: 'm10', name: 'Kemangi & Strawberry Gelato Cone', price: 'Rp 35.000', isEcaFavorite: true, notes: 'Rasa kemanginya unik segar banget, Eca ketagihan' },
      { id: 'm11', name: 'Salted Caramel & Dragonfruit Cone', price: 'Rp 35.000', isEcaFavorite: false }
    ],
    memoryNote: 'Liburan singkat berdua ke Jogja, jalan kaki sore dari penginapan ke Prawirotaman. Cuaca Jogja agak gerah langsung adem waktu makan gelato sambil foto-foto di dinding batanya yang iconic.',
    ecaReaction: 'Langsung cubit lenganku sambil nyuruh buruan cicipin rasa kemanginya sebelum meleleh!',
    photos: [
      'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1560008511-31ca87130842?auto=format&fit=crop&w=1000&q=80'
    ],
    isFavorite: true,
    spendEstimate: 'Rp 70.000',
    atmosphere: '🍨 Rustic Vintage & Sweet Escapade',
    coordinates: { lat: -7.8188, lng: 110.3705 },
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 6
  }
];

export const INITIAL_WISHLISTS: WishlistItem[] = [
  {
    id: 'wish-1',
    name: 'Giyanti Coffee Roastery',
    location: 'Menteng, Jakarta Pusat',
    reason: 'Eca pengen nyobain apple pie viral dan duduk di halaman belakangnya yang vintage.',
    coordinates: { lat: -6.1901, lng: 106.8407 },
    isVisited: false
  },
  {
    id: 'wish-2',
    name: 'Armor Kopi Leuweung',
    location: 'Tahura, Bandung',
    reason: 'Minum teh dan pisang goreng di tengah hutan pinus sambil hirup udara segar berdua.',
    coordinates: { lat: -6.8576, lng: 107.6321 },
    isVisited: false
  },
  {
    id: 'wish-3',
    name: 'Scarlett\'s Cafe',
    location: 'Senopati, Jakarta',
    reason: 'Poured Tiramisu yang legendaris, pasti Eca suka banget!',
    coordinates: { lat: -6.2341, lng: 106.8123 },
    isVisited: false
  },
  {
    id: 'wish-4',
    name: 'Penny Lane Cafe',
    location: 'Canggu, Bali',
    reason: 'Kafe estetik kaca dan tanaman tropis pas nanti kita liburan ke Bali.',
    coordinates: { lat: -8.6478, lng: 115.1385 },
    isVisited: false
  }
];

export const DEFAULT_LOVE_NOTE = {
  title: 'Untuk Eca Tersayang ✨',
  message: 'Terima kasih sudah selalu menjadi teman makan dan petualangan terbaikku. Setiap suapan makanan jadi berkali-kali lipat lebih enak, dan setiap obrolan santai di kafe selalu jadi momen paling menenangkan di hariku. Semoga catatan kecil ini jadi saksi betapa bahagianya aku di setiap tempat yang kita lewati bersama. Love you always! 💕',
  sender: 'Dengan segenap cinta'
};
