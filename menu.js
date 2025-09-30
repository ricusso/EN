
  const faqQuestions = document.querySelectorAll('.faq-question');
        
  faqQuestions.forEach(question => {
      question.addEventListener('click', () => {
          const answer = question.nextElementSibling;
          const icon = question.querySelector('i');
     
          answer.classList.toggle('active');

          if (answer.classList.contains('active')) {
              icon.classList.remove('fa-plus');
              icon.classList.add('fa-minus');
          } else {
              icon.classList.remove('fa-minus');
              icon.classList.add('fa-plus');
          }

          faqQuestions.forEach(otherQuestion => {
              if (otherQuestion !== question) {
                  otherQuestion.nextElementSibling.classList.remove('active');
                  otherQuestion.querySelector('i').classList.remove('fa-minus');
                  otherQuestion.querySelector('i').classList.add('fa-plus');
              }
          });
      });
  });
  

  class Slider {
    constructor() {
        this.sliderTrack = document.querySelector('.slider-track');
        this.slides = document.querySelectorAll('.slider-item');
        this.dots = document.querySelectorAll('.slider-dot');
        this.currentIndex = 0;
        this.slideWidth = this.slides[0].offsetWidth + parseInt(getComputedStyle(this.slides[0]).marginRight);
        
        this.initEvents();
        this.updateDots();
    }

    initEvents() {
        document.querySelector('.next').addEventListener('click', () => this.slideNext());
        document.querySelector('.prev').addEventListener('click', () => this.slidePrev());
        
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => this.goToSlide(index));
        });

        window.addEventListener('resize', () => {
            this.slideWidth = this.slides[0].offsetWidth + parseInt(getComputedStyle(this.slides[0]).marginRight);
            this.updatePosition();
        });
    }

    slideNext() {
        this.currentIndex = (this.currentIndex + 1) % this.slides.length;
        this.updatePosition();
        this.updateDots();
    }

    slidePrev() {
        this.currentIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
        this.updatePosition();
        this.updateDots();
    }

    goToSlide(index) {
        this.currentIndex = index;
        this.updatePosition();
        this.updateDots();
    }

    updatePosition() {
        const offset = -this.currentIndex * this.slideWidth;
        this.sliderTrack.style.transform = `translateX(${offset}px)`;
        
        this.slides.forEach(slide => slide.classList.remove('active'));
        this.slides[this.currentIndex].classList.add('active');
    }

    updateDots() {
        this.dots.forEach(dot => dot.classList.remove('active'));
        this.dots[this.currentIndex].classList.add('active');
    }
}

document.addEventListener('DOMContentLoaded', () => new Slider());