// test_sim.js - Verify database structure and player stats consistency
const { PLAYERS_DATABASE } = require('./database.js');

console.log("=== Running FootSim Data Verification ===");

// 1. Check total player count
console.log(`Total players in database: ${PLAYERS_DATABASE.length} (Expected: 42)`);
if (PLAYERS_DATABASE.length !== 42) {
  console.error("❌ ERROR: Expected exactly 42 players.");
  process.exit(1);
}

// 2. Check position distribution
const positions = ["GK", "LCB", "RCB", "DM", "AM", "WF", "ST"];
const counts = {};
positions.forEach(pos => counts[pos] = 0);

PLAYERS_DATABASE.forEach(p => {
  if (counts[p.position] !== undefined) {
    counts[p.position]++;
  } else {
    console.error(`❌ ERROR: Player ${p.name} has invalid position: ${p.position}`);
    process.exit(1);
  }
});

console.log("Position distribution:", counts);
positions.forEach(pos => {
  if (counts[pos] !== 6) {
    console.error(`❌ ERROR: Position ${pos} should have exactly 6 players. Found: ${counts[pos]}`);
    process.exit(1);
  }
});

// 3. Verify seasons and metrics completeness
const expectedSeasons = [
  "2016/17", "2017/18", "2018/19", "2019/20", "2020/21",
  "2021/22", "2022/23", "2023/24", "2024/25", "2025/26"
];

let errors = 0;

PLAYERS_DATABASE.forEach(p => {
  expectedSeasons.forEach(season => {
    const data = p.seasons[season];
    if (!data) {
      console.error(`❌ ERROR: Player ${p.name} (${p.position}) is missing data for season ${season}`);
      errors++;
      return;
    }

    // Verify presence of price and val
    if (data.price === undefined || data.val === undefined) {
      console.error(`❌ ERROR: Player ${p.name} in ${season} is missing 'price' or 'val'`);
      errors++;
    }

    // Verify position-specific fields
    if (p.position === "GK") {
      if (data.saves === undefined || data.cleanSheets === undefined || data.penSaved === undefined) {
        console.error(`❌ ERROR: GK ${p.name} in ${season} is missing GK metrics (saves, cleanSheets, penSaved)`);
        errors++;
      }
    } else if (p.position === "LCB" || p.position === "RCB") {
      if (data.cleanSheets === undefined || data.yellowCards === undefined || data.goalsScored === undefined) {
        console.error(`❌ ERROR: CB ${p.name} in ${season} is missing CB metrics (cleanSheets, yellowCards, goalsScored)`);
        errors++;
      }
    } else if (p.position === "DM") {
      if (data.yellowCards === undefined || data.assists === undefined || data.leagueGA === undefined) {
        console.error(`❌ ERROR: DM ${p.name} in ${season} is missing DM metrics (yellowCards, assists, leagueGA)`);
        errors++;
      }
    } else if (p.position === "AM") {
      if (data.leagueAssists === undefined || data.uclAssists === undefined || data.totalGoals === undefined) {
        console.error(`❌ ERROR: AM ${p.name} in ${season} is missing AM metrics (leagueAssists, uclAssists, totalGoals)`);
        errors++;
      }
    } else if (p.position === "WF") {
      if (data.leagueGA === undefined || data.uclGA === undefined || data.age === undefined) {
        console.error(`❌ ERROR: WF ${p.name} in ${season} is missing WF metrics (leagueGA, uclGA, age)`);
        errors++;
      }
    } else if (p.position === "ST") {
      if (data.leagueGoals === undefined || data.uclGoals === undefined || p.height === undefined) {
        console.error(`❌ ERROR: ST ${p.name} in ${season} is missing ST metrics (leagueGoals, uclGoals, height)`);
        errors++;
      }
    }
  });
});

if (errors > 0) {
  console.error(`❌ Found ${errors} verification errors.`);
  process.exit(1);
} else {
  console.log("✅ All players, seasons, prices, and metrics verified successfully!");
}
