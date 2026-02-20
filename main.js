fetch('product.json')
  .then(response => response.json())
  .then(data => {
    console.log(data); // See your products
    // Example: Display products
    data.forEach(product => {
      console.log(`Name: ${product.name}, Price: ${product.price}`);
    });
  })
  .catch(error => console.error('Error loading JSON:', error));
