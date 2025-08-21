// Get the form element and input fields by their IDs
const form = document.getElementById("registration-form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

// Add an event listener to the form for the 'submit' event.
// The `e` parameter is the event object.
form.addEventListener("submit", function (e) {
  // Prevent the default form submission behavior (reloading the page).
  // This is crucial for client-side validation to work.
  e.preventDefault();

  // Step 1: Check if all required fields are filled out.
  // The 'checkRequired' function is called with an array of all input fields.
  // This is the first validation step. If any field is empty, the function returns false.
  const isRequiredValid = checkRequired([
    username,
    email,
    password,
    confirmPassword,
  ]);

  // A flag to track the overall form validity. Initially, it depends on the required fields check.
  let isFormValid = isRequiredValid;

  // Step 2: If the required fields are all filled, proceed with more specific validations.
  if (isRequiredValid) {
    // Validate the username's length (between 3 and 15 characters).
    const isUsernameValid = checkLength(username, 3, 15);
    // Validate the email format using a regular expression.
    const isEmailValid = checkEmail(email);
    // Validate the password's length (between 6 and 25 characters).
    const isPasswordValid = checkLength(password, 6, 25);
    // Check if the 'password' and 'confirmPassword' fields have the same value.
    const isPasswordMatch = checkPasswordMatch(password, confirmPassword);

    // Update the 'isFormValid' flag. The form is only valid if ALL these checks pass.
    // The `&&` (logical AND) operator ensures this.
    isFormValid =
      isUsernameValid && isEmailValid && isPasswordValid && isPasswordMatch;
  }

  // Step 3: If all validations pass, perform a successful form action.
  if (isFormValid) {
    // Show a success message to the user.
    alert("Registration successful!");
    // Reset the form fields to their initial empty state.
    form.reset();
    // Reset the CSS classes on all form groups to remove any success/error styling.
    // This ensures the form is clean for a new submission.
    document.querySelectorAll(".form-group").forEach((group) => {
      group.className = "form-group";
    });
  }
});

/**
 * Function: checkPasswordMatch(input1, input2)
 *
 * @param {HTMLElement} input1 - The first input element (e.g., password).
 * @param {HTMLElement} input2 - The second input element (e.g., confirmPassword).
 * @returns {boolean} - Returns true if the values match, false otherwise.
 *
 * This function compares the values of two input fields. It is specifically used to
 * verify that the 'password' and 'confirm password' fields are identical. If they are
 * not, it calls 'showError' on the second input to display an error message.
 */
function checkPasswordMatch(input1, input2) {
  if (input1.value !== input2.value) {
    showError(input2, "Passwords do not match");
    return false;
  }
  return true;
}

/**
 * Function: checkEmail(email)
 *
 * @param {HTMLElement} email - The input element for the email field.
 * @returns {boolean} - Returns true if the email is valid, false otherwise.
 *
 * This function uses a regular expression (regex) to validate the email format.
 * A regex is a sequence of characters that defines a search pattern.
 * The pattern `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` is a common and robust way to check for a basic email structure.
 * - `^` asserts the start of the string.
 * - `[^\s@]+` matches one or more characters that are not a whitespace or `@`.
 * - `@` matches the literal `@` symbol.
 * - `[^\s@]+` matches one or more characters that are not a whitespace or `@`.
 * - `\.` matches a literal dot (`.`).
 * - `[^\s@]+` matches one or more characters that are not a whitespace or `@`.
 * - `$` asserts the end of the string.
 * The `test()` method of the regex object checks if the email value matches the pattern.
 * The `.trim()` method removes any leading or trailing whitespace from the input value before validation.
 */
function checkEmail(email) {
  // Email regex that covers most common email formats
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailRegex.test(email.value.trim())) {
    showSuccess(email);
    return true;
  } else {
    showError(email, "Email is not valid");
    return false;
  }
}

/**
 * Function: checkLength(input, min, max)
 *
 * @param {HTMLElement} input - The input element to be checked (e.g., username, password).
 * @param {number} min - The minimum allowed length.
 * @param {number} max - The maximum allowed length.
 * @returns {boolean} - Returns true if the length is within the range, false otherwise.
 *
 * This function validates the length of an input field's value. It checks if the
 * value's length is less than the minimum or greater than the maximum. It uses the
 * `formatFieldName` function to generate a user-friendly error message that is dynamically
 * tailored to the specific input field.
 */
function checkLength(input, min, max) {
  if (input.value.length < min) {
    showError(
      input,
      `${formatFieldName(input)} must be at least ${min} characters.`
    );
    return false;
  } else if (input.value.length > max) {
    showError(
      input,
      `${formatFieldName(input)} must be less than ${max} characters.`
    );
    return false;
  } else {
    showSuccess(input);
    return true;
  }
}

/**
 * Function: checkRequired(inputArray)
 *
 * @param {Array<HTMLElement>} inputArray - An array of input elements to be checked.
 * @returns {boolean} - Returns true if all fields have a value, false otherwise.
 *
 * This is the first validation check performed on form submission. It iterates through
 * the provided array of inputs and checks if each one's value is empty.
 * The `.trim()` method is used to ensure that inputs with only whitespace are
 * considered empty. If an empty field is found, it calls 'showError' and sets
 * the `isValid` flag to false. It uses `forEach` to iterate, ensuring that all
 * empty fields are marked with an error, not just the first one.
 */
function checkRequired(inputArray) {
  let isValid = true;

  inputArray.forEach((input) => {
    // Password is required
    if (input.value.trim() === "") {
      showError(input, `${formatFieldName(input)} is required`);
      isValid = false;
    } else {
      showSuccess(input);
    }
  });
  return isValid;
}

/**
 * Function: formatFieldName(input)
 *
 * @param {HTMLElement} input - The input element.
 * @returns {string} - The formatted name of the field (e.g., 'username' becomes 'Username').
 *
 * This function takes the `id` of an input element and formats it into a
 * capitalized, user-friendly name. For example, an input with the `id="username"`
 * will be converted to "Username".
 * - `input.id.charAt(0).toUpperCase()` gets the first character of the ID and capitalizes it.
 * - `input.id.slice(1)` gets the rest of the string from the second character onwards.
 * These two parts are then concatenated to form the final formatted string.
 */
function formatFieldName(input) {
  // input id: username -> Username
  return input.id.charAt(0).toUpperCase() + input.id.slice(1);
}

/**
 * Function: showError(input, message)
 *
 * @param {HTMLElement} input - The input element associated with the error.
 * @param {string} message - The error message to be displayed.
 *
 * This function is called when a validation check fails. It visually marks the
 * form group as an error.
 * - `input.parentElement` gets the parent element of the input, which is the `div.form-group`.
 * - `formGroup.className = "form-group error"` adds the 'error' class. This class typically
 * changes the border color of the input and the text color of the error message to red.
 * - `formGroup.querySelector("small")` finds the `<small>` tag inside the form group.
 * - `small.innerText = message` sets the text content of the `<small>` tag to the provided error message.
 */
function showError(input, message) {
  const formGroup = input.parentElement;
  formGroup.className = "form-group error";
  const small = formGroup.querySelector("small");
  small.innerText = message;
}

/**
 * Function: showSuccess(input)
 *
 * @param {HTMLElement} input - The input element that has passed validation.
 *
 * This function is called when a validation check succeeds. It visually marks the
 * form group as a success.
 * - `input.parentElement` gets the parent `div.form-group`.
 * - `formGroup.className = "form-group success"` adds the 'success' class. This class
 * typically changes the border color of the input to green.
 */
function showSuccess(input) {
  const formGroup = input.parentElement;
  formGroup.className = "form-group success";
}
