document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registrationForm');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const togglePassword = document.getElementById('togglePassword');
    
 
    togglePassword.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        confirmPasswordInput.setAttribute('type', type);
        this.textContent = type === 'password' ? '👁️' : '👁️‍🗨️';
    });
    

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        let isValid = true;
        

        const firstName = document.getElementById('firstName');
        if (!firstName.value.trim()) {
            showError('firstNameError', 'Пожалуйста, введите ваше имя');
            isValid = false;
        } else {
            hideError('firstNameError');
        }
        

        const lastName = document.getElementById('lastName');
        if (!lastName.value.trim()) {
            showError('lastNameError', 'Пожалуйста, введите вашу фамилию');
            isValid = false;
        } else {
            hideError('lastNameError');
        }
 
        const email = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
            showError('emailError', 'Пожалуйста, введите корректный email');
            isValid = false;
        } else {
            hideError('emailError');
        }
        

        const phone = document.getElementById('phone');
        if (phone.value && !/^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/.test(phone.value)) {
            showError('phoneError', 'Пожалуйста, введите номер в формате +7 (XXX) XXX-XX-XX');
            isValid = false;
        } else {
            hideError('phoneError');
        }

        const birthdate = document.getElementById('birthdate');
        if (birthdate.value) {
            const birthDate = new Date(birthdate.value);
            const today = new Date();
            let age = today.getFullYear() - birthDate.getFullYear();
            const monthDiff = today.getMonth() - birthDate.getMonth();
            
            if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
                age--;
            }
            
            if (age < 16) {
                showError('birthdateError', 'Вы должны быть старше 16 лет');
                isValid = false;
            } else {
                hideError('birthdateError');
            }
        }
        
  
        const password = passwordInput.value;
        if (password.length < 8 || !/\d/.test(password) || !/[a-zA-Z]/.test(password)) {
            showError('passwordError', 'Пароль должен содержать не менее 8 символов, включая цифры и буквы');
            isValid = false;
        } else {
            hideError('passwordError');
        }
        

        if (password !== confirmPasswordInput.value) {
            showError('confirmPasswordError', 'Пароли не совпадают');
            isValid = false;
        } else {
            hideError('confirmPasswordError');
        }
        
  
        if (isValid) {
   
            alert('Регистрация прошла успешно! Добро пожаловать в Luxury Cosmetics!');
            form.reset();
          
        }
    });
    

    const phoneInput = document.getElementById('phone');
    phoneInput.addEventListener('input', function(e) {
        let value = this.value.replace(/\D/g, '');
        if (value.length > 0) {
            value = '+7 (' + value.substring(1, 4) + ') ' + value.substring(4, 7) + '-' + value.substring(7, 9) + '-' + value.substring(9, 11);
        }
        this.value = value;
    });
    
    function showError(id, message) {
        const errorElement = document.getElementById(id);
        errorElement.textContent = message;
        errorElement.style.display = 'block';
        const inputElement = errorElement.previousElementSibling;
        if (inputElement && inputElement.tagName === 'INPUT') {
            inputElement.style.borderColor = 'var(--error-color)';
        }
    }
    
    function hideError(id) {
        const errorElement = document.getElementById(id);
        errorElement.style.display = 'none';
        const inputElement = errorElement.previousElementSibling;
        if (inputElement && inputElement.tagName === 'INPUT') {
            inputElement.style.borderColor = '#ddd';
        }
    }
});