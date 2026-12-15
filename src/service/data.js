const URL = "https://openlibrary.org/search.json?q=javascript&fields=*";

export function getData() {
  try {
    return fetch(URL + "?num_items=20").then((response) => {
      let data = response.json();
      return data;
    });
  } catch (error) {
    console.error(error);
  }
}

export function getBookDetail(bookid) {
  try {
    return fetch(URL + "?id" + bookid).then((response) => {
      let data = response.json();
      return data;
    });
  } catch (error) {
    console.error(error);
  }
}

export function getBookSearch(word) {
  try {
    return fetch(URL + "?ketword=" + word).then((response) => {
      let data = response.json();
      return data;
    });
  } catch (error) {
    console.error(error);
  }
}
