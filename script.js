const quotes = [
  "Bravery is not the absence of fear, but the triumph over it.",
  "Believe in yourself and you will be unstoppable.",
  "Your value doesn’t decrease based on someone’s inability to see your worth.",
  "Confidence comes from lifting others as much as lifting yourself.",
  "Every small step forward is a victory worth celebrating."
];

function showQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const quoteBox = document.getElementById("quote-box");
  quoteBox.textContent = quotes[randomIndex];
}

