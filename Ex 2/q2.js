/**
 * Q2: String – Username Generator
 */
/*
let fullName = "   Ravi Kumar   ";
fullName = fullName.trim().toLowerCase();

let spaceIndex = fullName.indexOf(" ");
let firstName = fullName.substring(0, spaceIndex);
let lastName = fullName.substring(spaceIndex + 1);

let username = firstName + lastName.slice(-3);
console.log("Generated username:", username);
*/



// Given full name
let fullName = "  Ravi Kumar  ";

// Step 1: Convert to lowercase and remove extra spaces
fullName = fullName.trim().toLowerCase(); 

// Step 2: Split into first and last name
let parts = fullName.split(" ");
let firstName = parts[0];
let lastName = parts[1];

// Step 3: Create username (first name + last 3 letters of last name)
let username = firstName + lastName.slice(-3);

// Step 4: Display the final username
console.log("Username:", username);