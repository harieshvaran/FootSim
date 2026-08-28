// database.js - Real-world football players data from 2016/17 to 2025/26
// Total 42 players (6 per position: GK, LCB, RCB, DM, AM, WF, ST)

const PLAYERS_DATABASE = [
  // ==========================================
  // GOALKEEPERS (GK)
  // ==========================================
  {
    id: "gk_1",
    name: "Thibaut Courtois",
    position: "GK",
    nationality: "Belgium",
    height: "2.00m",
    seasons: {
      "2016/17": { age: 24, league: "Premier League", caps: 47, saves: 2.1, cleanSheets: 16, penSaved: 0, val: 35, price: 30 },
      "2017/18": { age: 25, league: "Premier League", caps: 58, saves: 2.4, cleanSheets: 15, penSaved: 1, val: 60, price: 50 },
      "2018/19": { age: 26, league: "La Liga", caps: 68, saves: 2.7, cleanSheets: 10, penSaved: 0, val: 55, price: 48 },
      "2019/20": { age: 27, league: "La Liga", caps: 76, saves: 2.5, cleanSheets: 18, penSaved: 1, val: 60, price: 52 },
      "2020/21": { age: 28, league: "La Liga", caps: 89, saves: 2.8, cleanSheets: 17, penSaved: 1, val: 60, price: 54 },
      "2021/22": { age: 29, league: "La Liga", caps: 96, saves: 3.3, cleanSheets: 16, penSaved: 2, val: 60, price: 55 },
      "2022/23": { age: 30, league: "La Liga", caps: 102, saves: 3.0, cleanSheets: 10, penSaved: 1, val: 45, price: 40 },
      "2023/24": { age: 31, league: "La Liga", caps: 104, saves: 2.0, cleanSheets: 4, penSaved: 0, val: 28, price: 25 },
      "2024/25": { age: 32, league: "La Liga", caps: 110, saves: 2.6, cleanSheets: 12, penSaved: 1, val: 28, price: 24 },
      "2025/26": { age: 33, league: "La Liga", caps: 115, saves: 2.8, cleanSheets: 15, penSaved: 2, val: 25, price: 22 }
    }
  },
  {
    id: "gk_2",
    name: "Alisson Becker",
    position: "GK",
    nationality: "Brazil",
    height: "1.91m",
    seasons: {
      "2016/17": { age: 24, league: "Serie A", caps: 5, saves: 1.8, cleanSheets: 11, penSaved: 0, val: 5, price: 3 },
      "2017/18": { age: 25, league: "Serie A", caps: 22, saves: 3.1, cleanSheets: 17, penSaved: 1, val: 60, price: 45 },
      "2018/19": { age: 26, league: "Premier League", caps: 35, saves: 2.6, cleanSheets: 21, penSaved: 1, val: 80, price: 72 },
      "2019/20": { age: 27, league: "Premier League", caps: 44, saves: 2.3, cleanSheets: 15, penSaved: 0, val: 90, price: 82 },
      "2020/21": { age: 28, league: "Premier League", caps: 51, saves: 2.7, cleanSheets: 10, penSaved: 1, val: 60, price: 54 },
      "2021/22": { age: 29, league: "Premier League", caps: 55, saves: 2.4, cleanSheets: 20, penSaved: 0, val: 50, price: 46 },
      "2022/23": { age: 30, league: "Premier League", caps: 61, saves: 2.9, cleanSheets: 14, penSaved: 1, val: 35, price: 32 },
      "2023/24": { age: 31, league: "Premier League", caps: 65, saves: 2.7, cleanSheets: 9, penSaved: 1, val: 28, price: 25 },
      "2024/25": { age: 32, league: "Premier League", caps: 70, saves: 2.5, cleanSheets: 11, penSaved: 0, val: 28, price: 24 },
      "2025/26": { age: 33, league: "Premier League", caps: 74, saves: 2.4, cleanSheets: 12, penSaved: 1, val: 22, price: 20 }
    }
  },
  {
    id: "gk_3",
    name: "Gianluigi Donnarumma",
    position: "GK",
    nationality: "Italy",
    height: "1.96m",
    seasons: {
      "2016/17": { age: 17, league: "Serie A", caps: 4, saves: 3.0, cleanSheets: 12, penSaved: 1, val: 20, price: 15 },
      "2017/18": { age: 18, league: "Serie A", caps: 6, saves: 2.8, cleanSheets: 12, penSaved: 2, val: 40, price: 35 },
      "2018/19": { age: 19, league: "Serie A", caps: 12, saves: 2.9, cleanSheets: 13, penSaved: 0, val: 55, price: 48 },
      "2019/20": { age: 20, league: "Serie A", caps: 16, saves: 2.7, cleanSheets: 13, penSaved: 4, val: 60, price: 50 },
      "2020/21": { age: 21, league: "Serie A", caps: 26, saves: 2.6, cleanSheets: 14, penSaved: 1, val: 65, price: 58 },
      "2021/22": { age: 22, league: "Ligue 1", caps: 38, saves: 2.5, cleanSheets: 5, penSaved: 0, val: 65, price: 60 },
      "2022/23": { age: 23, league: "Ligue 1", caps: 46, saves: 2.8, cleanSheets: 13, penSaved: 1, val: 50, price: 45 },
      "2023/24": { age: 24, league: "Ligue 1", caps: 54, saves: 3.1, cleanSheets: 11, penSaved: 2, val: 40, price: 36 },
      "2024/25": { age: 25, league: "Ligue 1", caps: 62, saves: 2.9, cleanSheets: 12, penSaved: 1, val: 40, price: 35 },
      "2025/26": { age: 26, league: "Ligue 1", caps: 70, saves: 3.0, cleanSheets: 14, penSaved: 1, val: 40, price: 34 }
    }
  },
  {
    id: "gk_4",
    name: "Jan Oblak",
    position: "GK",
    nationality: "Slovenia",
    height: "1.88m",
    seasons: {
      "2016/17": { age: 23, league: "La Liga", caps: 12, saves: 2.4, cleanSheets: 15, penSaved: 2, val: 35, price: 30 },
      "2017/18": { age: 24, league: "La Liga", caps: 18, saves: 2.8, cleanSheets: 22, penSaved: 1, val: 50, price: 42 },
      "2018/19": { age: 25, league: "La Liga", caps: 24, saves: 2.9, cleanSheets: 20, penSaved: 1, val: 80, price: 70 },
      "2019/20": { age: 26, league: "La Liga", caps: 28, saves: 2.5, cleanSheets: 17, penSaved: 0, val: 100, price: 85 },
      "2020/21": { age: 27, league: "La Liga", caps: 36, saves: 2.7, cleanSheets: 18, penSaved: 2, val: 90, price: 78 },
      "2021/22": { age: 28, league: "La Liga", caps: 44, saves: 2.2, cleanSheets: 12, penSaved: 0, val: 60, price: 54 },
      "2022/23": { age: 29, league: "La Liga", caps: 52, saves: 2.5, cleanSheets: 12, penSaved: 1, val: 45, price: 40 },
      "2023/24": { age: 30, league: "La Liga", caps: 60, saves: 2.6, cleanSheets: 10, penSaved: 0, val: 35, price: 30 },
      "2024/25": { age: 31, league: "La Liga", caps: 68, saves: 2.8, cleanSheets: 13, penSaved: 1, val: 30, price: 26 },
      "2025/26": { age: 32, league: "La Liga", caps: 75, saves: 2.7, cleanSheets: 14, penSaved: 1, val: 28, price: 24 }
    }
  },
  {
    id: "gk_5",
    name: "Ederson Moraes",
    position: "GK",
    nationality: "Brazil",
    height: "1.88m",
    seasons: {
      "2016/17": { age: 22, league: "Liga Portugal", caps: 0, saves: 2.3, cleanSheets: 17, penSaved: 1, val: 15, price: 10 },
      "2017/18": { age: 23, league: "Premier League", caps: 1, saves: 2.0, cleanSheets: 16, penSaved: 2, val: 45, price: 38 },
      "2018/19": { age: 24, league: "Premier League", caps: 5, saves: 1.9, cleanSheets: 20, penSaved: 0, val: 70, price: 60 },
      "2019/20": { age: 25, league: "Premier League", caps: 9, saves: 1.8, cleanSheets: 16, penSaved: 1, val: 70, price: 62 },
      "2020/21": { age: 26, league: "Premier League", caps: 13, saves: 1.9, cleanSheets: 19, penSaved: 1, val: 56, price: 50 },
      "2021/22": { age: 27, league: "Premier League", caps: 18, saves: 1.7, cleanSheets: 20, penSaved: 0, val: 50, price: 45 },
      "2022/23": { age: 28, league: "Premier League", caps: 21, saves: 1.8, cleanSheets: 11, penSaved: 1, val: 45, price: 40 },
      "2023/24": { age: 29, league: "Premier League", caps: 25, saves: 1.9, cleanSheets: 13, penSaved: 0, val: 40, price: 35 },
      "2024/25": { age: 30, league: "Premier League", caps: 30, saves: 1.8, cleanSheets: 12, penSaved: 1, val: 35, price: 32 },
      "2025/26": { age: 31, league: "Premier League", caps: 35, saves: 1.8, cleanSheets: 11, penSaved: 0, val: 35, price: 30 }
    }
  },
  {
    id: "gk_6",
    name: "Mike Maignan",
    position: "GK",
    nationality: "France",
    height: "1.91m",
    seasons: {
      "2016/17": { age: 21, league: "Ligue 1", caps: 0, saves: 2.1, cleanSheets: 2, penSaved: 1, val: 1.5, price: 0.8 },
      "2017/18": { age: 22, league: "Ligue 1", caps: 0, saves: 2.7, cleanSheets: 11, penSaved: 2, val: 6, price: 4 },
      "2018/19": { age: 23, league: "Ligue 1", caps: 0, saves: 2.8, cleanSheets: 15, penSaved: 3, val: 12, price: 8 },
      "2019/20": { age: 24, league: "Ligue 1", caps: 0, saves: 2.5, cleanSheets: 12, penSaved: 1, val: 16, price: 12 },
      "2020/21": { age: 25, league: "Ligue 1", caps: 1, saves: 2.6, cleanSheets: 21, penSaved: 2, val: 25, price: 18 },
      "2021/22": { age: 26, league: "Serie A", caps: 4, saves: 2.8, cleanSheets: 17, penSaved: 1, val: 35, price: 28 },
      "2022/23": { age: 27, league: "Serie A", caps: 8, saves: 2.9, cleanSheets: 8, penSaved: 0, val: 45, price: 38 },
      "2023/24": { age: 28, league: "Serie A", caps: 14, saves: 2.8, cleanSheets: 11, penSaved: 1, val: 40, price: 34 },
      "2024/25": { age: 29, league: "Serie A", caps: 22, saves: 2.9, cleanSheets: 13, penSaved: 1, val: 38, price: 32 },
      "2025/26": { age: 30, league: "Serie A", caps: 30, saves: 3.0, cleanSheets: 14, penSaved: 2, val: 38, price: 32 }
    }
  },

  // ==========================================
  // LEFT CENTER-BACKS (LCB)
  // ==========================================
  {
    id: "lcb_1",
    name: "Virgil van Dijk",
    position: "LCB",
    nationality: "Netherlands",
    height: "1.95m",
    seasons: {
      "2016/17": { age: 25, league: "Premier League", caps: 12, cleanSheets: 10, yellowCards: 3, goalsScored: 1, val: 30, price: 22 },
      "2017/18": { age: 26, league: "Premier League", caps: 19, cleanSheets: 14, yellowCards: 1, goalsScored: 0, val: 50, price: 40 },
      "2018/19": { age: 27, league: "Premier League", caps: 28, cleanSheets: 21, yellowCards: 1, goalsScored: 4, val: 90, price: 75 },
      "2019/20": { age: 28, league: "Premier League", caps: 38, cleanSheets: 15, yellowCards: 1, goalsScored: 5, val: 100, price: 88 },
      "2020/21": { age: 29, league: "Premier League", caps: 38, cleanSheets: 3, yellowCards: 1, goalsScored: 1, val: 70, price: 60 },
      "2021/22": { age: 30, league: "Premier League", caps: 47, cleanSheets: 21, yellowCards: 3, goalsScored: 3, val: 55, price: 48 },
      "2022/23": { age: 31, league: "Premier League", caps: 54, cleanSheets: 13, yellowCards: 3, goalsScored: 3, val: 35, price: 30 },
      "2023/24": { age: 32, league: "Premier League", caps: 64, cleanSheets: 10, yellowCards: 2, goalsScored: 2, val: 30, price: 25 },
      "2024/25": { age: 33, league: "Premier League", caps: 74, cleanSheets: 13, yellowCards: 3, goalsScored: 3, val: 30, price: 24 },
      "2025/26": { age: 34, league: "Premier League", caps: 80, cleanSheets: 14, yellowCards: 2, goalsScored: 2, val: 24, price: 20 }
    }
  },
  {
    id: "lcb_2",
    name: "Alessandro Bastoni",
    position: "LCB",
    nationality: "Italy",
    height: "1.90m",
    seasons: {
      "2016/17": { age: 17, league: "Serie A", caps: 0, cleanSheets: 1, yellowCards: 0, goalsScored: 0, val: 1, price: 0.5 },
      "2017/18": { age: 18, league: "Serie A", caps: 0, cleanSheets: 2, yellowCards: 1, goalsScored: 0, val: 5, price: 3 },
      "2018/19": { age: 19, league: "Serie A", caps: 0, cleanSheets: 7, yellowCards: 4, goalsScored: 1, val: 15, price: 10 },
      "2019/20": { age: 20, league: "Serie A", caps: 1, cleanSheets: 8, yellowCards: 6, goalsScored: 2, val: 35, price: 26 },
      "2020/21": { age: 21, league: "Serie A", caps: 5, cleanSheets: 14, yellowCards: 5, goalsScored: 0, val: 60, price: 50 },
      "2021/22": { age: 22, league: "Serie A", caps: 12, cleanSheets: 11, yellowCards: 4, goalsScored: 1, val: 60, price: 52 },
      "2022/23": { age: 23, league: "Serie A", caps: 17, cleanSheets: 12, yellowCards: 5, goalsScored: 0, val: 60, price: 54 },
      "2023/24": { age: 24, league: "Serie A", caps: 24, cleanSheets: 16, yellowCards: 3, goalsScored: 1, val: 70, price: 62 },
      "2024/25": { age: 25, league: "Serie A", caps: 32, cleanSheets: 15, yellowCards: 4, goalsScored: 1, val: 70, price: 64 },
      "2025/26": { age: 26, league: "Serie A", caps: 40, cleanSheets: 16, yellowCards: 3, goalsScored: 2, val: 70, price: 63 }
    }
  },
  {
    id: "lcb_3",
    name: "Josko Gvardiol",
    position: "LCB",
    nationality: "Croatia",
    height: "1.85m",
    seasons: {
      "2016/17": { age: 15, league: "Croatia League", caps: 0, cleanSheets: 2, yellowCards: 0, goalsScored: 0, val: 0.1, price: 0.05 },
      "2017/18": { age: 16, league: "Croatia League", caps: 0, cleanSheets: 3, yellowCards: 0, goalsScored: 0, val: 0.3, price: 0.1 },
      "2018/19": { age: 17, league: "Croatia League", caps: 0, cleanSheets: 5, yellowCards: 1, goalsScored: 0, val: 1, price: 0.5 },
      "2019/20": { age: 18, league: "Croatia League", caps: 0, cleanSheets: 9, yellowCards: 1, goalsScored: 1, val: 6, price: 4 },
      "2020/21": { age: 19, league: "Croatia League", caps: 3, cleanSheets: 12, yellowCards: 2, goalsScored: 2, val: 19, price: 14 },
      "2021/22": { age: 20, league: "Bundesliga", caps: 10, cleanSheets: 10, yellowCards: 4, goalsScored: 2, val: 35, price: 28 },
      "2022/23": { age: 21, league: "Bundesliga", caps: 21, cleanSheets: 9, yellowCards: 5, goalsScored: 1, val: 75, price: 60 },
      "2023/24": { age: 22, league: "Premier League", caps: 30, cleanSheets: 12, yellowCards: 3, goalsScored: 4, val: 75, price: 68 },
      "2024/25": { age: 23, league: "Premier League", caps: 42, cleanSheets: 13, yellowCards: 4, goalsScored: 5, val: 80, price: 72 },
      "2025/26": { age: 24, league: "Premier League", caps: 50, cleanSheets: 14, yellowCards: 3, goalsScored: 3, val: 75, price: 68 }
    }
  },
  {
    id: "lcb_4",
    name: "David Alaba",
    position: "LCB",
    nationality: "Austria",
    height: "1.80m",
    seasons: {
      "2016/17": { age: 24, league: "Bundesliga", caps: 54, cleanSheets: 14, yellowCards: 2, goalsScored: 4, val: 45, price: 38 },
      "2017/18": { age: 25, league: "Bundesliga", caps: 60, cleanSheets: 12, yellowCards: 1, goalsScored: 2, val: 50, price: 42 },
      "2018/19": { age: 26, league: "Bundesliga", caps: 68, cleanSheets: 13, yellowCards: 3, goalsScored: 3, val: 55, price: 48 },
      "2019/20": { age: 27, league: "Bundesliga", caps: 74, cleanSheets: 15, yellowCards: 2, goalsScored: 2, val: 65, price: 58 },
      "2020/21": { age: 28, league: "Bundesliga", caps: 81, cleanSheets: 11, yellowCards: 4, goalsScored: 2, val: 55, price: 48 },
      "2021/22": { age: 29, league: "La Liga", caps: 88, cleanSheets: 16, yellowCards: 3, goalsScored: 3, val: 55, price: 50 },
      "2022/23": { age: 30, league: "La Liga", caps: 95, cleanSheets: 12, yellowCards: 2, goalsScored: 2, val: 40, price: 35 },
      "2023/24": { age: 31, league: "La Liga", caps: 101, cleanSheets: 6, yellowCards: 1, goalsScored: 0, val: 20, price: 16 },
      "2024/25": { age: 32, league: "La Liga", caps: 105, cleanSheets: 8, yellowCards: 2, goalsScored: 1, val: 15, price: 12 },
      "2025/26": { age: 33, league: "La Liga", caps: 110, cleanSheets: 9, yellowCards: 1, goalsScored: 0, val: 12, price: 10 }
    }
  },
  {
    id: "lcb_5",
    name: "Gabriel Magalhaes",
    position: "LCB",
    nationality: "Brazil",
    height: "1.90m",
    seasons: {
      "2016/17": { age: 18, league: "Ligue 1", caps: 0, cleanSheets: 1, yellowCards: 0, goalsScored: 0, val: 0.5, price: 0.2 },
      "2017/18": { age: 19, league: "Croatia League", caps: 0, cleanSheets: 4, yellowCards: 2, goalsScored: 0, val: 1, price: 0.5 },
      "2018/19": { age: 20, league: "Ligue 1", caps: 0, cleanSheets: 5, yellowCards: 3, goalsScored: 1, val: 4, price: 2 },
      "2019/20": { age: 21, league: "Ligue 1", caps: 0, cleanSheets: 11, yellowCards: 5, goalsScored: 1, val: 20, price: 14 },
      "2020/21": { age: 22, league: "Premier League", caps: 0, cleanSheets: 7, yellowCards: 4, goalsScored: 3, val: 25, price: 20 },
      "2021/22": { age: 23, league: "Premier League", caps: 0, cleanSheets: 13, yellowCards: 6, goalsScored: 5, val: 38, price: 30 },
      "2022/23": { age: 24, league: "Premier League", caps: 0, cleanSheets: 14, yellowCards: 5, goalsScored: 3, val: 50, price: 42 },
      "2023/24": { age: 25, league: "Premier League", caps: 6, cleanSheets: 15, yellowCards: 4, goalsScored: 4, val: 70, price: 60 },
      "2024/25": { age: 26, league: "Premier League", caps: 12, cleanSheets: 16, yellowCards: 5, goalsScored: 4, val: 75, price: 65 },
      "2025/26": { age: 27, league: "Premier League", caps: 18, cleanSheets: 15, yellowCards: 4, goalsScored: 3, val: 70, price: 62 }
    }
  },
  {
    id: "lcb_6",
    name: "Lisandro Martinez",
    position: "LCB",
    nationality: "Argentina",
    height: "1.78m",
    seasons: {
      "2016/17": { age: 18, league: "Argentina League", caps: 0, cleanSheets: 3, yellowCards: 1, goalsScored: 0, val: 0.5, price: 0.2 },
      "2017/18": { age: 19, league: "Argentina League", caps: 0, cleanSheets: 8, yellowCards: 3, goalsScored: 1, val: 1.5, price: 0.8 },
      "2018/19": { age: 20, league: "Argentina League", caps: 1, cleanSheets: 10, yellowCards: 5, goalsScored: 2, val: 6, price: 4 },
      "2019/20": { age: 21, league: "Eredivisie", caps: 1, cleanSheets: 12, yellowCards: 4, goalsScored: 2, val: 20, price: 15 },
      "2020/21": { age: 22, league: "Eredivisie", caps: 2, cleanSheets: 11, yellowCards: 3, goalsScored: 3, val: 25, price: 20 },
      "2021/22": { age: 23, league: "Eredivisie", caps: 7, cleanSheets: 15, yellowCards: 5, goalsScored: 1, val: 32, price: 26 },
      "2022/23": { age: 24, league: "Premier League", caps: 15, cleanSheets: 11, yellowCards: 6, goalsScored: 1, val: 50, price: 44 },
      "2023/24": { age: 25, league: "Premier League", caps: 16, cleanSheets: 4, yellowCards: 3, goalsScored: 0, val: 45, price: 38 },
      "2024/25": { age: 26, league: "Premier League", caps: 23, cleanSheets: 10, yellowCards: 5, goalsScored: 1, val: 50, price: 42 },
      "2025/26": { age: 27, league: "Premier League", caps: 30, cleanSheets: 12, yellowCards: 4, goalsScored: 1, val: 45, price: 38 }
    }
  },

  // ==========================================
  // RIGHT CENTER-BACKS (RCB)
  // ==========================================
  {
    id: "rcb_1",
    name: "William Saliba",
    position: "RCB",
    nationality: "France",
    height: "1.92m",
    seasons: {
      "2016/17": { age: 15, league: "Ligue 1", caps: 0, cleanSheets: 1, yellowCards: 0, goalsScored: 0, val: 0.15, price: 0.075 },
      "2017/18": { age: 16, league: "Ligue 1", caps: 0, cleanSheets: 2, yellowCards: 0, goalsScored: 0, val: 0.5, price: 0.25 },
      "2018/19": { age: 17, league: "Ligue 1", caps: 0, cleanSheets: 5, yellowCards: 1, goalsScored: 0, val: 3, price: 1.5 },
      "2019/20": { age: 18, league: "Ligue 1", caps: 0, cleanSheets: 6, yellowCards: 1, goalsScored: 0, val: 22, price: 18 },
      "2020/21": { age: 19, league: "Ligue 1", caps: 0, cleanSheets: 8, yellowCards: 2, goalsScored: 1, val: 17, price: 14 },
      "2021/22": { age: 20, league: "Ligue 1", caps: 2, cleanSheets: 14, yellowCards: 4, goalsScored: 0, val: 30, price: 24 },
      "2022/23": { age: 21, league: "Premier League", caps: 8, cleanSheets: 11, yellowCards: 4, goalsScored: 2, val: 55, price: 46 },
      "2023/24": { age: 22, league: "Premier League", caps: 15, cleanSheets: 18, yellowCards: 4, goalsScored: 2, val: 75, price: 65 },
      "2024/25": { age: 23, league: "Premier League", caps: 23, cleanSheets: 16, yellowCards: 3, goalsScored: 2, val: 80, price: 72 },
      "2025/26": { age: 24, league: "Premier League", caps: 32, cleanSheets: 17, yellowCards: 2, goalsScored: 3, val: 80, price: 74 }
    }
  },
  {
    id: "rcb_2",
    name: "Ruben Dias",
    position: "RCB",
    nationality: "Portugal",
    height: "1.87m",
    seasons: {
      "2016/17": { age: 19, league: "Liga Portugal", caps: 0, cleanSheets: 3, yellowCards: 1, goalsScored: 0, val: 1, price: 0.5 },
      "2017/18": { age: 20, league: "Liga Portugal", caps: 1, cleanSheets: 11, yellowCards: 5, goalsScored: 3, val: 10, price: 6 },
      "2018/19": { age: 21, league: "Liga Portugal", caps: 10, cleanSheets: 14, yellowCards: 6, goalsScored: 3, val: 32, price: 24 },
      "2019/20": { age: 22, league: "Liga Portugal", caps: 19, cleanSheets: 15, yellowCards: 7, goalsScored: 2, val: 35, price: 28 },
      "2020/21": { age: 23, league: "Premier League", caps: 27, cleanSheets: 19, yellowCards: 4, goalsScored: 1, val: 75, price: 62 },
      "2021/22": { age: 24, league: "Premier League", caps: 37, cleanSheets: 17, yellowCards: 5, goalsScored: 2, val: 75, price: 66 },
      "2022/23": { age: 25, league: "Premier League", caps: 48, cleanSheets: 13, yellowCards: 3, goalsScored: 0, val: 80, price: 72 },
      "2023/24": { age: 26, league: "Premier League", caps: 56, cleanSheets: 11, yellowCards: 4, goalsScored: 0, val: 80, price: 70 },
      "2024/25": { age: 27, league: "Premier League", caps: 65, cleanSheets: 12, yellowCards: 4, goalsScored: 1, val: 80, price: 72 },
      "2025/26": { age: 28, league: "Premier League", caps: 72, cleanSheets: 13, yellowCards: 3, goalsScored: 1, val: 75, price: 68 }
    }
  },
  {
    id: "rcb_3",
    name: "Ronald Araujo",
    position: "RCB",
    nationality: "Uruguay",
    height: "1.88m",
    seasons: {
      "2016/17": { age: 17, league: "Uruguay League", caps: 0, cleanSheets: 2, yellowCards: 1, goalsScored: 0, val: 0.1, price: 0.05 },
      "2017/18": { age: 18, league: "Uruguay League", caps: 0, cleanSheets: 6, yellowCards: 2, goalsScored: 0, val: 0.5, price: 0.2 },
      "2018/19": { age: 19, league: "La Liga", caps: 0, cleanSheets: 4, yellowCards: 2, goalsScored: 0, val: 2, price: 1 },
      "2019/20": { age: 20, league: "La Liga", caps: 0, cleanSheets: 3, yellowCards: 1, goalsScored: 0, val: 10, price: 6 },
      "2020/21": { age: 21, league: "La Liga", caps: 5, cleanSheets: 8, yellowCards: 5, goalsScored: 2, val: 25, price: 18 },
      "2021/22": { age: 22, league: "La Liga", caps: 11, cleanSheets: 12, yellowCards: 6, goalsScored: 4, val: 50, price: 40 },
      "2022/23": { age: 23, league: "La Liga", caps: 12, cleanSheets: 15, yellowCards: 4, goalsScored: 1, val: 70, price: 58 },
      "2023/24": { age: 24, league: "La Liga", caps: 16, cleanSheets: 13, yellowCards: 6, goalsScored: 1, val: 70, price: 60 },
      "2024/25": { age: 25, league: "La Liga", caps: 20, cleanSheets: 9, yellowCards: 4, goalsScored: 1, val: 70, price: 58 },
      "2025/26": { age: 26, league: "La Liga", caps: 25, cleanSheets: 12, yellowCards: 5, goalsScored: 2, val: 65, price: 55 }
    }
  },
  {
    id: "rcb_4",
    name: "Marquinhos",
    position: "RCB",
    nationality: "Brazil",
    height: "1.83m",
    seasons: {
      "2016/17": { age: 22, league: "Ligue 1", caps: 17, cleanSheets: 16, yellowCards: 1, goalsScored: 3, val: 35, price: 28 },
      "2017/18": { age: 23, league: "Ligue 1", caps: 26, cleanSheets: 17, yellowCards: 2, goalsScored: 0, val: 55, price: 48 },
      "2018/19": { age: 24, league: "Ligue 1", caps: 42, cleanSheets: 14, yellowCards: 3, goalsScored: 3, val: 65, price: 58 },
      "2019/20": { age: 25, league: "Ligue 1", caps: 47, cleanSheets: 13, yellowCards: 2, goalsScored: 3, val: 52, price: 46 },
      "2020/21": { age: 26, league: "Ligue 1", caps: 55, cleanSheets: 16, yellowCards: 3, goalsScored: 3, val: 75, price: 66 },
      "2021/22": { age: 27, league: "Ligue 1", caps: 64, cleanSheets: 14, yellowCards: 2, goalsScored: 5, val: 75, price: 68 },
      "2022/23": { age: 28, league: "Ligue 1", caps: 76, cleanSheets: 13, yellowCards: 3, goalsScored: 2, val: 65, price: 56 },
      "2023/24": { age: 29, league: "Ligue 1", caps: 84, cleanSheets: 11, yellowCards: 2, goalsScored: 0, val: 50, price: 42 },
      "2024/25": { age: 30, league: "Ligue 1", caps: 90, cleanSheets: 12, yellowCards: 3, goalsScored: 1, val: 50, price: 44 },
      "2025/26": { age: 31, league: "Ligue 1", caps: 95, cleanSheets: 13, yellowCards: 2, goalsScored: 1, val: 45, price: 38 }
    }
  },
  {
    id: "rcb_5",
    name: "Christian Romero",
    position: "RCB",
    nationality: "Argentina",
    height: "1.85m",
    seasons: {
      "2016/17": { age: 18, league: "Argentina League", caps: 0, cleanSheets: 2, yellowCards: 3, goalsScored: 0, val: 0.5, price: 0.2 },
      "2017/18": { age: 19, league: "Argentina League", caps: 0, cleanSheets: 5, yellowCards: 4, goalsScored: 0, val: 1.5, price: 0.8 },
      "2018/19": { age: 20, league: "Serie A", caps: 0, cleanSheets: 8, yellowCards: 10, goalsScored: 2, val: 12, price: 8 },
      "2019/20": { age: 21, league: "Serie A", caps: 0, cleanSheets: 9, yellowCards: 13, goalsScored: 1, val: 15, price: 10 },
      "2020/21": { age: 22, league: "Serie A", caps: 5, cleanSheets: 11, yellowCards: 11, goalsScored: 2, val: 35, price: 26 },
      "2021/22": { age: 23, league: "Premier League", caps: 11, cleanSheets: 9, yellowCards: 8, goalsScored: 1, val: 48, price: 38 },
      "2022/23": { age: 24, league: "Premier League", caps: 22, cleanSheets: 10, yellowCards: 9, goalsScored: 0, val: 60, price: 50 },
      "2023/24": { age: 25, league: "Premier League", caps: 31, cleanSheets: 7, yellowCards: 7, goalsScored: 5, val: 65, price: 56 },
      "2024/25": { age: 26, league: "Premier League", caps: 38, cleanSheets: 9, yellowCards: 8, goalsScored: 3, val: 65, price: 58 },
      "2025/26": { age: 27, league: "Premier League", caps: 45, cleanSheets: 11, yellowCards: 6, goalsScored: 2, val: 60, price: 52 }
    }
  },
  {
    id: "rcb_6",
    name: "Jules Kounde",
    position: "RCB",
    nationality: "France",
    height: "1.80m",
    seasons: {
      "2016/17": { age: 17, league: "Ligue 1", caps: 0, cleanSheets: 2, yellowCards: 1, goalsScored: 0, val: 0.3, price: 0.15 },
      "2017/18": { age: 18, league: "Ligue 1", caps: 0, cleanSheets: 7, yellowCards: 3, goalsScored: 2, val: 5, price: 3 },
      "2018/19": { age: 19, league: "Ligue 1", caps: 0, cleanSheets: 11, yellowCards: 4, goalsScored: 0, val: 15, price: 10 },
      "2019/20": { age: 20, league: "La Liga", caps: 0, cleanSheets: 14, yellowCards: 5, goalsScored: 2, val: 30, price: 24 },
      "2020/21": { age: 21, league: "La Liga", caps: 2, cleanSheets: 15, yellowCards: 4, goalsScored: 2, val: 60, price: 48 },
      "2021/22": { age: 22, league: "La Liga", caps: 9, cleanSheets: 17, yellowCards: 3, goalsScored: 2, val: 60, price: 52 },
      "2022/23": { age: 23, league: "La Liga", caps: 18, cleanSheets: 18, yellowCards: 4, goalsScored: 1, val: 60, price: 54 },
      "2023/24": { age: 24, league: "La Liga", caps: 26, cleanSheets: 13, yellowCards: 3, goalsScored: 2, val: 50, price: 42 },
      "2024/25": { age: 25, league: "La Liga", caps: 34, cleanSheets: 15, yellowCards: 4, goalsScored: 2, val: 50, price: 44 },
      "2025/26": { age: 26, league: "La Liga", caps: 42, cleanSheets: 16, yellowCards: 3, goalsScored: 2, val: 45, price: 38 }
    }
  },

  // ==========================================
  // DEFENSIVE MIDFIELDERS (DM)
  // ==========================================
  {
    id: "dm_1",
    name: "Rodri",
    position: "DM",
    nationality: "Spain",
    height: "1.90m",
    seasons: {
      "2016/17": { age: 20, league: "La Liga", caps: 0, yellowCards: 5, assists: 1, leagueGA: 2, val: 2.5, price: 1.2 },
      "2017/18": { age: 21, league: "La Liga", caps: 1, yellowCards: 8, assists: 3, leagueGA: 4, val: 15, price: 10 },
      "2018/19": { age: 22, league: "La Liga", caps: 6, yellowCards: 10, assists: 1, leagueGA: 4, val: 50, price: 40 },
      "2019/20": { age: 23, league: "Premier League", caps: 11, yellowCards: 8, assists: 2, leagueGA: 5, val: 64, price: 55 },
      "2020/21": { age: 24, league: "Premier League", caps: 20, yellowCards: 6, assists: 2, leagueGA: 4, val: 70, price: 60 },
      "2021/22": { age: 25, league: "Premier League", caps: 33, yellowCards: 7, assists: 4, leagueGA: 11, val: 80, price: 72 },
      "2022/23": { age: 26, league: "Premier League", caps: 43, yellowCards: 5, assists: 6, leagueGA: 10, val: 90, price: 80 },
      "2023/24": { age: 27, league: "Premier League", caps: 56, yellowCards: 8, assists: 9, leagueGA: 17, val: 120, price: 100 },
      "2024/25": { age: 28, league: "Premier League", caps: 64, yellowCards: 2, assists: 1, leagueGA: 3, val: 130, price: 110 },
      "2025/26": { age: 29, league: "Premier League", caps: 70, yellowCards: 4, assists: 5, leagueGA: 9, val: 130, price: 115 }
    }
  },
  {
    id: "dm_2",
    name: "Declan Rice",
    position: "DM",
    nationality: "England",
    height: "1.85m",
    seasons: {
      "2016/17": { age: 17, league: "Premier League", caps: 0, yellowCards: 0, assists: 0, leagueGA: 0, val: 0.1, price: 0.05 },
      "2017/18": { age: 18, league: "Premier League", caps: 0, yellowCards: 3, assists: 0, leagueGA: 0, val: 3, price: 1.5 },
      "2018/19": { age: 19, league: "Premier League", caps: 3, yellowCards: 4, assists: 1, leagueGA: 3, val: 35, price: 25 },
      "2019/20": { age: 20, league: "Premier League", caps: 7, yellowCards: 6, assists: 3, leagueGA: 4, val: 45, price: 38 },
      "2020/21": { age: 21, league: "Premier League", caps: 15, yellowCards: 5, assists: 1, leagueGA: 3, val: 65, price: 54 },
      "2021/22": { age: 22, league: "Premier League", caps: 24, yellowCards: 8, assists: 4, leagueGA: 5, val: 75, price: 64 },
      "2022/23": { age: 23, league: "Premier League", caps: 43, yellowCards: 5, assists: 2, leagueGA: 6, val: 90, price: 78 },
      "2023/24": { age: 24, league: "Premier League", caps: 52, yellowCards: 5, assists: 8, leagueGA: 15, val: 120, price: 105 },
      "2024/25": { age: 25, league: "Premier League", caps: 60, yellowCards: 6, assists: 7, leagueGA: 14, val: 120, price: 108 },
      "2025/26": { age: 26, league: "Premier League", caps: 68, yellowCards: 5, assists: 6, leagueGA: 12, val: 120, price: 110 }
    }
  },
  {
    id: "dm_3",
    name: "Casemiro",
    position: "DM",
    nationality: "Brazil",
    height: "1.85m",
    seasons: {
      "2016/17": { age: 24, league: "La Liga", caps: 14, yellowCards: 9, assists: 0, leagueGA: 4, val: 30, price: 24 },
      "2017/18": { age: 25, league: "La Liga", caps: 22, yellowCards: 8, assists: 3, leagueGA: 8, val: 60, price: 50 },
      "2018/19": { age: 26, league: "La Liga", caps: 36, yellowCards: 7, assists: 0, leagueGA: 3, val: 80, price: 70 },
      "2019/20": { age: 27, league: "La Liga", caps: 46, yellowCards: 11, assists: 3, leagueGA: 6, val: 80, price: 72 },
      "2020/21": { age: 28, league: "La Liga", caps: 54, yellowCards: 13, assists: 4, leagueGA: 10, val: 70, price: 62 },
      "2021/22": { age: 29, league: "La Liga", caps: 63, yellowCards: 11, assists: 3, leagueGA: 4, val: 40, price: 34 },
      "2022/23": { age: 30, league: "Premier League", caps: 71, yellowCards: 7, assists: 3, leagueGA: 7, val: 40, price: 36 },
      "2023/24": { age: 31, league: "Premier League", caps: 75, yellowCards: 7, assists: 2, leagueGA: 3, val: 20, price: 16 },
      "2024/25": { age: 32, league: "Premier League", caps: 75, yellowCards: 8, assists: 2, leagueGA: 4, val: 15, price: 12 },
      "2025/26": { age: 33, league: "Saudi Pro League", caps: 75, yellowCards: 6, assists: 1, leagueGA: 2, val: 12, price: 10 }
    }
  },
  {
    id: "dm_4",
    name: "N'Golo Kante",
    position: "DM",
    nationality: "France",
    height: "1.68m",
    seasons: {
      "2016/17": { age: 25, league: "Premier League", caps: 13, yellowCards: 9, assists: 1, leagueGA: 2, val: 50, price: 42 },
      "2017/18": { age: 26, league: "Premier League", caps: 28, yellowCards: 3, assists: 1, leagueGA: 2, val: 80, price: 68 },
      "2018/19": { age: 27, league: "Premier League", caps: 38, yellowCards: 3, assists: 4, leagueGA: 8, val: 100, price: 85 },
      "2019/20": { age: 28, league: "Premier League", caps: 44, yellowCards: 4, assists: 0, leagueGA: 3, val: 80, price: 70 },
      "2020/21": { age: 29, league: "Premier League", caps: 52, yellowCards: 7, assists: 2, leagueGA: 2, val: 55, price: 48 },
      "2021/22": { age: 30, league: "Premier League", caps: 53, yellowCards: 2, assists: 4, leagueGA: 6, val: 40, price: 32 },
      "2022/23": { age: 31, league: "Premier League", caps: 53, yellowCards: 1, assists: 1, leagueGA: 1, val: 15, price: 12 },
      "2023/24": { age: 32, league: "Saudi Pro League", caps: 55, yellowCards: 4, assists: 5, leagueGA: 7, val: 12, price: 9 },
      "2024/25": { age: 33, league: "Saudi Pro League", caps: 64, yellowCards: 5, assists: 3, leagueGA: 4, val: 10, price: 8 },
      "2025/26": { age: 34, league: "Saudi Pro League", caps: 68, yellowCards: 3, assists: 2, leagueGA: 3, val: 8, price: 6 }
    }
  },
  {
    id: "dm_5",
    name: "Joshua Kimmich",
    position: "DM",
    nationality: "Germany",
    height: "1.77m",
    seasons: {
      "2016/17": { age: 21, league: "Bundesliga", caps: 13, yellowCards: 3, assists: 1, leagueGA: 7, val: 25, price: 20 },
      "2017/18": { age: 22, league: "Bundesliga", caps: 29, yellowCards: 4, assists: 13, leagueGA: 14, val: 55, price: 46 },
      "2018/19": { age: 23, league: "Bundesliga", caps: 42, yellowCards: 4, assists: 13, leagueGA: 15, val: 70, price: 60 },
      "2019/20": { age: 24, league: "Bundesliga", caps: 48, yellowCards: 6, assists: 7, leagueGA: 10, val: 75, price: 65 },
      "2020/21": { age: 25, league: "Bundesliga", caps: 54, yellowCards: 4, assists: 10, leagueGA: 14, val: 90, price: 78 },
      "2021/22": { age: 26, league: "Bundesliga", caps: 68, yellowCards: 4, assists: 11, leagueGA: 14, val: 80, price: 70 },
      "2022/23": { age: 27, league: "Bundesliga", caps: 76, yellowCards: 6, assists: 6, leagueGA: 11, val: 75, price: 66 },
      "2023/24": { age: 28, league: "Bundesliga", caps: 84, yellowCards: 4, assists: 6, leagueGA: 7, val: 50, price: 44 },
      "2024/25": { age: 29, league: "Bundesliga", caps: 95, yellowCards: 5, assists: 8, leagueGA: 8, val: 50, price: 45 },
      "2025/26": { age: 30, league: "Bundesliga", caps: 102, yellowCards: 3, assists: 7, leagueGA: 9, val: 50, price: 44 }
    }
  },
  {
    id: "dm_6",
    name: "Aurelien Tchouameni",
    position: "DM",
    nationality: "France",
    height: "1.88m",
    seasons: {
      "2016/17": { age: 16, league: "Ligue 1", caps: 0, yellowCards: 1, assists: 0, leagueGA: 0, val: 0.2, price: 0.1 },
      "2017/18": { age: 17, league: "Ligue 1", caps: 0, yellowCards: 2, assists: 0, leagueGA: 0, val: 0.8, price: 0.4 },
      "2018/19": { age: 18, league: "Ligue 1", caps: 0, yellowCards: 3, assists: 0, leagueGA: 0, val: 5, price: 3 },
      "2019/20": { age: 19, league: "Ligue 1", caps: 0, yellowCards: 4, assists: 1, leagueGA: 1, val: 9, price: 6 },
      "2020/21": { age: 20, league: "Ligue 1", caps: 0, yellowCards: 8, assists: 4, leagueGA: 6, val: 30, price: 22 },
      "2021/22": { age: 21, league: "Ligue 1", caps: 8, yellowCards: 9, assists: 2, leagueGA: 5, val: 60, price: 48 },
      "2022/23": { age: 22, league: "La Liga", caps: 19, yellowCards: 5, assists: 4, leagueGA: 4, val: 85, price: 72 },
      "2023/24": { age: 23, league: "La Liga", caps: 27, yellowCards: 6, assists: 1, leagueGA: 4, val: 90, price: 78 },
      "2024/25": { age: 24, league: "La Liga", caps: 36, yellowCards: 4, assists: 2, leagueGA: 3, val: 90, price: 80 },
      "2025/26": { age: 25, league: "La Liga", caps: 44, yellowCards: 5, assists: 2, leagueGA: 3, val: 90, price: 78 }
    }
  },

  // ==========================================
  // ATTACKING MIDFIELDERS (AM)
  // ==========================================
  {
    id: "am_1",
    name: "Kevin De Bruyne",
    position: "AM",
    nationality: "Belgium",
    height: "1.81m",
    seasons: {
      "2016/17": { age: 25, league: "Premier League", caps: 45, leagueAssists: 18, uclAssists: 2, totalGoals: 7, val: 65, price: 55 },
      "2017/18": { age: 26, league: "Premier League", caps: 58, leagueAssists: 16, uclAssists: 4, totalGoals: 12, val: 150, price: 120 },
      "2018/19": { age: 27, league: "Premier League", caps: 68, leagueAssists: 2, uclAssists: 2, totalGoals: 6, val: 130, price: 110 },
      "2019/20": { age: 28, league: "Premier League", caps: 74, leagueAssists: 20, uclAssists: 2, totalGoals: 16, val: 120, price: 105 },
      "2020/21": { age: 29, league: "Premier League", caps: 80, leagueAssists: 12, uclAssists: 4, totalGoals: 10, val: 100, price: 88 },
      "2021/22": { age: 30, league: "Premier League", caps: 91, leagueAssists: 8, uclAssists: 4, totalGoals: 19, val: 85, price: 74 },
      "2022/23": { age: 31, league: "Premier League", caps: 99, leagueAssists: 16, uclAssists: 6, totalGoals: 10, val: 70, price: 60 },
      "2023/24": { age: 32, league: "Premier League", caps: 105, leagueAssists: 10, uclAssists: 1, totalGoals: 6, val: 50, price: 42 },
      "2024/25": { age: 33, league: "Premier League", caps: 112, leagueAssists: 9, uclAssists: 2, totalGoals: 5, val: 50, price: 44 },
      "2025/26": { age: 34, league: "Premier League", caps: 118, leagueAssists: 8, uclAssists: 1, totalGoals: 4, val: 40, price: 35 }
    }
  },
  {
    id: "am_2",
    name: "Martin Ødegaard",
    position: "AM",
    nationality: "Norway",
    height: "1.78m",
    seasons: {
      "2016/17": { age: 17, league: "Eredivisie", caps: 9, leagueAssists: 3, uclAssists: 0, totalGoals: 2, val: 4, price: 2.5 },
      "2017/18": { age: 18, league: "Eredivisie", caps: 12, leagueAssists: 1, uclAssists: 0, totalGoals: 2, val: 8, price: 5 },
      "2018/19": { age: 19, league: "Eredivisie", caps: 18, leagueAssists: 10, uclAssists: 0, totalGoals: 11, val: 15, price: 10 },
      "2019/20": { age: 20, league: "La Liga", caps: 25, leagueAssists: 6, uclAssists: 0, totalGoals: 7, val: 45, price: 34 },
      "2020/21": { age: 21, league: "Premier League", caps: 30, leagueAssists: 2, uclAssists: 0, totalGoals: 2, val: 40, price: 32 },
      "2021/22": { age: 22, league: "Premier League", caps: 37, leagueAssists: 4, uclAssists: 0, totalGoals: 7, val: 45, price: 38 },
      "2022/23": { age: 23, league: "Premier League", caps: 47, leagueAssists: 7, uclAssists: 0, totalGoals: 15, val: 80, price: 68 },
      "2023/24": { age: 24, league: "Premier League", caps: 59, leagueAssists: 10, uclAssists: 2, totalGoals: 11, val: 95, price: 82 },
      "2024/25": { age: 25, league: "Premier League", caps: 68, leagueAssists: 9, uclAssists: 3, totalGoals: 10, val: 110, price: 95 },
      "2025/26": { age: 26, league: "Premier League", caps: 75, leagueAssists: 11, uclAssists: 2, totalGoals: 12, val: 110, price: 98 }
    }
  },
  {
    id: "am_3",
    name: "Jude Bellingham",
    position: "AM",
    nationality: "England",
    height: "1.86m",
    seasons: {
      "2016/17": { age: 13, league: "Championship Academy", caps: 0, leagueAssists: 0, uclAssists: 0, totalGoals: 0, val: 0.1, price: 0.05 },
      "2017/18": { age: 14, league: "Championship Academy", caps: 0, leagueAssists: 0, uclAssists: 0, totalGoals: 0, val: 0.3, price: 0.1 },
      "2018/19": { age: 15, league: "Championship Academy", caps: 0, leagueAssists: 0, uclAssists: 0, totalGoals: 0, val: 1, price: 0.5 },
      "2019/20": { age: 16, league: "Championship", caps: 0, leagueAssists: 2, uclAssists: 0, totalGoals: 4, val: 12, price: 8 },
      "2020/21": { age: 17, league: "Bundesliga", caps: 3, leagueAssists: 3, uclAssists: 1, totalGoals: 4, val: 27, price: 20 },
      "2021/22": { age: 18, league: "Bundesliga", caps: 15, leagueAssists: 8, uclAssists: 3, totalGoals: 6, val: 75, price: 60 },
      "2022/23": { age: 19, league: "Bundesliga", caps: 24, leagueAssists: 4, uclAssists: 1, totalGoals: 14, val: 120, price: 95 },
      "2023/24": { age: 20, league: "La Liga", caps: 36, leagueAssists: 6, uclAssists: 5, totalGoals: 23, val: 180, price: 150 },
      "2024/25": { age: 21, league: "La Liga", caps: 44, leagueAssists: 11, uclAssists: 3, totalGoals: 12, val: 180, price: 160 },
      "2025/26": { age: 22, league: "La Liga", caps: 52, leagueAssists: 10, uclAssists: 4, totalGoals: 15, val: 180, price: 162 }
    }
  },
  {
    id: "am_4",
    name: "Bruno Fernandes",
    position: "AM",
    nationality: "Portugal",
    height: "1.79m",
    seasons: {
      "2016/17": { age: 21, league: "Serie A", caps: 0, leagueAssists: 2, uclAssists: 0, totalGoals: 5, val: 8, price: 5 },
      "2017/18": { age: 22, league: "Liga Portugal", caps: 4, leagueAssists: 8, uclAssists: 1, totalGoals: 16, val: 15, price: 10 },
      "2018/19": { age: 23, league: "Liga Portugal", caps: 11, leagueAssists: 13, uclAssists: 0, totalGoals: 32, val: 55, price: 42 },
      "2019/20": { age: 24, league: "Premier League", caps: 19, leagueAssists: 7, uclAssists: 0, totalGoals: 20, val: 70, price: 58 },
      "2020/21": { age: 25, league: "Premier League", caps: 29, leagueAssists: 12, uclAssists: 1, totalGoals: 28, val: 90, price: 78 },
      "2021/22": { age: 26, league: "Premier League", caps: 40, leagueAssists: 6, uclAssists: 7, totalGoals: 10, val: 85, price: 72 },
      "2022/23": { age: 27, league: "Premier League", caps: 48, leagueAssists: 8, uclAssists: 2, totalGoals: 14, val: 75, price: 64 },
      "2023/24": { age: 28, league: "Premier League", caps: 57, leagueAssists: 8, uclAssists: 2, totalGoals: 15, val: 70, price: 60 },
      "2024/25": { age: 29, league: "Premier League", caps: 67, leagueAssists: 8, uclAssists: 2, totalGoals: 15, val: 65, price: 56 },
      "2025/26": { age: 30, league: "Premier League", caps: 75, leagueAssists: 7, uclAssists: 1, totalGoals: 12, val: 65, price: 55 }
    }
  },
  {
    id: "am_5",
    name: "Jamal Musiala",
    position: "AM",
    nationality: "Germany",
    height: "1.84m",
    seasons: {
      "2016/17": { age: 13, league: "Premier League Academy", caps: 0, leagueAssists: 0, uclAssists: 0, totalGoals: 0, val: 0.1, price: 0.05 },
      "2017/18": { age: 14, league: "Premier League Academy", caps: 0, leagueAssists: 0, uclAssists: 0, totalGoals: 0, val: 0.3, price: 0.1 },
      "2018/19": { age: 15, league: "Premier League Academy", caps: 0, leagueAssists: 0, uclAssists: 0, totalGoals: 0, val: 0.8, price: 0.3 },
      "2019/20": { age: 16, league: "Bundesliga", caps: 0, leagueAssists: 0, uclAssists: 0, totalGoals: 1, val: 2, price: 1 },
      "2020/21": { age: 17, league: "Bundesliga", caps: 3, leagueAssists: 1, uclAssists: 0, totalGoals: 7, val: 24, price: 16 },
      "2021/22": { age: 18, league: "Bundesliga", caps: 15, leagueAssists: 5, uclAssists: 0, totalGoals: 8, val: 65, price: 50 },
      "2022/23": { age: 19, league: "Bundesliga", caps: 23, leagueAssists: 10, uclAssists: 2, totalGoals: 16, val: 110, price: 88 },
      "2023/24": { age: 20, league: "Bundesliga", caps: 34, leagueAssists: 6, uclAssists: 2, totalGoals: 12, val: 120, price: 105 },
      "2024/25": { age: 21, league: "Bundesliga", caps: 43, leagueAssists: 8, uclAssists: 4, totalGoals: 14, val: 130, price: 112 },
      "2025/26": { age: 22, league: "Bundesliga", caps: 50, leagueAssists: 10, uclAssists: 4, totalGoals: 18, val: 130, price: 115 }
    }
  },
  {
    id: "am_6",
    name: "Florian Wirtz",
    position: "AM",
    nationality: "Germany",
    height: "1.76m",
    seasons: {
      "2016/17": { age: 13, league: "Bundesliga Academy", caps: 0, leagueAssists: 0, uclAssists: 0, totalGoals: 0, val: 0.1, price: 0.05 },
      "2017/18": { age: 14, league: "Bundesliga Academy", caps: 0, leagueAssists: 0, uclAssists: 0, totalGoals: 0, val: 0.3, price: 0.1 },
      "2018/19": { age: 15, league: "Bundesliga Academy", caps: 0, leagueAssists: 0, uclAssists: 0, totalGoals: 0, val: 0.8, price: 0.3 },
      "2019/20": { age: 16, league: "Bundesliga", caps: 0, leagueAssists: 0, uclAssists: 0, totalGoals: 1, val: 4, price: 2 },
      "2020/21": { age: 17, league: "Bundesliga", caps: 3, leagueAssists: 6, uclAssists: 0, totalGoals: 8, val: 20, price: 14 },
      "2021/22": { age: 18, league: "Bundesliga", caps: 4, leagueAssists: 10, uclAssists: 0, totalGoals: 10, val: 70, price: 54 },
      "2022/23": { age: 19, league: "Bundesliga", caps: 6, leagueAssists: 6, uclAssists: 0, totalGoals: 4, val: 85, price: 68 },
      "2023/24": { age: 20, league: "Bundesliga", caps: 16, leagueAssists: 11, uclAssists: 4, totalGoals: 18, val: 130, price: 105 },
      "2024/25": { age: 21, league: "Bundesliga", caps: 25, leagueAssists: 15, uclAssists: 4, totalGoals: 18, val: 130, price: 115 },
      "2025/26": { age: 22, league: "Bundesliga", caps: 34, leagueAssists: 14, uclAssists: 3, totalGoals: 16, val: 130, price: 112 }
    }
  },

  // ==========================================
  // WING FORWARDS (WF)
  // ==========================================
  {
    id: "wf_1",
    name: "Mohamed Salah",
    position: "WF",
    nationality: "Egypt",
    height: "1.75m",
    seasons: {
      "2016/17": { age: 24, league: "Serie A", leagueGA: 26, uclGA: 3, val: 40, price: 30 },
      "2017/18": { age: 25, league: "Premier League", leagueGA: 42, uclGA: 15, val: 150, price: 110 },
      "2018/19": { age: 26, league: "Premier League", leagueGA: 30, uclGA: 7, val: 150, price: 135 },
      "2019/20": { age: 27, league: "Premier League", leagueGA: 29, uclGA: 6, val: 120, price: 110 },
      "2020/21": { age: 28, league: "Premier League", leagueGA: 27, uclGA: 7, val: 100, price: 88 },
      "2021/22": { age: 29, league: "Premier League", leagueGA: 36, uclGA: 10, val: 90, price: 80 },
      "2022/23": { age: 30, league: "Premier League", leagueGA: 31, uclGA: 10, val: 65, price: 55 },
      "2023/24": { age: 31, league: "Premier League", leagueGA: 28, uclGA: 5, val: 55, price: 46 },
      "2024/25": { age: 32, league: "Premier League", leagueGA: 28, uclGA: 6, val: 55, price: 48 },
      "2025/26": { age: 33, league: "Premier League", leagueGA: 26, uclGA: 5, val: 45, price: 38 }
    }
  },
  {
    id: "wf_2",
    name: "Vinicius Junior",
    position: "WF",
    nationality: "Brazil",
    height: "1.76m",
    seasons: {
      "2016/17": { age: 16, league: "Serie A (BR)", leagueGA: 1, uclGA: 0, val: 10, price: 5 },
      "2017/18": { age: 17, league: "Serie A (BR)", leagueGA: 8, uclGA: 0, val: 35, price: 20 },
      "2018/19": { age: 18, league: "La Liga", leagueGA: 2, uclGA: 2, val: 70, price: 45 },
      "2019/20": { age: 19, league: "La Liga", leagueGA: 4, uclGA: 2, val: 50, price: 42 },
      "2020/21": { age: 20, league: "La Liga", leagueGA: 6, uclGA: 4, val: 40, price: 32 },
      "2021/22": { age: 21, league: "La Liga", leagueGA: 27, uclGA: 10, val: 100, price: 82 },
      "2022/23": { age: 22, league: "La Liga", leagueGA: 19, uclGA: 12, val: 150, price: 120 },
      "2023/24": { age: 23, league: "La Liga", leagueGA: 20, uclGA: 11, val: 180, price: 150 },
      "2024/25": { age: 24, league: "La Liga", leagueGA: 26, uclGA: 9, val: 200, price: 170 },
      "2025/26": { age: 25, league: "La Liga", leagueGA: 28, uclGA: 10, val: 200, price: 180 }
    }
  },
  {
    id: "wf_3",
    name: "Kylian Mbappe",
    position: "WF",
    nationality: "France",
    height: "1.78m",
    seasons: {
      "2016/17": { age: 17, league: "Ligue 1", leagueGA: 23, uclGA: 6, val: 30, price: 15 },
      "2017/18": { age: 18, league: "Ligue 1", leagueGA: 21, uclGA: 7, val: 120, price: 90 },
      "2018/19": { age: 19, league: "Ligue 1", leagueGA: 40, uclGA: 9, val: 200, price: 160 },
      "2019/20": { age: 20, league: "Ligue 1", leagueGA: 23, uclGA: 10, val: 180, price: 155 },
      "2020/21": { age: 21, league: "Ligue 1", leagueGA: 34, uclGA: 11, val: 160, price: 140 },
      "2021/22": { age: 22, league: "Ligue 1", leagueGA: 46, uclGA: 10, val: 160, price: 145 },
      "2022/23": { age: 23, league: "Ligue 1", leagueGA: 34, uclGA: 10, val: 180, price: 155 },
      "2023/24": { age: 24, league: "Ligue 1", leagueGA: 34, uclGA: 10, val: 180, price: 160 },
      "2024/25": { age: 25, league: "La Liga", leagueGA: 21, uclGA: 6, val: 180, price: 165 },
      "2025/26": { age: 26, league: "La Liga", leagueGA: 25, uclGA: 8, val: 180, price: 162 }
    }
  },
  {
    id: "wf_4",
    name: "Bukayo Saka",
    position: "WF",
    nationality: "England",
    height: "1.78m",
    seasons: {
      "2016/17": { age: 15, league: "Premier League Academy", leagueGA: 1, uclGA: 0, val: 0.1, price: 0.05 },
      "2017/18": { age: 16, league: "Premier League Academy", leagueGA: 3, uclGA: 0, val: 0.3, price: 0.1 },
      "2018/19": { age: 17, league: "Premier League", leagueGA: 0, uclGA: 0, val: 2, price: 1 },
      "2019/20": { age: 18, league: "Premier League", leagueGA: 6, uclGA: 0, val: 22, price: 14 },
      "2020/21": { age: 19, league: "Premier League", leagueGA: 8, uclGA: 0, val: 65, price: 46 },
      "2021/22": { age: 20, league: "Premier League", leagueGA: 18, uclGA: 0, val: 65, price: 54 },
      "2022/23": { age: 21, league: "Premier League", leagueGA: 25, uclGA: 0, val: 110, price: 90 },
      "2023/24": { age: 22, league: "Premier League", caps: 32, leagueGA: 25, uclGA: 8, val: 140, price: 118 },
      "2024/25": { age: 23, league: "Premier League", caps: 40, leagueGA: 28, uclGA: 9, val: 140, price: 122 },
      "2025/26": { age: 24, league: "Premier League", caps: 48, leagueGA: 26, uclGA: 8, val: 140, price: 120 }
    }
  },
  {
    id: "wf_5",
    name: "Son Heung-min",
    position: "WF",
    nationality: "South Korea",
    height: "1.83m",
    seasons: {
      "2016/17": { age: 24, league: "Premier League", leagueGA: 20, uclGA: 1, val: 25, price: 20 },
      "2017/18": { age: 25, league: "Premier League", leagueGA: 18, uclGA: 4, val: 50, price: 40 },
      "2018/19": { age: 26, league: "Premier League", leagueGA: 18, uclGA: 5, val: 80, price: 68 },
      "2019/20": { age: 27, league: "Premier League", leagueGA: 21, uclGA: 7, val: 75, price: 62 },
      "2020/21": { age: 28, league: "Premier League", leagueGA: 27, uclGA: 4, val: 90, price: 80 },
      "2021/22": { age: 29, league: "Premier League", leagueGA: 30, uclGA: 0, val: 75, price: 65 },
      "2022/23": { age: 30, league: "Premier League", leagueGA: 16, uclGA: 2, val: 50, price: 42 },
      "2023/24": { age: 31, league: "Premier League", leagueGA: 27, uclGA: 0, val: 45, price: 38 },
      "2024/25": { age: 32, league: "Premier League", leagueGA: 22, uclGA: 2, val: 45, price: 38 },
      "2025/26": { age: 33, league: "Premier League", leagueGA: 18, uclGA: 1, val: 35, price: 30 }
    }
  },
  {
    id: "wf_6",
    name: "Rafael Leao",
    position: "WF",
    nationality: "Portugal",
    height: "1.88m",
    seasons: {
      "2016/17": { age: 17, league: "Liga Portugal", leagueGA: 1, uclGA: 0, val: 1, price: 0.5 },
      "2017/18": { age: 18, league: "Liga Portugal", leagueGA: 3, uclGA: 0, val: 6, price: 3 },
      "2018/19": { age: 19, league: "Ligue 1", leagueGA: 10, uclGA: 0, val: 12, price: 8 },
      "2019/20": { age: 20, league: "Serie A", leagueGA: 8, uclGA: 0, val: 20, price: 14 },
      "2020/21": { age: 21, league: "Serie A", leagueGA: 12, uclGA: 0, val: 25, price: 20 },
      "2021/22": { age: 22, league: "Serie A", leagueGA: 21, uclGA: 2, val: 70, price: 54 },
      "2022/23": { age: 23, league: "Serie A", leagueGA: 23, uclGA: 9, val: 90, price: 78 },
      "2023/24": { age: 24, league: "Serie A", leagueGA: 18, uclGA: 7, val: 90, price: 80 },
      "2024/25": { age: 25, league: "Serie A", leagueGA: 20, uclGA: 6, val: 75, price: 68 },
      "2025/26": { age: 26, league: "Serie A", leagueGA: 22, uclGA: 5, val: 75, price: 66 }
    }
  },

  // ==========================================
  // STRIKERS (ST)
  // ==========================================
  {
    id: "st_1",
    name: "Erling Haaland",
    position: "ST",
    nationality: "Norway",
    height: "1.94m",
    seasons: {
      "2016/17": { age: 16, league: "Molde (Norway)", caps: 0, leagueGoals: 2, uclGoals: 0, val: 0.3, price: 0.15 },
      "2017/18": { age: 17, league: "Molde (Norway)", caps: 0, leagueGoals: 12, uclGoals: 0, val: 2, price: 1 },
      "2018/19": { age: 18, league: "Austrian Bundesliga", caps: 2, leagueGoals: 1, uclGoals: 0, val: 5, price: 3 },
      "2019/20": { age: 19, league: "Bundesliga", caps: 7, leagueGoals: 29, uclGoals: 10, val: 72, price: 58 },
      "2020/21": { age: 20, league: "Bundesliga", caps: 12, leagueGoals: 27, uclGoals: 10, val: 130, price: 105 },
      "2021/22": { age: 21, league: "Bundesliga", caps: 15, leagueGoals: 22, uclGoals: 3, val: 150, price: 130 },
      "2022/23": { age: 22, league: "Premier League", caps: 25, leagueGoals: 36, uclGoals: 12, val: 180, price: 160 },
      "2023/24": { age: 23, league: "Premier League", caps: 33, leagueGoals: 27, uclGoals: 6, val: 180, price: 165 },
      "2024/25": { age: 24, league: "Premier League", caps: 40, leagueGoals: 35, uclGoals: 8, val: 200, price: 180 },
      "2025/26": { age: 25, league: "Premier League", caps: 48, leagueGoals: 32, uclGoals: 7, val: 200, price: 185 }
    }
  },
  {
    id: "st_2",
    name: "Robert Lewandowski",
    position: "ST",
    nationality: "Poland",
    height: "1.85m",
    seasons: {
      "2016/17": { age: 27, league: "Bundesliga", caps: 91, leagueGoals: 30, uclGoals: 8, val: 80, price: 68 },
      "2017/18": { age: 28, league: "Bundesliga", caps: 95, leagueGoals: 29, uclGoals: 5, val: 85, price: 74 },
      "2018/19": { age: 29, league: "Bundesliga", caps: 106, leagueGoals: 22, uclGoals: 8, val: 70, price: 60 },
      "2019/20": { age: 30, league: "Bundesliga", caps: 112, leagueGoals: 34, uclGoals: 15, val: 56, price: 48 },
      "2020/21": { age: 31, league: "Bundesliga", caps: 119, leagueGoals: 41, uclGoals: 5, val: 60, price: 52 },
      "2021/22": { age: 32, league: "Bundesliga", caps: 132, leagueGoals: 35, uclGoals: 13, val: 45, price: 38 },
      "2022/23": { age: 33, league: "La Liga", caps: 142, leagueGoals: 23, uclGoals: 5, val: 30, price: 24 },
      "2023/24": { age: 34, league: "La Liga", caps: 150, leagueGoals: 19, uclGoals: 3, val: 15, price: 12 },
      "2024/25": { age: 35, league: "La Liga", caps: 156, leagueGoals: 22, uclGoals: 4, val: 15, price: 12 },
      "2025/26": { age: 36, league: "La Liga", caps: 162, leagueGoals: 18, uclGoals: 3, val: 10, price: 8 }
    }
  },
  {
    id: "st_3",
    name: "Harry Kane",
    position: "ST",
    nationality: "England",
    height: "1.88m",
    seasons: {
      "2016/17": { age: 22, league: "Premier League", caps: 17, leagueGoals: 29, uclGoals: 2, val: 60, price: 50 },
      "2017/18": { age: 23, league: "Premier League", caps: 30, leagueGoals: 30, uclGoals: 7, val: 150, price: 110 },
      "2018/19": { age: 24, league: "Premier League", caps: 37, leagueGoals: 17, uclGoals: 5, val: 150, price: 120 },
      "2019/20": { age: 25, league: "Premier League", caps: 47, leagueGoals: 18, uclGoals: 6, val: 120, price: 100 },
      "2020/21": { age: 26, league: "Premier League", caps: 54, leagueGoals: 23, uclGoals: 0, val: 120, price: 105 },
      "2021/22": { age: 27, league: "Premier League", caps: 71, leagueGoals: 17, uclGoals: 0, val: 90, price: 80 },
      "2022/23": { age: 28, league: "Premier League", caps: 82, leagueGoals: 30, uclGoals: 0, val: 90, price: 82 },
      "2023/24": { age: 29, league: "Bundesliga", caps: 91, leagueGoals: 36, uclGoals: 8, val: 110, price: 95 },
      "2024/25": { age: 30, league: "Bundesliga", caps: 100, leagueGoals: 32, uclGoals: 9, val: 100, price: 90 },
      "2025/26": { age: 31, league: "Bundesliga", caps: 108, leagueGoals: 28, uclGoals: 6, val: 90, price: 80 }
    }
  },
  {
    id: "st_4",
    name: "Karim Benzema",
    position: "ST",
    nationality: "France",
    height: "1.85m",
    seasons: {
      "2016/17": { age: 28, league: "La Liga", caps: 81, leagueGoals: 11, uclGoals: 7, val: 60, price: 50 },
      "2017/18": { age: 29, league: "La Liga", caps: 81, leagueGoals: 5, uclGoals: 5, val: 50, price: 40 },
      "2018/19": { age: 30, league: "La Liga", caps: 81, leagueGoals: 21, uclGoals: 4, val: 40, price: 32 },
      "2019/20": { age: 31, league: "La Liga", caps: 81, leagueGoals: 21, uclGoals: 5, val: 32, price: 26 },
      "2020/21": { age: 32, league: "La Liga", caps: 87, leagueGoals: 23, uclGoals: 6, val: 25, price: 20 },
      "2021/22": { age: 33, league: "La Liga", caps: 97, leagueGoals: 27, uclGoals: 15, val: 30, price: 25 },
      "2022/23": { age: 34, league: "La Liga", caps: 97, leagueGoals: 19, uclGoals: 4, val: 35, price: 28 },
      "2023/24": { age: 35, league: "Saudi Pro League", caps: 97, leagueGoals: 9, uclGoals: 0, val: 15, price: 12 },
      "2024/25": { age: 36, league: "Saudi Pro League", caps: 97, leagueGoals: 12, uclGoals: 0, val: 10, price: 8 },
      "2025/26": { age: 37, league: "Saudi Pro League", caps: 97, leagueGoals: 10, uclGoals: 0, val: 6, price: 4 }
    }
  },
  {
    id: "st_5",
    name: "Lautaro Martinez",
    position: "ST",
    nationality: "Argentina",
    height: "1.74m",
    seasons: {
      "2016/17": { age: 18, league: "Argentina League", caps: 0, leagueGoals: 9, uclGoals: 0, val: 2, price: 1 },
      "2017/18": { age: 19, league: "Argentina League", caps: 1, leagueGoals: 13, uclGoals: 0, val: 10, price: 6 },
      "2018/19": { age: 20, league: "Serie A", caps: 11, leagueGoals: 6, uclGoals: 0, val: 30, price: 22 },
      "2019/20": { age: 21, league: "Serie A", caps: 17, leagueGoals: 14, uclGoals: 5, val: 70, price: 54 },
      "2020/21": { age: 22, league: "Serie A", caps: 29, leagueGoals: 17, uclGoals: 1, val: 80, price: 68 },
      "2021/22": { age: 23, league: "Serie A", caps: 38, leagueGoals: 21, uclGoals: 1, val: 75, price: 64 },
      "2022/23": { age: 24, league: "Serie A", caps: 48, leagueGoals: 21, uclGoals: 3, val: 85, price: 74 },
      "2023/24": { age: 25, league: "Serie A", caps: 56, leagueGoals: 24, uclGoals: 2, val: 110, price: 95 },
      "2024/25": { age: 26, league: "Serie A", caps: 64, leagueGoals: 20, uclGoals: 4, val: 110, price: 98 },
      "2025/26": { age: 27, league: "Serie A", caps: 72, leagueGoals: 22, uclGoals: 3, val: 110, price: 95 }
    }
  },
  {
    id: "st_6",
    name: "Victor Osimhen",
    position: "ST",
    nationality: "Nigeria",
    height: "1.86m",
    seasons: {
      "2016/17": { age: 17, league: "Bundesliga", caps: 2, leagueGoals: 0, uclGoals: 0, val: 1, price: 0.5 },
      "2017/18": { age: 18, league: "Bundesliga", caps: 4, leagueGoals: 0, uclGoals: 0, val: 1, price: 0.5 },
      "2018/19": { age: 19, league: "Belgian Pro League", caps: 6, leagueGoals: 19, uclGoals: 0, val: 13, price: 8 },
      "2019/20": { age: 20, league: "Ligue 1", caps: 9, leagueGoals: 13, uclGoals: 2, val: 40, price: 30 },
      "2020/21": { age: 21, league: "Serie A", caps: 12, leagueGoals: 10, uclGoals: 0, val: 50, price: 42 },
      "2021/22": { age: 22, league: "Serie A", caps: 20, leagueGoals: 14, uclGoals: 0, val: 65, price: 54 },
      "2022/23": { age: 23, league: "Serie A", caps: 25, leagueGoals: 26, uclGoals: 5, val: 120, price: 100 },
      "2023/24": { age: 24, league: "Serie A", caps: 35, leagueGoals: 15, uclGoals: 2, val: 100, price: 88 },
      "2024/25": { age: 25, league: "Super Lig (TR)", caps: 42, leagueGoals: 18, uclGoals: 0, val: 75, price: 65 },
      "2025/26": { age: 26, league: "Super Lig (TR)", caps: 50, leagueGoals: 20, uclGoals: 0, val: 75, price: 68 }
    }
  }
];

// Export to be usable in browser script
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { PLAYERS_DATABASE };
}
