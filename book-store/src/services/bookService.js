export const searchBooks = async (query) => {
  try {
    const res = await fetch(
      `https://www.googleapis.com/books/v1/volumes?q=${query}`
    );

    if (!res.ok) {
      throw new Error("Failed to fetch books");
    }

    const data = await res.json();
    return data.items || [];
  } catch (error) {
    console.error("Book API Error:", error);
    return [];
  }
};

export const getBookById = async (id) => {
  try {
    const res = await fetch(
      `https://www.googleapis.com/books/v1/volumes/${id}`
    );

    if (!res.ok) {
      throw new Error("Failed to fetch book details");
    }

    return await res.json();
  } catch (error) {
    console.error("Book Details Error:", error);
    return null;
  }
};


export const fetchSearchSuggestions = async (query) => {
  if (!query) return [];

  try {
    const res = await fetch(
      `https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=5`
    );

    const data = await res.json();
    return data.items || [];
  } catch (err) {
    console.error("Suggestion fetch error", err);
    return [];
  }
};
