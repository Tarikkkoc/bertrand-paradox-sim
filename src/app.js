/**
 * Simulates Bertrand's Box (or Coin) Paradox.
 * We randomly pick a box, then randomly pick one coin from it.
 * If the picked coin is gold, we check whether the other coin in the same box is also gold.
 * After many trials, we estimate the conditional probability:
 *   P(the other coin is gold | picked coin is gold)
 * Theoretical result ≈ 66.67%
 */

function bertrandParadox(range) {
  let goldCount = 0; // number of trials where a gold coin was picked
  let bothGold = 0; // number of trials where the picked coin was gold and the other coin was also gold

  for (let i = 0; i < range; i++) {
    // Define the boxes:
    // 1st box: two silvers, 2nd box: one silver & one gold, 3rd box: two golds
    let boxes = [
      ["silver", "silver"],
      ["silver", "gold"],
      ["gold", "gold"],
    ];
    // Step 1: randomly select one of the three boxes
    let randomBox = boxes[Math.floor(Math.random() * 3)];

    // Step 2: randomly pick one of the two coins from the selected box
    let randomIndex = Math.floor(Math.random() * 2);
    let pick = randomBox[randomIndex];

    // Step 3: if the picked coin is gold, check the other coin
    if (pick === "gold") {
      goldCount++;

      // look at the other coin in the same box
      let otherPick = randomBox[1 - randomIndex];
      if (otherPick === "gold") {
        bothGold++;
      }
    }
  }

  // Step 4: compute the conditional probability
  const probability = (bothGold / goldCount) * 100;
  console.log("Winning Probability:", probability.toFixed(2) + "%");
  return goldCount;
}
bertrandParadox(10000);
