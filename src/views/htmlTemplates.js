export function generateBookCard(book) {
  return `
    <div style="border:1px solid #ccc; padding:10px; margin-bottom:10px;">
      <h3><a href="/books/${book.book_id}">${book.book_name}</a></h3>
      <p><strong>Author:</strong> ${book.author ?? "N/A"}</p>
      <p><strong>Category:</strong> ${book.category ?? "N/A"}</p>
      <p><strong>Language:</strong> ${book.language ?? "N/A"}</p>
      <p><strong>Pages:</strong> ${book.pages ?? "N/A"}</p>
      <p><strong>Rating:</strong> ${book.rating ?? "N/A"}</p>
      <p><strong>Format:</strong> ${book.format ?? "N/A"}</p>
      <p><strong>Availability:</strong> ${book.availability ? "Available" : "Not Available"}</p>
      <p><strong>Published:</strong> ${book.publish_date ? new Date(book.publish_date).toLocaleDateString() : "N/A"}</p>
      <hr>
    </div>
  `;
}

export function generateBooksPage(title, books) {
  const content = books.map(generateBookCard).join("");
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>${title}</title>
    </head>
    <body>
      <h1>${title}</h1>
      ${content}
    </body>
    </html>
  `;
}

export function generateSingleBookPage(book) {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>${book.book_name}</title>
    </head>
    <body>
      <h1>${book.book_name}</h1>
      <p><strong>Author:</strong> ${book.author ?? "N/A"}</p>
      <p><strong>Category:</strong> ${book.category ?? "N/A"}</p>
      <p><strong>Language:</strong> ${book.language ?? "N/A"}</p>
      <p><strong>Pages:</strong> ${book.pages ?? "N/A"}</p>
      <p><strong>Rating:</strong> ${book.rating ?? "N/A"}</p>
      <p><strong>Format:</strong> ${book.format ?? "N/A"}</p>
      <p><strong>Availability:</strong> ${book.availability ? "Available" : "Not Available"}</p>
      <p><strong>Published:</strong> ${book.publish_date ? new Date(book.publish_date).toLocaleDateString() : "N/A"}</p>
    </body>
    </html>
  `;
}
