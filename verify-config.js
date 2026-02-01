#!/usr/bin/env node

/**
 * Email Configuration Verification Script
 * Vérifie que la configuration Gmail est correctement définie
 */

console.log('\n╔════════════════════════════════════════════════════════╗');
console.log('║  ✅ VÉRIFICATION CONFIGURATION GMAIL - Email System   ║');
console.log('╚════════════════════════════════════════════════════════╝\n');

const requiredVars = [
  'SMTP_HOST',
  'SMTP_PORT',
  'SMTP_SECURE',
  'SMTP_USER',
  'SMTP_PASSWORD',
  'SMTP_FROM',
  'ADMIN_EMAIL',
  'MYSQL_HOST',
  'MYSQL_DATABASE'
];

let missingVars = [];
let configuredVars = [];

console.log('📋 Variables Requises:\n');

requiredVars.forEach(variable => {
  const value = process.env[variable];
  const status = value ? '✅' : '❌';
  const display = value ? value.substring(0, 30) + (value.length > 30 ? '...' : '') : 'NON DÉFINIE';
  
  if (value) {
    configuredVars.push(variable);
  } else {
    missingVars.push(variable);
  }
  
  console.log(`   ${status} ${variable.padEnd(20)} = ${display}`);
});

console.log('\n─────────────────────────────────────────────────────\n');

if (missingVars.length === 0) {
  console.log('✅ SUCCÈS: Toutes les variables sont configurées!\n');
  console.log('📧 Configuration Gmail Valide:');
  console.log(`   • Serveur SMTP: ${process.env.SMTP_HOST}`);
  console.log(`   • Port: ${process.env.SMTP_PORT}`);
  console.log(`   • Authentification: ${process.env.SMTP_USER}`);
  console.log(`   • Email d'envoi: ${process.env.SMTP_FROM}`);
  console.log(`   • Email admin: ${process.env.ADMIN_EMAIL}`);
  console.log('\n✅ Prêt à envoyer des emails!\n');
  process.exit(0);
} else {
  console.log(`❌ ERREUR: ${missingVars.length} variable(s) manquante(s):\n`);
  missingVars.forEach(variable => {
    console.log(`   ❌ ${variable}`);
  });
  console.log('\n📝 Action requise:');
  console.log('   1. Éditer le fichier .env.local');
  console.log('   2. Ajouter les variables manquantes');
  console.log('   3. Redémarrer: npm run dev\n');
  process.exit(1);
}
