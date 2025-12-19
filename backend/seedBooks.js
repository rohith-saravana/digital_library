require('dotenv').config();
const mongoose = require('mongoose');
const Book = require('./models/Book');

const books = [
  { title: "To Kill a Mockingbird", author: "Harper Lee", isbn: "9780061120084", category: "Fiction", totalCopies: 5, description: "A gripping tale of racial injustice and childhood innocence.", publishedYear: 1960 },
  { title: "1984", author: "George Orwell", isbn: "9780451524935", category: "Dystopian", totalCopies: 4, description: "A dystopian social science fiction novel.", publishedYear: 1949 },
  { title: "Pride and Prejudice", author: "Jane Austen", isbn: "9780141439518", category: "Romance", totalCopies: 3, description: "A romantic novel of manners.", publishedYear: 1813 },
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", isbn: "9780743273565", category: "Fiction", totalCopies: 6, description: "The story of Jay Gatsby's obsession with Daisy Buchanan.", publishedYear: 1925 },
  { title: "Jane Eyre", author: "Charlotte Brontë", isbn: "9780141441146", category: "Gothic", totalCopies: 4, description: "The story of an orphaned girl who becomes a governess.", publishedYear: 1847 },
  { title: "Animal Farm", author: "George Orwell", isbn: "9780451526342", category: "Allegory", totalCopies: 5, description: "An allegorical novella about farm animals.", publishedYear: 1945 },
  { title: "Lord of the Flies", author: "William Golding", isbn: "9780571056866", category: "Fiction", totalCopies: 4, description: "A group of British boys stranded on an uninhabited island.", publishedYear: 1954 },
  { title: "The Catcher in the Rye", author: "J.D. Salinger", isbn: "9780316769174", category: "Fiction", totalCopies: 3, description: "The story of Holden Caulfield's experiences in New York City.", publishedYear: 1951 },
  { title: "Fahrenheit 451", author: "Ray Bradbury", isbn: "9781451673319", category: "Science Fiction", totalCopies: 5, description: "A dystopian novel about a future where books are banned.", publishedYear: 1953 },
  { title: "Brave New World", author: "Aldous Huxley", isbn: "9780060850524", category: "Science Fiction", totalCopies: 4, description: "A dystopian novel set in a futuristic World State.", publishedYear: 1932 },
  { title: "The Hobbit", author: "J.R.R. Tolkien", isbn: "9780547928227", category: "Fantasy", totalCopies: 6, description: "The adventures of Bilbo Baggins.", publishedYear: 1937 },
  { title: "Harry Potter and the Philosopher's Stone", author: "J.K. Rowling", isbn: "9780747532699", category: "Fantasy", totalCopies: 8, description: "The first book in the Harry Potter series.", publishedYear: 1997 },
  { title: "The Lord of the Rings", author: "J.R.R. Tolkien", isbn: "9780544003415", category: "Fantasy", totalCopies: 5, description: "The epic fantasy adventure of Frodo Baggins.", publishedYear: 1954 },
  { title: "Wuthering Heights", author: "Emily Brontë", isbn: "9780141439556", category: "Gothic", totalCopies: 3, description: "A tale of passion and revenge on the Yorkshire moors.", publishedYear: 1847 },
  { title: "The Chronicles of Narnia", author: "C.S. Lewis", isbn: "9780066238501", category: "Fantasy", totalCopies: 4, description: "The magical world of Narnia.", publishedYear: 1950 },
  { title: "Moby Dick", author: "Herman Melville", isbn: "9780142437247", category: "Adventure", totalCopies: 3, description: "The story of Captain Ahab's obsession with a white whale.", publishedYear: 1851 },
  { title: "The Odyssey", author: "Homer", isbn: "9780140268867", category: "Epic", totalCopies: 4, description: "The epic journey of Odysseus returning home from Troy.", publishedYear: -800 },
  { title: "Romeo and Juliet", author: "William Shakespeare", isbn: "9780743477116", category: "Drama", totalCopies: 5, description: "The tragic love story of two young star-crossed lovers.", publishedYear: 1597 },
  { title: "Hamlet", author: "William Shakespeare", isbn: "9780743477123", category: "Drama", totalCopies: 4, description: "The tragedy of Hamlet, Prince of Denmark.", publishedYear: 1603 },
  { title: "Macbeth", author: "William Shakespeare", isbn: "9780743477109", category: "Drama", totalCopies: 4, description: "The Scottish play about ambition and guilt.", publishedYear: 1623 },
  { title: "The Kite Runner", author: "Khaled Hosseini", isbn: "9781594631931", category: "Fiction", totalCopies: 5, description: "A story of friendship and redemption in Afghanistan.", publishedYear: 2003 },
  { title: "Life of Pi", author: "Yann Martel", isbn: "9780156027328", category: "Adventure", totalCopies: 4, description: "A boy's survival story with a Bengal tiger.", publishedYear: 2001 },
  { title: "The Book Thief", author: "Markus Zusak", isbn: "9780375842207", category: "Historical Fiction", totalCopies: 5, description: "A story narrated by Death during Nazi Germany.", publishedYear: 2005 },
  { title: "The Alchemist", author: "Paulo Coelho", isbn: "9780061122415", category: "Philosophy", totalCopies: 6, description: "A philosophical book about following your dreams.", publishedYear: 1988 },
  { title: "One Hundred Years of Solitude", author: "Gabriel García Márquez", isbn: "9780060883287", category: "Magical Realism", totalCopies: 3, description: "The multi-generational story of the Buendía family.", publishedYear: 1967 },
  { title: "The Da Vinci Code", author: "Dan Brown", isbn: "9780307474278", category: "Thriller", totalCopies: 5, description: "A mystery thriller involving religious history.", publishedYear: 2003 },
  { title: "Gone Girl", author: "Gillian Flynn", isbn: "9780307588364", category: "Thriller", totalCopies: 4, description: "A psychological thriller about a missing wife.", publishedYear: 2012 },
  { title: "The Girl with the Dragon Tattoo", author: "Stieg Larsson", isbn: "9780307454546", category: "Crime", totalCopies: 4, description: "A crime thriller set in Sweden.", publishedYear: 2005 },
  { title: "The Hunger Games", author: "Suzanne Collins", isbn: "9780439023528", category: "Dystopian", totalCopies: 6, description: "A dystopian novel about a televised fight to the death.", publishedYear: 2008 },
  { title: "Divergent", author: "Veronica Roth", isbn: "9780062024039", category: "Dystopian", totalCopies: 4, description: "A dystopian society divided into factions.", publishedYear: 2011 },
  { title: "The Fault in Our Stars", author: "John Green", isbn: "9780525478812", category: "Young Adult", totalCopies: 5, description: "A love story between two teenagers with cancer.", publishedYear: 2012 },
  { title: "Twilight", author: "Stephenie Meyer", isbn: "9780316015844", category: "Romance", totalCopies: 4, description: "A vampire romance novel.", publishedYear: 2005 },
  { title: "The Handmaid's Tale", author: "Margaret Atwood", isbn: "9780385490818", category: "Dystopian", totalCopies: 5, description: "A dystopian novel about reproductive rights.", publishedYear: 1985 },
  { title: "Dune", author: "Frank Herbert", isbn: "9780441172719", category: "Science Fiction", totalCopies: 4, description: "A science fiction epic set on the desert planet Arrakis.", publishedYear: 1965 },
  { title: "The Martian", author: "Andy Weir", isbn: "9780553418026", category: "Science Fiction", totalCopies: 5, description: "An astronaut's struggle to survive on Mars.", publishedYear: 2011 },
  { title: "Ready Player One", author: "Ernest Cline", isbn: "9780307887443", category: "Science Fiction", totalCopies: 4, description: "A virtual reality adventure in a dystopian future.", publishedYear: 2011 },
  { title: "The Shining", author: "Stephen King", isbn: "9780307743657", category: "Horror", totalCopies: 4, description: "A horror novel about a haunted hotel.", publishedYear: 1977 },
  { title: "It", author: "Stephen King", isbn: "9781501142970", category: "Horror", totalCopies: 3, description: "A horror novel about a shape-shifting entity.", publishedYear: 1986 },
  { title: "The Stand", author: "Stephen King", isbn: "9780307743688", category: "Horror", totalCopies: 3, description: "A post-apocalyptic dark fantasy novel.", publishedYear: 1978 },
  { title: "Sherlock Holmes", author: "Arthur Conan Doyle", isbn: "9780486474915", category: "Mystery", totalCopies: 5, description: "The complete adventures of Sherlock Holmes.", publishedYear: 1887 },
  { title: "Agatha Christie Collection", author: "Agatha Christie", isbn: "9780007527519", category: "Mystery", totalCopies: 4, description: "Classic mystery novels by Agatha Christie.", publishedYear: 1920 },
  { title: "The Girl on the Train", author: "Paula Hawkins", isbn: "9781594633669", category: "Thriller", totalCopies: 4, description: "A psychological thriller about an unreliable narrator.", publishedYear: 2015 },
  { title: "Big Little Lies", author: "Liane Moriarty", isbn: "9780399167065", category: "Drama", totalCopies: 4, description: "A story about three women and a school trivia night.", publishedYear: 2014 },
  { title: "Where the Crawdads Sing", author: "Delia Owens", isbn: "9780735219090", category: "Fiction", totalCopies: 6, description: "A coming-of-age story set in the marshes of North Carolina.", publishedYear: 2018 },
  { title: "Educated", author: "Tara Westover", isbn: "9780399590504", category: "Memoir", totalCopies: 5, description: "A memoir about education and family.", publishedYear: 2018 },
  { title: "Becoming", author: "Michelle Obama", isbn: "9781524763138", category: "Biography", totalCopies: 5, description: "The memoir of former First Lady Michelle Obama.", publishedYear: 2018 },
  { title: "Sapiens", author: "Yuval Noah Harari", isbn: "9780062316097", category: "History", totalCopies: 4, description: "A brief history of humankind.", publishedYear: 2011 },
  { title: "Atomic Habits", author: "James Clear", isbn: "9780735211292", category: "Self-Help", totalCopies: 6, description: "An easy and proven way to build good habits.", publishedYear: 2018 },
  { title: "The 7 Habits of Highly Effective People", author: "Stephen Covey", isbn: "9781982137274", category: "Self-Help", totalCopies: 5, description: "Powerful lessons in personal change.", publishedYear: 1989 },
  { title: "Think and Grow Rich", author: "Napoleon Hill", isbn: "9781585424337", category: "Self-Help", totalCopies: 4, description: "The classic guide to wealth and success.", publishedYear: 1937 },
  { title: "The Power of Now", author: "Eckhart Tolle", isbn: "9781577314806", category: "Spirituality", totalCopies: 4, description: "A guide to spiritual enlightenment.", publishedYear: 1997 }
];

async function seedBooks() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    // Clear existing books
    await Book.deleteMany({});
    console.log('Cleared existing books');
    
    // Add new books with availableCopies set to totalCopies
    const booksWithAvailability = books.map(book => ({
      ...book,
      availableCopies: book.totalCopies
    }));
    
    await Book.insertMany(booksWithAvailability);
    console.log(`Added ${books.length} books to the database`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding books:', error);
    process.exit(1);
  }
}

seedBooks();