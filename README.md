# 📦 Bertrand's Box (Coin) Paradox Simulation

_(Bertrand'ın Kutu (Para) Paradoksu Simülasyonu)_

---

## 🇬🇧 English

### Description

This project simulates **Bertrand's Box (Coin) Paradox**.  
We have 3 boxes:

1. Two silver coins (SS)
2. One silver and one gold coin (SG)
3. Two gold coins (GG)

Experiment steps:

1. A box is chosen at random.
2. A coin from that box is chosen at random.
3. If the chosen coin is gold, we check whether the other coin in the same box is also gold.

The simulation estimates the conditional probability:

**P(other coin is gold | picked coin is gold)**

**Theoretical result: ≈ 66.67%**

---

### Installation Guide

1. Make sure **Node.js** is installed (v16+ recommended).  
   Download: https://nodejs.org/
2. Clone or download this repository:
   ```bash
   git clone https://github.com/Tarikkkoc/bertrand-paradox-sim.git
   cd bertrand-paradox-sim/src
   ```
3. Run the simulation:
   ```bash
   node app.js
   ```

---

### Usage

Function:

```js
bertrandParadox(trials);
```

- `trials`: number of simulation runs (e.g., `10000`)

Example:

```js
bertrandParadox(10000);
```

---

### Sample Output

```
Winning Probability: 66.72%
```

---

## 🇹🇷 Türkçe

### Açıklama

Bu proje **Bertrand'ın Kutu (Para) Paradoksu**nu simüle eder.  
3 kutumuz vardır:

1. İki gümüş para (SS)
2. Bir gümüş ve bir altın para (SG)
3. İki altın para (GG)

Deney adımları:

1. Rastgele bir kutu seçilir.
2. Bu kutudan rastgele bir para çekilir.
3. Eğer çekilen para altınsa, aynı kutudaki diğer paranın da altın olup olmadığına bakılır.

Simülasyon şu koşullu olasılığı tahmin eder:

**P(diğer para altın | seçilen para altın)**

**Teorik sonuç: ≈ %66.67**

---

### Kurulum Rehberi

1. **Node.js** kurulu olmalı (v16+ önerilir).  
   İndir: https://nodejs.org/
2. Bu repoyu klonla veya indir:
   ```bash
   git clone https://github.com/Tarikkkoc/bertrand-paradox-sim.git
   cd bertrand-paradox-sim/src
   ```
3. Simülasyonu çalıştır:
   ```bash
   node app.js
   ```

---

### Kullanım

Fonksiyon:

```js
bertrandParadox(trials);
```

- `trials`: simülasyon tekrar sayısı (ör: `10000`)

Örnek:

```js
bertrandParadox(10000);
```

---

### Örnek Çıktı

```
Winning Probability: 66.72%
```

---

## 📜 License

This project was created to experiment with the algorithm.  
Feel free to use and modify.
