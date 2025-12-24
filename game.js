const config = {
    type: Phaser.AUTO,
    width: window.innerWidth,
    height: window.innerHeight,
    physics: {
        default: 'arcade',
        arcade: {
            debug: false
        }
    },
    scene: { preload, create, update },
    scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH
    }
};

let penguin, cursors;
let frameIndex = 0;
let frameTimer = 0;
const frames = ['p1', 'p2', 'p3', 'p4'];

let mission = 1;
let missionText;
let tree, igloo;


new Phaser.Game(config);

function preload() {
    this.load.image('bg', 'background.jpg');
    this.load.image('p1', 'penguin1.png');
    this.load.image('p2', 'penguin2.png');
    this.load.image('p3', 'penguin3.png');
    this.load.image('p4', 'penguin4.png');
    this.load.image('tree', 'tree.png');
    this.load.image('igloo', 'igloo.png');
}

function create() {
    bg = this.add.image(0, 0, 'bg').setOrigin(0, 0);
    bg.displayWidth = this.scale.width;
    bg.displayHeight = this.scale.height;
    
    this.scale.on('resize', (gameSize) => {
    bg.displayWidth = gameSize.width;
    bg.displayHeight = gameSize.height;
    });

    penguin = this.physics.add.sprite(400, 300, 'p1');
    penguin.setScale(1.5);
    penguin.setCollideWorldBounds(true);

    // No permitir rotación
    penguin.body.setAllowRotation(false);

    cursors = this.input.keyboard.createCursorKeys();

    titleText = this.add.text(
        this.scale.width / 2,
        40,
        '💚 Feliz Navidad, Lewis2324 💚',
        {
            fontSize: '32px',
            fontFamily: 'Comic Sans MS, sans-serif',
            color: '#00ff4cff'
        }
    ).setOrigin(0.5);


    tree = this.add.image(900, 400, 'tree')
        .setScale(0.6)

    igloo = this.add.image(250, 450, 'igloo')
        .setScale(0.9)
        .setVisible(false);

    // Texto de misión
    missionText = this.add.text(
        this.scale.width / 2,
        this.scale.height - 60,
        'Misión: Ve al árbol 🎄',
        {
            fontSize: '32px',
            fontFamily: 'Comic Sans MS, sans-serif',
            color: '#ffffff',
            align: 'center'
        }
    ).setOrigin(0.5);

    this.scale.on('resize', (gameSize) => {
        titleText.setPosition(gameSize.width / 2, 40);
        missionText.setPosition(gameSize.width / 2, gameSize.height - 60);
    });

    missionText.setShadow(2, 2, '#000', 2);
    titleText.setShadow(2, 2, '#000', 2);

    penguin.setDepth(2);
    tree.setDepth(1);
    igloo.setDepth(1);
}

function update() {
    
    penguin.setAngle(0); // Nunca rotar

    penguin.setVelocity(0);

    if (cursors.left.isDown) {
        penguin.setVelocityX(-150);
        penguin.setTexture('p4'); // izquierda
        penguin.flipX = false;
    }
    else if (cursors.right.isDown) {
        penguin.setVelocityX(150);
        penguin.setTexture('p2'); // derecha
        penguin.flipX = false;
    }
    else if (cursors.up.isDown) {
        penguin.setVelocityY(-150);
        penguin.setTexture('p3'); // arriba
    }
    else if (cursors.down.isDown) {
        penguin.setVelocityY(150);
        penguin.setTexture('p1'); // abajo
    }
    else {
        penguin.setTexture('p1'); // quieto
    }

    // MISIONES
    if (mission === 1 && near(penguin, tree)) {
        mission = 2;
        igloo.setVisible(true);
        missionText.setText('Misión: Ve al iglú 🧊');
    }

    if (mission === 2 && near(penguin, igloo)) {
        mission = 3;
        missionText.setText('🎁 Gracias por caminar conmigo, Lewis2324 ❤️\nFeliz Navidad 🎄');
    }
}

function near(a, b, distance = 60) {
    return Phaser.Math.Distance.Between(a.x, a.y, b.x, b.y) < distance;
}