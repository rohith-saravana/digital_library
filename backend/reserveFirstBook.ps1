$token = Get-Content 'demo_token.txt'
$books = Invoke-RestMethod 'http://localhost:5000/api/books/search' -UseBasicParsing
$bookId = $books.books[0]._id
Write-Output "BOOK_ID=$bookId"
$reserve = Invoke-RestMethod -Method Post -Uri "http://localhost:5000/api/reservations/reserve/$bookId" -Headers @{ Authorization = "Bearer $token" } -UseBasicParsing
$reserve | ConvertTo-Json -Depth 3
$my = Invoke-RestMethod -Uri "http://localhost:5000/api/reservations/my-reservations" -Headers @{ Authorization = "Bearer $token" } -UseBasicParsing
$my | ConvertTo-Json -Depth 3
