from flask import Flask, render_template, request, jsonify, send_from_directory
import jdatetime
import mysql.connector

app = Flask(__name__)

application = app

db_config = {
    'host': 'localhost',
    'user': 'digitalAra', 
    'password': 'ali123456@#',
    'database': 'digitalara',
    'charset': 'utf8mb4'
}

def get_db_connection():
    return mysql.connector.connect(**db_config)

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/about")
def about():
    return render_template("about.html")

@app.route("/contact", methods=['GET', 'POST'])
def contact():
    if request.method == 'POST':
        try:
            name = request.form.get('firstName')
            family = request.form.get('lastName')
            mail = request.form.get('email')
            phone = request.form.get('phone')
            company = request.form.get('company')
            service = request.form.get('service')
            money = request.form.get('budget')
            timeline = request.form.get('timeline')
            message = request.form.get('message')

            today = jdatetime.date.today().strftime('%Y-%m-%d')

            conn = get_db_connection()
            cursor = conn.cursor(dictionary=True, buffered=True)
            query = """
                INSERT INTO requests 
                (name, family, mail, phone, company, type, money, time, msg, date)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
            """
            values = (name, family, mail, phone, company, service, money, timeline, message, today)
            cursor.execute(query, values)
            conn.commit()
            cursor.close()
            conn.close()

            if request.headers.get('X-Requested-With') == 'XMLHttpRequest':
                return jsonify({"status": "success"})

            return render_template("contact.html")

        except Exception as e:
            print("Error:", e)
            return jsonify({"status": "error", "message": str(e)}), 500

    return render_template("contact.html")

@app.route("/projects")
def projects():
    return render_template("projects.html")

@app.route("/services")
def services():
    return render_template("services.html")

@app.route('/sitemap.xml')
def sitemap():
    return send_from_directory('static', 'sitemap.xml')

if __name__ == "__main__":
    app.run(debug=True)