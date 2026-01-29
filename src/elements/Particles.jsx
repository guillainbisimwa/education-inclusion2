import { useRef, useEffect } from "react";

export const RoadLikeBackgroundWithWaves = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const width = (canvas.width = window.innerWidth);
    const height = (canvas.height = window.innerHeight);
    const centerX = width / 2; // Horizontal center
    let particlesArray = [];
    const rowCount = 50; // Increase number of rows (depth) to cover full screen
    const waveSpeed = 0.5; // Controls the speed of the wave animation
    let waveOffset = 0; // Offset for the wave movement
    const mouse = { x: null, y: null }; // Track mouse position

    // Track mouse movement
    const handleMouseMove = () => { };

    window.addEventListener("mousemove", handleMouseMove);

    class Particle {
      constructor(x, y, size, initialY) {
        this.x = x;
        this.y = y;
        this.initialY = initialY; // Save the original Y position for wave animation
        this.size = size;
        this.angle = Math.random() * Math.PI * 2; // Random starting angle
        this.rotationSpeed = 0.01 + Math.random() * 0.02; // Random rotation speed
      }

      draw() {
        // Draw particle as a rotated circle
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        ctx.beginPath();
        ctx.arc(0, 0, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = "#4169e1";
        ctx.fill();
        ctx.restore();
      }

      update() {
        // Add a wave motion to the y-coordinate using a sine wave
        this.y = this.initialY + Math.sin((this.x + waveOffset) * 0.05) * 20; // Wave effect

        // Create a simple mouse interaction
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        // Make particles move away from the mouse when it's near
        if (distance < 100) {
          const angle = Math.atan2(dy, dx);
          this.x += Math.cos(angle) * 10;
          this.y += Math.sin(angle) * 10;
        }

        this.angle += this.rotationSpeed; // Update rotation angle
        this.draw();
      }
    }

    function init() {
      particlesArray = [];
      // Create particles that cover the full screen
      for (let row = 0; row < rowCount; row++) {
        const rowScale = 1 - row / rowCount; // Particles shrink as they go up
        const rowY = height - row * 10; // Higher rows are further from the bottom
        const Y = height - 50; // Higher rows are further from the bottom
        const rowWidth = width * rowScale; // Rows get narrower as they go up

        // Create particles across the width of the screen
        for (let i = -10; i <= 10; i++) {
          const x = centerX + (i * rowWidth) / 10; // Horizontal position of each particle
          const size = 4 * rowScale; // Particles shrink with distance
          particlesArray.push(new Particle(x, Y, size, rowY));
        }
      }
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);
      waveOffset += waveSpeed; // Increment wave offset to create movement
      particlesArray.forEach((particle) => particle.update());
      requestAnimationFrame(animate);
    }

    init();
    animate();

    return () => {
      // Cleanup when the component unmounts
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }} />;
};

export default function CustomParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const particlesArray = [];
    const numberOfParticles = 300;

    // Set canvas to full screen
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Particle class
    class Particle {
      constructor(x, y, directionY, size, color) {
        this.x = x;
        this.y = y;
        this.directionY = directionY; // Move only in Y direction
        this.size = size;
        this.color = color;
      }

      // Draw the particle
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);

        // Add blur effect
        ctx.shadowBlur = 10; // Blur size
        ctx.shadowColor = "rgba(255, 255, 255, 0.8)"; // Blur color

        ctx.fillStyle = this.color;
        ctx.fill();

        // Reset shadowBlur after drawing
        ctx.shadowBlur = 0;
      }

      // Update particle position
      update() {
        // Move the particle down (top-to-bottom)
        this.y += this.directionY;

        // If particle goes out of canvas (bottom), reset it to the top
        if (this.y - this.size > canvas.height) {
          this.y = -this.size; // Reset to just above the canvas
          this.x = Math.random() * canvas.width; // Reset to a random x position
        }

        // Re-draw the particle
        this.draw();
      }
    }

    // Create particles
    function init() {
      particlesArray.length = 0;
      for (let i = 0; i < numberOfParticles; i++) {
        const size = Math.random() * 5 + 1;
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const directionY = Math.random() * 5 + 0.5; // Vary speed from 0.5 to 1.5
        const color = "rgba(255, 255, 255, 0.7)"; // White color with slight transparency

        particlesArray.push(new Particle(x, y, directionY, size, color));
      }
    }

    // Animation loop
    function animate() {
      requestAnimationFrame(animate);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesArray.forEach((particle) => {
        particle.update();
      });
    }

    // Initialize the particles and start the animation
    init();
    animate();

    // Handle window resize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init(); // Reinitialize particles
    };
    window.addEventListener("resize", handleResize);

    // Cleanup on component unmount
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return <canvas ref={canvasRef} style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }} />;
}

export function Particles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const particlesArray = [];
    const numberOfParticles = 150;
    const mouse = {
      x: null,
      y: null,
      radius: 100,
    };

    // Set canvas to full screen
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Mouse tracking
    const handleMouseMove = (event) => {
      mouse.x = event.x;
      mouse.y = event.y;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Particle class
    class Particle {
      constructor(x, y, directionX, directionY, size, color) {
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.color = color;
      }

      // Draw the particle
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        ctx.fill();
      }

      // Update particle position
      update() {
        if (this.x + this.size > canvas.width || this.x - this.size < 0) {
          this.directionX = -this.directionX;
        }
        if (this.y + this.size > canvas.height || this.y - this.size < 0) {
          this.directionY = -this.directionY;
        }

        // Mouse collision detection
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < mouse.radius) {
          if (mouse.x < this.x && this.x < canvas.width - this.size * 10) {
            this.x += 3;
          }
          if (mouse.x > this.x && this.x > this.size * 10) {
            this.x -= 3;
          }
          if (mouse.y < this.y && this.y < canvas.height - this.size * 10) {
            this.y += 3;
          }
          if (mouse.y > this.y && this.y > this.size * 10) {
            this.y -= 3;
          }
        }

        this.x += this.directionX;
        this.y += this.directionY;

        // Re-draw the particle
        this.draw();
      }
    }

    // Create particles
    function init() {
      particlesArray.length = 0;
      for (let i = 0; i < numberOfParticles; i++) {
        const size = Math.random() * 5 + 1;
        const x = Math.random() * (canvas.width - size * 2) + size;
        const y = Math.random() * (canvas.height - size * 2) + size;
        const directionX = (Math.random() - 0.5) * 2;
        const directionY = (Math.random() - 0.5) * 2;
        const color = "#166c99";

        particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
      }
    }

    // Connect particles with lines
    function connectParticles() {
      for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
          const dx = particlesArray[a].x - particlesArray[b].x;
          const dy = particlesArray[a].y - particlesArray[b].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            ctx.strokeStyle = `#166c99`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
            ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
            ctx.stroke();
          }
        }

        // Draw lines between mouse and particles
        const dxMouse = mouse.x - particlesArray[a].x;
        const dyMouse = mouse.y - particlesArray[a].y;
        const distanceMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);

        if (distanceMouse < mouse.radius) {
          ctx.strokeStyle = `#166c99`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
    }

    // Animation loop
    function animate() {
      requestAnimationFrame(animate);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesArray.forEach((particle) => {
        particle.update();
      });

      connectParticles();
    }

    // Initialize the particles and start the animation
    init();
    animate();

    // Handle window resize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init(); // Reinitialize particles
    };
    window.addEventListener("resize", handleResize);

    // Cleanup on component unmount
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }} />;
}

export function RainPaticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const particlesArray = [];
    const numberOfParticles = 900;

    // Set canvas to full screen
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Particle class
    class Particle {
      constructor(x, y, directionY, size, color) {
        this.x = x;
        this.y = y;
        this.directionY = directionY; // Move only in Y direction
        this.size = size;
        this.color = color;
      }

      // Draw the particle
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);

        // Add blur effect
        ctx.shadowBlur = 0; // Blur size
        ctx.shadowColor = "rgba(255, 255, 255, 0.8)"; // Blur color

        ctx.fillStyle = this.color;
        ctx.fill();

        // Reset shadowBlur after drawing
        ctx.shadowBlur = 0;
      }

      // Update particle position
      update() {
        // Move the particle down (top-to-bottom)
        this.y += this.directionY;

        // If particle goes out of canvas (bottom), reset it to the top
        if (this.y - this.size > canvas.height) {
          this.y = -this.size; // Reset to just above the canvas
          this.x = Math.random() * canvas.width; // Reset to a random x position
        }

        // Re-draw the particle
        this.draw();
      }
    }

    // Create particles
    function init() {
      particlesArray.length = 0;
      for (let i = 0; i < numberOfParticles; i++) {
        const size = Math.random() * 1.2;
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const directionY = Math.random() * 5 + 7; // Vary speed from 0.5 to 1.5
        const color = "rgba(255, 255, 255, 0.7)"; // White color with slight transparency

        particlesArray.push(new Particle(x, y, directionY, size, color));
      }
    }

    // Animation loop
    function animate() {
      requestAnimationFrame(animate);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesArray.forEach((particle) => {
        particle.update();
      });
    }

    // Initialize the particles and start the animation
    init();
    animate();

    // Handle window resize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init(); // Reinitialize particles
    };
    window.addEventListener("resize", handleResize);

    // Cleanup on component unmount
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return <canvas ref={canvasRef} style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }} />;
}

export function WaterParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const particlesArray = [];
    const numberOfParticles = 300;

    // Set canvas to full screen
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Particle class
    class Particle {
      constructor(x, y, directionY, directionX, size, color) {
        this.x = x;
        this.y = y;
        this.directionY = directionY; // Move vertically
        this.directionX = directionX; // Drift horizontally
        this.size = size;
        this.color = color;
      }

      // Draw the particle
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);

        // Add blur effect to create a water-like glow
        ctx.shadowBlur = 15;
        ctx.shadowColor = "rgba(173, 216, 230, 0.7)"; // Light cyan glow

        ctx.fillStyle = this.color;
        ctx.fill();

        // Reset shadowBlur after drawing
        ctx.shadowBlur = 0;
      }

      // Update particle position
      update() {
        // Slight horizontal drift
        this.x += this.directionX;

        // Move particle down (top-to-bottom), simulating gravity
        this.y += this.directionY;

        // If particle goes out of canvas (bottom), reset it to the top
        if (this.y - this.size > canvas.height) {
          this.y = -this.size; // Reset to just above the canvas
          this.x = Math.random() * canvas.width; // Reset to a random x position
          this.directionY = Math.random() * 2 + 1; // Random vertical speed again
        }

        // Re-draw the particle
        this.draw();
      }
    }

    // Create particles
    function init() {
      particlesArray.length = 0;
      for (let i = 0; i < numberOfParticles; i++) {
        const size = Math.random() * 5 + 2; // Larger size range
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const directionY = Math.random() * 2 + 1; // Adjust falling speed
        const directionX = (Math.random() - 0.5) * 1; // Random horizontal drift
        const color = `rgba(${Math.random() * 100 + 150}, ${Math.random() * 100 + 150}, 255, 0.7)`; // Blue shades

        particlesArray.push(new Particle(x, y, directionY, directionX, size, color));
      }
    }

    // Animation loop
    function animate() {
      requestAnimationFrame(animate);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesArray.forEach((particle) => {
        particle.update();
      });
    }

    // Initialize the particles and start the animation
    init();
    animate();

    // Handle window resize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init(); // Reinitialize particles on resize
    };
    window.addEventListener("resize", handleResize);

    // Cleanup on component unmount
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return <canvas ref={canvasRef} style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }} />;
}

export function StarParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const particlesArray = [];
    const numberOfParticles = 150;

    // Set canvas to full screen
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Particle class with star shape
    class Particle {
      constructor(x, y, directionY, size, color) {
        this.x = x;
        this.y = y;
        this.directionY = directionY; // Move only in Y direction
        this.size = size;
        this.color = color;
      }

      // Draw a star shape
      drawStar(cx, cy, spikes, outerRadius, innerRadius) {
        let rot = (Math.PI / 2) * 3;
        let x = cx;
        let y = cy;
        let step = Math.PI / spikes;

        ctx.beginPath();
        ctx.moveTo(cx, cy - outerRadius);
        for (let i = 0; i < spikes; i++) {
          x = cx + Math.cos(rot) * outerRadius;
          y = cy + Math.sin(rot) * outerRadius;
          ctx.lineTo(x, y);
          rot += step;

          x = cx + Math.cos(rot) * innerRadius;
          y = cy + Math.sin(rot) * innerRadius;
          ctx.lineTo(x, y);
          rot += step;
        }
        ctx.lineTo(cx, cy - outerRadius);
        ctx.closePath();
        ctx.fillStyle = this.color;
        ctx.fill();
      }

      // Update particle position and redraw the star
      update() {
        this.y += this.directionY;
        if (this.y - this.size > canvas.height) {
          this.y = -this.size;
          this.x = Math.random() * canvas.width;
        }
        this.drawStar(this.x, this.y, 5, this.size, this.size / 2); // Draw a star with 5 spikes
      }
    }

    // Create particles
    function init() {
      particlesArray.length = 0;
      for (let i = 0; i < numberOfParticles; i++) {
        const size = Math.random() * 5 + 2;
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const directionY = Math.random() * 2 + 0.5; // Vary speed
        const color = `rgba(255, 255, 255, 0.8)`; // White color with slight transparency

        particlesArray.push(new Particle(x, y, directionY, size, color));
      }
    }

    // Animation loop
    function animate() {
      requestAnimationFrame(animate);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesArray.forEach((particle) => {
        particle.update();
      });
    }

    // Initialize the particles and start the animation
    init();
    animate();

    // Handle window resize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init(); // Reinitialize particles
    };
    window.addEventListener("resize", handleResize);

    // Cleanup on component unmount
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return <canvas ref={canvasRef} style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }} />;
}
