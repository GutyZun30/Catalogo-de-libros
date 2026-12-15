const URL = "https://openlibrary.org/search.json?fields=*";

export function getData() {
  try {
    return fetch(URL + "&q=javascript&limit=20").then((response) => {
      let data = response.json();
      return data.then((data) => data.docs);
    });
  } catch (error) {
    console.error(error);
  }
}

export function getBookDetail(bookid) {
  try {
    return fetch(URL + "&q=" + encodeURIComponent("key:/works/" + bookid) + "&limit=1").then((response) => {
      let data = response.json();
      return data.then((data) => data.docs);
    });
  } catch (error) {
    console.error(error);
  }
}

export function getBookSearch(word) {
  try {
    return fetch(URL + "&q=" + encodeURIComponent(word) + "&limit=20").then((response) => {
      let data = response.json();
      return data.then((data) => data.docs);
    });
  } catch (error) {
    console.error(error);
  }
}
