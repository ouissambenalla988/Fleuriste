@echo off
REM scripts/setup-directories.bat
REM Crée la structure des dossiers nécessaires pour les images

echo.
echo 📁 Creation des dossiers d'images...
echo.

REM Créer les dossiers uploads
if not exist "public\uploads\products" mkdir public\uploads\products
if not exist "public\uploads\temp" mkdir public\uploads\temp

echo ✅ Dossiers crées:
echo   ✓ public\uploads\products\
echo   ✓ public\uploads\temp\

REM Vérifier que les dossiers existent
if exist "public\uploads\products" (
  if exist "public\uploads\temp" (
    echo.
    echo ✅ Structure de dossiers OK!
    exit /b 0
  )
)

echo.
echo ❌ Erreur lors de la creation des dossiers
exit /b 1
