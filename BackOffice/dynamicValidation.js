/**
 * Dynamic Validation - Contrôle de saisie avec événements JavaScript
 * - keyup pour Title
 * - blur pour Author
 * - change pour Publication Date
 * - change pour Language
 */

document.addEventListener('DOMContentLoaded', function() {
  // Initialiser les événements dynamiques
  setupDynamicValidation();
});

/**
 * Configuration des événements dynamiques de validation
 */
function setupDynamicValidation() {
  const titleField = document.getElementById('title');
  const authorField = document.getElementById('author');
  const pubDateField = document.getElementById('pubDate');
  const languageRadios = document.querySelectorAll('input[name="language"]');

  // Événement keyup pour Title
  if (titleField) {
    titleField.addEventListener('keyup', function() {
      validateTitleRealtime(this);
    });
  }

  // Événement blur pour Author
  if (authorField) {
    authorField.addEventListener('blur', function() {
      validateAuthorOnBlur(this);
    });
  }

  // Événement change pour Publication Date
  if (pubDateField) {
    pubDateField.addEventListener('change', function() {
      validatePubDateOnChange(this);
    });
  }

  // Événement change pour Language
  languageRadios.forEach(radio => {
    radio.addEventListener('change', function() {
      displayLanguageMessage(this);
    });
  });

  // Afficher le message de langue par défaut (AN est coché par défaut)
  const defaultLanguage = document.querySelector('input[name="language"]:checked');
  if (defaultLanguage) {
    displayLanguageMessage(defaultLanguage);
  }
}

/**
 * Validation keyup - Title en temps réel
 * Vérifier que le titre contient au moins 3 caractères
 */
function validateTitleRealtime(field) {
  const value = field.value.trim();
  const feedbackId = 'titleFeedback';
  let feedback = document.getElementById(feedbackId);

  // Créer l'élément de feedback s'il n'existe pas
  if (!feedback) {
    feedback = document.createElement('small');
    feedback.id = feedbackId;
    field.parentNode.appendChild(feedback);
  }

  if (!value) {
    // Champ vide
    feedback.style.display = 'none';
    field.classList.remove('is-valid', 'is-invalid');
  } else if (value.length < 3) {
    // Moins de 3 caractères
    feedback.textContent = '❌ Title must be at least 3 characters (' + value.length + '/3)';
    feedback.style.color = '#d32f2f';
    feedback.style.fontSize = '13px';
    feedback.style.marginTop = '6px';
    feedback.style.display = 'block';
    field.classList.remove('is-valid');
    field.classList.add('is-invalid');
  } else {
    // Valide
    feedback.textContent = '✓ Title is valid (' + value.length + ' characters)';
    feedback.style.color = '#4CAF50';
    feedback.style.fontSize = '13px';
    feedback.style.marginTop = '6px';
    feedback.style.display = 'block';
    field.classList.remove('is-invalid');
    field.classList.add('is-valid');
  }
}

/**
 * Validation blur - Author
 * Vérifier que l'auteur contient au least 3 lettres et uniquement des lettres/espaces
 * S'exécute uniquement au départ du champ
 */
function validateAuthorOnBlur(field) {
  const value = field.value.trim();
  const feedbackId = 'authorFeedback';
  let feedback = document.getElementById(feedbackId);

  // Créer l'élément de feedback s'il n'existe pas
  if (!feedback) {
    feedback = document.createElement('small');
    feedback.id = feedbackId;
    field.parentNode.appendChild(feedback);
  }

  // Regex: uniquement lettres (incluant accents) et espaces, min 3 caractères
  const authorRegex = /^[a-zA-ZÀ-ÿ\s]{3,}$/;

  if (!value) {
    // Champ vide
    feedback.style.display = 'none';
    field.classList.remove('is-valid', 'is-invalid');
  } else if (!authorRegex.test(value)) {
    // Invalide
    feedback.textContent = '❌ Author must contain only letters and spaces (min 3 characters)';
    feedback.style.color = '#d32f2f';
    feedback.style.fontSize = '13px';
    feedback.style.marginTop = '6px';
    feedback.style.display = 'block';
    field.classList.remove('is-valid');
    field.classList.add('is-invalid');
  } else {
    // Valide
    feedback.textContent = '✓ Author is valid';
    feedback.style.color = '#4CAF50';
    feedback.style.fontSize = '13px';
    feedback.style.marginTop = '6px';
    feedback.style.display = 'block';
    field.classList.remove('is-invalid');
    field.classList.add('is-valid');
  }
}

/**
 * Validation change - Publication Date
 * Vérifier que la date est strictement ultérieure à aujourd'hui
 */
function validatePubDateOnChange(field) {
  const value = field.value;
  const feedbackId = 'pubDateFeedback';
  let feedback = document.getElementById(feedbackId);

  // Créer l'élément de feedback s'il n'existe pas
  if (!feedback) {
    feedback = document.createElement('small');
    feedback.id = feedbackId;
    field.parentNode.appendChild(feedback);
  }

  if (!value) {
    // Champ vide
    feedback.style.display = 'none';
    field.classList.remove('is-valid', 'is-invalid');
  } else {
    // Obtenir la date saisie
    const selectedDate = new Date(value);
    const today = new Date();
    
    // Réinitialiser l'heure pour comparer uniquement les dates
    today.setHours(0, 0, 0, 0);

    if (selectedDate <= today) {
      // Date invalide (passée ou aujourd'hui)
      const formattedDate = selectedDate.toLocaleDateString('fr-FR', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
      const todayFormatted = today.toLocaleDateString('fr-FR', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
      
      feedback.textContent = '❌ Publication date must be after today (' + todayFormatted + ')';
      feedback.style.color = '#d32f2f';
      feedback.style.fontSize = '13px';
      feedback.style.marginTop = '6px';
      feedback.style.display = 'block';
      field.classList.remove('is-valid');
      field.classList.add('is-invalid');
    } else {
      // Date valide
      const formattedDate = selectedDate.toLocaleDateString('fr-FR', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
      
      feedback.textContent = '✓ Publication date is valid (' + formattedDate + ')';
      feedback.style.color = '#4CAF50';
      feedback.style.fontSize = '13px';
      feedback.style.marginTop = '6px';
      feedback.style.display = 'block';
      field.classList.remove('is-invalid');
      field.classList.add('is-valid');
    }
  }
}

/**
 * Affichage du message de langue avec drapeau
 * 🇬🇧 en bleu pour l'anglais
 * 🇫🇷 en vert pour le français
 */
function displayLanguageMessage(field) {
  const language = field.value;
  const feedbackId = 'languageFeedback';
  const languageGroup = document.querySelector('.language-group');
  
  let feedback = document.getElementById(feedbackId);

  // Créer l'élément de feedback s'il n'existe pas
  if (!feedback) {
    feedback = document.createElement('small');
    feedback.id = feedbackId;
    feedback.style.display = 'block';
    feedback.style.fontSize = '13px';
    feedback.style.marginTop = '6px';
    languageGroup.parentNode.appendChild(feedback);
  }

  if (language === 'AN') {
    // Anglais - message en bleu avec drapeau 🇬🇧
    feedback.textContent = '🇬🇧 English selected';
    feedback.style.color = '#1f3a93'; // Bleu primaire
    feedback.style.fontWeight = 'bold';
  } else if (language === 'FR') {
    // Français - message en vert avec drapeau 🇫🇷
    feedback.textContent = '🇫🇷 Français sélectionné';
    feedback.style.color = '#4CAF50'; // Vert
    feedback.style.fontWeight = 'bold';
  }

  feedback.style.display = 'block';
}
