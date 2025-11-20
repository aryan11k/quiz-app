const form = createForm();
document.body.appendChild(form);

function createForm() {
  const form = document.createElement('form');
  form.setAttribute('id', 'quizForm');

  // container styling
  form.style.display = 'flex';
  form.style.flexDirection = 'column';
  form.style.alignItems = 'center';
  form.style.padding = '30px';
  form.style.border = '1px solid #e0e0e0';
  form.style.borderRadius = '12px';
  form.style.width = '95%';
  form.style.maxWidth = '420px';
  form.style.margin = '40px auto';
  form.style.backgroundColor = '#f9f9ff';
  form.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.1)';
  form.style.fontSize = '16px';
  form.style.fontFamily = 'Segoe UI, Arial, sans-serif';
  form.style.color = '#222';
  form.style.gap = '15px';
  form.style.transition = 'all 0.3s ease';

  const title = document.createElement('h2');
  title.textContent = "Quiz Registration";
  title.style.marginBottom = '15px';
  title.style.color = '#007bff';
  title.style.fontSize = '24px';
  title.style.fontWeight = '600';
  form.appendChild(title);

  const name = createInput('name', 'Enter your name');
  const Class = createInput('class', 'Enter your class');
  const roll = createInput('roll', 'Enter your roll number');
  const phone = createInput('phone', 'Enter your phone number');

  form.appendChild(name);
  form.appendChild(Class);
  form.appendChild(roll);
  form.appendChild(phone);

  const button = createSubmitButton();
  form.appendChild(button);
  return form;
}

function createInput(id, placeholder) {
  const input = document.createElement('input');
  input.type = 'text';
  input.id = id;
  input.placeholder = placeholder;
  input.required = true;

  // input styling
  input.style.padding = '12px';
  input.style.width = '100%';
  input.style.border = '1px solid #ccc';
  input.style.borderRadius = '8px';
  input.style.outline = 'none';
  input.style.fontSize = '15px';
  input.style.transition = '0.3s';

  input.addEventListener('focus', () => {
    input.style.borderColor = '#007bff';
    input.style.boxShadow = '0 0 8px rgba(0, 123, 255, 0.3)';
  });
  input.addEventListener('blur', () => {
    input.style.borderColor = '#ccc';
    input.style.boxShadow = 'none';
  });

  return input;
}

function createSubmitButton() {
  const button = document.createElement('button');
  button.type = 'submit';
  button.textContent = 'Start Test';

  // button styling
  button.style.padding = '12px';
  button.style.backgroundColor = '#007bff';
  button.style.color = '#fff';
  button.style.border = 'none';
  button.style.borderRadius = '8px';
  button.style.cursor = 'pointer';
  button.style.fontSize = '16px';
  button.style.fontWeight = '600';
  button.style.width = '100%';
  button.style.transition = 'background-color 0.3s, transform 0.2s';

  button.addEventListener('mouseover', () => {
    button.style.backgroundColor = '#0056b3';
    button.style.transform = 'scale(1.02)';
  });
  button.addEventListener('mouseout', () => {
    button.style.backgroundColor = '#007bff';
    button.style.transform = 'scale(1)';
  });

  button.addEventListener('click', function (e) {
    e.preventDefault();
    const userData = {
      name: document.getElementById('name').value,
      Class: document.getElementById('class').value,
      roll: document.getElementById('roll').value,
      phone: document.getElementById('phone').value
    };
    localStorage.setItem('userData', JSON.stringify(userData));
    console.log(userData)
    window.location.href = 'second.html';
  });

  return button;
}
