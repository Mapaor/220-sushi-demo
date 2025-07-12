# Configuració del Sistema de Reserves per Correu Electrònic

## Configuració de Zoho SMTP

Per configurar l'enviament de correus electrònics amb Zoho SMTP, segueix aquests passos:

### 1. Preparar el compte de Zoho

1. **Accedeix al teu compte de Zoho Mail**
2. **Genera una contrasenya d'aplicació**:
   - Ves a https://accounts.zoho.eu/home#security/app-passwords
   - Crea una nova contrasenya d'aplicació
   - Guarda aquesta contrasenya (la necessitaràs per al fitxer `.env.local`)

### 2. Configurar variables d'entorn

1. **Copia el fitxer d'exemple**:
   ```bash
   cp .env.local.example .env.local
   ```

2. **Omple les variables d'entorn** al fitxer `.env.local`:
   ```env
   ZOHO_EMAIL=el_teu_email@zoho.eu
   ZOHO_PASSWORD=contrasenya_de_aplicacio_generada
   RESTAURANT_EMAIL=email_del_restaurant@domini.com
   ```

### Nota
- Pots utilitzar un alias si el tens ben configurat a Zoho Mail
- **Mai comparteixis el fitxer `.env.local`**
- Afegeix `.env.local` al fitxer `.gitignore` per evitar pujar-lo al repositori

### 7. Personalització

Pots personalitzar els correus electrònics modificant els templates HTML al fitxer:
`src/app/api/send-reservation/route.ts`