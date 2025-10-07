// Preloader
window.addEventListener('load', function() {
    const preloader = document.querySelector('.preloader');
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 1000);
});

// Theme Toggle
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

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
}

// Mobile Menu
const mobileMenu = document.getElementById('mobileMenu');
const mainNav = document.querySelector('.main-nav ul');

mobileMenu.addEventListener('click', function() {
    mainNav.style.display = mainNav.style.display === 'flex' ? 'none' : 'flex';
    mobileMenu.classList.toggle('active');
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(navLink => {
            navLink.classList.remove('active');
        });
        this.classList.add('active');
        
        // Scroll to section
        window.scrollTo({
            top: targetSection.offsetTop - 80,
            behavior: 'smooth'
        });
        
        // Close mobile menu if open
        if (window.innerWidth <= 768) {
            mainNav.style.display = 'none';
            mobileMenu.classList.remove('active');
        }
    });
});

// Update active nav link on scroll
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
    
    // Show/hide back to top button
    const backToTop = document.getElementById('backToTop');
    if (window.scrollY > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

// Back to Top
document.getElementById('backToTop').addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Service Selection
const serviceOptions = document.querySelectorAll('.service-option');
let selectedService = null;

serviceOptions.forEach(option => {
    option.addEventListener('click', function() {
        serviceOptions.forEach(opt => opt.classList.remove('selected'));
        this.classList.add('selected');
        selectedService = this.getAttribute('data-service');
        
        // Update summary
        updateBookingSummary();
    });
});

// Barber Selection
const barberOptions = document.querySelectorAll('.barber-option');
let selectedBarber = null;

barberOptions.forEach(option => {
    option.addEventListener('click', function() {
        barberOptions.forEach(opt => opt.classList.remove('selected'));
        this.classList.add('selected');
        selectedBarber = this.getAttribute('data-barber');
        
        // Update summary
        updateBookingSummary();
    });
});

// Calendar Functionality
let currentDate = new Date();
let currentMonth = currentDate.getMonth();
let currentYear = currentDate.getFullYear();

const monthNames = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
];

function generateCalendar(month, year) {
    const calendarGrid = document.getElementById('calendarGrid');
    const currentMonthElement = document.getElementById('currentMonth');
    
    currentMonthElement.textContent = `${monthNames[month]} ${year}`;
    
    // Clear previous calendar
    calendarGrid.innerHTML = '';
    
    // Add day headers
    const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    days.forEach(day => {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = day;
        calendarGrid.appendChild(dayElement);
    });
    
    // Get first day of month
    const firstDay = new Date(year, month, 1).getDay();
    
    // Get days in month
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    // Get today's date
    const today = new Date();
    const todayFormatted = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;
    
    // Add empty cells for days before first day of month
    for (let i = 0; i < firstDay; i++) {
        const emptyCell = document.createElement('div');
        emptyCell.className = 'calendar-date other-month';
        calendarGrid.appendChild(emptyCell);
    }
    
    // Add days of month
    for (let day = 1; day <= daysInMonth; day++) {
        const dateCell = document.createElement('div');
        dateCell.className = 'calendar-date';
        dateCell.textContent = day;
        
        const dateFormatted = `${year}-${month}-${day}`;
        
        // Disable past dates
        if (new Date(year, month, day) < new Date(today.getFullYear(), today.getMonth(), today.getDate())) {
            dateCell.classList.add('disabled');
        } else {
            dateCell.addEventListener('click', function() {
                document.querySelectorAll('.calendar-date').forEach(cell => {
                    cell.classList.remove('selected');
                });
                this.classList.add('selected');
                selectedDate = new Date(year, month, day);
                
                // Update summary
                updateBookingSummary();
                
                // Generate time slots for selected date
                generateTimeSlots();
            });
        }
        
        calendarGrid.appendChild(dateCell);
    }
}

// Navigation for calendar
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

// Time Slots
function generateTimeSlots() {
    const timeSlotsContainer = document.getElementById('timeSlots');
    timeSlotsContainer.innerHTML = '';
    
    // Generate time slots from 9:00 to 19:00, every 30 minutes
    for (let hour = 9; hour <= 19; hour++) {
        for (let minute = 0; minute < 60; minute += 30) {
            const timeSlot = document.createElement('div');
            timeSlot.className = 'time-slot';
            
            const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
            timeSlot.textContent = timeString;
            
            // Randomly disable some time slots for demo purposes
            if (Math.random() > 0.7) {
                timeSlot.classList.add('disabled');
            } else {
                timeSlot.addEventListener('click', function() {
                    document.querySelectorAll('.time-slot').forEach(slot => {
                        slot.classList.remove('selected');
                    });
                    this.classList.add('selected');
                    selectedTime = timeString;
                    
                    // Update summary
                    updateBookingSummary();
                });
            }
            
            timeSlotsContainer.appendChild(timeSlot);
        }
    }
}

// Multi-step Form Navigation
const formSteps = document.querySelectorAll('.form-step');
const steps = document.querySelectorAll('.step');

document.querySelectorAll('.btn-next').forEach(button => {
    button.addEventListener('click', function() {
        const currentStep = parseInt(this.getAttribute('data-next')) - 1;
        const nextStep = parseInt(this.getAttribute('data-next'));
        
        // Validate current step before proceeding
        if (validateStep(currentStep + 1)) {
            // Update steps UI
            steps.forEach(step => {
                if (parseInt(step.getAttribute('data-step')) <= nextStep) {
                    step.classList.add('active');
                } else {
                    step.classList.remove('active');
                }
            });
            
            // Show next step
            formSteps.forEach(step => {
                step.classList.remove('active');
                if (parseInt(step.getAttribute('data-step')) === nextStep) {
                    step.classList.add('active');
                }
            });
        }
    });
});

document.querySelectorAll('.btn-prev').forEach(button => {
    button.addEventListener('click', function() {
        const prevStep = parseInt(this.getAttribute('data-prev'));
        
        // Update steps UI
        steps.forEach(step => {
            if (parseInt(step.getAttribute('data-step')) <= prevStep) {
                step.classList.add('active');
            } else {
                step.classList.remove('active');
            }
        });
        
        // Show previous step
        formSteps.forEach(step => {
            step.classList.remove('active');
            if (parseInt(step.getAttribute('data-step')) === prevStep) {
                step.classList.add('active');
            }
        });
    });
});

// Form Validation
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

// Update Booking Summary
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
    
    // Update service
    if (selectedService && serviceMap[selectedService]) {
        document.getElementById('summary-service').textContent = serviceMap[selectedService].name;
    }
    
    // Update barber
    if (selectedBarber && barberMap[selectedBarber]) {
        document.getElementById('summary-barber').textContent = barberMap[selectedBarber];
    }
    
    // Update date
    if (selectedDate) {
        const formattedDate = selectedDate.toLocaleDateString('pt-BR');
        document.getElementById('summary-date').textContent = formattedDate;
    }
    
    // Update time
    if (selectedTime) {
        document.getElementById('summary-time').textContent = selectedTime;
    }
    
    // Update total
    if (selectedService && serviceMap[selectedService]) {
        document.getElementById('summary-total').textContent = `R$ ${serviceMap[selectedService].price.toFixed(2)}`;
    }
}

// Form Submission
document.getElementById('booking-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Validate final step
    const customerName = document.getElementById('customer-name').value;
    const customerPhone = document.getElementById('customer-phone').value;
    const customerEmail = document.getElementById('customer-email').value;
    
    if (!customerName || !customerPhone || !customerEmail) {
        alert('Por favor, preencha todos os campos obrigatórios.');
        return;
    }
    
    // Show confirmation modal
    showConfirmationModal();
});

// Show Confirmation Modal
function showConfirmationModal() {
    const modal = document.getElementById('bookingModal');
    const modalDetails = document.getElementById('modalDetails');
    
    // Format date
    const formattedDate = selectedDate.toLocaleDateString('pt-BR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    // Get service price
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
    
    // Populate modal details
    modalDetails.innerHTML = `
        <p><strong>Serviço:</strong> ${serviceMap[selectedService].name}</p>
        <p><strong>Barbeiro:</strong> ${barberMap[selectedBarber]}</p>
        <p><strong>Data:</strong> ${formattedDate}</p>
        <p><strong>Horário:</strong> ${selectedTime}</p>
        <p><strong>Cliente:</strong> ${document.getElementById('customer-name').value}</p>
        <p><strong>Total:</strong> R$ ${serviceMap[selectedService].price.toFixed(2)}</p>
    `;
    
    // Show modal
    modal.style.display = 'block';
    
    // Reset form after successful submission
    resetBookingForm();
}

// Close Modal
document.querySelector('.close').addEventListener('click', function() {
    document.getElementById('bookingModal').style.display = 'none';
});

document.getElementById('modalClose').addEventListener('click', function() {
    document.getElementById('bookingModal').style.display = 'none';
});

// Reset Booking Form
function resetBookingForm() {
    // Reset all selections
    selectedService = null;
    selectedBarber = null;
    selectedDate = null;
    selectedTime = null;
    
    // Reset UI
    document.querySelectorAll('.service-option, .barber-option').forEach(option => {
        option.classList.remove('selected');
    });
    
    document.querySelectorAll('.calendar-date, .time-slot').forEach(element => {
        element.classList.remove('selected');
    });
    
    // Reset form fields
    document.getElementById('customer-name').value = '';
    document.getElementById('customer-phone').value = '';
    document.getElementById('customer-email').value = '';
    document.getElementById('customer-notes').value = '';
    
    // Reset to first step
    steps.forEach(step => {
        if (parseInt(step.getAttribute('data-step')) === 1) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
    
    formSteps.forEach(step => {
        step.classList.remove('active');
        if (parseInt(step.getAttribute('data-step')) === 1) {
            step.classList.add('active');
        }
    });
}

// Newsletter Form
document.querySelector('.newsletter-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input').value;
    
    // Simple email validation
    if (email && email.includes('@')) {
        alert('Obrigado por se inscrever em nossa newsletter!');
        this.querySelector('input').value = '';
    } else {
        alert('Por favor, insira um e-mail válido.');
    }
});

// Initialize Calendar and Time Slots
document.addEventListener('DOMContentLoaded', function() {
    generateCalendar(currentMonth, currentYear);
    generateTimeSlots();
    
    // Initialize booking summary
    updateBookingSummary();
});

// Add some sample booked times for demo
setTimeout(() => {
    // Randomly select and disable some time slots to simulate booked appointments
    const timeSlots = document.querySelectorAll('.time-slot:not(.disabled)');
    const randomSlots = Array.from(timeSlots)
        .sort(() => 0.5 - Math.random())
        .slice(0, 5);
    
    randomSlots.forEach(slot => {
        slot.classList.add('disabled');
        slot.textContent += ' (Indisponível)';
    });
}, 1000);