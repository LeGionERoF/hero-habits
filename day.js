let k = 1;
function Days() {
    
    document.getElementById("overlay").style.display = '';
    k += 1;
    document.getElementById('dd').innerHTML = `Day: ${k}`;
    document.getElementById("b1").disabled = false;
    document.getElementById("b2").disabled = false;
    document.getElementById("b3").disabled = false;
    document.getElementById("b4").disabled = false;
    hero.hp -= 5;
    CheakLimitHP()
    document.getElementById("hpNow").innerHTML = `HP: ${hero.hp}/100`;
    document.getElementById("overlay").style.display = "block";
}