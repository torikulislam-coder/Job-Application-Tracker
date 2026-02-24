 Answers to Questions
1️ Difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll
🔹 getElementById()

Selects a single element using its unique id.

Returns one element.

Fast and specific because IDs should be unique in a document.

Example:

document.getElementById("title");
🔹 getElementsByClassName()

Selects elements using a class name.

Returns a live HTMLCollection.

"Live" means if the DOM changes, the collection updates automatically.

Example:

document.getElementsByClassName("card");
🔹 querySelector()

Selects the first matching element using any valid CSS selector.

More flexible than the previous two.

Example:

document.querySelector(".card");
document.querySelector("#title");
🔹 querySelectorAll()

Selects all matching elements using CSS selectors.

Returns a static NodeList.

Unlike getElementsByClassName, it does not update automatically if DOM changes.

Example:

document.querySelectorAll(".card");
