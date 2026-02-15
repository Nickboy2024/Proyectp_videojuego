var juego = new Phaser.Game(1280, 700, Phaser.CANVAS, 'canvas');

var PrimerEdo = {
    preload: function() {
        juego.load.image('fondoNubes', 'img/fondo.jpg.jpeg');
        juego.load.audio('roluki', 'audio/roluki.mp3');
        juego.load.spritesheet('personajes', 'img/personaje2.png', 64, 64);
        // Nota: Si tienes una imagen para botones, cárgala aquí. 
        // Por ahora usaré gráficos generados para que el código funcione de inmediato.
    },

    create: function() {
        this.fondo = juego.add.tileSprite(0, 0, 1280, 700, 'fondoNubes');

        this.music = juego.add.audio('roluki');
        this.music.addMarker('Intro', 0, 3.7, 1, true);
        juego.input.onDown.addOnce(function() { this.music.play('Intro'); }, this);

        // --- PERSONAJES ---
        this.p1 = this.crearAnimacion(1250, 40, [9, 10, 11, 12, 13, 14, 15, 16, 17]);
        this.p2 = this.crearAnimacion(40, 40, [18, 19, 20, 21, 22, 23, 24, 25, 26]);
        this.p3 = this.crearAnimacion(40, 660, [27, 28, 29, 30, 31, 32, 33, 34, 35]);
        this.p4 = this.crearAnimacion(1240, 660, [0, 1, 2, 3, 4, 5, 6, 7, 8]);

        // --- TEXTOS ---
        var estiloNombre = { font: "bold 65px Arial", fill: "#e22d2d" };
        var tNombre = juego.add.text(juego.world.centerX, juego.world.centerY - 50, 'Nicolas Giles Calva', estiloNombre);
        tNombre.anchor.setTo(0.5);
        tNombre.setShadow(4, 4, "#000000", 3);

        juego.add.text(20, 20, "Panel v1.0", { font: "18px Monaco", fill: "#8e0495ff" });
        juego.add.text(1260, 20, "ESCENARIO NUBES", { font: "bold 20px Arial", fill: "#333" }).anchor.setTo(1, 0);
        juego.add.text(1050, 500, "DISEÑO WEB", { font: "bold 30px Arial", fill: "#ee1818ff" }).anchor.setTo(0.5);
        juego.add.text(230, 500, "ESTUDIANTE", { font: "bold 30px Arial", fill: "#730c0cff" }).anchor.setTo(0.5);
        juego.add.text(30, 430, "Matrícula: 2024-XXXX\nCarrera: Ingeniería", { font: "16px Courier New", fill: "#1e04cbf1" });
        juego.add.text(1250, 650, "SISTEMA ACTIVO", { font: "bold 22px Arial", fill: "#222" }).anchor.setTo(1, 1);
        
        // --- BOTONES DE LA INTERFAZ ---
        var btnEstilo = { font: "bold 18px Arial", fill: "#ffffff", align: "center" };
        
        // Botón 1: PLAY / MÚSICA
        this.crearBoton(juego.world.centerX - 120, 620, "PLAY", "#1e5d1b", function() {
            if(!this.music.isPlaying) this.music.play('Intro');
        });

        // Botón 2: STOP
        this.crearBoton(juego.world.centerX, 620, "STOP", "#730c0c", function() {
            this.music.stop();
        });

        // Botón 3: RESET
        this.crearBoton(juego.world.centerX + 120, 620, "RESET", "#1e04cb", function() {
            this.p1.x = 1250; this.p2.y = 40; this.p3.x = 40; this.p4.y = 660;
        });
    },

    crearBoton: function(x, y, label, color, accion) {
        // Creamos un rectángulo para el fondo del botón
        var bmd = juego.add.bitmapData(100, 40);
        bmd.ctx.fillStyle = color;
        bmd.ctx.fillRect(0, 0, 100, 40);
        
        var btn = juego.add.sprite(x, y, bmd);
        btn.anchor.setTo(0.5);
        btn.inputEnabled = true;
        btn.events.onInputDown.add(accion, this);
        
        // Efecto visual al pasar el mouse
        btn.events.onInputOver.add(function() { btn.alpha = 0.8; btn.scale.setTo(1.1); }, this);
        btn.events.onInputOut.add(function() { btn.alpha = 1; btn.scale.setTo(1); }, this);

        var txt = juego.add.text(x, y, label, { font: "bold 16px Arial", fill: "#fff" });
        txt.anchor.setTo(0.5);
    },

    crearAnimacion: function(x, y, cuadros) {
        var p = juego.add.sprite(x, y, 'personajes');
        p.anchor.setTo(0.5);
        p.scale.setTo(1.8);
        p.animations.add('walk', cuadros, 8, true);
        p.animations.play('walk');
        return p;
    },

    update: function() {
        this.fondo.tilePosition.x -= 1; 
        var vel = 1.7;

        this.p1.x -= vel; 
        this.p2.y += vel; 
        this.p3.x += vel; 
        this.p4.y -= vel; 

        if (this.p1.x <= 40) this.p1.x = 1250;
        if (this.p2.y >= 660) this.p2.y = 40;
        if (this.p3.x >= 1240) this.p3.x = 40;
        if (this.p4.y <= 40) this.p4.y = 660;
    }
};

juego.state.add('edouno', PrimerEdo);
juego.state.start('edouno');