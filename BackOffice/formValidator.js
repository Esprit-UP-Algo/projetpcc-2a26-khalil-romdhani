/**
 * Form Validator - Validation avec addEventListener et feedback visuel
 * Affiche les messages d'erreur/succès sous chaque champ
 */

document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('addBookForm');
  
  if (form) {
    // Ajouter l'événement submit au formulaire
    form.addEventListener('submit', function(event) {
      event.preventDefault();
      validateForm();
    });
  }
});

/**
 * Fonction principale de validation du formulaire
 */
function validateForm() {
  const form = document.getElementById('addBookForm');
  
  // Récupérer tous les champs
  const fields = {
    title: document.getElementById('title'),
    author: document.getElementById('author'),
    pubDate: document.getElementById('pubDate'),
    language: document.querySelector('input[name="language"]:checked'),
    status: document.getElementById('status'),
    copies: document.getElementById('copies'),
    category: document.getElementById('category')
  };

  // Objet pour stocker les résultats de validation
  let isValid = true;
  let allResults = {
    title: validateTitle(fields.title),
    author: validateAuthor(fields.author),
    pubDate: validatePubDate(fields.pubDate),
    language: validateLanguage(fields.language),
    status: validateStatus(fields.status),
    copies: validateCopies(fields.copies),
    category: validateCategory(fields.category)
  };

  // Vérifier si tous les champs sont valides
  isValid = Object.values(allResults).every(result => result === true);

  // Si le formulaire est valide, afficher un message de succès global
  if (isValid) {
    showGlobalSuccess();
    // Réinitialiser le formulaire après 2 secondes
    setTimeout(() => {
      form.reset();
      clearAllFeedback();
    }, 2000);
  }

  return isValid;
}

/**
 * Valider le titre
 */
function validateTitle(field) {
  const value = field.value.trim();
  const feedbackId = 'titleFeedback';
  
  if (!value || value.length < 3) {
    showError(field, feedbackId, 'Title must be at least 3 characters');
    return false;
  } else {
    showSuccess(field, feedbackId, 'Title is valid');
    return true;
  }
}

/**
 * Valider l'auteur (lettres et espaces uniquement, min 3 caractères)
 */
function validateAuthor(field) {
  const value = field.value.trim();
  const feedbackId = 'authorFeedback';
  const authorRegex = /^[a-zA-ZÀ-ÿ\s]{3,}$/;
  
  if (!value || !authorRegex.test(value)) {
    showError(field, feedbackId, 'Author: 3+ characters (letters and spaces only)');
    return false;
  } else {
    showSuccess(field, feedbackId, 'Author is valid');
    return true;
  }
}

/**
 * Valider la date de publication
 */
function validatePubDate(field) {
  const value = field.value;
  const feedbackId = 'pubDateFeedback';
  
  if (!value) {
    showError(field, feedbackId, 'Publication date is required');
    return false;
  } else {
    showSuccess(field, feedbackId, 'Date is valid');
    return true;
  }
}

/**
 * Valider la langue (AN ou FR)
 */
function validateLanguage(field) {
  const feedbackId = 'languageFeedback';
  const container = document.querySelector('.language-group');
  
  if (!field || (field.value !== 'AN' && field.value !== 'FR')) {
    showError(container, feedbackId, 'Language must be selected (AN or FR)');
    return false;
  } else {
    showSuccess(container, feedbackId, 'Language is valid');
    return true;
  }
}

/**
 * Valider le statut
 */
function validateStatus(field) {
  const value = field.value;
  const feedbackId = 'statusFeedback';
  
  if (!value || (value !== 'Available' && value !== 'Unavailable')) {
    showError(field, feedbackId, 'Status is required (Available or Unavailable)');
    return false;
  } else {
    showSuccess(field, feedbackId, 'Status is valid');
    return true;
  }
}

/**
 * Valider le nombre d'exemplaires
 */
function validateCopies(field) {
  const value = field.value;
  const feedbackId = 'copiesFeedback';
  const copiesNum = parseInt(value);
  
  if (!value || isNaN(copiesNum) || copiesNum < 1 || !Number.isInteger(copiesNum)) {
    showError(field, feedbackId, 'Number of copies must be an integer >= 1');
    return false;
  } else {
    showSuccess(field, feedbackId, 'Number of copies is valid');
    return true;
  }
}

/**
 * Valider la catégorie
 */
function validateCategory(field) {
  const value = field.value;
  const feedbackId = 'categoryFeedback';
  
  if (!value) {
    showError(field, feedbackId, 'Category must be selected');
    return false;
  } else {
    showSuccess(field, feedbackId, 'Category is valid');
    return true;
  }
}

/**
 * Afficher un message d'erreur rouge sous le champ
 */
function showError(field, feedbackId, message) {
  // Ajouter la classe d'erreur au champ
  field.classList.remove('is-valid');
  field.classList.add('is-invalid');

  // Trouver ou créer l'élément de feedback
  let feedback = document.getElementById(feedbackId);
  if (!feedback) {
    feedback = document.createElement('small');
    feedback.id = feedbackId;
    feedback.className = 'feedback-error';
    field.parentNode.appendChild(feedback);
  }

  feedback.textContent = '✗ ' + message;
  feedback.style.display = 'block';
  feedback.style.color = '#d32f2f';
  feedback.style.fontSize = '13px';
  feedback.style.marginTop = '6px';
  feedback.style.display = 'block';
}

/**
 * Afficher un message de succès vert sous le champ
 */
function showSuccess(field, feedbackId, message) {
  // Ajouter la classe de succès au champ
  field.classList.remove('is-invalid');
  field.classList.add('is-valid');

  // Trouver ou créer l'élément de feedback
  let feedback = document.getElementById(feedbackId);
  if (!feedback) {
    feedback = document.createElement('small');
    feedback.id = feedbackId;
    feedback.className = 'feedback-success';
    field.parentNode.appendChild(feedback);
  }

  feedback.textContent = '✓ ' + message;
  feedback.style.display = 'block';
  feedback.style.color = '#4CAF50';
  feedback.style.fontSize = '13px';
  feedback.style.marginTop = '6px';
}

/**
 * Afficher un message de succès global
 */
function showGlobalSuccess() {
  const alertDiv = document.getElementById('globalSuccessAlert');
  
  if (alertDiv) {
    alertDiv.style.display = 'block';
    alertDiv.innerHTML = '<i class="fas fa-check-circle"></i> All fields are valid! Book added successfully!';
    alertDiv.style.backgroundColor = '#d4edda';
    alertDiv.style.color = '#155724';
    alertDiv.style.border = '1px solid #c3e6cb';
    alertDiv.style.borderRadius = '5px';
    alertDiv.style.padding = '15px';
    alertDiv.style.marginBottom = '20px';

    setTimeout(() => {
      alertDiv.style.display = 'none';
    }, 3000);
  }
}

/**
 * Effacer tous les messages de feedback
 */
function clearAllFeedback() {
  const feedbacks = document.querySelectorAll('[id$="Feedback"]');
  feedbacks.forEach(feedback => {
    feedback.style.display = 'none';
  });

  const inputs = document.querySelectorAll('.form-control, .form-select');
  inputs.forEach(input => {
    input.classList.remove('is-valid', 'is-invalid');
  });
}

/**
 * Valider en temps réel lors de la saisie (optionnel)
 */
function addRealTimeValidation() {
  const titleField = document.getElementById('title');
  const authorField = document.getElementById('author');
  const pubDateField = document.getElementById('pubDate');
  const copiesField = document.getElementById('copies');
  const statusField = document.getElementById('status');
  const categoryField = document.getElementById('category');

  // Validation au blur (quand on quitte le champ)
  if (titleField) titleField.addEventListener('blur', () => validateTitle(titleField));
  if (authorField) authorField.addEventListener('blur', () => validateAuthor(authorField));
  if (pubDateField) pubDateField.addEventListener('blur', () => validatePubDate(pubDateField));
  if (copiesField) copiesField.addEventListener('blur', () => validateCopies(copiesField));
  if (statusField) statusField.addEventListener('blur', () => validateStatus(statusField));
  if (categoryField) categoryField.addEventListener('blur', () => validateCategory(categoryField));

  // Validation pour les radios
  const radios = document.querySelectorAll('input[name="language"]');
  radios.forEach(radio => {
    radio.addEventListener('change', () => validateLanguage(document.querySelector('input[name="language"]:checked')));
  });
}

// Activer la validation en temps réel
document.addEventListener('DOMContentLoaded', function() {
  addRealTimeValidation();
});
