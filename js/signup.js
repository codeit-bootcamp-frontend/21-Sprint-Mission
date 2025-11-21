const signBtn = document.querySelector('#signup_btn');
const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const checkEmail = document.querySelector('#user_email');
const checkPassword = document.querySelector('#user_password');
const checkNick = document.querySelector('#user_nick');
const checkPasswordConfirm = document.querySelector('#user_password_check');
const passwordToggleButtons = document.querySelectorAll('.password__view');

const feedbackEmail = checkEmail.closest('.input__box.email').querySelector('.input__feedback');
const feedbackPassword = checkPassword.closest('.input__box.password').querySelector('.input__feedback');
const feedbackNick = checkNick.closest('.input__box.nickName').querySelector('.input__feedback');
const feedbackPasswordConfirm = checkPasswordConfirm.closest('.input__box.passwordCheck').querySelector('.input__feedback');

signBtn.disabled = true;

function disablesignBtn() {
  /* 
  비활성화 조건 
  1. 이메일 입력 값이 없거나 잘못된 이메일 형식인 경우
  2. 비밀번호 입력 값이 없거나 8자 미만인 경우
  3. 닉네임 입력 값이 없는경우
  */

  const isEmailValid = checkEmail.value.length > 0 && emailPattern.test(checkEmail.value);
  const isPasswordValid = checkPassword.value.length >= 8;
  const isNickValid = checkNick.value.length > 0;
  const isPasswordConfirmValid = checkPasswordConfirm.value.length > 0 && checkPasswordConfirm.value === checkPassword.value;

  if (isEmailValid && isPasswordValid && isNickValid && isPasswordConfirmValid) {
    signBtn.disabled = false;
  } else {
    signBtn.disabled = true;
  }
}

checkEmail.addEventListener('input', function() {
  feedbackEmail.classList.remove('active');
  checkEmail.classList.remove('error');

  if (checkEmail.value.length > 0 && !emailPattern.test(checkEmail.value)) {
    feedbackEmail.classList.add('active');
    feedbackEmail.textContent = '잘못된 이메일 형식입니다.';
    checkEmail.classList.add('error');
  }
  disablesignBtn();
});

checkEmail.addEventListener('blur', function() {
  if (checkEmail.value.trim() === '') {
    feedbackEmail.classList.add('active');
    feedbackEmail.textContent = '이메일을 입력해주세요.';
    checkEmail.classList.add('error');
  }
  disablesignBtn();
});

checkPassword.addEventListener('input', function() {
  feedbackPassword.classList.remove('active');
  checkPassword.classList.remove('error');

  if (checkPassword.value.length > 0 && checkPassword.value.length < 8) {
    feedbackPassword.classList.add('active');
    feedbackPassword.textContent = '비밀번호를 8자 이상 입력해주세요.';
    checkPassword.classList.add('error');
  }
  disablesignBtn();
});

checkPassword.addEventListener('blur', function() {
  if (checkPassword.value.trim() === '') {
    feedbackPassword.classList.add('active');
    feedbackPassword.textContent = '비밀번호를 입력해주세요.';
    checkPassword.classList.add('error');
  }
  disablesignBtn();
});

checkPasswordConfirm.addEventListener('input', function() {
  feedbackPasswordConfirm.classList.remove('active');
  checkPasswordConfirm.classList.remove('error');

  if (checkPasswordConfirm.value.length > 0 && checkPasswordConfirm.value !== checkPassword.value) {
    feedbackPasswordConfirm.classList.add('active');
    feedbackPasswordConfirm.textContent = '비밀번호가 일치하지 않습니다.';
    checkPasswordConfirm.classList.add('error');
  }
  disablesignBtn();
});

checkPasswordConfirm.addEventListener('blur', function() {
  if (checkPasswordConfirm.value.trim() === '') {
    feedbackPasswordConfirm.classList.add('active');
    feedbackPasswordConfirm.textContent = '비밀번호 확인을 입력해주세요.';
    checkPasswordConfirm.classList.add('error');
  } else if (checkPasswordConfirm.value !== checkPassword.value) {
    feedbackPasswordConfirm.classList.add('active');
    feedbackPasswordConfirm.textContent = '비밀번호가 일치하지 않습니다.';
    checkPasswordConfirm.classList.add('error');
  }
  disablesignBtn();
});

passwordToggleButtons.forEach(function(button) {
  button.addEventListener('click', function(event) {
    event.preventDefault();
    const targetInput = button.closest('.password__box').querySelector('input');
    if (!targetInput) return;

    if (targetInput.type === 'password') {
      targetInput.type = 'text';
      button.classList.add('on');
    } else {
      targetInput.type = 'password';
      button.classList.remove('on');
    }
  });
});

signBtn.addEventListener('click', function(event) {
  event.preventDefault(); // 새로고침 방지
  let isValid = true;

  // --- 이메일 검사 ---
  if (checkEmail.value.trim() === '') {
    feedbackEmail.classList.add('active');
    feedbackEmail.textContent = '이메일을 입력해주세요.';
    checkEmail.classList.add('error');
    isValid = false;
  } else if (!emailPattern.test(checkEmail.value)) {
    feedbackEmail.classList.add('active');
    feedbackEmail.textContent = '잘못된 이메일입니다.';
    checkEmail.classList.add('error');
    isValid = false;
  } else {
    feedbackEmail.classList.remove('active');
    checkEmail.classList.remove('error');
  };

  // --- 닉네임 검사 ---
  if (checkNick.value.trim() === '') {
    feedbackNick.classList.add('active');
    feedbackNick.textContent = '닉네임을 입력해주세요.';
    checkNick.classList.add('error');
    isValid = false;
  } else {
    feedbackNick.classList.remove('active');
    checkNick.classList.remove('error');
  };

  // --- 비밀번호 검사 ---
  if (checkPassword.value === '') {
    feedbackPassword.classList.add('active');
    feedbackPassword.textContent = '비밀번호를 입력해주세요.';
    checkPassword.classList.add('error');
    isValid = false;
  } else if (checkPassword.value.length < 8) {
    feedbackPassword.classList.add('active');
    feedbackPassword.textContent = '비밀번호를 8자 이상 입력해주세요.';
    checkPassword.classList.add('error');
    isValid = false;
  } else {
    feedbackPassword.classList.remove('active');
    checkPassword.classList.remove('error');
  };

  // --- 비밀번호 확인 검사 ---
  if (checkPasswordConfirm.value === '') {
    feedbackPasswordConfirm.classList.add('active');
    feedbackPasswordConfirm.textContent = '비밀번호 확인을 입력해주세요.';
    checkPasswordConfirm.classList.add('error');
    isValid = false;
  } else if (checkPasswordConfirm.value !== checkPassword.value) {
    feedbackPasswordConfirm.classList.add('active');
    feedbackPasswordConfirm.textContent = '비밀번호가 일치하지 않습니다.';
    checkPasswordConfirm.classList.add('error');
    isValid = false;
  } else {
    feedbackPasswordConfirm.classList.remove('active');
    checkPasswordConfirm.classList.remove('error');
  };

  if (isValid) { 
    location.href = '/items.html';
    // alert('로그인 성공');
  };
});