export interface Track {
  title: string;
  /** URL of the audio file. Local files go in public/audio; later these point at R2. */
  src: string;
}

export interface Release {
  id: number;
  image: string;
  artist: string;
  album: string;
  year: string;
  /** Outbound link (Spotify, YouTube, Bandcamp). */
  link: string;
  /**
   * Playable tracks, in order. One entry = a featured song.
   * Several entries = the whole release plays in sequence.
   * Leave out to keep the cover as a plain outbound link.
   */
  tracks?: Track[];
}

export const releases: Release[] = [
  {
    id: 7,
    image: "/images/024 - june's not faking - magic 2022.jpeg",
    artist: "June's Not Faking",
    album: "Magic",
    year: "2022",
    link: "https://open.spotify.com/track/5ljVQLlxx3OPL0PYMTL7bG?flow_ctx=f683d3d6-7979-4c71-9243-a58d40237b2c%3A1769077510",
  },
  {
    id: 8,
    image: "/images/026 - cyaan - falling apart - 2021.jpeg",
    artist: "Cyaan",
    album: "Falling Apart",
    year: "2021",
    link: "https://www.youtube.com/watch?v=37jUMrle5sQ",
    tracks: [{ title: "Falling Apart", src: "/audio/cyaan-falling-apart.m4a" }],
  },
  {
    id: 9,
    image: "/images/023 - bao lg - promises - 2022.jpeg",
    artist: "Bao Lg",
    album: "Promises",
    year: "2022",
    link: "https://open.spotify.com/track/7vPTOLwmVtSUanUZQ1cF2d",
    tracks: [{ title: "Promises of You", src: "/audio/bao-lg-promises-of-you.m4a" }],
  },
  
  {
    id: 4,
    image: "/images/027 - sage motel - perspective 2021.jpg",
    artist: "Sage Motel",
    album: "Perspective",
    year: "2021",
    link: "https://www.youtube.com/watch?v=aTEQn1Ncm3c",
  },
  {
    id: 5,
    image: "/images/026-turnover-2021.jpeg",
    artist: "Sage Motel",
    album: "Turnover",
    year: "2021",
    link: "https://www.youtube.com/watch?v=-ckEtR6uJT8",
  },
  {
    id: 6,
    image: "/images/016 - native state - soil 2020.jpg",
    artist: "Native State",
    album: "Soil",
    year: "2020",
    link: "https://www.youtube.com/watch?v=gsEmXy9KLO8",
  },
  {
    id: 10,
    image: "/images/022 - deceive the king - shattered crown - 2021.jpeg",
    artist: "Deceive The King",
    album: "Shattered Crown",
    year: "2021",
    link: "https://www.youtube.com/watch?v=ZwVamcO_6JA",
  },
  {
    id: 11,
    image: "/images/021 - cyaan-paradise 2021.jpeg",
    artist: "Cyaan",
    album: "Paradise",
    year: "2021",
    link: "https://www.youtube.com/watch?v=GvWWd2hbKFY",
  },
  {
    id: 12,
    image: "/images/018-august-2021.jpg",
    artist: "Sage Motel",
    album: "August",
    year: "2021",
    link: "https://www.youtube.com/watch?v=yhnjxqxycYo",
  },
  {
    id: 13,
    image: "/images/017 - free safety - 2020.jpg",
    artist: "Free Safety",
    album: "Let's Pretend That I Don't Know You",
    year: "2020",
    link: "https://www.youtube.com/watch?v=AITz9zR7fUY",
  },
  {
    id: 14,
    image: "/images/015-desperate-2020.jpg",
    artist: "Sage Motel",
    album: "Desperate",
    year: "2020",
    link: "https://www.youtube.com/watch?v=CzxZEPRc0Vo",
  },
  {
    id: 18,
    image: "/images/029 - Homecoming-st-cover-002-1600x1600-2020.png",
    artist: "Homecoming",
    album: "S/T (Self-Titled)",
    year: "2020",
    link: "https://homecomingtx.bandcamp.com/album/s-t-self-titled",
  },
  {
    id: 19,
    image: "/images/009 - homecoming - tremors single 2020.png",
    artist: "Homecoming",
    album: "Tremors (Single)",
    year: "2020",
    link: "https://open.spotify.com/track/148yuUF95qo1V598l2ox6A?autoplay=true",
  },
  {
    id: 20,
    image: "/images/011-headspin-2020.png",
    artist: "New Blood",
    album: "Headspin",
    year: "2020",
    link: "https://newbloodtx.bandcamp.com/track/headspin",
  },
  {
    id: 21,
    image: "/images/007-not-at-all-2020.png",
    artist: "New Blood",
    album: "Not At All",
    year: "2020",
    link: "https://newbloodtx.bandcamp.com/track/not-at-all",
  },
  {
    id: 22,
    image: "/images/006 - New Blood - Now - 2020.png",
    artist: "New Blood",
    album: "Now",
    year: "2020",
    link: "https://newbloodtx.bandcamp.com/track/now",
  },
  {
    id: 23,
    image: "/images/030_Hearts+and+Minds+REDUX_2012.png",
    artist: "Homecoming",
    album: "Hearts And Minds",
    year: "2012",
    link: "https://open.spotify.com/album/2VeU0hE72NnNUve6LHbDRh",
  },
  {
    id: 24,
    image: "/images/013 - homecoming - mixtape - 1600x1600 - 2011.png",
    artist: "Homecoming",
    album: "Mixtape",
    year: "2011",
    link: "https://homecomingtx.bandcamp.com/album/mixtape",
  },
  {
    id: 25,
    image: "/images/012 - homecoming - worthless - 2011.png",
    artist: "Homecoming",
    album: "Worthless",
    year: "2011",
    link: "https://homecomingtx.bandcamp.com/album/mixtape",
  },
  {
    id: 26,
    image: "/images/028 - vl-paragons_2011.png",
    artist: "Versus Leviathan",
    album: "Paragons",
    year: "2011",
    link: "https://open.spotify.com/album/2WnBaXMt9pkwsFu8asG4qB",
  },
  {
    id: 27,
    image: "/images/010 - vl-paragons_2008.png",
    artist: "Versus Leviathan",
    album: "Roots EP",
    year: "2008",
    link: "https://versusleviathan.bandcamp.com/album/roots-ep",
  },

];
