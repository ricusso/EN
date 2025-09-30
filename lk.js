document.addEventListener('DOMContentLoaded', function() {
  
    const user = {
        data: {
            name: 'Анна',
            email: 'anna@example.com',
            phone: '+7 999 123-45-67'
        },

        updateProfile: function() {
            document.getElementById('userName').textContent = this.data.name;
            document.getElementById('userEmail').textContent = this.data.email;
            document.getElementById('editName').value = this.data.name;
            document.getElementById('editEmail').value = this.data.email;
            document.getElementById('editPhone').value = this.data.phone;
        },

        saveProfile: function(newData) {
            this.data = { ...this.data, ...newData };
            this.updateProfile();
        }
    };

    const modalManager = {
        init: function() {
            document.querySelectorAll('[data-modal]').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.open(btn.dataset.modal);
                    

                    if (btn.dataset.modal === '#editModal') {
                        user.updateProfile();
                    }
                });
            });

            document.querySelectorAll('.modal').forEach(modal => {
                modal.addEventListener('click', (e) => {
                    if (e.target.classList.contains('modal') || 
                        e.target.classList.contains('modal-close')) {
                        this.close(`#${modal.id}`);
                    }
                });
            });

            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    this.closeAll();
                }
            });
        },

        open: function(modalId) {
            const modal = document.querySelector(modalId);
            if (modal) {
                modal.style.display = 'flex';
                document.body.style.overflow = 'hidden';
            }
        },

        close: function(modalId) {
            const modal = document.querySelector(modalId);
            if (modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        },

        closeAll: function() {
            document.querySelectorAll('.modal').forEach(modal => {
                this.close(`#${modal.id}`);
            });
        }
    };


    const formManager = {
        init: function() {
            document.querySelectorAll('form').forEach(form => {
                form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    
                    if (form.checkValidity()) {
                        switch(form.id) {
                            case 'profileForm':
                                this.handleProfileForm(form);
                                break;

                        }
                    } else {
                        this.showErrors(form);
                    }
                });
            });
        },

        handleProfileForm: function(form) {
            const formData = {
                name: form.querySelector('#editName').value,
                email: form.querySelector('#editEmail').value,
                phone: form.querySelector('#editPhone').value
            };

            user.saveProfile(formData);
            modalManager.close('#editModal');
            this.showNotification('Изменения сохранены!');
        },

        showErrors: function(form) {

            alert('Пожалуйста, заполните все обязательные поля');
        },

        showNotification: function(message) {

            alert(message);
        }
    };

    document.querySelectorAll('.section-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.getAttribute('href');
            
            document.querySelectorAll('.content-section').forEach(section => {
                section.classList.remove('active');
            });
            
            document.querySelector(sectionId)?.classList.add('active');
        });
    });


    modalManager.init();
    formManager.init();
    user.updateProfile();
});
const targetSection = document.querySelector(sectionId);
if (targetSection) {
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    targetSection.classList.add('active');
}