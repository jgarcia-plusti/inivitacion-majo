// Lista de invitados - XV Años María José
// id: único, sin espacios ni acentos | pases_totales: pases por invitación | confirmed: true cuando ya confirmó
// Se registra en INVITADOS_DB para que el panel admin (../index.html) pueda leerla.
window.INVITADOS_DB = window.INVITADOS_DB || {};
window.INVITADOS_DB["xv-maria-jose"] = [
  { "id": "fam-hernandez-lima", "nombre": "Familia Hernandez Lima", "pases_totales": 4, "confirmed": false },
  { "id": "fam-lopez-cartagena", "nombre": "Familia Lopez Cartagena", "pases_totales": 2, "confirmed": false },
  { "id": "fam-lopez-moreida", "nombre": "Familia Lopez Moreida", "pases_totales": 4, "confirmed": false },
  { "id": "fam-vasquez-martinez", "nombre": "Familia Vasquez Martinez", "pases_totales": 4, "confirmed": false },
  { "id": "maria-jose-rivera", "nombre": "Maria Jose Rivera Garcia", "pases_totales": 1, "confirmed": false },
  { "id": "vilma-perez", "nombre": "Vilma Perez", "pases_totales": 1, "confirmed": false },
  { "id": "odilia-martinez", "nombre": "Odilia Martinez", "pases_totales": 1, "confirmed": false },
  { "id": "rebeca-hernandez", "nombre": "Rebeca Hernandez", "pases_totales": 1, "confirmed": false },
  { "id": "fam-martinez-pardo", "nombre": "Familia Martinez Pardo", "pases_totales": 4, "confirmed": false },
  { "id": "pastora-aracely-martinez", "nombre": "Pastora Aracely de Martinez", "pases_totales": 1, "confirmed": false }
];

// Compatibilidad con index.html de esta invitación
var invitadosData = window.INVITADOS_DB["xv-maria-jose"];
