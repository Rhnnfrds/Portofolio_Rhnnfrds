// Preloader
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  preloader.style.transition = "opacity 0.5s ease";
  preloader.style.opacity = "0";
  setTimeout(() => (preloader.style.display = "none"), 500);
});

// Navbar Fixed
window.onscroll = function () {
  const header = document.querySelector("header");
  const fixedNav = header.offsetTop;
  if (window.pageYOffset > fixedNav) {
    header.classList.add("navbar-fixed");
  } else {
    header.classList.remove("navbar-fixed");
  }
};

// Hamburger
const hamburger = document.querySelector("#hamburger");
const navMenu = document.querySelector("#nav-menu");
hamburger.addEventListener("click", function () {
  hamburger.classList.toggle("hamburger-active");
  navMenu.classList.toggle("hidden");
});

// Dark Mode
const darkToggle = document.getElementById("dark-toggle");

if (localStorage.theme === "dark") {
  document.documentElement.classList.add("dark");
}

darkToggle.addEventListener("click", () => {
  const isDark = document.documentElement.classList.toggle("dark");
  localStorage.theme = isDark ? "dark" : "light";
});

// Back to Top
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  const tampil = window.scrollY > 300;
  backToTop.classList.toggle("opacity-0", !tampil);
  backToTop.classList.toggle("pointer-events-none", !tampil);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Typing Effect
const typingText = document.getElementById("typingText");
const words = ["Mahasiswa", "Web Developer"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const word = words[wordIndex];
  typingText.textContent = word.substring(0, charIndex);
  let delay = isDeleting ? 70 : 120;

  if (!isDeleting && charIndex === word.length) {
    isDeleting = true;
    delay = 1000;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    delay = 300;
  } else {
    charIndex += isDeleting ? -1 : 1;
  }
  setTimeout(typeEffect, delay);
}
typeEffect();

// Love + Confetti
const loveBtn = document.getElementById("loveBtn");

loveBtn.addEventListener("click", () => {
  const rect = loveBtn.getBoundingClientRect();
  for (let i = 0; i < 12; i++) {
    createConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);
  }
  loveBtn.classList.remove("love-animate");
  void loveBtn.offsetWidth; // supaya animasi bisa diulang
  loveBtn.classList.add("love-animate");
});

function createConfetti(x, y) {
  const icons = ["💙", "✨", "⭐", "💫", "😍", "🎉", "🎊"];
  const el = document.createElement("span");
  el.textContent = icons[Math.floor(Math.random() * icons.length)];
  el.style.cssText = `position:fixed;left:${x}px;top:${y}px;font-size:14px;pointer-events:none;z-index:9999`;
  document.body.appendChild(el);

  const angle = Math.random() * 2 * Math.PI;
  const jarak = Math.random() * 80 + 40;
  el.animate(
    [
      { transform: "translate(0,0)", opacity: 1 },
      { transform: `translate(${Math.cos(angle) * jarak}px, ${Math.sin(angle) * jarak}px)`, opacity: 0 },
    ],
    { duration: 900, easing: "ease-out" },
  );
  setTimeout(() => el.remove(), 900);
}

// Language Switcher
const kamus = {
  Beranda: "Home",
  "Halo Semua 👋, saya": "Hello Everyone 👋, I'm",
  "Belajar Desain Web itu mudah dan menyenangkan bukan.": "Learning web design is easy and fun, isn't it.",
  "Bukan!": "No, it isn't!",
  "Hubungi Saya": "Contact Me",
  "Tentang Saya": "About Me",
  "Halo! saya sedang belajar desain web dari nol.": "Hi! I'm learning web design from scratch.",
  "Website ini adalah salah satu hasil belajar saya!": "This website is one of the results of my learning!",
  "Mari Berteman": "Let's Be Friends",
  "Saya memiliki ketertarikan di bidang pengembangan web, dan sistem informasi, serta terus mengembangkan kemampuan melalui proyek-proyek perkuliahan.":
    "I'm interested in web development and information systems, and I keep improving my skills through college projects.",
  "Project Terbaru": "Latest Projects",
  "Kumpulan Project saya yang pernah saya buat, baik itu project perkuliahan maupun project pribadi.": "A collection of projects I have made, both college and personal projects.",
  "Form pendataan Menggunakan HTML": "Data Entry Form Using HTML",
  "Formulir pendataan mahasiswa dengan berbagai jenis input seperti teks, pilihan, dan kotak centang. Proyek pertama untuk memahami struktur dasar HTML.":
    "A student data form with various inputs such as text, options, and checkboxes. My first project for understanding basic HTML structure.",
  "Profil Singkat menggunakan CSS": "Short Profile Using CSS",
  "Halaman profil singkat berisi hobi dan kontak, dengan tampilan yang dirapikan lewat CSS agar mudah dibaca.": "A short profile page with hobbies and contacts, styled with CSS so it is easy to read.",
  "Form Manajemen Tugas Menggunakan JavaScript": "Task Manager Using JavaScript",
  "Aplikasi daftar tugas interaktif. Pengguna bisa menambah dan menghapus tugas langsung di browser berkat JavaScript.": "An interactive to-do app. Users can add and delete tasks right in the browser thanks to JavaScript.",
  "Web Portfolio Menggunakan HTML,CSS, Dan JavaScript": "Web Portfolio Using HTML, CSS, and JavaScript",
  "Website portfolio pribadi dengan bagian tentang saya, keahlian, galeri, dan kontak. Proyek yang menggabungkan semua yang sudah saya pelajari.":
    "A personal portfolio website with about, skills, gallery, and contact sections. It combines everything I have learned.",
  "Target Koloborasi Impian": "Dream Collaboration Targets",
  "Target Kolaborasi Impian": "Dream Collaboration Targets",
  "Mimpi saya suatu hari bisa membangun website untuk brand-brand seperti ini.": "My dream is to one day build websites for brands like these.",
  "Rekomendasi Tutorial": "Recommended Tutorials",
  "Video belajar YouTube yang membantu saya memahami HTML, CSS, JavaScript, dan Tailwind CSS dari nol.!": "YouTube videos that helped me understand HTML, CSS, JavaScript, and Tailwind CSS from scratch!",
  "Video belajar YouTube yang membantu saya memahami HTML, CSS, JavaScript, dan Tailwind CSS dari nol!": "YouTube videos that helped me understand HTML, CSS, JavaScript, and Tailwind CSS from scratch!",
  "Belajar Tailwind CSS": "Learn Tailwind CSS",
  "Playlist Tailwind dari Chanel WPU. Cocok untuk pemula dan dijelaskan dalam bahasa Indonesia.": "A Tailwind playlist from the WPU channel. Beginner friendly and explained in Indonesian.",
  "Playlist Tailwind dari Channel WPU. Cocok untuk pemula dan dijelaskan dalam bahasa Indonesia.": "A Tailwind playlist from the WPU channel. Beginner friendly and explained in Indonesian.",
  "Tonton di YouTube": "Watch on YouTube",
  "HTML & CSS Dasar": "HTML & CSS Basics",
  "Fondasi pertama sebelum masuk ke Tailwind: struktur HTML, CSS, Flexbox, dan Grid.": "The first foundation before Tailwind: HTML structure, CSS, Flexbox, and Grid.",
  "JavaScript untuk Pemula": "JavaScript for Beginners",
  "Belajar JavaScript dan DOM supaya website bisa interaktif, seperti menu hamburger di portfolio ini.": "Learn JavaScript and the DOM to make websites interactive, like the hamburger menu in this portfolio.",
  "Hubungi saya": "Contact Me",
  "Hubungi saya untuk pertanyaan, kolaborasi, atau sekadar menyapa. Saya akan senang mendengar dari Anda!": "Reach out for questions, collaboration, or just to say hi. I'd love to hear from you!",
  Nama: "Name",
  Pesan: "Message",
  Kirim: "Send",
  "Kategori Tulisan": "Post Categories",
  Teknologi: "Technology",
  "Gaya Hidup": "Lifestyle",
  Tautan: "Links",
  "Dibuat dengan": "Made with",
  oleh: "by",
  ", menggunakan": ", using",
};

const langToggle = document.getElementById("lang-toggle");

// Simpan teks asli (Indonesia) dari halaman
const teksAsli = [];
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) {
  const node = walker.currentNode;
  const kunci = node.textContent.replace(/\s+/g, " ").trim();
  if (kamus[kunci]) {
    teksAsli.push({ node, asli: node.textContent, inggris: kamus[kunci] });
  }
}

function gantiBahasa(bahasa) {
  teksAsli.forEach(({ node, asli, inggris }) => {
    const depan = asli.match(/^\s*/)[0];
    const belakang = asli.match(/\s*$/)[0];
    node.textContent = bahasa === "en" ? depan + inggris + belakang : asli;
  });

  // Teks efek mengetik
  if (typeof words !== "undefined") {
    words[0] = bahasa === "en" ? "Student" : "Mahasiswa";
    charIndex = 0;
    isDeleting = false;
  }

  document.documentElement.lang = bahasa;
  langToggle.textContent = bahasa === "en" ? "ID" : "EN";
  localStorage.setItem("bahasa", bahasa);
}

langToggle.addEventListener("click", () => {
  gantiBahasa(document.documentElement.lang === "en" ? "id" : "en");
});

gantiBahasa(localStorage.getItem("bahasa") || "id");

// Contact Form ke Email
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const tombol = contactForm.querySelector("button");
  const en = document.documentElement.lang === "en";

  tombol.disabled = true;
  formStatus.textContent = en ? "Sending..." : "Mengirim...";

  try {
    const respon = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: new FormData(contactForm),
    });
    const hasil = await respon.json();
    if (!hasil.success) throw new Error(hasil.message);

    formStatus.textContent = en ? "Message sent. Thank you!" : "Pesan terkirim. Terima kasih!";
    contactForm.reset();
  } catch (error) {
    console.error(error);
    formStatus.textContent = en ? "Failed to send. Please try again." : "Gagal mengirim. Coba lagi.";
  } finally {
    tombol.disabled = false;
  }
});

// Image Viewer (section Project)
const viewer = document.createElement("dialog");
viewer.style.cssText = "width:100vw;height:100vh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:rgba(0,0,0,0.92)";
viewer.innerHTML = `
    <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;cursor:zoom-out">
        <button type="button" aria-label="Tutup"
            style="position:absolute;top:16px;right:24px;color:white;font-size:36px;cursor:pointer">&times;</button>
        <img style="max-width:92%;max-height:88%;object-fit:contain;border-radius:8px">
    </div>`;
document.body.appendChild(viewer);

const viewerImg = viewer.querySelector("img");

document.querySelectorAll("#project img").forEach((gambar) => {
  gambar.style.cursor = "zoom-in";
  gambar.addEventListener("click", () => {
    viewerImg.src = gambar.src;
    viewerImg.alt = gambar.alt;
    viewer.showModal();
    document.body.style.overflow = "hidden";
  });
});

// Klik di mana saja untuk menutup
viewer.addEventListener("click", () => viewer.close());
viewer.addEventListener("close", () => (document.body.style.overflow = ""));

// Mode High Contrast
const contrastToggle = document.getElementById("contrast-toggle");

function aturKontras(aktif) {
  document.documentElement.classList.toggle("kontras", aktif);
  contrastToggle.setAttribute("aria-pressed", aktif);
  localStorage.setItem("kontras", aktif ? "ya" : "tidak");
}

contrastToggle.addEventListener("click", () => {
  aturKontras(!document.documentElement.classList.contains("kontras"));
});

aturKontras(localStorage.getItem("kontras") === "ya");

// Scroll Reveal
const bolehAnimasi = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (bolehAnimasi) {
  const pengamat = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.style.opacity = "1";
        entry.target.style.transform = "none";
        pengamat.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -80px 0px" },
  );

  document.querySelectorAll("section:not(#home) > .container").forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(60px)";
    el.style.transition = "opacity 0.8s ease, transform 0.8s ease";
    pengamat.observe(el);
  });
}
