function lecenie() {
    hero.hpLimit += 10;
    hero.hp = hero.hpLimit;
    document.getElementById("hpNow").innerHTML = `HP: ${hero.hp}/${hero.hpLimit}`;
    document.getElementById('overlay').style.display = 'none';

}

function cherva() {
    
    hero.hp -= 90;
    hero.xp += 1000;
    document.getElementById("xpNow").innerHTML = `XP: ${hero.xp}/${hero.xpToNextLevel}`;
    document.getElementById("hpNow").innerHTML = `HP: ${hero.hp}/${hero.hpLimit}`;
    document.getElementById('overlay').style.display = 'none';
    CheakLimitHP();
    CheakLimitXp();

}