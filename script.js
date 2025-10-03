const soalList = [
  { gambar: "gambar1.png", jawaban: ["Potongan Harga"] },
  { gambar: "gambar2.png", jawaban: "Ayam Berkokok Pagi Hari" },
  { gambar: "gambar3.png", jawaban: "Kambing Mati dikubur" },
  { gambar: "gambar4.png", jawaban: "Pulang Kerja Makan Obat" },
  { gambar: "gambar5.png", jawaban: "Bau Kandang Sapi" },
  { gambar: "gambar6.png", jawaban: "Anggaran Purcasing" },
  { gambar: "gambar7.png", jawaban: "Vaksin I Bird" },
  { gambar: "gambar8.png", jawaban: "Memalsukan Bon Belanja" },
  { gambar: "gambar9.png", jawaban: "Day Old Chick" },
  { gambar: "gambar10.png", jawaban: "Bio Security" },
  { gambar: "gambar11.png", jawaban: "Induk Buatan" },
  { gambar: "gambar12.png", jawaban: "Ayam Afkir" },
  { gambar: "gambar13.png", jawaban: "Kandang Isolasi" },
  { gambar: "gambar14.png", jawaban: "Breeding Farm" },
];

let index = 0;
let timerInterval;
let timeLeft = 20;

function checkAnswer() {
  const currentSoal = soalList[index];
  const rawInput = document.getElementById("userAnswer").value; 
  const userAnswer = rawInput.trim(); 
  console.log("RAW:", rawInput, "USER ANSWER:", userAnswer);
  const correctAnswer = currentSoal.jawaban;

  // Elemen visual baru
  const overlay = document.getElementById("jawabanOverlay");
  const userJawabanText = document.getElementById("userJawabanText");
  const statusJawabanIcon = document.getElementById("statusJawabanIcon");
  const feedbackText = document.getElementById("feedbackText");
  const emojiEl = document.getElementById("emojiSmile");
  emojiEl.src = "emoji-netral.jpg";
  emojiEl.classList.remove("bounce");

  // Tampilkan overlay
  overlay.classList.remove("hidden");
  userJawabanText.innerText = "";
  statusJawabanIcon.innerHTML = "";
  feedbackText.innerText = "";

  // Efek ketik jawaban
  let i = 0;
  // MAIN PLAY SEKALI SAJA SAAT KETIK MULAI
  document.getElementById("sfxType").currentTime = 0;
  document.getElementById("sfxType").play();

  const interval = setInterval(() => {
    userJawabanText.innerText += rawInput.charAt(i);
    i++;
    if (i >= rawInput.length) {
      clearInterval(interval);

      setTimeout(() => {
        let isCorrect = false;
        if (Array.isArray(correctAnswer)) {
          isCorrect = correctAnswer.some(
            (j) => j.toLowerCase() === userAnswer.toLowerCase()
          );
        } else {
          isCorrect = userAnswer.toLowerCase() === correctAnswer.toLowerCase();
        }

        if (isCorrect) {
          document.getElementById("sfxBenar").play();
          statusJawabanIcon.innerHTML = "✅";
          statusJawabanIcon.className = "benar";
          feedbackText.innerText = "🌙 Alhamdulillah, benar!";
          emojiEl.src = "emoji-senyum.jpg";
          emojiEl.classList.add("bounce");
          clearInterval(timerInterval);
        } else {
          document.getElementById("sfxSalah").play();
          statusJawabanIcon.innerHTML = "❌";
          statusJawabanIcon.className = "salah";
          feedbackText.innerText = "🙁 Jawaban belum tepat!";
          emojiEl.src = "emoji-sedih.jpg";
          emojiEl.classList.remove("bounce");
        }

        setTimeout(() => {
          overlay.classList.add("hidden");
        }, 2000);
      }, 2000);
    }
  }, 100);
}

function nextSoal() {
  console.log("Tombol nextSoal diklik");
  clearInterval(timerInterval);
  timeLeft = 20;
  index++;
  if (index >= soalList.length) {
    document.getElementById("game").style.display = "none";
    document.getElementById("selesaiScreen").classList.remove("hidden");
    return;
  }

  loadSoal(); // ✅ Panggil fungsi load soal
}

function loadSoal() {
  console.log("Memuat soal index ke:", index);
  const soal = soalList[index];
  const imgElement = document.getElementById("tebakGambar");

  imgElement.classList.add("fade-out");

  setTimeout(() => {
    imgElement.src = soal.gambar;
    document.getElementById("userAnswer").value = "";
    document.getElementById("jawaban").style.display = "none";
    document.getElementById("wrongImage").style.display = "none";

    imgElement.classList.remove("fade-out");
    imgElement.classList.add("fade-in");

    setTimeout(() => {
      imgElement.classList.remove("fade-in");
    }, 500);

    // ✅ Atur tombol back & next
    document.getElementById("backBtn").disabled = index === 0;
    document.getElementById("nextBtn").disabled = false;
  }, 500);
}

function tampilkanHint() {
  const currentSoal = soalList[index];
  const hintBox = document.getElementById("jawaban");

  hintBox.innerText = "💡 Jawaban: " + currentSoal.jawaban;
  hintBox.style.display = "block";
  hintBox.style.color = "#666";
  hintBox.style.fontStyle = "italic";
}

function prevSoal() {
  if (index > 0) {
    index--;
    loadSoal();
  }
}

function toggleFullscreen() {
  const elem = document.documentElement;
  if (!document.fullscreenElement) {
    elem.requestFullscreen().catch((err) => {
      alert("Gagal masuk fullscreen: " + err.message);
    });
  } else {
    document.exitFullscreen();
  }
}

function showBenarEffect() {
  const benarEffect = document.getElementById("benarEffect");
  benarEffect.innerText = "🌙 Alhamdulillah, benar!";
  benarEffect.style.display = "block";
  benarEffect.style.animation = "fadeOut 7s ease-in-out forwards";

  setTimeout(() => {
    benarEffect.style.display = "none";
  }, 4000);

  // Confetti!
  const canvas = document.getElementById("confettiCanvas");
  const ctx = canvas.getContext("2d");
  const confetti = [];

  for (let i = 0; i < 100; i++) {
    confetti.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      r: Math.random() * 6 + 4,
      d: Math.random() * 10 + 5,
      color: `hsl(${Math.random() * 360}, 100%, 50%)`,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confetti.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
      p.y += p.d;
      if (p.y > canvas.height) {
        p.y = -10;
      }
    });
  }

  let frame = 0;
  function animate() {
    if (frame > 50) return;
    draw();
    frame++;
    requestAnimationFrame(animate);
  }

  animate();
}

window.onload = () => {
  loadSoal(); // panggil fungsi ini untuk load soal pertama dengan benar
};
