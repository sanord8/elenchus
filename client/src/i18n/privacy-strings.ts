export const CONTACT = 'santimoralsantorio@gmail.com';

export const C = {
  es: {
    c: { privacy: 'Privacidad' },
    privacyText: [
      ['Quién', `Responsable: el equipo de La pregunta correcta. Contacto: ${CONTACT}.`],
      ['Qué guardamos', 'Nada en nuestros servidores. No hay cuentas, ni analítica, ni publicidad. Lo que guardas (favoritos, idioma, tema, progreso) se queda en tu dispositivo.'],
      ['Enlaces externos', 'Los pasajes bíblicos, el Corán y algunos libros enlazan a webs de terceros (BibleGateway, Quran.com…), que tienen su propia política.'],
      ['Licencias', 'Las citas de autores siguen siendo de sus autores. El código es AGPL-3.0.'],
    ] as [string, string][],
  },
  en: {
    c: { privacy: 'Privacy' },
    privacyText: [
      ['Who', `Controller: the team behind The Right Question. Contact: ${CONTACT}.`],
      ['What we store', 'Nothing on our servers. No accounts, no analytics, no ads. What you save (favourites, language, theme, progress) stays on your device.'],
      ['External links', 'Bible passages, the Qur\'an and some books link to third-party sites (BibleGateway, Quran.com…), which have their own policies.'],
      ['Licences', 'Quotations remain their authors\'. Code is AGPL-3.0.'],
    ] as [string, string][],
  },
};
