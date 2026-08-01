let expenses = [];
function getAll() {
  return expenses;
}
function getByCategory(category) {
    return expenses.filter(
        (e) => e.category.toLowerCase() === category.toLowerCase()
    )
}
function add(expense) {
    expenses.push(expense);
    return expense;
}
function deleteById(id){
    const index = expenses.findIndex((e) => e.id === id);
    if (index === -1) return false;
    expenses.splice(index,1);
    return true;
}
function totalAmount(list = expenses) {
    return list.reduce((sum, e) => sum + e.amount, 0);
}
module.exports = {
  getAll,
  getByCategory,
  add,
  deleteById,
  totalAmount,
};