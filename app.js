// app.js - Core game logic and UI state controller for FootSim

// Global Game State
const state = {
  seasons: [
    "2016/17", "2017/18", "2018/19", "2019/20", "2020/21",
    "2021/22", "2022/23", "2023/24", "2024/25", "2025/26"
  ],
  positionsList: ["GK", "LCB", "RCB", "DM", "AM", "WF", "ST"],
  currentSeasonIndex: 0,
  positionDraftHistory: [], // keeps track of drawn positions
  currentPosition: "",
  players: [],
  draftState: {
    order: [],         // Player indices rotation order, e.g. [0, 1, 2]
    activeOrderIndex: 0, // Whose turn it is in the draft order array
    availableCards: [], // 5 anonymous cards for this round
    selectedCardIds: [] // IDs of cards that have been purchased this round
  },
  phase: "setup", // setup, draft, transfer, victory
  overlayCallback: null // function to call when screen reveal button is clicked
};

// ==========================================
// Initialization & Setup
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  setupEventHandlers();
  buildTimelineUI();
});

function setupEventHandlers() {
  const setupForm = document.getElementById("setup-form");
  setupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    initGame();
  });

  document.getElementById("btn-reveal-screen").addEventListener("click", () => {
    hidePassOverlay();
    if (state.overlayCallback) {
      state.overlayCallback();
      state.overlayCallback = null;
    }
  });

  document.getElementById("btn-transfer-done").addEventListener("click", () => {
    handleTransferDone();
  });

  document.getElementById("btn-next-phase").addEventListener("click", () => {
    startTransferWindowPhase();
  });

  document.getElementById("btn-restart").addEventListener("click", () => {
    location.reload();
  });

  // Spin wheel event listeners
  document.getElementById("btn-spin-wheel").addEventListener("click", () => {
    spinBudgetWheel();
  });

  document.getElementById("btn-spin-continue").addEventListener("click", () => {
    enterDraftRoom();
  });
}

function buildTimelineUI() {
  const stepsContainer = document.getElementById("timeline-steps");
  stepsContainer.innerHTML = "";
  state.seasons.forEach((season, idx) => {
    const stepDiv = document.createElement("div");
    stepDiv.className = `timeline-step ${idx === 0 ? 'active' : ''}`;
    stepDiv.id = `step-${idx}`;
    stepDiv.innerHTML = `
      <div class="timeline-dot"></div>
      <div class="timeline-label">${season}</div>
    `;
    stepsContainer.appendChild(stepDiv);
  });
}

// Global variable to hold generated spin budgets
let spinBudgets = [];

function initGame() {
  const name1 = document.getElementById("player1-name").value.trim() || "Manager 1";
  const name2 = document.getElementById("player2-name").value.trim() || "Manager 2";
  const name3 = document.getElementById("player3-name").value.trim() || "Manager 3";

  // Distribute €300M bankroll randomly (each >€75M)
  spinBudgets = [];
  while (true) {
    let c1 = Math.floor(76 + Math.random() * 60); // €76M to €135M
    let c2 = Math.floor(76 + Math.random() * 60); // €76M to €135M
    let c3 = 300 - (c1 + c2);
    if (c3 >= 76 && c3 <= 140) {
      spinBudgets = [c1, c2, c3];
      break;
    }
  }

  state.players = [
    { name: name1, cash: 0, squad: createEmptySquad(), transactions: [], startCash: spinBudgets[0] },
    { name: name2, cash: 0, squad: createEmptySquad(), transactions: [], startCash: spinBudgets[1] },
    { name: name3, cash: 0, squad: createEmptySquad(), transactions: [], startCash: spinBudgets[2] }
  ];

  // Randomize initial positions drawing order for the first 7 seasons
  state.positionDraftHistory = shuffleArray([...state.positionsList]);

  // Show Spin Overlay
  showSpinOverlay();
}

function showSpinOverlay() {
  const resultsContainer = document.getElementById("spin-results");
  resultsContainer.innerHTML = "";
  
  state.players.forEach((p, idx) => {
    const card = document.createElement("div");
    card.className = "spin-result-card";
    card.id = `spin-card-${idx}`;
    card.innerHTML = `
      <div class="name">${p.name}</div>
      <div class="budget" id="spin-val-${idx}">€0M</div>
    `;
    resultsContainer.appendChild(card);
  });

  document.getElementById("budget-spin-overlay").classList.remove("hidden");
  document.getElementById("btn-spin-wheel").classList.remove("hidden");
  document.getElementById("btn-spin-wheel").disabled = false;
  document.getElementById("btn-spin-continue").classList.add("hidden");
  document.getElementById("wheel-inner").style.transform = "rotate(0deg)";
}

function spinBudgetWheel() {
  const spinBtn = document.getElementById("btn-spin-wheel");
  spinBtn.disabled = true;

  // Add random rotations
  const degrees = 1800 + Math.floor(Math.random() * 1800);
  document.getElementById("wheel-inner").style.transform = `rotate(${degrees}deg)`;

  setTimeout(() => {
    // Reveal cards and count up
    state.players.forEach((p, idx) => {
      const card = document.getElementById(`spin-card-${idx}`);
      const valEl = document.getElementById(`spin-val-${idx}`);
      card.classList.add("revealed");
      
      const targetCash = spinBudgets[idx];
      p.cash = targetCash; // Assign to state

      // Count up animation
      let currentVal = 0;
      const step = Math.ceil(targetCash / 30);
      const interval = setInterval(() => {
        currentVal += step;
        if (currentVal >= targetCash) {
          currentVal = targetCash;
          clearInterval(interval);
        }
        valEl.textContent = `€${currentVal}M`;
      }, 30);
    });

    // Toggle button visibility
    spinBtn.classList.add("hidden");
    document.getElementById("btn-spin-continue").classList.remove("hidden");
    showToast("Budgets distributed successfully!", "success");
  }, 3500);
}

function enterDraftRoom() {
  document.getElementById("budget-spin-overlay").classList.add("hidden");
  document.getElementById("view-setup").classList.add("hidden");
  document.getElementById("view-dashboard").classList.remove("hidden");
  document.getElementById("timeline-container").classList.remove("hidden");

  // Start first round
  state.currentSeasonIndex = 0;
  startSeasonRound();
  showToast("Good luck, managers! Let's begin the draft.", "info");
}

function createEmptySquad() {
  const squad = {};
  state.positionsList.forEach(pos => {
    squad[pos] = null;
  });
  return squad;
}

// ==========================================
// Round Orchestration
// ==========================================

function startSeasonRound() {
  const currentSeason = state.seasons[state.currentSeasonIndex];
  
  // Update timeline
  state.seasons.forEach((_, idx) => {
    const stepEl = document.getElementById(`step-${idx}`);
    stepEl.className = "timeline-step";
    if (idx < state.currentSeasonIndex) {
      stepEl.classList.add("completed");
    } else if (idx === state.currentSeasonIndex) {
      stepEl.classList.add("active");
    }
  });

  const progressPct = (state.currentSeasonIndex / (state.seasons.length - 1)) * 100;
  document.getElementById("timeline-progress").style.width = `${progressPct}%`;

  // Draw Position
  if (state.currentSeasonIndex < 7) {
    // Seasons 1-7: Draw from the shuffled position list so everyone drafts a full squad
    state.currentPosition = state.positionDraftHistory[state.currentSeasonIndex];
  } else {
    // Seasons 8-10: Upgrade rounds! Draw a random position from all 7
    state.currentPosition = state.positionsList[Math.floor(Math.random() * state.positionsList.length)];
  }

  // Randomize Draft Order for this season
  state.draftState.order = shuffleArray([0, 1, 2]);
  state.draftState.activeOrderIndex = 0;
  state.draftState.selectedCardIds = [];

  // Generate 5 anonymous scouting cards
  state.draftState.availableCards = getScoutingCards(currentSeason, state.currentPosition);

  // Update HUD
  updateHUD();

  // Hide action buttons in header
  document.getElementById("btn-next-phase").classList.add("hidden");

  // Show Draft Workspace
  document.getElementById("view-workspace-draft").classList.remove("hidden");
  document.getElementById("view-workspace-transfer").classList.add("hidden");

  // Show Info
  document.getElementById("info-season").textContent = currentSeason;
  document.getElementById("info-position").textContent = state.currentPosition;
  document.getElementById("info-description").textContent = `Draft Phase: Managers take turns selecting a ${state.currentPosition}`;

  // Start the first draft turn
  startPlayerDraftTurn();
}

function startPlayerDraftTurn() {
  state.phase = "draft";
  const activePlayerIdx = state.draftState.order[state.draftState.activeOrderIndex];
  const activePlayer = state.players[activePlayerIdx];

  // Update draft order display
  renderDraftOrderList();

  // Show Screen Pass Overlay
  showPassOverlay(activePlayer.name, () => {
    renderScoutingBoard();
    updateHUD(); // highlight active player HUD
  });
}

function renderDraftOrderList() {
  const container = document.getElementById("draft-order-list");
  container.innerHTML = "";
  state.draftState.order.forEach((pIdx, orderIdx) => {
    const item = document.createElement("div");
    item.className = `draft-order-item ${orderIdx === state.draftState.activeOrderIndex ? 'active' : ''}`;
    item.textContent = `${orderIdx + 1}. ${state.players[pIdx].name}`;
    container.appendChild(item);
  });
}

// ==========================================
// Scouting & Card Generations
// ==========================================

function getScoutingCards(season, position) {
  // Filter players in database matching position
  const candidates = PLAYERS_DATABASE.filter(p => p.position === position);
  
  // Shuffle candidates and pick up to 5
  const shuffledCandidates = shuffleArray([...candidates]);
  const selection = shuffledCandidates.slice(0, 5);

  // Map candidate seasonal stats to anonymous options
  return selection.map((p, idx) => {
    const seasonalData = p.seasons[season];
    return {
      uid: `${p.id}_s_${season}_i_${idx}`,
      originalId: p.id,
      name: p.name,
      nationality: p.nationality,
      position: p.position,
      height: p.height,
      age: seasonalData.age,
      league: seasonalData.league,
      caps: seasonalData.caps,
      saves: seasonalData.saves,
      cleanSheets: seasonalData.cleanSheets,
      penSaved: seasonalData.penSaved,
      yellowCards: seasonalData.yellowCards,
      goalsScored: seasonalData.goalsScored,
      assists: seasonalData.assists,
      leagueGA: seasonalData.leagueGA,
      leagueAssists: seasonalData.leagueAssists,
      uclAssists: seasonalData.uclAssists,
      totalGoals: seasonalData.totalGoals,
      uclGA: seasonalData.uclGA,
      leagueGoals: seasonalData.leagueGoals,
      uclGoals: seasonalData.uclGoals,
      price: seasonalData.price, // fixed purchase price tag
      val: seasonalData.val       // current true market value
    };
  });
}

function renderScoutingBoard() {
  const board = document.getElementById("scouting-board");
  board.innerHTML = "";
  
  const activePlayerIdx = state.draftState.order[state.draftState.activeOrderIndex];
  const activePlayer = state.players[activePlayerIdx];

  state.draftState.availableCards.forEach((card) => {
    const isSold = state.draftState.selectedCardIds.includes(card.uid);
    const cardContainer = document.createElement("div");
    cardContainer.className = `scouting-card ${state.currentPosition.toLowerCase()} ${isSold ? 'sold' : ''}`;
    
    // Position-specific Metrics display
    let statsHTML = '';
    if (state.currentPosition === "GK") {
      statsHTML = `
        <div class="stat-row"><span class="stat-label">Saves Per Game</span><span class="stat-value">${card.saves}</span></div>
        <div class="stat-row"><span class="stat-label">Clean Sheets</span><span class="stat-value">${card.cleanSheets}</span></div>
        <div class="stat-row"><span class="stat-label">Penalties Saved</span><span class="stat-value">${card.penSaved}</span></div>
      `;
    } else if (state.currentPosition === "LCB" || state.currentPosition === "RCB") {
      statsHTML = `
        <div class="stat-row"><span class="stat-label">Clean Sheets</span><span class="stat-value">${card.cleanSheets}</span></div>
        <div class="stat-row"><span class="stat-label">Yellow Cards</span><span class="stat-value">${card.yellowCards}</span></div>
        <div class="stat-row"><span class="stat-label">Goals Scored</span><span class="stat-value">${card.goalsScored}</span></div>
        <div class="stat-row"><span class="stat-label">Age</span><span class="stat-value">${card.age}</span></div>
      `;
    } else if (state.currentPosition === "DM") {
      statsHTML = `
        <div class="stat-row"><span class="stat-label">Yellow Cards</span><span class="stat-value">${card.yellowCards}</span></div>
        <div class="stat-row"><span class="stat-label">Assists</span><span class="stat-value">${card.assists}</span></div>
        <div class="stat-row"><span class="stat-label">League G/A</span><span class="stat-value">${card.leagueGA}</span></div>
      `;
    } else if (state.currentPosition === "AM") {
      statsHTML = `
        <div class="stat-row"><span class="stat-label">League Assists</span><span class="stat-value">${card.leagueAssists}</span></div>
        <div class="stat-row"><span class="stat-label">UCL Assists</span><span class="stat-value">${card.uclAssists}</span></div>
        <div class="stat-row"><span class="stat-label">Total Goals</span><span class="stat-value">${card.totalGoals}</span></div>
      `;
    } else if (state.currentPosition === "WF") {
      statsHTML = `
        <div class="stat-row"><span class="stat-label">League G/A</span><span class="stat-value">${card.leagueGA}</span></div>
        <div class="stat-row"><span class="stat-label">UCL G/A</span><span class="stat-value">${card.uclGA}</span></div>
        <div class="stat-row"><span class="stat-label">Age</span><span class="stat-value">${card.age}</span></div>
      `;
    } else if (state.currentPosition === "ST") {
      statsHTML = `
        <div class="stat-row"><span class="stat-label">League Goals</span><span class="stat-value">${card.leagueGoals}</span></div>
        <div class="stat-row"><span class="stat-label">UCL/Cup Goals</span><span class="stat-value">${card.uclGoals}</span></div>
        <div class="stat-row"><span class="stat-label">Height (m)</span><span class="stat-value">${card.height}</span></div>
      `;
    }

    // Secondary clues
    let secondaryHTML = '';
    if (state.currentPosition === "GK" || state.currentPosition === "LCB" || state.currentPosition === "RCB" || state.currentPosition === "DM" || state.currentPosition === "WF") {
      secondaryHTML = `
        <div class="clue-label">Secondary Clues</div>
        <div class="clue-value"><span>League:</span> <span>${card.league}</span></div>
      `;
    } else if (state.currentPosition === "AM") {
      secondaryHTML = `
        <div class="clue-label">Secondary Clues</div>
        <div class="clue-value"><span>National Caps:</span> <span>${card.caps}</span></div>
      `;
    } else if (state.currentPosition === "ST") {
      secondaryHTML = `
        <div class="clue-label">Secondary Clues</div>
        <div class="clue-value"><span>League:</span> <span>${card.league}</span></div>
        <div class="clue-value" style="margin-top:2px;"><span>Caps:</span> <span>${card.caps}</span></div>
      `;
    }

    const priceText = `€${card.price}M`;
    const canAfford = activePlayer.cash >= card.price;

    cardContainer.innerHTML = `
      <div class="card-inner">
        <div class="card-front">
          <div class="card-badge">
            <span class="position-tag ${state.currentPosition.toLowerCase()}">${state.currentPosition}</span>
            <span class="card-number">?</span>
          </div>
          <div class="mystery-avatar">👤</div>
          <div class="card-stats">
            ${statsHTML}
          </div>
          <div class="card-clues">
            ${secondaryHTML}
          </div>
          <div class="card-cost">
            <div class="price-box">
              <span class="lbl">Price Tag</span>
              <span class="val">${priceText}</span>
            </div>
            <button class="btn btn-primary btn-select-card" ${isSold || !canAfford ? 'disabled' : ''}>
              ${isSold ? 'Sold' : !canAfford ? 'Too Expensive' : 'Buy Card'}
            </button>
          </div>
        </div>
      </div>
    `;

    if (!isSold && canAfford) {
      const selectBtn = cardContainer.querySelector(".btn-select-card");
      selectBtn.addEventListener("click", () => {
        executeCardPurchase(card);
      });
    }

    board.appendChild(cardContainer);
  });
}

function executeCardPurchase(card) {
  const activePlayerIdx = state.draftState.order[state.draftState.activeOrderIndex];
  const activePlayer = state.players[activePlayerIdx];

  // Verify affordability
  if (activePlayer.cash < card.price) {
    showToast("Not enough cash to buy this player!", "error");
    return;
  }

  // Deduct cash
  activePlayer.cash -= card.price;
  state.draftState.selectedCardIds.push(card.uid);

  // Check if position slot is already filled
  const oldPlayer = activePlayer.squad[state.currentPosition];
  let replaceMsg = "";
  if (oldPlayer) {
    // Liquidate old player at their current valuation (before updating season!)
    const currentSeason = state.seasons[state.currentSeasonIndex];
    
    // Find player detail to get current valuation
    const dbPlayer = PLAYERS_DATABASE.find(p => p.id === oldPlayer.originalId);
    const currentVal = dbPlayer.seasons[currentSeason].val;
    
    activePlayer.cash += currentVal;
    
    // Log replacement transactions
    activePlayer.transactions.push({
      type: "automatic_sell",
      name: dbPlayer.name,
      position: state.currentPosition,
      buyPrice: oldPlayer.buyPrice,
      sellPrice: currentVal,
      season: currentSeason,
      net: currentVal - oldPlayer.buyPrice
    });

    replaceMsg = `<br>Replaced ${dbPlayer.name} (sold for €${currentVal}M)`;
  }

  // Put new mystery player in roster
  activePlayer.squad[state.currentPosition] = {
    originalId: card.originalId,
    buyPrice: card.price,
    buySeason: state.seasons[state.currentSeasonIndex],
    isRevealed: false,
    revealVal: null
  };

  // Log buy transaction
  activePlayer.transactions.push({
    type: "buy",
    name: "Mystery Player",
    position: state.currentPosition,
    buyPrice: card.price,
    season: state.seasons[state.currentSeasonIndex]
  });

  showToast(`Purchased mystery ${state.currentPosition} for €${card.price}M!${replaceMsg}`, "success");

  // Advance turn or phase
  state.draftState.activeOrderIndex++;
  
  if (state.draftState.activeOrderIndex < 3) {
    // Next player's draft turn
    startPlayerDraftTurn();
  } else {
    // All 3 players drafted
    updateHUD();
    document.getElementById("btn-next-phase").classList.remove("hidden");
    document.getElementById("info-description").textContent = "Draft Complete. Review rosters and proceed to Transfer Window.";
    renderScoutingBoard(); // Refresh board to show sold states
  }
}

// ==========================================
// Transfer Window & Reveal Portfolio
// ==========================================

function startTransferWindowPhase() {
  state.phase = "transfer";
  document.getElementById("btn-next-phase").classList.add("hidden");
  document.getElementById("view-workspace-draft").classList.add("hidden");
  document.getElementById("view-workspace-transfer").classList.remove("hidden");

  // Render the shared transfer board
  renderSharedTransferBoard();
  updateHUD();
}

function renderSharedTransferBoard() {
  const container = document.getElementById("transfer-columns-container");
  container.innerHTML = "";

  const currentSeason = state.seasons[state.currentSeasonIndex];

  state.players.forEach((player, playerIdx) => {
    const col = document.createElement("div");
    col.className = "transfer-column";
    
    col.innerHTML = `
      <div class="transfer-column-title">
        <span>${player.name}</span>
        <span class="transfer-column-cash">€${player.cash}M</span>
      </div>
      <div class="transfer-column-squad-list" id="transfer-column-squad-${playerIdx}"></div>
    `;

    const squadListContainer = col.querySelector(`#transfer-column-squad-${playerIdx}`);

    state.positionsList.forEach(pos => {
      const squadPlayer = player.squad[pos];
      const row = document.createElement("div");
      row.className = "transfer-card-row";
      row.id = `transfer-card-${playerIdx}-${pos}`;

      if (!squadPlayer) {
        row.innerHTML = `
          <div class="transfer-card-header">
            <span class="transfer-pos-badge ${pos.toLowerCase()}">${pos}</span>
            <span class="empty-slot-msg">Empty Slot</span>
          </div>
        `;
        squadListContainer.appendChild(row);
        return;
      }

      const dbPlayer = PLAYERS_DATABASE.find(p => p.id === squadPlayer.originalId);
      const currentVal = dbPlayer.seasons[currentSeason].val;
      const profit = currentVal - squadPlayer.buyPrice;

      if (squadPlayer.isSold) {
        // Sold & Revealed!
        row.innerHTML = `
          <div class="transfer-card-header">
            <span class="transfer-pos-badge ${pos.toLowerCase()}">${pos}</span>
            <span style="font-size:10px;font-weight:700;color:var(--accent-red)">SOLD & REVEALED</span>
          </div>
          <div style="font-family:var(--font-display);font-weight:800;font-size:13px;color:var(--accent-gold);margin:4px 0;">
            ${dbPlayer.name}
          </div>
          <div class="transfer-card-body">
            <div>
              <span style="color:var(--text-muted)">Sold:</span> <strong>€${squadPlayer.revealVal}M</strong>
            </div>
            <div>
              <span style="color:var(--text-muted)">Profit:</span> 
              <strong style="color:${profit >= 0 ? 'var(--accent-green)' : 'var(--accent-red)'}">
                ${profit >= 0 ? '+' : ''}${profit.toFixed(1)}M
              </strong>
            </div>
          </div>
        `;
      } else {
        // Active mystery player
        row.innerHTML = `
          <div class="transfer-card-header">
            <span class="transfer-pos-badge ${pos.toLowerCase()}">${pos}</span>
            <span style="font-size:10px;color:var(--text-muted)">Mystery Player</span>
          </div>
          <div class="transfer-card-body" style="margin-top:6px;">
            <div>
              <span style="color:var(--text-muted)">Cost:</span> <strong>€${squadPlayer.buyPrice}M</strong>
            </div>
            <div>
              <span style="color:var(--text-muted)">Val:</span> <strong style="color:var(--accent-blue)">€${currentVal}M</strong>
            </div>
            <div>
              <span style="color:var(--text-muted)">ROI:</span> 
              <strong style="color:${profit >= 0 ? 'var(--accent-green)' : 'var(--accent-red)'}">
                ${profit >= 0 ? '+' : ''}${profit.toFixed(1)}M
              </strong>
            </div>
          </div>
          <div class="transfer-card-actions">
            <button class="btn btn-secondary btn-hold" onclick="confirmHold(${playerIdx}, '${pos}')">Hold</button>
            <button class="btn btn-primary btn-sell" onclick="executePortfolioSell(${playerIdx}, '${pos}')">Sell</button>
          </div>
        `;
      }

      squadListContainer.appendChild(row);
    });

    container.appendChild(col);
  });
}

window.confirmHold = function(playerIdx, pos) {
  showToast(`${state.players[playerIdx].name} holds mystery ${pos}.`, "info");
  const el = document.getElementById(`transfer-card-${playerIdx}-${pos}`);
  if (el) {
    el.style.borderColor = "var(--accent-gold)";
    const holdBtn = el.querySelector(".btn-hold");
    const sellBtn = el.querySelector(".btn-sell");
    if (holdBtn) holdBtn.disabled = true;
    if (sellBtn) sellBtn.disabled = true;
  }
};

window.executePortfolioSell = function(playerIdx, pos) {
  const player = state.players[playerIdx];
  const squadPlayer = player.squad[pos];
  
  if (!squadPlayer || squadPlayer.isSold) return;

  const currentSeason = state.seasons[state.currentSeasonIndex];
  const dbPlayer = PLAYERS_DATABASE.find(p => p.id === squadPlayer.originalId);
  const currentVal = dbPlayer.seasons[currentSeason].val;
  const profit = currentVal - squadPlayer.buyPrice;

  // Perform transaction
  player.cash += currentVal;
  squadPlayer.isSold = true;
  squadPlayer.isRevealed = true;
  squadPlayer.revealVal = currentVal;
  
  // Update transaction ledger
  player.transactions.push({
    type: "sell",
    name: dbPlayer.name,
    position: pos,
    buyPrice: squadPlayer.buyPrice,
    sellPrice: currentVal,
    season: currentSeason,
    net: profit
  });

  showToast(`${player.name} sold ${dbPlayer.name} for €${currentVal}M! Profit: €${profit.toFixed(2)}M`, "success");

  // Re-render shared transfer board
  renderSharedTransferBoard();
  updateHUD();
};

function handleTransferDone() {
  advanceSeason();
}

// ==========================================
// Chronology & Endgame Liquidation
// ==========================================

function advanceSeason() {
  // Clear all sold/liquidated players from squads so those positions become empty in the new season!
  state.players.forEach(player => {
    state.positionsList.forEach(pos => {
      const p = player.squad[pos];
      if (p && p.isSold) {
        player.squad[pos] = null;
      }
    });
  });

  if (state.currentSeasonIndex < state.seasons.length - 1) {
    // Advance season round
    state.currentSeasonIndex++;
    startSeasonRound();
    showToast(`Season advanced to ${state.seasons[state.currentSeasonIndex]}!`, "info");
  } else {
    // END OF GAME! Forceful Liquidation & Leaderboard
    executeFinalLiquidation();
  }
}

function executeFinalLiquidation() {
  state.phase = "victory";
  const finalSeason = "2025/26";

  // Force reveal and sell all remaining mystery squad players at 2025/26 market values
  state.players.forEach(player => {
    state.positionsList.forEach(pos => {
      const squadPlayer = player.squad[pos];
      if (squadPlayer && !squadPlayer.isSold) {
        const dbPlayer = PLAYERS_DATABASE.find(p => p.id === squadPlayer.originalId);
        const finalVal = dbPlayer.seasons[finalSeason].val;
        const profit = finalVal - squadPlayer.buyPrice;

        player.cash += finalVal;
        
        player.transactions.push({
          type: "final_liquidation",
          name: dbPlayer.name,
          position: pos,
          buyPrice: squadPlayer.buyPrice,
          sellPrice: finalVal,
          season: finalSeason,
          net: profit
        });

        // Store final reveal data for presentation
        squadPlayer.isSold = true;
        squadPlayer.isRevealed = true;
        squadPlayer.revealVal = finalVal;
      }
    });
  });

  // Compute final standing
  showVictoryScreen();
}

function showVictoryScreen() {
  document.getElementById("view-dashboard").classList.add("hidden");
  document.getElementById("timeline-container").classList.add("hidden");
  document.getElementById("view-victory").classList.remove("hidden");

  // Sort players by total net worth (which is cash since we liquidated everything)
  const rankedPlayers = state.players
    .map((player, idx) => ({
      originalIndex: idx,
      name: player.name,
      cash: player.cash,
      totalNetWorth: player.cash,
      totalTransactions: player.transactions.length,
      highestRoi: getHighestRoiPlayer(player)
    }))
    .sort((a, b) => b.totalNetWorth - a.totalNetWorth);

  // Render Podium
  const podiumContainer = document.getElementById("podium-container");
  podiumContainer.innerHTML = "";

  // Order for 3D podium layout: 2nd place (left), 1st place (center), 3rd place (right)
  const podiumOrder = [];
  if (rankedPlayers[1]) podiumOrder.push({ rank: 2, ...rankedPlayers[1], class: "silver" });
  if (rankedPlayers[0]) podiumOrder.push({ rank: 1, ...rankedPlayers[0], class: "gold" });
  if (rankedPlayers[2]) podiumOrder.push({ rank: 3, ...rankedPlayers[2], class: "bronze" });

  podiumOrder.forEach(item => {
    const step = document.createElement("div");
    step.className = `podium-step ${item.class}`;
    step.innerHTML = `
      <div class="podium-avatar">${item.rank === 1 ? '👑' : '👤'}</div>
      <div class="podium-info">
        <div class="podium-name">${item.name}</div>
        <div class="podium-worth">€${item.totalNetWorth}M</div>
      </div>
      <div class="podium-pedestal">
        <span class="podium-number">${item.rank}</span>
      </div>
    `;
    podiumContainer.appendChild(step);
  });

  // Render Ledger Table
  const tbody = document.getElementById("victory-ledger-body");
  tbody.innerHTML = "";
  rankedPlayers.forEach((player, rankIdx) => {
    const row = document.createElement("tr");
    const netGains = player.totalNetWorth - state.players[player.originalIndex].startCash;
    row.innerHTML = `
      <td class="ledger-rank">#${rankIdx + 1}</td>
      <td class="ledger-name">${player.name}</td>
      <td>€${player.cash}M</td>
      <td>€0M <span style="font-size:10px;color:var(--text-muted);">(Liquidated)</span></td>
      <td class="accent-worth" style="font-weight:700">€${player.totalNetWorth}M <span style="font-size:11px;color:${netGains >= 0 ? 'var(--accent-green)' : 'var(--accent-red)'}">(${netGains >= 0 ? '+' : ''}${netGains}M)</span></td>
      <td>${player.totalTransactions}</td>
      <td>${player.highestRoi}</td>
    `;
    tbody.appendChild(row);
  });

  // Render Every Club's Roster with true identities
  const rosterGrid = document.getElementById("squads-reveal-grid");
  rosterGrid.innerHTML = "";

  state.players.forEach(player => {
    const card = document.createElement("div");
    card.className = "squad-reveal-card";
    
    let listHTML = '';
    state.positionsList.forEach(pos => {
      // Find final transaction or roster state to show final player
      const finalTx = player.transactions.filter(t => t.position === pos && t.type !== "buy").pop();
      let displayName = "Empty";
      let displayVal = "€0M";
      
      if (finalTx) {
        displayName = finalTx.name;
        displayVal = `€${finalTx.sellPrice}M`;
      } else {
        const activeSquadPlayer = player.squad[pos];
        if (activeSquadPlayer) {
          const dbPlayer = PLAYERS_DATABASE.find(p => p.id === activeSquadPlayer.originalId);
          displayName = dbPlayer.name;
          displayVal = `€${dbPlayer.seasons["2025/26"].val}M`;
        }
      }

      listHTML += `
        <div class="reveal-item">
          <span class="pos ${pos.toLowerCase()}">${pos}</span>
          <span class="name">${displayName}</span>
          <span class="val">${displayVal}</span>
        </div>
      `;
    });

    card.innerHTML = `
      <div class="squad-reveal-title">${player.name}'s Final Squad</div>
      <div class="squad-reveal-list">
        ${listHTML}
      </div>
    `;
    rosterGrid.appendChild(card);
  });
}

function getHighestRoiPlayer(player) {
  const sells = player.transactions.filter(t => t.type !== "buy");
  if (sells.length === 0) return "N/A";
  
  let best = sells[0];
  sells.forEach(s => {
    if (s.net > best.net) {
      best = s;
    }
  });
  return best.net > 0 ? `${best.name} (+€${best.net.toFixed(1)}M)` : "None";
}

// ==========================================
// User Interface Utilities & Helpers
// ==========================================

function updateHUD() {
  const currentSeason = state.seasons[state.currentSeasonIndex];

  state.players.forEach((player, idx) => {
    const num = idx + 1;
    document.getElementById(`hud-name-p1`).textContent = state.players[0].name;
    document.getElementById(`hud-name-p2`).textContent = state.players[1].name;
    document.getElementById(`hud-name-p3`).textContent = state.players[2].name;

    // Calculate current squad value (only active, unsold players)
    let squadValue = 0;
    state.positionsList.forEach(pos => {
      const p = player.squad[pos];
      if (p && !p.isSold) {
        const dbPlayer = PLAYERS_DATABASE.find(dbP => dbP.id === p.originalId);
        squadValue += dbPlayer.seasons[currentSeason].val;
      }
    });

    const netWorth = player.cash + squadValue;
    
    // Set text contents
    document.getElementById(`hud-cash-p${num}`).textContent = `€${player.cash}M`;
    document.getElementById(`hud-squad-p${num}`).textContent = `€${squadValue}M`;
    document.getElementById(`hud-worth-p${num}`).textContent = `€${netWorth}M`;

    // Render Filled Slots indicators
    const grid = document.getElementById(`hud-squad-grid-p${num}`);
    grid.innerHTML = "";
    state.positionsList.forEach(pos => {
      const sqP = player.squad[pos];
      const isFilled = sqP !== null && !sqP.isSold;
      const dot = document.createElement("div");
      dot.className = `squad-slot-dot ${isFilled ? 'filled ' + pos.toLowerCase() : ''}`;
      dot.textContent = pos;
      
      let tooltip = `${pos}: Empty`;
      if (sqP !== null) {
        if (sqP.isSold || sqP.isRevealed) {
          const dbP = PLAYERS_DATABASE.find(db => db.id === sqP.originalId);
          tooltip = `${pos}: ${dbP.name} (Sold)`;
        } else {
          tooltip = `${pos}: Mystery Player (Cost €${sqP.buyPrice}M)`;
        }
      }
      dot.setAttribute("data-tooltip", tooltip);

      grid.appendChild(dot);
    });

    // Toggle active border depending on active turn
    const card = document.getElementById(`hud-p${num}`);
    card.className = "manager-hud-card";
    
    if (state.phase === "draft") {
      const activeIdx = state.draftState.order[state.draftState.activeOrderIndex];
      if (idx === activeIdx) {
        card.classList.add("active-turn");
      }
    } else if (state.phase === "transfer") {
      // Shared phase: no individual turn border
    }
  });

  // Re-rank HUD cards visually
  rankHUDCards();
}

function rankHUDCards() {
  const hudContainer = document.querySelector(".dashboard-hud");
  const cards = Array.from(hudContainer.children);

  const getWorthVal = (card) => {
    const worthStr = card.querySelector(".accent-worth").textContent;
    return parseInt(worthStr.replace(/[^0-9]/g, ''), 10);
  };

  cards.sort((a, b) => getWorthVal(b) - getWorthVal(a));

  cards.forEach((card, rankIdx) => {
    card.classList.remove("rank-1", "rank-2", "rank-3");
    card.classList.add(`rank-${rankIdx + 1}`);
    card.querySelector(".hud-rank").textContent = `#${rankIdx + 1}`;
    
    // Visually reorder elements in DOM flexbox / grid
    card.style.order = rankIdx;
  });
}

// Pass Screen Overlay Utilities
function showPassOverlay(playerName, onRevealCallback) {
  document.getElementById("pass-player-name").textContent = playerName;
  document.getElementById("pass-player-name-span").textContent = playerName;
  document.getElementById("pass-screen-overlay").classList.remove("hidden");
  state.overlayCallback = onRevealCallback;
}

// Hide Pass Overlay
function hidePassOverlay() {
  document.getElementById("pass-screen-overlay").classList.add("hidden");
}

// Toast System
function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  
  let icon = "💡";
  if (type === "success") icon = "✅";
  else if (type === "warning") icon = "⚠️";
  else if (type === "error") icon = "❌";

  toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
  container.appendChild(toast);

  // Auto remove
  setTimeout(() => {
    toast.style.animation = "fadeOut 0.3s ease forwards";
    setTimeout(() => toast.remove(), 300);
  }, 4500);
}

// Shuffling array utility
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// ==========================================
// Simulation & Automated Testing Runner
// ==========================================

window.runFullGameSimulation = function() {
  console.log("Starting automated simulation...");
  
  // 1. Setup
  document.getElementById("player1-name").value = "Simulation Agent Alpha";
  document.getElementById("player2-name").value = "Simulation Agent Beta";
  document.getElementById("player3-name").value = "Simulation Agent Gamma";
  
  initGame();
  
  // Force complete spin wheel
  state.players.forEach((p, idx) => {
    p.cash = spinBudgets[idx];
  });
  enterDraftRoom();
  
  // 2. Play 10 seasons
  for (let s = 0; s < 10; s++) {
    console.log(`--- SIMULATING SEASON ${state.seasons[state.currentSeasonIndex]} ---`);
    
    // Draft phase
    while (state.draftState.activeOrderIndex < 3) {
      const activeIdx = state.draftState.order[state.draftState.activeOrderIndex];
      const activePlayer = state.players[activeIdx];
      
      // Pick the first available card that is affordable
      const cardToPick = state.draftState.availableCards.find(
        c => !state.draftState.selectedCardIds.includes(c.uid) && activePlayer.cash >= c.price
      );
      
      if (cardToPick) {
        console.log(`Agent ${activePlayer.name} buys mystery ${state.currentPosition} for €${cardToPick.price}M`);
        executeCardPurchase(cardToPick);
      } else {
        // Can't afford anything or everything sold (unlikely), force advance turn
        console.log(`Agent ${activePlayer.name} cannot afford any draft option!`);
        state.draftState.activeOrderIndex++;
        if (state.draftState.activeOrderIndex < 3) {
          startPlayerDraftTurn();
        } else {
          updateHUD();
          document.getElementById("btn-next-phase").classList.remove("hidden");
          renderScoutingBoard();
        }
      }
    }
    
    // Advance to transfer window phase
    startTransferWindowPhase();
    
    // Transfer decisions
    state.players.forEach((activePlayer, pIdx) => {
      // Simulated rule: 40% chance to sell any owned player to take profits if they are in profit
      state.positionsList.forEach(pos => {
        const sqPlayer = activePlayer.squad[pos];
        if (sqPlayer && !sqPlayer.isSold) {
          const dbPlayer = PLAYERS_DATABASE.find(db => db.id === sqPlayer.originalId);
          const currentVal = dbPlayer.seasons[state.seasons[state.currentSeasonIndex]].val;
          const profit = currentVal - sqPlayer.buyPrice;
          
          if (profit > 15 && Math.random() > 0.4) {
            console.log(`Agent ${activePlayer.name} decides to Sell & Reveal ${dbPlayer.name} for profit €${profit.toFixed(1)}M`);
            executePortfolioSell(pIdx, pos);
          } else {
            // Hold
            console.log(`Agent ${activePlayer.name} holds mystery ${pos} player`);
          }
        }
      });
    });
    
    // Complete transfer window round
    handleTransferDone();
  }
  
  console.log("Simulation complete! Results displayed on victory screen.");
  return "Victory Board Loaded Successfully";
};
