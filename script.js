window.addEventListener('load', function() {
    const preloader = document.querySelector('.preloader');
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 1000);
});

const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('i');

themeToggle.addEventListener('click', function() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    if (currentTheme === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
        localStorage.setItem('theme', 'light');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
        localStorage.setItem('theme', 'dark');
    }
});

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
}

const mobileMenu = document.getElementById('mobileMenu');
const mainNav = document.querySelector('.main-nav ul');

mobileMenu.addEventListener('click', function() {
    mainNav.classList.toggle('show');
    this.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (!targetSection) return;
        
        document.querySelectorAll('.nav-link').forEach(navLink => {
            navLink.classList.remove('active');
        });
        this.classList.add('active');
        
        const headerHeight = document.querySelector('header').offsetHeight;
        window.scrollTo({
            top: targetSection.offsetTop - headerHeight,
            behavior: 'smooth'
        });
        
        if (window.innerWidth <= 768) {
            mainNav.classList.remove('show');
            mobileMenu.classList.remove('active');
        }
    });
});

window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
    
    const backToTop = document.getElementById('backToTop');
    if (window.scrollY > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

document.getElementById('backToTop').addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

const serviceOptions = document.querySelectorAll('.service-option');
let selectedService = null;

serviceOptions.forEach(option => {
    option.addEventListener('click', function() {
        serviceOptions.forEach(opt => opt.classList.remove('selected'));
        this.classList.add('selected');
        selectedService = this.getAttribute('data-service');
        updateBookingSummary();
    });
});

const barberOptions = document.querySelectorAll('.barber-option');
let selectedBarber = null;

barberOptions.forEach(option => {
    option.addEventListener('click', function() {
        barberOptions.forEach(opt => opt.classList.remove('selected'));
        this.classList.add('selected');
        selectedBarber = this.getAttribute('data-barber');
        updateBookingSummary();
    });
});

let currentDate = new Date();
let currentMonth = currentDate.getMonth();
let currentYear = currentDate.getFullYear();
let selectedDate = null;
let selectedTime = null;

const monthNames = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
];

const steps = document.querySelectorAll('.step');
const formSteps = document.querySelectorAll('.form-step');

function generateCalendar(month, year) {
    const calendarGrid = document.getElementById('calendarGrid');
    const currentMonthElement = document.getElementById('currentMonth');
    
    currentMonthElement.textContent = `${monthNames[month]} ${year}`;
    
    calendarGrid.innerHTML = '';
    
    const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    days.forEach(day => {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day header';
        dayElement.textContent = day;
        calendarGrid.appendChild(dayElement);
    });
    
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    for (let i = 0; i < firstDay; i++) {
        const emptyCell = document.createElement('div');
        emptyCell.className = 'calendar-date other-month';
        calendarGrid.appendChild(emptyCell);
    }
    
    for (let day = 1; day <= daysInMonth; day++) {
        const dateCell = document.createElement('div');
        dateCell.className = 'calendar-date';
        dateCell.textContent = day;
        
        const cellDate = new Date(year, month, day);
        cellDate.setHours(0, 0, 0, 0);
        
        if (cellDate < today) {
            dateCell.classList.add('disabled');
        } else {
            dateCell.addEventListener('click', function() {
                document.querySelectorAll('.calendar-date').forEach(cell => {
                    cell.classList.remove('selected');
                });
                this.classList.add('selected');
                selectedDate = new Date(year, month, day);
                updateBookingSummary();
                generateTimeSlots();
            });
        }
        
        calendarGrid.appendChild(dateCell);
    }
}

document.getElementById('prevMonth').addEventListener('click', function() {
    currentMonth--;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    generateCalendar(currentMonth, currentYear);
});

document.getElementById('nextMonth').addEventListener('click', function() {
    currentMonth++;
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    generateCalendar(currentMonth, currentYear);
});

function generateTimeSlots() {
    const timeSlotsContainer = document.getElementById('timeSlots');
    timeSlotsContainer.innerHTML = '';
    
    for (let hour = 9; hour <= 19; hour++) {
        for (let minute = 0; minute < 60; minute += 30) {
            const timeSlot = document.createElement('div');
            timeSlot.className = 'time-slot';
            
            const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
            timeSlot.textContent = timeString;
            
            if (Math.random() > 0.7) {
                timeSlot.classList.add('disabled');
            } else {
                timeSlot.addEventListener('click', function() {
                    document.querySelectorAll('.time-slot').forEach(slot => {
                        slot.classList.remove('selected');
                    });
                    this.classList.add('selected');
                    selectedTime = timeString;
                    updateBookingSummary();
                });
            }
            
            timeSlotsContainer.appendChild(timeSlot);
        }
    }
}

function updateStepProgress(step) {
    steps.forEach(stepElement => {
        const stepNumber = parseInt(stepElement.getAttribute('data-step'));
        if (stepNumber <= step) {
            stepElement.classList.add('active');
        } else {
            stepElement.classList.remove('active');
        }
    });
}

function showFormStep(step) {
    formSteps.forEach(stepElement => {
        stepElement.classList.remove('active');
        if (parseInt(stepElement.getAttribute('data-step')) === step) {
            stepElement.classList.add('active');
        }
    });
}

document.querySelectorAll('.btn-next').forEach(button => {
    button.addEventListener('click', function() {
        const currentStep = parseInt(this.getAttribute('data-next')) - 1;
        const nextStep = parseInt(this.getAttribute('data-next'));
        
        if (validateStep(currentStep + 1)) {
            updateStepProgress(nextStep);
            showFormStep(nextStep);
        }
    });
});

document.querySelectorAll('.btn-prev').forEach(button => {
    button.addEventListener('click', function() {
        const prevStep = parseInt(this.getAttribute('data-prev'));
        updateStepProgress(prevStep);
        showFormStep(prevStep);
    });
});

function validateStep(step) {
    switch(step) {
        case 1:
            if (!selectedService) {
                alert('Por favor, selecione um serviço.');
                return false;
            }
            return true;
        case 2:
            if (!selectedBarber) {
                alert('Por favor, selecione um barbeiro.');
                return false;
            }
            return true;
        case 3:
            if (!selectedDate || !selectedTime) {
                alert('Por favor, selecione uma data e horário.');
                return false;
            }
            return true;
        default:
            return true;
    }
}

function updateBookingSummary() {
    const serviceMap = {
        'haircut': { name: 'Corte Premium', price: 45 },
        'beard': { name: 'Tratamento de Barba', price: 35 },
        'combo': { name: 'Experiência Completa', price: 70 },
        'facial': { name: 'Limpeza Facial', price: 50 }
    };
    
    const barberMap = {
        'carlos': 'Carlos Silva',
        'ricardo': 'Ricardo Santos',
        'andre': 'André Lima',
        'any': 'Qualquer Barbeiro'
    };
    
    if (selectedService && serviceMap[selectedService]) {
        document.getElementById('summary-service').textContent = serviceMap[selectedService].name;
    }
    
    if (selectedBarber && barberMap[selectedBarber]) {
        document.getElementById('summary-barber').textContent = barberMap[selectedBarber];
    }
    
    if (selectedDate) {
        const formattedDate = selectedDate.toLocaleDateString('pt-BR');
        document.getElementById('summary-date').textContent = formattedDate;
    }
    
    if (selectedTime) {
        document.getElementById('summary-time').textContent = selectedTime;
    }
    
    if (selectedService && serviceMap[selectedService]) {
        document.getElementById('summary-total').textContent = `R$ ${serviceMap[selectedService].price.toFixed(2)}`;
    }
}

document.getElementById('booking-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const customerName = document.getElementById('customer-name').value;
    const customerPhone = document.getElementById('customer-phone').value;
    const customerEmail = document.getElementById('customer-email').value;
    
    if (!customerName || !customerPhone || !customerEmail) {
        alert('Por favor, preencha todos os campos obrigatórios.');
        return;
    }
    
    showConfirmationModal();
});

function showConfirmationModal() {
    const modal = document.getElementById('bookingModal');
    const modalDetails = document.getElementById('modalDetails');
    
    const formattedDate = selectedDate.toLocaleDateString('pt-BR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    const serviceMap = {
        'haircut': { name: 'Corte Premium', price: 45 },
        'beard': { name: 'Tratamento de Barba', price: 35 },
        'combo': { name: 'Experiência Completa', price: 70 },
        'facial': { name: 'Limpeza Facial', price: 50 }
    };
    
    const barberMap = {
        'carlos': 'Carlos Silva',
        'ricardo': 'Ricardo Santos',
        'andre': 'André Lima',
        'any': 'Qualquer Barbeiro'
    };
    
    modalDetails.innerHTML = `
        <p><strong>Serviço:</strong> ${serviceMap[selectedService].name}</p>
        <p><strong>Barbeiro:</strong> ${barberMap[selectedBarber]}</p>
        <p><strong>Data:</strong> ${formattedDate}</p>
        <p><strong>Horário:</strong> ${selectedTime}</p>
        <p><strong>Cliente:</strong> ${document.getElementById('customer-name').value}</p>
        <p><strong>Total:</strong> R$ ${serviceMap[selectedService].price.toFixed(2)}</p>
    `;
    
    modal.style.display = 'block';
    resetBookingForm();
}

document.querySelector('.close').addEventListener('click', function() {
    document.getElementById('bookingModal').style.display = 'none';
});

document.getElementById('modalClose').addEventListener('click', function() {
    document.getElementById('bookingModal').style.display = 'none';
});

function resetBookingForm() {
    selectedService = null;
    selectedBarber = null;
    selectedDate = null;
    selectedTime = null;
    
    document.querySelectorAll('.service-option, .barber-option').forEach(option => {
        option.classList.remove('selected');
    });
    
    document.querySelectorAll('.calendar-date, .time-slot').forEach(element => {
        element.classList.remove('selected');
    });
    
    document.getElementById('customer-name').value = '';
    document.getElementById('customer-phone').value = '';
    document.getElementById('customer-email').value = '';
    document.getElementById('customer-notes').value = '';
    
    updateStepProgress(1);
    showFormStep(1);
}

document.querySelector('.newsletter-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input').value;
    
    if (email && email.includes('@')) {
        alert('Obrigado por se inscrever em nossa newsletter!');
        this.querySelector('input').value = '';
    } else {
        alert('Por favor, insira um e-mail válido.');
    }
});

document.addEventListener('DOMContentLoaded', function() {
    generateCalendar(currentMonth, currentYear);
    generateTimeSlots();
    updateBookingSummary();
    updateStepProgress(1);
    showFormStep(1);
});

setTimeout(() => {
    const timeSlots = document.querySelectorAll('.time-slot:not(.disabled)');
    const randomSlots = Array.from(timeSlots)
        .sort(() => 0.5 - Math.random())
        .slice(0, 5);
    
    randomSlots.forEach(slot => {
        slot.classList.add('disabled');
        slot.textContent += ' (Indisponível)';
    });
}, 1000);