// -----변수선언-----
const inputBoxes = document.querySelectorAll('.loginInput');
const submitBtn = document.querySelector('.submitBtn');
const emailValidation = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordValidation = /^.{8,}$/;
const passwordEyeIcons = document.getElementsByClassName('passwordEyeIcon');



// -----함수선언-----
// 1. 인풋 값 검증 후 에러 표현
function showError (e) {
  const box = e.target.closest('.inputBox');
  const content = e.target.value.trim();

  let errorMsg = box.parentElement.querySelector('.inputBoxErrorText');
  if (!errorMsg) {
    errorMsg = document.createElement('span');
    errorMsg.classList.add('inputBoxErrorText', 'text-lg-semibold');
    box.parentElement.appendChild(errorMsg);
  }

  box.classList.add('inputBoxError');

  switch(e.target.id){
    case 'email':
      if(content === '') {
        errorMsg.textContent = `이메일을 입력해주세요.`;
      } else if(!emailValidation.test(content)) {
        errorMsg.textContent = `잘못된 이메일 형식입니다.`;
      } else {
        box.classList.remove('inputBoxError');
        errorMsg.remove()
        box.classList.remove('inputBoxError');
      }
      break;

    case 'name':
      if(content ===''){
        errorMsg.textContent = '닉네임을 입력해주세요.'
      } else {
        box.classList.remove('inputBoxError');
        errorMsg.remove();
        box.classList.remove('inputBoxError');
      }
      break;

    case 'password':
      if(content ===''){
        errorMsg.textContent = '비밀번호를 입력해주세요.'
      } else if (!passwordValidation.test(content)) {
        errorMsg.textContent = '비밀번호를 8자 이상 입력해주세요.';
      } else {
        box.classList.remove('inputBoxError');
        errorMsg.remove();
        box.classList.remove('inputBoxError');
      }
      break;
    case 'passwordCheck':
      const passwordInput = document.getElementById('password');
      const passwordValue = passwordInput.value.trim();
      if(content !== passwordValue){
        errorMsg.textContent = '비밀번호가 일치하지 않습니다..'
      } else if (content === '') {
        errorMsg.textContent = '비밀번호를 확인해주세요.'
      } else {
        box.classList.remove('inputBoxError');
        errorMsg.remove();
        box.classList.remove('inputBoxError');
      }
      break;
  }
}

// 2. 조건별 버튼 동작 구현
function goNextIfAuthSuccess (e) {

  inputBoxes.forEach(input => showError({ target: input }));

  const hasError = [...inputBoxes].some(input => 
    input.closest(".inputBox").classList.contains("inputBoxError")
  );

  if (hasError) {
    e.preventDefault();
  }
};

// 3. 눈 모양 아이콘 동작 구현
function showPassword (e) {
  const icon = e.currentTarget;

  if(icon.previousElementSibling.type === 'password'){
    icon.src = './img/passwordShow-eye-icon.png';
    icon.previousElementSibling.type = 'text';
  } else {
    icon.previousElementSibling.type = 'password';
  }
}



// -----기능구현-----
// 1. 인풋 포커스아웃 했을 때
inputBoxes.forEach((box) => {
  box.addEventListener('focusout', showError);
})

// 2. 로그인/회원가입 버튼 클릭했을 떄
submitBtn.addEventListener('click', goNextIfAuthSuccess);

// 3. 눈 모양 아이콘 클릭했을 때
for(let icon of passwordEyeIcons) {
  icon.addEventListener('click', showPassword);
}
