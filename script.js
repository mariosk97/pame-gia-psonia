const menu = document.getElementById("menu");
const gameScreen = document.getElementById("gameScreen");

const shoppingModeButton = document.getElementById("shoppingModeButton");
const sandwichModeButton = document.getElementById("sandwichModeButton");

const foodItems = document.getElementById("foodItems");
const availableMoney = document.getElementById("availableMoney");
const paymentMoney = document.getElementById("paymentMoney");

const totalPrice = document.getElementById("totalPrice");
const submitButton = document.getElementById("submitButton");
const nextButton = document.getElementById("nextButton");
const answerMessage = document.getElementById("answerMessage");



// ========================================
// ΧΡΗΜΑΤΑ
// ========================================

let availableMoneyList = [];
let selectedMoney = [];


// ========================================
// ΦΑΓΗΤΑ ΤΡΕΧΟΝΤΑ ΓΥΡΟΥ
// ========================================

let currentFoods = [];


// ========================================
// ΣΥΝΟΛΟ ΑΓΟΡΑΣ
// ========================================

let currentTotal = 0;
let roundFinished = false;


// ========================================
// ΔΥΣΚΟΛΙΑ ΧΡΗΜΑΤΩΝ
// ========================================

let moneyDifficulty = "euros";
let productCount = 3;


// ========================================
// ΕΜΦΑΝΙΣΗ ΣΥΝΟΛΟΥ
// ========================================

let showTotal = true;


// ========================================
// ΕΠΙΛΟΓΗ ΔΥΣΚΟΛΙΑΣ ΧΡΗΜΑΤΩΝ
// ========================================

const moneyDifficultyOptions = document.querySelectorAll('input[name="moneyDifficulty"]');

	
// ========================================
// ΕΠΙΛΟΓΗ ΑΡΙΘΜΟΥ ΠΡΟΪΟΝΤΩΝ
// ========================================

const productCountOptions = document.querySelectorAll('input[name="productCount"]');


productCountOptions.forEach(function(option) {

    option.addEventListener("change", function() {

        productCount = Number(this.value);

    });

});	


moneyDifficultyOptions.forEach(function(option) {

    option.addEventListener("change", function() {

        moneyDifficulty = this.value;

    });

});


// ========================================
// ΕΠΙΛΟΓΗ ΕΜΦΑΝΙΣΗΣ ΣΥΝΟΛΟΥ
// ========================================

const showTotalOptions =
    document.querySelectorAll('input[name="showTotal"]');


showTotalOptions.forEach(function(option) {

    option.addEventListener("change", function() {

        showTotal = this.value === "yes";

    });

});


// ========================================
// ΑΓΟΡΑ ΦΑΓΗΤΩΝ
// ========================================

shoppingModeButton.addEventListener("click", function() {

    menu.style.display = "none";
    gameScreen.style.display = "block";

    startShoppingGame();

});

// ========================================
// ΥΠΟΒΟΛΗ ΑΠΑΝΤΗΣΗΣ
// ========================================

submitButton.addEventListener("click", function() {

    checkAnswer();

});


// ========================================
// ΕΠΟΜΕΝΟΣ ΓΥΡΟΣ
// ========================================

nextButton.addEventListener("click", function() {

    createShoppingRound();

});


// ========================================
// ΣΑΝΤΟΥΙΤΣ
// ========================================

sandwichModeButton.addEventListener("click", function() {

    menu.style.display = "none";
    gameScreen.style.display = "block";

    // Θα το φτιάξουμε αργότερα

});


// ========================================
// ΞΕΚΙΝΗΜΑ ΠΑΙΧΝΙΔΙΟΥ
// ========================================

function startShoppingGame() {

    selectedMoney = [];

    createShoppingRound();

}


// ========================================
// ΔΗΜΙΟΥΡΓΙΑ ΝΕΟΥ ΓΥΡΟΥ
// ========================================

function createShoppingRound() {

    // Νέος γύρος
    roundFinished = false;

    selectedMoney = [];

    answerMessage.textContent = "";

    submitButton.style.display = "inline-block";

    nextButton.style.display = "none";


    currentFoods = getRandomFoods();

    calculateTotal();

    availableMoneyList = createAvailableMoney();


    displayFoods();
    displayMoney();
    displaySelectedMoney();
    updateTotalDisplay();

}


// ========================================
// ΤΥΧΑΙΑ ΦΑΓΗΤΑ
// ========================================

// ========================================
// ΤΥΧΑΙΑ ΦΑΓΗΤΑ
// ========================================

function getRandomFoods() {

    let suitableFoods = [];


    // ----------------------------------------
    // ΜΟΝΟ ΕΥΡΩ
    // ----------------------------------------

    if (moneyDifficulty === "euros") {

        suitableFoods = foods.filter(function(food) {

            const cents =
                Math.round(food.price * 100);

            return cents % 100 === 0;

        });

    }


    // ----------------------------------------
    // ΕΥΡΩ + 20λ + 50λ
    // ----------------------------------------

    else if (moneyDifficulty === "simpleCoins") {

        suitableFoods = foods.filter(function(food) {

            const cents =
                Math.round(food.price * 100);

            return cents % 10 === 0;

        });

    }


    // ----------------------------------------
    // ΟΛΑ ΤΑ ΚΕΡΜΑΤΑ
    // ----------------------------------------

    else {

        suitableFoods = [...foods];

    }


    // ----------------------------------------
    // ΑΝΑΚΑΤΕΜΑ
    // ----------------------------------------

    const shuffledFoods =
        [...suitableFoods].sort(() => Math.random() - 0.5);


	// ----------------------------------------
	// ΕΠΙΛΟΓΗ ΑΡΙΘΜΟΥ ΠΡΟΪΟΝΤΩΝ
	// ----------------------------------------

	const numberToDisplay =
		Math.min(productCount, shuffledFoods.length);

	return shuffledFoods.slice(0, numberToDisplay);

}


// ========================================
// ΥΠΟΛΟΓΙΣΜΟΣ ΣΥΝΟΛΟΥ
// ========================================

function calculateTotal() {

    currentTotal = currentFoods.reduce(function(total, food) {

        return total + food.price;

    }, 0);


    currentTotal =
        Math.round(currentTotal * 100) / 100;

}


// ========================================
// ΕΝΗΜΕΡΩΣΗ ΕΜΦΑΝΙΣΗΣ ΣΥΝΟΛΟΥ
// ========================================

function updateTotalDisplay() {

    if (showTotal) {

        totalPrice.style.display = "block";

        totalPrice.textContent =
            "Σύνολο: " +
            currentTotal.toFixed(2).replace(".", ",") +
            " €";

    }
    else {

        totalPrice.style.display = "none";

    }

}


// ========================================
// ΠΟΙΑ ΧΡΗΜΑΤΑ ΕΠΙΤΡΕΠΟΝΤΑΙ
// ========================================

function getAllowedMoney() {

    if (moneyDifficulty === "euros") {

        return money.filter(function(moneyItem) {

            return moneyItem.value >= 1;

        });

    }


    if (moneyDifficulty === "simpleCoins") {

        return money.filter(function(moneyItem) {

            return moneyItem.value === 0.20 ||
                   moneyItem.value === 0.50 ||
                   moneyItem.value >= 1;

        });

    }


    return [...money];

}


// ========================================
// ΔΗΜΙΟΥΡΓΙΑ ΑΚΡΙΒΟΥΣ ΛΥΣΗΣ
// ========================================

function createExactPayment(allowedMoney) {

    // Μετατρέπουμε το συνολικό ποσό σε λεπτά
    const target =
        Math.round(currentTotal * 100);


    // Μετατρέπουμε τα χρήματα σε λεπτά
    const moneyInCents = allowedMoney.map(function(moneyItem) {

        return {
            name: moneyItem.name,
            value: moneyItem.value,
            cents: Math.round(moneyItem.value * 100),
            image: moneyItem.image
        };

    });


    // ========================================
    // ΑΝΑΖΗΤΗΣΗ ΛΥΣΗΣ ΜΕ ΛΙΓΟΤΕΡΑ ΝΟΜΙΣΜΑΤΑ
    // ========================================

    // dp[x] = ο μικρότερος αριθμός νομισμάτων
    // που χρειάζεται για να φτιάξουμε x λεπτά

    const dp = new Array(target + 1).fill(Infinity);

    dp[0] = 0;


    // Για κάθε πιθανό ποσό
    for (let amount = 1; amount <= target; amount++) {

        for (let i = 0; i < moneyInCents.length; i++) {

            const coin = moneyInCents[i];


            if (coin.cents <= amount) {

                dp[amount] =
                    Math.min(
                        dp[amount],
                        dp[amount - coin.cents] + 1
                    );

            }

        }

    }


    // Αν δεν υπάρχει λύση
    if (dp[target] === Infinity) {

        return null;

    }


    // ========================================
    // ΦΤΙΑΧΝΟΥΜΕ ΤΗ ΛΥΣΗ
    // ========================================

    let remaining = target;

    let solution = [];


    while (remaining > 0) {

        // Βρίσκουμε όλα τα νομίσματα που
        // μπορούν να χρησιμοποιηθούν σε
        // μια βέλτιστη λύση
        const possibleCoins =
            moneyInCents.filter(function(coin) {

                return coin.cents <= remaining &&
                       dp[remaining - coin.cents] + 1 ===
                       dp[remaining];

            });


        if (possibleCoins.length === 0) {

            return null;

        }


        // Αν υπάρχουν πολλές εξίσου καλές λύσεις,
        // επιλέγουμε τυχαία μία.
        const selected =
            possibleCoins[
                Math.floor(
                    Math.random() * possibleCoins.length
                )
            ];


        solution.push({

            name: selected.name,
            value: selected.value,
            image: selected.image

        });


        remaining -= selected.cents;

    }


    return solution;

}


// ========================================
// ΔΗΜΙΟΥΡΓΙΑ ΔΙΑΘΕΣΙΜΩΝ ΧΡΗΜΑΤΩΝ
// ========================================

function createAvailableMoney() {

    const allowedMoney =
        getAllowedMoney();


    let solution =
        createExactPayment(allowedMoney);


    // ----------------------------------------
    // Αν δεν υπάρχει ακριβής λύση,
    // δημιουργούμε νέο γύρο.
    // ----------------------------------------

    if (solution === null) {

        console.error(
            "Δεν υπάρχει τρόπος ακριβούς πληρωμής για αυτό το ποσό."
        );

        return [];

    }


    let available = [...solution];


    // ----------------------------------------
    // ΠΡΟΣΘΕΤΟΥΜΕ ΠΕΡΙΣΠΑΣΜΟΥΣ
    // ----------------------------------------

    for (let i = 0; i < 6; i++) {

        const randomMoney =
            allowedMoney[
                Math.floor(
                    Math.random() * allowedMoney.length
                )
            ];


        available.push({

            name: randomMoney.name,
            value: randomMoney.value,
            image: randomMoney.image

        });

    }


    // ----------------------------------------
    // ΑΝΑΚΑΤΕΥΟΥΜΕ
    // ----------------------------------------

    available.sort(() => Math.random() - 0.5);


    return available;

}


// ========================================
// ΕΜΦΑΝΙΣΗ ΦΑΓΗΤΩΝ
// ========================================

function displayFoods() {

    foodItems.innerHTML = "";


    currentFoods.forEach(function(food) {

        const foodElement =
            document.createElement("div");


        foodElement.classList.add("foodItem");


        foodElement.innerHTML = `
            <img src="${food.image}" alt="${food.name}">
            <div>${food.name}</div>
            <div>
                ${food.price.toFixed(2).replace(".", ",")} €
            </div>
        `;


        foodItems.appendChild(foodElement);

    });

}


// ========================================
// ΕΜΦΑΝΙΣΗ ΔΙΑΘΕΣΙΜΩΝ ΧΡΗΜΑΤΩΝ
// ========================================

function displayMoney() {

    availableMoney.innerHTML = "";


    availableMoneyList.forEach(function(moneyItem, index) {

        const moneyElement =
            document.createElement("div");


        moneyElement.classList.add("moneyItem");


        moneyElement.innerHTML = `
            <img src="${moneyItem.image}" alt="${moneyItem.name}">
        `;


        moneyElement.addEventListener("click", function() {

            selectMoney(index);

        });


        availableMoney.appendChild(moneyElement);

    });

}


// ========================================
// ΕΠΙΛΟΓΗ ΧΡΗΜΑΤΟΣ
// ========================================

function selectMoney(index) {

    const selectedItem =
        availableMoneyList[index];


    selectedMoney.push(selectedItem);


    availableMoneyList.splice(index, 1);


    displayMoney();
    displaySelectedMoney();

}


// ========================================
// ΕΜΦΑΝΙΣΗ ΧΡΗΜΑΤΩΝ ΠΛΗΡΩΜΗΣ
// ========================================

function displaySelectedMoney() {

    paymentMoney.innerHTML = "";


    selectedMoney.forEach(function(moneyItem, index) {

        const moneyElement =
            document.createElement("div");


        moneyElement.classList.add("moneyItem");


        moneyElement.innerHTML = `
            <img src="${moneyItem.image}" alt="${moneyItem.name}">
        `;


        moneyElement.addEventListener("click", function() {

            removeSelectedMoney(index);

        });


        paymentMoney.appendChild(moneyElement);

    });

}


// ========================================
// ΑΦΑΙΡΕΣΗ ΧΡΗΜΑΤΟΣ ΑΠΟ ΠΛΗΡΩΜΗ
// ========================================

function removeSelectedMoney(index) {

    const removedMoney =
        selectedMoney[index];


    selectedMoney.splice(index, 1);


    availableMoneyList.push(removedMoney);


    displayMoney();
    displaySelectedMoney();

}

// ========================================
// ΕΛΕΓΧΟΣ ΑΠΑΝΤΗΣΗΣ
// ========================================

function checkAnswer() {

    // Αν έχει ήδη ολοκληρωθεί ο γύρος,
    // δεν κάνουμε τίποτα.
    if (roundFinished) {

        return;

    }


    // ----------------------------------------
    // ΥΠΟΛΟΓΙΖΟΥΜΕ ΠΟΣΑ ΧΡΗΜΑΤΑ ΕΠΕΛΕΞΕ
    // ----------------------------------------

    let paymentTotal = selectedMoney.reduce(function(total, moneyItem) {

        return total + moneyItem.value;

    }, 0);


    // Στρογγυλοποίηση για αποφυγή
    // προβλημάτων με δεκαδικούς.
    paymentTotal =
        Math.round(paymentTotal * 100) / 100;


    // ----------------------------------------
    // ΕΛΕΓΧΟΣ
    // ----------------------------------------

    if (paymentTotal === currentTotal) {

        // ------------------------------------
        // ΣΩΣΤΗ ΑΠΑΝΤΗΣΗ
        // ------------------------------------

        answerMessage.textContent = "Σωστά!";

        roundFinished = true;

        submitButton.style.display = "none";

        nextButton.style.display = "inline-block";

    }
    else {

        // ------------------------------------
        // ΛΑΘΟΣ ΑΠΑΝΤΗΣΗ
        // ------------------------------------

        if (paymentTotal < currentTotal) {

            answerMessage.textContent =
                "Το ποσό είναι μικρότερο από την τιμή.";

        }
        else {

            answerMessage.textContent =
                "Το ποσό είναι μεγαλύτερο από την τιμή.";

        }

    }

}