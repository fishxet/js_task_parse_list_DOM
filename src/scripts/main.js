'use strict';

const items = document.querySelector('ul');
const employesList = [...document.querySelectorAll('li')];

const stringToNumber = (str) => +str.replaceAll('$', '').replaceAll(',', '');

employesList.sort((worker1, worker2) => {
  const salary1 = stringToNumber(worker1.dataset.salary);
  const salary2 = stringToNumber(worker2.dataset.salary);

  return salary2 - salary1;
});

items.innerHTML = '';

employesList.forEach((el) => items.appendChild(el));
