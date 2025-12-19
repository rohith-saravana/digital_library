const fs = require('fs');
const fetch = require('node-fetch');
(async () => {
  try {
    const token = fs.readFileSync('demo_token.txt', 'utf8').trim();
    const searchRes = await fetch('http://localhost:5000/api/books/search');
    const searchJson = await searchRes.json();
    const book = searchJson.books && searchJson.books[0];
    if (!book) return console.error('No book found to reserve');
    console.log('Reserving book:', book.title, book._id);

    const reserveRes = await fetch(`http://localhost:5000/api/reservations/reserve/${book._id}`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' }
    });
    const reserveJson = await reserveRes.json();
    console.log('Reserve response:', reserveJson);

    const myRes = await fetch('http://localhost:5000/api/reservations/my-reservations', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const myJson = await myRes.json();
    console.log('My reservations (count):', Array.isArray(myJson) ? myJson.length : 'N/A');
    console.log(JSON.stringify(myJson, null, 2));
  } catch (err) {
    console.error('ERR', err);
    process.exit(1);
  }
})();
