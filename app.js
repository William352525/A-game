const app = new PIXI.Application();
document.body.appendChild(app.view);
const Ufolist = [];


const rocket = PIXI.Sprite.from('assets/rocket.png')
app.stage.addChild(rocket)
rocket.scale.x = 0.05;
rocket.scale.y = 0.05;
rocket.x = 350
rocket.y = 520

gameInterval(function() {
const ufo1 = PIXI.Sprite.from('assets/ufo'+ random(1,2) + '.png')
app.stage.addChild(ufo1)
ufo1.scale.x = 0.1;
ufo1.scale.y = 0.1;
Ufolist.push(ufo1)
ufo1.x = random(0, 750)
ufo1.y = -25
flyDown(ufo1,4)
waitForCollision(ufo1,rocket).then(function() {
    stopGame();
    app.stage.removeChild(rocket)
    
})

},1000  );

function leftKeyPressed(){
rocket.x = rocket.x - 7
}
 function rightKeyPressed(){
    rocket.x = rocket.x + 7

 }

function spaceKeyPressed(){
    const bullet = PIXI.Sprite.from('assets/bullet.png')
app.stage.addChild(bullet)
bullet.scale.x = 0.02;
bullet.scale.y = 0.02;
bullet.x = rocket.x + 13;
bullet.y = 500;
flyUp(bullet);
waitForCollision(bullet,Ufolist).then(function([bullet, ufo1]) {
    
    app.stage.removeChild(ufo1)
    app.stage.removeChild(bullet)
    
})
                    



}


function Reload() {
window.location.reload();
}


const schrift = new PIXI.Application
document.body.appendChild(schrift.view);









