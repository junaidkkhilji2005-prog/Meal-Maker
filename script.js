// 1. Create the menu object
const menu = {
  // 2. Private properties
  _meal: '',
  _price: 0,

  // 5-6. Setter for meal (must be a string)
  set meal(mealToCheck) {
    if (typeof mealToCheck === 'string') {
      this._meal = mealToCheck;
    }
  },

  // 7. Setter for price (must be a number)
  set price(priceToCheck) {
    if (typeof priceToCheck === 'number') {
      this._price = priceToCheck;
    }
  },

  // 9-10. Getter for today's special
  get todaysSpecial() {
    if (this._meal && this._price) {
      return `Today's Special is ${this._meal} for $${this._price}!`;
    } else {
      return 'Meal or price was not set correctly!';
    }
  }
};

// 8. Use setters to assign values safely
menu.meal = "Spaghetti";
menu.price = 5;

// 11. Get today's special
console.log(menu.todaysSpecial);