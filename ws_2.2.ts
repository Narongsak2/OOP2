type BookTuple = [string, boolean];

const libraryInventory: BookTuple[] = [
    ["The Great Gatsby", true],
    ["To Kill a Mockingbird", false],
    ["1984", true],
    ["Pride and Prejudice", false],
    ["The Catcher in the Rye", false]
];
function checkLibrarySystem(books: BookTuple[]) {
    let totalAvailable = 0;
    let totalBorrowed = 0;
    books.forEach(book => {
        const title = book[0];
        const isBorrowed = book[1];
        if (isBorrowed === true) {
            
            console.log(`${title} - Status: Borrowed`);
            totalBorrowed++; 
        } else {
            console.log(`${title} - Status: Available`);
            totalAvailable++; 
        }
    });

    console.log(`Total Available Books: ${totalAvailable}`);
    console.log(`Total Borrowed Books: ${totalBorrowed}`);
}

checkLibrarySystem(libraryInventory);