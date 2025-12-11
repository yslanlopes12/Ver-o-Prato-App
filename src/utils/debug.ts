// utils/debug.ts
export const logDishData = (dish: any) => {
  console.log('=== DEBUG DISH DATA ===');
  console.log('ID:', dish.id);
  console.log('Tipo do ID:', typeof dish.id);
  console.log('Nome:', dish.nome);
  console.log('ID como string:', String(dish.id));
  console.log('ID como número:', Number(dish.id));
  console.log('ID parseInt:', parseInt(dish.id, 10));
  console.log('ID parseFloat:', parseFloat(dish.id));
  console.log('======================');
};