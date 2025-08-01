(function () {
    let messageEl = null;
    let rocketEl = null;
    let nearMoon = false;

    function createElement(content, styles) {
        const el = document.createElement('div');
        el.textContent = content;
        Object.assign(el.style, styles);
        return el;
    }

    Object.assign(document.body.style, {
        backgroundColor: 'black',
        margin: '0',
        padding: '0',
        height: '100vh',
        overflow: 'hidden',
        position: 'absolute',
        width: '100%',
        color: 'white'
    });

    function createStars(qtd = 150) {
        for (let i = 0; i < qtd; i++) {
            const star = document.createElement('div');
            Object.assign(star.style, {
                position: 'absolute',
                width: `${Math.random() * 2 + 1}px`,
                height: `${Math.random() * 2 + 1}px`,
                borderRadius: '50%',
                backgroundColor: 'white',
                top: `${Math.random() * window.innerHeight}px`,
                left: `${Math.random() * window.innerWidth}px`,
                animation: `twinkle ${Math.random() * 2 + 1}s infinite alternate`
            });
            document.body.appendChild(star);
        }
    }

    createStars();

    function createExplosion(x, y) {
        for (let i = 0; i < 6; i++) {
            const offsetX = Math.random() * 40 - 20;
            const offsetY = Math.random() * 40 - 20;
            const fire = createElement('🔥', {
                position: 'absolute',
                fontSize: `${Math.random() * 30 + 15}px`,
                opacity: Math.random() * 0.5 + 0.5,
                left: `${x + offsetX}px`,
                top: `${y + offsetY}px`,
                animation: 'flame-fade 3s forwards',
                pointerEvents: 'none',
            });
            document.body.appendChild(fire);
            setTimeout(() => fire.remove(), 3000);
        }
    }

    function createRocketFlame(x, y) {
        const flame = createElement('🔥', {
            position: 'absolute',
            fontSize: '20px',
            left: `${x - 5}px`,
            top: `${y + 30}px`,
            opacity: '1',
            pointerEvents: 'none',
            animation: 'flame-fade 3s forwards',
        });
        document.body.appendChild(flame);
        setTimeout(() => flame.remove(), 3000);
    }

    function handleMouseMove(event) {
        const x = event.pageX;
        const y = event.pageY;

        if (!rocketEl) {
            rocketEl = createElement('🚀', {
                position: 'absolute',
                fontSize: '50px',
                pointerEvents: 'none'
            });
            document.body.appendChild(rocketEl);
        }

        rocketEl.style.left = `${x - 25}px`;
        rocketEl.style.top = `${y - 40}px`;

        createRocketFlame(x, y);
        checkRocketNearMoon(x, y);
    }

    function checkRocketNearMoon(rocketX, rocketY) {
        const moonX = window.innerWidth - 170;
        const moonY = 170;
        const dist = Math.hypot(rocketX - moonX, rocketY - moonY);

        if (dist < 100) {
            if (!nearMoon) {
                showMessage();
                nearMoon = true;
            }
        } else {
            if (nearMoon) {
                hideMessage();
                nearMoon = false;
            }
        }
    }

    function showMessage() {
        if (!messageEl) {
            messageEl = createElement('Um pequeno passo para o homem, um grande salto para a humanidade.', {
                position: 'absolute',
                fontSize: '30px',
                color: 'white',
                left: '50%',
                top: '70%',
                transform: 'translateX(-50%)',
                textAlign: 'center',
                opacity: '0',
                animation: 'message-animation 1s forwards',
                pointerEvents: 'none'
            });
            document.body.appendChild(messageEl);
        }
    }

    function hideMessage() {
        if (messageEl) {
            messageEl.remove();
            messageEl = null;
        }
    }

    function addMoon() {
        const moon = createElement('', {
            position: 'absolute',
            width: '150px',
            height: '150px',
            borderRadius: '50%',
            backgroundColor: 'white',
            top: '20px',
            right: '20px',
            pointerEvents: 'none',
        });
        document.body.appendChild(moon);
    }

    function addLaunchBase() {
        const base = createElement('', {
            position: 'absolute',
            bottom: '20px',
            left: '20px',
            width: '200px',
            height: '100px',
            backgroundColor: 'gray',
            borderRadius: '5px',
            border: '2px solid #444',
            boxShadow: '0 0 10px rgba(255,255,255,0.2)'
        });
        document.body.appendChild(base);

        const tower = createElement('', {
            position: 'absolute',
            bottom: '120px',
            left: '50px',
            width: '20px',
            height: '100px',
            backgroundColor: '#666',
            boxShadow: '2px 0 5px rgba(255,255,255,0.1)'
        });
        document.body.appendChild(tower);

        for (let i = 0; i < 4; i++) {
            const bar = createElement('', {
                position: 'absolute',
                bottom: `${125 + i * 20}px`,
                left: '50px',
                width: '20px',
                height: '2px',
                backgroundColor: '#ccc',
                transform: 'rotate(45deg)',
                transformOrigin: 'left'
            });
            document.body.appendChild(bar);
        }

        const dome = createElement('', {
            position: 'absolute',
            bottom: '90px',
            left: '100px',
            width: '50px',
            height: '50px',
            backgroundColor: '#555',
            borderRadius: '10px',
            boxShadow: '0 0 5px white',
        });
        document.body.appendChild(dome);

        for (let i = 0; i < 2; i++) {
            const win = createElement('', {
                position: 'absolute',
                bottom: '105px',
                left: `${110 + i * 20}px`,
                width: '10px',
                height: '10px',
                backgroundColor: 'lightblue',
                borderRadius: '2px',
                boxShadow: '0 0 5px cyan',
            });
            document.body.appendChild(win);
        }

        const light = createElement('', {
            position: 'absolute',
            bottom: '145px',
            left: '108px',
            width: '10px',
            height: '10px',
            backgroundColor: 'red',
            borderRadius: '50%',
            boxShadow: '0 0 10px red',
            animation: 'blink 1s infinite',
        });
        document.body.appendChild(light);
    }

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('click', (e) => {
        createExplosion(e.pageX, e.pageY);
        createRocketFlame(e.pageX, e.pageY);
    });

    const css = document.createElement('style');
    css.innerText = `
        @keyframes flame-fade {
            0% { opacity: 1; }
            100% { opacity: 0; }
        }

        @keyframes message-animation {
            0% { opacity: 0; }
            100% { opacity: 1; }
        }

        @keyframes twinkle {
            0% { opacity: 0.1; }
            100% { opacity: 1; }
        }

        @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
        }
    `;
    document.head.appendChild(css);

    addMoon();
    addLaunchBase();
})();
