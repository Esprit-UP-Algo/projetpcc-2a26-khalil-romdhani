/**
 * Fonction de validation du formulaire "Add Book"
 * Vérifie les critères de saisie et affiche les messages d'erreur dans une boîte de dialogue
 */
function validerFormulaire() {
  // Récupérer les valeurs du formulaire
  const title = document.getElementById('title').value.trim();
  const author = document.getElementById('author').value.trim();
  const pubDate = document.getElementById('pubDate').value;
  const language = document.querySelector('input[name="language"]:checked')?.value;
  const status = document.getElementById('status').value;
  const copies = document.getElementById('copies').value;
  const category = document.getElementById('category').value;

  // Tableau pour stocker les messages d'erreur
  const errors = [];

  // Validation du titre (minimum 3 caractères)
  if (!title || title.length < 3) {
    errors.push('❌ Title: Must be at least 3 characters');
  }

  // Validation de l'auteur (lettres et espaces uniquement, minimum 3 caractères)
  const authorRegex = /^[a-zA-ZÀ-ÿ\s]{3,}$/;
  if (!author || !authorRegex.test(author)) {
    errors.push('❌ Author: Must be 3+ characters (letters and spaces only, no numbers or special characters)');
  }

  // Validation de la date de publication (obligatoire)
  if (!pubDate) {
    errors.push('❌ Publication Date: Must be selected');
  }

  // Validation de la langue (AN ou FR)
  if (!language) {
    errors.push('❌ Language: Must select a language (AN or FR)');
  }

  // Validation du statut (Disponible ou Indisponible)
  if (!status) {
    errors.push('❌ Status: Must select a status (Available or Unavailable)');
  } else if (status !== 'Available' && status !== 'Unavailable') {
    errors.push('❌ Status: Invalid selection');
  }

  // Validation du nombre d'exemplaires (entier positif >= 1)
  const copiesNum = parseInt(copies);
  if (!copies || isNaN(copiesNum) || copiesNum < 1 || !Number.isInteger(copiesNum)) {
    errors.push('❌ Number of Copies: Must be an integer >= 1');
  }

  // Validation de la catégorie (doit être remplie)
  if (!category) {
    errors.push('❌ Category: Must select a category');
  }

  // Afficher les erreurs ou la confirmation
  if (errors.length > 0) {
    // Afficher les erreurs dans une boîte de dialogue
    const errorMessage = 'Please correct the following errors:\n\n' + errors.join('\n');
    alert(errorMessage);
    return false;
  } else {
    // Si validation réussie, afficher un message de confirmation
    const successMessage = `✅ Book added successfully!\n\nTitle: ${title}\nAuthor: ${author}\nLanguage: ${language}\nStatus: ${status}\nCopies: ${copies}\nCategory: ${category}`;
    alert(successMessage);
    
    // Réinitialiser le formulaire
    document.getElementById('addBookForm').reset();
    return true;
  }
}
