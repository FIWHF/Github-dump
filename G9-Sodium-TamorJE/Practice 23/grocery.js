var groceryList = [];

function addItem() {
    let item = document.forms["groForm"]["groceryItem"].value;
    let price = document.forms["groForm"]["price"].value;

    let groceryList = {
        item: item,
        price: price,
    };

    groceryList.push(groceryList)
}

function printGrocery() {
    console.log(groceryList);
}

function saveGrocery() {
    localStorage.setItem("grocery", JSON.stringify(groceryItem))
}