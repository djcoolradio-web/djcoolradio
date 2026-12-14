export const gallery = [
  {
    "index": 0,
    "slug": "dj-sukhi-singh-black-and-white-turntablism",
    "alt": "Black-and-white photo of Dj Sukhi Singh working at a turntable and mixer"
  },
  {
    "index": 1,
    "slug": "dj-sukhi-singh-green-stage-lighting-dj-set",
    "alt": "Dj Sukhi Singh at a DJ console under green stage lighting"
  },
  {
    "index": 2,
    "slug": "dj-sukhi-singh-red-fedora-microphone",
    "alt": "Dj Sukhi Singh wearing a red fedora and holding a microphone"
  },
  {
    "index": 5,
    "slug": "dj-sukhi-singh-night-city-skyline",
    "alt": "Illuminated city skyline at night from the djcoolradio gallery"
  },
  {
    "index": 6,
    "slug": "dj-sukhi-singh-international-artist-promo",
    "alt": "Dj Sukhi Singh live production and entertainment promotional banner with international flags"
  },
  {
    "index": 8,
    "slug": "dj-sukhi-singh-red-jacket-turntable-performance",
    "alt": "Dj Sukhi Singh in a red jacket and black fedora mixing on turntables"
  },
  {
    "index": 9,
    "slug": "dj-sukhi-singh-pointing-to-the-crowd",
    "alt": "Dj Sukhi Singh behind the DJ booth pointing toward the crowd"
  },
  {
    "index": 10,
    "slug": "dj-sukhi-singh-blue-stage-crowd-performance",
    "alt": "Dj Sukhi Singh performing behind a lit booth in front of an audience"
  },
  {
    "index": 12,
    "slug": "dj-sukhi-singh-red-maple-leaf-performance-art",
    "alt": "Dj Sukhi Singh promotional performance artwork with a red maple leaf outline"
  },
  {
    "index": 13,
    "slug": "dj-sukhi-singh-two-djs-at-the-mixer",
    "alt": "Two DJs wearing hats working together at the mixing console"
  },
  {
    "index": 15,
    "slug": "dj-sukhi-singh-turntables-headphones-brand-art",
    "alt": "Dj Sukhi Singh branded artwork featuring turntables and headphones"
  },
  {
    "index": 16,
    "slug": "dj-sukhi-singh-black-fedora-sunglasses-portrait",
    "alt": "Dj Sukhi Singh wearing a black fedora sunglasses and headphones"
  },
  {
    "index": 17,
    "slug": "dj-sukhi-singh-mill-woods-shirt-mixing",
    "alt": "Dj Sukhi Singh mixing music in a Welcome to Mill Woods shirt"
  },
  {
    "index": 18,
    "slug": "dj-sukhi-singh-colourful-dance-floor-booth",
    "alt": "Dj Sukhi Singh at the DJ booth overlooking a colourful dance floor"
  },
  {
    "index": 19,
    "slug": "dj-sukhi-singh-white-fedora-mixing",
    "alt": "Dj Sukhi Singh wearing a white fedora and adjusting the mixer"
  },
  {
    "index": 21,
    "slug": "dj-sukhi-singh-mill-woods-shirt-performance-portrait",
    "alt": "Dj Sukhi Singh in a Welcome to Mill Woods shirt gesturing while performing"
  },
  {
    "index": 24,
    "slug": "dj-sukhi-singh-live-entertainer-international-banner",
    "alt": "Dj Sukhi Singh live production entertainer and MC promotional graphic"
  },
  {
    "index": 26,
    "slug": "dj-sukhi-singh-illuminated-dj-booth",
    "alt": "Illuminated DJ booth with screens and Dj Sukhi Singh signage"
  },
  {
    "index": 27,
    "slug": "dj-sukhi-singh-two-person-event-portrait",
    "alt": "Dj Sukhi Singh posing with another person at an event"
  },
  {
    "index": 28,
    "slug": "dj-sukhi-singh-laptop-turntable-booth-portrait",
    "alt": "djcoolradio DJ booth portrait featuring a laptop and turntable"
  },
  {
    "index": 29,
    "slug": "dj-sukhi-singh-black-shirt-dj-equipment",
    "alt": "Dj Sukhi Singh standing behind turntables and DJ equipment in a black shirt"
  },
  {
    "index": 30,
    "slug": "dj-sukhi-singh-group-turntablism-session",
    "alt": "Group of DJs gathered around turntables and mixing equipment"
  }
];
export const profile = {index:-1,slug:'dj-sukhi-singh-official-profile',alt:'Dj Sukhi Singh performing live in his Welcome to Mill Woods shirt'};
export const photoUrl = (photo) => photo.index === -1 ? '/djcoolradio/dj-sukhi-singh-official-profile.jpg' : '/djcoolradio/gallery/'+photo.slug+'.jpg';
export const thumbUrl = (photo) => photo.index === -1 ? photoUrl(photo) : '/djcoolradio/gallery/'+photo.slug+'-thumb.webp';
