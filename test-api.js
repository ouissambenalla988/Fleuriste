// Test API endpoint directly
// Run this in browser console or as a test

const testOrder = {
  customer_name: "Test User",
  customer_email: "test@example.com",
  customer_phone: "0612345678",
  delivery_address: "123 Rue Test",
  delivery_city: "Casablanca",
  delivery_date: "2024-02-10",
  card_message: "Test message",
  message: "Test instructions",
  items: [
    {
      product_id: 1,
      product_name: "Test Product",
      quantity: 1,
      price: 100.00
    }
  ],
  total_price: 100.00,
  delivery_fee: 30.00,
  final_total: 130.00
};

fetch("/api/orders/create", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(testOrder)
})
  .then(r => {
    console.log("Status:", r.status);
    console.log("Headers:", Object.fromEntries(r.headers));
    return r.text();
  })
  .then(text => {
    console.log("Response text:", text);
    try {
      console.log("Response JSON:", JSON.parse(text));
    } catch (e) {
      console.log("Not JSON");
    }
  })
  .catch(e => console.error("Error:", e));
