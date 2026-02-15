var juego = new Phaser.Game(1280, 700, Phaser.CANVAS, 'canvas');

// ==========================================
// ESTADO: MENÚ
// ==========================================
var MenuEdo = {
    preload: function() {
        juego.stage.backgroundColor = "#111111";
        juego.load.image('fondoPiramide', 'img/Piramide.png');
        juego.load.image('personajeTira', 'img/personaje.png'); 
        juego.load.audio('roluki', 'audio/roluki.mp3');
    },

    create: function() {
        var estiloTitulo = { font: "bold 60px Arial", fill: "#ffffff" };
        var txt = juego.add.text(juego.world.centerX, 200, "SISTEMA DE CONTROL", estiloTitulo);
        txt.anchor.setTo(0.5);

        var bmd = juego.add.bitmapData(300, 80);
        bmd.ctx.fillStyle = "#00ff00"; 
        bmd.ctx.fillRect(0, 0, 300, 80);
        
        this.btnEntrar = juego.add.sprite(juego.world.centerX, 450, bmd);
        this.btnEntrar.anchor.setTo(0.5);
        this.btnEntrar.inputEnabled = true;

        var txtBtn = juego.add.text(juego.world.centerX, 450, "ENTRAR", { font: "bold 35px Arial", fill: "#000" });
        txtBtn.anchor.setTo(0.5);

        this.btnEntrar.events.onInputDown.add(function() {
            juego.state.start('edouno');
        }, this);
    }
};

// ==========================================
// ESTADO: JUEGO
// ==========================================
var PrimerEdo = {
    create: function() {
        // 1. FONDO
        this.fondo = juego.add.image(0, 0, 'fondoPiramide');
        this.fondo.width = 1280;
        this.fondo.height = 700;

        this.music = juego.add.audio('roluki');
        this.music.addMarker('Intro', 0, 3.7, 1, true);
        this.music.play('Intro');

        // 2. PERSONAJE ÚNICO (SIN SOBRAS DEL OTRO)
        this.p1 = juego.add.sprite(100, 580, 'personajeTira');
        this.p1.anchor.setTo(0.5);
        this.p1.scale.setTo(1.5);

        // CONFIGURACIÓN DE VISOR ESTRICTO
        this.frameAncho = 114; 
        this.frameActual = 0;
        this.tiempoSiguiente = 0;
        this.direccion = 1;

        // Definimos un recorte aún más estrecho (95px) para garantizar limpieza total
        this.rect = new Phaser.Rectangle(0, 0, 95, 100); 
        this.p1.crop(this.rect);

        // 3. BOTONES
        this.crearBoton(juego.world.centerX - 120, 650, "PLAY", "#1e5d1b", function() {
            if(!this.music.isPlaying) this.music.play('Intro');
        });
        this.crearBoton(juego.world.centerX, 650, "STOP", "#730c0c", function() {
            this.music.stop();
        });
        this.crearBoton(juego.world.centerX + 120, 650, "RESET", "#1e04cb", function() {
            this.p1.x = 100;
            this.direccion = 1;
            this.p1.scale.x = 1.5;
        });
    },

    crearBoton: function(x, y, label, color, accion) {
        var bmd = juego.add.bitmapData(100, 35);
        bmd.ctx.fillStyle = color;
        bmd.ctx.fillRect(0, 0, 100, 35);
        var btn = juego.add.sprite(x, y, bmd);
        btn.anchor.setTo(0.5);
        btn.inputEnabled = true;
        btn.events.onInputDown.add(accion, this);
        juego.add.text(x, y, label, { font: "bold 14px Arial", fill: "#fff" }).anchor.setTo(0.5);
    },

    update: function() {
        // MOVIMIENTO Y REBOTE AUTOMÁTICO
        var vel = 3;
        this.p1.x += (vel * this.direccion);

        if (this.p1.x >= 1200) {
            this.direccion = -1;
            this.p1.scale.x = -1.5;
        } else if (this.p1.x <= 80) {
            this.direccion = 1;
            this.p1.scale.x = 1.5;
        }

        // ANIMACIÓN (DESPLAZAMIENTO DEL VISOR)
        if (juego.time.now > this.tiempoSiguiente) {
            this.frameActual++;
            if (this.frameActual > 7) this.frameActual = 0;

            // Calculamos el inicio del frame y le sumamos un pequeño offset (10px) 
            // para centrar al personaje y dejar las sobras fuera del recorte.
            this.rect.x = (this.frameActual * this.frameAncho) + 10;
            
            this.p1.updateCrop();

            this.tiempoSiguiente = juego.time.now + 100;
        }
    }
};

juego.state.add('menu', MenuEdo);
juego.state.add('edouno', PrimerEdo);
juego.state.start('menu');