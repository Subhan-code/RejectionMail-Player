document.addEventListener('DOMContentLoaded', () => {

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.hidden').forEach((el) => {
        observer.observe(el);
    });

    // Demo Interactive logic
    const demoBtn = document.getElementById('demo-btn');
    const audioEl = document.getElementById('demo-audio');
    const emailMockup = document.querySelector('.email-mockup');
    const soundWave = document.getElementById('sound-wave');
    const btnText = demoBtn.querySelector('.text');
    const btnIcon = demoBtn.querySelector('.icon');

    demoBtn.addEventListener('click', () => {

        // 1. Simulate extension scanning
        btnText.innerText = "Extension Scanning...";
        btnIcon.innerText = "Scan";
        emailMockup.classList.add('scanning');

        setTimeout(() => {
            // 2. Play Audio after "scan" completes
            audioEl.currentTime = 0;
            audioEl.play().catch(error => {
                console.error("Audio playback failed:", error);
                alert("Browser policy blocked audio. Please double click or interact more.");
            });

            // 3. UI Updates indicating sound playing
            btnText.innerText = "Rejection Detected!";
            btnIcon.innerText = "Audio";
            demoBtn.style.background = "linear-gradient(135deg, #ffffff, #666666)";
            demoBtn.style.color = "#000000"; // Ensure text is visible on light bg
            demoBtn.style.borderColor = "transparent";

            soundWave.classList.add('playing');
            emailMockup.classList.add('detected');

            // Reset after sound finishes playing roughly (or setting a timeout)
            setTimeout(() => {
                emailMockup.classList.remove('scanning');
                emailMockup.classList.remove('detected');
                soundWave.classList.remove('playing');

                btnText.innerText = "Simulate Opening Email";
                btnIcon.innerText = "Play";
                demoBtn.style.background = "";
                demoBtn.style.color = "";
                demoBtn.style.borderColor = "";
            }, 3000); // 3 seconds is roughly enough time for the sound effect

        }, 800); // 800ms of "scanning" animation

    });

    // Fetch GitHub Stars
    // REPO_ID FORMAT: "username/repository"
    const GITHUB_REPO = "SyedSubhan/rejection-sound-extension"; // Placeholder - update this!

    async function fetchGitHubStars() {
        const starCountEl = document.getElementById('repo-star-count');

        try {
            const response = await fetch(`https://api.github.com/repos/${GITHUB_REPO}`);

            if (!response.ok) {
                // Return gracefully if API fails or rate limits
                console.warn("Failed to fetch GitHub stars");
                return;
            }

            const data = await response.json();
            const stars = data.stargazers_count;

            if (stars !== undefined) {
                // Formatting logically: 1.2k for thousands
                let formattedStars = stars.toString();
                if (stars >= 1000) {
                    formattedStars = (stars / 1000).toFixed(1) + 'k';
                }

                starCountEl.innerText = formattedStars;
                starCountEl.title = `${stars} total stars`;
                starCountEl.style.display = 'inline-flex';
            }
        } catch (error) {
            console.error("Error fetching stars:", error);
        }
    }

    // Initiate fetch
    fetchGitHubStars();
});
