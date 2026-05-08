class End extends Phaser.Scene {
    constructor() {
        super('End');

        this.LAYOUT_PORTRAIT = {
            cricket_pitch: { x: 0, y: 0, scale: 1, depth: 4 },
            hit_it_mockup: { x: 0, y: 0, scale: 1, depth: 1 },
            hit_it_logo: { x: 527, y: 272, scale: 1.6, depth: 4 },
            australia_flag: { x: 0, y: 0, scale: 1, depth: 3 },
            austrialian_plyer: { x: 0, y: 0, scale: 1, depth: 4 },
            ball: { x: 0, y: 0, scale: 1, depth: 5 },
            boom: { x: 0, y: 0, scale: 1, depth: 4 },
            clean: { x: 0, y: 0, scale: 1, depth: 4 },
            cricket_stadium: { x: 0, y: 0, scale: 1, depth: 1 },
            cricket_wicket__l: { x: 0, y: 0, scale: 1, depth: 5 },
            cricket_wicket__r: { x: 0, y: 0, scale: 1, depth: 5 },
            ground_a: { x: 532, y: 668, scale: 2.3, depth: 1 },
            hand_pointer: { x: 0, y: 0, scale: 1, depth: 6 },
            india_vs_austrila_panel: { x: 0, y: 0, scale: 1, depth: 3 },
            india_flag: { x: 0, y: 0, scale: 1, depth: 3 },
            indian_plyer: { x: 0, y: 0, scale: 1, depth: 5 },
            main_bg: { x: 0, y: 0, scale: 1, depth: 1 },
            play_now: { x: 517, y: 1704, scale: 1, depth: 3 },
            scoreboard: { x: 0, y: 0, scale: 1, depth: 3 },
            scoreboard_with_text: { x: 0, y: 0, scale: 1, depth: 3 },
            skay_a: { x: 557, y: 688, scale: 1.55, depth: 1 },
            stadium_a: { x: 563, y: 673, scale: 2.25, depth: 1 },
            swipe_to_play: { x: 0, y: 0, scale: 1, depth: 3 },
            what_a_hit: { x: 0, y: 0, scale: 1, depth: 4 },
};

        this.LAYOUT_LANDSCAPE = {
            cricket_pitch: { x: 0, y: 0, scale: 1, depth: 4 },
            hit_it_mockup: { x: 0, y: 0, scale: 1, depth: 1 },
            hit_it_logo: { x: 912, y: 138, scale: 1, depth: 4 },
            australia_flag: { x: 0, y: 0, scale: 1, depth: 3 },
            austrialian_plyer: { x: 0, y: 0, scale: 1, depth: 4 },
            ball: { x: 0, y: 0, scale: 1, depth: 5 },
            boom: { x: 0, y: 0, scale: 1, depth: 4 },
            clean: { x: 0, y: 0, scale: 1, depth: 4 },
            cricket_stadium: { x: 0, y: 0, scale: 1, depth: 1 },
            cricket_wicket__l: { x: 0, y: 0, scale: 1, depth: 5 },
            cricket_wicket__r: { x: 0, y: 0, scale: 1, depth: 5 },
            ground_a: { x: 882, y: 371, scale: 1.35, depth: 1 },
            hand_pointer: { x: 0, y: 0, scale: 1, depth: 6 },
            india_vs_austrila_panel: { x: 0, y: 0, scale: 1, depth: 3 },
            india_flag: { x: 0, y: 0, scale: 1, depth: 3 },
            indian_plyer: { x: 0, y: 0, scale: 1, depth: 5 },
            main_bg: { x: 0, y: 0, scale: 1, depth: 1 },
            play_now: { x: 926, y: 949, scale: 1, depth: 3 },
            scoreboard: { x: 0, y: 0, scale: 1, depth: 3 },
            scoreboard_with_text: { x: 0, y: 0, scale: 1, depth: 3 },
            skay_a: { x: 962, y: 418, scale: 1.6, depth: 1 },
            stadium_a: { x: 932, y: 393, scale: 1.3, depth: 1 },
            swipe_to_play: { x: 0, y: 0, scale: 1, depth: 3 },
            what_a_hit: { x: 0, y: 0, scale: 1, depth: 4 },
};
    }

     preload() {
        this.loadAllTheAssets();
    }


    create() {
        this.createEndUI();
        this.reflowForResize();

        this.scale.on('resize', this.reflowForResize, this);
        this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
            this.scale.off('resize', this.reflowForResize, this);
        });

        // this.uiEditor = new UIEditor(this, {
        //     enabled: true,
        //     keys: this.getEditorKeys(),
        //     gridSize: 10,
        //     fileName: 'end.js',
        //     restoreFromLocalStorage: false
        // });
    }

    getEditorKeys() {
        return [
            'cricket_pitch',
            'hit_it_mockup',
            'hit_it_logo',
            'australia_flag',
            'austrialian_plyer',
            'ball',
            'boom',
            'clean',
            'cricket_stadium',
            'cricket_wicket__l',
            'cricket_wicket__r',
            'ground_a',
            'hand_pointer',
            'india_vs_austrila_panel',
            'india_flag',
            'indian_plyer',
            'main_bg',
            'play_now',
            'scoreboard',
            'scoreboard_with_text',
            'skay_a',
            'stadium_a',
            'swipe_to_play',
            'what_a_hit',
        ];
    }

    createEndUI() {
        this.mainContainer = this.add.container(0, 0);
        this.backgroundContainer = this.add.container(0, 0);
        this.ctaContainer = this.add.container(0, 0);

        this.mainContainer.add([
            this.backgroundContainer,
            this.ctaContainer
        ]);

       // this.cricket_pitch = this.add.image(0, 0, 'cricket_pitch').setOrigin(0.5).setAlpha(0);
        //this.hit_it_mockup = this.add.image(0, 0, 'hit_it_mockup').setOrigin(0.5).setAlpha(0);
        this.hit_it_logo = this.add.image(0, 0, 'hit_it_logo').setOrigin(0.5).setAlpha(0);
       // this.australia_flag = this.add.image(0, 0, 'australia_flag').setOrigin(0.5).setAlpha(0);
        //this.austrialian_plyer = this.add.image(0, 0, 'austrialian_plyer').setOrigin(0.5).setAlpha(0);
        //this.ball = this.add.image(0, 0, 'ball').setOrigin(0.5).setAlpha(0);
        //this.boom = this.add.image(0, 0, 'boom').setOrigin(0.5).setAlpha(0);
        //this.clean = this.add.image(0, 0, 'clean').setOrigin(0.5).setAlpha(0);
        //this.cricket_stadium = this.add.image(0, 0, 'cricket_stadium').setOrigin(0.5).setAlpha(0);
       // this.cricket_wicket__l = this.add.image(0, 0, 'cricket_wicket__l').setOrigin(0.5).setAlpha(0);
        //this.cricket_wicket__r = this.add.image(0, 0, 'cricket_wicket__r').setOrigin(0.5).setAlpha(0);
        this.ground_a = this.add.image(0, 0, 'ground_a').setOrigin(0.5).setAlpha(0);
        //this.hand_pointer = this.add.image(0, 0, 'hand_pointer').setOrigin(0.5).setAlpha(0);
        //this.india_vs_austrila_panel = this.add.image(0, 0, 'india_vs_austrila_panel').setOrigin(0.5).setAlpha(0);
        //this.india_flag = this.add.image(0, 0, 'india_flag').setOrigin(0.5).setAlpha(0);
       // this.indian_plyer = this.add.image(0, 0, 'indian_plyer').setOrigin(0.5).setAlpha(0);
        //this.main_bg = this.add.image(0, 0, 'main_bg').setOrigin(0.5).setAlpha(0);
        this.play_now = this.add.image(0, 0, 'play_now').setOrigin(0.5).setAlpha(0);
        //this.scoreboard = this.add.image(0, 0, 'scoreboard').setOrigin(0.5).setAlpha(0);
        //this.scoreboard_with_text = this.add.image(0, 0, 'scoreboard_with_text').setOrigin(0.5).setAlpha(0);
        this.skay_a = this.add.image(0, 0, 'skay_a').setOrigin(0.5).setAlpha(0);
        this.stadium_a = this.add.image(0, 0, 'stadium_a').setOrigin(0.5).setAlpha(0);
       // this.swipe_to_play = this.add.image(0, 0, 'swipe_to_play').setOrigin(0.5).setAlpha(0);
       // this.what_a_hit = this.add.image(0, 0, 'what_a_hit').setOrigin(0.5).setAlpha(0);

        this.backgroundContainer.add([
            this.skay_a,
            this.stadium_a,
            this.ground_a
        ]);
        this.ctaContainer.add([
            this.hit_it_logo,
            this.play_now
        ]);
    }



     loadAllTheAssets() {
        const assets = [
            { key: 'cricket_pitch', path: 'assets/CRICKET-PITCH.png' },
            { key: 'hit_it_logo', path: 'assets/Hit-It-logo.png' },
            { key: 'australia_flag', path: 'assets/australia_flag.png' },
            { key: 'austrialian_plyer', path: 'assets/austrialian-plyer.png' },
            { key: 'ball', path: 'assets/ball.png' },
            { key: 'boom', path: 'assets/boom.png' },
            { key: 'cricket_wicket__l', path: 'assets/cricket-wicket-_L.png' },
            { key: 'cricket_wicket__r', path: 'assets/cricket-wicket-_r.png' },
            { key: 'ground_a', path: 'assets/ground_a.png' },
            { key: 'hand_pointer', path: 'assets/hand-pointer.png' },
            { key: 'india_vs_austrila_panel', path: 'assets/india-Vs-Austrila-panel.png' },
            { key: 'india_flag', path: 'assets/india-flag.png' },
            { key: 'indian_plyer', path: 'assets/indian-plyer.png' },
            { key: 'play_now', path: 'assets/play-now.png' },
            { key: 'scoreboard_with_text', path: 'assets/scoreboard_with-text.png' },
            { key: 'skay_a', path: 'assets/skay_a.png' },
            { key: 'stadium_a', path: 'assets/stadium_a.png' },
            { key: 'swipe_to_play', path: 'assets/swipe-to-play.png' },
        ];

        for (const asset of assets) {
            this.load.image(asset.key, asset.path);
        }
    }



    reflowForResize(gameSize = { width: this.scale.width, height: this.scale.height }) {
        const W = gameSize.width;
        const H = gameSize.height;
        const isLandscape = W > H;
        const layout = isLandscape ? this.LAYOUT_LANDSCAPE : this.LAYOUT_PORTRAIT;
        const BASE_W = isLandscape ? 1920 : 1080;
        const BASE_H = isLandscape ? 1080 : 1920;
        const fitScale = Math.min(W / BASE_W, H / BASE_H);
        const coverScale = Math.max(W / BASE_W, H / BASE_H);

        this.mainContainer.setPosition(W / 2, H / 2);
        this.mainContainer.setScale(fitScale);

        this.backgroundContainer.setPosition(0, 0);
        this.backgroundContainer.setScale(coverScale / fitScale);

        this.ctaContainer.setPosition(0, 0);
        this.ctaContainer.setScale(1);

        for (const key in layout) {
            if (this[key] && layout.hasOwnProperty(key)) {
                const { x, y, scale = 1, alpha = 1, depth, angle = 0, r } = layout[key];

                this[key]
                    .setPosition(x - BASE_W / 2, y - BASE_H / 2)
                    .setScale(scale)
                    .setAlpha(alpha);
                if (r !== undefined) {
                    this[key].setRotation(r);
                } else {
                    this[key].setAngle(angle);
                }

                if (depth !== undefined) {
                    this[key].setDepth(depth);
                }
            }
        }

        this.sortContainerDepths();
    }

    sortContainerDepths() {
        this.backgroundContainer.sort('depth');
        this.ctaContainer.sort('depth');

        this.mainContainer.setDepth(1);
        this.backgroundContainer.setDepth(1);
        this.ctaContainer.setDepth(3);
    }
}
