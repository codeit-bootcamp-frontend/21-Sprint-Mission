function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function showError(input, message) {
  input.classList.add('error');
  
  const inputItem = input.closest('.inputItem');
  if (!inputItem) return;
  
  const existingError = inputItem.querySelector('.errorMessage');
  if (existingError) {
    existingError.remove();
  }
  
  if (message) {
    const errorMessage = document.createElement('span');
    errorMessage.className = 'errorMessage';
    errorMessage.textContent = message;
    inputItem.appendChild(errorMessage);
  }
}

function removeError(input) {
  input.classList.remove('error');
  const inputItem = input.closest('.inputItem');
  if (inputItem) {
    const errorMessage = inputItem.querySelector('.errorMessage');
    if (errorMessage) {
      errorMessage.remove();
    }
  }
}

function togglePasswordVisibility(input, button) {
  const img = button.querySelector('img');
  const isPassword = input.type === 'password';
  
  if (isPassword) {
    input.type = 'text';
    img.src = 'images/icons/eye-visible.png';
    img.alt = '비밀번호 보기 상태 아이콘';
    button.setAttribute('aria-label', '비밀번호 숨기기');
  } else {
    input.type = 'password';
    img.src = 'images/icons/eye-invisible.png';
    img.alt = '비밀번호 숨김 상태 아이콘';
    button.setAttribute('aria-label', '비밀번호 보기');
  }
}

function initLoginForm() {
  const loginForm = document.getElementById('loginForm');
  if (!loginForm) return;
  
  const emailInput = document.getElementById('userEmail');
  const passwordInput = document.getElementById('userPw');
  const submitButton = loginForm.querySelector('button[type="submit"]');
  const passwordToggleButton = document.querySelector('#loginForm .pwToggleButton');
  
  let emailError = false;
  let passwordError = false;
  
  function validateLoginEmail() {
    const email = emailInput.value.trim();
    
    if (!email) {
      showError(emailInput, '이메일을 입력해주세요.');
      emailError = true;
      return false;
    } else if (!validateEmail(email)) {
      showError(emailInput, '잘못된 이메일 형식 입니다.');
      emailError = true;
      return false;
    } else {
      removeError(emailInput);
      emailError = false;
      return true;
    }
  }
  
  function validateLoginPassword() {
    const password = passwordInput.value;
    
    if (!password) {
      showError(passwordInput, '비밀번호를 입력해주세요.');
      passwordError = true;
      return false;
    } else if (password.length < 8) {
      showError(passwordInput, '비밀번호를 8자 이상 입력해주세요.');
      passwordError = true;
      return false;
    } else {
      removeError(passwordInput);
      passwordError = false;
      return true;
    }
  }
  
  function updateSubmitButton() {
    if (emailError || passwordError || !emailInput.value.trim() || !passwordInput.value) {
      submitButton.disabled = true;
    } else {
      submitButton.disabled = false;
    }
  }
  
  emailInput.addEventListener('blur', () => {
    validateLoginEmail();
    updateSubmitButton();
  });
  
  emailInput.addEventListener('input', () => {
    if (emailInput.classList.contains('error')) {
      validateLoginEmail();
    }
    updateSubmitButton();
  });
  
  passwordInput.addEventListener('blur', () => {
    validateLoginPassword();
    updateSubmitButton();
  });
  
  passwordInput.addEventListener('input', () => {
    if (passwordInput.classList.contains('error')) {
      validateLoginPassword();
    }
    updateSubmitButton();
  });
  
  if (passwordToggleButton) {
    passwordToggleButton.addEventListener('click', () => {
      togglePasswordVisibility(passwordInput, passwordToggleButton);
    });
  }
  
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const isEmailValid = validateLoginEmail();
    const isPasswordValid = validateLoginPassword();
    
    if (isEmailValid && isPasswordValid) {
      window.location.href = 'items.html';
    } else {
      updateSubmitButton();
    }
  });
  
  updateSubmitButton();
}

function initSignupForm() {
  const signupForm = document.getElementById('signupForm');
  if (!signupForm) return;
  
  const emailInput = document.getElementById('email');
  const nicknameInput = document.getElementById('nickname');
  const passwordInput = document.getElementById('password');
  const passwordConfirmationInput = document.getElementById('passwordConfirmation');
  const submitButton = signupForm.querySelector('button[type="submit"]');
  const passwordToggleButtons = document.querySelectorAll('#signupForm .pwToggleButton');
  
  let emailError = false;
  let nicknameError = false;
  let passwordError = false;
  let passwordConfirmationError = false;
  
  function validateSignupEmail() {
    const email = emailInput.value.trim();
    
    if (!email) {
      showError(emailInput, '이메일을 입력해주세요.');
      emailError = true;
      return false;
    } else if (!validateEmail(email)) {
      showError(emailInput, '잘못된 이메일 형식 입니다.');
      emailError = true;
      return false;
    } else {
      removeError(emailInput);
      emailError = false;
      return true;
    }
  }
  
  function validateNickname() {
    const nickname = nicknameInput.value.trim();
    
    if (!nickname) {
      showError(nicknameInput, '닉네임을 입력해주세요.');
      nicknameError = true;
      return false;
    } else {
      removeError(nicknameInput);
      nicknameError = false;
      return true;
    }
  }
  

  function validateSignupPassword() {
    const password = passwordInput.value;
    
    if (!password) {
      showError(passwordInput, '비밀번호를 입력해주세요.');
      passwordError = true;
      return false;
    } else if (password.length < 8) {
      showError(passwordInput, '비밀번호를 8자 이상 입력해주세요.');
      passwordError = true;
      return false;
    } else {
      removeError(passwordInput);
      passwordError = false;
  
      if (passwordConfirmationInput.value) {
        validatePasswordConfirmation();
      }
      return true;
    }
  }
  
  function validatePasswordConfirmation() {
    const password = passwordInput.value;
    const passwordConfirmation = passwordConfirmationInput.value;
    
    if (passwordConfirmation && password !== passwordConfirmation) {
      showError(passwordConfirmationInput, '비밀번호가 일치하지 않습니다.');
      passwordConfirmationError = true;
      return false;
    } else {
      removeError(passwordConfirmationInput);
      passwordConfirmationError = false;
      return true;
    }
  }
  
  function updateSubmitButton() {
    const hasEmptyFields = 
      !emailInput.value.trim() || 
      !nicknameInput.value.trim() || 
      !passwordInput.value ||
      !passwordConfirmationInput.value;
    
    if (
      emailError || 
      nicknameError || 
      passwordError || 
      passwordConfirmationError ||
      hasEmptyFields
    ) {
      submitButton.disabled = true;
    } else {
      submitButton.disabled = false;
    }
  }
  
  emailInput.addEventListener('blur', () => {
    validateSignupEmail();
    updateSubmitButton();
  });
  
  emailInput.addEventListener('input', () => {
    if (emailInput.classList.contains('error')) {
      validateSignupEmail();
    }
    updateSubmitButton();
  });
  
  nicknameInput.addEventListener('blur', () => {
    validateNickname();
    updateSubmitButton();
  });
  
  nicknameInput.addEventListener('input', () => {
    if (nicknameInput.classList.contains('error')) {
      validateNickname();
    }
    updateSubmitButton();
  });
  
  passwordInput.addEventListener('blur', () => {
    validateSignupPassword();
    
    if (passwordConfirmationInput.value) {
      validatePasswordConfirmation();
    }
    updateSubmitButton();
  });
  
  passwordInput.addEventListener('input', () => {
    if (passwordInput.classList.contains('error')) {
      validateSignupPassword();
    }
    
    if (passwordConfirmationInput.value) {
      validatePasswordConfirmation();
    }
    updateSubmitButton();
  });
  

  passwordConfirmationInput.addEventListener('blur', () => {
    validatePasswordConfirmation();
    updateSubmitButton();
  });
  
  passwordConfirmationInput.addEventListener('input', () => {
    if (passwordConfirmationInput.classList.contains('error')) {
      validatePasswordConfirmation();
    }
    updateSubmitButton();
  });
  
  passwordToggleButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
      const targetInput = index === 0 ? passwordInput : passwordConfirmationInput;
      togglePasswordVisibility(targetInput, button);
    });
  });
  
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const isEmailValid = validateSignupEmail();
    const isNicknameValid = validateNickname();
    const isPasswordValid = validateSignupPassword();
    const isPasswordConfirmationValid = validatePasswordConfirmation();
    
    if (isEmailValid && isNicknameValid && isPasswordValid && isPasswordConfirmationValid) {
      window.location.href = 'login.html';
    } else {
      updateSubmitButton();
    }
  });
  
  updateSubmitButton();
}

document.addEventListener('DOMContentLoaded', () => {
  initLoginForm();
  initSignupForm();
});
