function woodQuantity(chair, table, bed) {
  const chairWood = 3;
  const tableWood = 10;
  const bedWood = 50;

  let chairQuantity = chairWood * chair;

  let tableQuantity = tableWood * table;
  let bedQuantity = bedWood * bed;

  let totalWood = chairQuantity + tableQuantity + bedQuantity;

  return totalWood;
}

const wood = woodQuantity(5, 6, 2);

console.log(wood);
