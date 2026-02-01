#!/bin/bash
# scripts/setup-directories.sh
# Crée la structure des dossiers nécessaires pour les images

echo "📁 Création des dossiers d'images..."

# Créer les dossiers uploads
mkdir -p public/uploads/products
mkdir -p public/uploads/temp

echo "✅ Dossiers créés:"
echo "  ✓ public/uploads/products/"
echo "  ✓ public/uploads/temp/"

# Vérifier que les dossiers existent
if [ -d "public/uploads/products" ] && [ -d "public/uploads/temp" ]; then
  echo "✅ Structure de dossiers OK!"
  exit 0
else
  echo "❌ Erreur lors de la création des dossiers"
  exit 1
fi
