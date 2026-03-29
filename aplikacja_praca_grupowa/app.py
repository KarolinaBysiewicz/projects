from flask import Flask, render_template, request, redirect, url_for, session, flash, jsonify
from datetime import datetime
import json
import os

app = Flask(__name__)
app.secret_key = 'top_secret_key'

# ========== ŚCIEŻKA DO PLIKU Z DANYMI ==========
DATA_FILE = 'medibook_data.json'


def load_data():
    global USERS, FAMILY_MEMBERS, APPOINTMENTS, AVAILABLE_SLOTS

    if os.path.exists(DATA_FILE):
        try:
            with open(DATA_FILE, 'r', encoding='utf-8') as f:
                data = json.load(f)
                USERS = data.get('users', {})
                FAMILY_MEMBERS = data.get('family', {})
                APPOINTMENTS = data.get('appointments', {})


                slots_raw = data.get('slots', {})
                AVAILABLE_SLOTS = {int(k): v for k, v in slots_raw.items()}
        except Exception as e:
            print(f"❌ Błąd wczytywania danych: {e}")
            init_default_data()
    else:
        init_default_data()
        save_data()


def save_data():
    data = {
        'users': USERS,
        'family': FAMILY_MEMBERS,
        'appointments': APPOINTMENTS,
        'slots': AVAILABLE_SLOTS
    }
    try:
        with open(DATA_FILE, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
    except Exception as e:
        print(f" Błąd zapisu danych: {e}")


def init_default_data():
    global USERS, FAMILY_MEMBERS, APPOINTMENTS, AVAILABLE_SLOTS

    USERS.update({
        "jan.kowalski@example.com": {
            "password": "haslo123",
            "name": "Jan Kowalski",
            "phone": "123456789",
            "pesel": "90010112345"
        }
    })

    FAMILY_MEMBERS.update({
        "jan.kowalski@example.com": [
            {"id": 1, "name": "Adam Mak", "relation": "Syn", "pesel": "10020298765"},
            {"id": 2, "name": "Maria Kowalska", "relation": "Córka", "pesel": "15030387654"}
        ]
    })

    APPOINTMENTS.update({
        "jan.kowalski@example.com": [
            {
                "id": 1,
                "doctor_name": "Dr Anna Kowalska",
                "specialty": "Kardiolog",
                "date": "2025-12-20",
                "time": "10:00",
                "patient": "Jan Kowalski",
                "type": "Konsultacja",
                "address": "ul. Gronostajowa 12, Kraków",
                "price": 150,
                "status": "future"
            },
            {
                "id": 2,
                "doctor_name": "Dr Jan Nowak",
                "specialty": "Dermatolog",
                "date": "2025-11-15",
                "time": "09:00",
                "patient": "Adam Mak",
                "type": "Konsultacja",
                "address": "ul. Leśna 77, Kraków",
                "price": 120,
                "status": "past"
            }
        ]
    })


# "BAZA DANYCH"

USERS = {}
FAMILY_MEMBERS = {}
APPOINTMENTS = {}


DOCTORS = [
    {
        "id": 1,
        "name": "Dr Anna Kowalska",
        "spec": "kardiolog",
        "city": "krakow",
        "rating": 4.9,
        "price": 150,
        "address": "ul. Gronostajowa 12"
    },
    {
        "id": 2,
        "name": "Dr Jan Nowak",
        "spec": "kardiolog",
        "city": "krakow",
        "rating": 4.5,
        "price": 120,
        "address": "ul. Leśna 77"
    },
    {
        "id": 3,
        "name": "Dr Piotr Zima",
        "spec": "psychiatra",
        "city": "warszawa",
        "rating": 5.0,
        "price": 200,
        "address": "ul. Kwiatowa 1"
    }
]

AVAILABLE_SLOTS = {
    1: [
        {"date": "2025-12-16", "time": "10:30"},
        {"date": "2025-12-16", "time": "14:00"},
        {"date": "2025-12-17", "time": "12:00"},
        {"date": "2025-12-18", "time": "09:30"},
        {"date": "2025-12-19", "time": "11:00"},
    ],
    2: [
        {"date": "2025-12-17", "time": "12:00"},
        {"date": "2025-12-18", "time": "10:00"},
        {"date": "2025-12-19", "time": "15:30"},
    ],
    3: [
        {"date": "2025-12-13", "time": "16:00"},
        {"date": "2025-12-14", "time": "09:00"},
        {"date": "2025-12-14", "time": "14:00"},
    ]
}

CITIES = ["Kraków", "Warszawa", "Wrocław", "Poznań", "Gdańsk", "Łódź", "Katowice"]


load_data()

@app.before_request
def check_session():
    if 'user_email' in session:
        email = session['user_email']
        if email not in USERS:
            session.clear()
            flash('Sesja wygasła. Zaloguj się ponownie.', 'warning')


# STRONA GŁÓWNA
@app.route('/')
def index():
    return render_template('index.html')


def get_earliest_slot(doctor_id):
    slots = AVAILABLE_SLOTS.get(doctor_id, [])
    if not slots:
        return "Brak terminów"

    sorted_slots = sorted(slots, key=lambda s: (s['date'], s['time']))
    earliest = sorted_slots[0]

    try:
        date_obj = datetime.strptime(earliest['date'], '%Y-%m-%d')
        return f"{date_obj.strftime('%d.%m.%Y')}, {earliest['time']}"
    except:
        return f"{earliest['date']}, {earliest['time']}"


@app.route('/search', methods=['GET'])
def search():
    spec = request.args.get('specialization', '').lower()
    city = request.args.get('location', '').lower()
    date = request.args.get('date')

    results = []
    for doc in DOCTORS:
        match_spec = (spec == "" or spec in doc['spec'])
        match_city = (city == "" or city in doc['city'])

        if match_spec and match_city:
            doc_copy = doc.copy()
            doc_copy['next_slot'] = get_earliest_slot(doc['id'])
            results.append(doc_copy)

    return render_template('results.html', doctors=results, search_date=date)



# REJESTRACJA
@app.route('/register', methods=['GET', 'POST'])
def register():
    if request.method == 'POST':
        email = request.form.get('email')
        password = request.form.get('password')
        password2 = request.form.get('password2')
        name = request.form.get('name')
        phone = request.form.get('phone', '')
        pesel = request.form.get('pesel', '')

        if email in USERS:
            flash('Ten email jest już zarejestrowany!', 'danger')
            return redirect(url_for('register'))

        if password != password2:
            flash('Hasła się nie zgadzają!', 'danger')
            return redirect(url_for('register'))

        USERS[email] = {
            "password": password,
            "name": name,
            "phone": phone,
            "pesel": pesel
        }
        FAMILY_MEMBERS[email] = []
        APPOINTMENTS[email] = []

        save_data()
        flash('Rejestracja zakończona sukcesem! Możesz się teraz zalogować.', 'success')
        return redirect(url_for('login'))

    return render_template('register.html')


# LOGOWANIE

@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        email = request.form.get('email')
        password = request.form.get('password')

        if email in USERS and USERS[email]['password'] == password:
            session['user_email'] = email
            session['user_name'] = USERS[email]['name']
            flash(f'Witaj, {USERS[email]["name"]}!', 'success')

            # Sprawdź czy jest return_to
            return_to = request.args.get('return_to')
            if return_to:
                return redirect(return_to)
            return redirect(url_for('index'))
        else:
            flash('Nieprawidłowy email lub hasło!', 'danger')

            #todo zapamietywanie

    return render_template('login.html')


# WYLOGOWANIE
@app.route('/logout')
def logout():
    session.clear()
    flash('Zostałeś wylogowany.', 'info')
    return redirect(url_for('index'))


#  PROFIL
@app.route('/profile')
def profile():
    if 'user_email' not in session:
        flash('Musisz być zalogowany!', 'warning')
        return redirect(url_for('login'))

    email = session['user_email']
    user_data = USERS[email]
    family = FAMILY_MEMBERS.get(email, [])
    appointments = APPOINTMENTS.get(email, [])

    future = [a for a in appointments if a['status'] == 'future']
    past = [a for a in appointments if a['status'] == 'past']

    return render_template('profile.html',
                         user=user_data,
                         family_members=family,
                         future_appointments=future,
                         past_appointments=past)

# DODAWANIE CZŁONKA RODZINY
@app.route('/add_family', methods=['POST'])
def add_family():
    if 'user_email' not in session:
        flash('Musisz być zalogowany!', 'warning')
        return redirect(url_for('login'))

    email = session['user_email']
    name = request.form.get('name')
    relation = request.form.get('relation')
    pesel = request.form.get('pesel', '')

    new_id = len(FAMILY_MEMBERS[email]) + 1
    FAMILY_MEMBERS[email].append({
        "id": new_id,
        "name": name,
        "relation": relation,
        "pesel": pesel
    })

    save_data()

    flash(f'Dodano członka rodziny: {name}', 'success')
    return redirect(url_for('profile'))


# Pobierz dostępne terminy dla lekarza
@app.route('/api/doctor/<int:doc_id>/slots')
def get_doctor_slots(doc_id):
    slots = AVAILABLE_SLOTS.get(doc_id, [])
    doctor = next((d for d in DOCTORS if d['id'] == doc_id), None)

    if not doctor:
        return jsonify({"error": "Lekarz nie znaleziony"}), 404


    slots_by_date = {}
    for slot in slots:
        date = slot['date']
        if date not in slots_by_date:
            slots_by_date[date] = []
        slots_by_date[date].append(slot['time'])

    return jsonify({
        "doctor": doctor,
        "slots": slots_by_date
    })


# Pobierz pacjentów (dla zalogowanego użytkownika)
@app.route('/api/patients')
def get_patients():
    if 'user_email' not in session:
        return jsonify({"error": "Nie zalogowany"}), 401

    email = session['user_email']
    family = FAMILY_MEMBERS.get(email, [])

    patients = [{"name": session['user_name'], "relation": "Ja"}]
    for member in family:
        patients.append({"name": member['name'], "relation": member['relation']})

    return jsonify({"patients": patients})


# FINALIZACJA REZERWACJI
@app.route('/api/book', methods=['POST'])
def book_appointment():

    if 'user_email' not in session:

        return jsonify({"success": False, "error": "Musisz być zalogowany"}), 401

    try:
        data = request.get_json()
        doc_id = int(data.get('doctor_id'))
        patient = data.get('patient')
        visit_type = data.get('visit_type')
        date = data.get('date')
        time = data.get('time')

        doctor = next((d for d in DOCTORS if d['id'] == doc_id), None)
        if not doctor:
            return jsonify({"success": False, "error": "Lekarz nie znaleziony"}), 404

        email = session['user_email']

        new_appt = {
            "id": len(APPOINTMENTS[email]) + 1,
            "doctor_name": doctor['name'],
            "specialty": doctor['spec'].capitalize(),
            "date": date,
            "time": time,
            "patient": patient,
            "type": visit_type,
            "address": doctor['address'] + ", " + doctor['city'].capitalize(),
            "price": doctor['price'],
            "status": "future"
        }

        visit_exists = False
        for appt in APPOINTMENTS[email]:
            if (appt['doctor_name'] == new_appt['doctor_name'] and
                appt['date'] == new_appt['date'] and
                appt['time'] == new_appt['time'] and
                appt['patient'] == new_appt['patient']):
                visit_exists = True

        if not visit_exists:
            APPOINTMENTS[email].append(new_appt)

        if doc_id in AVAILABLE_SLOTS:
            AVAILABLE_SLOTS[doc_id] = [
                s for s in AVAILABLE_SLOTS[doc_id]
                if not (s['date'] == date and s['time'] == time)
            ]

        save_data()

        return jsonify({
            "success": True,
            "message": f"Wizyta u {doctor['name']} została zarezerwowana na {date} o {time}"
        })

    except Exception as e:
        print(f"❌ BŁĄD: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({"success": False, "error": str(e)}), 500


if __name__ == '__main__':
    app.run(debug=True)
