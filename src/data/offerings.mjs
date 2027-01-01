// Owner-provided professional mitigation line items; not DIY rental rates.
// Publish only selected items, with the scope/price clarification.
export const professionalRates = Object.freeze({
  extraction: { label:'Standard water extraction', price:'$0.43', unit:'sq. ft.' },
  imaging: { label:'Thermal imaging scan', price:'$50.00', unit:'scan' },
  antimicrobial: { label:'Antimicrobial treatment', price:'$0.22', unit:'sq. ft.' },
});
export const rentalEquipment = Object.freeze([
  { name:'Air movers', purpose:'Help circulate air across affected surfaces.', visual:'air', availability:'Check availability' },
  { name:'Dehumidifiers', purpose:'Help remove moisture from the air during drying.', visual:'dry', availability:'Check availability' },
]);
