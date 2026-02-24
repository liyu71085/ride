/**
 * Centralized image asset registry.
 * In a production environment, these would be local paths (e.g., /assets/images/...)
 * For this demo, we use reliable placeholders that the SmartImage component 
 * can fallback from if they fail.
 */

export const IMAGES = {
  // --- SCOOTERS ---
  s1: 'https://images.unsplash.com/photo-1597405490028-2820d48f3b21?auto=format&fit=crop&w=800&q=80', // Segway Ninebot
  s2: 'https://images.unsplash.com/photo-1605641774211-e63d4107149a?auto=format&fit=crop&w=800&q=80', // Apollo Phantom
  s3: 'https://images.unsplash.com/photo-1597075253896-1c5f91cbba52?auto=format&fit=crop&w=800&q=80', // Unagi
  s4: 'https://images.unsplash.com/photo-1597075095304-4061a9d5929b?auto=format&fit=crop&w=800&q=80', // Xiaomi
  s5: 'https://images.unsplash.com/photo-1620216533000-58999321350d?auto=format&fit=crop&w=800&q=80', // Dualtron

  // --- E-BIKES ---
  b1: 'https://images.unsplash.com/photo-1571068316344-75bc76f7789c?auto=format&fit=crop&w=800&q=80', // RadRunner
  b2: 'https://images.unsplash.com/photo-1558981359-219d6364c9c8?auto=format&fit=crop&w=800&q=80', // Super73
  b3: 'https://images.unsplash.com/photo-1532298229144-0ee0c9e9ad78?auto=format&fit=crop&w=800&q=80', // VanMoof
  b4: 'https://images.unsplash.com/photo-1591542420311-66795499252c?auto=format&fit=crop&w=800&q=80', // Aventon
  b5: 'https://images.unsplash.com/photo-1618762049402-da88782d9bc6?auto=format&fit=crop&w=800&q=80', // Specialized

  // --- MOPEDS ---
  m1: 'https://images.unsplash.com/photo-1595059639597-91304523605d?auto=format&fit=crop&w=800&q=80', // Vespa
  m2: 'https://images.unsplash.com/photo-1594155330355-63503161394a?auto=format&fit=crop&w=800&q=80', // NIU
  m3: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80',
  m4: 'https://images.unsplash.com/photo-1591733560453-55e1435cbfe7?auto=format&fit=crop&w=800&q=80',

  // --- PARTS & GEAR ---
  p1: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=800&q=80', // Battery
  p2: 'https://images.unsplash.com/photo-1606830733744-0ad778449672?auto=format&fit=crop&w=800&q=80',
  g1: 'https://images.unsplash.com/photo-1544239649-4238bf7bd7d5?auto=format&fit=crop&w=800&q=80', // Helmet
  g2: 'https://images.unsplash.com/photo-1544239649-4238bf7bd7d5?auto=format&fit=crop&w=800&q=80',

  // --- UI & MISC ---
  user: 'https://picsum.photos/seed/current-user/200',
  mapPlaceholder: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBu4niOpnQ8Vhyg5dqgxpJsNinkGNQ8jqjRwZAoyARpCqVyfLMCYD-MMqZWlPAYOlUzpVCswDbGurxyMoppDObqa9aOkh634jpPLCv83ibCBgohG6opEPWRuCynramejeBOuE2I8foYsxcZOkjc8tWA11BGMmP3UZ_Qv7T5QruV8gTTZlCwWs1n3AhNCDBkrHqwKRXiloLgk0uV5LnKhguPdN2uDYiPBOthHBuVubVEWcoW3uc67rb4B__3Z3zavx-uV0lYzCHufmHM',
};
