from flask import Flask
from flask import request
from flask import send_file


app = Flask(__name__)

@app.route("/")
def hello_world():
    return send_file("index.html")

# @app.route("/test")
# def serveNotes():
#     return ["Hello","How","ARE","YOU"]

notes = ["Ouuuu"]
@app.route("/notes", methods = ['GET','POST'])
def postNotes():
    if request.method == 'GET':
        return notes
    else:
        note = request.get_data(as_text = True)
        notes.append(note)
        return notes

if __name__ == "__main__":
    app.run(debug=True)