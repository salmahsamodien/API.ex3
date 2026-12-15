
// API Exercise 3 - Building an Array from an API

const API_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";

// Fetch all API data
fetch(API_URL)
    .then(response => response.json())
    .then(data => {

        // Get data from the API
        const books = data.books;
        const authors = data.authors;
        const members = data.members;
        const loans = data.loans;

        console.log("All books:", books);
        console.log("All authors:", authors);
        console.log("All members:", members);
        console.log("All loans:", loans);


        // TASK 1: Create an empty array and use forEach() and push()
        // to fill it with { title, genre } objects

        const bookDetails = [];

        books.forEach(book => {
            bookDetails.push({
                title: book.title,
                genre: book.genre
            });
        });

        console.log("Book details:", bookDetails);


        // TASK 2: Use map() to build an array of member full names

        const memberNames = members.map(member => {
            return `${member.firstName} ${member.lastName}`;
        });

        console.log("Member full names:", memberNames);


        // TASK 3: Build an array of all genres, with no duplicates

        const genres = [...new Set(books.map(book => book.genre))];

        console.log("All genres:", genres);


        // TASK 4: Build an array of books that are out of stock

        const outOfStockBooks = books.filter(book => {
            return book.available === 0;
        });

        console.log("Out of stock books:", outOfStockBooks);


        // TASK 5: Build an array of overdue loans
        // Not yet returned and due before 1 December 2026

        const today = "2026-12-01";

        const overdueLoans = loans.filter(loan => {
            return loan.returned === null && loan.due < today;
        });

        console.log("Overdue loans:", overdueLoans);


        // TASK 6: Combine members and loans
        // Build an array of { name, totalLoans } objects

        const memberLoanTotals = members.map(member => {

            const totalLoans = loans.filter(loan => {
                return loan.memberId === member.id;
            }).length;

            return {
                name: `${member.firstName} ${member.lastName}`,
                totalLoans: totalLoans
            };

        });

        console.log("Member loan totals:", memberLoanTotals);

        // BONUS: Display books as an HTML list

        const bookList = document.getElementById("bookList");

        bookList.innerHTML = books.map(book => {
            return `<li>${book.title} - ${book.genre}</li>`;
        }).join("");



    })
    .catch(error => {
        console.error("Error fetching API data:", error);
    });

    

