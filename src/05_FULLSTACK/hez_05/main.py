from flask import Flask
from flask import request


app = Flask(__name__)

@app.route("/")
def hello_world():
    return f"This is "

# @app.route("/test")
# def serveNotes():
#     return ["Hello","How","ARE","YOU"]

notes = []
@app.route("/notes", methods = ['GET','POST'])
def postNotes():
    if request.method == 'GET':
        return notes
    else:
        note = request.get_data(as_text = True)
        notes.append(note)
        return note