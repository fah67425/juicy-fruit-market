let profileopened = false;
let inventoryopened = false;
let coins = 25;
let emptyinventory = true;
let appleowned = false;
let inventorylimit = 9;
let totalitem = 0;
let rewardupgrade = false;
let totalapple = 0;
let upgrade2bought = false;
let task2started = false;
let task3started = false;
let task4started = false;
let task5started = false;
let task6started = false;
let task7started = false;
let task8started = false;
let task9started = false;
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
        if (totalitem >= inventorylimit) {
            alert("inventory limit reached (" + inventorylimit + " item)");
            document.getElementById("shopmessage").textContent = "cannot buy item! (inventory limit reached)";
            setTimeout(function() {
                document.getElementById("shopmessage").textContent = "what you want to buy?";
            }, 1500);
            return;
        }
        if (coins < 10) {
            alert("not enough coins!");
            document.getElementById("shopmessage").textContent = "cannot buy item! (not enough coins)";
            setTimeout(function() {
                document.getElementById("shopmessage").textContent = "what you want to buy?";
            }, 1500);
            return;
        }
        let slot = slots.indexOf(null);
        coins -= 10;
        totalitem += 1;
        totalapple += 1;
        slots[slot] = "apple";

        if (task3started && !task4started && totalapple === 4) {
            newtask("sell all the apples");
            task4started = true;
        }

        if (!task6started && task5started) {
            newtask("sell the apple");
            task6started = true;
        }

        updateslot(slot + 1);
        updatecoin();
        document.getElementById("shopmessage").textContent = "you bought apple for 10 coins!";
        setTimeout(function() {
            document.getElementById("shopmessage").textContent = "what do you want to buy?";
        }, 1500);
    }

    else if (item === "orange") {
        if (totalitem >= inventorylimit) {
            alert("inventory limit reached (" + inventorylimit + " item)");
            document.getElementById("shopmessage").textContent = "cannot buy item! (inventory limit reached)";
            setTimeout(function() {
                document.getElementById("shopmessage").textContent = "what do you want to buy?";
            }, 1500);
            return;
        }
        if (coins < 25) {
            alert("not enought coins!");
            document.getElementById("shopmessage").textContent = "cannot buy item! (not enough coins)";
            setTimeout(function() {
                document.getElementById("shopmessage").textContent = "what you want to buy?";
            }, 1500);
            return;
        }

        if (!task2started) {
            newtask("sell the orange");
            task2started = true;
        }

        let slot = slots.indexOf(null);
        coins -= 25;
        totalitem += 1;
        slots[slot] = "orange";
        updateslot(slot + 1);
        updatecoin();
        document.getElementById("shopmessage").textContent = "you bought orange for 25 coins!";
        setTimeout(function() {
            document.getElementById("shopmessage").textContent = "what do you want to buy?";
        }, 1500);
    }

    else if (item === "upgrade1") {
        if (coins < 50) {
            alert("not enough coins!");
            document.getElementById("shopmessage").textContent = "cannot buy item (not enough coins)";
            setTimeout(function() {
                document.getElementById("shopmessage").textContent = "what do you want to buy?";
            }, 1500);
            return;
        }

        if (rewardupgrade) {
            alert("already bought upgrade 1!");
            return;
        }

        coins -= 50;
        rewardupgrade = true;
        updatecoin();
        document.getElementById("shopmessage").textContent = "you bought upgrade 1 for 50 coins!";
        setTimeout(function() {
            document.getElementById("shopmessage").textContent = "what do you want to buy?";
        }, 1500);
        document.getElementById("buyupgrade1").disabled = true;
    }

    else if (item === "gold") {
        if (coins < 1000) {
            alert("not enough coins!");
            document.getElementById("shopmessage").textContent = "cannot buy item (not enough coins)";
            setTimeout(function() {
                document.getElementById("shopmessage").textContent = "what do you want to buy?";
            }, 1500);
            return;
        }

        coins -= 1000;
        updatecoin();
        document.getElementById("goldscreen").style.display = "block";
        document.getElementById("rmatgold").style.display = "none";
        document.body.style.background = "gold";
    }

    else if (item === "watermelon") {
        if (coins < 90) {
            alert("not enough coins!");
            document.getElementById("shopmessage").textContent = "cannot buy item! (not enough coins)";
            setTimeout(function() {
                document.getElementById("shopmessage").textContent = "what do you want to buy?";
            }, 1500);
            return;
        }

        if (totalitem >= inventorylimit) {
            alert("inventory limit reached! (" + inventorylimit + " item)");
            document.getElementById("shopmessage").textContent = "cannot buy item! (inventory limit reached)";
            setTimeout(function() {
                document.getElementById("shopmessage").textContent = "what do you want to buy?";
            }, 1500);
            return;
        }

        if (task7started && !task8started) {
            newtask("sell the watermelon");
            task8started = true;
        }

        coins -= 90;
        totalitem += 1;
        let slot = slots.indexOf(null);
        slots[slot] = "watermelon";
        updateslot(slot + 1);
        updatecoin();
        document.getElementById("shopmessage").textContent = "you bought watermelon for 90 coins!";
        setTimeout(function() {
            document.getElementById("shopmessage").textContent = "what do you want to buy?";
        }, 1500);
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
        alert("nothing to sell in slot " + number);
        return;
    }

    if (slots[number - 1] === "apple") {
        slots[number - 1] = null;
        totalitem -= 1;
        totalapple -= 1;
        let reward = 20;
        if (rewardupgrade) {
            reward += 6;
        }
        if (task4started && !task5started && totalapple === 0) {
            newtask("buy 1 apple");
            task5started = true;
        }

        if (task6started && !task7started) {
            newtask("buy a watermelon");
            task7started = true;
        }

        coins += reward;
        updateslot(number);
        updatecoin();
        document.getElementById("tradeshopmessage").textContent = "traded apple for " + reward + " coins";
        setTimeout(function() {
            document.getElementById("tradeshopmessage").textContent = "welcome! what would you want to trade?";
        }, 1500);
    }

    else if (slots[number - 1] === "orange") {
        slots[number - 1] = null;
        totalitem -= 1;
        let reward = 40;
        if (rewardupgrade) {
            reward += 12;
        }
        if (!task3started && task2started) {
            newtask("buy 4 apples");
            task3started = true;
        }
        coins += reward;
        updateslot(number);
        updatecoin();
        document.getElementById("tradeshopmessage").textContent = "traded orange for " + reward + " coins";
        setTimeout(function() {
            document.getElementById("tradeshopmessage").textContent = "welcome! what would you want to trade?";
        }, 1500);
    }

    else if (slots[number - 1] === "watermelon") {
        slots[number - 1] = null;
        totalitem -= 1;
        let reward = 200;
        if (rewardupgrade) {
            reward += 60;
        }

        if (task8started && !task9started) {
            task9started = true;
            newtask("buy another watermelon and sell it untill you reach 1000 coins");
        }

        if (task9started && coins >= 1000) {
            newtask("buy a gold and you finished the game!");
        }

        coins += reward;
        updateslot(number);
        updatecoin();
        document.getElementById("tradeshopmessage").textContent = "traded orange for " + reward + " coins";
        setTimeout(function() {
            document.getElementById("tradeshopmessage").textContent = "welcome! what would you want to trade?";
        }, 1500);
    }
}

for (let i = 1; i <= 12; i++) {
    updateslot(i);
}

function newtask(text) {
    document.getElementById("task").textContent = text;
    document.getElementById("tipsdashboard").style.background = "green";
    setTimeout(function() {
        document.getElementById("tipsdashboard").style.background = "lightskyblue";
    }, 500);
    setTimeout(function() {
        document.getElementById("tipsdashboard").style.background = "red";
    }, 1000);
    setTimeout(function() {
        document.getElementById("tipsdashboard").style.background = "lightskyblue";
    }, 1500);
}

function closetips() {
    document.getElementById("tipsdashboard").style.display = "none";
    document.getElementById("tipsbutton").style.display = "block";
}

function opentips() {
    document.getElementById("tipsdashboard").style.display = "block";
    document.getElementById("tipsbutton").style.display = "none";
}
