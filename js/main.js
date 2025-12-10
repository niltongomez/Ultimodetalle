window.addEventListener('DOMContentLoaded', function() {
var doc=document,flower=doc.querySelector('.flower'),petalPartMarkup='<div class="box"><div class="shape"></div></div>',maxParts=20,maxPetals=6,partsFontStep=25/maxParts;

// Array de paletas de colores para los pétalos
var colorPalettes = [
  {base: 320, variation: 30, name: 'Rosa'},
  {base: 200, variation: 30, name: 'Azul'},
  {base: 280, variation: 30, name: 'Púrpura'},
  {base: 30, variation: 30, name: 'Naranja'},
  {base: 140, variation: 30, name: 'Verde'},
  {base: 350, variation: 20, name: 'Rojo'}
];
var currentPaletteIndex = 0;

createFlower();function createFlower(){var angle=360/maxPetals;for(var i=0;i<maxPetals;i++){var petal=createPetal(),currAngle=angle*i+'deg',transform='transform: rotateY('+currAngle+') rotateX(-30deg) translateZ(9vmin)';petal.setAttribute('style',transform);petal.setAttribute('data-petal-index', i);petal.style.cursor = 'pointer';petal.addEventListener('click', changePetalColor);flower.appendChild(petal);}}function createPetal(){var box=createBox(null,0),petal=doc.createElement('div');petal.classList.add('petal');for(var i=1;i<=maxParts;i++){box=createBox(box,i);}petal.appendChild(box);return petal;}function createBox(box,pos){var fontSize=partsFontStep*(maxParts-pos)+'vmin',half=maxParts/2,bright='50';if(pos<half+1){fontSize=partsFontStep*pos+'vmin';}else{bright=10+40/half*(maxParts-pos);}var palette=colorPalettes[currentPaletteIndex];var baseHue=palette.base,hueVariation=palette.variation,saturation=70+(20*pos/maxParts),color='hsl('+(baseHue+(hueVariation*pos/maxParts))+', '+saturation+'%, '+bright+'%)',newShape=doc.createElement('div');newShape.classList.add('shape');var newBox=doc.createElement('div');newBox.classList.add('box');newBox.setAttribute('style','color: '+color+';font-size: '+fontSize);if(box)newBox.appendChild(box);newBox.appendChild(newShape);return newBox;}

// Función para cambiar color del pétalo
function changePetalColor(e) {
  e.stopPropagation();
  currentPaletteIndex = (currentPaletteIndex + 1) % colorPalettes.length;
  var petal = e.currentTarget;
  var boxes = petal.querySelectorAll('.box');
  boxes.forEach(function(box, index) {
    var pos = index + 1;
    var fontSize = partsFontStep * (maxParts - pos) + 'vmin';
    var half = maxParts / 2;
    var bright = '50';
    if (pos < half + 1) {
      fontSize = partsFontStep * pos + 'vmin';
    } else {
      bright = 10 + 40 / half * (maxParts - pos);
    }
    var palette = colorPalettes[currentPaletteIndex];
    var saturation = 70 + (20 * pos / maxParts);
    var color = 'hsl(' + (palette.base + (palette.variation * pos / maxParts)) + ', ' + saturation + '%, ' + bright + '%)';
    box.style.color = color;
  });
  // Efecto visual de click
  petal.style.transform = petal.style.transform + ' scale(1.15)';
  setTimeout(function() {
    petal.style.transform = petal.style.transform.replace(' scale(1.15)', '');
  }, 200);
}

function drawGalaxy(){var canvas=document.getElementById('galaxy-canvas');if(!canvas)return;var ctx=canvas.getContext('2d');function resize(){canvas.width=window.innerWidth;canvas.height=window.innerHeight;}resize();window.addEventListener('resize',resize);var stars=[],numStars=120;for(var i=0;i<numStars;i++){stars.push({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:Math.random()*1.5+0.5,dx:(Math.random()-0.5)*0.7,dy:(Math.random()-0.5)*0.7,alpha:Math.random()*0.5+0.5});}function animate(){ctx.clearRect(0,0,canvas.width,canvas.height);for(var i=0;i<stars.length;i++){var s=stars[i];ctx.save();ctx.globalAlpha=s.alpha;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fillStyle='rgba(255,182,193,0.9)';ctx.shadowColor='#ffb6d5';ctx.shadowBlur=2;ctx.fill();ctx.restore();s.x+=s.dx;s.y+=s.dy;if(s.x<0||s.x>canvas.width)s.dx*=-1;if(s.y<0||s.y>canvas.height)s.dy*=-1;}requestAnimationFrame(animate);}animate();}document.addEventListener('DOMContentLoaded',drawGalaxy);
  var mainContent = document.getElementById('main-content');
  if (mainContent) mainContent.style.display = '';
  // Efecto typing en el botón al inicio
  var startBtn = document.getElementById('start-btn');
  var btnText = 'Haz click aquí';
  startBtn.textContent = '';
  startBtn.disabled = true;
  let iBtn = 0;
  
  function typeBtn() {
    if (iBtn < btnText.length) {
      startBtn.textContent += btnText.charAt(iBtn);
      iBtn++;
      setTimeout(typeBtn, 90);
    } else {
      startBtn.disabled = false;
    }
  }
  typeBtn();
  
  // Followers - Cambiar mensajes
  const messages = [
    'Esta flor es para ti',
    'Gracias por los buenos momentos',
    'Fuiste importante en mi vida',
    'Te deseo lo mejor siempre',
    'Que seas muy feliz ❤️'
  ];
  
  var wrapper = document.querySelector('.wrapper');
  var msg = document.querySelector('.flower-message');
  
  // Centra el contenedor con JS
  var container = document.getElementById('start-btn-container');
  container.style.position = 'fixed';
  container.style.top = '50%';
  container.style.left = '50%';
  container.style.transform = 'translate(-50%,-50%)';
  container.style.zIndex = '100';

  startBtn.addEventListener('click', function() {
    // Detect mobile (screen width <= 600px)
    var isMobile = window.innerWidth <= 600;
    // Eliminado loader móvil
    var introText = document.querySelector('.intro-text');
    if (introText) introText.style.display = 'none';
    container.style.display = 'none';
    wrapper.style.display = '';
    // Crear mariposas 2D
    createButterflies();
    // Inicializar mariposas 3D
    import('./butterflies-3d.js').then(module => {
      module.initButterflies3D();
    });
    // Reproducir música
    var music = document.getElementById('bg-music');
    if (music) {
      music.currentTime = 0;
      var playPromise = music.play();
      if (playPromise !== undefined) {
        playPromise.catch(function(error) {
          alert('No se pudo reproducir la música. Verifica el archivo o permisos del navegador.');
        });
      }
    }
    // Mostrar el canvas de galaxia después de 2 segundos
    setTimeout(function() {
      var galaxyCanvas = document.getElementById('galaxy-canvas');
      galaxyCanvas.style.display = '';
      galaxyCanvas.width = window.innerWidth;
      galaxyCanvas.height = window.innerHeight;
      var ctx = galaxyCanvas.getContext('2d');
        var numDots = isMobile ? 3 : 60;
      var dots = [];
      var dotsToAdd = 0;
      var minDotSize = isMobile ? 0.5 : 0.7;
      var maxDotSize = isMobile ? 1.1 : 1.7;

      // Web Audio API para analizar el volumen
      var audio = document.getElementById('bg-music');
      var audioCtx, analyser, dataArray;
      if (window.AudioContext && audio) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        var source = audioCtx.createMediaElementSource(audio);
        analyser = audioCtx.createAnalyser();
        source.connect(analyser);
        analyser.connect(audioCtx.destination);
        analyser.fftSize = 64;
        dataArray = new Uint8Array(analyser.frequencyBinCount);
      }

      function addDot() {
        if (dotsToAdd < numDots) {
          let angle = Math.random() * 2 * Math.PI;
          let radius = Math.random() * (galaxyCanvas.width/2.2);
          let x = galaxyCanvas.width/2 + Math.cos(angle) * radius;
          let y = galaxyCanvas.height/2 + Math.sin(angle) * radius;
          let speed = 0.2 + Math.random() * 0.7;
          let dir = Math.random() * 2 * Math.PI;
          let dotSize = minDotSize + Math.random() * (maxDotSize - minDotSize);
          dots.push({x, y, r: dotSize, dx: Math.cos(dir)*speed, dy: Math.sin(dir)*speed, alpha: 0.5+Math.random()*0.5});
          dotsToAdd++;
          setTimeout(addDot, 10); // speed of appearance optimizada
        }
      }
      addDot();
      function animateGalaxy() {
        ctx.clearRect(0, 0, galaxyCanvas.width, galaxyCanvas.height);
        let hue = 55; // amarillo
        let speedFactor = 1;
        if (analyser && dataArray) {
          analyser.getByteFrequencyData(dataArray);
          let avg = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;
          speedFactor = 0.7 + (avg / 255) * 2.5;
        }
        for (let dot of dots) {
          ctx.beginPath();
          ctx.arc(dot.x, dot.y, dot.r, 0, 2*Math.PI);
          ctx.fillStyle = `hsla(${hue}, 80%, 70%, ${dot.alpha})`;
          ctx.shadowColor = `hsla(${hue},80%,70%,0.5)`;
          ctx.shadowBlur = 1; // Menos blur para mejor rendimiento
          ctx.fill();
          dot.x += dot.dx * speedFactor;
          dot.y += dot.dy * speedFactor;
          if (dot.x < 0) dot.x = galaxyCanvas.width;
          if (dot.x > galaxyCanvas.width) dot.x = 0;
          if (dot.y < 0) dot.y = galaxyCanvas.height;
          if (dot.y > galaxyCanvas.height) dot.y = 0;
        }
        requestAnimationFrame(animateGalaxy);
      }
      setTimeout(function() {
        galaxyCanvas.style.opacity = '1';
      }, 50);
      animateGalaxy();
    }, 2000);

    if (isMobile) {
      // En móvil, mostrar loader hasta que todo esté listo
      msg.style.display = '';
      msg.style.opacity = 0;
      setTimeout(function() {
        msg.style.opacity = 1;
        let current = 0;
        function typeText(text, cb) {
          msg.textContent = '';
          let i = 0;
          function type() {
            if (i < text.length) {
              msg.textContent += text.charAt(i);
              i++;
              setTimeout(type, 90);
            } else if (cb) {
              setTimeout(cb, 1000);
            }
          }
          type();
        }
        function showNext() {
          if (current < messages.length) {
            typeText(messages[current], function() {
              current++;
              showNext();
            });
          } else {
            if (typeof animateHeart === 'function') animateHeart();
          }
        }
        showNext();
        function animateHeart() {
          var heartCenterX = galaxyCanvas.width / 2;
          var heartCenterY = msg.getBoundingClientRect().bottom - galaxyCanvas.getBoundingClientRect().top + 80;
          var heartSize = Math.min(galaxyCanvas.width, galaxyCanvas.height) / 7;
          var heartPositions = [];
          for (let i = 0; i < dots.length; i++) {
            let t = Math.PI * 2 * (i / dots.length);
            let x = heartCenterX + heartSize * 16 * Math.pow(Math.sin(t), 3);
            let y = heartCenterY - heartSize * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
            heartPositions.push({x, y});
          }
          let steps = 14;
          let step = 0;
          function moveDotsToHeart() {
            for (let i = 0; i < dots.length; i++) {
              let dot = dots[i];
              let target = heartPositions[i];
              dot.x += (target.x - dot.x) / (steps - step + 1);
              dot.y += (target.y - dot.y) / (steps - step + 1);
            }
            step++;
            if (step < steps) {
              requestAnimationFrame(moveDotsToHeart);
            }
          }
          moveDotsToHeart();
        }
        // Ocultar loader cuando todo esté listo
        if (mobileLoader) mobileLoader.style.display = 'none';
      }, 1200); // Espera antes de mostrar el texto y ocultar loader
    } else {
      // Desktop: mostrar flor y texto juntos
      msg.style.display = '';
      msg.style.opacity = 1;
      let current = 0;
      function typeText(text, cb) {
        msg.textContent = '';
        let i = 0;
        function type() {
          if (i < text.length) {
            msg.textContent += text.charAt(i);
            i++;
            setTimeout(type, 90);
          } else if (cb) {
            setTimeout(cb, 1000);
          }
        }
        type();
      }
      function showNext() {
        if (current < messages.length) {
          typeText(messages[current], function() {
            current++;
            showNext();
          });
        } else {
          if (typeof animateHeart === 'function') animateHeart();
        }
      }
      showNext();
      function animateHeart() {
        var heartCenterX = galaxyCanvas.width / 2;
        var heartCenterY = msg.getBoundingClientRect().bottom - galaxyCanvas.getBoundingClientRect().top + 80;
        var heartSize = Math.min(galaxyCanvas.width, galaxyCanvas.height) / 7;
        var heartPositions = [];
        for (let i = 0; i < dots.length; i++) {
          let t = Math.PI * 2 * (i / dots.length);
          let x = heartCenterX + heartSize * 16 * Math.pow(Math.sin(t), 3);
          let y = heartCenterY - heartSize * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
          heartPositions.push({x, y});
        }
        let steps = 14;
        let step = 0;
        function moveDotsToHeart() {
          for (let i = 0; i < dots.length; i++) {
            let dot = dots[i];
            let target = heartPositions[i];
            dot.x += (target.x - dot.x) / (steps - step + 1);
            dot.y += (target.y - dot.y) / (steps - step + 1);
          }
          step++;
          if (step < steps) {
            requestAnimationFrame(moveDotsToHeart);
          }
        }
        moveDotsToHeart();
      }
    }
  });

  // Función para crear mariposas
  function createButterflies() {
    var container = document.querySelector('.butterflies-container');
    if (!container) return;
    container.style.display = '';
    
    var numButterflies = window.innerWidth <= 600 ? 3 : 5;
    
    for (var i = 0; i < numButterflies; i++) {
      var butterfly = document.createElement('div');
      butterfly.className = 'butterfly';
      
      var body = document.createElement('div');
      body.className = 'butterfly-body';
      
      var leftWing = document.createElement('div');
      leftWing.className = 'butterfly-wing left';
      
      var rightWing = document.createElement('div');
      rightWing.className = 'butterfly-wing right';
      
      var leftAntenna = document.createElement('div');
      leftAntenna.className = 'butterfly-antenna left';
      
      var rightAntenna = document.createElement('div');
      rightAntenna.className = 'butterfly-antenna right';
      
      butterfly.appendChild(body);
      butterfly.appendChild(leftWing);
      butterfly.appendChild(rightWing);
      butterfly.appendChild(leftAntenna);
      butterfly.appendChild(rightAntenna);
      
      // Posición inicial aleatoria
      var startX = Math.random() * window.innerWidth;
      var startY = Math.random() * window.innerHeight;
      butterfly.style.left = startX + 'px';
      butterfly.style.top = startY + 'px';
      
      container.appendChild(butterfly);
      
      // Animar mariposa
      animateButterfly(butterfly, i);
    }
  }
  
  function animateButterfly(butterfly, index) {
    var x = parseFloat(butterfly.style.left) || 0;
    var y = parseFloat(butterfly.style.top) || 0;
    var speed = 0.5 + Math.random() * 0.5;
    var angle = Math.random() * Math.PI * 2;
    var changeDirectionTimer = 0;
    var changeDirectionInterval = 100 + Math.random() * 100;
    
    function move() {
      changeDirectionTimer++;
      
      if (changeDirectionTimer > changeDirectionInterval) {
        angle += (Math.random() - 0.5) * 0.5;
        changeDirectionTimer = 0;
      }
      
      x += Math.cos(angle) * speed;
      y += Math.sin(angle) * speed;
      
      // Mantener dentro de la pantalla
      if (x < -30) x = window.innerWidth + 30;
      if (x > window.innerWidth + 30) x = -30;
      if (y < -30) y = window.innerHeight + 30;
      if (y > window.innerHeight + 30) y = -30;
      
      butterfly.style.left = x + 'px';
      butterfly.style.top = y + 'px';
      
      // Rotar mariposa en dirección del movimiento
      var rotation = angle * (180 / Math.PI);
      butterfly.style.transform = 'rotate(' + rotation + 'deg)';
      
      requestAnimationFrame(move);
    }
    
    // Delay inicial para que no todas se muevan igual
    setTimeout(move, index * 500);
  }

  // Función para crear arcoíris circular
  function createRainbow() {
    var canvas = document.getElementById('rainbow-canvas');
    if (!canvas) return;
    canvas.style.display = '';
    var ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    var centerX = window.innerWidth / 2;
    var centerY = window.innerHeight / 2;
    var radius = Math.min(window.innerWidth, window.innerHeight) / 3.5;
    var rotation = 0;
    
    function drawRainbow() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      var colors = ['#FF0000', '#FF7F00', '#FFFF00', '#00FF00', '#0000FF', '#4B0082', '#9400D3'];
      var numRings = colors.length;
      
      for (var i = 0; i < numRings; i++) {
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius + (i * 8), 0, Math.PI * 2);
        ctx.strokeStyle = colors[i];
        ctx.lineWidth = 6;
        ctx.globalAlpha = 0.15;
        ctx.shadowColor = colors[i];
        ctx.shadowBlur = 10;
        ctx.stroke();
      }
      
      rotation += 0.002;
      requestAnimationFrame(drawRainbow);
    }
    
    drawRainbow();
    
    window.addEventListener('resize', function() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      centerX = window.innerWidth / 2;
      centerY = window.innerHeight / 2;
      radius = Math.min(window.innerWidth, window.innerHeight) / 3.5;
    });
  }
  
  // Función para crear estrellas fugaces
  function createShootingStars() {
    var canvas = document.getElementById('shooting-stars-canvas');
    if (!canvas) return;
    canvas.style.display = '';
    var ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    var shootingStars = [];
    
    function createStar() {
      var star = {
        x: Math.random() * canvas.width,
        y: -50,
        length: 50 + Math.random() * 80,
        speed: 3 + Math.random() * 4,
        angle: Math.PI / 4 + (Math.random() - 0.5) * 0.3,
        opacity: 1,
        tail: []
      };
      shootingStars.push(star);
    }
    
    function animateShootingStars() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Crear nueva estrella aleatoriamente
      if (Math.random() < 0.02) {
        createStar();
      }
      
      for (var i = shootingStars.length - 1; i >= 0; i--) {
        var star = shootingStars[i];
        
        // Dibujar la estrella
        ctx.save();
        ctx.globalAlpha = star.opacity;
        
        var gradient = ctx.createLinearGradient(
          star.x, star.y,
          star.x - Math.cos(star.angle) * star.length,
          star.y - Math.sin(star.angle) * star.length
        );
        gradient.addColorStop(0, '#ffffff');
        gradient.addColorStop(0.5, '#fffacd');
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(star.x, star.y);
        ctx.lineTo(
          star.x - Math.cos(star.angle) * star.length,
          star.y - Math.sin(star.angle) * star.length
        );
        ctx.stroke();
        
        // Dibujar punto brillante
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = '#ffffff';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(star.x, star.y, 2, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
        
        // Actualizar posición
        star.x += Math.cos(star.angle) * star.speed;
        star.y += Math.sin(star.angle) * star.speed;
        star.opacity -= 0.01;
        
        // Eliminar si sale de la pantalla o se desvanece
        if (star.y > canvas.height + 100 || star.x > canvas.width + 100 || star.opacity <= 0) {
          shootingStars.splice(i, 1);
        }
      }
      
      requestAnimationFrame(animateShootingStars);
    }
    
    animateShootingStars();
    
    window.addEventListener('resize', function() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });
  }
  
  // Función para crear hojas volando
  function createLeaves() {
    var container = document.querySelector('.leaves-container');
    if (!container) return;
    container.style.display = '';
    
    var numLeaves = window.innerWidth <= 600 ? 5 : 10;
    
    for (var i = 0; i < numLeaves; i++) {
      setTimeout(function(index) {
        var leaf = document.createElement('div');
        leaf.className = 'leaf';
        
        var startX = Math.random() * window.innerWidth;
        var duration = 8 + Math.random() * 6;
        var delay = Math.random() * 5;
        var size = 0.7 + Math.random() * 0.6;
        
        leaf.style.left = startX + 'px';
        leaf.style.top = '-50px';
        leaf.style.animationDuration = duration + 's';
        leaf.style.animationDelay = delay + 's';
        leaf.style.transform = 'scale(' + size + ')';
        
        container.appendChild(leaf);
        
        // Movimiento horizontal con viento
        var windX = startX;
        var windSpeed = (Math.random() - 0.5) * 2;
        var windChange = 0;
        
        function updateLeafPosition() {
          if (leaf.parentNode) {
            windChange += (Math.random() - 0.5) * 0.1;
            windSpeed += windChange;
            windSpeed = Math.max(-3, Math.min(3, windSpeed));
            windX += windSpeed;
            
            if (windX < -50) windX = window.innerWidth + 50;
            if (windX > window.innerWidth + 50) windX = -50;
            
            leaf.style.left = windX + 'px';
            requestAnimationFrame(updateLeafPosition);
          }
        }
        updateLeafPosition();
        
        // Recrear hoja cuando termina la animación
        leaf.addEventListener('animationiteration', function() {
          windX = Math.random() * window.innerWidth;
          leaf.style.left = windX + 'px';
        });
      }, i * 800, i);
    }
  }
  
  // Función para cambiar entre tema día y noche
  function initThemeToggle() {
    var toggleBtn = document.getElementById('theme-toggle');
    if (!toggleBtn) return;
    toggleBtn.style.display = '';
    
    var body = document.body;
    // Establecer tema inicial como noche
    body.classList.add('night-theme');
    body.style.transition = 'background 1s ease, background-image 1s ease';
    
    toggleBtn.addEventListener('click', function() {
      if (body.classList.contains('night-theme')) {
        // Cambiar a día
        body.classList.remove('night-theme');
        body.classList.add('day-theme');
        toggleBtn.textContent = '🌙 Noche';
        toggleBtn.style.background = 'rgba(255,255,255,0.5)';
        toggleBtn.style.color = '#333';
        toggleBtn.style.borderColor = 'rgba(255,255,255,0.8)';
      } else {
        // Cambiar a noche
        body.classList.remove('day-theme');
        body.classList.add('night-theme');
        toggleBtn.textContent = '☀️ Día';
        toggleBtn.style.background = 'rgba(255,255,255,0.2)';
        toggleBtn.style.color = '#fff';
        toggleBtn.style.borderColor = 'rgba(255,255,255,0.5)';
      }
    });
  }
});
