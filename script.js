// Script pour la navbar qui change au scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.cc-navbar');
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
  
  // Initialisation des tooltips Bootstrap
  var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
  var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl)
  });
  
  // Animation au défilement
  window.addEventListener('DOMContentLoaded', (event) => {
    // Ajouter la classe animée aux éléments quand ils sont dans le viewport
    const animateOnScroll = function() {
      const elements = document.querySelectorAll('.card, .btn-order');
      
      elements.forEach(element => {
        const position = element.getBoundingClientRect();
        
        // Si l'élément est dans le viewport
        if(position.top < window.innerHeight && position.bottom >= 0) {
          element.style.opacity = 1;
          element.style.transform = 'translateY(0)';
        }
      });
    };
    
    // Initialiser l'opacité et la position des éléments
    const cards = document.querySelectorAll('.card, .btn-order');
    cards.forEach(card => {
      card.style.opacity = 0;
      card.style.transform = 'translateY(20px)';
      card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Écouter l'événement de défilement
    window.addEventListener('scroll', animateOnScroll);
    
    // Déclencher une première fois pour les éléments déjà visibles
    animateOnScroll();
  });
  
  // Validation du formulaire de commande
  document.addEventListener('DOMContentLoaded', function() {
    const orderForm = document.querySelector('.order-form form');
    
    if (orderForm) {
      orderForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Ici, vous ajouteriez la logique de traitement du formulaire
        // Pour l'instant, nous allons simplement afficher une alerte
        
        alert('Votre commande a été envoyée avec succès! Nous vous contacterons bientôt pour confirmer.');
        orderForm.reset();
      });
    }
  });