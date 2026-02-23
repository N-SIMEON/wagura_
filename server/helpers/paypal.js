const paypal = require("paypal-rest-sdk");

paypal.configure({
  mode: "sandbox",
  client_id: "ARq47kNbIX_3Al_q1mPqfCFsuX4stN0aC62s2z29NJpYvib7f7r6EyCKLs4kL-J6Ze2LitXpmyRwvapi",
  client_secret: "EFAjBvEDYyD-AEboOn17NdQtes1vIaLdf1wXtUF0eVwSpalCJk7GArebTj6AB8zncIvfMhRzz96ZKnH_",
});

module.exports = paypal;
