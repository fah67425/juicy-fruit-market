let profileopened = false;
let inventoryopened = false;
let coins = 25;
let emptyinventory = true;
let appleowned = false;
let inventorylimit = 9;
let totalitem = 0;
let slots = [null, null, null, null, null, null, null, null, null]

function openshop() {
    document.getElementById("shop").style.display = "flex";
}

function closeshop() {
    document.getElementById("shop").style.display = "none";
}

function openprofile() {
    if (profileopened) {
        document.getElementById("profile").style.display = "none";
        profileopened = false;
    } else {
        profileopened = true;
        document.getElementById("profile").style.display = "block";
    }
}

function openinventory() {
    if (inventoryopened) {
        document.getElementById("inventory").style.display = "none";
        inventoryopened = false;
    } else {
        inventoryopened = true;
        document.getElementById("inventory").style.display = "block";
    }
}

function buyitem(item) {
    if (item === "apple") {
        if (totalitem === inventorylimit) {
            alert("inventory limit reached (" + inventorylimit + " item)");
            return;
        }
        if (coins < 10) {
            alert("not enough coins!");
            return;
        }

        let slot = slots.indexOf(null);
        coins -= 10;
        totalitem += 1;
        slots[slot] = "apple";
        updateslot(slot + 1);
        updatecoin();
    }
}

function updateslot(number) {
    let name = slots[number - 1];
    if (name === null) name = "no item";

    document.getElementById("item" + number).textContent = number + ". " + name;
    document.getElementById("item2" + number).textContent = number + ". " + name;

    document.getElementById("sell" + number).disabled = (slots[number - 1] === null);
} 

function updatecoin() {
    document.getElementById("coins").textContent = coins;
    document.getElementById("coins2").textContent = coins;
}

function opentradetab() {
    document.getElementById("landing").style.display = "none";
    document.getElementById("tradeshop").style.display = "block";
    document.body.style.background = "grey";
}

function closetradetab() {
    document.getElementById("tradeshop").style.display = "none";
    document.getElementById("landing").style.display = "block";
    document.body.style.background = "darkblue";
}
let profile2opened = false;

function openprofile2() {
    
    if (profile2opened) {
        document.getElementById("profile2").style.display = "none";
        profile2opened = false;
    } else {
        document.getElementById("profile2").style.display = "block";
        profile2opened = true;
    }
}

let inventory2opened = false;

function openinventory2() {
    if (!inventory2opened) {
        document.getElementById("inventory2").style.display = "block";
        inventory2opened = true;
    } else {
        document.getElementById("inventory2").style.display = "none";
        inventory2opened = false;
    }
}

function sellitem(number) {
    if (slots[number - 1] === null) {
        //document.getElementById("sell" + number).disabled = true;
        alert("nothing to sell in slot " + number);
        return;
    }

    slots[number - 1] = null;
    totalitem -= 1;
    coins += 15; //need update
    updateslot(number);
    updatecoin();
}

for (let i = 1; i <= 9; i++) {
    updateslot(i);
}