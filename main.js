const habits = [
    {id: 1, name: "Зарядка", icon: '🏃', xp: 10, comleted: false},
    {id: 2, name: "Чтение", icon: '📚', xp: 15, comleted: false},
    {id: 3, name: "Медитация", icon: '🧘', xp: 20, comleted: false},
    {id: 4, name: "Курение", icon: '🚬', xp: 100, comleted: false}
];

const hero = {
    hp: 100,
    hpLimit: 100,
    level: 1,
    xp: 0,
    xpToNextLevel: 50,
    streak: 0
};

function habitsRender() {
    const her = document.getElementById('heroInf');
    const cont = document.getElementById('habits-conten');
}

function Saradka() {
    document.getElementById("b1").disabled = true;
    
    hero.xp += 10;
    document.getElementById("xpNow").innerHTML = `XP: ${hero.xp}/${hero.xpToNextLevel}`;
    CheakLimitXp()
}

function Book() {
    document.getElementById("b2").disabled = true;
    hero.xp += 25;
    document.getElementById("xpNow").innerHTML = `XP: ${hero.xp}/${hero.xpToNextLevel}`;
    CheakLimitXp()
}

function Meditac() {
    document.getElementById("b3").disabled = true;
    hero.xp += 50;
    document.getElementById("xpNow").innerHTML = `XP: ${hero.xp}/${hero.xpToNextLevel}`;
    CheakLimitXp()
    
}

function Kyrenie() {
    document.getElementById("b4").disabled = true;
    hero.xp += 100;
    hero.hp -= 10;
    document.getElementById("xpNow").innerHTML = `XP: ${hero.xp}/${hero.xpToNextLevel}`;
    document.getElementById("hpNow").innerHTML = `HP: ${hero.hp}/${hero.hpLimit}`;
    CheakLimitHP();
    CheakLimitXp();

}

function CheakLimitXp() {
    while (hero.xpToNextLevel <= hero.xp) {
        hero.level += 1;
        document.getElementById('lvlNow').innerHTML = `LVL: ${hero.level}`;
        hero.xp = hero.xp - hero.xpToNextLevel;
        hero.xpToNextLevel += 50;

        document.getElementById("xpNow").innerHTML = `XP: ${hero.xp}/${hero.xpToNextLevel}`;
        document.getElementById("hpNow").innerHTML = `HP: ${hero.hp}/${hero.hpLimit}`;
        

        alert("Новый уровень!!!");

        // updateDisplay();
    }
}

function CheakLimitHP() {
    //  if (hero.hp <= 50) {
    //     document.getElementById("hpNow").innerHTML = `HP: ${hero.hp}/100 😨`;
        
    // }
    
    
    
    if (hero.hp <= 0) {
        document.body.style.backgroundColor = "red";
        alert("Ты умер от передоза некотином, живи с этим 🚬🚬🚬");
        location.reload();
    }
}

