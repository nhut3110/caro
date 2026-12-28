// 12 Handcrafted Progressive Caro Tactical Puzzles (X to move & force a win!)
// Every puzzle uses legal alternating X,O move histories (even length -> X's turn).
// Verified mathematically by tests/puzzles.test.js against our Grandmaster AI defender.

export const PUZZLES = [
  {
    id: 1,
    tier: "basic",
    maxMoves: 1,
    hint: "7,7",
    title: {
      vi: "Lấp khoảng trống",
      en: "Fill the Gap",
      zh: "一招填缝",
      ja: "隙間を埋める一手",
      ko: "빈칸 메우기",
    },
    desc: {
      vi: "Tìm ô nối liền 5 quân X trong 1 nước",
      en: "Complete 5 in a row in 1 move",
      zh: "一步填缝连成五子",
      ja: "1手で5連を完成させよう",
      ko: "1수 만에 5목을 완성하세요",
    },
    // X: (5,7),(6,7),(8,7),(9,7) -> play 7,7 to win immediately!
    moves: ["5,7", "5,6", "6,7", "6,6", "8,7", "8,6", "9,7", "4,6"],
  },
  {
    id: 2,
    tier: "basic",
    maxMoves: 1,
    hint: "7,7",
    title: {
      vi: "Đường chéo sấm sét",
      en: "Lightning Diagonal",
      zh: "斜线绝杀",
      ja: "電光石火の斜め",
      ko: "번개 대각선",
    },
    desc: {
      vi: "Đánh vào tâm đường chéo để kết liễu ngay",
      en: "Strike the diagonal center to win now",
      zh: "落子斜线中心一击制胜",
      ja: "斜めラインを繋いで即勝利",
      ko: "대각선 중심을 찔러 바로 승리하세요",
    },
    // X: (5,5),(6,6),(8,8),(9,9) -> play 7,7!
    moves: ["5,5", "5,8", "6,6", "6,8", "8,8", "7,8", "9,9", "4,8"],
  },
  {
    id: 3,
    tier: "basic",
    maxMoves: 2,
    hint: "9,7",
    title: {
      vi: "Tứ bất tử (Open 4)",
      en: "Unstoppable Open-4",
      zh: "活四必胜",
      ja: "必勝の活四",
      ko: "막을 수 없는 열린 4",
    },
    desc: {
      vi: "Tạo hàng 4 hở 2 đầu trong 2 nước thắng",
      en: "Create an open-4 to force a win in 2 moves",
      zh: "2步内制造两头活四必胜",
      ja: "活四を作って2手で詰み",
      ko: "열린 4를 만들어 2수 안에 승리하세요",
    },
    // X: (6,7),(7,7),(8,7) both ends open -> play 9,7 (or 5,7) for unstoppable Open-4!
    moves: ["6,7", "6,5", "7,7", "7,5", "8,7", "8,5"],
  },
  {
    id: 4,
    tier: "tactic",
    maxMoves: 2,
    hint: "8,7",
    title: {
      vi: "Phản công sinh tử",
      en: "Counter-Strike Block",
      zh: "防中带杀",
      ja: "攻防一体のカウンター",
      ko: "방어와 동시에 반격",
    },
    desc: {
      vi: "Chặn 4 của O đồng thời tung đòn Tứ bất tử!",
      en: "Block O's threat AND create an unstoppable Open-4",
      zh: "堵住对手四连同时成活四",
      ja: "相手の4を止めつつ活四を作る",
      ko: "상대의 4를 막으며 동시에 열린 4를 완성하세요",
    },
    // O has (8,5),(8,6),(8,8),(8,9) threatening 8,7! X has (5,7),(6,7),(7,7) -> playing 8,7 blocks O AND makes X open-4!
    moves: [
      "5,7", "8,5",
      "6,7", "8,6",
      "7,7", "8,8",
      "3,3", "8,9",
    ],
  },
  {
    id: 5,
    tier: "tactic",
    maxMoves: 3,
    hint: "7,7",
    title: {
      vi: "Gọng kìm Tứ – Tam",
      en: "Classic 4-3 Fork",
      zh: "经典四三杀",
      ja: "王道の四三フォーク",
      ko: "정석 4-3 양수겸장",
    },
    desc: {
      vi: "Tạo cùng lúc hàng 4 và hàng 3 hở (thắng trong 3 nước)",
      en: "Create a 4-3 double threat to win in 3 moves",
      zh: "一步同时形成冲四与活三，3步必胜",
      ja: "四と活三を同時に作る（3手詰め）",
      ko: "4와 열린 3을 동시에 만들어 3수 만에 승리하세요",
    },
    // X horiz: (5,7),(6,7),(8,7) with O blocking (4,7) -> 7,7 makes closed-4 (wins at 9,7)
    // X vert: (7,5),(7,6) both ends open -> 7,7 makes open-3!
    // Actually if O blocks 9,7, X wins by playing 7,8 (open-4!) -> 3 moves total!
    // Let's make maxMoves: 3 for a pure 4-3 fork (move 1: 4-3, move 2: open-4, move 3: 5)!
    moves: [
      "5,7", "4,7",
      "6,7", "3,3",
      "8,7", "3,4",
      "7,5", "11,5",
      "7,6", "11,6",
    ],
  },
  {
    id: 6,
    tier: "tactic",
    maxMoves: 3,
    hint: "7,7",
    title: {
      vi: "Song tam tuyệt sát (3×3)",
      en: "Double-3 Intersection",
      zh: "双三绝杀阵",
      ja: "必殺の三三交点",
      ko: "필살 3-3 교차점",
    },
    desc: {
      vi: "Đánh vào giao điểm tạo 2 đường 3 hở không thể đỡ",
      en: "Strike the intersection of two open-3s (win in 3)",
      zh: "落子交点形成双活三，3步必胜",
      ja: "2つの活三の交点を突く（3手詰め）",
      ko: "두 열린 3의 교차점을 공략하세요 (3수)",
    },
    // X: (6,7),(8,7) and (7,6),(7,8) -> 7,7 creates double open-3!
    moves: [
      "6,7", "4,4",
      "8,7", "4,5",
      "7,6", "10,4",
      "7,8", "10,5",
    ],
  },
  {
    id: 7,
    tier: "tactic",
    maxMoves: 3,
    hint: "7,7",
    title: {
      vi: "Chữ X chéo tử thần",
      en: "Diagonal X-Fork",
      zh: "双斜交错杀",
      ja: "クロス斜め四三",
      ko: "크로스 대각선 4-3",
    },
    desc: {
      vi: "Tạo gọng kìm 4-3 trên cả hai đường chéo",
      en: "Build a 4-3 fork across both diagonals",
      zh: "在两条斜线上构筑四三杀",
      ja: "両斜めラインで四三を決めよう",
      ko: "두 대각선에 4-3 포크를 완성하세요",
    },
    // Diag1 (\): X at (5,5),(6,6),(8,8) blocked by O at (4,4) -> 7,7 makes closed-4 (wins at 9,9)
    // Diag2 (/): X at (8,6),(9,5) open both sides -> 7,7 makes open-3!
    moves: [
      "5,5", "4,4",
      "6,6", "3,9",
      "8,8", "4,9",
      "8,6", "11,9",
      "9,5", "11,8",
    ],
  },
  {
    id: 8,
    tier: "tactic",
    maxMoves: 3,
    hint: "8,7",
    title: {
      vi: "Nhử mồi liên hoàn tứ",
      en: "Chained VCF Strike",
      zh: "连续冲四杀",
      ja: "連続四追い詰め",
      ko: "연속 4수 몰아치기",
    },
    desc: {
      vi: "Ép O chặn rồi kết liễu ngay bằng tứ bất tử",
      en: "Force O's block with a 4, then slam an open-4",
      zh: "冲四逼防后瞬间活四必胜",
      ja: "四で受させ、直後に活四で決める",
      ko: "4로 응수를 강제한 뒤 열린 4로 끝내세요",
    },
    // Wait: let's build a clean 3-move VCF (Move 1: closed-4 forces O; Move 2: open-4; Move 3: win!)
    // X horiz: (6,7),(7,7),(9,7) blocked at (5,7) -> playing 8,7 forces O to (10,7).
    // X diag2 (/): (7,8),(6,9) + newly placed (8,7) -> Wait, after 8,7 X has 3 in diag2; playing (9,6) makes open-4!
    moves: [
      "6,7", "5,7",
      "7,7", "3,3",
      "9,7", "3,4",
      "7,8", "12,3",
      "6,9", "12,4",
    ],
  },
  {
    id: 9,
    tier: "master",
    maxMoves: 3,
    hint: "8,6",
    title: {
      vi: "Mũi tên xuyên khe",
      en: "Gapped Arrow Fork",
      zh: "跳冲四三杀",
      ja: "飛び四三の一撃",
      ko: "건너뛰기 4-3 포크",
    },
    desc: {
      vi: "Dùng nước nhảy cách ô để mở đòn 4-3 sắc bén",
      en: "Use a gapped 4-3 strike to overwhelm O in 3 moves",
      zh: "利用跳冲四三在3步内击穿防线",
      ja: "飛び四三で3手必勝を決めよう",
      ko: "빈칸 4-3 공격으로 3수 안에 제압하세요",
    },
    // X horiz row 6: (5,6),(6,6),(9,6) blocked at (4,6) -> 8,6 creates gapped closed-4 (5,6,_,8,9 -> wins at 7,6!)
    // X vert col 8: (8,4),(8,5) open -> 8,6 creates open-3 (8,4),(8,5),(8,6)!
    moves: [
      "5,6", "4,6",
      "6,6", "2,2",
      "9,6", "2,3",
      "8,4", "12,9",
      "8,5", "12,10",
    ],
  },
  {
    id: 10,
    tier: "master",
    maxMoves: 3,
    hint: "7,7",
    title: {
      vi: "Bát quái liên kích",
      en: "Twin-Axis Trap",
      zh: "双轴连环杀",
      ja: "二軸の連続詰み",
      ko: "이중 축 연쇄 공격",
    },
    desc: {
      vi: "Ép O phòng thủ 2 nước liên tiếp bằng đòn 4 kép",
      en: "Chain forced 4-threats to break through in 3 moves",
      zh: "连续冲四后形成双杀绝境",
      ja: "四の連続追いで3手詰め",
      ko: "연속 4 공격으로 3수 만에 돌파하세요",
    },
    // Move 1: 7,7 completes closed-4 horiz (5,7),(6,7),(7,7),(8,7) with O at (4,7) -> forces O to (9,7).
    // Also 7,7 joins X at (7,5),(7,6) -> vertical open-3!
    // Move 2: X plays (7,8) for open-4 vertical (blocked at neither 7,4 nor 7,9), Move 3: X wins!
    // Let's make it even spicier: O already blocks (7,4), so X uses (7,8) to make vertical closed-4 (forces 7,9) AND joins diag (5,8),(6,8)... wait:
    // Clean 3-move pure VCF:
    // X at (5,7),(6,7),(8,7) [O at (4,7)] -> 1. (7,7) forces O (9,7).
    // X at (6,8),(5,9) -> now diag / has (5,9),(6,8),(7,7) open!
    // 2. (8,6) makes open-4 on diag /! 3. X wins at (9,5) or (4,10)!
    moves: [
      "5,7", "4,7",
      "6,7", "11,3",
      "8,7", "11,4",
      "6,8", "3,11",
      "5,9", "4,11",
    ],
  },
  {
    id: 11,
    tier: "master",
    maxMoves: 4,
    hint: "8,7",
    title: {
      vi: "Liên hoàn 3 nước VCF",
      en: "Triple-Step VCF",
      zh: "三连冲四绝杀",
      ja: "三連四追いの妙手",
      ko: "3연속 4수 VCF",
    },
    desc: {
      vi: "Chuỗi ép nước 3 bước liên tiếp không cho O thở",
      en: "Chain 3 consecutive forced threats into checkmate",
      zh: "三步连续冲四迫使对手绝望",
      ja: "3連続の四追いで一気に詰ます",
      ko: "3연속 강제 4수로 상대를 제압하세요",
    },
    // Step 1: X plays (8,7) -> horiz (6,7),(7,7),(8,7),(9,7) [O at 5,7] forces O to (10,7).
    // Step 2: X plays (8,8) -> vert (8,5),(8,6),(8,7),(8,8) [O at 8,4] forces O to (8,9).
    // Step 3: X plays (9,8) -> horiz (6,8),(7,8),(8,8),(9,8) open BOTH sides (5,8) & (10,8) -> Open-4!
    // Step 4: X wins at (5,8) or (10,8)!
    moves: [
      "6,7", "5,7",
      "7,7", "8,4",
      "9,7", "2,2",
      "8,5", "2,3",
      "8,6", "12,2",
      "6,8", "12,3",
      "7,8", "12,4",
    ],
  },
  {
    id: 12,
    tier: "master",
    maxMoves: 4,
    hint: "7,7",
    title: {
      vi: "Đại kiện tướng VCF",
      en: "Grandmaster VCF",
      zh: "大师级连续算杀",
      ja: "グランドマスターの詰み",
      ko: "그랜드마스터 VCF",
    },
    desc: {
      vi: "Thử thách tối thượng: chuỗi ép thắng 4 nước đa trục",
      en: "Ultimate test: 4-move multi-axis forced victory",
      zh: "终极考验：多轴四步连杀",
      ja: "最終試練：多軸4手必勝の詰め",
      ko: "최종 시련: 다축 4수 필승 콤보",
    },
    // Step 1: X plays (7,7) -> horiz (5,7),(6,7),(7,7),(8,7) [O at 4,7] forces O (9,7).
    // Step 2: X plays (8,8) -> diag \ (6,6),(7,7),(8,8),(9,9) [O at 5,5] forces O (10,10).
    // Step 3: X plays (8,6) -> vert (8,5),(8,6),(8,7),(8,8) open BOTH ends (8,4) & (8,9) -> Open-4!
    // Step 4: X wins at (8,4) or (8,9)!
    moves: [
      "5,7", "4,7",
      "6,7", "5,5",
      "8,7", "2,10",
      "6,6", "3,10",
      "9,9", "2,11",
      "8,5", "3,11",
    ],
  },
];

export const puzzleById = (id) => PUZZLES.find((p) => p.id === id) ?? PUZZLES[0];
