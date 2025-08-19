'use strict';

const employes = document.querySelectorAll('li');
const items = document.querySelector('ul');
const employesList = [...employes];

function toArrayObject(item) {
  item.reduce((acc, worker) => {
    acc.push({
      name: worker.innerHTML,
      position: worker.dataset.position,
      salary: worker.dataset.salary,
      age: worker.dataset.age,
    });

    return acc;
  }, []);
}

function stringToNumber(str) {
  return +str.replaceAll('$', '').replaceAll(',', '');
}

employesList.sort((worker1, worker2) => {
  const salary1 = stringToNumber(worker1.dataset.salary);
  const salary2 = stringToNumber(worker2.dataset.salary);

  return salary2 - salary1;
});

items.innerHTML = '';

employesList.forEach((el) => items.appendChild(el));

toArrayObject(employesList);
