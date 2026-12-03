
// חלק ב1

let book = {
    title: "מבוך הבדולח",
    author: "מיה קינן",
    pages: 320,
    price: 55
};

console.log(`${book.title} - ${book.pages}`);

book.inStock = true;
book.price = 100;

console.log(book);


// חלק ב2

function bookCard(b) {
    return `
        <div>
            <h2>📘 ${b.title}</h2>
            <p>${b.author}</p>
            <p>${b.pages} עמודים</p>
            <p>💰 ${b.price} ש"ח</p>
        </div>
    `;
}

document.body.innerHTML = bookCard(book);


// חלק ב3

function createBook(title, author, pages, price = 50) {
    return {
        title: title,
        author: author,
        pages: pages,
        price: price
    };
}

let book1 = createBook("מבוך הבדולח", "מיה קינן", 320, 55);
let book2 = createBook("אוצר של סיפורים", "שרה כהן", 200);


// חלק ב4

function discount(b, percent) {
    b.price = b.price * (1 - percent / 100);
}

let discountApplied = false;

function giveDiscount() {
    if (!discountApplied) {
        discount(book1, 20);
        discountApplied = true;
        displayBooks();
    }
}

function displayBooks() {
    document.body.innerHTML = `
        <div style="display:flex; gap:20px;">
            ${bookCard(book1)}
            ${bookCard(book2)}
        </div>

        <button onclick="giveDiscount()">
            הנחה של 20%
        </button>
    `;
}

function addOne(n) {
    return n + 1;
}

let x = 5;
x = addOne(x);

console.log(x);

displayBooks();
