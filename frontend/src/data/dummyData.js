// Dummy data for ScoreStream sports dashboard

/** Shown in the left rail header (expand/collapse branding). */
export const appBranding = {
  name: "ScoreStream",
  shortName: "S",
};

/** How many sports show before the “show more” control (rest scrolls in). */
export const sidebarSportsInitialVisible = 6;

export const sidebarSports = [
  { id: "dashboard", label: "Dashboard", icon: "grid" },
  { id: "players", label: "Players", icon: "users" },
  { id: "stats", label: "Statistics", icon: "chart" },
  { id: "football", label: "Football", icon: "football", active: true },
  { id: "rugby", label: "Rugby", icon: "rugby" },
  { id: "badminton", label: "Badminton", icon: "badminton" },
  { id: "table-tennis", label: "Table Tennis", icon: "tabletennis" },
  { id: "cricket", label: "Cricket", icon: "cricket" },
  { id: "tennis", label: "Tennis", icon: "tennis" },
  { id: "basketball", label: "Basketball", icon: "basketball" },
];

export const navLinks = [
  { id: "live", label: "Live Match", active: true },
  { id: "scorecard", label: "Scorecard" },
  { id: "commentary", label: "Commentary" },
  { id: "players", label: "Players" },
  { id: "my", label: "My Matches" },
];

/* -------------------------------------------------------------------------- */
/*  Flag & crest helpers (real images — circular avatars crop them nicely)   */
/* -------------------------------------------------------------------------- */

/** Country / region flag for headers and location rows (flagcdn). */
export const countryFlagUrl = (iso2) =>
  `https://flagcdn.com/w40/${iso2.toLowerCase()}.png`;

/** Football club crest (API-Sports public media CDN, team ids are stable). */
const footballCrest = (apiSportsTeamId) =>
  `https://media.api-sports.io/football/teams/${apiSportsTeamId}.png`;

/**
 * Teams: `logo` = club crest or national-style flag image.
 * `country` + `countryFlag` optional for labels / extra UI.
 */
export const teams = {
  chelsea: {
    name: "Chelsea",
    short: "CHE",
    country: "England",
    countryFlag: countryFlagUrl("gb-eng"),
    logo: footballCrest(49),
  },
  leicester: {
    name: "Leicester C",
    short: "LEI",
    country: "England",
    countryFlag: countryFlagUrl("gb-eng"),
    logo: footballCrest(46),
  },
  liverpool: {
    name: "Liverpool",
    short: "LIV",
    country: "England",
    countryFlag: countryFlagUrl("gb-eng"),
    logo: footballCrest(40),
  },
  manunited: {
    name: "Man United",
    short: "MUN",
    country: "England",
    countryFlag: countryFlagUrl("gb-eng"),
    logo: footballCrest(33),
  },
  leicestercity: {
    name: "Leicester City",
    short: "LCY",
    country: "England",
    countryFlag: countryFlagUrl("gb-eng"),
    logo: footballCrest(46),
  },
  villareal: {
    name: "Villareal",
    short: "VIL",
    country: "Spain",
    countryFlag: countryFlagUrl("es"),
    logo: footballCrest(533),
  },
  barcelona: {
    name: "Barcelona",
    short: "BAR",
    country: "Spain",
    countryFlag: countryFlagUrl("es"),
    logo: footballCrest(529),
  },
  realmadrid: {
    name: "Real Madrid",
    short: "RMA",
    country: "Spain",
    countryFlag: countryFlagUrl("es"),
    logo: footballCrest(541),
  },
  titans: {
    name: "NY Titans",
    short: "TIT",
    country: "USA",
    countryFlag: countryFlagUrl("us"),
    logo: countryFlagUrl("us"),
  },
  buccaneers: {
    name: "NY Bucs",
    short: "BUC",
    country: "USA",
    countryFlag: countryFlagUrl("us"),
    logo: countryFlagUrl("ca"),
  },
  france: {
    name: "France FC",
    short: "FRA",
    country: "France",
    countryFlag: countryFlagUrl("fr"),
    logo: countryFlagUrl("fr"),
  },
  unitedfc: {
    name: "United FC",
    short: "UFC",
    country: "England",
    countryFlag: countryFlagUrl("gb-eng"),
    logo: countryFlagUrl("gb-eng"),
  },
  goldstar: {
    name: "Gold Star",
    short: "GLD",
    country: "Germany",
    countryFlag: countryFlagUrl("de"),
    logo: countryFlagUrl("de"),
  },
  orange: {
    name: "Orange United",
    short: "ORG",
    country: "Netherlands",
    countryFlag: countryFlagUrl("nl"),
    logo: countryFlagUrl("nl"),
  },
};

/** Map match `location` string → flagcdn ISO code */
const locationToFlagCode = (location) => {
  const map = {
    Spain: "es",
    London: "gb-eng",
    Manchester: "gb-eng",
    Paris: "fr",
    Amsterdam: "nl",
    Berlin: "de",
  };
  return map[location] || "gb";
};

const withLocationFlag = (match) => ({
  ...match,
  countryFlagUrl: countryFlagUrl(locationToFlagCode(match.location)),
});

export const liveMatch = {
  id: "live-1",
  league: "Premier League",
  leagueFlagUrl: countryFlagUrl("gb-eng"),
  home: teams.chelsea,
  away: teams.leicester,
  homeScore: 1,
  awayScore: 2,
  minute: "49:30",
  odds: [
    { label: "1", value: "1.8" },
    { label: "X", value: "2.1" },
    { label: "2", value: "1.3" },
  ],
};

export const heroMatch = {
  league: "La Liga",
  home: teams.barcelona,
  away: teams.realmadrid,
  time: "5:00 PM",
  location: "Spain",
  countryFlagUrl: countryFlagUrl("es"),
  promo: { amount: "$50", title: "Free Matched" },
};

export const latestMatches = [
  withLocationFlag({
    id: "m1",
    home: teams.barcelona,
    away: teams.realmadrid,
    time: "5:00 PM",
    location: "Spain",
    favorite: true,
    featured: true,
  }),
  withLocationFlag({
    id: "m2",
    home: teams.titans,
    away: teams.buccaneers,
    time: "5:00 PM",
    location: "London",
    favorite: true,
  }),
  withLocationFlag({
    id: "m3",
    home: teams.unitedfc,
    away: teams.france,
    time: "5:00 PM",
    location: "London",
    favorite: true,
  }),
  withLocationFlag({
    id: "m4",
    home: teams.goldstar,
    away: teams.orange,
    time: "5:00 PM",
    location: "London",
    favorite: true,
  }),
  withLocationFlag({
    id: "m5",
    home: teams.liverpool,
    away: teams.manunited,
    time: "7:30 PM",
    location: "Manchester",
    favorite: false,
  }),
];

export const premierLeagueStandings = [
  { team: teams.liverpool, D: 6, L: 2, Ga: 21, Gd: 16, Pts: 33 },
  { team: teams.manunited, D: 3, L: 3, Ga: 24, Gd: 9, Pts: 33 },
  { team: teams.leicestercity, D: 2, L: 5, Ga: 21, Gd: 10, Pts: 32 },
  { team: teams.villareal, D: 8, L: 2, Ga: 10, Gd: 16, Pts: 32 },
  { team: teams.chelsea, D: 5, L: 4, Ga: 18, Gd: 12, Pts: 30 },
];

export const laLigaStandings = [
  { team: teams.barcelona, D: 6, L: 2, Ga: 21, Gd: 16, Pts: 33 },
  { team: teams.realmadrid, D: 3, L: 3, Ga: 24, Gd: 9, Pts: 33 },
  { team: teams.villareal, D: 2, L: 5, Ga: 21, Gd: 10, Pts: 32 },
  { team: teams.goldstar, D: 8, L: 2, Ga: 10, Gd: 16, Pts: 32 },
  { team: teams.orange, D: 4, L: 6, Ga: 14, Gd: 8, Pts: 28 },
];

/** Props for `<LeagueTable />` — `flag` is an image URL (see LeagueTable). */
export const premierLeagueTableProps = {
  league: "Premier League",
  country: "England",
  flag: countryFlagUrl("gb-eng"),
  rows: premierLeagueStandings,
};

export const laLigaTableProps = {
  league: "La Liga",
  country: "Spain",
  flag: countryFlagUrl("es"),
  rows: laLigaStandings,
};

export const trendingMatch = {
  league: "Premier League",
  leagueFlagUrl: countryFlagUrl("gb-eng"),
  home: teams.chelsea,
  away: teams.leicester,
  homeScore: 1,
  awayScore: 2,
  minute: "49:30",
};

export const filterOptions = {
  sport: ["Football", "Cricket", "Tennis", "Basketball"],
  region: ["Anywhere", "Europe", "Asia", "Americas"],
};
