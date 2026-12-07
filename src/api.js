const products = [
  {
    id: 1,
    name: "Laptop",
    price: 1200,
  },
  {
    id: 2,
    name: "Keyboard",
    price: 80,
  },
  {
    id: 3,
    name: "Monitor",
    price: 300,
  },
  {
    id: 4,
    name: "Mouse",
    price: 50,
  },
  {
    id: 5,
    name: "Headphones",
    price: 100,
  },
];

export function searchProducts(query, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException("Aborted", "AbortError"));
      return;
    }

    // Shorter queries take longer.
    const delay = Math.max(200, 1000 - query.length * 150);

    const timer = setTimeout(() => {
      if (signal?.aborted) {
        reject(new DOMException("Aborted", "AbortError"));
        return;
      }

      if (query.toLowerCase() === "fail") {
        reject(new Error("Search failed"));
        return;
      }

      const lowerQuery = query.toLowerCase();

      const results = products.filter((product) =>
        product.name.toLowerCase().includes(lowerQuery)
      );

      resolve(results);
    }, delay);

    signal?.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);

        reject(
          new DOMException("Aborted", "AbortError")
        );
      },
      { once: true }
    );
  });
}

export function saveFavorite(id, favorite, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException("Aborted", "AbortError"));
      return;
    }

    const timer = setTimeout(() => {
      if (signal?.aborted) {
        reject(new DOMException("Aborted", "AbortError"));
        return;
      }

      if (id === 3) {
        reject(
          new Error("Could not save Monitor favorite")
        );
        return;
      }

      resolve({
        id,
        favorite,
      });
    }, 400);

    signal?.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);

        reject(
          new DOMException("Aborted", "AbortError")
        );
      },
      { once: true }
    );
  });
}