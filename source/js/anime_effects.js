// Anime Effects for Hexo Fluid
// Includes: Video Background, Sakura, Cursor Particles

(function() {
  // Configuration
  const config = {
    videos: [
      "https://assets.mixkit.co/videos/preview/mixkit-pink-and-blue-ink-swirl-1188-large.mp4", // Abstract color swirl
      "https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-background-1610-large.mp4" // Stars
    ],
    videoBlur: 0,
    videoBrightness: 100,
    sakura: {
      enable: true,
      count: 50
    },
    cursor: {
      enable: true
    }
  };

  // 1. Video Background
  function initVideoBackground() {
    const banner = document.querySelector('.banner');
    if (!banner) return;

    const video = document.createElement('video');
    video.id = 'banner-video';
    video.autoplay = true;
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    
    let currentVideoIndex = 0;
    video.src = config.videos[currentVideoIndex];

    // Carousel Logic
    video.addEventListener('ended', () => {
      currentVideoIndex = (currentVideoIndex + 1) % config.videos.length;
      video.src = config.videos[currentVideoIndex];
      video.play();
    });

    video.onloadeddata = () => {
      video.classList.add('loaded');
    };

    // Apply Styles
    video.style.filter = `blur(${config.videoBlur}px) brightness(${config.videoBrightness}%)`;

    // Insert as first child
    banner.insertBefore(video, banner.firstChild);
  }

  // 2. Sakura Effect (Simplified)
  function initSakura() {
    if (!config.sakura.enable) return;
    
    const canvas = document.createElement('canvas');
    canvas.id = 'sakura_canvas';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    
    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const petals = [];
    
    class Petal {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height - height;
        this.speed = 1 + Math.random() * 2;
        this.size = Math.random() * 10 + 5;
        this.swing = Math.random() * 2 - 1;
      }
      
      update() {
        this.y += this.speed;
        this.x += Math.sin(this.y * 0.01) + this.swing;
        if (this.y > height) {
          this.y = -20;
          this.x = Math.random() * width;
        }
      }
      
      draw() {
        ctx.beginPath();
        ctx.fillStyle = '#ffc0cb';
        ctx.globalAlpha = 0.7;
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < config.sakura.count; i++) {
      petals.push(new Petal());
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);
      petals.forEach(p => {
        p.update();
        p.draw();
      });
      requestAnimationFrame(animate);
    }

    window.addEventListener('resize', () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    });

    animate();
  }

  // 3. Cursor Particles
  function initCursorParticles() {
    if (!config.cursor.enable) return;

    document.addEventListener('mousemove', (e) => {
      if (Math.random() > 0.8) { // Throttle
        const p = document.createElement('div');
        p.className = 'cursor-particle';
        p.style.left = e.pageX + 'px';
        p.style.top = e.pageY + 'px';
        p.style.width = '5px';
        p.style.height = '5px';
        p.style.background = `hsl(${Math.random() * 360}, 100%, 75%)`;
        p.style.borderRadius = '50%';
        document.body.appendChild(p);
        
        setTimeout(() => p.remove(), 1000);
      }
    });
  }

  // Initialize
  document.addEventListener('DOMContentLoaded', () => {
    initVideoBackground();
    initSakura();
    initCursorParticles();
  });

})();
