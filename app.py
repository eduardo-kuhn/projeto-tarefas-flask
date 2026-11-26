from flask import Flask, jsonify, request
import json

app = Flask(__name__)

@app.route("/")
def pagina_inicial():
    return "Olá, servidor funcionando!"

@app.route("/sobre")
def sobre():
    return "Esta é a página sobre."

try:
    with open("tarefas.json", "r") as arquivo:
        tarefas = json.load(arquivo)
except FileNotFoundError:
    tarefas = []

@app.route("/tarefas", methods=["GET", "POST"])
def tarefas_rota():
    if request.method == "POST":
        dados_recebidos = request.get_json()
        nova_tarefa = dados_recebidos["tarefa"]
        tarefas.append(nova_tarefa)
        with open("tarefas.json", "w") as arquivo:
            json.dump(tarefas, arquivo)
    return jsonify(tarefas)

app.run(debug=True)

