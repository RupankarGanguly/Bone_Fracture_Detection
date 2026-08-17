// ============================================================
// LANDING PAGE
// ============================================================

function selectRole(role, cardEl) {

  cardEl.classList.add('scanning');

  setTimeout(() => {

    cardEl.classList.remove('scanning');

    if (role === 'user') {

      // Both landing_page.html and user_login.html live in frontend/user/
      window.location.href = 'user_login.html';

    } else {

      // Move up to frontend/admin/
      window.location.href = '../admin/admin_login.html';

    }

  }, 400);

}


// ============================================================
// USER PAGE VIEW SWITCHING
// ============================================================

function showUserView(id) {

  document
    .querySelectorAll('.view')
    .forEach(view => {
      view.classList.remove('active');
    });

  const target = document.getElementById(id);

  if (target) {
    target.classList.add('active');
  }

  const registerMsg =
    document.getElementById('register-msg');

  const loginMsg =
    document.getElementById('login-msg');

  if (registerMsg) {
    registerMsg.classList.remove('show');
  }

  if (loginMsg) {
    loginMsg.classList.remove('show');
  }

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}


// ============================================================
// BACK TO LANDING
// ============================================================

function goToLanding() {

  window.location.href = 'landing_page.html';

}


// ============================================================
// LOCAL STORAGE DATABASE
// ============================================================

function getUsers() {

  return JSON.parse(
    localStorage.getItem('gatehouse_users') || '[]'
  );

}


function saveUsers(users) {

  localStorage.setItem(
    'gatehouse_users',
    JSON.stringify(users)
  );

}


// ============================================================
// MESSAGE
// ============================================================

function showMsg(elId, text, ok) {

  const el = document.getElementById(elId);

  if (!el) return;

  el.textContent = text;

  el.className =
    'msg show ' +
    (ok ? 'ok' : 'err');

}


// ============================================================
// REGISTER
// ============================================================

const registerForm =
  document.getElementById('register-form');

if (registerForm) {

  registerForm.addEventListener(
    'submit',
    function(e) {

      e.preventDefault();

      const username =
        document
          .getElementById('reg-username')
          .value
          .trim();

      const email =
        document
          .getElementById('reg-email')
          .value
          .trim();

      const empId =
        document
          .getElementById('reg-empid')
          .value
          .trim();

      const password =
        document
          .getElementById('reg-password')
          .value;


      if (
        !username ||
        !email ||
        !empId ||
        !password
      ) {

        showMsg(
          'register-msg',
          'All four fields are required.',
          false
        );

        return;
      }


      const users = getUsers();


      if (
        users.some(
          u =>
            u.empId.toLowerCase() ===
            empId.toLowerCase()
        )
      ) {

        showMsg(
          'register-msg',
          'That employee ID is already registered.',
          false
        );

        return;
      }


      users.push({
        username,
        email,
        empId,
        password
      });

      saveUsers(users);


      showMsg(
        'register-msg',
        'Registered. Redirecting to login…',
        true
      );


      setTimeout(() => {

        registerForm.reset();

        showUserView('view-login');

      }, 900);

    }
  );

}


// ============================================================
// LOGIN
// ============================================================

const loginForm =
  document.getElementById('login-form');

if (loginForm) {

  loginForm.addEventListener(
    'submit',
    function(e) {

      e.preventDefault();

      const empId =
        document
          .getElementById('log-empid')
          .value
          .trim();

      const password =
        document
          .getElementById('log-password')
          .value;


      if (!empId || !password) {

        showMsg(
          'login-msg',
          'Enter both employee ID and password.',
          false
        );

        return;
      }


      const users = getUsers();


      const match = users.find(
        u =>
          u.empId.toLowerCase() ===
          empId.toLowerCase() &&
          u.password === password
      );


      if (match) {

        showMsg(
          'login-msg',
          'Access granted.',
          true
        );


        document
          .getElementById('welcome-name')
          .textContent =
          ', ' + match.username;


        document
          .getElementById('welcome-id')
          .textContent =
          match.empId;


        setTimeout(() => {

          loginForm.reset();

          showUserView('view-welcome');

        }, 600);


      } else {

        showMsg(
          'login-msg',
          'Employee ID or password not recognized.',
          false
        );

      }

    }
  );

}


// ============================================================
// LOGOUT
// ============================================================

function logout() {

  window.location.href = 'landing_page.html';

}